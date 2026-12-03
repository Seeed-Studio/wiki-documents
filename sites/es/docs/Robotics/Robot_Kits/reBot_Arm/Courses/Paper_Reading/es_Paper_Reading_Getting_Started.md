---
description: Explora los métodos fundamentales de ACT, la serie π y los modelos VLA generalistas, con tutoriales de LeRobot sobre demostraciones, entrenamiento y despliegue.
title: Análisis en profundidad de artículos sobre IA física y reproducción práctica
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - SO101
  - Brazo robótico
  - IA física
  - Curso
  - Tutorial
  - SO-ARM101
  - LeRobot
  - Hugging Face
  - Brazo
  - Robótica
  - Análisis en profundidad de artículos
  - Despliegue práctico
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_getting_started
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-10-16'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/es/robotics/paper_reading_getting_started/
---

import '/src/css/paper-reading-style.css';

<div className="paper-reading-page">

  <aside className="paper-reading-support" aria-label="Support the open-source project">
    <div>
      <strong>Cursos gratuitos, juntos en el código abierto</strong>
      <p>Este curso es completamente gratuito. Para apoyar nuestro trabajo, ¡dale una estrella a nuestro brazo robótico de código abierto!</p>
    </div>
    <a href="https://github.com/Seeed-Projects/reBot-DevArm/" target="_blank" rel="noopener noreferrer">⭐ Dale una estrella en GitHub</a>
  </aside>

  <section className="paper-reading-intro" aria-labelledby="paper-reading-title">
    <span className="paper-reading-eyebrow">SEEED STUDIO · ROBÓTICA CON IA</span>
    <h1 id="paper-reading-title">Análisis en profundidad de artículos sobre IA física y reproducción práctica</h1>
    <p className="paper-reading-lead">Explora investigaciones de vanguardia sobre IA física y analiza modelos y algoritmos clave con los brazos robóticos de Seeed</p>
    <p>Un <strong>curso que siempre será gratuito</strong>, desarrollado cuidadosamente por el equipo de robótica con IA de SeeedStudio, junto con el <strong>brazo robótico reBot, 100 % de código abierto y disponible para uso comercial y reproducción</strong>. ¡Complétalo y conviértete en el próximo experto en robótica!</p>
    <ul className="paper-reading-badges" aria-label="Course features">
      <li>Siempre gratuito</li>
      <li>100 % de código abierto · Uso comercial</li>
      <li>Práctico · Reproducible</li>
    </ul>
  </section>

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ Sin código · Sin configurar el entorno</span>
    <p className="sensecraft-banner__title">Omite la configuración: utiliza reBot Arm y LeRobot desde una sola aplicación</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics es la plataforma sin código de Seeed para SO-ARM101, reBot Arm 102 + B601-RS y B601-DM. Conecta los brazos, calibra, recopila demostraciones, entrena y ejecuta inferencias desde una interfaz guiada, sin entorno de Python ni terminal.</p>
    <ul className="sensecraft-banner__points">
      <li>✅ Flujo de trabajo guiado de 6 pasos</li>
      <li>✅ Entrenamiento en la nube, sin GPU local</li>
      <li>✅ Cliente para Windows / macOS</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">Ir a SenseCraft Robotics ↗</a>
    <a className="sensecraft-banner__link" href="/es/sensecraft_robotics/">Guía de software</a>
  </div>
</div>

  <div className="paper-reading-directory">
    <section className="paper-reading-directory-panel" aria-labelledby="paper-reading-hands-on-title">
      <h2 id="paper-reading-hands-on-title">Despliegue práctico</h2>
      <p>Comienza con la preparación de la plataforma y la recopilación de datos, sigue los pasos para entrenar y desplegar ACT, y luego aprende a pasar de ACT a otras políticas y domina gradualmente el flujo de trabajo de reproducción de distintos algoritmos.</p>
      <ol className="paper-reading-directory-list">
        <li><a href="/es/robotics/paper_reading_hardware_and_teleoperation/">Configuración de hardware y software</a></li>
        <li><a href="/es/robotics/hands_on_task_design/">Diseño de tareas y planificación de demostraciones</a></li>
        <li><a href="/es/robotics/hands_on_camera_recording/">Recopilación de datos desde múltiples vistas</a></li>
        <li><a href="/es/robotics/hands_on_dataset_quality/">Calidad de los datos: estructura, sincronización y validación</a></li>
        <li><a href="/es/robotics/hands_on_act_training/">Entrenamiento del modelo ACT</a></li>
        <li><a href="/es/robotics/hands_on_act_deployment/">Despliegue en el robot y evaluación del rendimiento</a></li>
        <li><a href="/es/robotics/hands_on_algorithm_switching/">Cambio de políticas y ejecución de tareas</a></li>
      </ol>
    </section>

    <section className="paper-reading-directory-panel" aria-labelledby="paper-reading-papers-title">
      <h2 id="paper-reading-papers-title">Análisis en profundidad de artículos</h2>
      <p>Lee artículos por tema, desde políticas básicas de aprendizaje por imitación hasta modelos de visión-lenguaje-acción.</p>
      <h3>Parte 1 · Agrupación de acciones y políticas multitarea</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/es/robotics/paper_reading_act/">ACT — Manipulación bimanual de bajo costo</a></li>
        <li><a href="/es/robotics/paper_reading_multi_task_dit/">LBM / MultiTask DiT — Preentrenamiento multitarea</a></li>
      </ul>
      <h3>Parte 2 · Modelos VLA ligeros y despliegue eficiente</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/es/robotics/paper_reading_smolvla/">SmolVLA — Modelos de visión-lenguaje-acción asequibles</a></li>
        <li><a href="/es/robotics/paper_reading_evo1/">Evo-1 — VLA ligero</a></li>
        <li><a href="/es/robotics/paper_reading_nat_vla/">NAT VLA — Tokens de acción en flujo continuo</a></li>
      </ul>
      <h3>Parte 3 · Modelos fundacionales π para robots</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/es/robotics/paper_reading_pi0/">π₀ — Control de robots de propósito general</a></li>
        <li><a href="/es/robotics/paper_reading_pi0_fast/">π₀-FAST — Tokenización eficiente de acciones</a></li>
        <li><a href="/es/robotics/paper_reading_pi05/">π₀.₅ — Generalización en entornos abiertos</a></li>
      </ul>
      <h3>Parte 4 · VLA generalista y adaptación entre distintas morfologías</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/es/robotics/paper_reading_gr00t_n1/">NVIDIA GR00T — Adaptación y ajuste fino</a></li>
        <li><a href="/es/robotics/paper_reading_eo1/">EO-1 — Preentrenamiento multimodal intercalado</a></li>
        <li><a href="/es/robotics/paper_reading_wall_oss/">WALL-OSS — Razonamiento incorporado y control de robots</a></li>
        <li><a href="/es/robotics/paper_reading_lingbot_vla2/">LingBot-VLA 2.0 — Acciones entre distintas morfologías y percepción futura</a></li>
        <li><a href="/es/robotics/paper_reading_dm05/">DM0.5 — Contexto histórico y alineación de trayectorias</a></li>
        <li><a href="/es/robotics/paper_reading_g05/">G0.5 — Razonamiento y acción en una sola secuencia</a></li>
        <li><a href="/es/robotics/paper_reading_fineart_vla/">FineART-VLA — Acciones bimanuales guiadas por subtareas</a></li>
        <li><a href="/es/robotics/paper_reading_molmoact2/">MolmoAct2 — Contexto por capas para el control continuo</a></li>
        <li><a href="/es/robotics/paper_reading_x_vla/">X-VLA — Instrucciones flexibles para el aprendizaje entre distintas morfologías</a></li>
        <li><a href="/es/robotics/paper_reading_wall_oss_05/">WALL-OSS-0.5 — Aprendizaje de acciones mediante gradientes</a></li>
      </ul>
      <h3>Parte 5 · Modelos del mundo y aprendizaje de vídeo-acción</h3>
      <ul className="paper-reading-directory-list">
        <li><a href="/es/robotics/paper_reading_vla_jepa/">VLA-JEPA — Supervisión mediante vídeo y modelos latentes del mundo</a></li>
        <li><a href="/es/robotics/paper_reading_lingbot_va/">LingBot-VA — Modelado causal del mundo y control de robots</a></li>
        <li><a href="/es/robotics/paper_reading_gr00t_2/">GR00T 2 — Modelado conjunto del mundo y las acciones</a></li>
        <li><a href="/es/robotics/paper_reading_lawam/">LaWAM — Predicción de cambios en la escena antes de generar acciones del robot</a></li>
        <li><a href="/es/robotics/paper_reading_fastwam/">Fast-WAM — Entrenamiento conjunto con vídeo e inferencia directa de acciones</a></li>
        <li><a href="/es/robotics/paper_reading_long_wam/">Long-WAM — Historial, predicción futura y control</a></li>
        <li><a href="/es/robotics/paper_reading_flux3/">FLUX 3 Action — Predicción conjunta y ejecución eficiente</a></li>
        <li><a href="/es/robotics/paper_reading_cosmos3/">Cosmos 3 — Políticas omnimodales de mundo-acción</a></li>
        <li><a href="/es/robotics/paper_reading_praxis_1/">Praxis-1 — Del preentrenamiento con vídeo al control de robots</a></li>
      </ul>
      <h3>Parte 6 · Evaluación unificada y resumen de la investigación</h3>
      <span className="paper-reading-update-badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.36 6.36L3 16M8 16H3v5" />
        </svg>
        Actualizaciones continuas
      </span>
    </section>
  </div>

</div>
