---
title: "5.2 SLAM completo: fechamento de loop e otimização do mapa global"
description: "Curso completo de robótica móvel: 5.2 SLAM completo: fechamento de loop e otimização do mapa global"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_complete_slam_loop_closure_optimization
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 5.2 SLAM completo: fechamento de loop e otimização do mapa global

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-optimized-map.png" alt="RTAB-Map map comparison before and after optimization: loop closure and global optimization significantly reduce error accumulation" /></div>

*Fonte da imagem: https://learn-udacity.top/udrb552921/Robotics%20Software%20Engineer%20v5.0.0/Part%2006-Module%2001-Lesson%2004_GraphSLAM/18.%20RTAB-Map%20Optimization%20and%20Output.html*

Na aula anterior, apresentamos os fundamentos da estimativa de movimento de robôs e implementamos a estimativa de pose em tempo real. No entanto, também identificamos um problema: embora os algoritmos de estimativa de movimento possam calcular continuamente a posição e a orientação do robô, eles não conseguem evitar completamente o acúmulo de erros. Por exemplo, um robô percorre o corredor de um escritório e, por fim, retorna ao ponto de partida. Embora o robô tenha realmente retornado à posição original, a trajetória estimada pela odometria pode não se fechar.

Então, um robô pode reconhecer lugares que já visitou e usar essas informações para corrigir sua trajetória anterior? Esse é um dos principais problemas que o SLAM (localização e mapeamento simultâneos) resolve e é o foco desta aula. Nesta aula, vamos nos concentrar no fechamento de loop e na otimização do grafo de poses e usar o RTAB-Map no Jetson J501 para implementar um fluxo completo de mapeamento SLAM com RGB-D.

Objetivos de aprendizagem desta aula:

- **Entender a arquitetura completa de SLAM**: distinguir a odometria do front-end da otimização do back-end;
- **Dominar o fechamento de loop**: entender como um robô reconhece lugares que já visitou;
- **Entender a otimização do grafo de poses**: aprender como a trajetória global e o mapa são corrigidos;
- **Concluir o experimento com RTAB-Map**: implementar o fechamento de loop, a otimização do mapa e a verificação dos resultados.

## 1. Da odometria ao SLAM

Seja usando VO, VIO ou LIO, cada estimativa pode conter erros. À medida que o robô continua se movendo, esses erros se acumulam gradualmente. Essa deriva cria um problema direto: quando o robô passa pela mesma posição em momentos diferentes, ele pode registrar incorretamente o mesmo objeto em locais diferentes no mapa.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-loop-closure-path.png" alt="Closed-loop path illustration: the estimated trajectory (orange) and the true starting point (blue) do not precisely coincide" /></div>

Para reduzir esse erro acumulado, um sistema SLAM completo geralmente não depende apenas das estimativas de movimento dos quadros mais recentes. Em vez disso, ele compara novas observações dos sensores com o mapa já construído. Quando o robô passa novamente por uma posição visitada anteriormente, o SLAM tem a oportunidade de descobrir uma relação entre a posição atual e uma posição anterior. Esse processo é chamado de fechamento de loop.

Portanto, em comparação com a odometria, que se concentra principalmente na estimativa contínua de movimento, o SLAM completo não apenas estima o movimento do robô, mas também corrige a trajetória usando observações anteriores e mantém um mapa do ambiente com melhor consistência global.

## 2. O fluxo de trabalho principal de um sistema SLAM completo

Um sistema SLAM típico não apenas precisa estimar o movimento do robô por meio da odometria do front-end, mas também registra observações anteriores, reconhece cenas pelas quais passa novamente e usa essas informações para otimizar a trajetória do robô. Todo o processo pode ser resumido como:

`Motion estimation` → `Pose graph construction` → `Loop closure` → `Global optimization` → `Map update`.

### 2.1 Quadros-chave e construção do grafo de poses

Enquanto o robô se move, a odometria do front-end estima continuamente novas poses. Um sistema SLAM completo também precisa registrar as relações entre essas poses. Para evitar a carga computacional de armazenar todos os dados dos sensores, muitos algoritmos SLAM selecionam observações representativas para formar **quadros-chave** ou nós do mapa. Esses nós e suas relações formam um **grafo de poses**.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-pose-graph.png" alt="Pose graph example: nodes T0–T4 connected by odometry constraints" /></div>

Em um grafo de poses:

- Nó: representa a pose do robô em determinado momento;
- Aresta: representa a restrição de movimento relativo entre duas poses.

Inicialmente, essas restrições vêm principalmente da odometria. No entanto, como a odometria acumula erros, as restrições entre nós adjacentes, por si só, ainda não conseguem garantir a consistência global de todo o mapa. Portanto, o SLAM também precisa criar restrições adicionais a partir de observações anteriores.

### 2.2 Fechamento de loop e criação de restrições

Suponha que um robô saia do escritório, passe por um corredor e retorne ao escritório. Embora as posições obtidas pela odometria nos dois momentos possam ser diferentes, elas correspondem ao mesmo lugar. A tarefa do fechamento de loop é descobrir essa relação entre uma posição anterior e a posição atual.

Tomando o RTAB-Map como exemplo, ele pode usar características visuais e um modelo de saco de palavras para recuperar observações anteriores semelhantes à imagem atual e, em seguida, confirmar se um loop realmente ocorreu por meio de verificações de consistência geométrica.

Todo o processo consiste principalmente em três etapas:

1. **Busca de cenas**: encontrar posições nas observações anteriores que sejam semelhantes à cena atual;
2. **Verificação geométrica**: usar a correspondência de características e relações geométricas para descartar correspondências incorretas;
3. **Restrição de loop**: criar uma nova restrição de pose entre o nó atual e um nó anterior.

Observe que o fechamento de loop não consiste apenas em avaliar se duas imagens parecem semelhantes. Por exemplo, dois corredores parecidos não correspondem necessariamente à mesma posição. Se uma restrição de loop for criada incorretamente, ela poderá distorcer todo o mapa. Portanto, uma verificação geométrica confiável é muito importante.

### 2.3 Otimização do grafo de poses e atualização do mapa

Quando o fechamento de loop é bem-sucedido, o sistema SLAM adiciona uma nova restrição ao grafo de poses existente. Nesse ponto, pode surgir uma contradição: a odometria indica que a posição atual do robô ainda está a certa distância do ponto de partida, enquanto o fechamento de loop descobriu que o robô já retornou para perto desse ponto.

A função da otimização do grafo de poses é combinar essas restrições e recalcular um conjunto mais consistente de poses do robô.

A otimização não move simplesmente o ponto final para o ponto inicial. Em vez disso, ela ajusta conjuntamente as poses dos nós relevantes, levando em conta as restrições de odometria, as restrições de loop e suas respectivas incertezas. Quando as poses são ajustadas, as nuvens de pontos ou outros dados de mapa gerados a partir dessas poses também podem ser realinhados, reduzindo problemas como imagens fantasma no mapa e paredes desalinhadas. No ROS 2, essa correção global geralmente é refletida pela transformação de coordenadas `map → odom`.

Dessa forma, o robô pode manter suas estimativas contínuas de movimento local e usar o SLAM para obter posições corrigidas no mapa global.

## 3. Prática: SLAM completo com RTAB-Map

Aprendemos o fluxo de trabalho principal de um sistema SLAM completo. Em seguida, usaremos a câmera Orbbec Gemini 2 e o RTAB-Map para implementar o mapeamento com quadros-chave, o fechamento de loop e a otimização do mapa global.

A maior diferença entre este experimento e a aula anterior é que a aula anterior se preocupava apenas com o movimento da câmera, enquanto esta aula também usa observações anteriores para corrigir a trajetória e construir um mapa do ambiente com consistência global.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-gemini2-dataflow.png" alt="Orbbec Gemini 2 and RTAB-Map data flow: RGB-D observations are used by both the odometry and the SLAM back-end" /></div>

### 3.1 Preparação do ambiente de software

Antes de iniciar o experimento de SLAM, precisamos confirmar que o Jetson tem o ROS 2, o driver da câmera Orbbec, o RTAB-Map e as ferramentas de desenvolvimento relacionadas instalados. Se algum software já estiver instalado, você poderá pular a etapa de instalação correspondente e continuar verificando o próximo componente, para evitar reinstalações.

**Verificar o ROS 2 Humble**

O ROS 2 é a base de software deste experimento. Tanto o driver da câmera Orbbec quanto o RTAB-Map precisam ser executados em um ambiente ROS 2.

```bash
ls /opt/ros/
source /opt/ros/humble/setup.bash
echo $ROS_DISTRO
ros2 --help
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-ros2-humble-check.png" alt="Checking the ROS 2 Humble environment in a terminal" /></div>

Se o resultado for `humble` e `ros2 --help` exibir as informações de ajuda corretamente, o ambiente de linha de comando do ROS 2 estará disponível. Caso contrário, consulte o [Guia para iniciantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners) para instalar o ROS.

**Verificar as ferramentas de compilação e de gerenciamento de dependências**

O driver Orbbec para ROS 2 pode precisar ser compilado a partir do código-fonte, portanto, são necessárias ferramentas como Git, CMake, Colcon e rosdep.

```bash
git --version
cmake --version
colcon version-check
rosdep --version
```

Se todos os comandos exibirem informações de versão normalmente, as ferramentas necessárias estarão disponíveis e você poderá continuar verificando o driver Orbbec. Se aparecer `command not found`, instale as ferramentas ausentes.

**Verificar o driver Orbbec Gemini 2**

Certifique-se de que o ambiente ROS 2 esteja carregado. Se você já criou um espaço de trabalho `~/ros2_ws`, carregue também o ambiente dele:

```bash
source /opt/ros/humble/setup.bash

if [ -f ~/ros2_ws/install/setup.bash ]; then
  source ~/ros2_ws/install/setup.bash
fi

ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
ros2 run orbbec_camera list_devices_node
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-orbbec-driver-check.png" alt="Checking the Orbbec Gemini 2 driver and device recognition in a terminal" /></div>

Se o programa reconhecer a Gemini 2 e exibir informações do dispositivo, a conexão da câmera e o acesso ao SDK estão funcionando normalmente. Caso contrário, execute os comandos a seguir para instalar o driver.

```bash
# Download the source code
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
git clone -b v2-main https://github.com/orbbec/OrbbecSDK_ROS2.git
cd ~/ros2_ws

# Install the driver
sudo rosdep init
rosdep update
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --cmake-args -DCMAKE_BUILD_TYPE=Release
source ~/ros2_ws/install/setup.bash

# Configure permissions
cd ~/ros2_ws/src/OrbbecSDK_ROS2/orbbec_camera/scripts
sudo bash install_udev_rules.sh
sudo udevadm control --reload-rules
sudo udevadm trigger

# Check the environment
ros2 pkg prefix orbbec_camera
ls /etc/udev/rules.d/99-obsensor-libusb.rules
```

**Instalar o RTAB-Map**

O RTAB-Map fornece pacotes binários para o ROS 2 Humble, que podem ser instalados diretamente com o apt:

```bash
sudo apt update
sudo apt install -y ros-humble-rtabmap-ros
ros2 pkg list | grep rtabmap
```

Se a saída não estiver vazia, você poderá continuar configurando o ambiente de visualização.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-rtabmap-pkg-list.png" alt="Checking the installed RTAB-Map packages in a terminal" /></div>

**Verificar as ferramentas de visualização e depuração**

```bash
command -v rviz2
command -v rtabmap-databaseViewer
ros2 pkg prefix tf2_tools
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-tools-check.png" alt="Checking rviz2, rtabmap-databaseViewer and tf2_tools in a terminal" /></div>

Se as três ferramentas forem encontradas, seu dispositivo já terá as ferramentas de visualização necessárias para os experimentos posteriores. Caso contrário, consulte o [Guia para iniciantes](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners) para instalá-las.

### 3.2 Iniciando o SLAM com RTAB-Map

#### Iniciar a câmera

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

#### Iniciar o SLAM

```bash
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
  database_path:=$HOME/slam_maps/m5_2_gemini2.db \
  rtabmap_viz:=true \
  rviz:=false
```

Esses parâmetros são fornecidos pelo arquivo de inicialização oficial do RTAB-Map para ROS 2. Em particular, `visual_odometry:=true` inicia o nó de odometria RGB-D, portanto, não é necessário executar `rgbd_odometry` separadamente.

Os principais parâmetros são os seguintes:

| Parâmetro | Descrição |
|-|-|
| `visual_odometry:=true` | Inicia automaticamente a odometria visual RGB-D |
| `frame_id:=camera_link` | Usa o corpo da câmera como referência de movimento |
| `vo_frame_id:=odom` | Define o referencial de coordenadas da odometria local |
| `approx_sync:=true` | Usa sincronização temporal aproximada |
| `qos:=2` | Recebe dados dos sensores com QoS de melhor esforço |
| `publish_tf_odom:=true` | Publica a transformação TF da odometria local |
| `publish_tf_map:=true` | Publica a transformação TF de correção do mapa global |
| `database_path` | Local onde o banco de dados SLAM é salvo |
| `rtabmap_viz:=true` | Ativa a interface de visualização do RTAB-Map |

Se você executar o programa via SSH em um ambiente sem interface gráfica, defina `rtabmap_viz:=false` para evitar falhas na inicialização da interface gráfica.

Para o primeiro experimento, use um novo nome de arquivo para o banco de dados. Se já existir um banco de dados com o mesmo nome, o RTAB-Map poderá carregar e continuar usando o mapa anterior.

### 3.3 Observando o mapeamento SLAM em tempo real

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-loop.png" alt="RTAB-Map Database Viewer: 3D map, odometry and loop closure views" /></div>

Primeiro, mantenha a câmera apontada para uma área com textura bem definida, como uma mesa, um batente de porta ou cartazes em uma parede, e depois mova a câmera lentamente. Em condições normais, o mapa se expande gradualmente conforme a câmera se move, e novos nós continuam sendo adicionados ao grafo de poses.

**Para verificar o fechamento de loop e a otimização do grafo, este experimento exige que a câmera observe novamente posições visitadas anteriormente.**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-map-labels.png" alt="RTAB-Map map visualization: Table, Cabinet, Equipment labels and a closed trajectory" /></div>

### 3.4 Visualizando o mapa com o Database Viewer

Após o experimento, pressione CTRL+C na janela do terminal para interromper o programa SLAM e aguarde o salvamento do mapa. Em seguida, use a ferramenta Database Viewer do RTAB-Map para inspecionar o mapa SLAM salvo.

Execute-a em um terminal com ambiente gráfico:

```bash
rtabmap-databaseViewer ~/slam_maps/m5_2_gemini2.db
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization/images/m5-2-database-viewer-saved.png" alt="RTAB-Map Database Viewer: inspecting the saved SLAM database" /></div>

Após abrir o banco de dados, recomendamos verificar se os nós de poses anteriores, as restrições de fechamento de loop, a trajetória otimizada e o mapa de nuvem de pontos são consistentes com o ambiente capturado. Esta lição exige apenas salvar e inspecionar o banco de dados SLAM. A seção M5.5 abordará também o carregamento do mapa, a relocalização e a exportação do mapa de navegação 2D necessário para o Nav2.

## 4. Resumo

Nesta lição, aprendemos os princípios fundamentais de funcionamento de um sistema SLAM completo e realizamos um experimento de SLAM RGB-D no Jetson usando a Orbbec Gemini 2 e o RTAB-Map.

Do ponto de vista do fluxo de trabalho do sistema:

- A odometria visual estima continuamente o movimento da câmera e fornece informações de pose local;
- O grafo de poses gerencia as poses anteriores e suas restrições;
- O fechamento de loop reconhece cenas visitadas anteriormente e cria novas restrições entre posições anteriores;
- A otimização global ajusta as poses relevantes de acordo com essas restrições, melhorando a consistência global da trajetória e do mapa.

Com este experimento, não apenas implementamos o mapeamento em tempo real, mas também aprendemos a inspecionar os resultados do fechamento de loop, analisar a qualidade do mapa e salvar e visualizar bancos de dados SLAM. No entanto, a trajetória, o grafo de poses e as nuvens de pontos gerados por um sistema SLAM não conseguem resolver diretamente todos os problemas de compreensão espacial do robô. Quando um robô precisa avaliar quanto espaço um obstáculo ocupa, a distância entre a extremidade de um braço robótico e o tampo de uma mesa ou se um caminho mantém uma distância segura dos obstáculos, é necessária uma representação geométrica 3D mais adequada à computação espacial.

---

## Suporte técnico e discussão sobre produtos

Obrigado por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a melhor possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
