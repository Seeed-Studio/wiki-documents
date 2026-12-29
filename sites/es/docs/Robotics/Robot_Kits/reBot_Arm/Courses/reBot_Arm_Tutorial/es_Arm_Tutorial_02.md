---
description: Capítulo 2 del Curso de Introducción a la IA Física de Seeed - conoce el proyecto de código abierto reBot Arm, la diferencia entre las versiones DM y RS, y su hardware y software de código abierto.
title: Capítulo 2 - Hardware y el Proyecto de Código Abierto
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Robotic Arm
  - Open Source
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_2
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-09-28'
url: https://wiki.seeedstudio.com/es/robotics/rebot_physical_ai_course_chapter_2/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Etapa 1 · Capítulo 2</span>
    <h1>Conociendo el hardware de reBot Arm y el proyecto de código abierto</h1>
    <p>Explore el reBot Arm B601, compare las versiones DM y RS, y encuentre los recursos de código abierto para montar y desarrollar con el brazo.</p>
    <div className="hero-actions">
      <a href="#overview">Descripción del capítulo</a>
      <a href="#open-source">Código abierto</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="what-is-rebot-arm"></a>

## 2.1 Qué es reBot Arm

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-01.png" alt="reBot Arm" />
</div>

El reBot Arm B601 es un brazo robótico totalmente de código abierto lanzado por Seeed Studio, desde el hardware estructural hasta el software. Es un brazo robótico de escritorio de código abierto para educación en robótica, desarrollo de algoritmos e investigación en inteligencia encarnada. Adopta una estructura mecánica modular, proporciona aproximadamente 750 mm de alcance y 6+1 grados de libertad, se conecta a un ordenador mediante USB-CAN y puede utilizarse para experimentos como control de brazos robóticos, visión robótica, aprendizaje por imitación y VLA.

reBot Arm no es solo hardware de brazo robótico; también proporciona materiales de desarrollo completos desde el control de bajo nivel hasta las aplicaciones de IA de alto nivel. A partir de este proyecto de código abierto, puedes aprender desde cero:

- Diseño y montaje de brazos robóticos (vídeo de detalles del producto DM);
- Calibración del brazo robótico y control de las articulaciones;
- Cinemática directa, cinemática inversa y planificación de trayectorias;
- Análisis de dinámica con Pinocchio y visualización con MeshCat;
- Teleoperación maestro–esclavo Leader–Follower;
- Recopilación de datos, entrenamiento y evaluación con LeRobot; grabación de páginas web en Hugging Face;
- Reconocimiento visual RGB-D y agarre autónomo;
- Isaac Sim;
- Integración con ROS2 y desarrollo secundario;
- Adaptación de modelos de políticas robóticas como ACT y GR00T.

Su objetivo principal es permitir a los usuarios aprender y validar algoritmos de brazos robóticos e inteligencia encarnada utilizando hardware relativamente económico, abierto y modificable.

<a id="two-versions"></a>

## 2.2 Por qué diseñar dos versiones: DM y RS

El reBot Arm B601 ofrece dos versiones:

- **B601-DM**
- **B601-RS**

Ambas versiones utilizan una estructura mecánica similar y un sistema de software de capa superior similar, pero emplean diferentes tipos de motores de articulación.

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-02.png" alt="DM and RS comparison" />
</div>

<a id="parameter-comparison"></a>

## 2.3 Comparación de parámetros entre reBot Arm DM y reBot Arm RS

| Producto               | reBot Arm DM                                                                     | reBot Arm RS                                                                     |
| ---------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **SKU**                | 100065783                                                                        | 100019336                                                                        |
| **Degrees of Freedom** | 6+1                                                                              | 6+1                                                                              |
| **Rated Payload**      | **1.5 kg**                                                                       | **2.5 kg**                                                                       |
| **Maximum Payload**    | **2.5 kg**                                                                       | **5 kg**                                                                         |
| **Repeatability**      | **0.2 mm**                                                                       | **0.1 mm**                                                                       |
| **Reach**              | 767 mm                                                                           | 754.7 mm                                                                         |
| **Comunicación**      | Bus CAN mediante adaptador USB-CAN                                              | Bus CAN mediante adaptador USB-CAN                                              |
| **Alimentación**       | 24V CC, 15A                                                                      | 48V CC, 12.5A                                                                    |
| **Tipo de actuador**      | Actuadores articulares de engranajes planetarios Damiao DM    | Actuadores articulares de accionamiento cuasi directo RoboStride  |

[Comprar un kit B601](/es/robotics/rebot_physical_ai_course_chapter_3/#stage-2) · [Ver modelos de actuadores articulares y enlaces de compra](/es/robotics/rebot_physical_ai_course_chapter_3/#joint-actuators)

<a id="open-source"></a>

## 2.4 Hardware de código abierto y software de código abierto

Tanto el hardware como el software de reBot Arm están abiertos al público.

Repositorio de GitHub: [reBot-DevArm en GitHub](https://github.com/Seeed-Projects/reBot-DevArm/)

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-03.png" alt="Open-source hardware and software" />
</div>

</div>
