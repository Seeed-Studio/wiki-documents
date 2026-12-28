---
description: Documentación y rutas de aprendizaje de robótica de Seeed Studio.
title: Wiki de robótica con IA
hide_title: true
keywords:
  - robótica
  - nvidia
  - ros
  - isaac
  - lerobot
  - aprendizaje
  - aprendizaje por refuerzo
image: https://files.seeedstudio.com/wiki/robotics/homepage/robotics-social-preview.webp
slug: /robotics_page
last_update:
  date: 07/04/2026
  author: ZhuYaohui
createdAt: '2023-01-12'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/es/robotics_page/
---

import '/src/css/robotics-page-style.css';
import RoboticsPageSearch from '@site/src/components/robotics/RoboticsPageSearch';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import RotatingProductShowcase from '@site/src/components/robotics/RotatingProductShowcase';
import RoboticsQuote from '@site/src/components/robotics/RoboticsQuote';

<h1 className="robotics-page-title">Wiki de robótica con IA</h1>

<div className="robotics-page">
  <RoboticsQuote />

  <section className="hero-panel">
    <div>
      <span className="eyebrow">Wiki de robótica de Seeed Studio</span>
      <h2>¿No sabes por dónde empezar? Elige el kit de robot que tienes</h2>
    </div>
  </section>

  <RoboticsPageSearch />

  <div className="robotics-quicklinks">
    <a href="https://279070161-sketch.github.io/reBot/" target="_blank" rel="noopener noreferrer">🚀 Página de inicio</a>
    <GitHubStarButton owner="Seeed-Projects" repo="reBot-DevArm" />
    <a href="https://www.seeedstudio.com/Robotics-c-2427.html" target="_blank" rel="noopener noreferrer">🛒 Tienda</a>
  </div>

  <section id="robot-kits" className="section-block">
    <RotatingProductShowcase>

<details id="rebot-rs" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>Brazo robótico reBot-RS</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Inicio rápido y SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/es/rebot_b601_rs_getting_started/"><span className="step-index">1</span><div><b>Inicio rápido de reBot-RS</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_lerobot/"><span className="step-index">2</span><div><b>reBot-RS con LeRobot</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-RS con Pinocchio</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_mit_control/"><span className="step-index">4</span><div><b>SDK de motores de reBot-RS</b></div></a>
        <a className="step-card" href="/es/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>VLA sin código: plataforma SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Aplicaciones</h4>
      <div className="learning-steps rebot-rs-applications">
        <a className="step-card" href="/es/rebot_arm_b601_rs_grasping_demo/"><span className="step-index">1</span><div><b>reBot-RS con agarre visual</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_python_visual_grasping/"><span className="step-index">2</span><div><b>Agarre visual con múltiples motores de reBot-RS</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_camera_follow/"><span className="step-index">3</span><div><b>Seguimiento de muñeca con reBot-RS</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_bimanual/"><span className="step-index">4</span><div><b>Colaboración bimanual con reBot-RS</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_ros2_integration/"><span className="step-index">5</span><div><b>reBot-RS con ROS2</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_isaacsim/"><span className="step-index">6</span><div><b>reBot-RS con Isaac Sim</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_web_simulator_developer_guide/"><span className="step-index">7</span><div><b>Sistema de control web de reBot-RS: robot real y MuJoCo</b></div></a>
        <a className="step-card" href="/es/wrc_demo_tutorial/"><span className="step-index">8</span><div><b>reBot-RS con Agent Claw</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_ping_pong/"><span className="step-index">9</span><div><b>Ping-pong con reBot-RS</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_parameter_identification/"><span className="step-index">10</span><div><b>Identificación de parámetros y control dinámico de reBot-RS</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_rs_policyik/"><span className="step-index">11</span><div><b>Cinemática inversa de reBot-RS con PolicyIK</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Recursos comunes</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/RS" target="_blank" rel="noopener noreferrer">Modelos de descripción y simulación de reBot-RS (URDF / MJCF / malla)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">Colección de soportes para cámaras</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_RS/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">Kit de pinza blanda (compartido por RS / DM)</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">SDK de motores y guía de depuración de MotorBridge</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/README.md" target="_blank" rel="noopener noreferrer">Documentación de hardware y lista de materiales (BOM) de reBot-RS</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_RS/reBot_B601_RS_v1.0_20260625.step" target="_blank" rel="noopener noreferrer">Modelo STEP completo de reBot-RS (v1.0)</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS" target="_blank" rel="noopener noreferrer">Gemelo digital / sistema de control web de reBot-RS</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Código de cinemática y control de Pinocchio</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">Controlador ROS2</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">Adaptador de seguidor de LeRobot (B601)</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">Adaptador de teleoperación del líder de LeRobot (102)</a>
      </div>
    </div>
  </div>
</details>


<details id="rebot-dm" className="product-card rebot product-card--cover">
  <summary className="product-head">
    <h3>Brazo robótico reBot-DM</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Inicio rápido y SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/es/rebot_b601_dm_getting_started/"><span className="step-index">1</span><div><b>Inicio rápido de reBot-DM</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_lerobot/"><span className="step-index">2</span><div><b>reBot-DM con LeRobot</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_pinocchio_meshcat/"><span className="step-index">3</span><div><b>reBot-DM con Pinocchio</b></div></a>
        <a className="step-card" href="/es/sensecraft_robotics/"><span className="step-index">🖥️</span><div><b>VLA sin código: plataforma SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Aplicaciones</h4>
      <div className="learning-steps">
        <a className="step-card" href="/es/rebot_arm_b601_dm_grasping_demo/"><span className="step-index">1</span><div><b>Agarre visual con reBot-DM</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_ros2_integration/"><span className="step-index">2</span><div><b>reBot-DM con ROS2</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_bimanual/"><span className="step-index">3</span><div><b>Colaboración bimanual con reBot-DM</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_isaacsim/"><span className="step-index">4</span><div><b>reBot-DM con Isaac Sim</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_web_simulator_developer_guide/"><span className="step-index">5</span><div><b>Sistema de control web de reBot-DM: robot real y MuJoCo</b></div></a>
        <a className="step-card" href="/es/rebot_b601_dm_holoscan_gravity_compensation/"><span className="step-index">6</span><div><b>Compensación de gravedad de reBot-DM con Holoscan5</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_parameter_identification/"><span className="step-index">7</span><div><b>Identificación de parámetros y control dinámico de reBot-DM</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_policyik/"><span className="step-index">8</span><div><b>Cinemática inversa de reBot-DM con PolicyIK</b></div></a>
        <a className="step-card" href="/es/rebot_arm_b601_dm_ping_pong/"><span className="step-index">9</span><div><b>Ping-pong con reBot-DM</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Recursos comunes</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/Rebot_Arm_description/DM" target="_blank" rel="noopener noreferrer">Modelos de descripción y simulación de reBot-DM (URDF / MJCF / malla)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/camera-mounts" target="_blank" rel="noopener noreferrer">Colección de soportes para cámaras</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/3D_Printed_Parts/Soft_Gripper" target="_blank" rel="noopener noreferrer">Kit de pinza blanda (compartido por RS / DM)</a>
        <a href="https://motorbridge.seeedstudio.com/" target="_blank" rel="noopener noreferrer">SDK de motores y guía de depuración de MotorBridge</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/readme.md" target="_blank" rel="noopener noreferrer">Documentación de hardware y lista de materiales (BOM) de reBot-DM</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/reBot_B601_DM/reBot_B601_DM_v1.1_20260625.step" target="_blank" rel="noopener noreferrer">Modelo STEP completo de reBot-DM (v1.1)</a>
        <a href="https://github.com/Seeed-Projects/reBot-DevArm/tree/main/hardware/reBot_B601_DM/performance_testing" target="_blank" rel="noopener noreferrer">Pruebas de rendimiento de reBot-DM en una máquina real</a>
        <a href="https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_DM" target="_blank" rel="noopener noreferrer">Gemelo digital / sistema de control web de reBot-DM</a>
        <a href="https://github.com/Seeed-Projects/reBotArm_control_py" target="_blank" rel="noopener noreferrer">Código de cinemática y control de Pinocchio</a>
        <a href="https://github.com/Seeed-Projects/reBotArmController_ROS2" target="_blank" rel="noopener noreferrer">Controlador ROS2</a>
        <a href="https://github.com/Seeed-Projects/lerobot-robot-seeed-b601" target="_blank" rel="noopener noreferrer">Adaptador de seguidor de LeRobot (B601)</a>
        <a href="https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102" target="_blank" rel="noopener noreferrer">Adaptador de teleoperación del líder de LeRobot (102)</a>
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
      <h4>Inicio rápido y SDK</h4>
      <div className="learning-steps">
        <a className="step-card" href="/es/rebot_t701_ht_getting_started/"><span className="step-index">1</span><b>Inicio rápido</b></a>
        <a className="step-card" href="/es/rebot_t701_ht_control_mit/"><span className="step-index">2</span><b>SDK de control MIT</b></a>
        <a className="step-card" href="/es/rebot_t701_ht_pinocchio/"><span className="step-index">3</span><b>Pinocchio</b></a>
        <a className="step-card" href="/es/rebot_t701_ht_ros2/"><span className="step-index">4</span><b>SDK de ROS 2</b></a>
        <a className="step-card" href="/es/rebot_t701_ht_vr/"><span className="step-index">5</span><b>Teleoperación con realidad virtual</b></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Recursos comunes</h4>
      <div className="rebot-resource-list">
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701-SDK/tree/main/T701-HT_URDF" target="_blank" rel="noopener noreferrer">Modelos de descripción y simulación (URDF / malla)</a>
        <a href="https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/README_zh.md" target="_blank" rel="noopener noreferrer">Documentación de hardware y lista de materiales (BOM)</a>
      </div>
    </div>
  </div>
</details>


<details id="soarm" className="product-card soarm product-card--cover">
  <summary className="product-head">
    <h3>Brazo robótico SO100 / SO101</h3>
  </summary>
  <div className="product-body">
    <div className="learning-group">
      <h4>Inicio rápido y herramientas</h4>
      <div className="learning-steps">
        <a className="step-card" href="/es/lerobot_so100m_new/"><span className="step-index">1</span><div><b>Inicio rápido de SO100 / SO101</b></div></a>
        <a className="step-card" href="/es/lerobot_steering_gear_debugging_tool/"><span className="step-index">2</span><div><b>Herramienta de depuración de servomotores</b></div></a>
        <a className="step-card" href="/es/lerobot_dataset_tool/"><span className="step-index">3</span><div><b>Herramienta de conjuntos de datos de SO-Arm</b></div></a>
        <a className="step-card" href="/es/sensecraft_robotics_so_arm101/"><span className="step-index">4</span><div><b>VLA sin código con SenseCraft Robotics</b></div></a>
      </div>
    </div>
    <div className="learning-group">
      <h4>Aplicaciones</h4>
      <div className="learning-steps">
        <a className="step-card" href="/es/lerobot_double_arm_so_arm_training/"><span className="step-index">5</span><div><b>Entrenamiento de SO-ARM de doble brazo</b></div></a>
        <a className="step-card" href="/es/soarm101_xiao_microros_wireless_teleoperation/"><span className="step-index">6</span><div><b>Teleoperación inalámbrica de SO-ARM</b></div></a>
        <a className="step-card" href="/es/soarm_amazinghand_teleop/"><span className="step-index">7</span><div><b>SO-ARM con la mano diestra Amazing Hand</b></div></a>
        <a className="step-card" href="/es/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor/"><span className="step-index">8</span><div><b>SO101 y NVIDIA GR00T</b></div></a>
        <a className="step-card" href="/es/soarm101_isaac_sim_dli/"><span className="step-index">9</span><div><b>SO-ARM101 con Isaac Sim</b></div></a>
        <a className="step-card" href="/es/so_arm101_google_deepmind_plugin_control/"><span className="step-index">10</span><div><b>SO-101 con agente de IA de DeepMind</b></div></a>
        <a className="step-card optional" href="/es/control_robotic_arm_via_phospho/"><span className="step-index">+</span><div><b>Phospho LeRobot</b></div></a>
      </div>
    </div>
  </div>
</details>


<details id="amazinghand" className="product-card amazinghand product-card--cover">
  <summary className="product-head">
    <h3>Mano diestra AmazingHand</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
      <a className="step-card" href="/es/hand_amazinghand/"><span className="step-index">1</span><div><b>Inicio rápido de AmazingHand</b></div></a>
      <a className="step-card" href="/es/soarm_amazinghand_teleop/"><span className="step-index">2</span><div><b>SO-ARM con AmazingHand</b></div></a>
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
        <h4>Inicio rápido</h4>
        <a href="/es/reachymini_platforms_reachy_mini_get_started/">Inicio rápido de Reachy Mini (inalámbrico)</a>
        <a href="/es/reachymini_platforms_reachy_mini_lite_get_started/">Inicio rápido de Reachy Mini Lite</a>
        <a href="/es/reachymini_self_check/">Preguntas frecuentes y guía de autocomprobación de Reachy Mini</a>
      </div>
      <div className="mini-track">
        <h4>Casos de desarrollo</h4>
        <a href="/es/reachymini_development_cases_home_assistant/">Integración con Home Assistant</a>
        <a href="/es/reachymini_development_cases_gripper_voice_control/">Control por voz de SO-ARM con Reachy Mini</a>
        <a href="/es/reachymini_development_cases_sway_screen/">Control de movimiento de pantalla de Reachy Mini</a>
      </div>
    </div>
  </div>
</details>


<details id="lekiwi" className="product-card lekiwi product-card--cover">
  <summary className="product-head">
    <h3>Chasis móvil Lekiwi</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/es/lerobot_lekiwi/"><span className="step-index">1</span><div><b>Inicio rápido del chasis móvil Lekiwi</b></div></a>
    <a className="step-card" href="/es/sound_follow_robot/"><span className="step-index">2</span><div><b>Demostración de seguimiento de sonido</b></div></a>
  </div>
  </div>
</details>


<details id="stackforce" className="product-card stackforce product-card--cover">
  <summary className="product-head">
    <h3>Robot con ruedas y patas StackForce Mini</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/es/StackForce_Mini_Wheeled_Legged_Robot/"><span className="step-index">1</span><div><b>Inicio rápido de StackForce Mini</b></div></a>
  </div>
  </div>
</details>


<details id="starai" className="product-card starai product-card--cover">
  <summary className="product-head">
    <h3>Brazo robótico StarAI</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/es/lerobot_starai_arm/"><span className="step-index">1</span><div><b>Inicio rápido del brazo robótico StarAI</b></div></a>
    <a className="step-card" href="/es/starai_arm_ros_moveit/"><span className="step-index">2</span><div><b>Planificación de movimiento con MoveIt 2</b></div></a>
    <a className="step-card" href="/es/control_robotic_arm_via_gr00t/"><span className="step-index">3</span><div><b>StarAI y NVIDIA GR00T</b></div></a>
  </div>
  </div>
</details>


<details id="atom" className="product-card atom product-card--cover">
  <summary className="product-head">
    <h3>Robot humanoide compacto Atom</h3>
  </summary>
  <div className="product-body">
    <div className="learning-steps">
    <a className="step-card" href="/es/atom_s/"><span className="step-index">1</span><div><b>Guía de introducción a Atom-S</b></div></a>
    <a className="step-card" href="/es/atom_x/"><span className="step-index">2</span><div><b>Guía de introducción a Atom-X</b></div></a>
  </div>
  </div>
</details>


  <section id="courses" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Aprendizaje</span>
        <h2>Cursos</h2>
      </div>
      <p>Una serie de cursos gratuitos escritos y compartidos por el equipo de Seeed Robotics.</p>
    </div>
    <div className="learning-steps">
      <a className="step-card" href="/es/robotics/rebot_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>Curso para principiantes</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
        </span>
      </a>
      <a className="step-card" href="/es/robotics/soarm_physical_ai_course_introduction/">
        <span className="step-index">🎓</span>
        <div><b>Curso para principiantes</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/es/robotics/paper_reading_getting_started/">
        <span className="step-index">📄</span>
        <div><b>Análisis en profundidad de artículos científicos</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">reBot-rs</span>
          <span className="course-compatibility-badge">reBot-dm</span>
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="/es/robotics/soarm_sim2real_vla_course/">
        <span className="step-index">🚀</span>
        <div><b>Curso de VLA de simulación a realidad</b></div>
        <span className="course-compatibility" aria-label="Supported robotic arms">
          <span className="course-compatibility-badge">SO101</span>
        </span>
      </a>
      <a className="step-card" href="https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac" target="_blank" rel="noopener noreferrer">
        <span className="step-index">📘</span>
        <div><b>De simulación a realidad con NVIDIA Isaac</b></div>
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
      <h2>Mapa de documentación de reBot</h2>
      <a href="https://welt-liu.github.io/rebot-rs-navigation/?lang=en" target="_blank" rel="noopener noreferrer">
        Abrir el mapa en una pestaña nueva ↗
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
        <span className="section-kicker">Actuadores</span>
        <h2>Actuadores y motores para articulaciones</h2>
      </div>
      <p>Para la depuración de motores, los protocolos de comunicación y la resolución de problemas de las articulaciones.</p>
    </div>
    <div className="resource-columns">
      <div>
        <h4>Motores para articulaciones reBot</h4>
        <a href="/es/damiao_series/">Damiao DM43 Serie</a>
        <a href="/es/robstride_control/">Control de RobStride</a>
      </div>
      <div>
        <h4>Otros motores para articulaciones</h4>
        <a href="/es/myactuator_series/">MyActuator X Serie</a>
        <a href="/es/hightorque_series/">HighTorque Serie / SDK</a>
        <a href="/es/hightorque_getting_started/">Primeros pasos con HighTorque</a>
        <a href="/es/hightorque_control/">Control de motores HighTorque</a>
        <a href="/es/stackforce_series/">Stackforce Serie</a>
      </div>
      <div>
        <h4>Servomotores</h4>
        <a href="/es/feetech_servo/">Servomotor Feetech STS3215</a>
        <a href="/es/fashionstar_servo/">Fashionstar Serie</a>
      </div>
    </div>
  </section>

  <section id="sensors" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Sensores</span>
        <h2>Sensores y percepción</h2>
      </div>
      <p>Para el agarre visual, SLAM, la interacción por voz y la percepción del estado del robot.</p>
    </div>
    <div className="resource-columns">
      <div><h4>LiDAR</h4><a href="/es/robosense_lidar/">RoboSense</a><a href="/es/mid360/">Livox MID360</a><a href="/es/a_loam/">Algoritmo A-LOAM</a><a href="/es/slamtec/">Slamtec Serie</a><h4>Voz</h4><a href="/es/respeaker_xvf3800_introduction/">Matriz de 4 micrófonos reSpeaker XMOS XVF3800</a><a href="/es/respeaker_flex_introduction/">Matriz separada de 4 micrófonos reSpeaker Flex</a><h4>IMU</h4><a href="/es/hexfellow_y200/">HEXFELLOW Y200</a><a href="/es/wheeltec_imu/">WHEELTEC IMU</a></div>
      <div><h4>Cámaras</h4><a href="/es/orbbec_gemini2/">Orbbec Gemini 2</a><a href="/es/orbbec_gemini305/">Orbbec Gemini 305</a><a href="/es/orbbec_gemini_335lg/">Cámara de profundidad Gemini 335Lg</a><a href="/es/orbbec_gemini336">Cámara de profundidad Gemini 336</a><a href="/es/sensing_gmsl_cameras">Cámara SENSING GMSL2</a><a href="/es/ac1">RoboSense AC1</a><a href="/es/orbbec_depth_camera_on_ros/">Orbbec y ROS</a><a href="/es/orb_slam3_orbbec_gemini2/">ORB-SLAM3 y Gemini2</a><a href="/es/csi_camera_on_ros/">Cámara CSI en Jetson</a><a href="/es/pycuvslam_recomputer_robotics/">PyCuVSLAM</a></div>
    </div>
  </section>

  <section id="software" className="section-block compact-section">
    <div className="section-title-row">
      <div>
        <span className="section-kicker">Software</span>
        <h2>Software y herramientas</h2>
      </div>
      <p>Después de la configuración, continúa con ROS, Isaac, PX4 o VLA.</p>
    </div>
    <div className="resource-columns">
      <div><h4>Ecosistema ROS</h4><a href="/es/installing_ros1/">Instalación de ROS 1</a><a href="/es/install_ros2_humble/">Instalación de ROS 2</a><a href="/es/install_isaacros/">Instalación de Isaac ROS</a><a href="/es/isaac_ros_apriltag/">Isaac ROS AprilTag</a><a href="/es/isaac_ros_visual_slam/">Isaac ROS V-SLAM</a></div>
      <div><h4>NVIDIA Isaac</h4><a href="/es/install_isaaclab/">Instalación de Isaac Lab</a><a href="/es/training_soarm101_policy_with_isaacLab/">Aprendizaje por refuerzo de SO Arm 101</a><a href="/es/simulate_soarm101_by_leisaac/">Brazo robótico SO Arm 101 con Isaac Sim</a><a href="/es/soarm101_isaac_sim_dli/">SO-ARM101 Isaac Sim DLI</a></div>
      <div><h4>PX4 / VLA</h4><a href="/es/control_px4_with_recomputer_jetson/">PX4 y Jetson</a><a href="/es/object_tracking_with_reComputer_jetson_and_pX4/">Seguimiento de objetos con PX4</a><a href="/es/control_robotic_arm_via_gr00t/">StarAI y NVIDIA GR00T</a></div>
    </div>
  </section>

</div>
