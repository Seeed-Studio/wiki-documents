---
title: "Fundamentos de câmeras de profundidade e percepção visual 3D no Jetson"
description: "Curso completo de robótica móvel: 2.2 Câmeras de profundidade e percepção visual 3D"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_depth_cameras_d_visual_perception
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 2.2 Câmeras de profundidade e percepção visual 3D

### Objetivos do curso

Ao concluir esta seção, você será capaz de usar uma câmera de profundidade como entrada para percepção 3D: primeiro, avaliar qual tecnologia de profundidade é adequada a cada cenário; depois, iniciar o driver oficial do ROS 2 para obter dados RGB-D alinhados e nuvens de pontos coloridas, entender como um pixel de profundidade se transforma em um ponto 3D por meio de transformações de coordenadas e verificar os resultados com o RViz2. Após concluir as partes obrigatórias, você também poderá se desafiar com um nó de nuvem de pontos sincronizado escrito manualmente, visualização com Open3D e filtragem de profundidade.

| Etapa | O que fazer | Resultado verificável |
| --- | --- | --- |
| Conectar | Iniciar a Gemini 2 com o driver oficial do ROS 2 | Os tópicos RGB, de profundidade e CameraInfo aparecem |
| Alinhar | Ativar o registro da profundidade com a imagem colorida | As bordas de profundidade coincidem com a imagem colorida |
| Nuvem de pontos | Ativar a nuvem de pontos colorida oficial e inspecioná-la no RViz2 | O referencial de coordenadas, as cores e a forma da nuvem de pontos estão corretos |
| Avançado | Entender a retroprojeção, a sincronização e a filtragem | Você consegue explicar e modificar seu próprio nó de nuvem de pontos |

### Lista de hardware

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/X4rubDsSdogV0hxOxH0cUOpCnif.png" alt="Orbbec Gemini 2" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/WDPJbqqEAo80bExmNa1cx4gXnyb.png" alt="reComputer Robotics J5012" /> |
| --- | --- |
| [Orbbec Gemini 2](https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html) | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |

- Câmera de profundidade: Orbbec Gemini 2 (interface USB3, tecnologia de profundidade estéreo com infravermelho ativo, IMU de 6 eixos integrada, suporte à sincronização RGB-D e ao alinhamento de profundidade por hardware).
- Plataforma computacional: reComputer Robotics J5012 (NVIDIA Jetson AGX Orin; ou uma plataforma computacional x86/ARM equivalente que atenda ao requisito de ROS 2 Humble ou posterior).
- Cabo: cabo de dados USB3.0 (para conectar a Gemini 2 à plataforma computacional).

Documentação oficial: [documentação do OrbbecSDK_ROS2 Wrapper v2](https://orbbec.github.io/OrbbecSDK_ROS2/). Os parâmetros e tópicos do driver mudam entre versões; durante a prática, consulte a saída de `ros2 topic list -t` na máquina e a documentação oficial atual.

### Pré-requisitos

- Fundamentos de ROS 2: familiaridade com nós, tópicos, tipos de mensagem e o método de inicialização `ros2 launch`.
- Fundamentos de álgebra linear: coordenadas homogêneas e composição de matrizes de rotação com vetores de translação.

---

### Fundamentos teóricos

#### 1. Comparação de tecnologias de detecção de profundidade

As principais câmeras de profundidade atuais para uso doméstico e industrial seguem três abordagens tecnológicas, cada uma com suas vantagens e desvantagens em precisão, alcance de medição, resistência à interferência luminosa, custo e consumo de energia.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/JxILbxDM8oIEgBxeFgqcrAMYnDd.jpg" alt="Comparison of three depth technologies" /></div>

| Abordagem tecnológica | Princípio básico | Vantagens | Limitações |
| --- | --- | --- | --- |
| Luz estruturada | Projeta um padrão conhecido e codificado de pontos ou listras infravermelhas e calcula a disparidade a partir da deformação do padrão nas superfícies dos objetos; em seguida, calcula a profundidade por triangulação. | Alta precisão a curta distância; adequada para superfícies com pouca textura; menor consumo de energia. | Facilmente afetada por luz intensa; interferência entre padrões quando vários dispositivos operam juntos; alcance de medição normalmente ≤ 3 m. |
| Visão estéreo | Usa câmeras infravermelhas ou de luz visível à esquerda e à direita para imitar a disparidade binocular humana; um algoritmo de correspondência estéreo (SGBM, BM etc.) calcula o mapa de disparidade, e a profundidade é obtida a partir da distância entre as câmeras e da distância focal. | A textura infravermelha ativa melhora os resultados em regiões com pouca textura; amplo alcance de medição; geralmente apresenta bom desempenho em ambientes internos e parcialmente externos. | Dificuldade de correspondência em regiões sem textura; alta complexidade computacional; a precisão diminui com a distância. |
| ToF (tempo de voo) | Emite luz infravermelha modulada na cena e calcula diretamente a distância de cada pixel a partir do deslocamento de fase ou do tempo de ida e volta do pulso de luz. | Não requer correspondência estéreo; insensível à textura; alcança altas taxas de quadros em um módulo compacto. | Suscetível à interferência por múltiplos caminhos (MPI); precisão moderada a curta distância; a relação sinal-ruído (SNR) diminui sob luz solar direta. |

> O hardware usado nesta seção, a Orbbec Gemini 2, utiliza um sistema estéreo com infravermelho ativo: duas câmeras infravermelhas calculam a profundidade por triangulação da disparidade, e a textura infravermelha ativa ajuda na correspondência de superfícies com pouca textura. Ela integra uma IMU de 6 eixos e oferece suporte à sincronização RGB-D e ao alinhamento D2C por hardware; no entanto, luz solar intensa, superfícies refletivas, oclusão e longas distâncias ainda prejudicam a qualidade da profundidade.

#### 2. Alinhamento extrínseco de imagens de profundidade e coloridas (registro)

Uma câmera de profundidade normalmente contém duas unidades de captura de imagem independentes — um sensor de profundidade (IR/ToF) e um sensor de cor (RGB) — cujos centros ópticos não coincidem e que possuem uma relação extrínseca fixa (rotação `R` e translação `t`). A simples sobreposição das imagens de profundidade e colorida produz um desalinhamento de pixels, portanto é necessário realizar o registro ou alinhamento de profundidade.

Objetivo do alinhamento: mapear cada pixel da imagem de profundidade para o referencial de coordenadas da câmera colorida, de modo que os valores de profundidade correspondam individualmente aos pixels RGB, produzindo dados RGB-D alinhados.

Etapas principais da transformação:

1. Para cada pixel `(u_d, v_d)` na imagem de profundidade, combine o valor de profundidade `Z` com os parâmetros intrínsecos `K_d` da câmera de profundidade para retroprojetar um ponto 3D `P_d = (X_d, Y_d, Z_d)` no referencial da câmera de profundidade.
2. Transforme o ponto para o referencial da câmera colorida usando os parâmetros extrínsecos de profundidade→cor `(R_{d2c}, t_{d2c})`: `P_c = R_{d2c} · P_d + t_{d2c}`.
3. Projete `P_c` no plano da imagem colorida usando os parâmetros intrínsecos `K_c` da câmera colorida para obter as coordenadas do pixel correspondente `(u_c, v_c)`.
4. Grave o valor de profundidade `Z_c = P_c.z` na posição `(u_c, v_c)` da imagem de profundidade alinhada; os pixels não preenchidos são marcados como inválidos (0 ou NaN).

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Uu6vbimB2oTW8AxixW1cKnnbnWd.jpg" alt="Depth alignment D2C" /></div>

> A precisão da calibração extrínseca afeta diretamente a qualidade do alinhamento. A calibração de fábrica geralmente é suficiente; se você substituir as lentes ou a estrutura mecânica sofrer deformação, recalibre com o Kalibr ou o MATLAB Stereo Camera Calibrator.

#### 3. Geração de nuvem de pontos: RGB-D → PointCloud2

Uma nuvem de pontos é um conjunto de pontos discretos no espaço 3D; cada ponto contém pelo menos coordenadas 3D `(x, y, z)` e pode incluir atributos adicionais, como cor, normais e intensidade. A conversão de dados RGB-D em uma nuvem de pontos consiste essencialmente na retroprojeção de cada pixel da imagem de profundidade.

Fórmula de retroprojeção (modelo de câmera pinhole): para um pixel `(u, v)` na imagem de profundidade alinhada com valor de profundidade `Z` e parâmetros intrínsecos da câmera `K = [[f_x, 0, c_x], [0, f_y, c_y], [0, 0, 1]]`, as coordenadas 3D são:

`X = (u - c_x) · Z / f_x`
`Y = (v - c_y) · Z / f_y`
`Z = Z` (o valor de profundidade, geralmente em metros)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Npa9berNHonc9txRidOcFjaTnJe.jpg" alt="Back-projection produces a point cloud" /></div>

Pontos principais da estrutura da mensagem `PointCloud2` do ROS 2:

- `header.frame_id`: o referencial da nuvem de pontos, normalmente o referencial óptico da câmera (por exemplo, `camera_color_optical_frame`).
- `height` / `width`: a organização da nuvem de pontos. Uma nuvem de pontos organizada preserva a estrutura 2D da imagem e `height` é o número de linhas da imagem; uma nuvem de pontos não organizada tem `height=1`.
- `fields`: descrições dos campos; uma combinação comum é `x, y, z` (FLOAT32) + `rgb` (FLOAT32, bytes RGB compactados) ou `r, g, b` (UINT8).
- `point_step` / `row_step`: o intervalo em bytes de um único ponto e de uma única linha; `data` é o array de bytes brutos.

Bibliotecas comumente usadas:

- PCL (biblioteca de nuvem de pontos): a biblioteca C++ mais comum para processamento de nuvens de pontos; oferece conversão entre `pcl::PointCloud<pcl::PointXYZRGB>` e mensagens ROS 2 (`pcl_conversions`).
- Open3D: oferece suporte a Python e C++, com uma API amigável, adequada para prototipagem rápida e visualização.
- depth_image_proc (um pacote ROS 2): converte imagens de profundidade em nuvens de pontos por meio da configuração de inicialização, sem código escrito manualmente.

---

### Exercícios

> A plataforma computacional usada neste laboratório é a reComputer Robotics J5012 (NVIDIA Jetson AGX Orin), a câmera é a Orbbec Gemini 2 e o sistema de software é o JetPack 6.2.1. Primeiro, verifique se o seu ambiente corresponde a essa configuração — se as versões forem diferentes, talvez seja necessário ajustar os comandos de instalação e inicialização abaixo.

#### Tarefa 1: Conectar a câmera de profundidade e publicar um tópico PointCloud2 no ROS 2

Objetivo: conectar o hardware da câmera de profundidade, iniciar o driver oficial do ROS 2, obter dados RGB-D alinhados e publicá-los como um tópico `sensor_msgs/PointCloud2`.

Etapa A: Conexão do hardware e instalação do driver

Orbbec Gemini 2 (USB3)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/XQj0bCCHXotbQgxEjJgcHjcsnoc.png" alt="Gemini 2 USB3 connection" /></div>

1. Use um cabo USB3.0 para conectar a Gemini 2 a uma porta USB3.0 no J5012 (observe a diferença entre USB2.0 e USB3.0 — a largura de banda do USB2.0 é insuficiente para transmitir os fluxos de profundidade e cor simultaneamente).
2. Compile e instale o driver Orbbec ROS 2 a partir do código-fonte (clone o repositório, instale as dependências e as regras udev, compile e verifique o reconhecimento do dispositivo):

```bash
mkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src && git clone https://github.com/orbbec/OrbbecSDK_ROS2.git && sudo apt install libgflags-dev nlohmann-json3-dev ros-$ROS_DISTRO-image-transport ros-${ROS_DISTRO}-image-transport-plugins ros-${ROS_DISTRO}-compressed-image-transport ros-$ROS_DISTRO-image-publisher ros-${ROS_DISTRO}-camera-info-manager ros-$ROS_DISTRO-diagnostic-updater ros-$ROS_DISTRO-diagnostic-msgs ros-$ROS_DISTRO-statistics-msgs ros-${ROS_DISTRO}-backward-ros libdw-dev && cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts && sudo bash install_udev_rules.sh && sudo udevadm control --reload-rules && sudo udevadm trigger && cd ~/ros2_ws/ && colcon build --packages-select orbbec_camera --cmake-args -DCMAKE_BUILD_TYPE=Release -DOpenCV_DIR=/usr/lib/cmake/opencv4 && source ./install/setup.bash && ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/B0O9bezNToWUmZxDsbIctK52ncR.png" alt="Orbbec ROS2 build output" /></div>
<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/RuWrbanQdo4uh6xDqpRc9pGynpd.png" alt="Video device list" /></div>

Etapa B: Iniciar o nó do driver da câmera

Inicie o nó da câmera Gemini 2 e habilite o alinhamento de profundidade e a publicação de nuvens de pontos coloridas:

```bash
ros2 launch orbbec_camera gemini2.launch.py \
  depth_registration:=true \
  enable_point_cloud:=true \
  enable_colored_point_cloud:=true
```

Após a inicialização, verifique os tópicos com os seguintes comandos:

```bash
ros2 topic list | grep camera
# 检查彩色图、深度图与点云话题
ros2 topic hz /camera/depth_registered/points
ros2 topic info /camera/depth_registered/points
ros2 topic echo /camera/color/camera_info --once
```

> `depth_registration:=true` alinha a imagem de profundidade ao referencial da câmera colorida, de modo que cada ponto da nuvem de pontos colorida publicada em `/camera/depth_registered/points` corresponda diretamente a um pixel RGB. Se o alinhamento estiver desabilitado, a nuvem de pontos será expressa no referencial da câmera de profundidade e a cor exigirá um mapeamento adicional de consulta.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/Xhvgb0LbHoy1wOxdOVPcO1FenWe.png" alt="Camera topic list" /></div>

Etapa C (avançada): Escrever seu próprio nó de nuvem de pontos

O que você obterá: `pointcloud_utils` se inscreve na imagem RGB, na imagem de profundidade alinhada por D2C e no `CameraInfo` da câmera colorida, e publica uma nuvem de pontos colorida em `/camera/points` em tempo real.

Por que escrevê-lo manualmente em vez de usar `depth_image_proc`? O `depth_image_proc` pode converter uma imagem de profundidade em uma nuvem de pontos sem escrever código, mas esta seção implementa o nó manualmente para que você entenda duas etapas fundamentais — retroprojeção e sincronização temporal — que são justamente os pontos que você modificará posteriormente ao ajustar parâmetros, adicionar filtros ou realizar fusão de múltiplos quadros.

> Antes de começar, conclua as etapas A e B e confirme que o tópico oficial `/camera/depth_registered/points` publica normalmente. O nó escrito manualmente não substitui o driver da câmera; ele transforma dados RGB-D já alinhados em um PointCloud2 que você pode modificar.
>
> Observação: o repositório original fornece atualmente apenas dois nós, `rgbd_to_pointcloud` e `open3d_viewer`. Não há arquivo de inicialização nem script `start_orbbec_rviz.sh` para execução com um clique. O nó da câmera, o nó escrito manualmente e o RViz2 devem ser iniciados manualmente em três terminais separados.

Etapa C1: Clonar o código e compilar

```bash
mkdir -p ~/ros2_ws/src

# 方式 A：拷贝本课程仓库随附的代码（已整理为 pointcloud_utils 单包，与上游 GitHub 同源）
cp -r docs/M02-Fundamentals-of-Vision-Systems/code/2.2_depth_camera/pointcloud_utils ~/ros2_ws/src/

# 方式 B：从上游 GitHub 克隆（规范源；仓库内还含其他包，只取 pointcloud_utils 子目录）
# git clone https://github.com/zibochen6/Mobile_Robot_Code.git
# cp -r Mobile_Robot_Code/pointcloud_utils ~/ros2_ws/src/

sudo apt update
sudo apt install -y ros-$ROS_DISTRO-cv-bridge ros-$ROS_DISTRO-vision-opencv ros-$ROS_DISTRO-sensor-msgs-py ros-$ROS_DISTRO-message-filters python3-numpy

cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
colcon build --packages-select pointcloud_utils
source install/setup.bash
```

Se `~/ros2_ws/src/pointcloud_utils` já existir, exclua primeiro o diretório antigo ou sobrescreva-o com a versão incluída neste curso e execute `colcon build --packages-select pointcloud_utils`.

Etapa C2: Executar o nó escrito manualmente e verificar

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash

ros2 run pointcloud_utils rgbd_to_pointcloud
```

Parâmetros de `rgbd_to_pointcloud` e seus valores padrão:

```bash
# registered_depth_topic := /camera/depth/image_raw   # D2C 对齐后的深度
# color_topic            := /camera/color/image_raw
# color_camera_info_topic:= /camera/color/camera_info
# output_topic           := /camera/points
# pixel_stride           := 2      # 采样步长，1 表示全分辨率
# sync_slop_sec          := 0.03   # 深度/彩色近似同步窗口（秒）
# depth_unit_m           := 0.001  # 16UC1 深度图每单位 = 1 mm

# 想要更密的点云，把 pixel_stride 降到 1：
ros2 run pointcloud_utils rgbd_to_pointcloud --ros-args -p pixel_stride:=1
```

Configuração manual do RViz2 (o repositório não fornece inicialização com um clique nem configuração `.rviz` integrada):

```bash
ros2 run rviz2 rviz2
# Fixed Frame 设为 camera_color_optical_frame；
# Add → By topic → /camera/points → PointCloud2，Color Transformer 选 RGB8。
```

Saída esperada para aceitação:

```bash
ros2 topic hz /camera/points --window 30
ros2 topic echo /camera/points --once --field header.frame_id
ros2 topic echo /camera/points --once --field fields
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception/images/VITxb9RmPotDxUxQKbqcbsx4npg.png" alt="RViz colored point cloud" /></div>

Critérios de sucesso: `/camera/points` produz dados continuamente a uma taxa estável; `header.frame_id` é `camera_color_optical_frame`; `fields` contém `x`, `y`, `z` e `rgb`; e uma nuvem de pontos colorida que cobre a faixa de profundidade da cena fica visível no RViz2.

#### Implementação própria: duas partes essenciais

1. RGB e profundidade devem chegar em pares. O nó não considera "uma imagem recebida" como uma iteração. Para o fluxo D2C da Gemini 2, a implementação do repositório usa `message_filters.ApproximateTimeSynchronizer` (slop=0,03 s) para parear aproximadamente os quadros por marca de tempo; a função de retorno mostrada abaixo é uma versão simplificada da mesma ideia.

```python
self.depth_sub = self.create_subscription(
    Image, depth_topic, self.depth_callback, qos_profile_sensor_data)
self.color_sub = self.create_subscription(
    Image, color_topic, self.color_callback, qos_profile_sensor_data)

# Orbbec Gemini 2 的 RGB/Depth stamp 可能有固定偏移；
# 对已 D2C 对齐的流，仓库默认用近似时间同步把最新帧配对。

def depth_callback(self, msg):
    self.latest_depth = msg
    self.maybe_publish()

def color_callback(self, msg):
    self.latest_color = msg
    self.maybe_publish()
```

2. Retroprojete pixels em pontos 3D usando os parâmetros intrínsecos. Para cada profundidade válida `Z`, as coordenadas de pixel `(u, v)` são convertidas por meio dos parâmetros intrínsecos da câmera colorida em `X=(u-cx)×Z/fx`, `Y=(v-cy)×Z/fy`. O nó primeiro verifica se as resoluções de RGB, profundidade e CameraInfo correspondem; caso contrário, ele interrompe a publicação para evitar a produção de nuvens de pontos posicionadas incorretamente.

```python
sampled_z = z[::stride, ::stride]
valid = np.isfinite(sampled_z) & (sampled_z > 0)
v, u = np.mgrid[0:z.shape[0]:stride, 0:z.shape[1]:stride]

points['x'] = (u[valid] - cx) * sampled_z[valid] / fx
points['y'] = (v[valid] - cy) * sampled_z[valid] / fy
points['z'] = sampled_z[valid]
points['rgb'] = (r << 16) | (g << 8) | b
```

Por padrão, o nó usa `pixel_stride=2` e publica em `/camera/points`. Para uma nuvem de pontos mais densa, use `-p pixel_stride:=1`; se a CPU estiver sobrecarregada, aumente o valor para `4`. Se a nuvem de pontos for apenas uma pequena mancha junto à câmera, verifique primeiro a faixa válida real da imagem de profundidade, em vez de se apressar para habilitar o preenchimento de lacunas.

#### Tarefa 2: Visualizar o fluxo de nuvens de pontos no Open3D

Esta etapa é avançada e opcional. O RViz2 é suficiente para a validação exigida nesta seção; você só precisa do Open3D se quiser prosseguir com redução de amostragem, segmentação ou fusão em Python. A possibilidade de instalar o Open3D depende da combinação de Python, Ubuntu e arquitetura da CPU; a falha na instalação não afeta a aceitação.

Pontos essenciais da implementação:

- Use `open3d.geometry.PointCloud` para armazenar pontos e cores.
- Processe um quadro completo da nuvem de pontos na função de retorno do ROS 2 e atualize a geometria na thread principal de visualização; não suponha que o campo rgb esteja em um deslocamento fixo de bytes.
- Segurança entre threads: isole a função de retorno do ROS 2 e a thread principal de visualização com um bloqueio ou `copy.deepcopy`.

```python
import threading
import numpy as np

import rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from sensor_msgs.msg import PointCloud2
from sensor_msgs_py import point_cloud2


class PointCloudViewer(Node):
    def __init__(self):
        import open3d as o3d
        super().__init__('open3d_viewer')
        self.declare_parameter('pointcloud_topic', '/camera/depth_registered/points')
        topic = self.get_parameter('pointcloud_topic').value
        self.sub = self.create_subscription(PointCloud2, topic, self.pc_callback, qos_profile_sensor_data)
        self.lock = threading.Lock()
        self.latest_xyz = None
        self.latest_colors = None
        self.vis = o3d.visualization.Visualizer()
        self.vis.create_window(window_name='RGB-D PointCloud', width=960, height=720)
        self.geometry = o3d.geometry.PointCloud()
        self.vis.add_geometry(self.geometry)

    def pc_callback(self, msg):
        names = {field.name for field in msg.fields}
        if not {'x', 'y', 'z'} <= names:
            self.get_logger().error('点云缺少 x/y/z 字段', throttle_duration_sec=2.0)
            return
        data = point_cloud2.read_points(msg, skip_nans=True)
        if data.size == 0:
            return
        xyz = np.column_stack((data['x'], data['y'], data['z'])).astype(np.float64)
        valid = np.isfinite(xyz).all(axis=1) & (xyz[:, 2] > 0)
        xyz = xyz[valid]
        if xyz.size == 0:
            return

        colors = None
        if 'rgb' in names:
            raw = np.asarray(data['rgb'][valid])
            packed = raw.view(np.uint32) if np.issubdtype(raw.dtype, np.floating) else raw.astype(np.uint32)
            colors = np.column_stack(((packed >> 16) & 255, (packed >> 8) & 255, packed & 255)) / 255.0
        elif {'r', 'g', 'b'} <= names:
            colors = np.column_stack((data['r'][valid], data['g'][valid], data['b'][valid])) / 255.0

        with self.lock:
            self.latest_xyz = xyz
            self.latest_colors = colors

    def run(self):
        while rclpy.ok():
            rclpy.spin_once(self, timeout_sec=0.01)
            with self.lock:
                if self.latest_xyz is not None:
                    self.geometry.points = o3d.utility.Vector3dVector(self.latest_xyz)
                    if self.latest_colors is not None:
                        self.geometry.colors = o3d.utility.Vector3dVector(self.latest_colors)
                    self.vis.update_geometry(self.geometry)
            self.vis.poll_events()
            self.vis.update_renderer()
        self.vis.destroy_window()


def main(args=None):
    rclpy.init(args=args)
    viewer = PointCloudViewer()
    try:
        viewer.run()
    finally:
        viewer.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

Localização do arquivo e como executá-lo:

Este código está no arquivo `pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py` do repositório; seu ponto de entrada já está registrado em `setup.py`:

```python
entry_points={
    "console_scripts": [
        "rgbd_to_pointcloud = pointcloud_utils.scripts.rgbd_to_pointcloud:main",
        "open3d_viewer = pointcloud_utils.scripts.open3d_pointcloud_viewer:main",
    ],
},
```

Instale o Open3D e execute-o (somente se houver um pacote wheel utilizável para a plataforma atual):

```bash
# 隔离环境；--system-site-packages 让它复用 ROS 2 Python 包。
sudo apt install -y python3-venv
cd ~/ros2_ws
python3 -m venv --system-site-packages .venv-open3d
source .venv-open3d/bin/activate
python -m pip install --only-binary=:all: open3d
python -c "import open3d as o3d; print(o3d.__version__)"
```

Verificado no Jetson: o Open3D 0.19.0 do PyPI disponibiliza apenas pacotes wheel para Linux x86_64, sem pacote para ARM64; uma solicitação ao PyPI a partir desta máquina também gerou um erro TLS EOF. Portanto, não considere essa opção um caminho principal obrigatório e não insista em compilar a partir do código-fonte no Jetson. Se não for possível instalá-lo, use o RViz2 ou a imagem renderizada em tempo real já validada nesta seção para a aceitação.

Antes de executar, confirme que o tópico da nuvem de pontos está publicando:

```bash
ros2 topic list | grep points

# 官方彩色点云：/camera/depth_registered/points
# 手写节点输出：/camera/points
```

Execute o `open3d_viewer` registrado (requer uma área de trabalho gráfica, um monitor ou encaminhamento X11):

```bash
cd ~/ros2_ws
source /opt/ros/$ROS_DISTRO/setup.bash
source install/setup.bash
source .venv-open3d/bin/activate

# 默认订阅官方点云：
ros2 run pointcloud_utils open3d_viewer

# 切换到手写节点输出：
ros2 run pointcloud_utils open3d_viewer --ros-args -p pointcloud_topic:=/camera/points
```

Você também pode executar o script diretamente (sem usar `ros2 run`):

```bash
source .venv-open3d/bin/activate
python ~/ros2_ws/src/pointcloud_utils/pointcloud_utils/scripts/open3d_pointcloud_viewer.py \
  --ros-args -p pointcloud_topic:=/camera/depth_registered/points
```

> A janela de visualização do Open3D precisa de uma interface gráfica. Em dispositivos sem monitor, como o J5012, primeiro use `ssh -X user@<device-IP>` (encaminhamento X11) ou conecte um monitor / VNC antes de iniciar o script; caso contrário, ocorrerão erros relacionados à exibição.

> Para verificar rapidamente a qualidade da nuvem de pontos, use o RViz2 diretamente (consulte a Tarefa 1). A vantagem do Open3D é sobrepor os resultados do processamento da nuvem de pontos (redução de amostragem, segmentação de planos e agrupamento) em uma única janela, o que ajuda na depuração de algoritmos.

#### Tarefa 3: Filtragem de profundidade e preenchimento de lacunas

> Defina o objetivo antes de escolher um filtro: para desvio de obstáculos e visualização, pode-se priorizar uma saída contínua e suave; para medição, preensão e mapeamento, mantenha sempre a profundidade bruta e a máscara de pixels válidos. Qualquer preenchimento de lacunas é uma estimativa — nunca o trate como uma medição real.

Objetivo: entender a origem do ruído e das lacunas em uma imagem de profundidade bruta, aprender os princípios e a implementação da filtragem bilateral e temporal e obter uma imagem de profundidade mais suave e completa.

Contexto: uma imagem de profundidade bruta geralmente apresenta os seguintes problemas:

- Ruído: variação aleatória nos valores de profundidade, especialmente perceptível em regiões com pouca textura ou distantes.
- Lacunas / dados ausentes: pixels com profundidade 0 ou NaN, causados por absorção de infravermelho (objetos pretos), reflexão especular, distância além do alcance de medição ou falha na correspondência estéreo (regiões ocluídas).
- Pixels flutuantes: valores discrepantes isolados produzidos por saltos nos valores de profundidade nas bordas dos objetos.

Método 1: Filtro bilateral — redução de ruído no domínio espacial com preservação de bordas

O filtro bilateral considera dois fatores ao mesmo tempo: a proximidade espacial de um pixel (núcleo gaussiano espacial) e a proximidade de seu valor de profundidade (núcleo gaussiano de intensidade). Como resultado, o ruído em regiões planas é suavizado enquanto as bordas dos objetos são preservadas. Tanto o Open3D quanto o OpenCV oferecem implementações prontas.

```python
import cv2
import numpy as np

def bilateral_filter_depth(depth_uint16, d=9, sigma_color=50, sigma_space=50):
    """
    对 uint16 深度图执行双边滤波。
    输入先转换为 float32；sigma 参数必须与深度单位和量级匹配。
    """
    # 转换为 float32 以获得更稳定的滤波效果
    depth_f = depth_uint16.astype(np.float32)
    # 仅对有效深度区域滤波，无效区域保持 0
    mask = depth_uint16 > 0
    filtered = cv2.bilateralFilter(depth_f, d, sigma_color, sigma_space)
    result = np.where(mask, filtered, 0).astype(np.uint16)
    return result

# 使用示例
# depth_raw = cv2.imread('depth_raw.png', cv2.IMREAD_UNCHANGED)
# depth_filtered = bilateral_filter_depth(depth_raw, d=9, sigma_color=80, sigma_space=80)
```

Este exemplo tem uma limitação: ele primeiro restaura os pixels inválidos para 0, mas o próprio filtro bilateral não sabe que "0 significa inválido". Portanto, ele só é adequado para suavização local da visualização quando não há lacunas significativas; quando houver muitas lacunas, prefira a filtragem espacial na câmera ou um algoritmo que considere explicitamente a máscara e mantenha também a profundidade bruta.

Método 2: Filtro temporal — suavização temporal para reduzir oscilações

A filtragem temporal depende da consistência da profundidade entre quadros adjacentes, aplicando uma média móvel exponencial (EMA) ou filtragem por mediana ao mesmo pixel ao longo do tempo para reduzir oscilações entre quadros. Ela funciona melhor em cenas estáticas ou com movimento lento.

```python
import numpy as np

class TemporalFilter:
    def __init__(self, alpha=0.3, max_diff=50):
        """
        alpha: 平滑系数，越小越平滑但延迟越大（0~1）。
        max_diff: 单帧深度变化阈值（mm），超过则认为是运动物体，不参与平滑。
        """
        self.alpha = alpha
        self.max_diff = max_diff
        self.accumulated = None

    def apply(self, depth_uint16):
        if self.accumulated is None:
            self.accumulated = depth_uint16.astype(np.float32).copy()
            return depth_uint16.copy()

        current = depth_uint16.astype(np.float32)
        valid = depth_uint16 > 0
        # 计算与历史值的差异
        diff = np.abs(current - self.accumulated)
        # 仅对变化在阈值内的像素做 EMA（避免运动模糊）
        stable = valid & (diff < self.max_diff)
        self.accumulated[stable] = (
            self.alpha * current[stable] +
            (1 - self.alpha) * self.accumulated[stable]
        )
        # 新出现的有效像素直接赋值
        new_valid = valid & ~stable
        self.accumulated[new_valid] = current[new_valid]
        # 无效像素保持历史值（简单空洞填充）
        result = self.accumulated.copy()
        result[~valid] = self.accumulated[~valid]  # 保留历史填充
        return result.astype(np.uint16)

# 使用示例
# temporal_filter = TemporalFilter(alpha=0.3, max_diff=50)
# for frame in depth_stream:
#     smoothed = temporal_filter.apply(frame)
```

A filtragem temporal introduz latência, e o preenchimento de pixels atualmente inválidos com dados históricos de profundidade pode deixar "imagens fantasma". Para objetos em movimento, preensão ou desvio rápido de obstáculos, reduza a janela de histórico ou simplesmente use apenas a máscara de pixels válidos do quadro atual.

Método 3: Preenchimento de lacunas

Para pixels inválidos (0 / NaN) na imagem de profundidade, as seguintes estratégias podem ser usadas para preenchê-los:

- Interpolação pelo vizinho mais próximo (preenchimento de imagem): você pode fornecer a imagem de visualização normalizada a cv2.inpaint() para exibição; não trate sua saída diretamente como uma medição fiel de profundidade.
- Fechamento morfológico: dilate e depois eroda para preencher pequenas lacunas e suavizar bordas.
- Acumulação de múltiplos quadros: em conjunto com a filtragem temporal, preencha as lacunas atuais usando a profundidade válida nessa posição em quadros anteriores.

```python
import cv2
import numpy as np

def fill_small_holes_for_visualization(depth_uint16, max_hole_area=9):
    """仅填补很小的 0 深度连通域，返回填充结果和原始有效掩码。
    不要将 filled 用于尺寸测量、抓取位姿或高精度建图。
    """
    valid_mask = depth_uint16 > 0
    holes = (~valid_mask).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(holes, connectivity=8)
    dilated = cv2.dilate(depth_uint16, np.ones((3, 3), np.uint8))
    filled = depth_uint16.copy()

    for label in range(1, count):
        area = stats[label, cv2.CC_STAT_AREA]
        if area <= max_hole_area:
            filled[labels == label] = dilated[labels == label]
    return filled, valid_mask

# depth_visual, original_valid_mask = fill_small_holes_for_visualization(depth_raw)
```

O preenchimento de lacunas introduz valores estimados; use-o com cautela em cenários de alta precisão, como reconstrução 3D e preensão com braço robótico. Mantenha uma cópia da imagem de profundidade bruta e outra da imagem de profundidade preenchida e forneça-as a diferentes módulos subsequentes.

---

### Entregáveis

Após concluir os exercícios desta seção, envie os seguintes entregáveis:

1. Validação oficial da nuvem de pontos colorida (obrigatória): envie os parâmetros de inicialização do Gemini 2, o nome real do tópico da nuvem de pontos, uma captura de tela do RViz2 e os resultados da verificação de frame_id e CameraInfo da nuvem de pontos. Para o entregável avançado, inclua também o comando de inicialização `ros2 run pointcloud_utils rgbd_to_pointcloud` e uma captura de tela do RViz2 da nuvem de pontos `/camera/points` gerada pelo código escrito manualmente.
2. Arquivo de configuração de visualização do RViz2: uma configuração `.rviz` contendo o ajuste Fixed Frame (use o valor real de header.frame_id da nuvem de pontos), o plugin de exibição PointCloud2 (inscreva-se no tópico da nuvem de pontos, com Color Transformer definido como RGB8) e as exibições de grade e eixos TF. Salve-a como um arquivo que possa ser carregado com `rviz2 -d config.rviz`.
3. Relatório do experimento de filtragem de profundidade: compare os resultados visualizados em quatro grupos — profundidade bruta, filtrada bilateralmente, filtrada temporalmente e com lacunas preenchidas (imagem de profundidade em pseudocores + capturas de tela das nuvens de pontos correspondentes) — e explique brevemente como cada parâmetro de filtro afeta o resultado.

---

### Perguntas e atividades adicionais

1. Por que a qualidade da profundidade diminui sob a luz solar em câmeras de luz estruturada / visão estéreo ativa? Analise sob as perspectivas da potência do projetor IR e do ruído IR ambiente.
2. Quais transformações TF são necessárias para alterar o `frame_id` de uma nuvem de pontos de `camera_color_optical_frame` para `base_link`? Desenhe a árvore TF.
3. Quando `sigma_color` e `sigma_space` do filtro bilateral são aumentados individualmente, como eles afetam a suavização e a preservação das bordas da imagem de profundidade?
4. Experimente reduzir a amostragem da nuvem de pontos com o `VoxelGrid` da PCL e compare a quantidade de pontos e a visualização antes e depois.
5. Leitura complementar: conheça o `nvblox` no NVIDIA Isaac ROS ou o `TSDFVolume` do Open3D e pense em como combinar nuvens de pontos RGB-D de quadros individuais em um mapa global de reconstrução 3D.

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
