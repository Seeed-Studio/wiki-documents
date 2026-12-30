---
title: "Módulo de visão de IA e aceleração na borda para robôs móveis Jetson"
description: "Curso full-stack de robótica móvel: M04 Visão por IA e Aceleração na Borda"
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

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M04 Visão por IA e Aceleração na Borda

## Código do Curso

Execute os comandos a seguir em um clone do repositório do curso. Defina `M4_CODE_ROOT` como o caminho correspondente no seu dispositivo:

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

O M4 transforma imagens de câmera em resultados de percepção que o robô pode usar para agir. Ele vem após o M2, que
aborda captura de imagens, calibração e composição BEV. Aqui, as mesmas imagens passam por
detecção, rastreamento, segmentação semântica e estimativa de pose 6D de objetos, com TensorRT e Isaac ROS
responsáveis pela aceleração no J501. Cada capítulo aborda uma etapa dessa cadeia, desde
a exportação do modelo até o tópico ROS 2 consumido pela etapa seguinte.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/assets/m4_perception_chain_dark.png" alt="M4 perception chain: four stages and their topic contracts" /></div>

*Figura: as quatro etapas de processamento do módulo e os tópicos entre elas. Os números dos capítulos
na figura seguem a sequência do tutorial, em que 4.4 é a pose 6D; neste repositório, 4.4 é a
abordagem Isaac ROS FoundationPose e a abordagem nativa NVlabs é 4.5.*

## O que Você Aprenderá

- Interpretar uma saída de detecção YOLO: o que o tensor `[1, 84, 8400]` contém e a que pergunta cada uma das métricas confiança, IoU e mAP responde.
- Explicar a exportação em três etapas do PyTorch para ONNX e depois para um mecanismo TensorRT, e por que um mecanismo está vinculado à arquitetura da GPU e à versão do TensorRT.
- Executar o pipeline `bev_detection` no J501 e verificar o tipo de mensagem, a QoS e os carimbos de data e hora em `/perception/detections`.
- Transformar caixas de detecção de cada quadro em trajetórias com IDs estáveis usando ByteTrack e saber qual parâmetro alterar para cada sintoma.
- Interpretar as duas saídas de segmentação e dizer o que cada uma informa e não informa sobre onde o robô pode se deslocar.
- Descrever como o FoundationPose transforma um quadro RGB-D e uma máscara de objeto em uma pose 6D e como uma pose no referencial da câmera chega ao robô por meio do TF.

## Capítulos

1. [4.1 Detecção de Objetos com YOLO: de um Modelo Pré-treinado ao TensorRT](/pt-br/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment)
2. [4.2 Rastreamento de Múltiplos Objetos](/pt-br/jetson_mobile_robot_multi_object_tracking)
3. [4.3 Segmentação Semântica: de Classes de Pixels a Candidatos a Solo](/pt-br/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis)
4. [4.4 Isaac ROS FoundationPose: de RGB-D à Pose 6D](/pt-br/jetson_mobile_robot_isaac_ros_foundationpose_acceleration)
5. [4.5 NVlabs FoundationPose Nativo: de RGB-D à Pose 6D](/pt-br/jetson_mobile_robot_native_foundationpose_d_pose)

## Pré-requisitos

- M2 Fundamentos de Sistemas de Visão: captura de imagens, calibração e composição BEV.
- Um J501 com JetPack 6.2.1 e ROS 2 Humble instalados.
- Uso básico da linha de comando do ROS 2: `ros2 topic list`, `ros2 topic echo`, `ros2 topic info -v`. Nenhum capítulo exige que você escreva um nó ROS 2 do zero.
- Para os capítulos sobre pose, álgebra linear básica: basta saber interpretar um produto de matrizes e uma descrição de "estado mais covariância".

## Hardware e Software

- NVIDIA Jetson AGX Orin 32GB (Seeed reComputer J501)
- Placa de câmera GMSL 1×4 com a câmera frontal disponibilizada como um nó V4L2 (`/dev/video0`), com captura em 1920×1080@30
- Sequência RGB-D gravada para o MVP de pose; uma câmera RGB-D é opcional para extensões ao vivo

| Componente    | Versão          |
| ------------- | --------------- |
| JetPack / L4T | 6.2.1 / R36.4.4 |
| Ubuntu        | 22.04           |
| ROS 2         | Humble          |
| CUDA          | 12.6            |
| TensorRT      | 10.3.x          |
| Isaac ROS     | 3.2             |
| Python        | 3.10            |

## Código

- [Código do M04 — código-fonte dos capítulos 4.1 a 4.5 e guia rápido do Isaac ROS](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M04-AI-Vision-And-Edge-Acceleration/code/README.md)

---

## Suporte Técnico e Discussão sobre Produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
