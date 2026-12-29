---
description: Capítulo 6 del Curso de Introducción a la IA Física de Seeed - ensambla el reBot Arm, monta la fuente de alimentación, cablea el brazo robótico y enciéndelo por primera vez.
title: Capítulo 6 - Ensamblaje, fuente de alimentación y primer encendido
hide_title: true
keywords:
  - reBot
  - Brazo robótico
  - Ensamblaje
  - Fuente de alimentación
  - Cableado
  - Curso
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_6
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-09-28'
url: https://wiki.seeedstudio.com/es/robotics/rebot_physical_ai_course_chapter_6/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Etapa 2 · Capítulo 6</span>
    <h1>Montaje, fuente de alimentación y primer encendido</h1>
    <p>Siga las instrucciones de montaje y cableado de su versión B601 y revise los requisitos de alimentación antes del primer encendido.</p>
    <div className="hero-actions">
      <a href="#overview">Descripción del capítulo</a>
      <a href="#wiring">Cableado</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="assembly"></a>

## 6.1 Ensamblaje del brazo robótico

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/rfTQoFCfnMc" title="reBot DM Robotic Arm Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/Bv60NPO0TRo" title="reBot RS Robotic Arm Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

<a id="power-supply-assembly"></a>

## 6.2 Ensamblaje de la fuente de alimentación

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/DHFA2UfQzUo" title="reBot DM Power Supply Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/5GitUWT9gx0" title="reBot RS Power Supply Assembly" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</TabItem>
</Tabs>

<a id="wiring"></a>
<a id="rebot-dm-wiring"></a>
<a id="rebot-rs-wiring"></a>

## 6.3 Cableado del brazo robótico

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot DM Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. Conecta el brazo robótico a la placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-01.jpg" alt="Conectar el brazo robótico a la placa adaptadora" />
</div>

**2. Conexión de la fuente de alimentación: cable XT60 a XT30.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-02.jpg" alt="Conexión de alimentación: cable XT60 a XT30" />
</div>

**3. Conecta el cable XT60 a XT30 a la placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-03.jpg" alt="Conectar el cable XT60 a XT30 a la placa adaptadora" />
</div>

**4. Conecta USB2CAN al conector GH1.25 de 2 pines.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-04.jpg" alt="Conectar USB2CAN al cable GH1.25 de 2 pines" />
</div>

**5. Conecta el otro extremo del cable GH1.25 de 2 pines a la placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-05.jpg" alt="Conectar el otro extremo del cable GH1.25 de 2 pines a la placa adaptadora" />
</div>

**6. Conecta USB2CAN al ordenador mediante un cable de datos Type-C.**

:::warning
El motor 1 y el motor 2 deben estar conectados entre sí.
:::

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/llSa6qn3yrY" title="reBot RS Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. Conecta el brazo robótico a la placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-06.jpg" alt="Conectar el brazo robótico a la placa adaptadora" />
</div>

**2. Conexión de la fuente de alimentación: cable XT60 a XT30.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-07.jpg" alt="Conexión de alimentación: cable XT60 a XT30" />
</div>

**3. Conecta el cable XT60 a XT30 a la placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-08.jpg" alt="Conectar el cable XT60 a XT30 a la placa adaptadora" />
</div>

**4. Conecta CANable al cable GH1.25 de 2 pines.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-09.jpg" alt="Conectar CANable al cable GH1.25 de 2 pines" />
</div>

**5. Conecta el otro extremo del cable GH1.25 de 2 pines a la placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-10.jpg" alt="Conectar el otro extremo del cable GH1.25 de 2 pines a la placa adaptadora" />
</div>

**6. Conecta CANable al ordenador.**

:::warning
El motor 1 y el motor 2 deben estar conectados entre sí.
:::

</TabItem>
</Tabs>
<a id="power-requirements"></a>

## 6.4 Requisitos de la fuente de alimentación del brazo robótico

El requisito de alimentación para reBot DM es de 24 V, y el requisito de alimentación para reBot RS es de 48 V.

A continuación se muestran nuestras instrucciones recomendadas para el uso de la fuente de alimentación:

:::danger ¡Configura correctamente el selector de voltaje!
Si el voltaje de tu hogar es de 220 V, ajusta el interruptor DIP en el lateral de la fuente de alimentación a 230 V. Si el voltaje de tu hogar es de 110 V, ajusta el interruptor DIP de tu fuente de alimentación a 115 V.
:::

<div className="course-comparison">

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-11.png" alt="Interruptor DIP de la fuente de alimentación: 220 V" />
  <p>Entrada de 220 V · ajuste a 230 V</p>
</div>

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-12.png" alt="Interruptor DIP de la fuente de alimentación: 110 V" />
  <p>Entrada de 110 V · ajuste a 115 V</p>
</div>

</div>

<a id="power"></a>

## 6.5 Encendido del brazo robótico

Para el brazo robótico reBot DM, las luces de todas las articulaciones se encenderán y se pondrán en rojo; en ese momento, el brazo robótico se encuentra en estado deshabilitado.

El brazo robótico reBot RS no presenta diferencias con respecto a cuando está apagado, y solo se puede determinar su estado mediante la comunicación con el motor.

</div>
