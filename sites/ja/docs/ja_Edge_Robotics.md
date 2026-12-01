---
description: Seeed Studio ロボティクスのドキュメントとラーニングパス。
title: AI Robotics Wiki
hide_title: true
keywords:
  - robotics
  - nvidia
  - ros
  - isaac
  - lerobot
  - learning
  - reinforcement learning
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /robotics_page
last_update:
  date: 07/04/2026
  author: ZhuYaohui
createdAt: '2023-01-12'
updatedAt: '2026-11-25'
url: https://wiki.seeedstudio.com/ja/robotics_page/
---

import '/src/css/robotics-page-style.css';
import RoboticsPageSearch from '@site/src/components/robotics/RoboticsPageSearch';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import RotatingProductShowcase from '@site/src/components/robotics/RotatingProductShowcase';
import RoboticsQuote from '@site/src/components/robotics/RoboticsQuote';

<h1 className="robotics-page-title">AI Robotics Wiki</h1>

<div className="robotics-page">
  <RoboticsQuote />

  <section className="hero-panel">
    <div>
      <span className="eyebrow">Seeed Studio Robotics Wiki</span>
      <h2>どこから始めればよいか迷っていますか？お持ちのロボットキットを選んでください</h2>
    </div>
  </section>

  <RoboticsPageSearch />

  <div className="robotics-quicklinks">
    <a href="https://279070161-sketch.github.io/reBot/" target="_blank" rel="noopener noreferrer">🚀 ランディングページ</a>
    <GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />
    <a href="https://www.seeedstudio.com/Robotics-c-2427.html" target="_blank" rel="noopener noreferrer">🛒 ショップ</a>
  </div>

  <section id="robot-kits" className="section-block">
    <RotatingProductShowcase>

<details id="rebot-rs" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>reBot-RS ロボットアーム</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>クイックスタート &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/rebot_b601_rs_getting_started/"><span className="step-index">1</span><div><b>reBot-RS クイックスタート</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_lerobot/"><span className="step-index">2</span><div><b>LeRobot を用いた reBot-RS</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_pinocchio_meshcat/"><span className="step-index">3</span><div><b>Pinocchio を用いた reBot-RS</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_mit_control/"><span className="step-index">4</span><div><b>reBot-RS モーター SDK</b></div></a>
        <a className="step-card" href="/ja/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>ノーコード VLA：SenseCraft Robotics Platform</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>アプリケーション</h4>
      <div className="learning-steps rebot-rs-applications">
        <a className="step-card" href="/ja/rebot_arm_b601_rs_grasping_demo/"><span className="step-index">1</span><div><b>ビジュアルグラスピングを用いた reBot-RS</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_python_visual_grasping/"><span className="step-index">2</span><div><b>reBot-RS マルチバックエンド・ビジュアルグラスピング</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_camera_follow/"><span className="step-index">3</span><div><b>reBot-RS 手首追従</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_bimanual/"><span className="step-index">4</span><div><b>reBot-RS 両腕協調</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_ros2_integration/"><span className="step-index">5</span><div><b>ROS2 を用いた reBot-RS</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_isaacsim/"><span className="step-index">6</span><div><b>Isaac Sim を用いた reBot-RS</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_web_simulator_developer_guide/"><span className="step-index">7</span><div><b>reBot-RS Web 制御システム：実機 &amp; MuJoCo</b></div></a>
        <a className="step-card" href="/ja/wrc_demo_tutorial/"><span className="step-index">8</span><div><b>Agent Claw を用いた reBot-RS</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>共通リソース</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/RS" target="_blank" rel="noopener noreferrer">reBot-RS の記述およびシミュレーションモデル（URDF / MJCF / メッシュ）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">カメラマウントコレクション</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_RS/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">ソフトグリッパーキット（RS / DM 共有）</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge モーター SDK とデバッグガイド</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README.md" target="_blank" rel="noopener noreferrer">reBot-RS ハードウェアドキュメントおよび部品表（BOM）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">reBot-RS 完全 STEP モデル（v1.0）</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS" target="_blank" rel="noopener noreferrer">reBot-RS デジタルツイン / Web 制御システム</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">Pinocchio 運動学および制御コード</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 コントローラ</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot フォロワーアダプタ（B601）</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot リーダーテレオペレーションアダプタ（102）</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-dm" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>reBot-DM ロボットアーム</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>クイックスタート &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/rebot_b601_dm_getting_started/"><span className="step-index">1</span><div><b>reBot-DM クイックスタート</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_lerobot/"><span className="step-index">2</span><div><b>LeRobot を用いた reBot-DM</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_pinocchio_meshcat/"><span className="step-index">3</span><div><b>Pinocchio を用いた reBot-DM</b></div></a>
        <a className="step-card" href="/ja/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>ノーコード VLA：SenseCraft Robotics Platform</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>アプリケーション</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/rebot_arm_b601_dm_grasping_demo/"><span className="step-index">1</span><div><b>reBot-DM ビジュアルグラスプ</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_ros2_integration/"><span className="step-index">2</span><div><b>ROS2 を用いた reBot-DM</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_bimanual/"><span className="step-index">3</span><div><b>reBot-DM 両腕協調</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_isaacsim/"><span className="step-index">4</span><div><b>Isaac Sim を用いた reBot-DM</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_web_simulator_developer_guide/"><span className="step-index">5</span><div><b>reBot-DM Web 制御システム：実機 &amp; MuJoCo</b></div></a>
        <a className="step-card" href="/ja/rebot_b601_dm_holoscan_gravity_compensation/"><span className="step-index">6</span><div><b>reBot-DM Holoscan5 重力補償</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>共通リソース</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/DM" target="_blank" rel="noopener noreferrer">reBot-DM の記述およびシミュレーションモデル（URDF / MJCF / メッシュ）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">カメラマウントコレクション</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">ソフトグリッパーキット（RS / DM 共有）</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge モーター SDK とデバッグガイド</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme.md" target="_blank" rel="noopener noreferrer">reBot-DM ハードウェアドキュメントおよび部品表（BOM）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/reBot_B601_DM_v1.1_20260625.step" target="_blank" rel="noopener noreferrer">reBot-DM 完全 STEP モデル（v1.1）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/performance_testing" target="_blank" rel="noopener noreferrer">reBot-DM 実機性能テスト</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_DM" target="_blank" rel="noopener noreferrer">reBot-DM デジタルツイン / Web 制御システム</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio 運動学および制御コード</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 コントローラ</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot フォロワーアダプタ（B601）</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot リーダーテレオペレーションアダプタ（102）</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-t701-ht" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <img className="t701-ht-cover" src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp" alt="" width={921} height={904} loading="lazy" decoding="async" draggable={false} />
    <h3>reBot Arm T701 HT</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>クイックスタート &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/rebot_t701_ht_getting_started/"><span className="step-index" aria-hidden="true">→</span><b>クイックスタート</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_control_mit/"><span className="step-index" aria-hidden="true">→</span><b>MIT 制御 SDK</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_pinocchio/"><span className="step-index" aria-hidden="true">→</span><b>Pinocchio</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_ros2/"><span className="step-index" aria-hidden="true">→</span><b>ROS 2 SDK</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_vr/"><span className="step-index" aria-hidden="true">→</span><b>VR テレオペレーション</b></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>共通リソース</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701-SDK/tree/main/T701-HT_URDF" target="_blank" rel="noopener noreferrer">記述およびシミュレーションモデル（URDF / メッシュ）</a>
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/README_zh.md" target="_blank" rel="noopener noreferrer">ハードウェアドキュメントおよび部品表（BOM）</a>
      </div>
    </div>
  </div>
</details>


<details id="soarm" className="product-card soarm product-card--cover">
  <summary className="product-head">
    <h3>SO100 / SO101 ロボットアーム</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>クイックスタート &amp; ツール</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/lerobot_so100m_new/"><span className="step-index">1</span><div><b>SO100 / SO101 クイックスタート</b></div></a>
        <a className="step-card" href="/ja/lerobot_steering_gear_debugging_tool/"><span className="step-index">2</span><div><b>サーボデバッグツール</b></div></a>
        <a className="step-card" href="/ja/lerobot_dataset_tool/"><span className="step-index">3</span><div><b>SO-Arm データセットツール</b></div></a>
        <a className="step-card" href="/ja/sensecraft_robotics_so_arm101/"><span className="step-index">4</span><div><b>SenseCraft Robotics によるノーコード VLA</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>アプリケーション</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/lerobot_double_arm_so_arm_training/"><span className="step-index">5</span><div><b>デュアルアーム SO-ARM トレーニング</b></div></a>
        <a className="step-card" href="/ja/soarm101_xiao_microros_wireless_teleoperation/"><span className="step-index">6</span><div><b>SO-ARM ワイヤレステレオペレーション</b></div></a>
        <a className="step-card" href="/ja/soarm_amazinghand_teleop/"><span className="step-index">7</span><div><b>SO-ARM と Amazing Hand デクスタラスハンド</b></div></a>
        <a className="step-card" href="/ja/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/"><span className="step-index">8</span><div><b>SO101 と NVIDIA GR00T</b></div></a>
        <a className="step-card" href="/ja/simulate_soarm101_by_leisaac/"><span className="step-index">9</span><div><b>LeIsaac シミュレーション</b></div></a>
        <a className="step-card" href="/ja/training_soarm101_policy_with_isaacLab/"><span className="step-index">10</span><div><b>Isaac Lab 強化学習</b></div></a>
        <a className="step-card" href="/ja/soarm101_isaac_sim_dli/"><span className="step-index">11</span><div><b>Isaac Sim による SO-ARM101</b></div></a>
        <a className="step-card optional" href="/ja/control_robotic_arm_via_phospho/"><span className="step-index">+</span><div><b>Phospho LeRobot</b></div></a>
      </div>
    </div>
  </div>
</details>


<details id="amazinghand" className="product-card amazinghand product-card--cover">
  <summary className="product-head">
    <h3>AmazingHand デクスタラスハンド</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
      <a className="step-card" href="/ja/hand_amazinghand/"><span className="step-index">1</span><div><b>AmazingHand クイックスタート</b></div></a>
      <a className="step-card" href="/ja/soarm_amazinghand_teleop/"><span className="step-index">2</span><div><b>SO-ARM と AmazingHand</b></div></a>
    </div>
  </div>
</details>


<details id="reachy" className="product-card reachy product-card--cover">
  <summary className="product-head">
    <h3>Reachy Mini</h3>
  </summary>
  <div className="product-body">
    <div className="reachy-path-grid">
      <div className="mini-track">
        <h4>クイックスタート</h4>
        <a href="/ja/reachymini_platforms_reachy_mini_get_started/">Reachy Mini（ワイヤレス）クイックスタート</a>
        <a href="/ja/reachymini_platforms_reachy_mini_lite_get_started/">Reachy Mini Lite クイックスタート</a>
        <a href="/ja/reachymini_self_check/">Reachy Mini FAQ とセルフチェックガイド</a>
      </div>
      <div className="mini-track">
        <h4>開発ケース</h4>
        <a href="/ja/reachymini_development_cases_home_assistant/">Home Assistant 連携</a>
        <a href="/ja/reachymini_development_cases_gripper_voice_control/">SO-ARM 向け Reachy Mini 音声制御</a>
        <a href="/ja/reachymini_development_cases_sway_screen/">Reachy Mini 画面モーションコントロール</a>
      </div>
    </div>
  </div>
</details>


<details id="lekiwi" className="product-card lekiwi product-card--cover">
  <summary className="product-head">
    <h3>Lekiwi 移動シャーシ</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/ja/lerobot_lekiwi/"><span className="step-index">1</span><div><b>Lekiwi 移動シャーシ クイックスタート</b></div></a>
    <a className="step-card" href="/ja/sound_follow_robot/"><span className="step-index">2</span><div><b>サウンドフォローデモ</b></div></a>
  </div>
  </div>
</details>


<details id="stackforce" className="product-card stackforce product-card--cover">
  <summary className="product-head">
    <h3>StackForce Mini 車輪脚ロボット</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/ja/StackForce_Mini_Wheeled_Legged_Robot/"><span className="step-index">1</span><div><b>StackForce Mini クイックスタート</b></div></a>
  </div>
  </div>
</details>


<details id="starai" className="product-card starai product-card--cover">
  <summary className="product-head">
    <h3>StarAI ロボットアーム</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/ja/lerobot_starai_arm/"><span className="step-index">1</span><div><b>StarAI ロボットアーム クイックスタート</b></div></a>
    <a className="step-card" href="/ja/starai_arm_ros_moveit/"><span className="step-index">2</span><div><b>MoveIt 2 モーションプランニング</b></div></a>
    <a className="step-card" href="/ja/control_robotic_arm_via_gr00t/"><span className="step-index">3</span><div><b>StarAI と NVIDIA GR00T</b></div></a>
  </div>
  </div>
</details>


<details id="atom" className="product-card atom product-card--cover">
  <summary className="product-head">
    <h3>Atom コンパクトヒューマノイドロボット</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/ja/atom_s/"><span className="step-index">1</span><div><b>Atom-S 入門ガイド</b></div></a>
    <a className="step-card" href="/ja/atom_x/"><span className="step-index">2</span><div><b>Atom-X 入門ガイド</b></div></a>
  </div>
  </div>
</details>


  <section id="courses" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">学習</span>
        <h2>コース</h2>
      </div>
      <p>Seeed Robotics チームが執筆・共有する無料コースシリーズです。</p>
    </div>
    <div className="learning-steps">
      <a className="step-card" href="/ja/robotics/rebot_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>初心者向けコース</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
        </span>
      </a>
      <a className="step-card" href="/ja/robotics/soarm_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>初心者向けコース</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/ja/robotics/paper_reading_getting_started/">
        <span className="step-index">📄</span>
        <div><b>論文ディープダイブ</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/ja/robotics/soarm_sim2real_vla_course/">
        <span className="step-index">🚀</span>
        <div><b>Sim-to-Real VLA コース</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac" target="_blank" rel="noopener noreferrer">
        <span className="step-index">📘</span>
        <div><b>NVIDIA Isaac による Sim-to-Real</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
        </span>
      </a>
    </div>
  </section>

    </RotatingProductShowcase>
  </section>

  <section id="actuators" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">アクチュエータ</span>
        <h2>関節アクチュエータ &amp; モーター</h2>
      </div>
      <p>モーターのデバッグ、通信プロトコル、および関節のトラブルシューティング用。</p>
    </div>
    <div className="resource-columns">
      <div>
        <h4>reBot 関節モーター</h4>
        <a href="/ja/damiao_series/">Damiao DM43 シリーズ</a>
        <a href="/ja/robstride_control/">RobStride コントロール</a>
      </div>
      <div>
        <h4>その他の関節モーター</h4>
        <a href="/ja/myactuator_series/">MyActuator X シリーズ</a>
        <a href="/ja/hightorque_series/">HighTorque シリーズ / SDK</a>
        <a href="/ja/hightorque_getting_started/">HighTorque 入門ガイド</a>
        <a href="/ja/hightorque_control/">HighTorque モーター制御</a>
        <a href="/ja/stackforce_series/">Stackforce シリーズ</a>
      </div>
      <div>
        <h4>サーボ</h4>
        <a href="/ja/feetech_servo/">Feetech STS3215 サーボ</a>
        <a href="/ja/fashionstar_servo/">Fashionstar シリーズ</a>
      </div>
    </div>
  </section>

  <section id="sensors" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">センサー</span>
        <h2>センサー &amp; 認識</h2>
      </div>
      <p>ビジュアルグラスピング、SLAM、音声インタラクション、ロボット状態の認識用。</p>
    </div>
    <div className="resource-columns">
      <div><h4>LiDAR</h4><a href="/ja/robosense_lidar/">RoboSense</a><a href="/ja/mid360/">Livox MID360</a><a href="/ja/a_loam/">A-LOAM アルゴリズム</a><a href="/ja/slamtec/">Slamtec シリーズ</a><h4>音声</h4><a href="/ja/respeaker_xvf3800_introduction/">reSpeaker XMOS XVF3800 4-mic アレイ</a><a href="/ja/respeaker_flex_introduction/">reSpeaker Flex 分離型 4-mic アレイ</a><h4>IMU</h4><a href="/ja/hexfellow_y200/">HEXFELLOW Y200</a><a href="/ja/wheeltec_imu/">WHEELTEC IMU</a></div>
      <div><h4>カメラ</h4><a href="/ja/orbbec_gemini2/">Orbbec Gemini 2</a><a href="/ja/orbbec_gemini305/">Orbbec Gemini 305</a><a href="/ja/orbbec_gemini_335lg/">Gemini 335Lg 深度カメラ</a><a href="/ja/orbbec_gemini336">Gemini 336 深度カメラ</a><a href="/ja/sensing_gmsl_cameras">SENSING GMSL2 カメラ</a><a href="/ja/ac1">RoboSense AC1</a><a href="/ja/orbbec_depth_camera_on_ros/">Orbbec と ROS</a><a href="/ja/orb_slam3_orbbec_gemini2/">ORB-SLAM3 と Gemini2</a><a href="/ja/csi_camera_on_ros/">Jetson 上の CSI カメラ</a><a href="/ja/pycuvslam_recomputer_robotics/">PyCuVSLAM</a></div>
    </div>
  </section>

  <section id="software" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">ソフトウェア</span>
        <h2>ソフトウェア &amp; ツール</h2>
      </div>
      <p>セットアップ後、ROS、Isaac、PX4、または VLA に進みます。</p>
    </div>
    <div className="resource-columns">
      <div><h4>ROS エコシステム</h4><a href="/ja/installing_ros1/">ROS 1 インストール</a><a href="/ja/install_ros2_humble/">ROS 2 インストール</a><a href="/ja/install_isaacros/">Isaac ROS インストール</a><a href="/ja/isaac_ros_apriltag/">Isaac ROS AprilTag</a><a href="/ja/isaac_ros_visual_slam/">Isaac ROS V-SLAM</a></div>
      <div><h4>NVIDIA Isaac</h4><a href="/ja/install_isaaclab/">Isaac Lab インストール</a><a href="/ja/training_soarm101_policy_with_isaacLab/">SO Arm 101 強化学習</a><a href="/ja/simulate_soarm101_by_leisaac/">Isaac Sim による SO Arm 101 ロボットアーム</a><a href="/ja/soarm101_isaac_sim_dli/">SO-ARM101 Isaac Sim DLI</a></div>
      <div><h4>PX4 / VLA</h4><a href="/ja/control_px4_with_recomputer_jetson/">PX4 と Jetson</a><a href="/ja/object_tracking_with_reComputer_jetson_and_pX4/">PX4 オブジェクトトラッキング</a><a href="/ja/control_robotic_arm_via_gr00t/">StarAI と NVIDIA GR00T</a></div>
    </div>
  </section>

</div>
