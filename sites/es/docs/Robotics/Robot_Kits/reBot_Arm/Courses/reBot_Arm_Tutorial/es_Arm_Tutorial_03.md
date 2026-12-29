---
description: Hardware de cada etapa del Curso para principiantes de Seeed Physical AI, con enlaces de compra para controladores, brazos robóticos, cámaras y soportes.
title: Capítulo 3 - Selección de hardware para los cursos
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
url: https://wiki.seeedstudio.com/es/robotics/rebot_physical_ai_course_chapter_3/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Etapa 1 · Capítulo 3</span>
    <h1>Selección de hardware para los cursos siguientes</h1>
    <p>Elija un host para las etapas que planea completar y luego revise qué brazo, cámaras y soportes necesita.</p>
    <div className="hero-actions">
      <a href="#main-control-unit">Unidad de control principal</a>
      <a href="#hardware-by-stage">Hardware por etapa</a>
    </div>
  </div>
</section>

<a id="31-hardware-selection-for-subsequent-courses"></a>
<a id="hardware-selection"></a>

## Unidad de control principal

Use un ordenador host para ejecutar el software del curso y desplegar modelos. En un escritorio o portátil, use una instalación nativa de Ubuntu. Consulte cada capítulo para ver la compatibilidad con macOS y Raspberry Pi. Recomendamos evitar Windows, WSL y máquinas virtuales de Ubuntu para el trabajo práctico.

| Host | Enlace de compra | Cant. | Configuración | Etapas |
| --- | --- | :---: | --- | --- |
| Escritorio o portátil | — | 1 | Ubuntu 22.04 nativo, GeForce RTX 4080 o superior, al menos 12 GB de VRAM y 16 GB de RAM. La etapa 8 requiere al menos 32 GB de RAM. | 2–8 |
| reComputer Super J4011 | [reComputer Super J4011][j4011] | 1 | NVIDIA Jetson Orin NX 8 GB en Super Mode | 2, 5, 6, 7 |
| reComputer Robotics J4012 | [reComputer Robotics J4012][j4012] | 1 | — | 2, 3, 5, 6, 7 |
| NVIDIA Jetson AGX Thor Developer Kit Bundle | [NVIDIA Jetson AGX Thor Developer Kit Bundle][jetson-thor] | 1 | 128 GB | 2–7 |

## Hardware por etapa

<a id="stage-2"></a>

### Etapa 2: Hardware del brazo robótico y control básico

Elija **un reBot Arm B601**, ya sea DM o RS.

| Modelo | Enlace de compra |
| --- | --- |
| reBot Arm B601 DM | [Kit B601 DM con fuente de alimentación y sargento de madera][b601-dm] |
| reBot Arm B601 RS | [Kit B601 RS con fuente de alimentación y sargento de madera][b601-rs] |

También puede comprar las piezas y seguir la guía de montaje de Seeed Studio. Si adquiere su propia fuente, elija un modelo Mean Well original que cumpla los requisitos de alimentación del brazo.

<a id="stage-3"></a>

### Etapa 3: Aprendizaje por imitación y LeRobot

Para la configuración de dos cámaras, use una cámara de muñeca y una cámara cenital. Elija el objetivo de 90° o el de 120° para la vista cenital.

| Hardware | Enlace de compra | Cant. |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | Elija DM o RS | 1 |
| Brazo líder reBot Arm 102 | [Brazo líder reBot Arm 102][leader-arm] · [Adaptador de 12 V][leader-power] | 1 |
| Cámara USB de muñeca 720p | [OV9732 100°][ov9732] | 1 |
| Cámara cenital | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120] (elija una) | 1 |
| Soporte de cámara de muñeca | [Kit de soporte reBot UVC32][uvc32-mount] | 1 |
| Soporte de cámara en tercera persona | [Soporte de cámara LeRobot para reBot B601][third-person-mount] | 1 |

<a id="stage-4"></a>

### Etapa 4: VLA e Isaac GR00T {#stage-4-vla-and-isaac-groot}

Puede reutilizar el hardware de la etapa 3.

| Hardware | Enlace de compra | Cant. |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | Elija DM o RS | 1 |
| Brazo líder reBot Arm 102 | [Brazo líder reBot Arm 102][leader-arm] · [Adaptador de 12 V][leader-power] | 1 |
| Cámara USB de muñeca 720p | [OV9732 100°][ov9732] | 1 |
| Cámara cenital | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120] (elija una) | 1 |
| Soporte de cámara de muñeca | [Kit de soporte reBot UVC32][uvc32-mount] | 1 |
| Soporte de cámara en tercera persona | [Soporte de cámara LeRobot para reBot B601][third-person-mount] | 1 |

<a id="stage-5"></a>

### Etapa 5: Matemáticas del brazo robótico y control de movimiento

Use un [reBot Arm B601][stage-2], ya sea DM o RS.

<a id="stage-6"></a>

### Etapa 6: Visión del brazo robótico y agarre autónomo

Use un [reBot Arm B601][stage-2]. Elija **una** cámara de profundidad y un [soporte de muñeca](#wrist-camera-mounts) compatible.

| Cámara de profundidad | Enlace de compra | Soporte de muñeca compatible |
| --- | --- | --- |
| Intel RealSense D435i | [Intel RealSense D435i][realsense-d435i] | [Kit D435i / Gemini 2][d435i-gemini-2-mount] |
| Orbbec Gemini 2 | [Orbbec Gemini 2][gemini-2] | [Kit D435i / Gemini 2][d435i-gemini-2-mount] |
| Orbbec Gemini 335Lg | [Orbbec Gemini 335Lg][gemini-335lg] | Solo para comparación en la aplicación de seguimiento con cámara de muñeca |
| Orbbec Gemini 336 | [Orbbec Gemini 336][gemini-336] | Consulte las notas de montaje en la guía de cámaras |
| Orbbec Gemini 305 | [Orbbec Gemini 305][gemini-305] | [Kit D405 / Gemini 305][d405-gemini-305-mount] |
| Intel RealSense D405 | [Intel RealSense D405][realsense-d405] | [Kit D405 / Gemini 305][d405-gemini-305-mount] |

Para más opciones y compatibilidad según la aplicación, consulte [Elegir su cámara][camera-guide].

<a id="stage-7-ros2-and-robot-system-integration"></a>

<a id="stage-7"></a>

### Etapa 7: ROS 2 e integración del sistema robótico

Use un [reBot Arm B601][stage-2], ya sea DM o RS.

<a id="stage-8"></a>

### Etapa 8: Simulación del brazo robótico en MuJoCo e Isaac Sim

Use un host con Ubuntu 22.04 nativo, al menos 32 GB de RAM y una GeForce RTX 4080 o superior. El ejercicio de sincronización de realidad virtual requiere un [reBot Arm B601][stage-2].

## Accesorios de interacción por voz {#voice-accessories}

El capítulo 30 usa el [B601 DM](#stage-2). Compruebe qué accesorios ya tiene antes de pedir.

| Accesorio | Especificación | Enlace de compra |
| --- | --- | --- |
| Matriz de micrófonos | reSpeaker XVF3800 | [reSpeaker XVF3800][respeaker-xvf3800] |
| Sargentos de carpintería | 6-Inch G-Clamp | [6-Inch G-Clamp][g-clamp] |
| Fuente de alimentación | 24 V DC, 14,6 A nominal | [Kit de adaptador de alimentación para reBot Arm B601-DM][b601-dm-power] |

## Soportes de cámara de muñeca

Elija un soporte que coincida con su cámara de muñeca. Puede comprar un kit o descargar su modelo STEP para impresión 3D.

| Cámaras compatibles | Enlace de compra | Modelo imprimible |
| --- | --- | --- |
| Cámara USB OV9732 720p o cámara USB ET-S231 90° / 120° | [Kit de soporte UVC32][uvc32-mount] | [UVC32 STEP][uvc32-step] |
| Intel RealSense D435i u Orbbec Gemini 2 | [Kit de soporte D435i / Gemini 2][d435i-gemini-2-mount] | [D435i / Gemini 2 STEP][d435i-gemini-2-step] |
| Intel RealSense D405 u Orbbec Gemini 305 | [Kit de soporte D405 / Gemini 305][d405-gemini-305-mount] | [D405 / Gemini 305 STEP][d405-gemini-305-step] |

## Actuadores articulares {#joint-actuators}

Consulte la [comparación entre B601 DM y RS](/es/robotics/rebot_physical_ai_course_chapter_2/#parameter-comparison) para ver las diferencias entre los tipos de actuador.

| Actuador | Enlace de compra |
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
