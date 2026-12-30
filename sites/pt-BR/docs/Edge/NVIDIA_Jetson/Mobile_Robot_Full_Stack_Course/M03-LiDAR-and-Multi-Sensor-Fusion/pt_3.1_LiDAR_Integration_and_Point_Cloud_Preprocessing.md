---
title: "Integração de LiDAR e pré-processamento de nuvem de pontos no Jetson"
description: "Curso completo de robótica móvel: 3.1 Integração de LiDAR e pré-processamento de nuvens de pontos"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_lidar_integration_point_cloud_preprocessing
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.1 Integração de LiDAR e pré-processamento de nuvens de pontos

O LiDAR mede a distância até os objetos usando a luz laser refletida. Um LiDAR 2D geralmente produz uma sequência circular de medições de distância, enquanto um LiDAR 3D produz uma nuvem de pontos espacial. Esta aula se concentra em tornar os dados visíveis, verificáveis e limpos, estabelecendo uma entrada estável para localização, mapeamento e desvio de obstáculos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/lidar_point_cloud_preprocessing.png" alt="LiDAR point cloud processing from raw acquisition through range cropping, robot-body removal, and downsampling" /></div>

> A nuvem de pontos bruta passa por recorte espacial, remoção da região correspondente ao corpo do robô e redução de amostragem. O resultado preserva uma estrutura clara do ambiente para os algoritmos subsequentes.

## Objetivos de aprendizagem

- Distinguir `LaserScan` de `PointCloud2`;
- Integrar um LiDAR Ethernet ou USB ao J501;
- Inspecionar a taxa e a largura de banda dos tópicos, os carimbos de data e hora, os referenciais de coordenadas e a QoS;
- Aplicar recorte por distância, redução de amostragem por voxel e remoção de valores discrepantes;
- Validar os resultados do processamento com RViz2 e rosbag.

## 3.1.1 Modelos de dados de LiDAR

O tempo de voo pode ser expresso como $d=c\Delta t/2$. A luz percorre o caminho até o alvo e de volta, portanto a distância de propagação é dividida por dois.

| Mensagem ROS 2 | Dispositivos comuns | Conteúdo | Aplicações típicas |
| --- | --- | --- | --- |
| `sensor_msgs/msg/LaserScan` | LiDAR 2D | Ângulo inicial, resolução angular e matrizes de distância e intensidade | SLAM 2D e desvio de obstáculos em um plano |
| `sensor_msgs/msg/PointCloud2` | LiDAR 3D e câmeras de profundidade | `x/y/z` mais intensidade, número do anel e tempo por ponto opcionais | SLAM 3D, detecção e segmentação do solo |

`PointCloud2` é uma mensagem binária estruturada. Os dispositivos não fornecem todos os mesmos campos, portanto nunca presuma que `intensity`, `ring` ou `time` existam. O `LaserScan` de um LiDAR 2D também pode conter valores NaN, Inf ou fora do intervalo. Os nós subsequentes devem usar `range_min` e `range_max` da mensagem para determinar a validade.

## 3.1.2 Preparação do hardware e da rede

Prepare um J501, ROS 2 Humble, um LiDAR compatível com um driver ROS 2, o cabo de dados necessário e uma fonte de alimentação independente que atenda às especificações. Não alimente um LiDAR de alta potência diretamente por uma porta USB comum. Antes de ligar, verifique a tensão, a corrente de pico, a polaridade e o aterramento.

### LiDAR Ethernet

Se o endereço do LiDAR for `192.168.1.201/24` e sua interface dedicada for `eth1`, configure temporariamente o host da seguinte forma:

```bash
sudo ip addr flush dev eth1
sudo ip addr add 192.168.1.100/24 dev eth1
sudo ip link set eth1 up
ip -br addr show eth1
ping -c 4 192.168.1.201
```

Use os parâmetros reais do manual do dispositivo. Se várias interfaces estiverem na mesma sub-rede, execute `ip route get 192.168.1.201` para confirmar que os pacotes usam a interface correta.

### LiDAR USB ou serial

```bash
lsusb
ls -l /dev/ttyUSB* /dev/ttyACM* 2>/dev/null
sudo dmesg | grep -Ei 'usb|ttyUSB|ttyACM' | tail -50
```

Use uma regra udev para criar um nome persistente para o dispositivo, de modo que a reconexão do sensor não altere seu número `/dev/ttyUSB*`. Gerencie o acesso à porta serial por meio do grupo `dialout` em vez de aplicar `chmod 777` permanentemente.

### Iniciando um driver do fabricante

Os pacotes e parâmetros dos drivers variam conforme o fabricante. Inspecione primeiro o arquivo de inicialização e, em seguida, inicie-o usando este padrão geral:

```bash
source /opt/ros/humble/setup.bash
source ~/robot_ws/install/setup.bash
ros2 launch <lidar_driver_package> <driver_launch_file> \
  <connection_parameters> frame_id:=lidar_link
```

O driver deve publicar pelo menos `/scan` ou `/points_raw`. Se ele publicar mensagens específicas do fabricante e mensagens padrão, o restante deste curso usará a mensagem padrão do ROS 2 sempre que possível.

## 3.1.3 Demonstração de integração do RPLIDAR A1

Esta seção usa o SLAMTEC RPLIDAR A1 para demonstrar o fluxo de trabalho completo de um LiDAR 2D USB, da instalação à visualização. Este é um exemplo concreto; outros LiDARs 2D e 3D também seguem o método geral de integração apresentado acima.

> Antes de continuar, instale o ROS 2 usando o [tutorial para iniciantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners).
> Se estiver usando outro modelo de LiDAR, siga o manual do fabricante.

### Ambiente de demonstração

| Item | Configuração testada |
| --- | --- |
| Dispositivo de computação | reComputer Robotics J5011 |
| Sistema operacional | Ubuntu 22.04.5 LTS, aarch64 |
| ROS 2 | Humble |
| LiDAR | SLAMTEC RPLIDAR A1 |
| Adaptador USB para serial | Silicon Labs CP210x |
| Driver ROS | `rplidar_ros 2.1.4` |
| SDK incluído com o driver | 2.0.0 |

### Instalando o driver

```bash
source /opt/ros/humble/setup.bash
sudo apt update
sudo apt install -y ros-humble-rplidar-ros

ros2 pkg prefix rplidar_ros
ros2 pkg executables rplidar_ros
```

Se precisar modificar o driver, você também pode compilá-lo a partir do código-fonte. Escolha entre o pacote APT e a compilação a partir do código-fonte. Evite confusão entre versões causada por um pacote do espaço de trabalho que se sobreponha ao pacote do sistema.

### Verificando o dispositivo

```bash
lsusb
ls -l /dev/rplidar /dev/ttyUSB0
```

Em condições normais, o dispositivo CP210x e o link simbólico persistente da porta serial aparecem como:

```text
ID 10c4:ea60 Silicon Labs CP210x UART Bridge
/dev/rplidar -> ttyUSB0
```

O pacote do driver instala sua regra udev em:

```text
/lib/udev/rules.d/60-ros-humble-rplidar-ros.rules
```

### Iniciando o driver e verificando o estado

```bash
source /opt/ros/humble/setup.bash
ros2 launch rplidar_ros rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

A taxa de transmissão padrão do A1 é `115200`. Uma inicialização bem-sucedida produziu o seguinte registro:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rplidar_launch.jpg" alt="Starting the LiDAR" /></div>

A comunicação entre o driver e o controlador do LiDAR só está estabelecida quando as informações do dispositivo podem ser lidas e `health status: OK` aparece.

### Visualizando a saída de `/scan`

```bash
ros2 node list
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic echo /scan --once
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/check_topic.jpg" alt="Inspecting the topic" /></div>

Resultados de referência do teste:

| Item de dados | Resultado medido |
| --- | ---: |
| Tipo de mensagem | `sensor_msgs/msg/LaserScan` |
| Referencial de coordenadas | `laser` |
| Amostras por varredura | 1080 |
| Amostras com distância finita | 862 |
| Proporção de amostras válidas | 79,8% |
| Menor distância medida | Aproximadamente 0,121 m |
| Maior distância medida | Aproximadamente 9,768 m |
| Intervalo de distância configurado na mensagem | 0,15–12 m |
| Cobertura da varredura | Quase 360° |
| Taxa média de mensagens ROS | Aproximadamente 7,55 Hz |

O driver informa uma taxa alvo de 10 Hz, enquanto a taxa medida de mensagens ROS foi de aproximadamente 7,55 Hz. A velocidade de rotação mecânica, o modo de varredura e a compensação angular podem afetar o resultado. O valor medido de 0,121 m é menor que o `range_min=0.15 m` declarado; as aplicações não devem tratar esse ponto como um obstáculo confiável.

Inicie o driver e o RViz2 juntos:

```bash
ros2 launch rplidar_ros view_rplidar_a1_launch.py \
  serial_port:=/dev/rplidar
```

Como alternativa, se o driver do LiDAR já estiver em execução, inicie apenas o RViz2:

```bash
rviz2 -d /opt/ros/humble/share/rplidar_ros/rviz/rplidar_ros.rviz
```

Não execute o arquivo de inicialização de visualização enquanto o arquivo de inicialização normal estiver ativo. A inicialização de visualização inicia um segundo `rplidar_node`, fazendo com que os dois nós disputem a porta serial.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/rviz_rplidar.jpg" alt="RPLIDAR data in RViz2" /></div>

## 3.1.4 Demonstração de integração do Livox MID-360

Esta seção usa o Livox MID-360 para demonstrar um LiDAR 3D Ethernet. Ao contrário do RPLIDAR A1, que publica um `LaserScan` bidimensional por uma conexão serial USB, o MID-360 transmite uma nuvem de pontos 3D por uma rede cabeada e também publica dados de IMU em alta frequência.

### Ambiente de demonstração e topologia de rede

| Item | Configuração testada |
| --- | --- |
| Dispositivo de computação | reComputer Robotics J5011 |
| Sistema operacional | Ubuntu 22.04.5 LTS, aarch64 |
| ROS 2 | Humble |
| LiDAR | Livox MID-360 |
| Driver ROS | Livox ROS Driver2 1.2.7 |
| IP cabeado do Jetson | `192.168.1.5` (estático) |
| IP do MID-360 | `192.168.1.3` |

O teste usou dois adaptadores de rede: a interface cabeada conectada diretamente ao LiDAR, enquanto o Wi-Fi manteve o acesso à rede externa. As interfaces estavam em sub-redes diferentes, e o Wi-Fi continuou fornecendo a rota padrão.

```bash
ip -br link
ip -br addr
ip route
```

Configuração de referência:

```text
enP8p1s0   192.168.1.5/24       # Dedicated wired LiDAR interface
wlP1p1s0   192.168.3.188/24     # Wi-Fi external network
```

Verifique a conexão do LiDAR:

```bash
ping -I enP8p1s0 -c 3 192.168.1.3
ip neigh show dev enP8p1s0
```

O teste de referência enviou e recebeu três pacotes com 0% de perda e latência média de aproximadamente 1,6 ms. A interface do LiDAR não precisa de um gateway padrão; adicionar um pode prejudicar a conectividade Wi-Fi.

### Instalando o Livox-SDK2

```bash
cd ~
git clone https://github.com/Livox-SDK/Livox-SDK2.git
cd ~/Livox-SDK2
mkdir -p build
cd build
cmake ..
make -j$(nproc)
sudo make install
sudo ldconfig
```

Após a instalação, a biblioteca compartilhada e os cabeçalhos do SDK normalmente ficam em `/usr/local/lib` e `/usr/local/include`. Verifique-os com:

```bash
ls -l /usr/local/lib/liblivox_lidar_sdk_shared.so
ls -l /usr/local/include/livox_lidar_api.h
```

### Instalação e compilação do Livox ROS Driver2

```bash
mkdir -p ~/ws_livox/src
cd ~/ws_livox/src
git clone https://github.com/Livox-SDK/livox_ros_driver2.git

cd ~/ws_livox/src/livox_ros_driver2
source /opt/ros/humble/setup.bash
./build.sh humble
```

A compilação de referência produziu:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/build_livox_sdk.jpg" alt="Livox driver build output" /></div>

Carregue e inspecione o espaço de trabalho:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 pkg prefix livox_ros_driver2
ros2 pkg executables livox_ros_driver2
```

### Configuração dos endereços IP do host e do LiDAR

Edite a configuração do driver:

```bash
nano ~/ws_livox/src/livox_ros_driver2/config/MID360_config.json
```

As principais configurações do teste de referência são:

```json
{
  "MID360": {
    "host_net_info": {
      "cmd_data_ip": "192.168.1.5",
      "push_msg_ip": "192.168.1.5",
      "point_data_ip": "192.168.1.5",
      "imu_data_ip": "192.168.1.5"
    }
  },
  "lidar_configs": [
    {
      "ip": "192.168.1.3",
      "pcl_data_type": 1,
      "pattern_mode": 0
    }
  ]
}
```

Cada valor de `host_*_ip` deve usar o IP da conexão cabeada do host na mesma sub-rede do MID-360, e não o IP do Wi-Fi. O dispositivo de referência usou portas de controle, envio, nuvem de pontos, IMU e registro na faixa de `56100–56501`. Não as altere sem entender o protocolo.

Após modificar a configuração no diretório de origem, compile novamente:

```bash
cd ~/ws_livox/src/livox_ros_driver2
./build.sh humble
source ~/ws_livox/install/setup.bash
```

### Inicialização da saída personalizada de nuvem de pontos e IMU

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

Quando o driver se conecta com sucesso, o registro de referência contém:

```text
Livox Ros Driver2 Version: 1.2.7
Init lds lidar success!
successfully set lidar attitude, ip: 192.168.1.3
successfully change work mode
successfully enable Livox Lidar imu, ip: 192.168.1.3
livox/imu publish use imu format
livox/lidar publish use livox custom format
```

Inspecione o nó e os tópicos:

```bash
ros2 node list
ros2 topic list -t
ros2 topic info /livox/lidar --verbose
ros2 topic info /livox/imu --verbose
```

Saída de referência:

```text
/livox_lidar_publisher
/livox/lidar [livox_ros_driver2/msg/CustomMsg]
/livox/imu [sensor_msgs/msg/Imu]
```

`CustomMsg` armazena a base de tempo do quadro, a contagem de pontos, o identificador do dispositivo e o vetor de pontos. Cada ponto contém `x/y/z`, refletividade, etiqueta, número da linha de varredura e tempo relativo `offset_time`. O tempo relativo de cada ponto é essencial para corrigir a distorção causada pelo movimento.

### Inicialização do PointCloud2 e do RViz2

Para demonstrar diretamente os dados padrão `PointCloud2` e abrir o RViz2, execute:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 rviz_MID360_launch.py
```

Defina `Fixed Frame` no RViz2 como `livox_frame` e adicione o tópico `PointCloud2` publicado pelo driver. `msg_MID360_launch.py` destina-se a algoritmos que exigem campos por ponto da Livox, enquanto `rviz_MID360_launch.py` é mais adequado à visualização padrão de nuvens de pontos e ao fluxo geral de pré-processamento desta lição.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing/images/pointcloud2_view.jpg" alt="PointCloud2 view" /></div>

### Desempenho medido dos dados

```bash
ros2 topic echo /livox/lidar --once --field header.frame_id
ros2 topic echo /livox/lidar --once --field point_num
ros2 topic echo /livox/lidar --once --field lidar_id
ros2 topic hz /livox/lidar
ros2 topic hz /livox/imu
ros2 topic bw /livox/lidar
```

Resultados do teste de referência:

| Item de dados | Resultado medido |
| --- | ---: |
| Referencial da nuvem de pontos | `livox_frame` |
| Pontos por quadro | 19.968 |
| Taxa média da nuvem de pontos | 10,00 Hz |
| Faixa de períodos da nuvem de pontos | 0,092–0,108 s |
| Taxa média da IMU | 199,99 Hz |
| Faixa de períodos da IMU | 0,004–0,006 s |
| Largura de banda da nuvem de pontos | Aproximadamente 3,8 MB/s |
| Tamanho da mensagem da nuvem de pontos | Aproximadamente 0,40 MB |

Essa largura de banda indica que nuvens de pontos brutas exigem uma conexão cabeada estável. Continue inspecionando as estatísticas da interface de rede:

```bash
ip -s link show enP8p1s0
```

Preste atenção especial a `errors`, `dropped`, `overrun` e `carrier` de RX/TX. O teste de referência não observou erros na interface de rede, pacotes descartados, desconexões do dispositivo ou tempos limite do driver.

O relatório de teste registrou uma aceleração linear no eixo Z da IMU de aproximadamente `0.98` enquanto o dispositivo estava parado. Como a unidade padrão da aceleração linear em `sensor_msgs/msg/Imu` é `m/s²`, essa magnitude, por si só, não comprova que o valor da IMU está correto. Confirme as unidades do driver, os eixos de coordenadas e se a gravidade está incluída; em seguida, compare a magnitude da aceleração com aproximadamente `9.81 m/s²`.

## 3.1.5 Lista de verificação após a integração

Para um LiDAR 2D:

```bash
ros2 topic info /scan --verbose
ros2 topic hz /scan
ros2 topic bw /scan
ros2 topic echo /scan --once --field header
```

Para um LiDAR 3D:

```bash
ros2 topic info /points_raw --verbose
ros2 topic hz /points_raw
ros2 topic bw /points_raw
ros2 topic echo /points_raw --once --field header
ros2 topic echo /points_raw --once --field fields
```

Confirme:

- A taxa está próxima do valor estável medido para o dispositivo no modo atual;
- `header.stamp` é diferente de zero e aumenta a cada quadro;
- `header.frame_id` identifica um referencial explícito do sensor;
- O alcance, a cobertura angular e o período de `LaserScan` são razoáveis;
- `PointCloud2` contém pelo menos `x/y/z`, e todos os campos adicionais necessários realmente existem;
- As configurações de QoS do publicador e do assinante são compatíveis. Sensores de alta taxa normalmente usam o perfil de QoS de dados de sensor de melhor esforço.

## 3.1.6 Fluxo de pré-processamento de dados

### LaserScan 2D

```text
/scan → Remove NaN/Inf → Filter by range_min/range_max
      → Apply range crop → Optional angle/robot-body mask → /scan_filtered
```

Preserve os valores originais de `header.stamp`, `frame_id`, dos campos de ângulo e dos campos de tempo durante a filtragem. Distâncias inválidas normalmente são representadas por infinito positivo em vez de zero, para que os algoritmos subsequentes não as interpretem como obstáculos em contato com o LiDAR.

Exemplo da lógica principal:

```python
import math

max_keep_range = min(8.0, msg.range_max)
filtered_ranges = [
    value
    if math.isfinite(value) and msg.range_min <= value <= max_keep_range
    else math.inf
    for value in msg.ranges
]
```

`8.0 m` é apenas um ponto de partida para um experimento em ambiente interno. Ajuste-o ao ambiente e ao alcance do mapa de custos de navegação. Meça a máscara do corpo do robô a partir da instalação real; não copie ângulos de outro robô.

### PointCloud2 3D

```text
Raw cloud → Remove NaN/Inf → Crop range and robot-body region
          → Voxel downsampling → Outlier removal → Frame transform → Publish
```

O recorte por alcance mantém apenas a região necessária ao algoritmo e exclui a caixa delimitadora do próprio robô. A redução de amostragem por voxel divide o espaço em uma grade com células de aresta $l$ e mantém um ponto representativo por voxel:

- Comece com `0.03–0.05 m` para cenas internas detalhadas;
- Comece com `0.10–0.20 m` para cenas externas ou de longo alcance;
- O tamanho do voxel não deve exceder o tamanho do menor obstáculo que precisa ser preservado.

A remoção estatística de valores discrepantes rejeita pontos anormais de acordo com sua distância média aos vizinhos. A remoção de valores discrepantes por raio exige um número mínimo de vizinhos dentro de um determinado raio. Ambas têm alto custo computacional; não filtre excessivamente apenas para tornar a visualização mais limpa.

Exemplo do fluxo principal do PCL:

```cpp
pcl::CropBox<pcl::PointXYZI> crop;
crop.setInputCloud(input);
crop.setMin(Eigen::Vector4f(-10.0f, -10.0f, -0.3f, 1.0f));
crop.setMax(Eigen::Vector4f( 10.0f,  10.0f,  2.0f, 1.0f));
crop.filter(*cropped);

pcl::VoxelGrid<pcl::PointXYZI> voxel;
voxel.setInputCloud(cropped);
voxel.setLeafSize(0.05f, 0.05f, 0.05f);
voxel.filter(*downsampled);

pcl::StatisticalOutlierRemoval<pcl::PointXYZI> sor;
sor.setInputCloud(downsampled);
sor.setMeanK(20);
sor.setStddevMulThresh(1.0);
sor.filter(*output);
```

Preserve o carimbo de tempo de entrada e o `frame_id` durante toda a transformação; caso contrário, a sincronização e a consulta de TF posteriores falharão.

### Conversão de LaserScan em uma nuvem de pontos

`laser_geometry` converte um `LaserScan` 2D em `PointCloud2`, permitindo a visualização unificada ou o uso com algoritmos de nuvem de pontos:

```bash
sudo apt install -y ros-humble-laser-geometry
```

A conversão exige uma TF correta. Quando o robô se move, uma varredura completa não é capturada em um único instante. Use `time_increment`, dados da IMU ou odometria para compensar a distorção causada pelo movimento, conforme descrito na Seção 3.3.

## 3.1.7 Gravação e reprodução

Exemplo com A1 2D:

```bash
mkdir -p ~/bags/m3_rplidar_a1
ros2 bag record -o ~/bags/m3_rplidar_a1/raw \
  /scan /scan_filtered /tf /tf_static
```

Exemplo com LiDAR 3D:

```bash
mkdir -p ~/bags/m3_lidar
ros2 bag record -o ~/bags/m3_lidar/raw \
  /points_raw /points_filtered /tf /tf_static
```

Exemplo de nuvem de pontos personalizada e IMU do MID-360:

```bash
mkdir -p ~/bags/m3_mid360
ros2 bag record -o ~/bags/m3_mid360/raw \
  /livox/lidar /livox/imu /tf /tf_static
```

Reproduza uma gravação com:

```bash
ros2 bag play <bag_directory>/raw/raw_0.db3 --clock
```

Defina `use_sim_time` como `true` para os nós de processamento e o RViz2. Misturar o tempo do sistema com o tempo da gravação geralmente causa erros de extrapolação de TF para o passado ou para o futuro.

## Solução de problemas

| Sintoma | Possível causa | Abordagem de diagnóstico |
| --- | --- | --- |
| Nenhuma porta serial aparece para um LiDAR USB | Problema no cabo de dados, na porta, no hub, na alimentação ou no udev | Inspecione `lsusb` e `dmesg`; substitua o cabo ou use outra porta |
| Tempo limite de operação da porta serial | Nós duplicados disputam a porta ou o controlador do LiDAR não responde | Inspecione `pgrep`, `fuser` e o cabo de comunicação do LiDAR |
| O LiDAR Ethernet responde ao ping, mas não envia dados | IP ou porta de destino incorretos, firewall ou interface multicast | Verifique os parâmetros de inicialização, o roteamento e os registros do driver |
| O RViz2 não exibe dados | Incompatibilidade de QoS, tópico ou Fixed Frame | Inspecione `topic info --verbose` e TF |
| A nuvem de pontos fica curvada durante o movimento | Ocorre movimento durante a varredura sem correção de distorção | Sincronize o tempo conforme a Seção 3.3 e compense com IMU/odometria |
| O uso da CPU está muito alto | Pontos em excesso ou ordem ineficiente dos filtros | Recorte e reduza a amostragem antes da filtragem por vizinhança |
| Pontos anormais aparecem a curta distância | As medições estão abaixo do alcance mínimo confiável do sensor | Filtre de acordo com `range_min` |

## Resumo

Esta lição estabeleceu um fluxo de trabalho geral de integração, inspeção, pré-processamento e reprodução para LiDARs 2D e 3D. As demonstrações do RPLIDAR A1 e do Livox MID-360 mostraram o comportamento real de um LiDAR 2D USB e de um LiDAR 3D Ethernet. A próxima lição integra dados de IMU, GNSS/GPS e CAN-FD para fornecer informações de atitude, posição global e velocidade das rodas para a fusão de sensores.

## Referências

- [ROS 2 Humble: sensor_msgs](https://docs.ros.org/en/humble/p/sensor_msgs/)
- [ROS 2 Humble: LaserScan](https://docs.ros.org/en/humble/p/sensor_msgs/msg/LaserScan.html)
- [ROS 2 Humble: laser_geometry](https://docs.ros.org/en/humble/p/laser_geometry/)
- [Branch ROS 2 do SLAMTEC rplidar_ros](https://github.com/Slamtec/rplidar_ros/tree/ros2)
- [Manual do usuário do RPLIDAR A1](https://bucket-download.slamtec.com/af084741a46129dfcf2b516110be558561d55767/LM108_SLAMTEC_rplidarkit_usermanual_A1M8_v2.2_en.pdf)
- [Livox-SDK2](https://github.com/Livox-SDK/Livox-SDK2)
- [Livox ROS Driver2](https://github.com/Livox-SDK/livox_ros_driver2)
- [Point Cloud Library: Filtros](https://pointclouds.org/documentation/group__filters.html)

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
