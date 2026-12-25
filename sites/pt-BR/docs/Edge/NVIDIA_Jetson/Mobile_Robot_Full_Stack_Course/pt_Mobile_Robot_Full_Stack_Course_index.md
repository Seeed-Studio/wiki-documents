---
title: "Desenvolvimento Full-Stack de Robôs Móveis na Prática"
description: "Curso de desenvolvimento full-stack de robôs móveis: construa um robô móvel, desde sensores e percepção por IA até SLAM, Nav2, navegação por visão e linguagem e manipulação no reComputer J501"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/25/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/pt-br/jetson_mobile_robot_course_overview/
updatedAt: '2026-12-15'
---

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

<div align="center">

# Desenvolvimento Full-Stack de Robôs Móveis na Prática
</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/banner-en.png" alt="The J501 dual-arm robot with cameras, LiDAR, SLAM, Nav2, VLN and active vision" /></div>

## Demonstração do Robô

| `SIM` **[Busca de sofá com VLN](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md)** | `REAL` **[Pegar e posicionar com SO-101](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[Mapeamento com LiDAR](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md)** | `REAL` **[Rastreamento com gimbal](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[Correspondência estéreo](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md)** | `REAL` **[Visão panorâmica](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[Montagem do J501](#atualizações-do-robô)** | `REAL` **[Marcha a ré guiada por visão](M10-Integrated-Projects/10.2_Vision_Based_Parking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## Visão Geral do Projeto

Construa um robô móvel com **reComputer J501 e ROS 2**. Comece conectando uma câmera e um sensor LiDAR. Depois, ensine o robô a reconhecer objetos e mapear um ambiente enquanto se movimenta.

Na simulação, escolha um destino no mapa e observe o robô contornar obstáculos para chegar até lá. Depois, experimente dar a ele apenas uma instrução: "Encontre a geladeira." Dessa vez, o robô usa a câmera para escolher uma rota enquanto se desloca.

## Primeiros Passos

O curso tem **10 módulos**. Você pode começar antes de terminar de montar o robô.

- **Ainda não tem um robô?** Abra uma [execução de navegação gravada](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md). O modelo propôs cinco trajetórias, mas o controlador aceitou apenas as quatro primeiras. Compare os quadros da câmera e as verificações das trajetórias para entender por que ele rejeitou a quinta.

- **Experimente a navegação no seu computador.** Siga a [lição 6.1](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) para mapear um ambiente no Gazebo Fortress usando ROS 2 Humble no Ubuntu 22.04. Salve o mapa, reinicie a simulação e veja se o robô consegue encontrar sua posição no mapa.

- **Acabou de receber um J501?** [Instale o JetPack](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) e [execute seu primeiro nó ROS 2](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md). Se o chassi estiver montado, use o [guia do SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) para verificar a fiação e a interface CAN. Depois, [leia o status dos motores](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) sem girar as rodas.

- **Dê ao robô uma tarefa em linguagem natural.** Veja [como o LightNav usa imagens da câmera e instruções para escolher uma rota](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md). Siga o [guia do laboratório](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) para configurar os pesos do modelo e a cena. Depois, experimente "Encontre a geladeira" na [simulação da lição 7.3](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md).

## Destaques do Curso

| Tópico | Experimente você mesmo |
| --- | --- |
| **Sincronização das câmeras** | Leia um relógio em quatro imagens de câmeras olho de peixe para verificar se as câmeras estão sincronizadas. |
| **IA na borda** | Execute o YOLO com TensorRT no Jetson e acompanhe cada objeto detectado pelo seu ID de rastreamento. |
| **Mapeamento** | Retorne ao ponto de partida e veja como o fechamento de ciclo corrige um mapa. |
| **Navegação** | Coloque um cone não mapeado no caminho do robô e compare DWB com MPPI. |
| **Linguagem** | Acompanhe uma previsão do LightNav, desde um quadro da câmera e uma instrução até um conjunto de pontos de passagem. |
| **Atuação** | Transforme o erro na imagem em comandos de rotação e inclinação que trazem um alvo em movimento de volta ao centro. |

## Roteiro do Curso

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/roadmap-en.png" alt="Course roadmap: M9 covers pick and place, M10 covers mobile manipulation and reverse parking" /></div>

Se você está começando em robótica móvel, comece pelo M1 e siga as setas contínuas.

**Após o M4, você pode ir diretamente para a simulação "Encontre a geladeira" no M7.** O M6 aborda navegação e desvio de obstáculos. Você pode estudá-lo antes do M7 ou voltar a ele após o experimento. É isso que significa a seta tracejada do M6 para o M7.

## Módulos do Curso

**33 lições têm pontos de entrada em inglês e chinês.** Abra o número de uma lição para acessar seu guia. A lição 1.3 direciona ao curso introdutório do Jetson para a instalação de ferramentas.

| Módulo | Resultados e lições | Status |
| --- | --- | --- |
| **[M1 · Configuração do Jetson](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md)** | Configure o JetPack e execute um nó ROS 2. [1.1 Hardware](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md) · [1.2 Gravação](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) · [1.3 Ferramentas](M01-Platform-and-Dev-Environment/1.3_Installation_of_Common_Tools.md) · [1.4 Nós ROS 2](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md) | Pronto |
| **[M2 · Sistemas de câmeras](M02-Fundamentals-of-Vision-Systems/M02-Fundamentals-of-Vision-Systems_index.md)** | Sincronize câmeras e combine imagens em uma visão aérea. [2.1 GMSL2](M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration.md) · [2.2 Profundidade](M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception.md) · [2.3 Calibração](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md) · [2.4 Composição de imagens BEV](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md) | Pronto |
| **[M3 · Fusão de sensores](M03-LiDAR-and-Multi-Sensor-Fusion/M03-LiDAR-and-Multi-Sensor-Fusion_index.md)** | Combine dados de LiDAR, IMU e rodas. [3.1 Nuvens de pontos](M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) · [3.2 IMU e CAN-FD](M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration.md) · [3.3 Alinhamento](M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment.md) · [3.4 EKF](M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | Pronto |
| **[M4 · Visão com IA](M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md)** | Implemente modelos de detecção, rastreamento e segmentação. [4.1 YOLO e TensorRT](M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment.md) · [4.2 Rastreamento](M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md) · [4.3 Máscaras de pixels](M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis.md) · [4.4 Pose com Isaac ROS](M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration.md) · [4.5 Pose 6D nativa](M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose.md) | Pronto |
| **[M5 · Mapeamento 3D e SLAM](M05-3D-Reconstruction-and-SLAM/M05-3D-Reconstruction-and-SLAM_index.md)** | Corrija o desvio com fechamento de ciclo e construa um mapa 3D. [5.1 Odometria](M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) · [5.2 Fechamento de ciclo](M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) · [5.3 Geometria 3D](M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction.md) · [5.4 Mapas semânticos](M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding.md) · [5.5 Reutilização de mapas](M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | Pronto |
| **[M6 · Navegação](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md)** | Mapeie, localize e desvie de obstáculos com Nav2. [6.1 Configuração do Nav2](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) · [6.2 Planejamento de trajetórias](M06-Localization-Navigation-and-Path-Planning/6.2_Global_and_Local_Path_Planning.md) · [6.3 Obstáculos dinâmicos](M06-Localization-Navigation-and-Path-Planning/6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) · [6.4 Equipes de múltiplos robôs](M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | Pronto |
| **[M7 · Navegação por visão e linguagem](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md)** | Execute um ciclo de controle do LightNav no MuJoCo. [7.1 Fundamentos de VLN](M07-Vision-Language-Navigation/7.1_VLN_Fundamentals.md) · [7.2 LightNav](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md) · [7.3 Controle em malha fechada](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md) | Pronto |
| **[M8 · Visão ativa](M08-PTZ-and-Active-Vision/M08-PTZ-and-Active-Vision_index.md)** | Use o erro na imagem para orientar o gimbal. [8.1 Rastreamento com gimbal](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) · 8.2 Controle do gimbal e da base (em andamento) | Pronto |
| **[M9 · Braços robóticos](M09-Robot-Arms/M09-Robot-Arms_index.md)** | Localize um ponto de preensão a partir da profundidade e verifique o alcance da garra. [9.1 Pegar e posicionar com SO-101](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md) | Pronto |
| **[M10 · Projetos finais](M10-Integrated-Projects/M10-Integrated-Projects_index.md)** | [10.1 Manipulação móvel](M10-Integrated-Projects/10.1_Mobile_Manipulation.md) · [10.2 Estacionamento em marcha a ré guiado por visão](M10-Integrated-Projects/10.2_Vision_Based_Parking.md) | Pronto |

## Hardware principal

Escolha os equipamentos de acordo com o laboratório. O M6 é executado em simulação, a lição 8.1 funciona sem uma base móvel e a montagem do chassi funciona sem braços.

| Parte | Configuração do curso |
| --- | --- |
| Computação | reComputer Robotics J5012 com Jetson AGX Orin, JetPack 6.2 e ROS 2 Humble |
| Visão | Comece com uma câmera. Escolha CSI, GMSL2 ou RGB-D para o laboratório selecionado. |
| Localização | LiDAR, IMU e odometria das rodas, com GNSS para trabalhos ao ar livre. |
| Acionamento | Tração diferencial DM-H65 e uma unidade de movimento horizontal e vertical. Os dois braços SO-101 são opcionais. |
| Interfaces | CAN-FD, UART ou Ethernet para sensores. O controlador do chassi usa CAN clássico. |
| Alimentação | Bateria do chassi e fontes de alimentação adequadas para cada dispositivo. Verifique as especificações de entrada de cada um. |

### Lista de materiais do chassi

Os preços a seguir são preços de referência do documento original. Eles não incluem frete, impostos, taxas de importação e flutuações de preço.

#### Componentes mecânicos e elétricos

| Componente | Modelo / Especificação | Quantidade | Preço unitário de referência | Total de referência | Link de compra |
| --- | --- | ---: | ---: | ---: | --- |
| Motor de cubo (com controlador) | DM-H65 | 2 | USD 102.00 | USD 204.00 | [Taobao](https://item.taobao.com/item.htm?id=1002963236796) |
| Rodízio | 2 pol. | 4 | USD 1.25 | USD 5.00 | [Taobao](https://item.taobao.com/item.htm?id=983591596145) |
| Trilho guia de eixo linear | 10 × 100 mm | 4 | USD 1.65 | USD 6.60 | [Tmall](https://detail.tmall.com/item.htm?id=1059125228704&skuId=6265384679529) |
| Bloco de rolamento linear tipo caixa SCS | 10 mm | 4 | USD 1.20 | USD 4.80 | [Tmall](https://detail.tmall.com/item.htm?id=768281961318&skuId=5270283392468) |
| Mola de compressão | 1 × 12 × 90 mm | 4 | USD 0.80 | USD 3.20 | [Tmall](https://detail.tmall.com/item.htm?id=681532707350&skuId=5054730067587) |
| Bateria de lítio | 48 V, 20 Ah | 1 | USD 45.00 | USD 45.00 | [Taobao](https://item.taobao.com/item.htm?id=742408712433) |
| Conjunto de parafusos e porcas | M5 × 8 | 50 | -- | CNY 3.69 | [Tmall](https://detail.tmall.com/item.htm?id=733911022247) |
| Conjunto de parafusos e porcas | M5 × 16 | 20 | -- | CNY 3.42 | [Tmall](https://detail.tmall.com/item.htm?id=670156781468) |

**Subtotal de referência: USD 269.60 + CNY 7.11**

#### Perfis de alumínio e conectores

O documento original fornece apenas os seguintes totais de referência, sem preços unitários individuais.

| Componente | Comprimento | Quantidade | Total de referência | Link de compra |
| --- | ---: | ---: | ---: | --- |
| Perfil de alumínio anodizado prateado da série 20, padrão europeu | 450 mm | 8 | CNY 50.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| Perfil de alumínio anodizado prateado da série 20, padrão europeu | 490 mm | 4 | CNY 27.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| Perfil de alumínio anodizado prateado da série 20, padrão europeu | 116 mm | 8 | CNY 13.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| Cantoneira da série 20, padrão europeu | Não especificado | 50 | CNY 35.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |

**Subtotal de referência: CNY 125.00**

> Observação: Estes custos são apenas para referência. Os custos reais de aquisição dependem dos preços no momento da compra, do frete e dos impostos aplicáveis.

#### Layout do chassi

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/chassis-cad.jpg" alt="Chassis CAD with front and side views on the left and top view on the right" /></div>

O chassi usa perfis de alumínio da série 20 e cantoneiras. Um motor de cubo DM-H65 aciona cada lado. O robô faz curvas variando a velocidade das rodas. Quatro rodízios sustentam a estrutura, e uma bateria de 48 V alimenta a base.

<a id="robot-updates"></a>

### Atualizações do robô

| Modelo de simulação com dois braços | Vista lateral |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-assembly.png" alt="VLN model with cameras, LiDAR and two SO-101 arms" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-side.png" alt="Side view of the upper deck and folded arms" /> |

**Hardware.** A base se move até que o alvo esteja ao alcance e, em seguida, um dos dois braços SO-101 o coloca na bandeja. Para dar ré, o robô usa uma imagem composta de quatro câmeras olho de peixe para se alinhar com a vaga. [Explore os dois projetos](M10-Integrated-Projects/M10-Integrated-Projects_index.md).

### SDK Python do chassi DM-H65

O SDK Python usa SocketCAN para tração diferencial. Ele inclui diagnósticos por CLI, uma interface Web e uma ponte de velocidade ROS 2. Ajuste a interface CAN do exemplo à sua fiação. A interface Web e o controle de velocidade ROS 2 são mutuamente exclusivos.

[Instalação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) · [Exemplo somente de leitura](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) · [API Python](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/PYTHON_API.md) · [Ponte ROS 2](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/ROS2.md)


## Observações de segurança

> Antes de ligar o hardware, verifique a alimentação, a fiação e a parada de emergência. Mantenha livre toda a área de movimento das rodas e dos braços. Teste novas políticas primeiro em simulação e depois em baixa velocidade, sob supervisão. Mantenha políticas não verificadas longe de multidões.

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
