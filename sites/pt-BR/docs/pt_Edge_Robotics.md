---
description: Documentação e trilhas de aprendizado de robótica da Seeed Studio.
title: Wiki de Robótica com IA
hide_title: true
keywords:
  - robótica
  - nvidia
  - ros
  - isaac
  - lerobot
  - aprendizado
  - aprendizado por reforço
image: https://files.seeedstudio.com/wiki/robotics/homepage/robotics-social-preview.webp
slug: /robotics_page
last_update:
  date: 07/04/2026
  author: ZhuYaohui
createdAt: '2023-01-12'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/pt-br/robotics_page/
---

import '/src/css/robotics-page-style.css';
import RoboticsPageSearch from '@site/src/components/robotics/RoboticsPageSearch';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import RotatingProductShowcase from '@site/src/components/robotics/RotatingProductShowcase';
import RoboticsQuote from '@site/src/components/robotics/RoboticsQuote';

<h1 className="robotics-page-title">Wiki de Robótica com IA</h1>

<div className="robotics-page">
  <RoboticsQuote />

  <section className="hero-panel">
    <div>
      <span className="eyebrow">Wiki de Robótica da Seeed Studio</span>
      <h2>Não sabe por onde começar? Escolha o kit de robótica que você tem</h2>
    </div>
  </section>

  <RoboticsPageSearch />

  <div className="robotics-quicklinks">
    <a href="https://279070161-sketch.github.io/reBot/" target="_blank" rel="noopener noreferrer">🚀 Página inicial</a>
    <GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />
    <a href="https://www.seeedstudio.com/Robotics-c-2427.html" target="_blank" rel="noopener noreferrer">🛒 Loja</a>
  </div>

  <section id="robot-kits" className="section-block">
    <RotatingProductShowcase>

<details id="rebot-rs" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>Braço robótico reBot-RS</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Início rápido &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/pt-br/rebot_b601_rs_getting_started/"><span className="step-index">1</span><div><b>Início rápido do reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_lerobot/"><span className="step-index">2</span><div><b>reBot-RS com LeRobot</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-RS com Pinocchio</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_mit_control/"><span className="step-index">4</span><div><b>SDK do motor do reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>VLA sem código: plataforma SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Aplicações</h4>
      <div className="learning-steps rebot-rs-applications">
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_grasping_demo/"><span className="step-index">1</span><div><b>reBot-RS com preensão visual</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_python_visual_grasping/"><span className="step-index">2</span><div><b>Preensão visual com múltiplos backends no reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_camera_follow/"><span className="step-index">3</span><div><b>Rastreamento do pulso com reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_bimanual/"><span className="step-index">4</span><div><b>Colaboração bimanual com reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_ros2_integration/"><span className="step-index">5</span><div><b>reBot-RS com ROS2</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_isaacsim/"><span className="step-index">6</span><div><b>reBot-RS com Isaac Sim</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_web_simulator_developer_guide/"><span className="step-index">7</span><div><b>Sistema de controle web do reBot-RS: robô real e MuJoCo</b></div></a>
        <a className="step-card" href="/pt-br/wrc_demo_tutorial/"><span className="step-index">8</span><div><b>reBot-RS com Agent Claw</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_ping_pong/"><span className="step-index">9</span><div><b>Pingue-pongue com reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_parameter_identification/"><span className="step-index">10</span><div><b>Identificação de parâmetros e controle dinâmico do reBot-RS</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_rs_policyik/"><span className="step-index">11</span><div><b>Cinemática inversa do reBot-RS com PolicyIK</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Recursos comuns</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/RS" target="_blank" rel="noopener noreferrer">Modelos de descrição e simulação do reBot-RS (URDF / MJCF / malha)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">Coleção de suportes para câmera</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_RS/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">Kit de garra flexível (compartilhado por RS / DM)</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">SDK do motor MotorBridge e guia de depuração</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README.md" target="_blank" rel="noopener noreferrer">Documentação de hardware e lista de materiais (BOM) do reBot-RS</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">Modelo STEP completo do reBot-RS (v1.0)</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS" target="_blank" rel="noopener noreferrer">Gêmeo digital / sistema de controle web do reBot-RS</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Código de cinemática e controle com Pinocchio</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">Controlador ROS2</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">Adaptador seguidor LeRobot (B601)</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">Adaptador de teleoperação líder LeRobot (102)</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-dm" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>Braço robótico reBot-DM</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Início rápido &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/pt-br/rebot_b601_dm_getting_started/"><span className="step-index">1</span><div><b>Início rápido do reBot-DM</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_lerobot/"><span className="step-index">2</span><div><b>reBot-DM com LeRobot</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-DM com Pinocchio</b></div></a>
        <a className="step-card" href="/pt-br/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>VLA sem código: plataforma SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Aplicações</h4>
      <div className="learning-steps">
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_grasping_demo/"><span className="step-index">1</span><div><b>Preensão visual com reBot-DM</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_ros2_integration/"><span className="step-index">2</span><div><b>reBot-DM com ROS2</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_bimanual/"><span className="step-index">3</span><div><b>Colaboração bimanual com reBot-DM</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_isaacsim/"><span className="step-index">4</span><div><b>reBot-DM com Isaac Sim</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_web_simulator_developer_guide/"><span className="step-index">5</span><div><b>Sistema de controle web do reBot-DM: robô real e MuJoCo</b></div></a>
        <a className="step-card" href="/pt-br/rebot_b601_dm_holoscan_gravity_compensation/"><span className="step-index">6</span><div><b>Compensação de gravidade do reBot-DM com Holoscan5</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_parameter_identification/"><span className="step-index">7</span><div><b>Identificação de parâmetros e controle dinâmico do reBot-DM</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_policyik/"><span className="step-index">8</span><div><b>Cinemática inversa do reBot-DM com PolicyIK</b></div></a>
        <a className="step-card" href="/pt-br/rebot_arm_b601_dm_ping_pong/"><span className="step-index">9</span><div><b>Pingue-pongue com reBot-DM</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Recursos comuns</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/DM" target="_blank" rel="noopener noreferrer">Modelos de descrição e simulação do reBot-DM (URDF / MJCF / malha)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">Coleção de suportes para câmera</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">Kit de garra flexível (compartilhado por RS / DM)</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">SDK do motor MotorBridge e guia de depuração</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme.md" target="_blank" rel="noopener noreferrer">Documentação de hardware e lista de materiais (BOM) do reBot-DM</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/reBot_B601_DM_v1.1_20260625.step" target="_blank" rel="noopener noreferrer">Modelo STEP completo do reBot-DM (v1.1)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/performance_testing" target="_blank" rel="noopener noreferrer">Testes de desempenho do reBot-DM em máquina real</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_DM" target="_blank" rel="noopener noreferrer">Gêmeo digital / sistema de controle web do reBot-DM</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Código de cinemática e controle com Pinocchio</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">Controlador ROS2</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">Adaptador seguidor LeRobot (B601)</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">Adaptador de teleoperação líder LeRobot (102)</a>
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
      <h4>Início rápido &amp; SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/pt-br/rebot_t701_ht_getting_started/"><span className="step-index">1</span><b>Início rápido</b></a>
        <a className="step-card" href="/pt-br/rebot_t701_ht_control_mit/"><span className="step-index">2</span><b>SDK de controle MIT</b></a>
        <a className="step-card" href="/pt-br/rebot_t701_ht_pinocchio/"><span className="step-index">3</span><b>Pinocchio</b></a>
        <a className="step-card" href="/pt-br/rebot_t701_ht_ros2/"><span className="step-index">4</span><b>SDK ROS 2</b></a>
        <a className="step-card" href="/pt-br/rebot_t701_ht_vr/"><span className="step-index">5</span><b>Teleoperação por realidade virtual</b></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Recursos comuns</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701-SDK/tree/main/T701-HT_URDF" target="_blank" rel="noopener noreferrer">Modelos de descrição e simulação (URDF / malha)</a>
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/README_zh.md" target="_blank" rel="noopener noreferrer">Documentação de hardware e lista de materiais (BOM)</a>
      </div>
    </div>
  </div>
</details>


<details id="soarm" className="product-card soarm product-card--cover">
  <summary className="product-head">
    <h3>Braço robótico SO100 / SO101</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Início rápido &amp; ferramentas</h4>
      <div className="learning-steps">
        <a className="step-card" href="/pt-br/lerobot_so100m_new/"><span className="step-index">1</span><div><b>Início rápido do SO100 / SO101</b></div></a>
        <a className="step-card" href="/pt-br/lerobot_steering_gear_debugging_tool/"><span className="step-index">2</span><div><b>Ferramenta de depuração de servomotores</b></div></a>
        <a className="step-card" href="/pt-br/lerobot_dataset_tool/"><span className="step-index">3</span><div><b>Ferramenta de conjuntos de dados do SO-Arm</b></div></a>
        <a className="step-card" href="/pt-br/sensecraft_robotics_so_arm101/"><span className="step-index">4</span><div><b>VLA sem código com SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Aplicações</h4>
      <div className="learning-steps">
        <a className="step-card" href="/pt-br/lerobot_double_arm_so_arm_training/"><span className="step-index">5</span><div><b>Treinamento do SO-ARM com dois braços</b></div></a>
        <a className="step-card" href="/pt-br/soarm101_xiao_microros_wireless_teleoperation/"><span className="step-index">6</span><div><b>Teleoperação sem fio do SO-ARM</b></div></a>
        <a className="step-card" href="/pt-br/soarm_amazinghand_teleop/"><span className="step-index">7</span><div><b>SO-ARM com a mão robótica articulada Amazing Hand</b></div></a>
        <a className="step-card" href="/pt-br/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/"><span className="step-index">8</span><div><b>SO101 e NVIDIA GR00T</b></div></a>
        <a className="step-card" href="/pt-br/soarm101_isaac_sim_dli/"><span className="step-index">9</span><div><b>SO-ARM101 com Isaac Sim</b></div></a>
        <a className="step-card" href="/pt-br/so_arm101_google_deepmind_plugin_control/"><span className="step-index">10</span><div><b>SO-101 com agente de IA DeepMind</b></div></a>
        <a className="step-card optional" href="/pt-br/control_robotic_arm_via_phospho/"><span className="step-index">+</span><div><b>Phospho LeRobot</b></div></a>
      </div>
    </div>
  </div>
</details>


<details id="amazinghand" className="product-card amazinghand product-card--cover">
  <summary className="product-head">
    <h3>Mão robótica articulada AmazingHand</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
      <a className="step-card" href="/pt-br/hand_amazinghand/"><span className="step-index">1</span><div><b>Início rápido da AmazingHand</b></div></a>
      <a className="step-card" href="/pt-br/soarm_amazinghand_teleop/"><span className="step-index">2</span><div><b>SO-ARM com AmazingHand</b></div></a>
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
        <h4>Início rápido</h4>
        <a href="/pt-br/reachymini_platforms_reachy_mini_get_started/">Início rápido do Reachy Mini (sem fio)</a>
        <a href="/pt-br/reachymini_platforms_reachy_mini_lite_get_started/">Início rápido do Reachy Mini Lite</a>
        <a href="/pt-br/reachymini_self_check/">Perguntas frequentes e guia de autoverificação do Reachy Mini</a>
      </div>
      <div className="mini-track">
        <h4>Casos de desenvolvimento</h4>
        <a href="/pt-br/reachymini_development_cases_home_assistant/">Integração com Home Assistant</a>
        <a href="/pt-br/reachymini_development_cases_gripper_voice_control/">Controle por voz do SO-ARM com Reachy Mini</a>
        <a href="/pt-br/reachymini_development_cases_sway_screen/">Controle de movimento da tela do Reachy Mini</a>
      </div>
    </div>
  </div>
</details>


<details id="lekiwi" className="product-card lekiwi product-card--cover">
  <summary className="product-head">
    <h3>Chassi móvel Lekiwi</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/pt-br/lerobot_lekiwi/"><span className="step-index">1</span><div><b>Início rápido do chassi móvel Lekiwi</b></div></a>
    <a className="step-card" href="/pt-br/sound_follow_robot/"><span className="step-index">2</span><div><b>Demonstração de acompanhamento de som</b></div></a>
  </div>
  </div>
</details>


<details id="stackforce" className="product-card stackforce product-card--cover">
  <summary className="product-head">
    <h3>Robô com pernas e rodas StackForce Mini</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/pt-br/StackForce_Mini_Wheeled_Legged_Robot/"><span className="step-index">1</span><div><b>Início rápido do StackForce Mini</b></div></a>
  </div>
  </div>
</details>


<details id="starai" className="product-card starai product-card--cover">
  <summary className="product-head">
    <h3>Braço robótico StarAI</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/pt-br/lerobot_starai_arm/"><span className="step-index">1</span><div><b>Início rápido do braço robótico StarAI</b></div></a>
    <a className="step-card" href="/pt-br/starai_arm_ros_moveit/"><span className="step-index">2</span><div><b>Planejamento de movimento com MoveIt 2</b></div></a>
    <a className="step-card" href="/pt-br/control_robotic_arm_via_gr00t/"><span className="step-index">3</span><div><b>StarAI e NVIDIA GR00T</b></div></a>
  </div>
  </div>
</details>


<details id="atom" className="product-card atom product-card--cover">
  <summary className="product-head">
    <h3>Robô humanoide compacto Atom</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/pt-br/atom_s/"><span className="step-index">1</span><div><b>Guia de primeiros passos do Atom-S</b></div></a>
    <a className="step-card" href="/pt-br/atom_x/"><span className="step-index">2</span><div><b>Guia de primeiros passos do Atom-X</b></div></a>
  </div>
  </div>
</details>


  <section id="courses" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Aprendizado</span>
        <h2>Cursos</h2>
      </div>
      <p>Uma série de cursos gratuitos criados e compartilhados pela equipe da Seeed Robotics.</p>
    </div>
    <div className="learning-steps">
      <a className="step-card" href="/pt-br/robotics/rebot_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>Curso para iniciantes</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
        </span>
      </a>
      <a className="step-card" href="/pt-br/robotics/soarm_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>Curso para iniciantes</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/pt-br/robotics/paper_reading_getting_started/">
        <span className="step-index">📄</span>
        <div><b>Análise aprofundada de artigos científicos</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/pt-br/robotics/soarm_sim2real_vla_course/">
        <span className="step-index">🚀</span>
        <div><b>Curso de VLA da simulação à realidade</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac" target="_blank" rel="noopener noreferrer">
        <span className="step-index">📘</span>
        <div><b>Da simulação à realidade com NVIDIA Isaac</b></div>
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
      <h2>Mapa da documentação do reBot</h2>
      <a href="https://welt-liu.github.io/rebot-rs-navigation/?lang=en" target="_blank" rel="noopener noreferrer">
        Abrir o mapa em uma nova aba ↗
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
        <span className="section-kicker">Atuadores</span>
        <h2>Atuadores e motores de articulação</h2>
      </div>
      <p>Para depuração de motores, protocolos de comunicação e solução de problemas nas articulações.</p>
    </div>
    <div className="resource-columns">
      <div>
        <h4>Motores de articulação reBot</h4>
        <a href="/pt-br/damiao_series/">Série Damiao DM43</a>
        <a href="/pt-br/robstride_control/">Controle RobStride</a>
      </div>
      <div>
        <h4>Outros motores de articulação</h4>
        <a href="/pt-br/myactuator_series/">Série MyActuator X</a>
        <a href="/pt-br/hightorque_series/">Série HighTorque / SDK</a>
        <a href="/pt-br/hightorque_getting_started/">Primeiros passos com HighTorque</a>
        <a href="/pt-br/hightorque_control/">Controle de motores HighTorque</a>
        <a href="/pt-br/stackforce_series/">Série Stackforce</a>
      </div>
      <div>
        <h4>Servomotores</h4>
        <a href="/pt-br/feetech_servo/">Servomotor Feetech STS3215</a>
        <a href="/pt-br/fashionstar_servo/">Série Fashionstar</a>
      </div>
    </div>
  </section>

  <section id="sensors" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Sensores</span>
        <h2>Sensores e percepção</h2>
      </div>
      <p>Para preensão visual, SLAM, interação por voz e percepção do estado do robô.</p>
    </div>
    <div className="resource-columns">
      <div><h4>LiDAR</h4><a href="/pt-br/robosense_lidar/">RoboSense</a><a href="/pt-br/mid360/">Livox MID360</a><a href="/pt-br/a_loam/">Algoritmo A-LOAM</a><a href="/pt-br/slamtec/">Série Slamtec</a><h4>Voz</h4><a href="/pt-br/respeaker_xvf3800_introduction/">Conjunto de 4 microfones reSpeaker XMOS XVF3800</a><a href="/pt-br/respeaker_flex_introduction/">Conjunto separado de 4 microfones reSpeaker Flex</a><h4>IMU</h4><a href="/pt-br/hexfellow_y200/">HEXFELLOW Y200</a><a href="/pt-br/wheeltec_imu/">IMU WHEELTEC</a></div>
      <div><h4>Câmeras</h4><a href="/pt-br/orbbec_gemini2/">Orbbec Gemini 2</a><a href="/pt-br/orbbec_gemini305/">Orbbec Gemini 305</a><a href="/pt-br/orbbec_gemini_335lg/">Câmera de profundidade Gemini 335Lg</a><a href="/pt-br/orbbec_gemini336">Câmera de profundidade Gemini 336</a><a href="/pt-br/sensing_gmsl_cameras">Câmera SENSING GMSL2</a><a href="/pt-br/ac1">RoboSense AC1</a><a href="/pt-br/orbbec_depth_camera_on_ros/">Orbbec e ROS</a><a href="/pt-br/orb_slam3_orbbec_gemini2/">ORB-SLAM3 e Gemini2</a><a href="/pt-br/csi_camera_on_ros/">Câmera CSI no Jetson</a><a href="/pt-br/pycuvslam_recomputer_robotics/">PyCuVSLAM</a></div>
    </div>
  </section>

  <section id="software" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Software</span>
        <h2>Software e ferramentas</h2>
      </div>
      <p>Após a configuração, avance para ROS, Isaac, PX4 ou VLA.</p>
    </div>
    <div className="resource-columns">
      <div><h4>Ecossistema ROS</h4><a href="/pt-br/installing_ros1/">Instalação do ROS 1</a><a href="/pt-br/install_ros2_humble/">Instalação do ROS 2</a><a href="/pt-br/install_isaacros/">Instalação do Isaac ROS</a><a href="/pt-br/isaac_ros_apriltag/">Isaac ROS AprilTag</a><a href="/pt-br/isaac_ros_visual_slam/">Isaac ROS V-SLAM</a></div>
      <div><h4>NVIDIA Isaac</h4><a href="/pt-br/install_isaaclab/">Instalação do Isaac Lab</a><a href="/pt-br/training_soarm101_policy_with_isaacLab/">Aprendizado por reforço do SO Arm 101</a><a href="/pt-br/simulate_soarm101_by_leisaac/">Braço robótico SO Arm 101 com Isaac Sim</a><a href="/pt-br/soarm101_isaac_sim_dli/">SO-ARM101 Isaac Sim DLI</a></div>
      <div><h4>PX4 / VLA</h4><a href="/pt-br/control_px4_with_recomputer_jetson/">PX4 e Jetson</a><a href="/pt-br/object_tracking_with_reComputer_jetson_and_pX4/">Rastreamento de objetos com PX4</a><a href="/pt-br/control_robotic_arm_via_gr00t/">StarAI e NVIDIA GR00T</a></div>
    </div>
  </section>

</div>
