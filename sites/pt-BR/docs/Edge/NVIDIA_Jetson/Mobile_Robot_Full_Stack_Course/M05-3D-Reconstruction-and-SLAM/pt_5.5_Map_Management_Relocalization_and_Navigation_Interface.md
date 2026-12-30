---
title: "Gerenciamento de mapas, relocalização e interfaces de mapas de navegação no Jetson"
description: "Curso completo de robótica móvel: 5.5 Gerenciamento de mapas, relocalização e interfaces de mapas de navegação"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_map_management_relocalization_navigation_interface
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.5 Gerenciamento de mapas, relocalização e interfaces de mapas de navegação

Nas aulas anteriores, usamos o RTAB-Map para implementar SLAM RGB-D, construímos mapas geométricos 3D com o Nvblox e aprendemos a combinar a percepção por IA para construir mapas semânticos espaciais. Mas, em aplicações reais de robótica, geralmente o mapeamento só precisa ser feito uma vez, enquanto o robô precisa usar repetidamente o mapa existente. Por exemplo, depois que o robô é reiniciado, como ele sabe onde está no mapa? Como salvamos o mapa SLAM e o disponibilizamos para o sistema de navegação?

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-interface-overview.png" alt="RTAB-Map software interface: loop-closure image at top-left, odometry video stream at bottom-left, and the 3D map at top-right, showing how a robot explores the environment to build and optimize a map" /></div>

Esta aula aborda o salvamento e o carregamento de mapas, a relocalização e as interfaces de navegação. Usando o RTAB-Map e o ROS 2 Nav2, completamos no Jetson todo o fluxo, desde o mapeamento SLAM até a preparação do mapa de navegação.

---

## 1. Da construção ao uso do mapa

As aulas anteriores se concentraram principalmente em como o robô obtém informações do ambiente, enquanto esta aula aborda como essas informações são armazenadas a longo prazo e reutilizadas.

Um robô móvel real normalmente opera em duas etapas:

- **Mapeamento**: o robô explora o ambiente, estima seu próprio movimento e constrói e otimiza o mapa.
- **Localização**: o robô carrega um mapa existente e usa dados dos sensores em tempo real para determinar sua posição nesse mapa.

A principal diferença é que o mapeamento precisa expandir e atualizar continuamente o mapa, enquanto a localização usa principalmente o mapa existente para calcular a pose atual.

No ROS 2, diferentes mapas resolvem diferentes problemas:

| Tipo de mapa | Conteúdo principal | Uso típico |
| - | - | - |
| Banco de dados SLAM | Quadros-chave, características, grafo de poses, restrições | Fechamento de loop e relocalização |
| Mapa geométrico 3D | Nuvens de pontos, voxels, TSDF, ESDF | Compreensão de cenas 3D e desvio de obstáculos |
| Mapa semântico | Categorias de objetos, posições e relações espaciais | Consultas semânticas e navegação até alvos |
| Grade de ocupação 2D | Regiões livres, ocupadas e desconhecidas | Planejamento de trajetórias do Nav2 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-types-comparison.png" alt="Comparison of four map types — SLAM database, 3D geometric map, semantic map and 2D occupancy grid — and their roles in robot applications" /></div>

Esses mapas não são mutuamente exclusivos. Por exemplo, o banco de dados do RTAB-Map é usado para relocalização visual, enquanto a grade de ocupação 2D informa ao Nav2 quais regiões são transitáveis.

---

## 2. De um mapa SLAM a um sistema de navegação

Nas aulas anteriores, usamos o RTAB-Map para construir um mapa do ambiente. Mas ter um mapa, por si só, não permite a navegação autônoma.

Por exemplo, para se deslocar da entrada de um escritório até uma sala de reuniões, o robô precisa de duas informações:

- **Mapa do ambiente**: por onde ele pode passar e onde estão os obstáculos?
- **Posição do robô**: onde ele está localizado atualmente no mapa?

O sistema de navegação precisa combinar essas duas informações para planejar uma trajetória de movimento.

### 2.1 O mapa de grade de ocupação 2D

Os mapas SLAM apresentados anteriormente contêm trajetórias de movimento, quadros-chave e informações espaciais 3D. Mas, para um robô que se desloca em terreno plano, o planejamento de trajetórias geralmente precisa apenas de informações 2D do ambiente. Por isso, os sistemas de navegação ROS 2 normalmente usam uma grade de ocupação para representar o ambiente. A grade de ocupação divide o ambiente em células regulares, cada uma representando o estado de ocupação da região correspondente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-occupancy-grid-map.png" alt="ROS 2 navigation Occupancy Grid map: white is free space, dark gray is occupied, light gray is unknown, and the blue circle marks the robot position" /></div>

No ROS 2, a grade de ocupação usa o tipo de mensagem `nav_msgs/msg/OccupancyGrid`. Os principais estados de ocupação são: `0` = livre, `100` = ocupado, `-1` = desconhecido.

O mapa também inclui resolução, dimensões e origem. Por exemplo, com uma resolução de `0.05 m/cell`, cada célula corresponde a uma área de 5 cm × 5 cm no mundo real. O RTAB-Map pode converter o resultado do mapeamento em uma grade de ocupação 2D para navegação posterior com o Nav2. A grade de ocupação responde à pergunta "por onde posso passar?", mas o robô ainda precisa saber onde está no mapa.

### 2.2 Referenciais do mapa, da odometria e do robô

O sistema de navegação precisa associar a posição do robô em tempo real ao mapa. O ROS 2 usa o TF2 para gerenciar transformações entre diferentes referenciais de coordenadas.

Em um sistema de navegação, os três referenciais mais importantes são:

- `map`: o referencial global do mapa, que representa a posição do robô no mapa construído.
- `odom`: o referencial local de odometria, que fornece uma estimativa contínua do movimento sujeita a desvios graduais.
- `base_link`: o referencial do corpo do robô, geralmente definido no chassi.

A pose do robô no mapa pode ser obtida por meio da seguinte transformação:

$$T_{\mathrm{map}}^{\mathrm{base}} = T_{\mathrm{map}}^{\mathrm{odom}} \, T_{\mathrm{odom}}^{\mathrm{base}}$$

Onde:

- $T_{\mathrm{map}}^{\mathrm{odom}}$ é fornecida pela localização global e corrige o desvio acumulado da odometria.
- $T_{\mathrm{odom}}^{\mathrm{base}}$ é fornecida pelo sistema de odometria e reflete o movimento contínuo do robô.

Depois de reiniciar, o robô pode carregar um banco de dados existente do RTAB-Map e comparar a imagem atual da câmera com quadros-chave anteriores para recuperar sua posição no mapa. Esse processo é chamado de **relocalização**.

### 2.3 Como o mapa e a localização são usados pelo Nav2?

Com a grade de ocupação e a pose do robô no mapa, o Nav2 pode combiná-las com uma posição de destino para planejar uma trajetória.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-nav2-pipeline.png" alt="Nav2 navigation pipeline: three inputs — Occupancy Grid, TF2 robot pose and Goal Pose — feed the Nav2 Path Planning module, whose output feeds Path Following and Motion Control" /></div>

Nesse ponto, a relação entre mapa e localização está estabelecida: a grade de ocupação informa ao robô "por onde ele pode passar", o TF2 e a relocalização informam "onde ele está", e o Nav2 planeja "como se deslocar".

Em seguida, carregaremos no Jetson o banco de dados do RTAB-Map salvo anteriormente, verificaremos a relocalização e exportaremos o mapa como um mapa de navegação 2D compatível com o Nav2.

---

## 3. Prática no Jetson: carregamento de mapas e relocalização

Na M5.2, já usamos a Orbbec Gemini 2 e o RTAB-Map para realizar SLAM RGB-D e salvamos o resultado do mapeamento em um banco de dados.

Esta aula parte do mapa existente e realiza três tarefas:

1. **Carregar o mapa**: recuperar as informações do ambiente construídas anteriormente.
2. **Relocalizar**: usar imagens da câmera em tempo real para recuperar a posição do robô no mapa.
3. **Exportar o mapa de navegação**: converter o mapa SLAM em um formato 2D compatível com o Nav2.

### 3.1 Preparação

Este experimento reutiliza o ambiente de software e hardware da M5.2. Instale os componentes de gerenciamento de mapas no ambiente básico da M5.2:

```bash
sudo apt update
sudo apt install -y ros-humble-nav2-map-server ros-humble-rviz2
```

Verifique o banco de dados salvo na M5.2:

```bash
ls -lh ~/slam_maps/m5_2_gemini2.db
```

Para preservar os dados originais, crie uma cópia para o experimento:

```bash
mkdir -p ~/slam_maps/m5_5
cp ~/slam_maps/m5_2_gemini2.db ~/slam_maps/m5_5/localization.db
```

### 3.2 Iniciar a câmera RGB-D

No terminal 1, inicie a Gemini 2:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch orbbec_camera gemini2.launch.py \
  enable_color:=true \
  enable_depth:=true \
  depth_registration:=true \
  align_mode:=HW \
  enable_frame_sync:=true \
  depth_colorizer_mode:=none \
  enable_point_cloud:=false \
  enable_ir:=false
```

Verifique se a câmera está publicando dados normalmente:

```bash
ros2 topic hz /camera/color/image_raw
ros2 topic hz /camera/depth/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-camera-topic-hz.png" alt="Terminal output checking the publish rates of the Gemini 2 color and depth topics" /></div>

### 3.3 Carregar o mapa e iniciar a relocalização

No terminal 2, inicie o RTAB-Map no modo de localização:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
  localization:=true \
  visual_odometry:=true \
  depth:=true \
  frame_id:=camera_link \
  vo_frame_id:=odom \
  odom_topic:=/odom \
  rgb_topic:=/camera/color/image_raw \
  depth_topic:=/camera/depth/image_raw \
  camera_info_topic:=/camera/color/camera_info \
  approx_sync:=true \
  qos:=2 \
  publish_tf_odom:=true \
  publish_tf_map:=true \
  database_path:=$HOME/slam_maps/m5_5/localization.db \
  rtabmap_viz:=true \
  rviz:=false
```

Em comparação com o comando de mapeamento em M5.2, a principal alteração é `localization:=true`. Esse parâmetro coloca o RTAB-Map no modo de localização, no qual ele faz a correspondência com o mapa existente em vez de continuar o mapeamento incremental normal.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-rtabmap-localization-mode.png" alt="RTAB-Map running in localization mode: it loads the existing database and waits for the current image to match a historical keyframe" /></div>

### 3.4 Verificar a relocalização

Após iniciar o RTAB-Map, mova a câmera para as áreas registradas em M5.2 e altere lentamente o ponto de vista.

Quando a imagem atual corresponde a um quadro-chave anterior, o RTAB-Map recupera a pose da câmera no mapa.

No terminal 3, inspecione o TF:

```bash
ros2 run tf2_ros tf2_echo map camera_link
```

Sugerimos verificar especialmente os seguintes pontos:

- Se o mapa existente foi carregado com sucesso.
- Se a imagem atual corresponde ao ambiente registrado anteriormente.
- Se é possível consultar `map → camera_link` para obter uma transformação válida cuja posição corresponda ao ambiente real.

> Observação: uma consulta TF bem-sucedida não garante que a relocalização tenha sido bem-sucedida. O status da correspondência e o resultado do alinhamento do mapa no RTAB-Map também devem ser inspecionados. Após a aprovação nas verificações acima, o robô terá demonstrado a capacidade de recuperar sua posição usando um mapa anterior.

---

## 4. Exportar um mapa de navegação 2D

O banco de dados do RTAB-Map é adequado para armazenar quadros-chave e informações de SLAM, mas o Nav2 normalmente precisa de uma grade de ocupação 2D como mapa de navegação estático.

A próxima etapa é salvar o mapa de grade 2D produzido pelo RTAB-Map como um arquivo padrão.

### 4.1 Exportar a grade de ocupação

Mantenha o RTAB-Map em execução e verifique o tópico do mapa 2D:

```bash
ros2 topic list -t | grep OccupancyGrid
```

Na configuração padrão do RTAB-Map neste tutorial, o tópico do mapa geralmente é `/rtabmap/map`; consulte a saída real.

Verifique os dados do mapa:

```bash
ros2 topic echo /rtabmap/map --once --field info
```

Após confirmar que o mapa está sendo publicado, execute:

```bash
mkdir -p ~/slam_maps/m5_5/nav2

ros2 run nav2_map_server map_saver_cli \
  -t /rtabmap/map \
  -f $HOME/slam_maps/m5_5/nav2/office_map
```

Se o tópico real do mapa for `/map`, substitua `-t` por `/map`.

### 4.2 Inspecionar o resultado da exportação

Após salvar com sucesso, a estrutura do diretório será:

```text
~/slam_maps/m5_5/nav2/
├── office_map.pgm
└── office_map.yaml
```

Os dois arquivos têm finalidades diferentes:

| Arquivo | Finalidade |
| - | - |
| `office_map.pgm` | Armazena a imagem da grade de ocupação 2D |
| `office_map.yaml` | Descreve a resolução, a origem e os limites de ocupação do mapa |

Visualize a configuração YAML:

```bash
cat ~/slam_maps/m5_5/nav2/office_map.yaml
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-yaml-config.png" alt="Example office_map.yaml configuration: fields such as resolution, origin and image" /></div>

Os campos mais importantes são:

- `resolution`: a distância real representada por cada pixel.
- `origin`: a pose da origem do mapa no referencial `map`.
- `image`: o arquivo de imagem do mapa.

Neste ponto, convertemos o resultado do mapeamento SLAM em um arquivo de mapa que o Nav2 pode carregar.

> Se a grade 2D não for gerada com sucesso, verifique se a geração da grade de ocupação está habilitada no RTAB-Map e se o banco de dados anterior contém os dados de mapa necessários.

---

## 5. Carregar e verificar o mapa com o Nav2

Com o mapa de navegação 2D obtido, podemos carregá-lo pelo servidor de mapas do Nav2 e inspecionar o resultado no RViz2.

Esta lição apenas verifica a interface do mapa; ela não inicia o planejamento completo de trajetórias nem o controle do chassi.

### 5.1 Iniciar o servidor de mapas

Primeiro, interrompa o nó do RTAB-Map da seção anterior para evitar que dois nós publiquem em `/map` ao mesmo tempo.

Terminal 1:

```bash
source /opt/ros/humble/setup.bash

ros2 run nav2_map_server map_server \
  --ros-args \
  -p yaml_filename:=$HOME/slam_maps/m5_5/nav2/office_map.yaml
```

O servidor de mapas é um nó de ciclo de vida do ROS 2 e deve ser ativado após sua inicialização.

No terminal 2, execute:

```bash
ros2 lifecycle set /map_server configure
ros2 lifecycle set /map_server activate
```

Verifique o estado do nó:

```bash
ros2 lifecycle get /map_server
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface/images/m5-5-map-server-lifecycle.png" alt="Nav2 Map Server lifecycle node: output of the configure / activate state query" /></div>

Após a ativação, o servidor de mapas publica os dados do mapa no tópico `/map`.

### 5.2 Visualizar o mapa no RViz2

Inicie o RViz2:

```bash
rviz2
```

Faça as seguintes configurações:

1. Defina `Fixed Frame` como `map`.
2. Clique em Add → Map.
3. Defina Topic como `/map`.

Se o RViz2 conseguir exibir o contorno do mapa, as paredes e o espaço livre, o servidor de mapas terá carregado o mapa com sucesso.

---

## 6. Resumo

Esta lição apresentou os princípios básicos de gerenciamento de mapas e relocalização e usou o RTAB-Map e o Nav2 para carregar o mapa, relocalizar o robô e exportar e verificar o mapa de navegação 2D. Ao longo de M5, dominamos o fluxo completo, desde a estimativa de movimento, o mapeamento SLAM e a reconstrução de cenas 3D até o salvamento e a reutilização de mapas. Neste ponto, o robô pode tanto construir um mapa do ambiente quanto determinar sua própria posição usando um mapa existente.

---

## Referências

1. [Documentação do RTAB-Map: modo de localização](https://rtabmap.readthedocs.io/en/latest/localization.html)
2. [ROS 2 nav2_map_server](https://docs.nav2.org/configuration/packages/configuring-map-server.html)
3. [Definição da mensagem nav_msgs/OccupancyGrid do ROS 2](https://docs.ros.org/en/humble/p/nav_msgs/interfaces/msg/OccupancyGrid.html)
4. [Transformações de coordenadas TF2 do ROS 2](https://docs.ros.org/en/humble/concepts/intermediate/tf2.html)
5. [Driver OrbbecSDK_ROS2](https://github.com/orbbec/OrbbecSDK_ROS2)
6. [Documentação do Nav2](https://docs.nav2.org/)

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
