---
title: "モバイルロボット向け Jetson の LiDAR とマルチセンサーフュージョン"
description: "移動ロボットのフルスタックコース：M03 認識レイヤー：LiDAR とマルチセンサーフュージョン"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M03 認識レイヤー：LiDAR とマルチセンサーフュージョン

このモジュールは、Ubuntu 22.04 と ROS 2 Humble を搭載した reComputer Robotics J501 を対象とし、4 つのレッスンを通じて、センサーデータの取得からロボットの状態推定までの基本的な流れを完成させます。

## 章

1. [3.1 LiDAR の統合と点群の前処理](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing)
2. [3.2 IMU、GPS、CAN-FD センサーの統合](/jetson_mobile_robot_imu_gnss_can_fd_integration)
3. [3.3 複数センサーの時刻同期と空間位置合わせ](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial)
4. [3.4 センサーフュージョン：EKF と状態推定の概要](/jetson_mobile_robot_ekf_state_estimation)

## 学習成果

このモジュールを修了すると、次のことができるようになります：

- ROS 2 で `LaserScan`、`PointCloud2`、`Imu`、`NavSatFix`、`Odometry` のデータを識別し、検証する
- 点群の切り出し、ダウンサンプリング、外れ値の除去、座標変換を行う
- IMU、GNSS/GPS、CAN-FD センサーを接続し、データ品質がフュージョンの要件を満たしているか判断する
- 統一された時間基準と TF ツリーを構築し、タイムスタンプと外部パラメータの誤差を特定する
- 二次元移動ロボット向けに `robot_localization` の EKF を設定し、車輪オドメトリと IMU を融合する
- GNSS をグローバル自己位置推定に使用する際の `map`、`odom`、`base_link` フレームの役割を理解する

> このモジュールでは、まず安定した診断可能なセンサーデータパイプラインを構築します。LiDAR/ビジュアル SLAM とマッピングアルゴリズムは M5 で扱います。

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
