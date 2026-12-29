---
description: Capítulo 6 do Curso para Iniciantes em IA Física da Seeed — monte o reBot Arm, monte a fonte de alimentação, faça a fiação do braço e ligue-o pela primeira vez.
title: Capítulo 6 - Montagem, Fonte de Alimentação e Primeira Ligação
hide_title: true
keywords:
  - reBot
  - Robotic Arm
  - Assembly
  - Power Supply
  - Wiring
  - Course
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
url: https://wiki.seeedstudio.com/pt-br/robotics/rebot_physical_ai_course_chapter_6/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Estágio 2 · Capítulo 6</span>
    <h1>Montagem, fonte de alimentação e primeira energização</h1>
    <p>Siga as instruções de montagem e fiação da sua versão B601 e confira os requisitos de alimentação antes da primeira energização.</p>
    <div className="hero-actions">
      <a href="#overview">Visão geral do capítulo</a>
      <a href="#wiring">Fiação</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="assembly"></a>

## 6.1 Montagem do Braço Robótico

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

## 6.2 Montagem da Fonte de Alimentação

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

## 6.3 Fiação do Braço Robótico

<Tabs groupId="rebot-course-arm-version">
<TabItem value="dm" label="B601-DM">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/vVxCOfu5ZCE" title="reBot DM Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. Conecte o braço robótico à placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-01.jpg" alt="Conectar o braço robótico à placa adaptadora" />
</div>

**2. Conexão da fonte de alimentação: cabo XT60 para XT30.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-02.jpg" alt="Conexão da fonte de alimentação: cabo XT60 para XT30" />
</div>

**3. Conecte o cabo XT60 para XT30 à placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-03.jpg" alt="Conectar o cabo XT60 para XT30 à placa adaptadora" />
</div>

**4. Conecte o USB2CAN ao GH1.25 de 2 pinos.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-04.jpg" alt="Conectar o USB2CAN ao cabo GH1.25 de 2 pinos" />
</div>

**5. Conecte a outra extremidade do cabo GH1.25 de 2 pinos à placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-05.jpg" alt="Conectar a outra extremidade do cabo GH1.25 de 2 pinos à placa adaptadora" />
</div>

**6. Conecte o USB2CAN ao computador por meio de um cabo de dados Type-C.**

:::warning
O motor 1 e o motor 2 devem estar conectados um ao outro.
:::

</TabItem>

<TabItem value="rs" label="B601-RS">

<div className="video-container">
  <iframe src="https://www.youtube.com/embed/llSa6qn3yrY" title="reBot RS Robotic Arm Wiring" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

**1. Conecte o braço robótico à placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-06.jpg" alt="Conectar o braço robótico à placa adaptadora" />
</div>

**2. Conexão da fonte de alimentação: cabo XT60 para XT30.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-07.jpg" alt="Conexão da fonte de alimentação: cabo XT60 para XT30" />
</div>

**3. Conecte o cabo XT60 para XT30 à placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-08.jpg" alt="Conectar o cabo XT60 para XT30 à placa adaptadora" />
</div>

**4. Conecte o CANable ao cabo GH1.25 de 2 pinos.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-09.jpg" alt="Conectar o CANable ao cabo GH1.25 de 2 pinos" />
</div>

**5. Conecte a outra extremidade do cabo GH1.25 de 2 pinos à placa adaptadora.**

<div className="image-frame">
  <img width={700} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-10.jpg" alt="Conectar a outra extremidade do cabo GH1.25 de 2 pinos à placa adaptadora" />
</div>

**6. Conecte o CANable ao computador.**

:::warning
O motor 1 e o motor 2 devem estar conectados um ao outro.
:::

</TabItem>
</Tabs>
<a id="power-requirements"></a>

## 6.4 Requisitos de Fonte de Alimentação do Braço Robótico

O requisito de fonte de alimentação para o reBot DM é 24V, e o requisito de fonte de alimentação para o reBot RS é 48V.

Abaixo estão nossas instruções recomendadas de uso da fonte de alimentação:

:::danger Ajuste corretamente o seletor de tensão!
Se a tensão da sua residência for 220V, ajuste a chave DIP na lateral da fonte de alimentação para 230V. Se a tensão da sua residência for 110V, ajuste a chave DIP da sua fonte de alimentação para 115V.
:::

<div className="course-comparison">

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-11.png" alt="Chave DIP da fonte de alimentação: 220 V" />
  <p>Entrada de 220 V · ajuste em 230 V</p>
</div>

<div className="image-frame">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-6/ch6-12.png" alt="Chave DIP da fonte de alimentação: 110 V" />
  <p>Entrada de 110 V · ajuste em 115 V</p>
</div>

</div>

<a id="power"></a>

## 6.5 Ligando o Braço Robótico

Para o braço robótico reBot DM, as luzes de todas as juntas acenderão e ficarão vermelhas, momento em que o braço robótico estará em estado desativado.

O braço robótico reBot RS não apresenta diferença em relação ao estado desligado, e só pode ser identificado por meio da comunicação com o motor.

</div>
