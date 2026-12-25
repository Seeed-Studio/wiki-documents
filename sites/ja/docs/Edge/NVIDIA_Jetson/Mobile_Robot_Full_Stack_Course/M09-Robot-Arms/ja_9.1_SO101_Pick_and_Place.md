---
title: "9.1 SO-101 によるピックアンドプレース"
description: "移動ロボットのフルスタックコース：9.1 SO-101 によるピックアンドプレース"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_so101_pick_and_place
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 9.1 SO-101 によるピックアンドプレース

[M9 ロボットアーム](M09-Robot-Arms_index.md) · [10.1 移動マニピュレーション](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

グリッパーが下降するときの指先に注目してください。指先はおもちゃのバナナの両側に着地する必要があります。指を閉じたら、アームはバナナをフェンスに当たらない高さまで持ち上げなければなりません。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts the banana over the fence and places it in the tray" /></div>

*図 9.1-1. カメラは 2 台の SO-101 アームの間に設置されています。一方のアームが固定された取り付け位置から物体をつかみます。*

## 学習目標と前提条件

- カラー画像と深度画像を使って物体の位置を特定する。
- グリッパーが上方で待機し、下降して持ち上げられるかを確認する。
- 録画を使って、把持が失敗する可能性のある箇所を見つける。

[カメラキャリブレーション](../M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md)と [M4 物体検出](../M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md)は、役立つ基礎知識を提供します。セクション 3 はロボットなしで実行できます。

## 1. 把持点を特定する

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/rgbd.jpg" alt="A Gemini 2 color image and its aligned depth view" /></div>

*図 9.1-2. Gemini 2 は左側のカラー画像と右側の深度画像を取得します。一部のピクセルには使用可能な深度がありません。*

バウンディングボックスには、わらやフェンスの支柱、隙間が含まれることがあります。YOLO を使ってバナナをセグメンテーションし、その輪郭内の深度値を探します。

| カメラフレーム | YOLO セグメンテーション |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/banana.png" alt="RGB crop from the camera recording" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/annotated.png" alt="The segmented banana above the fence" /> |

*図 9.1-3. 左の画像に対して、ロボットの YOLO26n-seg の重みを使い、オフラインで推論を実行しました。0.93 というスコアは、このフレームにおける検出の信頼度を示します。把持の安定性については何も示していません。*

[ビジョンコード](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/yolo_grasp.py)は、対象の中心を囲む 5 × 5 のウィンドウから処理を開始します。マスク内の有効な深度値の中央値を優先して使用します。有効な値が少なすぎる場合は、近くのピクセルを確認し、ウィンドウを 9 × 9、次に 15 × 15 に拡大します。それでも不足する場合は、対象全体の中央値を使用します。

補正済み画像において、`(u, v)` を対象のピクセル、`fx, fy, cx, cy` をカメラの内部パラメータとすると、カメラ座標系での点は次のようになります。

```text
X = (u - cx) × Z / fx
Y = (v - cy) × Z / fy
Z = depth in metres
```

カメラはアームの間に設置されています。[URDF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/models/dual_so101_gemini2_20mm.urdf) には、取り付け面 `mount_plane` に対するカメラの位置が記述されています。カメラブラケットを移動した場合は、この変換を確認してください。取り付け位置がずれていると、マスクが正確でも常に同じ方向に外れることがあります。

## 2. グリッパーはどの位置に到達する必要があるか？

取り付け座標系では、`x` は前方、`y` は左、`z` は上を向いています。カメラは物体の表面上の点を測定します。指を物体の両側に下ろすために、[コントローラー](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/robot_controller.py)は選択したアームのオフセットを使ってその点を調整します。

補正後の把持点が取り付け面から 5 cm 上にあるとします。開いたグリッパーはその点の 6 cm 上で待機し、下降して物体をつかんだ後、8 cm 持ち上げます。3 つの高さは **11、5、13 cm** です。

[逆運動学ソルバー](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/kinematics.py)は各位置の関節角度を求め、それを次の位置の計算の開始点として使用します。動作前に 3 つすべてを確認することで、アームが物体に届いても持ち上げられないケースを検出できます。

## 3. オフライン演習：バナナをさらに遠くへ移動する

[コースリポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course)のルートから始めます。この演習では左アームのモデルを使用し、カメラ、シリアルデバイス、実行中のサービスは必要ありません。

```bash
cd projects/mobile_manipulation
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/arm_only.py
```

デフォルトの対象位置 `(0.18, 0.14, 0.05)` は、オフセットが適用済みのメートル単位の学習用例です。この座標は録画とは無関係です。

| 出力 | 高さ | 確認する動作 |
| --- | ---: | --- |
| `hover` | 11 cm | 開いたグリッパーを物体の上で保持する |
| `grasp` | 5 cm | 下降して指を閉じる |
| `lift` | 13 cm | 物体を持ち上げる |

3 つの確認結果はすべて `OK` になるはずです。左右の位置と高さを変えずに、対象を前方 90 cm の位置に移動します。

```bash
python scripts/arm_only.py --xyz 0.90 0.14 0.05
```

最初の行には `hover` と `UNREACHABLE` が表示されます。アームはバナナの上にある開始位置に到達できないため、演習は停止します。いくつかの中間距離を試してください。これらの高さで、アームが 3 つの位置すべてに到達できるのはどの距離まででしょうか？

演習スクリプトの全体は GitHub で公開されています：[arm_only.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py)。

## 4. 動画で把持と配置を確認する

| 接近 | 配置 |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/grip.jpg" alt="Gripper descending toward the banana" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/place.jpg" alt="Arm carrying the banana back over the tray" /> |

物体を持ち上げた後、アームはトレイの上にあるあらかじめ設定された姿勢に移動し、グリッパーを開いて折りたたまれます。この演習では 3 つの位置で関節角度を確認します。動画を見て、バナナが指の間に保持され、フェンスを越えてトレイに置かれることを確認してください。

| 症状 | 最初に確認すること |
| --- | --- |
| 検出されたが把持点がない | 深度データの取得範囲と RGB 画像と深度画像の位置合わせを確認します。 |
| 同じ方向に繰り返し外れる | カメラの座標変換、関節のゼロ位置、各アームのオフセットを確認します。 |
| グリッパーが空振りする | 横から下降時の高さを確認し、手首の向きと指の間隔も確認します。 |

[次へ · 10.1 移動マニピュレーション](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡手段をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
