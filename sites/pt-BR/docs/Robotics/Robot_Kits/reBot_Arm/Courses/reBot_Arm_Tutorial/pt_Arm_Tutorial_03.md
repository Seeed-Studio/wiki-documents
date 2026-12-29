---
description: Hardware de cada estágio do Curso para iniciantes em Physical AI da Seeed, com links de compra para controladores, braços robóticos, câmeras e suportes.
title: Capítulo 3 - Seleção de Hardware para os Cursos
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Robotic Arm
  - Hardware
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_3
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-09-25'
url: https://wiki.seeedstudio.com/pt-br/robotics/rebot_physical_ai_course_chapter_3/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Estágio 1 · Capítulo 3</span>
    <h1>Seleção de hardware para os cursos seguintes</h1>
    <p>Escolha um host para os estágios que pretende concluir e depois confira quais braço, câmeras e suportes você precisa.</p>
    <div className="hero-actions">
      <a href="#main-control-unit">Unidade de controle principal</a>
      <a href="#hardware-by-stage">Hardware por estágio</a>
    </div>
  </div>
</section>

<a id="31-hardware-selection-for-subsequent-courses"></a>
<a id="hardware-selection"></a>

## Unidade de controle principal

Use um computador host para executar o software do curso e implantar modelos. Em um desktop ou laptop, use uma instalação nativa do Ubuntu. Consulte cada capítulo para ver o suporte a macOS e Raspberry Pi. Recomendamos evitar Windows, WSL e máquinas virtuais Ubuntu no trabalho prático.

| Host | Link de compra | Qtde. | Configuração | Estágios |
| --- | --- | :---: | --- | --- |
| Desktop ou laptop | — | 1 | Ubuntu 22.04 nativo, GeForce RTX 4080 ou superior, pelo menos 12 GB de VRAM e 16 GB de RAM. O estágio 8 exige pelo menos 32 GB de RAM. | 2–8 |
| reComputer Super J4011 | [reComputer Super J4011][j4011] | 1 | NVIDIA Jetson Orin NX 8 GB em Super Mode | 2, 5, 6, 7 |
| reComputer Robotics J4012 | [reComputer Robotics J4012][j4012] | 1 | — | 2, 3, 5, 6, 7 |
| NVIDIA Jetson AGX Thor Developer Kit Bundle | [NVIDIA Jetson AGX Thor Developer Kit Bundle][jetson-thor] | 1 | 128 GB | 2–7 |

## Hardware por estágio

<a id="stage-2"></a>

### Estágio 2: Hardware do braço robótico e controle básico

Escolha **um reBot Arm B601**, DM ou RS.

| Modelo | Link de compra |
| --- | --- |
| reBot Arm B601 DM | [Kit B601 DM com fonte de alimentação e grampo de madeira][b601-dm] |
| reBot Arm B601 RS | [Kit B601 RS com fonte de alimentação e grampo de madeira][b601-rs] |

Você também pode comprar as peças e seguir o guia de montagem da Seeed Studio. Se adquirir a própria fonte, escolha um modelo Mean Well original que atenda aos requisitos de alimentação do braço.

<a id="stage-3"></a>

### Estágio 3: Aprendizado por imitação e LeRobot

Na configuração de duas câmeras, use uma câmera de pulso e uma câmera superior. Escolha a lente de 90° ou a de 120° para a visão superior.

| Hardware | Link de compra | Qtde. |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | Escolha DM ou RS | 1 |
| Braço líder reBot Arm 102 | [Braço líder reBot Arm 102][leader-arm] · [Adaptador de 12 V][leader-power] | 1 |
| Câmera USB de pulso 720p | [OV9732 100°][ov9732] | 1 |
| Câmera superior | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120] (escolha uma) | 1 |
| Suporte da câmera de pulso | [Kit de suporte reBot UVC32][uvc32-mount] | 1 |
| Suporte da câmera em terceira pessoa | [Suporte de câmera LeRobot para reBot B601][third-person-mount] | 1 |

<a id="stage-4"></a>

### Estágio 4: VLA e Isaac GR00T {#stage-4-vla-and-isaac-groot}

Você pode reutilizar o hardware do estágio 3.

| Hardware | Link de compra | Qtde. |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | Escolha DM ou RS | 1 |
| Braço líder reBot Arm 102 | [Braço líder reBot Arm 102][leader-arm] · [Adaptador de 12 V][leader-power] | 1 |
| Câmera USB de pulso 720p | [OV9732 100°][ov9732] | 1 |
| Câmera superior | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120] (escolha uma) | 1 |
| Suporte da câmera de pulso | [Kit de suporte reBot UVC32][uvc32-mount] | 1 |
| Suporte da câmera em terceira pessoa | [Suporte de câmera LeRobot para reBot B601][third-person-mount] | 1 |

<a id="stage-5"></a>

### Estágio 5: Matemática do braço robótico e controle de movimento

Use um [reBot Arm B601][stage-2], DM ou RS.

<a id="stage-6"></a>

### Estágio 6: Visão do braço robótico e preensão autônoma

Use um [reBot Arm B601][stage-2]. Escolha **uma** câmera de profundidade e um [suporte de pulso](#wrist-camera-mounts) compatível.

| Câmera de profundidade | Link de compra | Suporte de pulso compatível |
| --- | --- | --- |
| Intel RealSense D435i | [Intel RealSense D435i][realsense-d435i] | [Kit D435i / Gemini 2][d435i-gemini-2-mount] |
| Orbbec Gemini 2 | [Orbbec Gemini 2][gemini-2] | [Kit D435i / Gemini 2][d435i-gemini-2-mount] |
| Orbbec Gemini 335Lg | [Orbbec Gemini 335Lg][gemini-335lg] | Apenas para comparação no aplicativo de acompanhamento com câmera de pulso |
| Orbbec Gemini 336 | [Orbbec Gemini 336][gemini-336] | Consulte as notas de montagem no guia de câmeras |
| Orbbec Gemini 305 | [Orbbec Gemini 305][gemini-305] | [Kit D405 / Gemini 305][d405-gemini-305-mount] |
| Intel RealSense D405 | [Intel RealSense D405][realsense-d405] | [Kit D405 / Gemini 305][d405-gemini-305-mount] |

Para mais opções e compatibilidade por aplicação, consulte [Escolher sua câmera][camera-guide].

<a id="stage-7-ros2-and-robot-system-integration"></a>

<a id="stage-7"></a>

### Estágio 7: ROS 2 e integração do sistema robótico

Use um [reBot Arm B601][stage-2], DM ou RS.

<a id="stage-8"></a>

### Estágio 8: Simulação do braço robótico no MuJoCo e no Isaac Sim

Use um host com Ubuntu 22.04 nativo, pelo menos 32 GB de RAM e uma GeForce RTX 4080 ou superior. O exercício de sincronização de realidade virtual exige um [reBot Arm B601][stage-2].

## Acessórios de interação por voz {#voice-accessories}

O capítulo 30 usa o [B601 DM](#stage-2). Confira quais acessórios você já tem antes de pedir.

| Acessório | Especificação | Link de compra |
| --- | --- | --- |
| Arranjo de microfones | reSpeaker XVF3800 | [reSpeaker XVF3800][respeaker-xvf3800] |
| Grampos de marcenaria | 6-Inch G-Clamp | [6-Inch G-Clamp][g-clamp] |
| Fonte de alimentação | 24 V DC, 14,6 A nominais | [Kit de adaptador de alimentação para reBot Arm B601-DM][b601-dm-power] |

## Suportes de câmera de pulso

Escolha um suporte compatível com a câmera de pulso. Você pode comprar um kit ou baixar o modelo STEP para impressão 3D.

| Câmeras compatíveis | Link de compra | Modelo imprimível |
| --- | --- | --- |
| Câmera USB OV9732 720p ou câmera USB ET-S231 90° / 120° | [Kit de suporte UVC32][uvc32-mount] | [UVC32 STEP][uvc32-step] |
| Intel RealSense D435i ou Orbbec Gemini 2 | [Kit de suporte D435i / Gemini 2][d435i-gemini-2-mount] | [D435i / Gemini 2 STEP][d435i-gemini-2-step] |
| Intel RealSense D405 ou Orbbec Gemini 305 | [Kit de suporte D405 / Gemini 305][d405-gemini-305-mount] | [D405 / Gemini 305 STEP][d405-gemini-305-step] |

## Atuadores de junta {#joint-actuators}

Consulte a [comparação entre B601 DM e RS](/pt-br/robotics/rebot_physical_ai_course_chapter_2/#parameter-comparison) para ver as diferenças entre os tipos de atuador.

| Atuador | Link de compra |
| --- | --- |
| Damiao DM4340P | [Damiao DM4340P][dm4340p] |
| RoboStride 00 | [RoboStride 00][robostride-00] |

</div>

[stage-2]: #stage-2-robotic-arm-hardware-and-basic-control
[j4011]: https://www.seeedstudio.com/reComputer-Super-J4011-p-6445.html
[j4012]: https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html
[jetson-thor]: https://www.seeedstudio.com/NVIDIAr-Jetson-AGX-Thortm-Developer-Kit-Bundle.html
[b601-dm]: https://www.seeedstudio.com/reBot-Arm-B601-DM-Assembled-Kit-with-Power-Supply-Bundle.html
[b601-rs]: https://www.seeedstudio.com/reBot-Arm-B601-RS-Bundle-p-6898.html
[leader-arm]: https://www.seeedstudio.com/Star-Arm-102-p-6765.html
[leader-power]: https://www.seeedstudio.com/AC-DC-Power-Adapter-DC5521-Male-12V-2A-1500mm-p-6839.html
[ov9732]: https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html
[et-s231-90]: https://www.seeedstudio.com/ET-S231-90-USB-Camera-p-6684.html
[et-s231-120]: https://www.seeedstudio.com/ET-S231-120-USB-Camera-p-6683.html
[third-person-mount]: https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html
[realsense-d435i]: https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html
[gemini-2]: https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html
[gemini-335lg]: https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html
[gemini-336]: https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html
[gemini-305]: https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html
[realsense-d405]: https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html
[uvc32-mount]: https://www.seeedstudio.com/reBot-UVC-32x32-Wrist-camera-bracket-kit-p-7043.html
[d435i-gemini-2-mount]: https://www.seeedstudio.com/reBot-Intel-D435i-Gemini-2-Wrist-camera-bracket-kit-p-7041.html
[d405-gemini-305-mount]: https://www.seeedstudio.com/reBot-Intel-D405-Gemini-D305-Wrist-camera-bracket-kit-p-7042.html
[uvc32-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/UVC32_mount.step
[d435i-gemini-2-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/D435_Gemini2_Mount.step
[d405-gemini-305-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/D405_305_Mount.step
[camera-guide]: https://wiki.seeedstudio.com/rebot_arm_b601_rs_camera_follow/#choose-your-camera
[respeaker-xvf3800]: https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html
[g-clamp]: https://www.seeedstudio.com/6-Inch-G-Clamp-p-6912.html
[b601-dm-power]: https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-DM-p-6874.html
[dm4340p]: https://www.seeedstudio.com/DM4340P-Actuator-p-6663.html
[robostride-00]: https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html
