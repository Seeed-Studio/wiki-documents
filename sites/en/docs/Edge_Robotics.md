---
description: Seeed Studio robotics docs and learning paths.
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
image: https://files.seeedstudio.com/wiki/robotics/homepage/robotics-social-preview.webp
slug: /robotics_page
last_update:
  date: 07/04/2026
  author: ZhuYaohui
createdAt: '2023-01-12'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/robotics_page/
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
      <h2>Not sure where to start? Pick the robot kit you have</h2>
    </div>
  </section>

  <RoboticsPageSearch />

  <div className="robotics-quicklinks">
    <a href="https://279070161-sketch.github.io/reBot/" target="_blank" rel="noopener noreferrer">🚀 Landing Page</a>
    <GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />
    <a href="https://www.seeedstudio.com/Robotics-c-2427.html" target="_blank" rel="noopener noreferrer">🛒 Shop</a>
  </div>

  <section id="robot-kits" className="section-block">
    <RotatingProductShowcase>

<details id="rebot-rs" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>reBot-RS Robotic Arm</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Quick Start &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/rebot_b601_rs_getting_started/"><span className="step-index">1</span><div><b>reBot-RS Quick Start</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_lerobot/"><span className="step-index">2</span><div><b>reBot-RS with LeRobot</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-RS with Pinocchio</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_mit_control/"><span className="step-index">4</span><div><b>reBot-RS Motor SDK</b></div></a>
        <a className="step-card" href="/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>No-Code VLA: SenseCraft Robotics Platform</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Applications</h4>
      <div className="learning-steps rebot-rs-applications">
        <a className="step-card" href="/rebot_arm_b601_rs_grasping_demo/"><span className="step-index">1</span><div><b>reBot-RS with Visual Grasping</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_python_visual_grasping/"><span className="step-index">2</span><div><b>reBot-RS Multi-Backend Visual Grasping</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_camera_follow/"><span className="step-index">3</span><div><b>reBot-RS Wrist Following</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_bimanual/"><span className="step-index">4</span><div><b>reBot-RS Bimanual Collaboration</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_ros2_integration/"><span className="step-index">5</span><div><b>reBot-RS with ROS2</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_isaacsim/"><span className="step-index">6</span><div><b>reBot-RS with Isaac Sim</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_web_simulator_developer_guide/"><span className="step-index">7</span><div><b>reBot-RS Web Control System: Real Robot & MuJoCo</b></div></a>
        <a className="step-card" href="/wrc_demo_tutorial/"><span className="step-index">8</span><div><b>reBot-RS with Agent Claw</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_ping_pong/"><span className="step-index">9</span><div><b>reBot-RS Ping-Pong</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_parameter_identification/"><span className="step-index">10</span><div><b>reBot-RS Parameter Identification & Dynamics Control</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_rs_policyik/"><span className="step-index">11</span><div><b>reBot-RS Inverse Kinematics with PolicyIK</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Common Resources</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/RS" target="_blank" rel="noopener noreferrer">reBot-RS description and simulation models (URDF / MJCF / Mesh)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">Camera mounts collection</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_RS/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">Soft gripper kit (shared by RS / DM)</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge motor SDK and debugging guide</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README.md" target="_blank" rel="noopener noreferrer">reBot-RS hardware documentation and bill of materials (BOM)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">reBot-RS complete STEP model (v1.0)</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS" target="_blank" rel="noopener noreferrer">reBot-RS digital twin / Web control system</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio kinematics and control code</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 controller</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot follower adapter (B601)</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot leader teleoperation adapter (102)</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-dm" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>reBot-DM Robotic Arm</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Quick Start &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/rebot_b601_dm_getting_started/"><span className="step-index">1</span><div><b>reBot-DM Quick Start</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_lerobot/"><span className="step-index">2</span><div><b>reBot-DM with LeRobot</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-DM with Pinocchio</b></div></a>
        <a className="step-card" href="/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>No-Code VLA: SenseCraft Robotics Platform</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Applications</h4>
      <div className="learning-steps">
        <a className="step-card" href="/rebot_arm_b601_dm_grasping_demo/"><span className="step-index">1</span><div><b>reBot-DM Visual Grasp</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_ros2_integration/"><span className="step-index">2</span><div><b>reBot-DM with ROS2</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_bimanual/"><span className="step-index">3</span><div><b>reBot-DM Bimanual Collaboration</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_isaacsim/"><span className="step-index">4</span><div><b>reBot-DM with Isaac Sim</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_web_simulator_developer_guide/"><span className="step-index">5</span><div><b>reBot-DM Web Control System: Real Robot & MuJoCo</b></div></a>
        <a className="step-card" href="/rebot_b601_dm_holoscan_gravity_compensation/"><span className="step-index">6</span><div><b>reBot-DM Holoscan5 Gravity Compensation</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_parameter_identification/"><span className="step-index">7</span><div><b>reBot-DM Parameter Identification & Dynamics Control</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_policyik/"><span className="step-index">8</span><div><b>reBot-DM Inverse Kinematics with PolicyIK</b></div></a>
        <a className="step-card" href="/rebot_arm_b601_dm_ping_pong/"><span className="step-index">9</span><div><b>reBot-DM Ping-Pong</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Common Resources</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/DM" target="_blank" rel="noopener noreferrer">reBot-DM description and simulation models (URDF / MJCF / Mesh)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">Camera mounts collection</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">Soft gripper kit (shared by RS / DM)</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge motor SDK and debugging guide</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme.md" target="_blank" rel="noopener noreferrer">reBot-DM hardware documentation and bill of materials (BOM)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/reBot_B601_DM_v1.1_20260625.step" target="_blank" rel="noopener noreferrer">reBot-DM complete STEP model (v1.1)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/performance_testing" target="_blank" rel="noopener noreferrer">reBot-DM real-machine performance testing</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_DM" target="_blank" rel="noopener noreferrer">reBot-DM digital twin / Web control system</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio kinematics and control code</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 controller</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot follower adapter (B601)</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot leader teleoperation adapter (102)</a>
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
      <h4>Quick Start &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/rebot_t701_ht_getting_started/"><span className="step-index">1</span><b>Quick Start</b></a>
        <a className="step-card" href="/rebot_t701_ht_control_mit/"><span className="step-index">2</span><b>MIT Control SDK</b></a>
        <a className="step-card" href="/rebot_t701_ht_pinocchio/"><span className="step-index">3</span><b>Pinocchio</b></a>
        <a className="step-card" href="/rebot_t701_ht_ros2/"><span className="step-index">4</span><b>ROS 2 SDK</b></a>
        <a className="step-card" href="/rebot_t701_ht_vr/"><span className="step-index">5</span><b>VR Teleoperation</b></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Common Resources</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701-SDK/tree/main/T701-HT_URDF" target="_blank" rel="noopener noreferrer">Description and simulation models (URDF / Mesh)</a>
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/README_zh.md" target="_blank" rel="noopener noreferrer">Hardware documentation and bill of materials (BOM)</a>
      </div>
    </div>
  </div>
</details>


<details id="soarm" className="product-card soarm product-card--cover">
  <summary className="product-head">
    <h3>SO100 / SO101 Robotic Arm</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Quick Start &amp; Tools</h4>
      <div className="learning-steps">
        <a className="step-card" href="/lerobot_so100m_new/"><span className="step-index">1</span><div><b>SO100 / SO101 Quick Start</b></div></a>
        <a className="step-card" href="/lerobot_steering_gear_debugging_tool/"><span className="step-index">2</span><div><b>Servo Debugging Tool</b></div></a>
        <a className="step-card" href="/lerobot_dataset_tool/"><span className="step-index">3</span><div><b>SO-Arm Dataset Tool</b></div></a>
        <a className="step-card" href="/sensecraft_robotics_so_arm101/"><span className="step-index">4</span><div><b>No-Code VLA with SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Applications</h4>
      <div className="learning-steps">
        <a className="step-card" href="/lerobot_double_arm_so_arm_training/"><span className="step-index">5</span><div><b>Dual-Arm SO-ARM Training</b></div></a>
        <a className="step-card" href="/soarm101_xiao_microros_wireless_teleoperation/"><span className="step-index">6</span><div><b>SO-ARM Wireless Teleoperation</b></div></a>
        <a className="step-card" href="/soarm_amazinghand_teleop/"><span className="step-index">7</span><div><b>SO-ARM with Amazing Hand Dexterous Hand</b></div></a>
        <a className="step-card" href="/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/"><span className="step-index">8</span><div><b>SO101 and NVIDIA GR00T</b></div></a>
        <a className="step-card" href="/soarm101_isaac_sim_dli/"><span className="step-index">9</span><div><b>SO-ARM101 with Isaac Sim</b></div></a>
        <a className="step-card" href="/so_arm101_google_deepmind_plugin_control/"><span className="step-index">10</span><div><b>SO-101 with DeepMind AI Agent</b></div></a>
        <a className="step-card optional" href="/control_robotic_arm_via_phospho/"><span className="step-index">+</span><div><b>Phospho LeRobot</b></div></a>
      </div>
    </div>
  </div>
</details>


<details id="amazinghand" className="product-card amazinghand product-card--cover">
  <summary className="product-head">
    <h3>AmazingHand Dexterous Hand</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
      <a className="step-card" href="/hand_amazinghand/"><span className="step-index">1</span><div><b>AmazingHand Quick Start</b></div></a>
      <a className="step-card" href="/soarm_amazinghand_teleop/"><span className="step-index">2</span><div><b>SO-ARM with AmazingHand</b></div></a>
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
        <h4>Quick Start</h4>
        <a href="/reachymini_platforms_reachy_mini_get_started/">Reachy Mini (Wireless) Quick Start</a>
        <a href="/reachymini_platforms_reachy_mini_lite_get_started/">Reachy Mini Lite Quick Start</a>
        <a href="/reachymini_self_check/">Reachy Mini FAQ and Self-Check Guide</a>
      </div>
      <div className="mini-track">
        <h4>Development Cases</h4>
        <a href="/reachymini_development_cases_home_assistant/">Home Assistant Integration</a>
        <a href="/reachymini_development_cases_gripper_voice_control/">Reachy Mini Voice Control for SO-ARM</a>
        <a href="/reachymini_development_cases_sway_screen/">Reachy Mini Screen Motion Control</a>
      </div>
    </div>
  </div>
</details>


<details id="lekiwi" className="product-card lekiwi product-card--cover">
  <summary className="product-head">
    <h3>Lekiwi Mobile Chassis</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/lerobot_lekiwi/"><span className="step-index">1</span><div><b>Lekiwi Mobile Chassis Quick Start</b></div></a>
    <a className="step-card" href="/sound_follow_robot/"><span className="step-index">2</span><div><b>Sound-Following Demo</b></div></a>
  </div>
  </div>
</details>


<details id="stackforce" className="product-card stackforce product-card--cover">
  <summary className="product-head">
    <h3>StackForce Mini Wheeled-Legged Robot</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/StackForce_Mini_Wheeled_Legged_Robot/"><span className="step-index">1</span><div><b>StackForce Mini Quick Start</b></div></a>
  </div>
  </div>
</details>


<details id="starai" className="product-card starai product-card--cover">
  <summary className="product-head">
    <h3>StarAI Robotic Arm</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/lerobot_starai_arm/"><span className="step-index">1</span><div><b>StarAI Robotic Arm Quick Start</b></div></a>
    <a className="step-card" href="/starai_arm_ros_moveit/"><span className="step-index">2</span><div><b>MoveIt 2 Motion Planning</b></div></a>
    <a className="step-card" href="/control_robotic_arm_via_gr00t/"><span className="step-index">3</span><div><b>StarAI and NVIDIA GR00T</b></div></a>
  </div>
  </div>
</details>


<details id="atom" className="product-card atom product-card--cover">
  <summary className="product-head">
    <h3>Atom Compact Humanoid Robot</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/atom_s/"><span className="step-index">1</span><div><b>Atom-S Getting Started Guide</b></div></a>
    <a className="step-card" href="/atom_x/"><span className="step-index">2</span><div><b>Atom-X Getting Started Guide</b></div></a>
  </div>
  </div>
</details>


  <section id="courses" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Learning</span>
        <h2>Courses</h2>
      </div>
      <p>A series of free courses written and shared by the Seeed Robotics team.</p>
    </div>
    <div className="learning-steps">
      <a className="step-card" href="/robotics/rebot_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>Beginner Course</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
        </span>
      </a>
      <a className="step-card" href="/robotics/soarm_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>Beginner Course</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/robotics/paper_reading_getting_started/">
        <span className="step-index">📄</span>
        <div><b>Paper Deep-Dive</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/robotics/soarm_sim2real_vla_course/">
        <span className="step-index">🚀</span>
        <div><b>Sim-to-Real VLA Course</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac" target="_blank" rel="noopener noreferrer">
        <span className="step-index">📘</span>
        <div><b>Sim-to-Real with NVIDIA Isaac</b></div>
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
      <h2>reBot Documentation Map</h2>
      <a href="https://welt-liu.github.io/rebot-rs-navigation/?lang=en" target="_blank" rel="noopener noreferrer">
        Open the map in a new tab ↗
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
        <span className="section-kicker">Actuators</span>
        <h2>Joint Actuators &amp; Motors</h2>
      </div>
      <p>For motor debugging, communication protocols, and joint troubleshooting.</p>
    </div>
    <div className="resource-columns">
      <div>
        <h4>reBot Joint Motors</h4>
        <a href="/damiao_series/">Damiao DM43 Series</a>
        <a href="/robstride_control/">RobStride Control</a>
      </div>
      <div>
        <h4>Other Joint Motors</h4>
        <a href="/myactuator_series/">MyActuator X Series</a>
        <a href="/hightorque_series/">HighTorque Series / SDK</a>
        <a href="/hightorque_getting_started/">HighTorque Getting Started</a>
        <a href="/hightorque_control/">HighTorque Motor Control</a>
        <a href="/stackforce_series/">Stackforce Series</a>
      </div>
      <div>
        <h4>Servos</h4>
        <a href="/feetech_servo/">Feetech STS3215 Servo</a>
        <a href="/fashionstar_servo/">Fashionstar Series</a>
      </div>
    </div>
  </section>

  <section id="sensors" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Sensors</span>
        <h2>Sensors &amp; Perception</h2>
      </div>
      <p>For visual grasping, SLAM, voice interaction, and robot state perception.</p>
    </div>
    <div className="resource-columns">
      <div><h4>LiDAR</h4><a href="/robosense_lidar/">RoboSense</a><a href="/mid360/">Livox MID360</a><a href="/a_loam/">A-LOAM Algorithm</a><a href="/slamtec/">Slamtec Series</a><h4>Voice</h4><a href="/respeaker_xvf3800_introduction/">reSpeaker XMOS XVF3800 4-mic Array</a><a href="/respeaker_flex_introduction/">reSpeaker Flex Split-type 4-mic Array</a><h4>IMU</h4><a href="/hexfellow_y200/">HEXFELLOW Y200</a><a href="/wheeltec_imu/">WHEELTEC IMU</a></div>
      <div><h4>Cameras</h4><a href="/orbbec_gemini2/">Orbbec Gemini 2</a><a href="/orbbec_gemini305/">Orbbec Gemini 305</a><a href="/orbbec_gemini_335lg/">Gemini 335Lg Depth Camera</a><a href="/orbbec_gemini336">Gemini 336 Depth Camera</a><a href="/sensing_gmsl_cameras">SENSING GMSL2 Camera</a><a href="/ac1">RoboSense AC1</a><a href="/orbbec_depth_camera_on_ros/">Orbbec and ROS</a><a href="/orb_slam3_orbbec_gemini2/">ORB-SLAM3 and Gemini2</a><a href="/csi_camera_on_ros/">CSI Camera on Jetson</a><a href="/pycuvslam_recomputer_robotics/">PyCuVSLAM</a></div>
    </div>
  </section>

  <section id="software" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Software</span>
        <h2>Software &amp; Tools</h2>
      </div>
      <p>After setup, move into ROS, Isaac, PX4, or VLA.</p>
    </div>
    <div className="resource-columns">
      <div><h4>ROS Ecosystem</h4><a href="/installing_ros1/">ROS 1 Installation</a><a href="/install_ros2_humble/">ROS 2 Installation</a><a href="/install_isaacros/">Isaac ROS Installation</a><a href="/isaac_ros_apriltag/">Isaac ROS AprilTag</a><a href="/isaac_ros_visual_slam/">Isaac ROS V-SLAM</a></div>
      <div><h4>NVIDIA Isaac</h4><a href="/install_isaaclab/">Isaac Lab Installation</a><a href="/training_soarm101_policy_with_isaacLab/">SO Arm 101 Reinforcement Learning</a><a href="/simulate_soarm101_by_leisaac/">SO Arm 101 Robotic Arm with Isaac Sim</a><a href="/soarm101_isaac_sim_dli/">SO-ARM101 Isaac Sim DLI</a></div>
      <div><h4>PX4 / VLA</h4><a href="/control_px4_with_recomputer_jetson/">PX4 and Jetson</a><a href="/object_tracking_with_reComputer_jetson_and_pX4/">PX4 Object Tracking</a><a href="/control_robotic_arm_via_gr00t/">StarAI and NVIDIA GR00T</a></div>
    </div>
  </section>

</div>
