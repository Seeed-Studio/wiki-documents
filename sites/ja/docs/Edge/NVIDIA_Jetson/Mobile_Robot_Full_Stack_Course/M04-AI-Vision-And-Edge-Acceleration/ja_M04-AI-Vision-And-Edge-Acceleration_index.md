---
title: "Jetson モバイルロボット向け AI ビジョンとエッジ加速モジュール"
description: "移動ロボットのフルスタックコース：M04 AI ビジョンとエッジアクセラレーション"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M04 AI ビジョンとエッジアクセラレーション

## コースのコード

コースのリポジトリをクローンし、以下のコマンドを実行します。`M4_CODE_ROOT` にはデバイス上の対応するパスを設定してください：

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

M4 では、カメラ画像をロボットが行動に利用できる認識結果に変換します。M2 に続く内容であり、
M2 ではカメラ画像の取得、キャリブレーション、BEV スティッチングを扱いました。ここでは同じ画像を
検出、追跡、セマンティックセグメンテーション、物体の6D姿勢推定に通し、TensorRT と Isaac ROS が
J501 上での高速化を担います。各章では、この処理チェーンの1段階を取り上げ、
モデルのエクスポートから次の段階が受け取る ROS 2 トピックまでを扱います。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/assets/m4_perception_chain_dark.png" alt="M4 perception chain: four stages and their topic contracts" /></div>

*図：このモジュールの4つの処理段階と、それらをつなぐトピック。図中の章番号は
チュートリアルの順序に従っており、4.4 は6D姿勢を示します。このリポジトリでは、4.4 が
Isaac ROS FoundationPose の手法、4.5 がネイティブの NVlabs の手法です。*

## 学習内容

- YOLO の検出出力を読み取り、`[1, 84, 8400]` テンソルの内容と、信頼度、IoU、mAP がそれぞれ何を示すかを理解します。
- PyTorch から ONNX、TensorRT エンジンへと至る3段階のエクスポートと、エンジンが GPU アーキテクチャおよび TensorRT のバージョンに依存する理由を説明します。
- J501 上で `bev_detection` パイプラインを実行し、`/perception/detections` のメッセージ型、QoS、タイムスタンプを確認します。
- ByteTrack を使って各フレームの検出ボックスを安定した ID を持つトラックに変換し、症状に応じて変更すべきパラメータを把握します。
- 2つのセグメンテーション出力を読み取り、それぞれがロボットの走行可能な場所について何を示し、何を示さないかを説明します。
- FoundationPose が RGB-D フレームと物体マスクから6D姿勢を求める仕組みと、カメラ座標系の姿勢が TF を通じてロボットに伝わる仕組みを説明します。

## 各章

1. [4.1 YOLO 物体検出：学習済みモデルから TensorRT まで](/ja/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment)
2. [4.2 複数物体追跡](/ja/jetson_mobile_robot_multi_object_tracking)
3. [4.3 セマンティックセグメンテーション：ピクセルクラスから地面候補まで](/ja/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis)
4. [4.4 Isaac ROS FoundationPose：RGB-D から6D姿勢まで](/ja/jetson_mobile_robot_isaac_ros_foundationpose_acceleration)
5. [4.5 ネイティブ NVlabs FoundationPose：RGB-D から6D姿勢まで](/ja/jetson_mobile_robot_native_foundationpose_d_pose)

## 前提条件

- M2 ビジョンシステムの基礎：カメラ画像の取得、キャリブレーション、BEV スティッチング。
- JetPack 6.2.1 と ROS 2 Humble が書き込まれ、動作している J501。
- ROS 2 の基本的なコマンドライン操作：`ros2 topic list`、`ros2 topic echo`、`ros2 topic info -v`。どの章でも ROS 2 ノードを一から作成する必要はありません。
- 姿勢推定の章では、線形代数の基礎知識が必要です。行列の積と「状態と共分散」による記述を読み取れれば十分です。

## ハードウェアとソフトウェア

- NVIDIA Jetson AGX Orin 32GB（Seeed reComputer J501）
- フロントカメラが V4L2 ノード（`/dev/video0`）として公開され、1920×1080@30 で画像を取得する GMSL 1×4 カメラボード
- 姿勢推定の MVP 用に記録された RGB-D シーケンス。ライブ処理への拡張には RGB-D カメラを任意で使用可能

| コンポーネント | バージョン      |
| ------------- | --------------- |
| JetPack / L4T | 6.2.1 / R36.4.4 |
| Ubuntu        | 22.04           |
| ROS 2         | Humble          |
| CUDA          | 12.6            |
| TensorRT      | 10.3.x          |
| Isaac ROS     | 3.2             |
| Python        | 3.10            |

## コード

- [M04 コード — 第4.1章から第4.5章のソースと Isaac ROS クイックスタート](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M04-AI-Vision-And-Edge-Acceleration/code/README.md)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
