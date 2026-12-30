---
title: "Mapeamento semântico no Jetson para compreensão de cenas de robôs móveis"
description: "Curso completo de robótica móvel: 5.4 Mapeamento semântico: do espaço geométrico à compreensão da cena"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_mapping_geometry_scene_understanding
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.4 Mapeamento semântico: do espaço geométrico à compreensão da cena

> **Ambiente de hardware**: reComputer J501 (AGX Orin 32GB), L4T 36.4.4 / JetPack 6.2.1
> **Pilha de software**: ROS 2 Humble, OpenCV 4.10 (CUDA), PCL / Open3D, TensorRT 10.x, RViz2

Nas aulas anteriores, podemos obter um mapa geométrico: onde há áreas ocupadas, onde é possível transitar e onde estão os obstáculos. Mas o robô ainda não consegue compreender o mundo — ele não sabe "se aquele conjunto de pontos que representa um obstáculo é uma cadeira ou uma porta", muito menos "onde fica a sala de reuniões". Esta aula integra a detecção de objetos e a segmentação semântica do M4 ao mapa 3D, produzindo um mapa semântico com categorias de objetos e posições espaciais: o robô não apenas sabe que há algo ali, mas também sabe o que é, se é possível passar por ali e se vale a pena lembrar disso.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-map-dataflow.jpg" alt="Semantic map system data flow: M4's three outputs (detections / tracks / semantic mask) and the depth image feed into the semantic_map node, which outputs three layers: static, drivable and dynamic" /></div>

## 1. O que você será capaz de fazer após esta aula

- Explicar a diferença entre um mapa geométrico e um mapa semântico e por que a camada semântica é sobreposta à camada geométrica em vez de substituí-la;
- Projetar rótulos semânticos 2D (caixas de detecção e máscaras de segmentação), combinados com dados de profundidade, nas coordenadas do mapa 3D;
- Distinguir as três granularidades dos mapas semânticos: nuvens de pontos semânticas, mapas em nível de objeto e marcos semânticos espaciais, bem como as tarefas subsequentes atendidas por cada uma;
- Representar objetos estáticos, objetos dinâmicos e áreas transitáveis em três camadas separadas, impedindo que alvos dinâmicos contaminem o mapa de longo prazo;
- Produzir um mapa semântico que combine a percepção por IA com o mapa 3D e sobrepô-lo no RViz2.

## 2. Lista de verificação de hardware e software

**Hardware:** J501 (modo MAXN), câmera de profundidade RGB-D (Orbbec Gemini 2, conectada e alinhada por D2C em M2.2/5.2/5.3), LiDAR (M3.1), chassi móvel.

**Software:**

- Saídas do M4 (três canais): `/perception/detections` (YOLO, `vision_msgs/Detection2DArray`), `/perception/tracks` (ByteTrack, com `id`), `/perception/semantic_mask` (19 classes, uint8) + `/perception/drivable_mask` (0/255, candidata a transitável);
- Mapa 3D: o mapa geométrico 3D do Nvblox da seção 5.3 (malha / ESDF / grade de ocupação);
- Ferramentas de projeção: Open3D / PCL, `tf2`, `cv_bridge`;
- O diretório de trabalho é `/home/seeed/workspace/ros2_bev`, e o nó semântico fica em `ros2_ws/src/semantic_map/`.

## 3. Pré-requisitos

- M4.1: o pipeline de detecção de objetos funciona, e `/perception/detections` é publicado continuamente;
- M4.2: o rastreamento de múltiplos objetos funciona, `/perception/tracks` é publicado continuamente e cada caixa tem um `id` estável;
- M4.3: ambas as saídas de segmentação semântica funcionam — `/perception/semantic_mask` (19 classes do Cityscapes, uint8, 0–18) e `/perception/drivable_mask` (uma máscara de áreas candidatas a transitáveis derivada de `drivable_class_ids`);
- M2.2: a câmera de profundidade e a imagem colorida estão alinhadas por D2C (registro); a imagem de profundidade e a imagem colorida têm a mesma resolução e `camera_info` consistente; a profundidade 16UC1 é lida em milímetros e deve ser dividida por 1000;
- M3.3: os parâmetros extrínsecos câmera→LiDAR→chassi são conhecidos;
- 5.3: o mapa geométrico 3D do Nvblox funciona, e a árvore TF (map→odom→base_link→camera_link) é contínua.

---

## 4. Leia primeiro: como um mapa geométrico difere de um mapa semântico

### 4.1 O mapa geométrico responde "Posso passar por aqui?", o mapa semântico responde "O que é isso?"

| Dimensão | Mapa geométrico (5.3) | Mapa semântico (esta aula) |
|-|-|-|
| Dados | Probabilidades de ocupação da grade, coordenadas da nuvem de pontos | Coordenadas + rótulos de categoria + confiança + ID (do objeto) |
| Pergunta típica | "Posso passar por aqui?" | "Aquilo é uma porta ou uma parede? Onde está a mesa?" |
| Uso subsequente | Planejamento de trajetórias, mapas de custo | Busca de objetos, consultas de posição espacial |
| Frequência de atualização | Camada estática de longo prazo, mudanças lentas | Camada estática com mudanças lentas + camada dinâmica em tempo real |

Ideia principal: **um mapa semântico não é outro mapa, mas uma camada semântica sobreposta ao mapa geométrico.** A camada geométrica determina onde é possível transitar, a camada semântica determina "o que é", e ambas compartilham o mesmo referencial de coordenadas, alinhado por TF.

### 4.2 Como os rótulos semânticos 2D chegam ao espaço 3D

A percepção por IA fornece informações no referencial de coordenadas da imagem: o YOLO fornece caixas em pixels, e a segmentação fornece máscaras de pixels. Para inseri-las no mapa, é necessária uma projeção em três etapas:

1. **Obter a profundidade**: para cada pixel (u, v) dentro da máscara/caixa, leia a distância d desse ponto na imagem de profundidade;
2. **Retroprojetar para o referencial de coordenadas da câmera**: use os parâmetros intrínsecos da câmera para recuperar o pixel como um ponto 3D: $X_c = (u - c_x) \cdot d / f_x$, e de forma semelhante para Y e Z;
3. **Transformar para o mapa via TF**: transforme o ponto ao longo de `camera_link → base_link → odom → map` para o referencial de coordenadas do mapa, posicionando-o na grade/nuvem de pontos correspondente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-2d-to-3d-projection.jpg" alt="Projection pipeline from 2D pixels to 3D map grids: read depth d → back-project to the camera frame with camera intrinsics → land on the map grid via TF" /></div>

A retroprojeção completa precisa de quatro parâmetros intrínsecos (de `camera_info`, já fornecidos pela calibração de M2.2): `fx, fy, cx, cy`. Para cada pixel válido `(u, v)` na imagem de profundidade com valor de profundidade `d` (em metros):

$$\begin{bmatrix} x_c \\ y_c \\ z_c \end{bmatrix} = \begin{bmatrix} (u - c_x)\,d / f_x \\ (v - c_y)\,d / f_y \\ d \end{bmatrix}$$

Em seguida, use TF para transformar o ponto do referencial da câmera para o mapa: $p_{map} = T_{map}^{camera} \cdot [x_c,\, y_c,\, z_c,\, 1]^\top$, em que `T` é consultado em tempo real com `tf2`. Três pontos práticos:

- A profundidade `d` é uma leitura 16UC1 em milímetros e deve primeiro ser convertida para metros com `d / 1000.0`; caso contrário, os pontos se concentram perto da câmera;
- Pixels com `d <= 0` ou além do alcance da câmera são ignorados diretamente (alcance oficial da Gemini 2: 0,15–10 m, alcance ideal: 0,2–5 m; uma faixa conservadora de 0,4–10 m é comumente usada em ambientes internos);
- A máscara e a imagem de profundidade devem ter a mesma resolução e o mesmo ponto principal; caso contrário, use `cv_bridge` + `image_proc` para alinhá-las primeiro.

O que mais costuma dar errado nesse pipeline não é a matemática, mas o **alinhamento**: se a máscara e a imagem de profundidade têm a mesma resolução, se os carimbos de data e hora vêm do mesmo quadro e se os parâmetros extrínsecos da câmera estão atualizados. Um desalinhamento em qualquer etapa desloca os rótulos como um todo — consulte a seção de solução de problemas.

### 4.3 Três granularidades semânticas para três tarefas subsequentes

| Granularidade | O que é | Para que serve |
|-|-|-|
| **Nuvem de pontos semântica** | Cada ponto contém um rótulo de categoria (solo verde, obstáculos vermelhos, pessoas amarelas) | Visualização, análise de áreas transitáveis |
| **Mapa em nível de objeto** | Cada objeto é um registro: ID, categoria, posição/caixa delimitadora 3D, confiança | Busca de objetos, localização para preensão |
| **Marcos semânticos espaciais** | Objetos persistentes (portas, mesas, eletrodomésticos) registrados como marcos nomeados | Consulta de posições por nome ou categoria, suporte a comandos de tarefas de alto nível |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-semantic-granularity.png" alt="Comparison of three semantic granularities: left is a semantic point cloud (colored by category), middle is an object-level map (3D bounding boxes), right is spatial semantic landmarks (topological nodes)" /></div>

### 4.4 Áreas estáticas, dinâmicas e transitáveis em três camadas

- **Objetos estáticos** (paredes, portas, mesas, cadeiras, eletrodomésticos): aparecem de forma estável ao longo de muitos quadros e são registrados no mapa semântico de longo prazo;
- **Objetos dinâmicos** (pedestres, carrinhos em movimento): uma camada em tempo real, **nunca registrada no mapa estático** — caso contrário, o mapa fica "contaminado" por pessoas e a próxima execução do mapeamento fica cheia de imagens fantasma;
- **Áreas transitáveis**: consomem diretamente `/perception/drivable_mask` de M4.3 (candidata a transitável, por padrão apenas a classe de via) e a projetam na camada navegável do mapa. Observe que se trata de uma "candidata a transitável", **não livre de colisões** — somente após a sobreposição com a camada geométrica de obstáculos da seção 5.3 ela é realmente transitável.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding/images/m5-4-three-layer-map.png" alt="Three-layer semantic map overlay: the bottom layer is the geometric Occupancy Grid, the middle layer is static semantic objects (table/door/obstacle), the top layer is dynamic pedestrians (yellow dashed outlines)" /></div>

**Resumo em uma frase:** a camada geométrica determina "posso passar", a camada semântica determina "o que é"; alvos dinâmicos ficam sempre na camada em tempo real, e o mapa estático contém apenas objetos persistentes.

---

## 5. Prática: da percepção ao mapa semântico

Em breve...


## Referências

1. [Documentação de transformação de coordenadas do ROS 2 TF2](https://index.ros.org/p/tf2/)
2. [ROS 2 cv_bridge: conversão de imagens e OpenCV](https://index.ros.org/p/cv_bridge/)
3. [ROS 2 message_filters: sincronização de tempo (ApproximateTimeSynchronizer)](https://index.ros.org/p/message_filters/)
4. [vision_msgs: Detection2DArray e outras definições de mensagens](https://index.ros.org/p/vision_msgs/)
5. [Driver ROS 2 da Orbbec (driver e tópicos da Gemini 2)](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Conjunto de dados Cityscapes: definições de rótulos das 19 classes de segmentação semântica](https://www.cityscapes-dataset.com/)
7. [Biblioteca de nuvens de pontos PCL](https://pointclouds.org/) / [Open3D](https://www.open3d.org/)
8. [NVIDIA Isaac ROS Nvblox: o mapa geométrico 3D de origem da seção 5.3](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes formas de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
