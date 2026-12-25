---
title: "移動ロボットのフルスタック開発実践"
description: "移動ロボットのフルスタック講座：reComputer J501 を使い、センサーと AI 認識から SLAM、Nav2、視覚言語ナビゲーション、マニピュレーションまでを備えた移動ロボットを構築します"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/25/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/ja/jetson_mobile_robot_course_overview/
updatedAt: '2026-12-15'
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

<div align="center">

# 移動ロボットのフルスタック開発実践
</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/banner-en.png" alt="The J501 dual-arm robot with cameras, LiDAR, SLAM, Nav2, VLN and active vision" /></div>

## ロボットの紹介

| `SIM` **[VLN によるソファの探索](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md)** | `REAL` **[SO-101 によるピックアンドプレース](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[LiDAR マッピング](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md)** | `REAL` **[ジンバル追跡](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[ステレオマッチング](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md)** | `REAL` **[周囲ビュー](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[J501 の組み立て](#ロボットの更新)** | `REAL` **[視覚誘導による後退](M10-Integrated-Projects/10.2_Vision_Based_Parking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## プロジェクト概要

**reComputer J501 と ROS 2** を使って移動ロボットを構築します。まずカメラと LiDAR センサーを接続します。次に、ロボットが物体を認識し、移動しながら部屋の地図を作成できるようにします。

シミュレーションで地図上の目的地を選び、ロボットが障害物を避けながらそこへ移動する様子を確認します。次に、「冷蔵庫を探して」という指示だけを与えてみましょう。今度はロボットがカメラを使い、移動しながら経路を選択します。

## はじめに

この講座は**10 個のモジュール**で構成されています。ロボットの組み立てが完了する前から始められます。

- **まだロボットをお持ちでない場合**：[記録されたナビゲーションの実行結果](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md)を開きます。モデルは 5 つの経路を提案しましたが、コントローラーは最初の 4 つだけを受け入れました。カメラのフレームと経路の検証結果を比較し、5 つ目が却下された理由を確認しましょう。

- **コンピューターでナビゲーションを試す**：[レッスン 6.1](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md)に従い、Ubuntu 22.04 上の ROS 2 Humble を使って Gazebo Fortress で部屋の地図を作成します。地図を保存してシミュレーションを再起動し、ロボットが地図上の自分の位置を特定できるか確認します。

- **J501 を入手したばかりの場合**：[JetPack をインストール](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md)し、[初めての ROS 2 ノードを実行](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md)します。シャーシの組み立てが済んでいる場合は、[SDK ガイド](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md)を使って配線と CAN インターフェースを確認します。次に、車輪を回さずに[モーターの状態を読み取ります](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py)。

- **ロボットに自然な言葉でタスクを指示する**：[LightNav がカメラ画像と指示を使って経路を選択する仕組み](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md)を確認します。[実習ガイド](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)に従ってモデルの重みとシーンを設定し、[レッスン 7.3 のシミュレーション](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md)で「冷蔵庫を探して」と指示してみましょう。

## 講座のハイライト

| トピック | 自分で試す |
| --- | --- |
| **カメラのタイミング** | 4 つの魚眼カメラ映像で同じ時計を読み取り、カメラ間で時刻が一致していることを確認します。 |
| **エッジ AI** | Jetson 上で TensorRT を使って YOLO を実行し、検出された各物体を追跡 ID で追います。 |
| **マッピング** | 出発点に戻り、ループ閉じ込みによって地図がどのように補正されるかを確認します。 |
| **ナビゲーション** | 地図にないコーンをロボットの経路上に置き、DWB と MPPI を比較します。 |
| **言語** | カメラのフレームと指示から一連のウェイポイントに至るまで、LightNav の予測を追跡します。 |
| **駆動制御** | 画像上の誤差をパン・チルト指令に変換し、移動する対象を中央に戻します。 |

## 講座のロードマップ

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/roadmap-en.png" alt="Course roadmap: M9 covers pick and place, M10 covers mobile manipulation and reverse parking" /></div>

移動ロボティクスが初めての場合は、M1 から始めて実線の矢印に沿って進んでください。

**M4 の後は、M7 の「冷蔵庫を探して」シミュレーションに直接進めます。** M6 ではナビゲーションと障害物回避を扱います。M7 の前に学習することも、実験後に戻って学習することもできます。M6 から M7 への破線の矢印はそのことを示しています。

## 講座のモジュール

**33 のレッスンには英語版と中国語版の入り口があります。** レッスン番号を開くとガイドを確認できます。レッスン 1.3 では、ツールのインストールについて Jetson 入門講座を案内しています。

| モジュール | 学習内容とレッスン | 状態 |
| --- | --- | --- |
| **[M1 · Jetson のセットアップ](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md)** | JetPack をセットアップし、ROS 2 ノードを実行します。[1.1 ハードウェア](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md) · [1.2 書き込み](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) · [1.3 ツール](M01-Platform-and-Dev-Environment/1.3_Installation_of_Common_Tools.md) · [1.4 ROS 2 ノード](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md) | 公開済み |
| **[M2 · カメラシステム](M02-Fundamentals-of-Vision-Systems/M02-Fundamentals-of-Vision-Systems_index.md)** | カメラを同期し、画像を合成して俯瞰ビューを作成します。[2.1 GMSL2](M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration.md) · [2.2 深度](M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception.md) · [2.3 キャリブレーション](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md) · [2.4 BEV 合成](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md) | 公開済み |
| **[M3 · センサーフュージョン](M03-LiDAR-and-Multi-Sensor-Fusion/M03-LiDAR-and-Multi-Sensor-Fusion_index.md)** | LiDAR、IMU、車輪のデータを組み合わせます。[3.1 点群](M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) · [3.2 IMU と CAN-FD](M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration.md) · [3.3 位置合わせ](M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment.md) · [3.4 EKF](M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | 公開済み |
| **[M4 · AI ビジョン](M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md)** | 検出、追跡、セグメンテーションのモデルをデプロイします。[4.1 YOLO と TensorRT](M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment.md) · [4.2 追跡](M04-AI-Vision-And-Edge-Acceleration/4.2_Multi_Object_Tracking.md) · [4.3 ピクセルマスク](M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis.md) · [4.4 Isaac ROS による姿勢推定](M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration.md) · [4.5 ネイティブ 6D 姿勢推定](M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose.md) | 公開済み |
| **[M5 · 3D マッピングと SLAM](M05-3D-Reconstruction-and-SLAM/M05-3D-Reconstruction-and-SLAM_index.md)** | ループ閉じ込みでドリフトを補正し、3D 地図を構築します。[5.1 オドメトリ](M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) · [5.2 ループ閉じ込み](M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) · [5.3 3D ジオメトリ](M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction.md) · [5.4 セマンティックマップ](M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding.md) · [5.5 地図の再利用](M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | 公開済み |
| **[M6 · ナビゲーション](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md)** | Nav2 を使って地図作成、自己位置推定、障害物回避を行います。[6.1 Nav2 のセットアップ](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) · [6.2 経路計画](M06-Localization-Navigation-and-Path-Planning/6.2_Global_and_Local_Path_Planning.md) · [6.3 動的障害物](M06-Localization-Navigation-and-Path-Planning/6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) · [6.4 複数ロボットのチーム](M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | 公開済み |
| **[M7 · 視覚言語ナビゲーション](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md)** | MuJoCo で LightNav の制御ループを実行します。[7.1 VLN の基礎](M07-Vision-Language-Navigation/7.1_VLN_Fundamentals.md) · [7.2 LightNav](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md) · [7.3 閉ループ制御](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md) | 公開済み |
| **[M8 · アクティブビジョン](M08-PTZ-and-Active-Vision/M08-PTZ-and-Active-Vision_index.md)** | 画像上の誤差を使ってジンバルを制御します。[8.1 ジンバル追跡](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) · 8.2 ジンバルとベースの制御（作成中） | 公開済み |
| **[M9 · ロボットアーム](M09-Robot-Arms/M09-Robot-Arms_index.md)** | 深度から把持点を特定し、グリッパーが届くか確認します。[9.1 SO-101 によるピックアンドプレース](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md) | 公開済み |
| **[M10 · 総合プロジェクト](M10-Integrated-Projects/M10-Integrated-Projects_index.md)** | [10.1 移動マニピュレーション](M10-Integrated-Projects/10.1_Mobile_Manipulation.md) · [10.2 視覚誘導による後退駐車](M10-Integrated-Projects/10.2_Vision_Based_Parking.md) | 公開済み |

## 主要ハードウェア

実習に応じて機器を選択してください。M6 はシミュレーションで実行でき、レッスン 8.1 は移動ベースなしで取り組めます。また、シャーシの組み立てにアームは不要です。

| 項目 | コースの構成 |
| --- | --- |
| コンピューティング | Jetson AGX Orin、JetPack 6.2、ROS 2 Humble を搭載した reComputer Robotics J5012 |
| ビジョン | まずカメラを 1 台用意します。選択した実習に合わせて CSI、GMSL2、RGB-D から選びます。 |
| 自己位置推定 | LiDAR、IMU、車輪オドメトリを使用し、屋外作業では GNSS も使用します。 |
| 駆動 | DM-H65 差動駆動とパン・チルトユニット。2 本の SO-101 アームはオプションです。 |
| インターフェース | センサーには CAN-FD、UART、Ethernet を使用します。シャーシドライバーは Classic CAN を使用します。 |
| 電源 | シャーシ用バッテリーと各デバイスに適した電源。各入力の定格を確認してください。 |

### シャーシの部品表

以下の価格は元の文書に記載された参考価格です。送料、税金、輸入関税、価格変動は含まれていません。

#### 機械部品と電気部品

| 部品 | 型番 / 仕様 | 数量 | 参考単価 | 参考合計 | 購入リンク |
| --- | --- | ---: | ---: | ---: | --- |
| ハブモーター（ドライバー付き） | DM-H65 | 2 | 102.00 米ドル | 204.00 米ドル | [Taobao](https://item.taobao.com/item.htm?id=1002963236796) |
| キャスター | 2 インチ | 4 | 1.25 米ドル | 5.00 米ドル | [Taobao](https://item.taobao.com/item.htm?id=983591596145) |
| リニアシャフトガイドレール | 10 × 100 mm | 4 | 1.65 米ドル | 6.60 米ドル | [Tmall](https://detail.tmall.com/item.htm?id=1059125228704&skuId=6265384679529) |
| SCS ボックス型リニアベアリングブロック | 10 mm | 4 | 1.20 米ドル | 4.80 米ドル | [Tmall](https://detail.tmall.com/item.htm?id=768281961318&skuId=5270283392468) |
| 圧縮ばね | 1 × 12 × 90 mm | 4 | 0.80 米ドル | 3.20 米ドル | [Tmall](https://detail.tmall.com/item.htm?id=681532707350&skuId=5054730067587) |
| リチウムバッテリー | 48 V、20 Ah | 1 | 45.00 米ドル | 45.00 米ドル | [Taobao](https://item.taobao.com/item.htm?id=742408712433) |
| ねじとナットのセット | M5 × 8 | 50 | -- | 3.69 人民元 | [Tmall](https://detail.tmall.com/item.htm?id=733911022247) |
| ねじとナットのセット | M5 × 16 | 20 | -- | 3.42 人民元 | [Tmall](https://detail.tmall.com/item.htm?id=670156781468) |

**参考小計：269.60 米ドル + 7.11 人民元**

#### アルミ押出材と接続部品

元の文書には以下の参考合計額のみが記載されており、個別の単価は記載されていません。

| 部品 | 長さ | 数量 | 参考合計 | 購入リンク |
| --- | ---: | ---: | ---: | --- |
| 欧州規格 20 シリーズ銀色アルマイト処理アルミ押出材 | 450 mm | 8 | 50.00 人民元 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| 欧州規格 20 シリーズ銀色アルマイト処理アルミ押出材 | 490 mm | 4 | 27.00 人民元 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| 欧州規格 20 シリーズ銀色アルマイト処理アルミ押出材 | 116 mm | 8 | 13.00 人民元 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| 欧州規格 20 シリーズコーナーブラケット | 指定なし | 50 | 35.00 人民元 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |

**参考小計：125.00 人民元**

> 注：これらの費用は参考値です。実際の調達費用は、購入時の価格、送料、適用される税金によって異なります。

#### シャーシのレイアウト

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/chassis-cad.jpg" alt="Chassis CAD with front and side views on the left and top view on the right" /></div>

シャーシには 20 シリーズのアルミフレームとコーナーブラケットを使用します。左右それぞれを DM-H65 ハブモーターで駆動します。ロボットは車輪の速度を変えることで旋回します。4 個のキャスターがフレームを支え、48 V バッテリーがベースに電力を供給します。

<a id="robot-updates"></a>

### ロボットの更新情報

| 双腕シミュレーションモデル | 側面図 |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-assembly.png" alt="VLN model with cameras, LiDAR and two SO-101 arms" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-side.png" alt="Side view of the upper deck and folded arms" /> |

**ハードウェア。** ベースが対象物に手が届く位置まで移動し、2 本の SO-101 アームのうち 1 本が対象物をトレイに置きます。後退時には、4 台の魚眼カメラの映像を合成してベイに位置を合わせます。[両方のプロジェクトを見る](M10-Integrated-Projects/M10-Integrated-Projects_index.md)。

### DM-H65 シャーシ Python SDK

Python SDK は差動駆動に SocketCAN を使用します。CLI 診断、WebUI、ROS 2 速度ブリッジが含まれています。サンプルの CAN インターフェースを実際の配線に合わせてください。WebUI と ROS 2 の速度制御は同時に使用できません。

[インストール](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) · [読み取り専用のサンプル](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) · [Python API](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/PYTHON_API.md) · [ROS 2 ブリッジ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/ROS2.md)


## 安全上の注意

> ハードウェアの電源を入れる前に、電源、配線、非常停止装置を確認してください。車輪とアームの可動範囲全体に障害物がないようにしてください。新しいポリシーは、まずシミュレーションでテストし、その後、監督下で低速でテストしてください。未検証のポリシーは人混みの近くで使用しないでください。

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
