---
title: "モバイルロボット向け Jetson M05 の 3D 再構成と SLAM"
description: "移動ロボットのフルスタックコース：M05 3D再構成とSLAM"
keywords:
  - reComputer
  - Jetson
  - ロボティクス
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_d_reconstruction_and_slam_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHubリポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M05 3D再構成とSLAM

1. [5.1 ロボットの動き推定：視覚オドメトリとLiDAR・慣性オドメトリ](/ja/jetson_mobile_robot_motion_estimation_vo_vio_lio)
2. [5.2 完全なSLAM：ループ閉じ込みとグローバルマップの最適化](/ja/jetson_mobile_robot_complete_slam_loop_closure_optimization)
3. [5.3 3D幾何マッピング：点群から高密度再構成まで](/ja/jetson_mobile_robot_d_geometric_mapping_point_cloud)
4. [5.4 セマンティックマッピング：幾何空間からシーン理解まで](/ja/jetson_mobile_robot_semantic_mapping_geometry_scene_understanding)
5. [5.5 マップ管理、自己位置再推定、ナビゲーションマップのインターフェース](/ja/jetson_mobile_robot_map_management_relocalization_navigation_interface)

---

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
