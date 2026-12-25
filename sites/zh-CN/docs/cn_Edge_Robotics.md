---
description: 本主题介绍 Seeed Studio 的机器人产品文档与学习路径。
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
updatedAt: '2026-09-30'
url: https://wiki.seeedstudio.com/cn/robotics_page/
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
      <h2>不知道从哪篇文档开始？先选择你手上的机器人套件</h2>
    </div>
  </section>

  <RoboticsPageSearch />

  <div className="robotics-quicklinks">
    <a href="https://279070161-sketch.github.io/reBot/" target="_blank" rel="noopener noreferrer">🚀 产品主页</a>
    <GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />
    <a href="https://www.seeedstudio.com/Robotics-c-2427.html" target="_blank" rel="noopener noreferrer">🛒 购买</a>
  </div>

  <section id="robot-kits" className="section-block">
    <RotatingProductShowcase>

<details id="rebot-rs" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>reBot-RS 机械臂</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>快速上手与 SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/cn/rebot_b601_rs_getting_started/"><span className="step-index">1</span><div><b>reBot-RS 快速入门</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_lerobot/"><span className="step-index">2</span><div><b>reBot-RS 与 LeRobot</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-RS 与 Pinocchio</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_mit_control/"><span className="step-index">4</span><div><b>reBot-RS 电机 SDK</b></div></a>
        <a className="step-card" href="/cn/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>无码化上手VLA：SenseCraft Robotics 平台</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>应用</h4>
      <div className="learning-steps rebot-rs-applications">
        <a className="step-card" href="/cn/rebot_arm_b601_rs_grasping_demo/"><span className="step-index">1</span><div><b>reBot-RS 视觉夹取</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_python_visual_grasping/"><span className="step-index">2</span><div><b>reBot-RS 多后端视觉抓取</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_camera_follow/"><span className="step-index">3</span><div><b>reBot-RS 腕部跟随</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_bimanual/"><span className="step-index">4</span><div><b>reBot-RS双臂协作</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_ros2_integration/"><span className="step-index">5</span><div><b>reBot-RS 与 ROS2</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_isaacsim/"><span className="step-index">6</span><div><b>reBot-RS 与 Isaac Sim</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_web_simulator_developer_guide/"><span className="step-index">7</span><div><b>reBot-RS Web控制系统：真机与 MuJoCo</b></div></a>
        <a className="step-card" href="/cn/wrc_demo_tutorial/"><span className="step-index">8</span><div><b>reBot-RS 与 Agent Claw</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_ping_pong/"><span className="step-index">9</span><div><b>reBot-RS 乒乓球</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_parameter_identification/"><span className="step-index">10</span><div><b>reBot-RS 参数辨识与动力学控制</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_rs_policyik/"><span className="step-index">11</span><div><b>reBot-RS 与 PolicyIK 逆运动学控制</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>常用资源</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/RS" target="_blank" rel="noopener noreferrer">reBot-RS 机械臂描述与仿真模型（URDF / MJCF / Mesh）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/README_zh.md" target="_blank" rel="noopener noreferrer">相机支架合集</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_RS/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">柔性夹爪套装（RS / DM 共用）</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge 电机 SDK 与调试指南</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README_zh.md" target="_blank" rel="noopener noreferrer">reBot-RS 硬件资料与物料清单（BOM）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">reBot-RS 整机 STEP 模型（v1.0）</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS" target="_blank" rel="noopener noreferrer">reBot-RS 数字孪生 / Web 控制系统</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio 运动学与控制代码</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 控制器</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot 从臂适配器（B601）</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot 主臂遥操作适配器（102）</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-dm" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>reBot-DM 机械臂</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>快速上手与 SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/cn/rebot_b601_dm_getting_started/"><span className="step-index">1</span><div><b>reBot-DM 快速入门</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_lerobot/"><span className="step-index">2</span><div><b>reBot-DM 与 LeRobot</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-DM 与 Pinocchio</b></div></a>
        <a className="step-card" href="/cn/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>无码化上手VLA：SenseCraft Robotics 平台</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>应用</h4>
      <div className="learning-steps">
        <a className="step-card" href="/cn/rebot_arm_b601_dm_grasping_demo/"><span className="step-index">1</span><div><b>reBot-DM 视觉夹取</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_ros2_integration/"><span className="step-index">2</span><div><b>reBot-DM 与 ROS2</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_bimanual/"><span className="step-index">3</span><div><b>reBot-DM双臂协作</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_isaacsim/"><span className="step-index">4</span><div><b>reBot-DM 与 Isaac Sim</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_web_simulator_developer_guide/"><span className="step-index">5</span><div><b>reBot-DM Web控制系统：真机与 MuJoCo</b></div></a>
        <a className="step-card" href="/cn/rebot_b601_dm_holoscan_gravity_compensation/"><span className="step-index">6</span><div><b>reBot-DM Holoscan5 重力补偿</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_parameter_identification/"><span className="step-index">7</span><div><b>reBot-DM 参数辨识与动力学控制</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_policyik/"><span className="step-index">8</span><div><b>reBot-DM 与 PolicyIK 逆运动学控制</b></div></a>
        <a className="step-card" href="/cn/rebot_arm_b601_dm_ping_pong/"><span className="step-index">9</span><div><b>reBot-DM 乒乓球</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>常用资源</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/DM" target="_blank" rel="noopener noreferrer">reBot-DM 机械臂描述与仿真模型（URDF / MJCF / Mesh）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/README_zh.md" target="_blank" rel="noopener noreferrer">相机支架合集</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">柔性夹爪套装（RS / DM 共用）</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">MotorBridge 电机 SDK 与调试指南</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme_zh.md" target="_blank" rel="noopener noreferrer">reBot-DM 硬件资料与物料清单（BOM）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/reBot_B601_DM_v1.1_20260625.step" target="_blank" rel="noopener noreferrer">reBot-DM 整机 STEP 模型（v1.1）</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/performance_testing" target="_blank" rel="noopener noreferrer">reBot-DM 真机性能测试</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_DM" target="_blank" rel="noopener noreferrer">reBot-DM 数字孪生 / Web 控制系统</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Pinocchio 运动学与控制代码</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">ROS2 控制器</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">LeRobot 从臂适配器（B601）</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">LeRobot 主臂遥操作适配器（102）</a>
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
      <h4>快速上手与 SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/cn/rebot_t701_ht_getting_started/"><span className="step-index">1</span><b>快速开始</b></a>
        <a className="step-card" href="/cn/rebot_t701_ht_control_mit/"><span className="step-index">2</span><b>MIT 控制 SDK</b></a>
        <a className="step-card" href="/cn/rebot_t701_ht_pinocchio/"><span className="step-index">3</span><b>Pinocchio</b></a>
        <a className="step-card" href="/cn/rebot_t701_ht_ros2/"><span className="step-index">4</span><b>ROS 2 SDK</b></a>
        <a className="step-card" href="/cn/rebot_t701_ht_vr/"><span className="step-index">5</span><b>VR 遥操作</b></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>常用资源</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701-SDK/tree/main/T701-HT_URDF" target="_blank" rel="noopener noreferrer">机械臂描述与仿真模型（URDF / Mesh）</a>
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/README_zh.md" target="_blank" rel="noopener noreferrer">硬件资料与物料清单（BOM）</a>
      </div>
    </div>
  </div>
</details>


<details id="soarm" className="product-card soarm product-card--cover">
  <summary className="product-head">
    <h3>SO100 / SO101 机械臂</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>快速开始与工具</h4>
      <div className="learning-steps">
        <a className="step-card" href="/cn/lerobot_so100m_new/"><span className="step-index">1</span><div><b>SO100 / SO101 快速开始</b></div></a>
        <a className="step-card" href="/cn/lerobot_steering_gear_debugging_tool/"><span className="step-index">2</span><div><b>舵机调试工具</b></div></a>
        <a className="step-card" href="/cn/lerobot_dataset_tool/"><span className="step-index">3</span><div><b>SO-Arm 数据集工具</b></div></a>
        <a className="step-card" href="/cn/sensecraft_robotics_so_arm101/"><span className="step-index">4</span><div><b>无码化上手 VLA：SenseCraft Robotics 平台</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>拓展应用</h4>
      <div className="learning-steps">
        <a className="step-card" href="/cn/lerobot_double_arm_so_arm_training/"><span className="step-index">5</span><div><b>双臂 SO-ARM 训练</b></div></a>
        <a className="step-card" href="/cn/soarm101_xiao_microros_wireless_teleoperation/"><span className="step-index">6</span><div><b>SO-ARM 无线遥操作</b></div></a>
        <a className="step-card" href="/cn/soarm_amazinghand_teleop/"><span className="step-index">7</span><div><b>SO-ARM结合Amazing Hand灵巧手</b></div></a>
        <a className="step-card" href="/cn/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/"><span className="step-index">8</span><div><b>SO101 与 NVIDIA GR00T</b></div></a>
        <a className="step-card" href="/cn/soarm101_isaac_sim_dli/"><span className="step-index">9</span><div><b>SO-ARM101 与 Isaac Sim</b></div></a>
        <a className="step-card" href="/cn/so_arm101_google_deepmind_plugin_control/"><span className="step-index">10</span><div><b>SO-101 与 DeepMind AI Agent</b></div></a>
        <a className="step-card optional" href="/cn/control_robotic_arm_via_phospho/"><span className="step-index">+</span><div><b>Phospho LeRobot</b></div></a>
      </div>
    </div>
  </div>
</details>


<details id="amazinghand" className="product-card amazinghand product-card--cover">
  <summary className="product-head">
    <h3>AmazingHand 灵巧手</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
      <a className="step-card" href="/cn/hand_amazinghand/"><span className="step-index">1</span><div><b>AmazingHand 入门指南</b></div></a>
      <a className="step-card" href="/cn/soarm_amazinghand_teleop/"><span className="step-index">2</span><div><b>SO-ARM 与 AmazingHand 联动</b></div></a>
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
        <h4>快速入门</h4>
        <a href="/cn/reachymini_platforms_reachy_mini_get_started/">Reachy Mini 无线版快速入门</a>
        <a href="/cn/reachymini_platforms_reachy_mini_lite_get_started/">Reachy Mini Lite 快速入门</a>
        <a href="/cn/reachymini_self_check/">Reachy Mini 常见问题与自我排查流程</a>
      </div>
      <div className="mini-track">
        <h4>开发案例</h4>
        <a href="/cn/reachymini_conversation/">Reachy Mini 豆包语音对话应用</a>
        <a href="/cn/reachymini_development_cases_home_assistant/">Home Assistant 集成</a>
        <a href="/cn/reachymini_development_cases_gripper_voice_control/">Reachy Mini 语音控制 SO-ARM</a>
        <a href="/cn/reachymini_development_cases_sway_screen/">Reachy Mini 屏幕体感控制</a>
      </div>
    </div>
  </div>
</details>


<details id="lekiwi" className="product-card lekiwi product-card--cover">
  <summary className="product-head">
    <h3>Lekiwi 移动底盘</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/cn/lerobot_lekiwi/"><span className="step-index">1</span><div><b>Lekiwi 移动底盘快速开始</b></div></a>
    <a className="step-card" href="/cn/sound_follow_robot/"><span className="step-index">2</span><div><b>声音跟随 Demo</b></div></a>
  </div>
  </div>
</details>


<details id="stackforce" className="product-card stackforce product-card--cover">
  <summary className="product-head">
    <h3>StackForce Mini 轮足机器人</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/cn/StackForce_Mini_Wheeled_Legged_Robot/"><span className="step-index">1</span><div><b>StackForce Mini 快速开始</b></div></a>
  </div>
  </div>
</details>


<details id="starai" className="product-card starai product-card--cover">
  <summary className="product-head">
    <h3>StarAI 机械臂</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/cn/lerobot_starai_arm/"><span className="step-index">1</span><div><b>StarAI 机械臂快速开始</b></div></a>
    <a className="step-card" href="/cn/starai_arm_ros_moveit/"><span className="step-index">2</span><div><b>MoveIt 2 运动规划</b></div></a>
    <a className="step-card" href="/cn/control_robotic_arm_via_gr00t/"><span className="step-index">3</span><div><b>StarAI 与 NVIDIA GR00T</b></div></a>
  </div>
  </div>
</details>


<details id="atom" className="product-card atom product-card--cover">
  <summary className="product-head">
    <h3>Atom 小型人形机器人</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/cn/atom_s/"><span className="step-index">1</span><div><b>Atom-S 入门指南</b></div></a>
    <a className="step-card" href="/cn/atom_x/"><span className="step-index">2</span><div><b>Atom-X 入门指南</b></div></a>
  </div>
  </div>
</details>


  <section id="courses" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Learning</span>
        <h2>课程</h2>
      </div>
      <p>系列免费课程，由 Seeed 机器人团队撰写并分享。</p>
    </div>
    <div className="learning-steps">
      <a className="step-card" href="/cn/robotics/rebot_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>入门课程</b></div>
        <span className="course-compatibility" aria-label="适用机械臂">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
        </span>
      </a>
      <a className="step-card" href="/cn/robotics/soarm_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>入门课程</b></div>
        <span className="course-compatibility" aria-label="适用机械臂">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/cn/robotics/paper_reading_getting_started/">
        <span className="step-index">📄</span>
        <div><b>论文精读</b></div>
        <span className="course-compatibility" aria-label="适用机械臂">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/cn/robotics/soarm_sim2real_vla_course/">
        <span className="step-index">🚀</span>
        <div><b>Sim-to-Real VLA 课程</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac" target="_blank" rel="noopener noreferrer">
        <span className="step-index">📘</span>
        <div><b>Sim-to-Real with NVIDIA Isaac</b></div>
        <span className="course-compatibility" aria-label="适用机械臂">
          <span className="course-compatibility-badge">reBot-rs</span>
        </span>
      </a>
    </div>
  </section>

    </RotatingProductShowcase>
  </section>

  <section id="rebot-rs-navigation" className="section-block">
    <div className="section-title-row">
      <h2>reBot 文档导航图</h2>
      <a href="https://welt-liu.github.io/rebot-rs-navigation/" target="_blank" rel="noopener noreferrer">
        在新标签页打开导航图 ↗
      </a>
    </div>
    <iframe
      src="https://welt-liu.github.io/rebot-rs-navigation/?theme=auto"
      title="reBot 交互式文档导航图"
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
        <span className="section-kicker">Reference</span>
        <h2>关节执行器</h2>
      </div>
      <p>当你需要单独调试电机、理解通信协议或排查关节问题时，再查看这些资料。</p>
    </div>
    <div className="resource-grid">
      <a href="/cn/myactuator_series/">MyActuator X 系列</a>
      <a href="/cn/damiao_series/">Damiao DM43 系列</a>
      <a href="/cn/feetech_servo/">Feetech STS3215 舵机</a>
      <a href="/cn/hightorque_series/">HighTorque 系列 / SDK</a>
      <a href="/cn/hightorque_getting_started/">HighTorque 入门指南</a>
      <a href="/cn/hightorque_control/">HighTorque 电机控制</a>
      <a href="/cn/fashionstar_servo/">Fashionstar 系列</a>
      <a href="/cn/stackforce_series/">Stackforce 系列</a>
      <a href="/cn/robstride_control/">RobStride 控制</a>
    </div>
  </section>

  <section id="sensors" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Reference</span>
        <h2>传感器</h2>
      </div>
      <p>用于视觉夹取、SLAM、语音交互和机器人状态感知。</p>
    </div>
    <div className="resource-columns">
      <div><h4>LiDAR</h4><a href="/cn/robosense_lidar/">RoboSense</a><a href="/cn/mid360/">Livox MID360</a><a href="/cn/a_loam/">A-LOAM 算法</a><a href="/cn/slamtec/">Slamtec 系列</a><h4>语音</h4><a href="/cn/respeaker_xvf3800_introduction/">reSpeaker XMOS XVF3800 4-mic Array</a><a href="/cn/respeaker_flex_introduction/">reSpeaker Flex Split-type 4-mic Array</a><h4>IMU</h4><a href="/cn/hexfellow_y200/">HEXFELLOW Y200</a><a href="/cn/wheeltec_imu/">WHEELTEC IMU</a></div>
      <div><h4>相机</h4><a href="/cn/orbbec_gemini2/">Orbbec Gemini 2</a><a href="/cn/orbbec_gemini305/">Orbbec Gemini 305</a><a href="/cn/orbbec_gemini_335lg/">Gemini 335Lg 深度相机</a><a href="/cn/orbbec_gemini336">Gemini 336 深度相机</a><a href="/cn/sensing_gmsl_cameras">SENSING GMSL2 相机</a><a href="/cn/ac1">RoboSense AC1</a><a href="/cn/orbbec_depth_camera_on_ros/">Orbbec 与 ROS</a><a href="/cn/orb_slam3_orbbec_gemini2/">ORB-SLAM3 与 Gemini2</a><a href="/cn/csi_camera_on_ros/">Jetson 上的 CSI 相机</a><a href="/cn/pycuvslam_recomputer_robotics/">PyCuVSLAM</a></div>
    </div>
  </section>

  <section id="software" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Reference</span>
        <h2>软件生态</h2>
      </div>
      <p>机器人套件跑通后，可以根据项目目标进入 ROS、Isaac、PX4 或 VLA 方向。</p>
    </div>
    <div className="resource-columns">
      <div><h4>ROS 生态系统</h4><a href="/cn/installing_ros1/">ROS 1 安装</a><a href="/cn/install_ros2_humble/">ROS 2 安装</a><a href="/cn/install_isaacros/">Isaac ROS 安装</a><a href="/cn/isaac_ros_apriltag/">Isaac ROS AprilTag</a><a href="/cn/isaac_ros_visual_slam/">Isaac ROS V-SLAM</a></div>
      <div><h4>NVIDIA Isaac</h4><a href="/cn/install_isaaclab/">Isaac Lab 安装</a><a href="/cn/training_soarm101_policy_with_isaacLab/">SO Arm 101 强化学习</a><a href="/cn/simulate_soarm101_by_leisaac/">SO Arm 101 机械臂与 Isaac Sim</a><a href="/cn/soarm101_isaac_sim_dli/">SO-ARM101 Isaac Sim DLI</a></div>
      <div><h4>PX4 / VLA</h4><a href="/cn/control_px4_with_recomputer_jetson/">PX4 与 Jetson</a><a href="/cn/object_tracking_with_reComputer_jetson_and_pX4/">PX4 目标跟踪</a><a href="/cn/control_robotic_arm_via_gr00t/">StarAI 与 NVIDIA GR00T</a></div>
    </div>
  </section>

</div>
