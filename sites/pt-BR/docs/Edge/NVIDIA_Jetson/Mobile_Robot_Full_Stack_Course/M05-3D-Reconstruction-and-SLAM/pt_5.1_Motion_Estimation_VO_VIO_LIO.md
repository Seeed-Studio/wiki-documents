---
title: "Estimativa de movimento de robôs no Jetson: odometria visual e LiDAR-inercial"
description: "Curso completo de robótica móvel: 5.1 Estimativa de movimento do robô: odometria visual e LiDAR-inercial"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_motion_estimation_vo_vio_lio
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.1 Estimativa de movimento do robô: odometria visual e LiDAR-inercial

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rtabmap-motion-estimation-ui.png" alt="RTAB-Map software interface: 3D trajectory visualization for robot motion estimation" /></div>

*Fonte da imagem: https://limo-agx.github.io/navigation_rtabmap.html*

Nas aulas anteriores, aprendemos a conectar uma câmera, um LiDAR e uma IMU ao Jetson e a adquirir imagens, nuvens de pontos e medições inerciais. No entanto, quando o robô começa a se mover, apenas adquirir dados dos sensores não é suficiente. O robô também precisa responder a uma pergunta muito básica: quanto acabei de me deslocar? Em que direção? Qual é minha posição e orientação atuais?

Esta aula parte dessa pergunta e apresenta os fundamentos da estimativa de movimento do robô. Os objetivos de aprendizagem desta aula são:

1. **Entender poses de 6DoF**: como um robô expressa posição e rotação;
2. **Dominar os princípios da odometria**: como funcionam VO, VIO e LIO;
3. **Conhecer algoritmos típicos**: RTAB-Map, ORB-SLAM3, FAST-LIO2;
4. **Concluir uma atividade prática com ROS 2**: gerar dados de odometria em tempo real e observar o movimento.

## 1. Estimativa de movimento do robô

Para que um robô se mova autonomamente em um ambiente real, ele precisa primeiro resolver um problema básico: **como o robô sabe quanto se deslocou e para onde está se dirigindo?** Nós, humanos, podemos avaliar nosso próprio movimento por meio da visão, das sensações corporais e de outros sinais. Os robôs não têm essas habilidades naturais. Eles precisam usar sensores como câmeras, IMUs e encoders de roda para estimar continuamente seu próprio estado de movimento. Esse processo é chamado de **estimativa de movimento do robô**. A estimativa de movimento é uma base importante para localização, mapeamento, planejamento de trajetórias e navegação autônoma de robôs. A seguir, usamos uma câmera RGB-D como exemplo para entender como um robô infere seu próprio movimento a partir dos dados dos sensores.

### 1.1 Inferindo o movimento do robô a partir de mudanças no ambiente

Suponha que instalemos uma câmera RGB-D em um robô. No instante $t_0$, a câmera vê uma mesa; depois que o robô se desloca certa distância para a direita, ela vê a mesma mesa novamente no instante $t_1$. Embora a posição da mesa no referencial de coordenadas do mundo não tenha mudado, sua posição na imagem da câmera mudou. Ao analisar essas mudanças visuais, podemos inferir o próprio movimento da câmera.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-motion-estimation-static-scene.png" alt="Static scene example for motion estimation: the robot's position relative to the same table at times t₀ and t₁" /></div>

Isso revela a ideia central da estimativa visual de movimento: **inferir o próprio movimento da câmera observando como o ambiente estático muda em relação a ela.**

Um processo típico de estimativa de movimento consiste em três etapas:

1. **Encontrar características comuns da cena**: nos dois quadros em `t₀` e `t₁`, identificar pontos característicos observáveis repetidamente, como cantos de mesas e bordas de objetos, e estabelecer correspondências.
2. **Construir restrições geométricas espaciais**: usando os parâmetros intrínsecos da câmera e as informações de profundidade, converter as características correspondentes das imagens em pontos no espaço 3D e analisar suas relações de posição nos dois referenciais de coordenadas da câmera.
3. **Calcular a transformação de pose relativa**: encontrar a rotação e a translação que melhor explicam essas correspondências espaciais, obtendo o movimento relativo da câmera de `t₀` a `t₁`.

Por fim, usamos uma transformação de pose relativa ΔT para descrever esse movimento.

Observe que, nesse caso, o robô não mede diretamente sua posição absoluta no mundo. Em vez disso, por meio da relação geométrica entre duas observações, ele estima **quanto se deslocou e girou em relação ao instante anterior**. Essa é a ideia básica da odometria visual (VO).

### 1.2 Do movimento relativo a uma pose de 6DoF

Ao comparar dois quadros consecutivos, podemos estimar como a câmera se moveu. Mas como descrevemos esse movimento matematicamente? Para um robô que se move no espaço 3D, conhecer a distância percorrida não é suficiente. Também precisamos descrever sua posição e sua orientação. Portanto, uma pose completa de um corpo rígido em 3D geralmente contém seis graus de liberdade (6DoF).

Três graus de liberdade de translação descrevem a mudança de posição ao longo dos três eixos de coordenadas: translação ao longo do eixo X, translação ao longo do eixo Y e translação ao longo do eixo Z; três graus de liberdade de rotação descrevem a mudança de orientação em torno dos três eixos: rolamento, arfagem e guinada.

Portanto, **6DoF = 3 graus de liberdade de translação + 3 graus de liberdade de rotação**.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-6dof-pose.png" alt="6DoF pose composition: 3 translational and 3 rotational degrees of freedom" /></div>

Em SLAM e robótica, uma matriz de transformação homogênea 4×4 é comumente usada para descrever de forma unificada a posição e a orientação de um corpo rígido em 3D:

$$T = \begin{bmatrix}R & t \\0_{1 \times 3} & 1\end{bmatrix}$$

Onde:

- **R** é uma matriz de rotação 3×3 que descreve a orientação no espaço 3D;
- **t** é um vetor de translação 3×1 que descreve a posição;
- **T** pertence ao grupo euclidiano especial SE(3), representando uma transformação completa de um corpo rígido em 3D.

Em comparação com o armazenamento separado da posição e dos ângulos de Euler, a matriz de transformação homogênea facilita a conversão de coordenadas e a composição de movimentos consecutivos.

Voltando ao exemplo da câmera RGB-D. Suponha que, quando o robô é ligado, a câmera esteja na posição inicial `t₀`, e definimos temporariamente essa posição como a origem de um referencial de coordenadas, com a pose inicial $T_0 = I_{4 \times 4}$. Quando o robô se move para `t₁`, o algoritmo de estimativa visual de movimento calcula a transformação de pose relativa ΔT₀ de `t₀` a `t₁`. A nova pose da câmera no referencial pode então ser expressa como $T_1 = T_0 \Delta T_0$. Se o robô continuar a se mover até `t₂`, então $T_2 = T_1 \Delta T_1$. Esse padrão se aplica a qualquer par de instantes consecutivos.

As atualizações de pose são realizadas por multiplicação à direita. Ao estimar continuamente o movimento entre instantes consecutivos e compô-los em sequência, obtemos as poses sucessivas do robô em relação à posição inicial, bem como sua trajetória. Esse é o princípio fundamental da **odometria**. Se também conhecermos o intervalo de tempo entre dois quadros consecutivos, poderemos estimar as velocidades linear e angular médias do robô a partir da mudança de pose.

> Vale ressaltar que a odometria visual estima diretamente o movimento da câmera. Para obter a pose do próprio chassi do robô, também é necessário levar em conta a transformação fixa de montagem entre a câmera e o chassi.

### 1.3 Por que ocorre deriva na estimativa de movimento?

Pela fórmula acima, a pose atual do robô depende das estimativas de movimento de todos os instantes anteriores. Em um ambiente real, porém, cada estimativa de movimento pode conter erros. O fenômeno em que erros de movimento relativo acumulados continuamente afastam gradualmente a trajetória estimada da trajetória real é chamado de **deriva da odometria**. Há muitas causas de erro, por exemplo:

- Imagens borradas ou textura insuficiente, levando a correspondências imprecisas entre características;
- Ruído de medição na câmera de profundidade, tornando menos precisas as posições dos pontos 3D;
- Objetos em movimento na cena interferindo na estimativa geométrica do ambiente estático;
- Rotação rápida ou vibração da câmera, dificultando a correspondência entre quadros consecutivos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-odometry-drift.png" alt="Odometry drift illustration: the true trajectory (green) and the estimated trajectory (orange) gradually separate over motion" /></div>

Isso também revela uma limitação importante de depender apenas da estimativa de movimento: **a estimativa de movimento pode informar ao robô "quanto me desloquei em relação ao instante anterior", mas não pode garantir precisão de posição a longo prazo apenas com base no movimento acumulado localmente.**

Portanto, sistemas SLAM práticos geralmente precisam de mecanismos adicionais, como características estáveis no mapa, observações anteriores, detecção de fechamento de laço e otimização global, para limitar e corrigir os erros de pose acumulados. Vamos primeiro estabelecer um entendimento básico: **a estimativa de movimento resolve o problema do movimento relativo entre instantes consecutivos; a odometria obtém uma trajetória compondo essas estimativas de movimento em sequência; e o SLAM utiliza ainda o mapa do ambiente e observações de vários instantes para melhorar a consistência da localização e do mapeamento a longo prazo.**

## 2. A diferença entre VO, VIO e LIO

Um robô pode estimar seu próprio movimento com diferentes sensores, mas essas técnicas não são exatamente iguais.

<table>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vo-feature-matching.png" alt="Visual Odometry: ORB feature extraction and brute-force matching diagram" />
    </td>
    <td>
      <strong>VO — Odometria visual</strong><br/>
      Estima o movimento da câmera a partir das posições de características, informações fotométricas e geometria da cena em imagens consecutivas.<br/>
      Adequada para RGB-D, estéreo ou ambientes com textura visual suficiente.
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-vio-sensor-rig.png" alt="Visual-Inertial Odometry: sensor rig combining a camera and an IMU" />
    </td>
    <td>
      <strong>VIO — Odometria visual-inercial</strong><br/>
      Usa câmera + IMU. A visão fornece restrições do ambiente, enquanto a IMU fornece predição inercial de alta frequência.<br/>
      Adequada para robôs que se movem rapidamente e para cenários que exigem estimativa de pose suave.
    </td>
  </tr>
  <tr>
    <td width="45%">
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-lio-livox-mid360.png" alt="LiDAR-Inertial Odometry: Livox MID-360 point cloud and motion pose visualization" />
    </td>
    <td>
      <strong>LIO — Odometria LiDAR-inercial</strong><br/>
      Usa LiDAR + IMU, estimando o movimento por meio da correspondência geométrica de nuvens de pontos 3D e de restrições inerciais.<br/>
      Independe da iluminação ambiente, mas pode apresentar desempenho inferior em ambientes com geometria uniforme.
    </td>
  </tr>
</table>

**Comparação de algoritmos típicos:**

| Algoritmo | Abordagem técnica | Principais características | Papel nesta aula |
|-|-|-|-|
| ORB-SLAM3 | SLAM baseado em características, pode integrar IMU | Fechamento de loop, relocalização, múltiplos mapas | Compreensão conceitual |
| OpenVINS | VIO baseado no filtro MSCKF | Estimativa visual-inercial em tempo real | Extensão |
| RTAB-Map Odometry | Odometria RGB-D / estéreo | Interface ROS 2 completa, fácil de experimentar | Prática principal |
| FAST-LIO2 | LiDAR-IMU fortemente acoplados | EKF iterativo e ikd-Tree | Experimento complementar |
| LIO-SAM | Grafo de fatores LiDAR-IMU | Odometria e otimização de grafos | Compreensão conceitual |

Nesta aula, escolhemos o Fast-LIO2 como algoritmo de estimativa de movimento. Usando a nuvem de pontos e os dados da IMU do Livox MID-360, ele realiza odometria LiDAR-inercial (LIO) em tempo real. O experimento se concentra na observação da pose, da trajetória e do desvio acumulado do robô, sem abordar a otimização completa de fechamento de loop do SLAM.

## 3. Como o ROS 2 representa o movimento do robô?

Tudo o que foi apresentado até agora é teoria. Na prática da engenharia, diferentes algoritmos de estimativa de movimento têm implementações distintas, enquanto módulos de um sistema robótico, como mapeamento, navegação e planejamento de trajetórias, precisam das informações de movimento geradas por esses algoritmos. Como os resultados de diferentes algoritmos podem ser usados de maneira uniforme por outros módulos? E como relacionamos as posições da câmera, do LiDAR e do próprio corpo do robô?

Para resolver esses problemas, o ROS 2 fornece um mecanismo padronizado de comunicação de dados e transformação de coordenadas. Precisamos entender dois conceitos fundamentais:

- Odometria (mensagem de odometria): descreve a posição, a orientação e as velocidades de movimento atuais do robô;
- TF2 (sistema de transformação de coordenadas): gerencia as relações de posição e orientação entre os diversos referenciais de coordenadas do robô.

### 3.1 Odometria: uma representação unificada do estado de movimento do robô

Independentemente de a estimativa de movimento ser realizada pelo RTAB-Map, pelo FAST-LIO2 ou por encoders de roda, o resultado precisa ser fornecido ao ROS 2. O ROS 2 define o tipo de mensagem padrão `nav_msgs/msg/Odometry` para informações de odometria, que contém principalmente os seguintes dados:

| Dados | Significado | Exemplo |
|-|-|-|
| Posição | Posição atual do robô | X=2m, Y=1m |
| Orientação | Orientação atual do robô | Voltado a 90° |
| Velocidade linear | Velocidade linear | 0,5 m/s |
| Velocidade angular | Velocidade angular | 0,2 rad/s |
| Covariância | Incerteza da estimativa | Covariância da pose e da velocidade |

Por exemplo, quando o robô avança, o algoritmo de estimativa de movimento atualiza continuamente esses dados e os publica por meio de um tópico ROS 2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-odom-architecture.png" alt="ROS 2 odometry architecture: the motion estimation algorithm publishes standard Odometry messages on the /odom topic to RViz2, state estimation and navigation modules" /></div>

Dessa forma, os outros módulos não precisam se preocupar com a implementação interna do algoritmo de estimativa de movimento. Eles só precisam assinar o tópico correspondente para obter o estado de movimento do robô, garantindo o desacoplamento funcional.

### 3.2 TF2: unificando os referenciais de coordenadas das partes do robô

A odometria resolve o problema de como os dados de movimento são fornecidos. Mas um robô real enfrenta outra questão: os dados de diferentes sensores geralmente estão em referenciais de coordenadas distintos. Por exemplo, uma câmera detecta um objeto a 1 metro à sua frente, mas o sistema de navegação do robô precisa saber a posição do objeto em relação ao chassi. Como a câmera e o chassi estão montados em locais diferentes, é necessária uma transformação de coordenadas. No ROS 2, o TF2 gerencia essas relações entre coordenadas.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-tf-coordinate-frames.png" alt="Coordinate frames of a mobile robot: map, odom, base_link and camera_link / lidar_link" /></div>

A figura acima mostra referenciais de coordenadas comuns de um robô móvel. O ponto principal é: a odometria nos informa como o robô se move, enquanto o TF2 nos informa em relação a qual referencial de coordenadas esses movimentos e as observações dos sensores são expressos.

### 3.3 Visualizando informações de movimento no ROS 2

Depois de iniciar um algoritmo de estimativa de movimento no Jetson, podemos inspecionar os resultados com alguns comandos simples.

1. **Visualize a mensagem de odometria e sua taxa de atualização:**

```bash
ros2 topic echo /odom --once
ros2 topic hz /odom
```

2. **Visualize a transformação de coordenadas**

Supondo que o sistema já tenha publicado `odom → base_link`:

```bash
ros2 run tf2_ros tf2_echo odom base_link
```

Esse comando exibe continuamente a translação e a rotação do robô em relação ao referencial de coordenadas da odometria.

3. **Visualize com o RViz2**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-odometry.jpg" alt="Visualizing the robot motion state in RViz2: Odometry and TF displays" /></div>

No RViz2, defina `Fixed Frame` como `odom`, adicione os componentes de visualização Odometry e TF e observe intuitivamente o estado de movimento do robô e as relações entre coordenadas. Observe que diferentes algoritmos de odometria podem usar nomes de tópicos e configurações de referenciais de coordenadas distintos; sempre considere a saída real durante a execução.

## 4. Prática no Jetson

Apresentamos os fundamentos da estimativa de movimento de robôs e como o ROS 2 representa esse movimento com odometria e TF2. Em seguida, usaremos o Jetson e um LiDAR Livox MID-360 para implantar o Fast-LIO2, estimando a posição e a orientação do robô em tempo real a partir da nuvem de pontos e dos dados da IMU, e observaremos a trajetória no RViz2.

Este experimento se concentra em três perguntas:

1. Como o Fast-LIO2 recebe os dados do LiDAR e da IMU?
2. Como visualizamos a posição, a orientação e a trajetória em tempo real por meio do ROS 2?
3. Durante o movimento do robô, como a odometria é atualizada e por que ocorre desvio?

### 4.1 Instalando o Livox-SDK2

O Livox-SDK2 é o kit de desenvolvimento de software de baixo nível para conectar LiDARs Livox. Primeiro, baixe o SDK:

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
```

Entre no diretório, compile e instale:

```bash
cd ~/Livox-SDK2
mkdir build && cd build

cmake ..
make -j
sudo make install
```

Após a instalação, você pode usar o programa de exemplo fornecido pelo SDK para verificar se ele inicia corretamente:

```bash
cd ~/Livox-SDK2/build/samples/livox_lidar_quick_start
./livox_lidar_quick_start /home/$USER/Livox-SDK2/samples/livox_lidar_quick_start/mid360_config.json
```

Se o SDK iniciar normalmente, a instalação do software de baixo nível estará basicamente concluída. Quando nenhum LiDAR estiver conectado, poderão aparecer mensagens relacionadas à conexão do dispositivo.

### 4.2 Instalando o driver Livox para ROS 2

Após instalar o SDK, configure o driver ROS 2 para que o MID-360 possa publicar dados da nuvem de pontos e da IMU.

1. **Baixe o driver**

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git
```

2. **Compile o driver**

```bash
cd ~/ros2_ws
colcon build --packages-select livox_ros_driver2 --cmake-args -DROS_EDITION=ROS2 -DDISTRO_ROS=humble
source install/setup.bash
```

### 4.3 Configurando a rede do MID-360 e verificando os dados do sensor

O MID-360 se comunica com o Jetson por Ethernet. Antes de executar o driver, configure a interface de rede cabeada do Jetson para a mesma sub-rede do LiDAR. Este experimento usa a seguinte configuração de rede:

| Item | Valor de exemplo |
|-|-|
| IP da rede cabeada do Jetson | 192.168.1.5 (estático) |
| Máscara de sub-rede | 255.255.255.0 |
| Gateway | 192.168.1.1 |
| IP do MID-360 | Padrão |

Você também precisa modificar o arquivo de configuração do LiDAR:

```bash
...
"lidar_configs" : [
  {
    "ip" : "192.168.1.3",
    ...
  }
]
...
```

Após a configuração, inicie o driver do MID-360:

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
source install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

Em condições normais, você deverá ver a nuvem de pontos 3D sendo atualizada em tempo real no RViz2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-rviz2-livox-pointcloud.png" alt="Real-time updating 3D point cloud in RViz2" /></div>

Para verificar também se os dados do sensor estão sendo publicados, abra um novo terminal:

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-livox.png" alt="Running ros2 topic list in a terminal to view published topics" /></div>

Verifique os tópicos da nuvem de pontos e da IMU:

```bash
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
```

Visualize uma mensagem da IMU:

```bash
ros2 topic echo /livox/imu --once
```

Em condições normais, a mensagem da IMU contém a velocidade angular `angular_velocity`, a aceleração linear `linear_acceleration` e o carimbo de data e hora `header.stamp`. Continue com a implantação do Fast-LIO2 somente depois que a nuvem de pontos e os dados da IMU estiverem sendo publicados de forma estável.

### 4.4 Instalação e configuração do Fast-LIO2

O Fast-LIO2 usa uma abordagem de estimativa de estado LiDAR-inercial fortemente acoplada, combinando a previsão de movimento de alta frequência da IMU com a correspondência geométrica da nuvem de pontos para calcular continuamente a posição e a orientação do sensor.

1. **Instale as dependências**

```bash
sudo apt install -y libeigen3-dev libpcl-dev
sudo apt install -y ros-humble-pcl-conversions ros-humble-pcl-ros
```

2. **Baixe a versão do Fast-LIO2 para ROS 2**

```bash
cd ~/ros2_ws/src
git clone --recursive https://github.com/Ericsii/FAST_LIO_ROS2.git
```

3. **Compile o Fast-LIO2**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash
colcon build --packages-select fast_lio --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source install/setup.bash
```

4. **Configure os parâmetros do MID-360**

Abra o arquivo de configuração do Fast-LIO2:

```bash
vim ~/ros2_ws/src/FAST_LIO_ROS2/config/mid360.yaml
```

Verifique os tópicos da nuvem de pontos e da IMU:

```yaml
common:
    lid_topic: "/livox/lidar"
    imu_topic: "/livox/imu"
```

Verifique também a configuração dos parâmetros extrínsecos entre o LiDAR e a IMU. Para a IMU integrada ao MID-360, a configuração deve seguir a relação real entre os sistemas de coordenadas do dispositivo e do driver. Não use indiscriminadamente os parâmetros extrínsecos de outros sensores.

Em uma primeira implantação, você pode desativar a estimativa on-line dos parâmetros extrínsecos:

```yaml
extrinsic_est_en: false
```

O algoritmo usará então os parâmetros extrínsecos fixos do arquivo de configuração.

### 4.6 Inicialização do Fast-LIO2

Após a configuração, inicie o driver e o algoritmo em dois terminais.

**Terminal A: inicie o driver Livox**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-livox-driver-log.png" alt="Livox driver startup terminal log" /></div>

**Terminal B: inicie o Fast-LIO2**

```bash
cd ~/ros2_ws

source /opt/ros/humble/setup.bash
source install/setup.bash

ros2 launch fast_lio mapping.launch.py \
  config_file:=mid360.yaml \
  rviz:=true
```

Após a inicialização, mantenha primeiro o MID-360 parado por cerca de 5 a 10 segundos para que o sistema conclua a estimativa do estado inicial. Em seguida, mova o LiDAR lentamente e observe a nuvem de pontos e a trajetória sendo atualizadas em tempo real no RViz2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-fastlio2-rviz2-trajectory.png" alt="Fast-LIO2 real-time updating point cloud and trajectory in RViz2" /></div>

### 4.7 Visualização dos dados de odometria em tempo real

Na Seção 3, apresentamos como o ROS 2 usa `nav_msgs/msg/Odometry` para representar o estado de movimento do robô. Agora verificaremos esse mecanismo com a saída real do Fast-LIO2.

Abra um terceiro terminal:

```bash
source ~/ros2_ws/install/setup.bash
ros2 topic list
```

Localize o tópico `/Odometry` publicado pelo Fast-LIO2.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO/images/m5-1-ros2-topic-list-odometry.png" alt="Locating the /Odometry topic in the ros2 topic list output" /></div>

Primeiro, verifique o tipo de mensagem:

```bash
ros2 topic info /Odometry
```

Em seguida, visualize uma mensagem em tempo real:

```bash
ros2 topic echo /Odometry --once
```

Em condições normais, você pode ver campos de odometria como `pose`, que contêm a posição e a orientação atuais.

1. **Observe as mudanças de posição**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.position
```

Mantenha o LiDAR parado e registre a posição inicial. Em seguida, mova o LiDAR lentamente em linha reta e observe as mudanças nas coordenadas X, Y e Z. Observe que essas coordenadas descrevem a posição do sensor em relação ao referencial e não correspondem necessariamente às direções frente/trás/esquerda/direita do chassi do robô.

2. **Observe as mudanças de orientação**

```bash
ros2 topic echo /Odometry \
  --field pose.pose.orientation
```

Gire o LiDAR lentamente e verifique se os dados do quatérnion mudam. Isso corresponde aos três graus de liberdade de rotação da pose 6DoF apresentada anteriormente.

3. **Verifique a taxa de atualização da odometria**

```bash
ros2 topic hz /Odometry
```

Se as informações de taxa forem exibidas continuamente, o Fast-LIO2 estará publicando dados de odometria.

### 4.8 Observação da trajetória com o RViz2

Após verificar os dados, podemos observar o resultado da estimativa de movimento de forma mais intuitiva no RViz2. Mantenha o Fast-LIO2 em execução, verifique as visualizações da nuvem de pontos e da trajetória no RViz2 e configure os componentes de visualização Odometry, Path e TF de acordo com os tópicos efetivamente publicados. Para o primeiro experimento, escolha um ambiente interno com estruturas geométricas bem definidas, como paredes, batentes de portas, pilares e corredores.

Em condições normais, o Fast-LIO2 deve atualizar continuamente a pose do sensor conforme o dispositivo se move. Se a trajetória apresentar saltos, a nuvem de pontos ficar distorcida ou surgirem imagens fantasma evidentes durante o movimento, verifique os dados da IMU, os carimbos de data e hora, os parâmetros extrínsecos entre o LiDAR e a IMU e se há rotação rápida ou vibração intensa.

## 5. Resumo

Esta aula apresentou os fundamentos da estimativa de movimento de robôs, o funcionamento de VO, VIO, LIO e da odometria no ROS 2, além de implementar a estimativa de pose em tempo real e a visualização de trajetórias com o Fast-LIO2.

**A estimativa de movimento pode acompanhar continuamente o estado de movimento do robô, mas é difícil evitar o acúmulo de erros a longo prazo.** Na próxima aula, aprenderemos técnicas de SLAM para construir mapas do ambiente e realizar a otimização global.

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
