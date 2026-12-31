---
title: "モバイルロボット向け TensorRT を用いた Jetson YOLO 物体検出"
description: "移動ロボットのフルスタックコース：4.1 YOLO による物体検出：学習済みモデルから TensorRT まで"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_yolo_object_detection_tensorrt_deployment
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.1 YOLO による物体検出：学習済みモデルから TensorRT まで

## 概要

### コースコードの実行方法

クローンしたコースのソースから以下のコマンドを実行します。`M4_CODE_ROOT` をチェックアウト先に合わせて一度変更してください：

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

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/ZDIIbrRovoXY93x5OKAczK2NnNd.png" alt="Course Overview" /></div>

カメラからはピクセルで構成された画像全体を取得できますが、フレーム内に何があり、それがどこにあるかは分かりません。物体検出は、各対象がどのクラスに属し、ピクセル座標上のどこにあるかという、まさにこの2つの問いに答えます。2.4の終了時点では、リアルタイムで更新される俯瞰画像を得ました。その画像からは「地面がどのように広がっているか」は分かりますが、「道路上に何があるか」は分かりません。M4では検出から始めてこの情報を追加します。本章では、広く使われている物体検出器 YOLO を入り口として取り上げます。

### このレッスンで学ぶこと

| 段階     | 理解すること                                                                              | 最終的にできること                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 読み解く      | モデルの出力 `[1, 84, 8400]` の意味と、信頼度、IoU、mAP がそれぞれ何を示すか    | 後処理をブラックボックスとして扱わずに検出結果を読み解く                                |
| デプロイする    | PyTorch → ONNX → TensorRT の3段階のエクスポートと、エンジンがハードウェアやバージョンに依存する仕組み | あるエンジンを別のマシンで使えるかを明確に説明し、入力形状が固定される理由を理解する |
| 統合する | 検出結果が ROS 2 トピックになる仕組み：メッセージ型、QoS、タイムスタンプ、空フレーム                 | `/perception/detections` の主要な設計をすべて読み解き、後続処理が何に依存するかを理解する                     |
| 検証する    | 検出パイプラインの性能を測定する方法と、記録すべき条件            | 再現可能で比較可能な測定記録を作成する                                                    |

### 学習目標

- YOLO の出力テンソル `[1, 84, 8400]` の各次元の意味と、8400という数値の導出方法を説明する。

- レターボックス方式のスケーリングとパディング、および逆変換で同じ `s`、`dw`、`dh` を再利用する必要がある理由を理解する。

- IoU、mAP@0.5、mAP@0.5:0.95、適合率 / 再現率の定義上の違いを説明し、mAP を報告する際に併記すべき条件を把握する。

- PyTorch → ONNX → TensorRT の3段階それぞれが何を解決するか、またエンジンが GPU アーキテクチャと TensorRT のバージョンに依存する理由を説明する。

- J501 で `bev_detection` 検出パイプラインを実行し、`ros2 topic` を使って出力メッセージの型、QoS、タイムスタンプを確認する。

- M4.1とM4.2の責任範囲の境界を説明する。具体的には、検出ノードが `id` を設定しない理由と、空フレームもパブリッシュする必要がある理由を説明する。

- デバイス上のスクリプトを使い、単なるフレームレートの数値ではなく、条件を含む性能測定記録を作成する。

### ハードウェアとソフトウェアのチェックリスト

- プラットフォーム：reComputer Robotics J501（Jetson AGX Orin 32GB）
- JetPack 6.2.1
- ROS 2 Humble
- GMSL または USB カメラ

### 前提条件

- システムへの書き込みが完了していること：[1.2 JetPack 6.2 システムの書き込みと基本設定](https://seeedstudio.feishu.cn/docx/UweQdPUKYobmfMxYjZkcy1ZpnNh)に従ってください。
- `ros2 topic list` / `ros2 topic echo` / `ros2 topic info -v` を使ってトピックと QoS を確認できること。本章では ROS 2 ノードを作成する必要はありません。
- 一般的な基礎知識：Python 3 の基本的な使い方（テンソルの形状の読み取り、配列のスライスの確認）。

### 実行時のプレビュー

Jetson 上で `$M4_CODE_ROOT` から `./scripts/m4/run_m4_1_demo.sh` を実行すると、検出を単独で実行できます。ブラウザでモジュールを切り替えるには、`./scripts/m4/run_m4_web_hub.sh` を実行し、`http://<Jetson-IP>:8080/m4/1` を開いて「4.1 Detection」を選択します。どちらも `/perception/detections` をパブリッシュするため、2つのカメラパイプラインを同時に起動しないでください。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_runtime_m41_detection.png" alt="M4.1 running on the Jetson's physical indoor camera, with detection labels and scores" /></div>

## 最初に読む：画像から検出ボックスまで

### モデルの出力：中心点、幅と高さ、信頼度

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/X0IebHJTPocTj3x7x0LcxEgRnHh.gif" alt="What the Model Outputs: Center Point, Width and Height, and Confidence" /></div>

YOLO は少数の最終ボックスを直接出力するのではなく、まず複数のスケールで多数の予測候補を生成します。**YOLO11、640×640の入力、COCO の80クラス**を例にすると、通常の推論生出力テンソルの形状は次のとおりです：

`[1, 84, 8400]`

3つの次元はそれぞれ次を意味します：

- `1`：バッチサイズ

- `84 = 4 + 80`：4つのボックスパラメータ + 80個のクラススコア

- `8400`：予測位置の総数

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/yolo11.png" alt="YOLO11 output layout" /></div>

8400個の予測位置は、ストライド8、16、32の特徴層に対応する3つの異なるスケールから得られます：`80×80 + 40×40 + 20×20 = 8400`。つまり、YOLO は異なる解像度の特徴マップ上で同時に予測します。高解像度の層は小さな対象の検出に優れ、低解像度の層はより大きな受容野を持ちます。モデルは各予測位置について、最終的に次を出力します：

`[cx, cy, w, h, class_0, class_1, ..., class_79]`

ここで `cx` と `cy` は予測ボックスの中心点、`w` と `h` はその幅と高さです。通常の YOLO11 推論出力では、これらのボックスパラメータはすでにデコードされており、通常はネットワークへの入力画像の座標系、例えば640×640入力におけるピクセル座標に対応します。続く80個の値は、**各クラスに対するモデルの予測スコア**です。候補ボックスについては、通常、最大のクラススコアをそのボックスの信頼度とし、対応するクラスを予測クラスとします。そのスコアが設定された `conf` 閾値を下回る場合、候補ボックスはそのまま破棄できます。そのため、8400個の候補がすべて最終結果に残るわけではありません。一般的な後処理の流れは次のとおりです：

`8400 candidates → confidence filtering → NMS → final detection boxes`

### 指標の定義：IoU、mAP、適合率 / 再現率、混同行列

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/THqIbcVPuovArkxO4VAcgyhdngh.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

共通部分と和集合の比率（IoU）は、予測ボックスと正解ボックスの重なり具合を測定します。「正しい検出 / 誤った検出」を判定するための閾値として使われ、各 mAP 指標の閾値の基準となります。

$\mathrm{IoU} = \frac{|A \cap B|}{|A \cup B|}$。**A は予測ボックス、B は正解ボックス**です。分子は両者の共通部分の面積、分母は和集合の面積です。IoU が1に近いほど、2つのボックスはよく一致しています。mAP@0.5 では、IoU のマッチング閾値に0.5を使用します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/MTT0bEIBdoVIKuxTsMccUISwnPb.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

- **mAP@0.5**：IoU 閾値を0.5に固定し、各クラスの適合率–再現率曲線の下面積（平均適合率、AP）を計算してから、全クラスの AP を平均します。

- **mAP@0.5:0.95**：0.5から0.95まで0.05刻みの10個の IoU 閾値について結果を平均します。ボックスの位置特定精度により敏感であり、COCO でよく使われる主要指標です。

- **適合率**：P = TP / (TP + FP)。「報告したボックスのうち、実際に正しいものはいくつか」を示します。`conf` 閾値を上げると上昇します。

- **再現率**：R = TP / (TP + FN)。「フレーム内に実際に存在する対象のうち、いくつを検出できたか」を示します。`conf` 閾値を上げると低下します。

### PyTorch から TensorRT へ：3段階のエクスポート

まず、当然生じる疑問に答えます。モデルはどこから来るのでしょうか。このページで使用する `yolo11n` は、Ultralytics が公開した COCO の学習済み重みであり、自分で学習させる必要はありません。対象シーンのクラスが COCO と大きく異なる場合（例えば、作業台で特定の部品を認識する場合）は、まず独自のデータでファインチューニングする必要があります。これは本章で扱うデプロイパイプラインとは重ならない、別の学習ワークフローです。本章は「すでにモデルを持っている」状態から始めます。

デプロイには3つの段階があり、それぞれ個別に検証できます。問題が発生した場合は、まずどの段階で起きているかを特定してから、パラメータを変更してください。

1. **PyTorch → ONNX**：

```bash
yolo export model=yolo11n.pt format=onnx simplify=True dynamic=False
```

- **simplify=True** は冗長なノードを統合し、ビルド時にサポートされていない演算子が現れる可能性を減らします。
- **dynamic=False** は入力形状を固定し、代わりにビルド時にメモリ割り当てを決定できる静的なエンジンを生成します。

2. **ONNX → TensorRT エンジン**：

```bash
trtexec --onnx=yolo11n.onnx --saveEngine=yolo11n_fp16.engine --fp16 --memPoolSize=workspace:4096
```

ここでは演算子の融合、レイヤーの選択、カーネルの自動チューニングが行われるため、同じ ONNX からビルドしたエンジンでも、TensorRT のバージョンや **GPU が異なる環境間では移植できません！**

3. **出力仕様を確認する**：このマシンでのエンジンの出力は `output0: float32[1, 84, 8400]`、つまり1対多の経路であるため、後処理に NMS を含める必要があります。エクスポート時の選択は計算グラフに組み込まれるため、読み込み時にパラメータを再度渡してもグラフは再構築されません。

**エンジンは GPU アーキテクチャと TensorRT のバージョンに紐付いている**ため、デバイスを変更する場合は再ビルドが必要です。これは設定の問題ではなく、シリアライズされたエンジンの本質です。保存されるのはコンパイル済みのカーネルとスケジューリング計画であり、移植可能な中間表現ではありません。

エクスポートが完了したら、まず ONNX 自体が有効であることを確認し、その後 trtexec に渡します。

```bash
python3 -c "import onnx; m=onnx.load('yolo11n.onnx'); onnx.checker.check_model(m); print(len(m.graph.node))"
```

ノード数が想定と大きく異なる場合は、`simplify` が統合すべきでない演算子を統合しています。戻って `simplify=False` でもう一度エクスポートしてください。

**一言で覚えるなら**：ONNX は「**演算子がどのように記述されているか**」を示し、エンジンは「**この GPU で最速で実行する方法**」を示します。

### 精度モード：FP32 と FP16

| 精度モード | ビルド方法                     | コスト                                                                                                                                                                                                                   |
| -------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FP32           | 精度フラグなしで trtexec を実行 | 精度の基準となり、レイテンシが最も高い。精度比較の基準値として使用する                                                                                                                  |
| FP16           | `--fp16` を追加                     | AGX Orin の Tensor Core は半精度をネイティブにサポートし、メモリアクセスと演算の両方を同時に半減する。実際の効果はレイヤー構造に依存するため、同じ条件で測定して表に記入する |

### 前処理と後処理：レターボックスと座標の復元

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/resize.png" alt="Letterbox scaling" /></div>

前処理では、ネットワークが固定サイズの正方形入力しか受け付けない一方、カメラは任意のアスペクト比のフレームを供給するという矛盾を解消する必要があります。直接引き伸ばすと対象物のアスペクト比が変わり、ボックス回帰に誤った形状を学習させてしまうため、レターボックス（アスペクト比を維持した拡大縮小＋グレーのパディング）を使用します。

まずスケールを計算し、次に余白を計算します。この2つの手順によって、後処理で元画像の座標を復元できるかどうかが決まります。

$s = \min\left(\frac{640}{W_{src}},\ \frac{640}{H_{src}}\right)$

ここで、$W_{src}$ / $H_{src}$ は元画像の幅と高さ、$s$ はスケールです。拡大縮小後の新しいサイズは $(\mathrm{round}(W_{src}\cdot s),\ \mathrm{round}(H_{src}\cdot s))$ となり、残りの部分は左右および上下に均等にグレー値 114 でパディングします。余白は $d_w$ と $d_h$ で表します。逆変換は、モデルが出力したボックス座標から余白を引き、スケールで割るだけです。

$x_{src} = \frac{x_{model} - d_w}{s}, \quad y_{src} = \frac{y_{model} - d_h}{s}$

ここで最もよくある間違いは、`dw` / `dh` を拡大縮小後のサイズとして扱うこと、またはネットワーク入力のレイアウトが CHW であることを忘れて HWC をそのまま入力することです。コードを書く際は、これらの手順を関数にまとめ、逆変換でも同じ `s`、`dw`、`dh` を再利用してください。これにより、誤差は整数への丸めによる1ピクセル以内に収まります。

```python
import cv2
import numpy as np

def letterbox(img, new_shape=640, color=114):
    h, w = img.shape[:2]
    s = min(new_shape / w, new_shape / h)
    nw, nh = int(round(w * s)), int(round(h * s))
    resized = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_LINEAR)
    canvas = np.full((new_shape, new_shape, 3), color, dtype=np.uint8)
    dw, dh = (new_shape - nw) // 2, (new_shape - nh) // 2
    canvas[dh:dh + nh, dw:dw + nw] = resized
    return canvas, s, dw, dh

def to_nchw_bgr2rgb(canvas):
    x = canvas[:, :, ::-1].astype(np.float32) / 255.0        # BGR -> RGB, normalized to 0-1
    return np.ascontiguousarray(x.transpose(2, 0, 1))[None]  # HWC -> 1CHW
```

後処理には4つの手順があり、デバイス上の `bev_detection` はまさにこの流れに従います。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/nms.png" alt="Non-maximum suppression (NMS)" /></div>

1. **信頼度によるフィルタリング**：8400個の予測点のうち、i 番目の点のクラススコアは `output[4 + c][i]` にあり、「i 行目の5列目から84列目」ではありません。このレイアウトに従って各点の最大クラススコアを取得し、`conf` のしきい値を下回る場合はその点全体を破棄します。このマシンでは `confidence_threshold` のデフォルト値は 0.25 です。検出漏れが多い場合は、0.1 に下げて再確認してください。

2. **座標変換**：(cx, cy, w, h) を左上と右下の角の座標 (x1, y1, x2, y2) に変換します。

3. **非最大値抑制**：同じクラス内でスコア順に並べ、すでに保持されたボックスとの IoU が `iou` のしきい値を超えるボックスを抑制します。このマシンでは `nms_threshold` のデフォルト値は 0.45 です。この処理はシングルスレッドで計算量は O(n²) です。候補点が8400個ある場合、最悪で約3500万回の IoU 計算が必要となるため、このパイプラインで最も注意すべきコストです。

4. **座標の復元とクリッピング**：上記の2つの式を使って元画像の座標に戻し、ボックスがフレームの外に描画されないよう画像の境界でクリッピングします。

NMS はクラスごとに実行されるため、異なるクラスの対象物が重なっていても両方が保持されます。逆に、同じ対象物に2つのクラスが割り当てられた場合は、2つのボックスが重なって表示されます。異なるクラス間でも互いに抑制したい場合は、クラスを区別しない NMS に切り替えることができますが、このページでは扱いません。

### 全体像：このパイプラインの動作

理論を確認しましたが、まだ急いでコマンドを入力しないでください。この図は `bev_detection` パイプラインの全体像です。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_1_detection_pipeline.png" alt="Detection pipeline overview: the journey of one frame and model preparation" /></div>

**1. カメラが画像を生成します。** GMSL カメラは `/dev/video0` から、生の YUY2 形式でフレームを継続的に生成します。

**2. デコードして配信します。** `csi_camera_publisher.py` は GStreamer を使って YUY2 を BGR カラー画像にデコードし、`sensor_msgs/Image` としてまとめて `/perception/cameras/front/image` に配信します。以降は、どのノードでもこの画像ストリームを購読できます。上流がこのスクリプトでない場合（例えば、別のモジュールが異なる画像名前空間で配信している場合）は、`camera_adapter_node` を間に挟むことができます。このノードは転送のみを行い、推論には関与しません。

**3. 検出ノードが処理を引き受けます。** `yolo_trt_node` はフレームを受信するたびに、次の3つの処理を行います。

- **前処理（CPU）**：640×640 へのレターボックスによる拡大縮小、グレーのパディング、BGR から RGB への変換を行います。大きな写真を正方形の枠に収めるようなもので、後で復元できるようスケールと余白を記録します。
- **推論（GPU）**：TensorRT エンジンは `1×3×640×640` を受け取り、`1×84×8400` を出力します。8400個の候補位置があり、それぞれがボックス座標と80個のクラススコアを返します。
- **後処理（CPU）**：信頼度によるフィルタリング（デフォルト 0.25）、NMS による重複除去（デフォルト 0.45）を行い、前処理で記録したスケールと余白を使ってボックスを元画像の座標に復元します。

**4. 結果を配信します。** 検出されたボックスは `vision_msgs/Detection2DArray` としてまとめられ、`/perception/detections` に配信されます。これは下流で直接利用できる標準の ROS 2 の2D検出メッセージです。このメッセージには3つの意図的な設計があります。タイムスタンプは再付与せず元画像から引き継ぐこと、対象物がない場合も空の配列を配信すること、そして `id` を空のままにすることです。最初の2つは理解しやすいでしょう。`id` は 4.2 のトラッカーの追跡 ID 用に予約されています。検出ノードがこれを埋めてしまうと、追跡処理は「前のフレームから続く既存の対象物」と「検出器が独自に付けた番号」を区別できなくなります。

**5. トラッキングへの引き渡し（破線）。** ここで検出ノードの責務は終わります。検出ノードは「このフレームで何が見えたか」だけを返します。「前のフレームと同じ対象かどうか」は 4.2 の ByteTrack が引き継ぎ、各ボックスに安定したトラック `id` を設定します。

右側の分岐はエンジンの生成元を示しています：`yolo11n.pt → yolo11n.onnx → trtexec --fp16 → yolo11n_fp16.engine`。エンジンはこの GPU 向けにコンパイルされた成果物です。デバイスや TensorRT のバージョンを変更した場合は再ビルドが必要です。メイン経路では、すべてのフレームでこのエンジンを使用し、元のモデルには再びアクセスしません。

最後に QoS について補足します。画像トピックはすべて `SensorDataQoS`（ベストエフォート）を使用します。1 フレームの欠落は問題になりませんが、古いフレームを再送すると遅延が蓄積するだけです。サブスクライバー側でも同じ設定を使用する必要があります。そうしないと DDS が接続を確立できず、「パブリッシャーにはデータがあるのに、サブスクライバーは何も受信しない」という状態になります。トラブルシューティングには、この問題専用の項目があります。

全体像を把握したら、次はパイプラインを実行し、各設計を `ros2 topic` で検証します。

## ハンズオン：検出モデルを実行して ROS 2 トピックに出力する

4 つのステップがあり、それぞれの出力を検証できます。すべてのコマンドは J501 上で実行し、作業ディレクトリは `$M4_CODE_ROOT` です。実行前に、電源モードが MAXN であることを確認してください。そうしないと、後で測定する数値を比較できません。

### ステップ 1：環境、モデルの成果物、ノードを確認する

後で環境の問題を操作ミスと取り違えないよう、まずモデル、ラベル、ノードがすべて準備できていることを確認します。

```bash
cd "$M4_CODE_ROOT"

# Model artifacts
ls -l models/m4/detection/engines/yolo11n_fp16.engine
ls -l models/m4/detection/labels/coco.names

# Installed executable
ls -l install/bev_detection/lib/bev_detection/yolo_trt_node

# Check the installed version
python3 -c "import tensorrt as trt; print('trt', trt.__version__)"   # 10.3.0
```

エンジン、ラベル、実行ファイルはいずれも不可欠です。`4.1-yolo-object-detection/ros2/bev_detection/config/yolo.yaml` の設定には `expected_trt_version: "10.3"` も宣言されています。バージョンが一致しない場合は、対象デバイス上でエンジンを再ビルドしてください。

### ステップ 2：既存のデモを起動する

このステップでは、実際に検出パイプラインを実行します。

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_demo.sh
```

スクリプトはデフォルトで `CAMERA_SOURCE=csi` を使用し、`/dev/video0` を読み取り、1920×1080@30 の画像をパブリッシュします。その後、画像を `yolo_trt_node` に渡し、デバッグ画像を `/perception/demo/m4_1` にパブリッシュします。

オプションの切り替え項目（すべて環境変数）：`CAMERA_SOURCE`、`CAMERA_DEVICE`、`CAMERA_WIDTH` / `CAMERA_HEIGHT` / `CAMERA_FPS`、`VIEWER`、`DURATION`。

### ステップ 3：`/perception/detections` メッセージを検証する

次に、トピックの存在を確認するだけでなく、全体像で示した 3 つの意図的な設計を一つずつ検証します。

```bash
ros2 topic list | grep perception
ros2 topic info -v /perception/detections
ros2 topic hz /perception/detections
ros2 topic echo /perception/detections --once
```

一つずつ確認します：

- **メッセージ型**は `vision_msgs/msg/Detection2DArray` です。

- **QoS** は `BEST_EFFORT` / `KEEP_LAST`（深さ 10）/ `VOLATILE` で、サブスクライバー側の `SensorDataQoS` に対応します。

- **タイムスタンプと frame_id** は現在時刻ではなく、元画像のものと一致します。`/perception/cameras/front/image` と `/perception/detections` の `header.stamp` を並べて比較すると、両者は同一になるはずです。

- **空のフレームでもメッセージをパブリッシュします**：カメラを検出可能な対象のない場面に向け、`/perception/detections` が引き続き連続してパブリッシュされ、`detections` が空の配列であることを確認します。カメラを取り外しても、この設計は検証できません。前提となるのは「推論が完了した入力フレーム」だからです。厳密に確認するには、`./scripts/m4/test_empty_frame_contract.sh` を使用します。

- **`id` フィールドは空です**：`ros2 topic echo /perception/detections --field detections[0].id` に有効な値が表示されないはずです。このフィールドへの値の設定は 4.2 の役割です。

### ステップ 4：性能の測定方法

最終的に必要なのは、単独のフレームレートではなく、すべての条件を記録した測定結果です。

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_benchmark.sh 30
```

スクリプトは実際のカメラ入力を使って、このパイプラインのフレームレートと遅延を測定し、結果を `output/m4/4.1` に保存します。

**このページでは目標フレームレートを示していません。** 理由は 2 つあります。第一に、リポジトリ内の 2 つの設計文書には同じエンジンについて矛盾する測定値が記載されており、どちらにも測定条件が記されていません。第二に、フレームレート自体が電源モード、カメラの解像度、撮影場面に大きく依存します。条件をすべて記録したうえで、自分で測定してください。

### 合格基準

| 確認項目                      | 合格基準                                                                                                                             | 不合格時に最初に確認すること                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| 環境の自己確認     | エンジン、`coco.names`、`yolo_trt_node` の 3 つがすべて存在し、TensorRT のバージョンが 10.3.x である                                           | `colcon build` を実行したか、エンジンが別の TensorRT バージョンでビルドされたものに置き換えられていないか |
| メッセージと QoS            | `/perception/detections` の型が `vision_msgs/msg/Detection2DArray` で、QoS が `BEST_EFFORT` / `KEEP_LAST`（深さ 10）/ `VOLATILE` である | サブスクライバー側でも `SensorDataQoS` を使用しているか（トラブルシューティングの「後段で何も受信しない」を参照）                  |
| タイムスタンプの継承      | 検出メッセージの `header.stamp` が元画像と一致する                                                                            | タイムスタンプが `now()` で再設定されていないか                                                                    |
| 空フレームの動作       | 対象のない場面でもトピックがパブリッシュされ続け、`detections` が空の配列である                                                 | ボックスの集合が空の場合にノードが早期リターンしていないか                                                                       |
| 責務の境界 | `detections[i].id` が空である                                                                                                                | トラッキングの ID ロジックが誤って検出ノードに書き込まれていないか                                               |
| 座標の復元     | 既知のピクセル位置にある対象で検証し、復元誤差が 1 px 以内である                                                       | `dw` / `dh` にスケーリング後のサイズを使用したか、`s` が再計算されていないか                                                     |
| 測定記録         | 7 つの条件がすべて記載され、スクリプトの生の出力が添付されている                                                                       | フレームレートだけをコピーし、条件を省略していないか                                                        |

## よくある質問とトラブルシューティング

### 検出ボックスが全体的にずれている、またはスケールが正しくない

- **症状**：クラスと信頼度はすべて正常ですが、ボックスの位置が一方向に一定してずれているか、ボックスが対象より大きい、または小さくなっています。

- **原因**：Letterbox の逆変換で誤った `dw` / `dh` を使用した、画像を HWC のままネットワークに直接入力した、または引き伸ばした後のサイズを使ってスケールを再計算したことが考えられます。

- **解決策**：まずモデルの入力テンソルと出力テンソルの形状を表示し、レイアウトを確認します。次に、既知のサイズの正方形画像（例えば 100×100 ピクセルの直角マーカー）を描いてパイプライン全体に通し、復元されたボックスが元の位置に戻り、誤差が 1 px 以内であることを確認します。修正する際は、前処理と後処理で同じ `s`、`dw`、`dh` を共有してください。

### フレームレートが期待値を大幅に下回る

- **症状**：別の場所から入手したエンジンを使用した場合や別のマシン上で、同じ入力に対するフレームレートが大きく異なります。

- **原因**：推論が原因である可能性は低いです。よくある原因として、前処理で CPU 上でフレームごとにリサイズしている、フレームごとに GPU を同期的に待機している、実際には FP32 エンジンを読み込んでいる、後処理で Python を使って 8400 個の予測点をループ処理していることが挙げられます。

- **解決策**：`jtop` で GPU 使用率を確認します。50% 未満であれば、ボトルネックは CPU または同期的な待機にあるとほぼ判断できます。フレームごとに前処理、推論、後処理の 3 段階の所要時間を測定し、最も時間のかかる段階から修正します。ノードが自分で差し替えた FP32 エンジンではなく、`yolo11n_fp16.engine` を読み込んでいることを確認してください。

### カメラパイプラインでフレームが欠落する

- **症状**：映像は出力されますが、ときどき途切れるか、読み取ったフレームのタイムスタンプが大きく飛びます。

- **原因**：カメラのバッファリングが過剰である、フォーマット変換が CPU 上で行われている、または実際に達成可能なフレームレートが設定値を下回っていることが考えられます。

- **解決策**：まずカメラパイプラインと推論を別々に検証します。カメラのパブリッシュノードだけを実行し、目標フレームレートに安定して到達できることを確認してから、検出を追加します。両者を混ぜたままトラブルシューティングすると、カメラと推論のどちらに問題があるのか判断できません。

### `/perception/detections` にはデータがあるが、後段で何も受信しない

- **症状**：`ros2 topic hz /perception/detections` は正常に見えますが、自分で作成したサブスクライバーはメッセージを一つも受信せず、エラーも報告しません。

- **原因**：**QoS の互換性がない**ためです。パブリッシャーは `SensorDataQoS`（ベストエフォート）を使用しています。サブスクライバーがデフォルトの信頼性重視を使用している場合、DDS は両者が接続できないと判断し、接続を確立せず、エラーも報告しません。

- **解決策**：`ros2 topic info -v /perception/detections` を使用してパブリッシャーの QoS を確認し、サブスクライバーを `rclcpp::SensorDataQoS()`（C++）または `qos_profile_sensor_data`（Python）に変更します。これはリアルタイムセンサートピックを購読する際に最もよくある落とし穴です。

### 空の検出フレームによって後段のトラック数が異常になる

- **症状**：検出を 4.2 に接続した後、対象が遮蔽されると、`lost_track_buffer` が機能していないかのようにトラックがすぐに途切れます。

- **原因**：検出ノードが `detections` の空のフレームを配信しないか、後段が「空の配列」を「メッセージ未受信」として扱っています。

- **解決策**：検出ノードが**すべてのフレームを配信**し、空のフレームでは空の配列を配信することを確認します。後段でも空の配列を有効な観測として扱い、ロストカウントを進める必要があります。この設計は M4.1 の受け入れ基準で個別に確認されます。検出ノードを変更する際は、「ボックスの集合が空の場合に早期リターンする」処理を安易に追加しないでください。

> **次のステップ：** このページの `/perception/detections` を 4.2 の複数物体追跡に渡します。追跡では検出器の再学習や検出結果の変更は行わず、同じ対象のボックスに安定した ID を割り当てることだけを担当します。検出側では、ボックスの座標精度、`iou` のしきい値、空のフレームも配信されるかどうかの 3 点が追跡性能に直接影響します。全体像ではすでに役割が明確に分けられています。検出ノードは `id` を設定せず、それは追跡の役割です。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーションチャネルをご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
