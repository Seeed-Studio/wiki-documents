---
title: "4.3 セマンティックセグメンテーション：ピクセルクラスから地面候補へ"
description: "移動ロボットのフルスタックコース：4.3 セマンティックセグメンテーション：ピクセルクラスから地面候補へ"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_segmentation_drivable_area_analysis
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.3 セマンティックセグメンテーション：ピクセルクラスから地面候補へ

## この章で説明すること

### コースコードの実行場所

クローンしたコースのソース内にある M4 の `code/` ディレクトリから、この章のコードを実行します：

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
source /opt/ros/humble/setup.bash
cd ros2_ws
colcon build --symlink-install --packages-select \
  bev_interfaces bev_detection bev_tracking bev_segmentation bev_pose m4_demo_bringup
source install/setup.bash
cd "$M4_CODE_ROOT"
```

物体検出は物体を囲む矩形を描画します。セマンティックセグメンテーションは、画像の**すべてのピクセル**についてクラスを予測します。道路、壁、車両に見える領域を示し、クラスの対応付けによって選択した領域を地面候補マスクに変換できます。予測クラスは「このピクセルは何に似ているか？」に答えます。それだけでは「ロボットはここを安全に通過できるか？」には答えられません。

この章では、Cityscapes の 19 クラスを使用する SegFormer-B0 モデルを使って、2 つの出力を説明します。`/perception/semantic_mask` は各ピクセルのクラス ID を格納します。`/perception/drivable_mask` は、予測クラスが設定で選択されている箇所に 255、それ以外に 0 を書き込みます。2 つ目のトピックは既存の名前を維持しますが、**地面候補**として解釈するのが適切です。

この章を終えると、3 種類のセグメンテーションタスクを区別し、セグメンテーションの評価指標とロジットを読み取り、最終クラスを割り当てる前に幾何情報を復元する理由を説明し、2 つのマスクを正しく解釈できるようになります。

### 実行時のプレビュー

Jetson の `$M4_CODE_ROOT` から、スタンドアロンのセグメンテーションデモを実行します：

```bash
./scripts/m4/run_m4_3_demo.sh
```

ブラウザでモジュールを切り替えるには、代わりに `./scripts/m4/run_m4_web_hub.sh` を実行し、`http://<Jetson-IP>:8080/m4/3` を開きます。「4.3 Segmentation」を選択すると、元画像、セマンティック表示、地面候補表示を確認できます。一度に実行するモードは 1 つにしてください。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/m4_runtime_m43_segmentation.png" alt="M4.3 semantic segmentation and ground-candidate view in the Jetson Hub" /></div>

*屋外の道路映像。緑色は、モデルが道路と予測し、対応付けによって地面候補マスクに含まれたピクセルを示します。*

## 1. ピクセルクラスと物体インスタンス

2 台の車、道路の一部、壁が写ったフレームを想像してください。セグメンテーションタスクは、2 台の車を区別する必要があるかどうかによって異なります：

| タスク | 出力 | 2 台の車を区別できるか？ |
| --- | --- | --- |
| セマンティックセグメンテーション | ピクセルごとに 1 つのクラス ID | いいえ。両方の車のピクセルに車のラベルが付く |
| インスタンスセグメンテーション | 物体ごとに 1 つのマスクとインスタンス ID | はい。それぞれの車に固有のマスクがある |
| パノプティックセグメンテーション | 道路や壁などの領域と、識別可能な物体インスタンスを統合した結果 | はい。道路領域のクラスも保持する |

この章では、**セマンティックセグメンテーション**を使用して、ピクセルを道路、壁、車などのクラスに割り当てます。セマンティックマスクには、対象 ID、距離、高さの情報はありません。特定の車をフレーム間で追跡するには、物体の同一性に関する情報も必要です。

## 2. 画像がクラスマップになるまで

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/6a769168c7fb4465ce536068fb66a385a2afde28.png" alt="Segmentation pipeline: source image → letterbox → SegFormer-B0 logits → restore to the original size → semantic mask and ground candidates" /></div>

フレームは次の順序で処理されます：

```text
Original image → aspect-preserving resize and letterbox padding → normalized input
               → SegFormer-B0 → class logits
               → restore logits to the original image geometry → pixelwise argmax
               → semantic mask → configured class mapping → ground-candidate mask
```

**リサイズとパディング。** モデルは固定サイズの入力を受け取りますが、カメラ画像には固有のアスペクト比があります。縦横比を変えずにリサイズすることで物体の形状を保ち、残りの領域をレターボックス方式のパディングで埋めます。パイプラインは、出力を元画像に合わせられるように、スケールとパディングを記録します。現在の実装では、リサイズ画像をバイリニア法でサンプリングし、その色をモデルのチャンネル順序と正規化された値に変換します。記録した幾何情報が失われると、元のフレーム上でマスクの境界がずれます。

元画像が `W×H`、モデル入力が `Wm×Hm` の場合、スケールは `min(Wm/W, Hm/H)` です。リサイズ後の寸法は丸められ、幅または高さの残りがパディングになります。復元には**実際に丸められた寸法とパディングの位置**を使用する必要があります。パディングを含むモデルのキャンバスを元画像に直接引き伸ばすと、領域の位置がずれます。

**ロジット。** このモデルは形状 `[1,3,512,1024]` の入力を受け取り、形状 `[1,19,128,256]` のロジットを出力します。これはバッチサイズ、19 クラス、入力解像度の 4 分の 1 の高さと幅を表します。各出力位置には 19 個のスコアがあります。これらはロジットと呼ばれ、まだ確率ではありません。結果を元画像に復元した後、最も高いスコアのクラスが最終クラスになります。

**分類前に復元する。** 実装では、保存したスケールとパディングを使用し、バイリニア補間によって各クラスのロジットを元画像の対応する位置に復元します。パディングは実際のシーンの一部ではありません。その後、各ピクセルで最もスコアの高いクラスを選択します（argmax）。これらのクラス ID が `/perception/semantic_mask` を構成します。

道路と壁だけを含む説明用の例を考えます。左の出力位置のロジットが `road=4, wall=0`、右が `road=0, wall=2` だとします。左から右へ 60% 進んだ位置では、線形補間の結果は `road=1.6, wall=1.2` となり、道路が引き続き優勢です。先に両端を分類し、最近傍サンプリングでクラスマップを拡大すると、その位置は右側の壁を引き継ぎます。境界付近でのスコアの競合を保つため、**クラスを選択する前にスコアを補間します**。

幾何情報が正しくても、クラスが正しいとは限りません。幾何情報は予測を描画する位置を決め、モデルの重みは何を予測するかを決めます。屋内の家具やケーブルは道路データセットのシーンやクラスとは異なるため、幾何情報だけではそのシーンの不一致を解消できません。

## 3. セグメンテーションの評価指標を読み取る

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/9cdd9d6e2fa9a2e0ee913415eb2c10e57ebf6560.png" alt="TP / FP / FN and the IoU convention" /></div>

クラスマップの評価には、ピクセル単位でラベル付けされた正解画像が必要です。道路など、ある 1 つのクラスについて考えます：

- **TP：** 正解と予測の両方で道路であるピクセル。
- **FP：** 正解では道路ではないが、道路と予測されたピクセル。
- **FN：** 別のクラスと予測された道路のピクセル。

そのクラスの `IoU = TP / (TP + FP + FN)` です。**mIoU** はクラスごとの IoU の平均です。**ピクセル精度**は、正しく分類されたピクセルの全体に対する割合です。**FW-IoU** は、正解ピクセルに占める各クラスの割合に基づいて重み付けしたクラス IoU の平均です：`Σ(class frequency × class IoU)`。

100 ピクセルの説明用画像で、正解が地面 80 ピクセル、壁 15 ピクセル、人 5 ピクセルだとします。モデルがすべてを地面と予測しても、ピクセル精度は 80% です。地面の IoU は 80%、壁と人の IoU はゼロなので、mIoU は約 26.7%、FW-IoU は 64% です。同じ予測でも数値が異なるのは、各指標がそれぞれ、全体で正しいピクセルの数、各クラスの成績、頻出クラスの寄与度という異なる観点を評価するためです。

**クラスごとの IoU と混同行列**も確認してください。多くの人のピクセルを壁と誤分類しても、全体の精度はほとんど変わらない一方で、タスクには大きな影響を及ぼす可能性があります。これらの指標はクラス予測の品質を表します。地面クラスが正しく予測されても、安全に通過できることの証明にはなりません。

## 4. この章で SegFormer-B0 を使用する理由

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/aa16630b65003953c2aa5276a7a7bb82b2b29244.png" alt="SegFormer versus DeepLabV3+ architecture" /></div>

セマンティックセグメンテーションモデルは画像の特徴を抽出し、それらを組み合わせてクラススコアのマップを作成します。代表的な 2 つの設計では、異なる方法で文脈情報を取得します：

| アーキテクチャ | 文脈情報の取得方法 | セグメンテーション結果の生成方法 |
| --- | --- | --- |
| SegFormer | 階層型 MiT Transformer が複数のスケールで特徴を抽出する | 軽量な全層 MLP デコーダがそれらの特徴を組み合わせてロジットを生成する |
| DeepLabV3+ | 畳み込みバックボーンがアトラス畳み込みと ASPP を使用して、異なる受容野の情報を組み合わせる | デコーダが浅い層の特徴を組み合わせて物体の境界を精緻化する |

なぜ複数のスケールを使用するのでしょうか？広い道路領域にはより広範な文脈情報が役立つ一方、細いポールや物体の境界には局所的な詳細が必要です。SegFormer は複数の解像度の特徴から情報を集めます。DeepLabV3+ は異なる拡張率のアトラス畳み込み分岐を使用して異なる範囲を観察し、浅い層の特徴を組み合わせて境界を復元します。

ここで実行するパイプラインは SegFormer-B0 を使用するため、重要な考え方は**マルチスケール特徴 → ロジット → 元画像のクラスマップ**です。この表はアーキテクチャを説明するものであり、速度や精度の普遍的な順位を示すものではありません。モデルの選択は、対象シーンのラベル付きデータと運用条件によって決まります。

参考資料：[SegFormer 論文](https://arxiv.org/abs/2105.15203)、[DeepLabV3+ 論文](https://arxiv.org/abs/1802.02611)、[SegFormer モデルのドキュメント](https://huggingface.co/docs/transformers/model_doc/segformer)。

## 5. セマンティックマスクから地面候補へ

現在のモデルのクラス ID は Cityscapes に由来します。設定 `drivable_class_ids: [0]` は ID 0 の `road` を選択します。実装ではまず設定からルックアップテーブルを作成し、各ピクセルの予測クラスを確認します。選択された ID は候補マスクで 255 になり、それ以外の ID は 0 になります。したがって、道路のピクセルは 255 になり、歩道のピクセル（ID 1）は 0 のままです。リストに 1 を追加するとマッピングが変わりますが、モデルの元のクラス予測は変わりません。

| トピック | ピクセルの意味 | 確認すること |
| --- | --- | --- |
| `/perception/semantic_mask` | 0～18 のクラス ID | モデルはここをどのクラスと予測したか？ |
| `/perception/drivable_mask` | 0 または 255 | 予測されたクラスは地面候補として選択されたか？ |

トピック名の「走行可能」は、安全に通行できることを意味しません。このマスクでは、地面がロボットの重量に耐えられるか、細いケーブルや頭上の障害物があるか、ロボットの本体がその空間を通り抜けられるかは分かりません。これは**意味的な手がかり**を提供するものであり、安全な移動には形状、障害物の情報、ロボットの寸法も必要です。

## 6. 2 つの出力を確認する

スタンドアロンデモの実行中に、ROS 2 環境を読み込んだ別のターミナルで、2 つのトピックのヘッダーのサンプルを確認します：

```bash
source "$M4_CODE_ROOT/ros2_ws/install/setup.bash"
ros2 topic echo /perception/semantic_mask --once --field header
ros2 topic echo /perception/drivable_mask --once --field header
```

ブラウザーで元画像、セマンティックマップ、地面候補の表示を切り替えます。道路と別のクラスの境界を見つけ、まずモデルがどこにクラスを割り当てているかを確認し、次にマッピングが設定されたクラスのみを選択しているかを確認します。屋内の床が道路と予測された場合は、ロボットの通行が承認された経路ではなく、**道路と予測された候補**として解釈してください。

### 理解度を確認する

1. セマンティックマスクでは、隣り合う 2 台の車に異なる ID が付いていますか？フレーム間でそれらを区別し続けるには、どのような追加情報が必要ですか？
2. なぜ argmax の前にロジットを元の画像サイズに戻すのですか？境界の例で先に分類すると何が変わりますか？
3. すべてのピクセルを最も多いクラスと予測した場合でも、高く見える可能性がある指標はどれですか？ほかに何を確認すべきですか？
4. `drivable_class_ids` に歩道を追加すると、セマンティックマスクと地面候補マスクではそれぞれ何が変わりますか？

**回答：** 1. どちらの車も車クラスに属します。時間の経過にわたって区別するには、インスタンス ID または追跡 ID が必要です。2. 先に分類すると、例の中間点は壁を引き継ぎ、道路を優勢とするスコア情報が失われます。3. ピクセル精度は高いままになる可能性があります。クラスごとの IoU、mIoU、混同行列を確認してください。4. セマンティックマスクは変わりません。歩道と予測されたピクセルが候補マスクで 255 になります。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
