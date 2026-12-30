---
title: "Mapeamento geométrico 3D no Jetson: da nuvem de pontos à reconstrução densa"
description: "Curso full-stack de robótica móvel: 5.3 Mapeamento geométrico 3D: da nuvem de pontos à reconstrução densa"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_d_geometric_mapping_point_cloud
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.3 Mapeamento geométrico 3D: da nuvem de pontos à reconstrução densa

Na aula anterior, usamos o RTAB-Map para implementar SLAM RGB-D, realizando a estimativa de movimento do robô, o fechamento de laço e a otimização global do mapa. No entanto, para a navegação autônoma e a manipulação com braços robóticos, conhecer a própria posição não é suficiente. O robô também precisa entender **quais espaços estão ocupados por obstáculos, a que distância eles estão e como usar essas informações para planejar movimentos.** Para isso, precisamos combinar os dados de profundidade capturados por uma câmera RGB-D com as informações de pose fornecidas pelo SLAM para construir um mapa 3D que descreva a estrutura geométrica do ambiente e as distâncias até os obstáculos.

Esta aula parte da nuvem de pontos 3D, apresenta os fundamentos de **voxel, TSDF, ESDF e malha** e usa o **Isaac ROS Nvblox** para implementar o mapeamento 3D acelerado por GPU no Jetson.

---

## 1. Dos mapas SLAM aos mapas geométricos 3D

**Mapa SLAM:** Um exemplo de mapa do RTAB-Map com trajetória otimizada, com foco nas poses do robô e na consistência global do mapa.

**Mapa geométrico 3D:** Um exemplo de visualização da superfície 3D e do campo de distâncias do Nvblox no RViz, com foco na forma do ambiente e nas distâncias até os obstáculos.

O sistema SLAM estudado anteriormente resolve principalmente problemas de localização e consistência do mapa, enquanto o mapeamento geométrico desta aula também descreve as formas e a distribuição espacial dos objetos no ambiente. A relação entre os dois pode ser resumida da seguinte forma:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-rgbd-to-3d-map-pipeline.png" alt="The complete pipeline from an RGB-D camera to a 3D geometric map: SLAM pose + depth fusion → TSDF → Mesh / ESDF" /></div>

Nesse fluxo, o RTAB-Map fornece as poses espaciais, enquanto o Nvblox constrói o mapa geométrico a partir dos dados de profundidade e das poses. Eles não substituem um ao outro; cada um desempenha tarefas diferentes.

---

## 2. Principais representações de mapas espaciais 3D

### 2.1 Nuvens de pontos esparsas e densas

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-sparse-vs-dense-pointcloud.png" alt="Comparison of sparse and dense point clouds: differences in density, coverage and geometric detail" /></div>

Uma nuvem de pontos é a representação geométrica 3D mais intuitiva. Cada ponto geralmente contém coordenadas XYZ e também pode conter informações de cor RGB.

| | Nuvem de pontos esparsa | Nuvem de pontos densa |
|-|-|-|
| Fonte de dados | Pontos de características da imagem | Grande quantidade de pixels com profundidade válida |
| Densidade de pontos | Baixa | Alta |
| Uso principal | Localização SLAM e correspondência de características | Reconstrução do espaço 3D |
| Detalhes geométricos | Incompletos | Relativamente ricos |

Por exemplo, uma imagem de profundidade de 640×480 contém 307.200 pixels. Se todos os pixels tiverem profundidades válidas, teoricamente será possível retroprojetar até cerca de 307 mil pontos 3D. No entanto, uma nuvem de pontos é apenas um conjunto de coordenadas discretas. Para que o robô realize verificações de colisão e cálculos de distância até obstáculos de forma eficiente, é necessária uma representação espacial mais estruturada.

### 2.2 Voxel: dividindo o espaço 3D em pequenos cubos

> Figura: um exemplo de voxelização do espaço 3D. O espaço é discretizado em muitos cubos pequenos, e cada voxel pode armazenar informações do mapa local.

Um voxel pode ser entendido como uma versão 3D de um pixel. Uma imagem 2D é composta por pixels, enquanto um mapa de voxels 3D é composto por pequenos cubos com volume. Cada voxel pode registrar o estado de ocupação, a distância, a cor ou informações semânticas. A resolução dos voxels determina tanto os detalhes geométricos do mapa quanto seu consumo de recursos. À medida que a resolução dos voxels aumenta, o volume teórico de dados cresce rapidamente. Portanto, é necessário equilibrar a precisão do mapa e os recursos computacionais da GPU do Jetson.

### 2.3 Três mapas fundamentais: ocupação, TSDF e ESDF

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-occupancy-tsdf-esdf.png" alt="Comparison of three map representations: Occupancy, TSDF and ESDF" /></div>

**Grade de ocupação: onde estão os obstáculos?**

Cada célula da grade ou voxel registra um estado livre, ocupado ou desconhecido e é adequado para avaliar se um espaço pode ser percorrido.

**TSDF: onde está a superfície do objeto?**

O TSDF (campo de distância com sinal truncado) descreve principalmente distâncias com sinal próximas à superfície do objeto e combina várias observações de profundidade. Na figura acima, a linha tracejada preta representa a superfície do objeto, e as células da grade ao redor usam valores de distância com sinal para representar o espaço em ambos os lados da superfície.

**ESDF: qual é a distância até um obstáculo?**

O ESDF (campo de distância euclidiana com sinal) descreve a distância euclidiana de uma posição no espaço até a superfície do obstáculo mais próximo.

A principal diferença entre TSDF e ESDF: as distâncias do TSDF são representadas principalmente em uma região truncada e finita ao redor da superfície do objeto, tornando-o mais adequado para a reconstrução de superfícies; o ESDF se concentra na distância de uma posição espacial até o obstáculo mais próximo, tornando-o mais adequado para consultas de distância de segurança e planejamento de movimento.

### 2.4 Malha: reconstruindo o espaço 3D como uma superfície contínua

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-reconstruction.png" alt="Nvblox 3D space reconstruction result: the Mesh surface extracted from TSDF" /></div>

*Fonte da imagem: https://forums.developer.nvidia.com/t/isaac-ros-nvblox-2-1-with-live-realsense-camera/346703*

O TSDF e o ESDF apresentados acima são representações de campos de distância baseadas em voxels. No entanto, se quisermos exibir uma sala 3D completa na tela, apenas exibir voxels geralmente não é a abordagem mais intuitiva. Por isso, podemos extrair uma malha de triângulos do TSDF.

Um algoritmo comum de extração de superfícies é o Marching Cubes. Ele encontra as posições de cruzamento por zero da superfície a partir dos valores de distância dos voxels ao redor e constrói triângulos. Dessa forma, o robô pode obter um modelo geométrico 3D de superfície mais intuitivo.

---

## 3. Isaac ROS Nvblox: mapeamento 3D acelerado por GPU no Jetson

Nas seções anteriores, conhecemos representações de mapas 3D, como nuvens de pontos, voxels, TSDF, ESDF e malhas. Entre elas, o TSDF pode combinar observações de profundidade e reconstruir superfícies de objetos, enquanto o ESDF pode fornecer informações sobre a distância entre o robô e os obstáculos. Então, como aplicamos essas teorias a um sistema robótico real?

Em M5.2, já obtivemos poses da câmera em tempo real com o RTAB-Map. Em seguida, combinando as imagens de profundidade capturadas pela câmera RGB-D, podemos integrar observações espaciais de diferentes pontos de vista em um mapa 3D unificado.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-core-workflow.png" alt="Isaac ROS Nvblox core workflow: perception → SLAM/localization → GPU 3D geometric mapping → outputs" /></div>

Para implementar esse processo, esta aula usa o NVIDIA Isaac ROS Nvblox. Ele pode aproveitar a GPU do Jetson para acelerar a fusão de dados de profundidade, as atualizações do mapa TSDF, a reconstrução de malhas e o cálculo do ESDF, levando o robô da estimativa de trajetória ao mapeamento espacial 3D em tempo real.

### 3.1 O fluxo de trabalho principal do Nvblox

O Isaac ROS Nvblox é um componente fornecido pela NVIDIA para reconstrução 3D e cálculo de mapas espaciais para robôs. Ele recebe imagens de profundidade, parâmetros intrínsecos da câmera e informações de pose, atualiza o mapa 3D com a GPU e fornece tanto a visualização de malhas quanto mapas de distância ESDF.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-warehouse-mapping.png" alt="Nvblox 3D mapping result: warehouse environment reconstruction, color image and depth mask image" /></div>

Relação com o RTAB-Map da aula anterior: o RTAB-Map pode corrigir a trajetória histórica por meio do fechamento de laço, mas, quando o Nvblox realiza a fusão incremental em tempo real, ele não reconstrói automaticamente o mapa TSDF já integrado a partir das novas poses históricas. Portanto, o experimento abaixo usa primeiro o referencial de coordenadas contínuo `odom` como referencial de mapeamento do Nvblox para verificar a reconstrução 3D local em tempo real. A reintegração e a manutenção de longo prazo de mapas globais em grande escala ficam como temas para pesquisas futuras.

---

## 4. Prática: reconstrução de malha 3D em tempo real com Nvblox

### 4.1 Verificando o ambiente básico

Primeiro, confirme no host Jetson se o ROS 2 e o RTAB-Map estão disponíveis:

```bash
source /opt/ros/humble/setup.bash

echo $ROS_DISTRO
ros2 pkg prefix rtabmap_launch
ros2 pkg prefix rtabmap_odom
ros2 pkg prefix orbbec_camera
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-ros2-env-check.png" alt="Checking the ROS 2 and RTAB-Map package paths in a terminal" /></div>

Se todos os pacotes puderem ser localizados, o ambiente atenderá aos requisitos dos experimentos posteriores. Caso contrário, consulte o conteúdo anterior para configurar o ambiente de execução do software.

### 4.2 Instalando o Isaac ROS Nvblox

Prepare o espaço de trabalho no dispositivo Jetson:

```bash
mkdir -p ~/workspaces/isaac_ros-dev/src
cd ~/workspaces/isaac_ros-dev/src

git clone -b release-3.2 https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common.git
cd ~/workspaces/isaac_ros-dev
./src/isaac_ros_common/scripts/run_dev.sh
```

> Se o seu dispositivo Jetson não tiver o Docker, consulte o [Guia para iniciantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.7-Docker/README.md) para instalar o Docker.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-isaac-ros-container.png" alt="Isaac ROS development container creation: image pull and container startup logs" /></div>

Instale o Nvblox dentro do contêiner:

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-isaac-ros-nvblox
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-pkg-prefix.png" alt="Querying the Nvblox package path inside the container" /></div>

### 4.3 Iniciando a câmera e o SLAM

Esta etapa requer quatro terminais, formando a seguinte estrutura de execução:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-four-terminal-architecture.png" alt="Four-terminal runtime structure: the Gemini 2 camera and RTAB-Map SLAM feed the Nvblox container, which outputs RViz / Mesh / ESDF" /></div>

**Terminal 1: inicie a Orbbec Gemini 2**

Execute no host Jetson:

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

Verifique os dados da câmera:

```bash
ros2 topic list | grep camera
ros2 topic hz /camera/depth/image_raw
ros2 topic echo /camera/depth/image_raw --once --field header
ros2 topic echo /camera/depth/image_raw --once --field encoding
```

O Nvblox oferece suporte a profundidade em ponto flutuante em metros, bem como a imagens de profundidade de 16 bits no formato OpenNI em milímetros. Porém, o CameraInfo correspondente deve conter os parâmetros intrínsecos corretos da câmera.

**Terminal 2: inicie o RTAB-Map**

Siga a configuração de SLAM da seção M5.2 e desative as janelas de visualização:

```bash
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash

ros2 launch rtabmap_launch rtabmap.launch.py \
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
    database_path:=$HOME/slam_maps/m5_3_gemini2.db \
    rtabmap_viz:=false \
    rviz:=false
```

Verifique o TF:

```bash
ros2 run tf2_ros tf2_echo \
  odom camera_link
```

Você também precisa confirmar que o referencial óptico correspondente ao `header.frame_id` da imagem de profundidade pode ser transformado em `odom` por meio do TF.

### 4.4 Configurando a interface entre o Gemini 2 e o Nvblox

A NVIDIA fornece oficialmente exemplos como RealSense e Isaac Sim, mas esta lição usa o Gemini 2, portanto é necessário configurar um mapeamento personalizado de tópicos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-gemini2-nvblox-interface.png" alt="Gemini 2 and Nvblox interface configuration: depth image, CameraInfo and TF/pose feed into Nvblox" /></div>

Primeiro, crie o diretório de inicialização:

```bash
mkdir -p ~/workspaces/isaac_ros-dev/m5_3_launch
```

Em seguida, crie `gemini2_nvblox.launch.py` com o seguinte exemplo de configuração:

```python
from launch import LaunchDescription
from launch_ros.actions import ComposableNodeContainer
from launch_ros.descriptions import ComposableNode


def generate_launch_description():

    nvblox = ComposableNode(
        package='nvblox_ros',
        plugin='nvblox::NvbloxNode',
        name='nvblox_node',

        remappings=[
            ('camera_0/depth/image',
             '/camera/depth/image_raw'),

            ('camera_0/depth/camera_info',
             '/camera/depth/camera_info'),

            ('camera_0/color/image',
             '/camera/color/image_raw'),

            ('camera_0/color/camera_info',
             '/camera/color/camera_info'),
        ],

        parameters=[{
            'global_frame': 'odom',
            'num_cameras': 1,
            'voxel_size': 0.05,
            'mapping_type': 'static_tsdf',
            'esdf_mode': '2d',

            'use_depth': True,
            'use_color': True,
            'use_lidar': False,

            'use_tf_transforms': True,
            'use_topic_transforms': False,
            'input_qos': 'SENSOR_DATA',

            'map_clearing_frame_id': 'camera_link',
            'map_clearing_radius_m': 0.0,

            'esdf_slice_bounds_visualization_attachment_frame_id':
                'camera_link',

            'static_mapper.esdf_slice_min_height': 0.0,
            'static_mapper.esdf_slice_max_height': 1.2,
            'static_mapper.esdf_slice_height': 0.5,
        }]
    )

    container = ComposableNodeContainer(
        name='nvblox_container',
        namespace='',
        package='rclcpp_components',
        executable='component_container_mt',
        composable_node_descriptions=[nvblox],
        output='screen'
    )

    return LaunchDescription([container])
```

Entre eles, os principais parâmetros são:

| Parâmetro | Significado |
|-|-|
| `global_frame` | O referencial do mapa 3D |
| `voxel_size` | Comprimento da aresta do voxel, 5 cm neste exemplo |
| `mapping_type` | Mapeamento TSDF estático |
| `esdf_mode` | Fatia de distância ESDF 2D |
| `use_tf_transforms` | Obtém poses por meio do TF |
| `map_clearing_radius_m` | 0 desativa a limpeza do mapa baseada em raio |

Os nomes e significados dos parâmetros podem ser encontrados na documentação oficial da NVIDIA sobre [parâmetros do Nvblox ROS](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/isaac_ros_nvblox/api/parameters.html).

Há dois pontos que precisam ser verificados por meio de testes reais.

Primeiro, a imagem de profundidade alinhada do Gemini 2 deve corresponder ao CameraInfo fornecido ao Nvblox. Se a imagem de profundidade publicada pelo driver estiver alinhada ao referencial RGB, o CameraInfo deverá ser verificado em relação ao tamanho real da imagem, aos parâmetros intrínsecos e ao frame_id; não reutilize os parâmetros intrínsecos originais de profundidade sem verificá-los.

Segundo, o ESDF 2D é fatiado por padrão ao longo do eixo de altura do referencial do mapa. Se o eixo Z de `odom` não estiver corretamente alinhado à direção vertical real, a fatia de distância poderá não corresponder ao plano horizontal real do solo. A orientação da câmera e a definição das coordenadas devem ser confirmadas antes de usá-la para desviar de obstáculos reais.

> Este arquivo de inicialização personalizado é um exemplo de adaptação para o Gemini 2, criado com base na interface oficial, e ainda não foi verificado em um ambiente real com J501 + Gemini 2.

### 4.5 Iniciando o Nvblox

**Terminal 3: acesse o contêiner Isaac ROS no host Jetson**

```bash
cd ~/workspaces/isaac_ros-dev

./src/isaac_ros_common/scripts/run_dev.sh
```

Dentro do contêiner, execute:

```bash
source /opt/ros/humble/setup.bash

ros2 launch /workspaces/isaac_ros-dev/m5_3_launch/gemini2_nvblox.launch.py
```

Se o nó iniciar com sucesso, verifique se ele consegue se inscrever nos dados RGB-D:

```bash
ros2 node list
ros2 topic info /camera/depth/image_raw -v
ros2 topic list | grep nvblox
```

Em condições normais, aparecem tópicos de malha e ESDF relacionados ao Nvblox.

Observação: como a câmera e o RTAB-Map são executados no host enquanto o Nvblox é executado em um contêiner Docker, ambos devem conseguir se comunicar por meio do ROS 2 DDS. Se o contêiner não conseguir descobrir os tópicos da câmera, verifique o ROS_DOMAIN_ID, o modo de rede e a configuração do DDS.

### 4.6 Observando a reconstrução 3D no RViz

**Terminal 4: inicie o RViz2 no Jetson**

```bash
source /opt/ros/jazzy/setup.bash
rviz2
```

Em seguida, configure o conteúdo de visualização na janela do RViz.

**Global Options → Fixed Frame: `odom`**

**Add → By display type → nvblox_rviz_plugin → NvbloxMesh**

**Topic: `/nvblox_node/mesh`**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-mesh-rviz-config.png" alt="Configuring the NvbloxMesh display in RViz: Fixed Frame and Topic settings" /></div>

Em condições normais, assim que o Nvblox recebe a imagem de profundidade e uma pose válida da câmera, a superfície 3D do ambiente aparece no RViz. Abaixo está o resultado que obtivemos ao executá-lo em um Jetson AGX Thor:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-rviz-mesh-result.png" alt="Real-time Nvblox 3D Mesh reconstruction result on the Jetson AGX Thor" /></div>

Já vimos a forma 3D dos objetos por meio da malha. Em seguida, vamos observar a ESDF mais detalhadamente para verificar se o mapa geométrico 3D pode fornecer informações sobre a distância até os obstáculos.

De volta ao RViz, com a malha já adicionada, clique em `Add` e adicione uma visualização `PointCloud2`. Defina o tópico como:

```bash
/nvblox_node/static_esdf_pointcloud
```

Sugerimos desativar temporariamente `NvbloxMesh` e exibir apenas a ESDF, para que os dois mapas possam ser distinguidos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction/images/m5-3-nvblox-esdf-rviz.png" alt="Mesh and ESDF overlaid in RViz: comparison of surface and distance information" /></div>

Aqui podemos observar que a malha representa as superfícies dos obstáculos, enquanto a ESDF representa a distância do robô até os obstáculos.

---

## 5. Resumo

Nesta aula, partindo de dados de profundidade RGB-D, apresentamos representações de mapas 3D, como nuvens de pontos, voxel, grade de ocupação, TSDF, ESDF e malha, e usamos o Isaac ROS Nvblox para implementar a reconstrução geométrica 3D em tempo real no Jetson.

Neste experimento, executamos o Nvblox com sucesso em um Jetson AGX Thor e observamos uma malha 3D em tempo real no RViz. Em seguida, ao verificar a relação entre o movimento da câmera e o mapa, as distâncias da ESDF e a exportação do mapa, podemos analisar mais detalhadamente a integridade e os resultados do fluxo de mapeamento 3D. Do ponto de vista da representação do mapa, a TSDF é usada principalmente para a fusão de dados de profundidade e a reconstrução de superfícies, a malha representa de forma intuitiva a geometria 3D do ambiente e a ESDF fornece a distância até o obstáculo mais próximo, estabelecendo a base para evitar obstáculos e planejar movimentos. Nesse ponto, o robô não apenas consegue estimar seu próprio movimento, mas também descrever a estrutura espacial 3D ao seu redor.

---

## Referências

1. [Documentação do NVIDIA Isaac ROS Nvblox](https://nvidia-isaac-ros.github.io/v/release-3.2/repositories_and_packages/isaac_ros_nvblox/index.html)
2. [OrbbecSDK_ROS2](https://github.com/orbbec/OrbbecSDK_ROS2)
3. [Robbyant/lingbot-map](https://github.com/robbyant/lingbot-map)
4. [Wiki da Seeed: deploy_nvblox_jetson_agx_orin](https://wiki.seeedstudio.com/pt-br/deploy_nvblox_jetson_agx_orin)

---

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
