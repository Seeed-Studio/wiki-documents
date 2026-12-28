---
description: Seeed Studio のロボティクスドキュメントと学習パス。
title: AI ロボティクス Wiki
hide_title: true
keywords:
  - ロボティクス
  - nvidia
  - ros
  - isaac
  - lerobot
  - 学習
  - 強化学習
image: https://files.seeedstudio.com/wiki/robotics/homepage/robotics-social-preview.webp
slug: /robotics_page
last_update:
  date: 07/04/2026
  author: ZhuYaohui
createdAt: '2023-01-12'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/ja/robotics_page/
---

import '/src/css/robotics-page-style.css';
import RoboticsPageSearch from '@site/src/components/robotics/RoboticsPageSearch';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import RotatingProductShowcase from '@site/src/components/robotics/RotatingProductShowcase';
import RoboticsQuote from '@site/src/components/robotics/RoboticsQuote';

<h1 className="robotics-page-title">AI ロボティクス Wiki</h1>

<div className="robotics-page">
  <RoboticsQuote />

  <section className="hero-panel">
    <div>
      <span className="eyebrow">Seeed Studio ロボティクス Wiki</span>
      <h2>どこから始めればよいかわかりませんか？お持ちのロボットキットを選んでください</h2>
    </div>
  </section>

  <RoboticsPageSearch />

  <div className="robotics-quicklinks">
    <a href="https://279070161-sketch.github.io/reBot/" target="_blank" rel="noopener noreferrer">🚀 紹介ページ</a>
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
        <a className="step-card" href="/ja/rebot_arm_b601_rs_lerobot/"><span className="step-index">2</span><div><b>reBot-RS と LeRobot</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-RS と Pinocchio</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_mit_control/"><span className="step-index">4</span><div><b>reBot-RS モーター SDK</b></div></a>
        <a className="step-card" href="/ja/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>ノーコード VLA：SenseCraft Robotics プラットフォーム</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>応用例</h4>
      <div className="learning-steps rebot-rs-applications">
        <a className="step-card" href="/ja/rebot_arm_b601_rs_grasping_demo/"><span className="step-index">1</span><div><b>reBot-RS による視覚把持</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_python_visual_grasping/"><span className="step-index">2</span><div><b>reBot-RS のマルチバックエンド視覚把持</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_camera_follow/"><span className="step-index">3</span><div><b>reBot-RS の手首追従</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_bimanual/"><span className="step-index">4</span><div><b>reBot-RS の双腕協調</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_ros2_integration/"><span className="step-index">5</span><div><b>reBot-RS と ROS2</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_isaacsim/"><span className="step-index">6</span><div><b>reBot-RS と Isaac Sim</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_web_simulator_developer_guide/"><span className="step-index">7</span><div><b>reBot-RS ウェブ制御システム：実機と MuJoCo</b></div></a>
        <a className="step-card" href="/ja/wrc_demo_tutorial/"><span className="step-index">8</span><div><b>reBot-RS と Agent Claw</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_ping_pong/"><span className="step-index">9</span><div><b>reBot-RS の卓球</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_parameter_identification/"><span className="step-index">10</span><div><b>reBot-RS のパラメーター同定と動力学制御</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_rs_policyik/"><span className="step-index">11</span><div><b>PolicyIK を使用した reBot-RS の逆運動学</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>共通リソース</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/RS" target="_blank" rel="noopener noreferrer">reBot-RS の記述モデルとシミュレーションモデル（URDF / MJCF / メッシュ）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">カメラマウント集</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_RS/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">ソフトグリッパーキット（RS / DM 共通）</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge モーター SDK とデバッグガイド</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README.md" target="_blank" rel="noopener noreferrer">reBot-RS ハードウェアドキュメントと部品表（BOM）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">reBot-RS 完全版 STEP モデル（v1.0）</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS" target="_blank" rel="noopener noreferrer">reBot-RS デジタルツイン / ウェブ制御システム</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio の運動学と制御コード</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 コントローラー</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot フォロワーアダプター（B601）</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot リーダー遠隔操作アダプター（102）</a>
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
        <a className="step-card" href="/ja/rebot_arm_b601_dm_lerobot/"><span className="step-index">2</span><div><b>reBot-DM と LeRobot</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-DM と Pinocchio</b></div></a>
        <a className="step-card" href="/ja/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>ノーコード VLA：SenseCraft Robotics プラットフォーム</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>応用例</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/rebot_arm_b601_dm_grasping_demo/"><span className="step-index">1</span><div><b>reBot-DM の視覚把持</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_ros2_integration/"><span className="step-index">2</span><div><b>reBot-DM と ROS2</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_bimanual/"><span className="step-index">3</span><div><b>reBot-DM の双腕協調</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_isaacsim/"><span className="step-index">4</span><div><b>reBot-DM と Isaac Sim</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_web_simulator_developer_guide/"><span className="step-index">5</span><div><b>reBot-DM ウェブ制御システム：実機と MuJoCo</b></div></a>
        <a className="step-card" href="/ja/rebot_b601_dm_holoscan_gravity_compensation/"><span className="step-index">6</span><div><b>reBot-DM の Holoscan5 重力補償</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_parameter_identification/"><span className="step-index">7</span><div><b>reBot-DM のパラメーター同定と動力学制御</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_policyik/"><span className="step-index">8</span><div><b>PolicyIK を使用した reBot-DM の逆運動学</b></div></a>
        <a className="step-card" href="/ja/rebot_arm_b601_dm_ping_pong/"><span className="step-index">9</span><div><b>reBot-DM の卓球</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>共通リソース</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/DM" target="_blank" rel="noopener noreferrer">reBot-DM の記述モデルとシミュレーションモデル（URDF / MJCF / メッシュ）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">カメラマウント集</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">ソフトグリッパーキット（RS / DM 共通）</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge モーター SDK とデバッグガイド</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme.md" target="_blank" rel="noopener noreferrer">reBot-DM ハードウェアドキュメントと部品表（BOM）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/reBot_B601_DM_v1.1_20260625.step" target="_blank" rel="noopener noreferrer">reBot-DM 完全版 STEP モデル（v1.1）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/performance_testing" target="_blank" rel="noopener noreferrer">reBot-DM 実機性能試験</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_DM" target="_blank" rel="noopener noreferrer">reBot-DM デジタルツイン / ウェブ制御システム</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio の運動学と制御コード</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 コントローラー</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot フォロワーアダプター（B601）</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot リーダー遠隔操作アダプター（102）</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-t701-ht" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <img className="t701-ht-cover" src="https://files.seeedstudio.com/wiki/robotics/homepage/rebot-t701-ht-home.webp" alt="" width={1600} height={900} loading="lazy" decoding="async" draggable={false} />
    <h3>reBot Arm T701 HT</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>クイックスタート &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/rebot_t701_ht_getting_started/"><span className="step-index">1</span><b>クイックスタート</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_control_mit/"><span className="step-index">2</span><b>MIT 制御 SDK</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_pinocchio/"><span className="step-index">3</span><b>Pinocchio</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_ros2/"><span className="step-index">4</span><b>ROS 2 SDK</b></a>
        <a className="step-card" href="/ja/rebot_t701_ht_vr/"><span className="step-index">5</span><b>VR 遠隔操作</b></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>共通リソース</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701-SDK/tree/main/T701-HT_URDF" target="_blank" rel="noopener noreferrer">記述モデルとシミュレーションモデル（URDF / メッシュ）</a>
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/README_zh.md" target="_blank" rel="noopener noreferrer">ハードウェアドキュメントと部品表（BOM）</a>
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
      <h4>応用例</h4>
      <div className="learning-steps">
        <a className="step-card" href="/ja/lerobot_double_arm_so_arm_training/"><span className="step-index">5</span><div><b>デュアルアーム SO-ARM のトレーニング</b></div></a>
        <a className="step-card" href="/ja/soarm101_xiao_microros_wireless_teleoperation/"><span className="step-index">6</span><div><b>SO-ARM のワイヤレス遠隔操作</b></div></a>
        <a className="step-card" href="/ja/soarm_amazinghand_teleop/"><span className="step-index">7</span><div><b>SO-ARM と Amazing Hand 多指ハンド</b></div></a>
        <a className="step-card" href="/ja/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/"><span className="step-index">8</span><div><b>SO101 と NVIDIA GR00T</b></div></a>
        <a className="step-card" href="/ja/soarm101_isaac_sim_dli/"><span className="step-index">9</span><div><b>SO-ARM101 と Isaac Sim</b></div></a>
        <a className="step-card" href="/ja/so_arm101_google_deepmind_plugin_control/"><span className="step-index">10</span><div><b>SO-101 と DeepMind AI エージェント</b></div></a>
        <a className="step-card optional" href="/ja/control_robotic_arm_via_phospho/"><span className="step-index">+</span><div><b>Phospho LeRobot</b></div></a>
      </div>
    </div>
  </div>
</details>


<details id="amazinghand" className="product-card amazinghand product-card--cover">
  <summary className="product-head">
    <h3>AmazingHand 多指ハンド</h3>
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
        <a href="/ja/reachymini_self_check/">Reachy Mini よくある質問とセルフチェックガイド</a>
      </div>
      <div className="mini-track">
        <h4>開発事例</h4>
        <a href="/ja/reachymini_development_cases_home_assistant/">Home Assistant との連携</a>
        <a href="/ja/reachymini_development_cases_gripper_voice_control/">Reachy Mini による SO-ARM の音声制御</a>
        <a href="/ja/reachymini_development_cases_sway_screen/">Reachy Mini の画面による動作制御</a>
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
    <a className="step-card" href="/ja/sound_follow_robot/"><span className="step-index">2</span><div><b>音追従デモ</b></div></a>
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
    <a className="step-card" href="/ja/starai_arm_ros_moveit/"><span className="step-index">2</span><div><b>MoveIt 2 動作計画</b></div></a>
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
      <p>Seeed Robotics チームが作成・公開した無料コースです。</p>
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
        <div><b>論文の深掘り</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/ja/robotics/soarm_sim2real_vla_course/">
        <span className="step-index">🚀</span>
        <div><b>シミュレーションから実機への VLA コース</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac" target="_blank" rel="noopener noreferrer">
        <span className="step-index">📘</span>
        <div><b>NVIDIA Isaac によるシミュレーションから実機への移行</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
        </span>
      </a>
    </div>
  </section>

    </RotatingProductShowcase>
  </section>

  <section id="rebot-rs-navigation" className="section-block">
    <div className="section-title-row">
      <h2>reBot ドキュメントマップ</h2>
      <a href="https://welt-liu.github.io/rebot-rs-navigation/?lang=en" target="_blank" rel="noopener noreferrer">
        マップを新しいタブで開く ↗
      </a>
    </div>
    <iframe
      src="https://welt-liu.github.io/rebot-rs-navigation/?lang=en&theme=auto"
      title="reBot Interactive Documentation Map"
      loading="lazy"
      allowFullScreen
      style={{
        display: 'block',
        width: '100%',
        height: 'clamp(620px, 80vh, 820px)',
        border: '1px solid var(--ifm-color-emphasis-300)',
        borderRadius: '12px',
      }}
    />
  </section>

  <section id="actuators" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">アクチュエータ</span>
        <h2>関節アクチュエータとモーター</h2>
      </div>
      <p>モーターのデバッグ、通信プロトコル、関節のトラブルシューティングに役立ちます。</p>
    </div>
    <div className="resource-columns">
      <div>
        <h4>reBot 関節モーター</h4>
        <a href="/ja/damiao_series/">Damiao DM43 シリーズ</a>
        <a href="/ja/robstride_control/">RobStride の制御</a>
      </div>
      <div>
        <h4>その他の関節モーター</h4>
        <a href="/ja/myactuator_series/">MyActuator X シリーズ</a>
        <a href="/ja/hightorque_series/">HighTorque シリーズ / SDK</a>
        <a href="/ja/hightorque_getting_started/">HighTorque 入門</a>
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
        <h2>センサーと認識</h2>
      </div>
      <p>視覚を用いた把持、SLAM、音声対話、ロボットの状態認識に役立ちます。</p>
    </div>
    <div className="resource-columns">
      <div><h4>LiDAR</h4><a href="/ja/robosense_lidar/">RoboSense</a><a href="/ja/mid360/">Livox MID360</a><a href="/ja/a_loam/">A-LOAM アルゴリズム</a><a href="/ja/slamtec/">Slamtec シリーズ</a><h4>音声</h4><a href="/ja/respeaker_xvf3800_introduction/">reSpeaker XMOS XVF3800 4マイクアレイ</a><a href="/ja/respeaker_flex_introduction/">reSpeaker Flex 分離型4マイクアレイ</a><h4>IMU</h4><a href="/ja/hexfellow_y200/">HEXFELLOW Y200</a><a href="/ja/wheeltec_imu/">WHEELTEC IMU</a></div>
      <div><h4>カメラ</h4><a href="/ja/orbbec_gemini2/">Orbbec Gemini 2</a><a href="/ja/orbbec_gemini305/">Orbbec Gemini 305</a><a href="/ja/orbbec_gemini_335lg/">Gemini 335Lg 深度カメラ</a><a href="/ja/orbbec_gemini336">Gemini 336 深度カメラ</a><a href="/ja/sensing_gmsl_cameras">SENSING GMSL2 カメラ</a><a href="/ja/ac1">RoboSense AC1</a><a href="/ja/orbbec_depth_camera_on_ros/">Orbbec と ROS</a><a href="/ja/orb_slam3_orbbec_gemini2/">ORB-SLAM3 と Gemini2</a><a href="/ja/csi_camera_on_ros/">Jetson での CSI カメラ</a><a href="/ja/pycuvslam_recomputer_robotics/">PyCuVSLAM</a></div>
    </div>
  </section>

  <section id="software" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">ソフトウェア</span>
        <h2>ソフトウェアとツール</h2>
      </div>
      <p>セットアップ後は、ROS、Isaac、PX4、VLA に進みます。</p>
    </div>
    <div className="resource-columns">
      <div><h4>ROS エコシステム</h4><a href="/ja/installing_ros1/">ROS 1 のインストール</a><a href="/ja/install_ros2_humble/">ROS 2 のインストール</a><a href="/ja/install_isaacros/">Isaac ROS のインストール</a><a href="/ja/isaac_ros_apriltag/">Isaac ROS AprilTag</a><a href="/ja/isaac_ros_visual_slam/">Isaac ROS V-SLAM</a></div>
      <div><h4>NVIDIA Isaac</h4><a href="/ja/install_isaaclab/">Isaac Lab のインストール</a><a href="/ja/training_soarm101_policy_with_isaacLab/">SO Arm 101 の強化学習</a><a href="/ja/simulate_soarm101_by_leisaac/">Isaac Sim を使用した SO Arm 101 ロボットアーム</a><a href="/ja/soarm101_isaac_sim_dli/">SO-ARM101 Isaac Sim DLI</a></div>
      <div><h4>PX4 / VLA</h4><a href="/ja/control_px4_with_recomputer_jetson/">PX4 と Jetson</a><a href="/ja/object_tracking_with_reComputer_jetson_and_pX4/">PX4 による物体追跡</a><a href="/ja/control_robotic_arm_via_gr00t/">StarAI と NVIDIA GR00T</a></div>
    </div>
  </section>

</div>
