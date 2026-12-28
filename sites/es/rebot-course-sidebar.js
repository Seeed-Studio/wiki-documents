// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */

const C = 'Robotics/Robot_Kits/reBot_Arm/Courses/reBot_Arm_Tutorial';
const RS = 'Robotics/Robot_Kits/reBot_Arm/B601_RS';
const DM = 'Robotics/Robot_Kits/reBot_Arm/B601_DM';
const P = 'Robotics/Robot_Kits/reBot_Arm/Courses/Paper_Reading';

const backToRobotics = () => ({
  type: 'ref',
  id: 'es_Edge_Robotics',
  label: '<-Volver a Robótica',
  className: 'sideboard_calss',
});

// The course's own standalone sidebar (opened when browsing course pages).
const courseSidebar = () => [
  backToRobotics(),

  {
    type: 'doc',
    id: `${C}/es_Arm_Tutorial_Introduction`,
    label: 'Introducción del curso',
    className: 'sideboard_calss',
  },
  {
    type: 'category',
    label: 'Etapa 1: Conceptos básicos y preparación del equipo',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_01`,
      `${C}/es_Arm_Tutorial_02`,
      `${C}/es_Arm_Tutorial_03`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 2: Ensamblaje del brazo robótico y control básico',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_04`,
      `${C}/es_Arm_Tutorial_05`,
      `${C}/es_Arm_Tutorial_06`,
      `${C}/es_Arm_Tutorial_07`,
      `${C}/es_Arm_Tutorial_08`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 3: Aprendizaje por imitación y LeRobot',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_09`,
      `${C}/es_Arm_Tutorial_10`,
      `${C}/es_Arm_Tutorial_11`,
      `${C}/es_Arm_Tutorial_12`,
      `${C}/es_Arm_Tutorial_13`,
      `${C}/es_Arm_Tutorial_14`,
      `${C}/es_Arm_Tutorial_15`,
      `${C}/es_Arm_Tutorial_16`,
      `${C}/es_Arm_Tutorial_17`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 4: VLA e Isaac GR00T',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_18`,
      `${C}/es_Arm_Tutorial_19`,
      `${C}/es_Arm_Tutorial_20`,
      `${C}/es_Arm_Tutorial_21`,
      `${C}/es_Arm_Tutorial_22`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 5: Matemáticas del brazo robótico y control de movimiento',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_23`,
      `${C}/es_Arm_Tutorial_24`,
      `${C}/es_Arm_Tutorial_25`,
      `${C}/es_Arm_Tutorial_26`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 6: Visión Robótica y Agarre Autónomo',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_27`,
      `${C}/es_Arm_Tutorial_28`,
      `${C}/es_Arm_Tutorial_29`,
      `${C}/es_Arm_Tutorial_30`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 7: ROS2 e integración de sistemas robóticos',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_31`,
      `${C}/es_Arm_Tutorial_32`,
      `${C}/es_Arm_Tutorial_33`,
      `${C}/es_Arm_Tutorial_34`,
    ],
  },
  {
    type: 'category',
    label: 'Etapa 8: Simulación de brazos robóticos con MuJoCo e Isaac Sim',
    className: 'robotics-section-title',
    collapsed: false,
    collapsible: false,
    items: [
      `${C}/es_Arm_Tutorial_35`,
      `${C}/es_Arm_Tutorial_36`,
      `${C}/es_Arm_Tutorial_37`,
      `${C}/es_Arm_Tutorial_38`,
      `${C}/es_Arm_Tutorial_39`,
    ],
  },
];

const sidebars = {

  // Standalone course sidebar.
  RebotCourseSidebar: courseSidebar(),

  PaperReadingSidebar: [
    backToRobotics(),
    { type: 'doc', id: `${P}/es_Paper_Reading_Getting_Started`, label: 'Primeros pasos' },
    {
      type: 'category',
      label: 'Despliegue práctico',
      className: 'robotics-section-title robotics-course-sidebar hands-on-reproduction-sidebar',
      collapsed: false,
      collapsible: false,
      items: [
        { type: 'doc', id: `${P}/es_Paper_Reading_02_Hardware_and_Teleoperation`, label: 'Configuración de Hardware y Software' },
        { type: 'doc', id: `${P}/es_Paper_Reading_03_Task_Design`, label: 'Diseño de tareas y planificación de demostraciones' },
        { type: 'doc', id: `${P}/es_Paper_Reading_04_Camera_and_Recording`, label: 'Recopilación de datos multivista' },
        { type: 'doc', id: `${P}/es_Paper_Reading_05_Dataset_Quality`, label: 'Calidad de Datos: Estructura, Sincronización y Validación' },
        { type: 'doc', id: `${P}/es_Paper_Reading_06_ACT_Training`, label: 'Entrenamiento del modelo ACT' },
        { type: 'doc', id: `${P}/es_Paper_Reading_07_ACT_Deployment`, label: 'Despliegue en Robot y Evaluación del Rendimiento' },
        { type: 'doc', id: `${P}/es_Paper_Reading_08_Algorithm_Switching`, label: 'Cambio de Políticas y Ejecución de Tareas' },
      ],
    },
    {
      type: 'category',
      label: 'Análisis profundos de artículos',
      className: 'robotics-section-title robotics-course-sidebar paper-reading-sidebar',
      collapsed: false,
      collapsible: false,
      items: [
        {
          type: 'category',
          label: 'Parte 1 · Fragmentación de acciones y políticas multitarea',
          className: 'robotics-section-title',
          collapsed: false,
          collapsible: false,
          items: [
            { type: 'doc', id: `${P}/es_Paper_Reading_ACT`, label: 'ACT — Manipulación Bimanual de Bajo Costo' },
            { type: 'doc', id: `${P}/es_Paper_Reading_MULTI_TASK_DIT`, label: 'LBM / MultiTask DiT — Preentrenamiento Multitarea' },
          ],
        },
        {
          type: 'category',
          label: 'Parte 2 · Modelos VLA ligeros y despliegue eficiente',
          className: 'robotics-section-title',
          collapsed: false,
          collapsible: false,
          items: [
            { type: 'doc', id: `${P}/es_Paper_Reading_SMOLVLA`, label: 'SmolVLA — Modelos de Visión-Lenguaje-Acción Asequibles' },
            { type: 'doc', id: `${P}/es_Paper_Reading_EVO1`, label: 'Evo-1 — VLA ligero' },
            { type: 'doc', id: `${P}/es_Paper_Reading_NAT_VLA`, label: 'NAT VLA — Streaming de tokens de acción' },
          ],
        },
        {
          type: 'category',
          label: 'Parte 3 · Modelos fundacionales robóticos π',
          className: 'robotics-section-title',
          collapsed: false,
          collapsible: false,
          items: [
            { type: 'doc', id: `${P}/es_Paper_Reading_PI0`, label: 'π₀ — Control Robótico de Propósito General' },
            { type: 'doc', id: `${P}/es_Paper_Reading_PI0_FAST`, label: 'π₀-FAST — Tokenización de acciones eficiente' },
            { type: 'doc', id: `${P}/es_Paper_Reading_PI05`, label: 'π₀.₅ — Generalización en Mundo Abierto' },
          ],
        },
        {
          type: 'category',
          label: 'Parte 4 · VLA generalista y adaptación entre morfologías',
          className: 'robotics-section-title',
          collapsed: false,
          collapsible: false,
          items: [
            { type: 'doc', id: `${P}/es_Paper_Reading_GR00T_N1`, label: 'NVIDIA GR00T — Adaptación y Fine-Tuning' },
            { type: 'doc', id: `${P}/es_Paper_Reading_EO1`, label: 'EO-1 — Preentrenamiento Multimodal Intercalado' },
            { type: 'doc', id: `${P}/es_Paper_Reading_WALL_OSS`, label: 'WALL-OSS — Razonamiento Encarnado y Control de Robots' },
            { type: 'doc', id: `${P}/es_Paper_Reading_LINGBOT_VLA2`, label: 'LingBot-VLA 2.0 — Acciones entre Distintos Cuerpos y Percepción del Futuro' },
            { type: 'doc', id: `${P}/es_Paper_Reading_DM05`, label: 'DM0.5 — Contexto Histórico y Alineación de Trayectorias' },
            { type: 'doc', id: `${P}/es_Paper_Reading_G05`, label: 'G0.5 — Razonamiento y Acción en una Secuencia' },
            { type: 'doc', id: `${P}/es_Paper_Reading_FINEART_VLA`, label: 'FineART-VLA — Acciones bimanuales guiadas por subtareas' },
            { type: 'doc', id: `${P}/es_Paper_Reading_MOLMOACT2`, label: 'MolmoAct2 — Contexto por capas para el control continuo' },
            { type: 'doc', id: `${P}/es_Paper_Reading_X_VLA`, label: 'X-VLA — Prompts suaves para el aprendizaje entre distintos cuerpos robóticos' },
            { type: 'doc', id: `${P}/es_Paper_Reading_WALL_OSS_05`, label: 'WALL-OSS-0.5 — Aprendizaje de acciones mediante conexión de gradientes' },
          ],
        },
        {
          type: 'category',
          label: 'Parte 5 · Modelos de mundo y aprendizaje de video-acción',
          className: 'robotics-section-title',
          collapsed: false,
          collapsible: false,
          items: [
            {
              type: 'doc',
              id: `${P}/es_Paper_Reading_VLA_JEPA`,
              label: 'VLA-JEPA — Supervisión por video y modelos de mundo latentes',
            },
            {
              type: 'doc',
              id: `${P}/es_Paper_Reading_LINGBOT_VA`,
              label: 'LingBot-VA — Un modelo causal del mundo desde imágenes futuras hasta acciones de robot',
            },
            { type: 'doc', id: `${P}/es_Paper_Reading_GR00T_2`, label: 'GR00T 2 — Modelado de Mundo-Acción Conjunto' },
            {
              "type": "doc",
              "id": `${P}/es_Paper_Reading_LAWAM`,
              "label": "LaWAM — Predecir cambios de escena antes de generar acciones de robot"
            },
            { type: 'doc', id: `${P}/es_Paper_Reading_FASTWAM`, label: 'Fast-WAM — Coentrenamiento con vídeo e inferencia directa de acciones' },
            { type: 'doc', id: `${P}/es_Paper_Reading_LONG_WAM`, label: 'Long-WAM — Historial, predicción futura y control' },
            { type: 'doc', id: `${P}/es_Paper_Reading_FLUX3`, label: 'FLUX 3 Action — Predicción conjunta y ejecución eficiente' },
            { type: 'doc', id: `${P}/es_Paper_Reading_COSMOS3`, label: 'Cosmos 3 — Políticas omnimodales de mundo y acción' },
            { type: 'doc', id: `${P}/es_Paper_Reading_PRAXIS_1`, label: 'Praxis-1 — De preentrenamiento de vídeo a control de robot' },
          ],
        },
        {
          type: 'html',
          className: 'robotics-section-title',
          value: '<span class="menu__link" role="heading" aria-level="3" style="cursor: default">Parte 6 · Evaluación unificada y resumen de investigación</span>',
        },
      ],
    },
  ],

  // reBot-RS: Quick Start & SDK / Applications / Course (jumps to course).
  RebotRsSidebar: [
    backToRobotics(),
    {
      type: 'category',
      label: 'Curso',
      className: 'robotics-section-title',
      collapsed: false,
      collapsible: false,
      items: [
    {
      type: 'ref',
      id: `${C}/es_Arm_Tutorial_Introduction`,
      label: 'Curso para principiantes',
    },
    {
      type: 'ref',
      id: `${P}/es_Paper_Reading_Getting_Started`,
      label: 'Análisis profundo de artículos',
    },
    {
      type: 'link',
      label: 'De simulación a realidad con NVIDIA Isaac',
      href: 'https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac',
    },
      ],
    },
    {
      type: 'category',
      label: 'Inicio rápido y SDK',
      className: 'robotics-section-title',
      collapsed: false,
      collapsible: false,
      items: [
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Getting_Started`, label: 'Inicio rápido de reBot-RS' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Lerobot`, label: 'reBot-RS con LeRobot' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_pinocchio`, label: 'reBot-RS con Pinocchio' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_control_mit`, label: 'SDK de motor reBot-RS' },
        { type: 'link', label: 'VLA sin código: plataforma SenseCraft Robotics', href: 'https://wiki.seeedstudio.com/es/sensecraft_robotics_rebot_arm_102_b601_rs/' },
      ],
    },
    {
      type: 'category',
      label: 'Aplicaciones',
      className: 'robotics-section-title',
      collapsed: false,
      collapsible: false,
      items: [
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Grasping_Demo`, label: 'reBot-RS con agarre visual' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Python_Visual_Grasping` },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Camera_Follow`, label: 'reBot-RS con seguimiento de muñeca' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Bimanual`, label: 'reBot-RS con colaboración bimanual' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_ROS2_Integration`, label: 'reBot-RS con ROS2' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_isaacsim`, label: 'reBot-RS con Isaac Sim' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Web_Simulator_Developer_Guide`, label: 'Sistema de control web de reBot-RS: robot real y MuJoCo' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Agent`, label: 'reBot-RS con Agent Claw' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Ping_Pong` },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_Parameter_Identification`, label: 'reBot-RS Identificación de Parámetros y Control de Dinámica' },
        { type: 'doc', id: `${RS}/es_reBot_Arm_B601_RS_PolicyIK`, label: 'reBot-RS Inverse Kinematics con PolicyIK' },
      ],
    },
  ],

  // reBot-DM: Quick Start & SDK / Applications.
  RebotDmSidebar: [
    backToRobotics(),
    {
      type: 'category',
      label: 'Curso',
      className: 'robotics-section-title',
      collapsed: false,
      collapsible: false,
      items: [
    {
      type: 'ref',
      id: `${C}/es_Arm_Tutorial_Introduction`,
      label: 'Curso para principiantes',
    },
    {
      type: 'ref',
      id: `${P}/es_Paper_Reading_Getting_Started`,
      label: 'Análisis profundo de artículos',
    },
      ],
    },
    {
      type: 'category',
      label: 'Inicio rápido y SDK',
      className: 'robotics-section-title',
      collapsed: false,
      collapsible: false,
      items: [
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Getting_Started`, label: 'Inicio rápido de reBot-DM' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Lerobot`, label: 'reBot-DM con LeRobot' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_pinocchio`, label: 'reBot-DM con Pinocchio' },
        { type: 'link', label: 'VLA sin código: plataforma SenseCraft Robotics', href: 'https://wiki.seeedstudio.com/es/sensecraft_robotics_rebot_arm_102_b601_dm/' },
      ],
    },
    {
      type: 'category',
      label: 'Aplicaciones',
      className: 'robotics-section-title',
      collapsed: false,
      collapsible: false,
      items: [
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Grasping_Demo`, label: 'Agarre visual reBot-DM' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_ROS2_Integration`, label: 'reBot-DM con ROS2' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Bimanual`, label: 'reBot-DM con colaboración bimanual' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_isaacsim`, label: 'reBot-DM con Isaac Sim' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Web_Simulator_Developer_Guide`, label: 'Sistema de control web de reBot-DM: robot real y MuJoCo' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Holoscan_Gravity_Compensation` },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Parameter_Identification`, label: 'reBot-DM Identificación de Parámetros y Control de Dinámica' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_PolicyIK`, label: 'reBot-DM Inverse Kinematics con PolicyIK' },
        { type: 'doc', id: `${DM}/es_reBot_Arm_B601_DM_Ping_Pong` },
      ],
    },
  ],

};

module.exports = sidebars;
