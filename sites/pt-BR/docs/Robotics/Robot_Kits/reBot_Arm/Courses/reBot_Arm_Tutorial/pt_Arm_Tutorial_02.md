---
description: Capítulo 2 do Curso para Iniciantes em IA Física da Seeed — conheça o projeto open-source reBot Arm, a diferença entre as versões DM e RS e seu hardware e software open-source.
title: Capítulo 2 - Hardware e o Projeto Open-Source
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
url: https://wiki.seeedstudio.com/pt-br/robotics/rebot_physical_ai_course_chapter_2/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Estágio 1 · Capítulo 2</span>
    <h1>Conhecendo o hardware do reBot Arm e o projeto de código aberto</h1>
    <p>Explore o reBot Arm B601, compare as versões DM e RS e encontre os recursos de código aberto para montar e desenvolver com o braço.</p>
    <div className="hero-actions">
      <a href="#overview">Visão geral do capítulo</a>
      <a href="#open-source">Código aberto</a>
    </div>
  </div>
</section>

<a id="overview"></a>
<a id="what-is-rebot-arm"></a>

## 2.1 O Que é o reBot Arm

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-01.png" alt="reBot Arm" />
</div>

O reBot Arm B601 é um braço robótico totalmente open-source lançado pela Seeed Studio, desde o hardware estrutural até o software. É um braço robótico de mesa open-source para educação em robótica, desenvolvimento de algoritmos e pesquisa em inteligência incorporada. Ele adota uma estrutura mecânica modular, oferece aproximadamente 750 mm de alcance e 6+1 graus de liberdade, conecta-se a um computador via USB-CAN e pode ser usado para experimentos como controle de braço robótico, visão robótica, aprendizado por imitação e VLA.

O reBot Arm não é apenas hardware de braço robótico; ele também fornece materiais completos de desenvolvimento, desde o controle de baixo nível até aplicações de IA de alto nível. A partir deste projeto open-source, você pode aprender do zero:

- Projeto e montagem de braço robótico (vídeo detalhado do produto DM);
- Calibração do braço robótico e controle de juntas;
- Cinemática direta, cinemática inversa e planejamento de trajetória;
- Análise de dinâmica com Pinocchio e visualização com MeshCat;
- Teleoperação mestre–escravo Leader–Follower;
- Coleta de dados, treinamento e avaliação com LeRobot; gravação de página web no Hugging Face;
- Reconhecimento visual RGB-D e preensão autônoma;
- Isaac Sim;
- Integração com ROS2 e desenvolvimento secundário;
- Adaptação de modelos de política de robôs como ACT e GR00T.

Seu principal objetivo é permitir que os usuários aprendam e validem algoritmos de braço robótico e de inteligência incorporada usando hardware relativamente de baixo custo, aberto e modificável.

<a id="two-versions"></a>

## 2.2 Por Que Projetar Duas Versões: DM e RS

O reBot Arm B601 oferece duas versões:

- **B601-DM**
- **B601-RS**

Ambas as versões usam uma estrutura mecânica semelhante e um sistema de software de camada superior semelhante, mas utilizam diferentes tipos de motores de junta.

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-02.png" alt="DM and RS comparison" />
</div>

<a id="parameter-comparison"></a>

## 2.3 Comparação de Parâmetros Entre reBot Arm DM e reBot Arm RS

| Produto                | reBot Arm DM                                                                     | reBot Arm RS                                                                     |
| ---------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **SKU**                | 100065783                                                                        | 100019336                                                                        |
| **Degrees of Freedom** | 6+1                                                                              | 6+1                                                                              |
| **Rated Payload**      | **1.5 kg**                                                                       | **2.5 kg**                                                                       |
| **Maximum Payload**    | **2.5 kg**                                                                       | **5 kg**                                                                         |
| **Repeatability**      | **0.2 mm**                                                                       | **0.1 mm**                                                                       |
| **Reach**              | 767 mm                                                                           | 754.7 mm                                                                         |
| **Comunicação**      | Barramento CAN via Adaptador USB-CAN                                            | Barramento CAN via Adaptador USB-CAN                                            |
| **Fonte de alimentação**       | 24V CC, 15A                                                                      | 48V CC, 12.5A                                                                    |
| **Tipo de atuador**      | Atuadores articulares com engrenagens planetárias Damiao DM    | Atuadores articulares de acionamento quase direto RoboStride  |

[Comprar um kit B601](/pt-br/robotics/rebot_physical_ai_course_chapter_3/#stage-2) · [Ver modelos de atuadores de junta e links de compra](/pt-br/robotics/rebot_physical_ai_course_chapter_3/#joint-actuators)

<a id="open-source"></a>

## 2.4 Hardware Open-Source e Software Open-Source

Tanto o hardware quanto os materiais de software do reBot Arm são abertos ao público.

Repositório do GitHub: [reBot-DevArm no GitHub](https://github.com/Seeed-Projects/reBot-DevArm/)

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/tutorial_1/chapter-2/ch2-03.png" alt="Open-source hardware and software" />
</div>

</div>
