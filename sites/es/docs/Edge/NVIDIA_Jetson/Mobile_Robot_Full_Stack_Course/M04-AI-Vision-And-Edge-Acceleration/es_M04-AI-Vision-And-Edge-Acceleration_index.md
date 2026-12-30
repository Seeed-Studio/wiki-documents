---
title: "Módulo de visión de IA y aceleración en el borde para robots móviles Jetson"
description: "Curso integral de robótica móvil: M04 Visión con IA y aceleración en el borde"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones de los experimentos: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M04 Visión con IA y aceleración en el borde

## Código del curso

Ejecuta los siguientes comandos desde un clon del repositorio del curso. Establece `M4_CODE_ROOT` en la ruta correspondiente de tu dispositivo:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
source /opt/ros/humble/setup.bash
cd ros2_ws
colcon build --symlink-install --packages-select \
  bev_interfaces bev_detection bev_tracking bev_segmentation bev_pose m4_demo_bringup
source install/setup.bash
cd "$M4_CODE_ROOT"
```

M4 convierte las imágenes de las cámaras en resultados de percepción que el robot puede utilizar. Sigue a M2, que
abarca la captura de imágenes, la calibración y la unión de imágenes BEV. Aquí las mismas imágenes pasan por
la detección, el seguimiento, la segmentación semántica y la estimación de pose 6D de objetos, con TensorRT e Isaac ROS
a cargo de la aceleración en el J501. Cada capítulo aborda una etapa de esa cadena, desde
la exportación del modelo hasta el tema de ROS 2 que consume la siguiente etapa.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/assets/m4_perception_chain_dark.png" alt="M4 perception chain: four stages and their topic contracts" /></div>

*Figura: las cuatro etapas de procesamiento del módulo y los temas que las conectan. Los números de capítulo
de la figura siguen la secuencia del tutorial, donde 4.4 corresponde a la pose 6D; en este repositorio, 4.4 es la
ruta de Isaac ROS FoundationPose y la ruta nativa de NVlabs es 4.5.*

## Lo que aprenderás

- Interpretar una salida de detección de YOLO: qué contiene el tensor `[1, 84, 8400]` y a qué pregunta responde cada una de las métricas de confianza, IoU y mAP.
- Explicar la exportación en tres etapas de PyTorch a ONNX y a un motor TensorRT, y por qué un motor está vinculado a la arquitectura de la GPU y a la versión de TensorRT.
- Ejecutar la canalización `bev_detection` en el J501 y comprobar el tipo de mensaje, la QoS y las marcas de tiempo en `/perception/detections`.
- Convertir los cuadros de detección de cada fotograma en trayectorias con identificadores estables mediante ByteTrack y saber qué parámetro cambiar ante un síntoma determinado.
- Interpretar las dos salidas de segmentación y explicar qué indica y qué no indica cada una sobre dónde puede circular el robot.
- Describir cómo FoundationPose convierte un fotograma RGB-D y una máscara de objeto en una pose 6D, y cómo llega al robot una pose expresada en el marco de la cámara mediante TF.

## Capítulos

1. [4.1 Detección de objetos con YOLO: de un modelo preentrenado a TensorRT](/es/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment)
2. [4.2 Seguimiento de múltiples objetos](/es/jetson_mobile_robot_multi_object_tracking)
3. [4.3 Segmentación semántica: de clases de píxeles a candidatos de suelo](/es/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis)
4. [4.4 Isaac ROS FoundationPose: de RGB-D a pose 6D](/es/jetson_mobile_robot_isaac_ros_foundationpose_acceleration)
5. [4.5 FoundationPose nativo de NVlabs: de RGB-D a pose 6D](/es/jetson_mobile_robot_native_foundationpose_d_pose)

## Requisitos previos

- M2 Fundamentos de sistemas de visión: captura de imágenes, calibración y unión de imágenes BEV.
- Un J501 flasheado con JetPack 6.2.1 y ROS 2 Humble.
- Uso básico de la línea de comandos de ROS 2: `ros2 topic list`, `ros2 topic echo`, `ros2 topic info -v`. Ningún capítulo requiere escribir un nodo de ROS 2 desde cero.
- Para los capítulos sobre pose, álgebra lineal básica: basta con saber interpretar un producto de matrices y una descripción de «estado más covarianza».

## Hardware y software

- NVIDIA Jetson AGX Orin 32GB (Seeed reComputer J501)
- Placa de cámaras GMSL 1×4 con la cámara frontal disponible como nodo V4L2 (`/dev/video0`), con captura a 1920×1080@30
- Secuencia RGB-D grabada para el MVP de pose; una cámara RGB-D es opcional para ampliaciones en directo

| Componente    | Versión         |
| ------------- | --------------- |
| JetPack / L4T | 6.2.1 / R36.4.4 |
| Ubuntu        | 22.04           |
| ROS 2         | Humble          |
| CUDA          | 12.6            |
| TensorRT      | 10.3.x          |
| Isaac ROS     | 3.2             |
| Python        | 3.10            |

## Código

- [Código de M04: código fuente de los capítulos 4.1 a 4.5 y guía de inicio rápido de Isaac ROS](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M04-AI-Vision-And-Edge-Acceleration/code/README.md)

---

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
