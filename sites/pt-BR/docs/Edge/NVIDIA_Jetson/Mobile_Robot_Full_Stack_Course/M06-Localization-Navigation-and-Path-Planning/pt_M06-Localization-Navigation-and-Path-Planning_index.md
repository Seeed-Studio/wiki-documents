---
title: "M6 Camada de Decisão: Localização, Navegação e Planejamento de Trajetória"
description: "Curso full-stack de robótica móvel: M6 Camada de Decisão: Localização, Navegação e Planejamento de Trajetória (4 horas-aula)"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_localization_navigation_and_path_planning_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações dos experimentos: [repositório GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M6 Camada de Decisão: Localização, Navegação e Planejamento de Trajetória

O M3 fornece sensores e odometria contínua; o M5 estabelece mapas; o M6 os utiliza para decisões de navegação. Siga **iniciar a fonte → gravar rosbag → mapear com LiDAR → salvar → relocalizar → planejar globalmente → detectar obstáculos/desviar localmente → fundamentos de múltiplos robôs** com a simulação do chassi do curso e, depois, prepare-se para o trabalho posterior com o hardware J501.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Navigation architecture" /></div>

*Figura M6-1: sensoriamento, estimação, localização, planejamento e controle têm interfaces e critérios de aceitação distintos.*

## Aulas e Objetivos

| Aula | Princípios | Prática/entregas |
| --- | --- | --- |
| [6.1 Configuração do Nav2](6.1_Nav2_Setup_and_Configuration.md) | TF, EKF, AMCL, ciclo de vida, árvores de comportamento | Mapeamento em tempo real, salvamento/recarga, navegação condicionada à relocalização |
| [6.2 Algoritmos de planejamento](6.2_Global_and_Local_Path_Planning.md) | Dijkstra/A*/Theta*, DWB/MPPI/RPP, mapas de custo | Comparação em cenário fixo, controle local isolado, falhas |
| [6.3 Obstáculos e previsão](6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) | RANSAC de solo, agrupamento, teoria de rastreamento/previsão | Visualização de pontos/caixas detectados e trajetórias; extensões de previsão |
| [6.4 Fundamentos de múltiplos robôs](6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | DDS, namespaces/TF, líder-seguidor, tratamento de falhas | Comunicação e geometria de objetivos offline; integração de dois robôs pendente |

Uma hora de aula preparada por lição. Downloads, ajustes repetidos, avaliação completa da previsão e trabalho com hardware devem ser feitos antes ou depois da aula. Os textos das quatro aulas contêm princípios, fórmulas, ilustrações, instruções e critérios de avaliação, sem apresentar a integração planejada como resultado medido.

## Pré-requisitos e Ambiente

- [M1.4 ROS 2](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md): nós/tópicos/ações/lançamento.
- [M3.1 LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md): formatos de pontos/parâmetros extrínsecos.
- [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md): fusão de rodas/IMU.
- [M5.1 estimação de movimento](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md): VO/VIO/LIO, Fast-LIO2 e odometria; o Fast-LIO2 não está em execução aqui.
- [M5.2 SLAM completo](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md): fechamento de laço, grafos de poses e otimização global.
- [M5.5 gerenciamento de mapas e interfaces de navegação](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md): capítulo reservado para a transição no curso, com texto da aula pendente; este módulo fornece o fluxo de trabalho 2D executável.
- [M4.2 rastreamento](../M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md): extensões opcionais de visão/múltiplos objetos.

| Item | Configuração de referência do curso |
| --- | --- |
| SO/ROS | Ubuntu 22.04 / Humble |
| Simulação | Fortress 6.16.0 / chassi diferencial derivado de STEP |
| Navegação | Ambiente registrado com Nav2 1.1.20; configuração de referência AMCL + MPPI |
| Odometria | `robot_localization`, velocidade longitudinal dos encoders e taxa de guinada da IMU |
| LiDAR | Sensor 3D de raios regulares que aproxima o campo de visão do MID-360, sem varredura nativa Livox |
| Mapas | Observações de SLAM em tempo real; mapa de referência pré-construído apenas para comparações explícitas |
| Hardware | PC de desenvolvimento para simulação; J501/chassi/LiDAR posteriormente, dois conjuntos para formação |

O ROS 2 não é um simulador de física. O curso usa Fortress e `ros_gz_bridge`; os comandos de exemplo do Classic não são substitutos diretos. Livox real com CustomMsg, temporização por ponto e Fast-LIO exige adaptação separada.

## Interface de Simulação e O Que Observar

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="J501 chassis, multi-room Gazebo world, and entity tree" /></div>

*Figura M6-2: a interface real do Gazebo. A visualização 3D mostra o chassi, paredes, portas e prateleiras; a árvore de entidades lista as entidades da cena. Esta captura de tela usa o mundo de navegação. O mapeamento usa a mesma disposição estática, sem o cone adicionado para o desvio posterior.*

Após iniciar o fluxo de trabalho abaixo, use estas visualizações em conjunto:

| Visualização | O que observar | Experimento |
| --- | --- | --- |
| Gazebo, mostrado acima | Movimento físico do chassi, portas, obstáculos e contatos; verifique paredes e prateleiras na árvore de entidades | 6.1 levantamento para mapeamento, 6.2 desvios entre salas, 6.3 desvio de cone |
| RViz2 | `/map`, varreduras, TF, trajetória global, mapa de custo local e caixas de agrupamentos | Alinhar as saídas de sensoriamento e planejamento com a cena física |
| Figura exportada do algoritmo | Trajetória de referência inicial, percurso estimado e um quadro de detecção com marcação de tempo | Salvar comparações e inspecionar falhas |

Mantenha a simulação do Gazebo em execução: pausá-la interrompe `/clock` e impede que o mapeamento e a navegação avancem normalmente. Verifique se um objeto visível também produz a resposta esperada na varredura e no mapa de custo no RViz. O mundo 3D em si não é o mapa SLAM.

## Pré-requisito Comum: Grave Primeiro

Siga o [laboratório de rosbag](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) para entradas simuladas e físicas: inspecione as fontes, grave antes do movimento, inspecione após a parada e, em seguida, reproduza. Use bags separados para mapeamento e navegação. O laboratório fornece configurações de relógio/QoS e comandos separados de reprodução para entradas brutas e saídas gravadas. As figuras históricas e o JSON de validação não incluem os bags originais; preserve-os nas próximas capturas.

**Já tem um bag gravado?** Siga os [comandos para dois terminais na seção 0](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). A inicia `replay.launch.py`; B define `BAG="/your/data/path/bag"` e executa `ros2 bag info "$BAG"` e `ros2 bag play "$BAG"` com a lista de entradas permitidas. Informe o diretório que contém `metadata.yaml` e todos os segmentos de dados. `replay.launch.py` não tem argumento `bag:=`. O mapeamento e a detecção offline podem usar diretamente as entradas existentes; a navegação em tempo real usa o mapa salvo resultante.

## Fluxo de Trabalho Principal

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping-to-navigation phases" /></div>

*Figura M6-3: salvar não interrompe automaticamente o SLAM nem inicia o AMCL.*

Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

Primeiro, inicie a gravação em um terminal C separado; aguarde as assinaturas das entradas antes de fazer o levantamento em B:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
ros2 run j501_navigation save_map --output build/m06_maps/office
```

Primeiro, pressione Ctrl+C em C para fechar e inspecionar o bag de mapeamento; depois, interrompa A e inicie a navegação:

```bash
# C
ros2 bag info build/m06_sessions/mapping_sim_01/bag
# A: Ctrl+C, then
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

Após o início da navegação, grave um novo bag em C e confirme as entradas antes da relocalização/navegação em B:

```bash
# C
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

Em B:

```bash
ros2 run j501_navigation relocalize --pose 0 0 0
# Wait for succeeded=true before navigation
ros2 run j501_navigation navigate --planner astar --controller MPPI --goal 9 5.7 0
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

Consulte 6.1 para verificações, referenciais e solução de problemas. `build/m06_maps/` é uma saída local; clones recém-criados exigem um levantamento. Um mapa EKF local existente pode ser selecionado com `map:="$PWD/build/m06_maps/ekf/office.yaml"`. O objetivo do mapa de referência `(4.5,2.7)` difere do objetivo do mapa medido `(9,5.7)`.

Após a navegação, interrompa o movimento e exporte os resultados; depois, pressione Ctrl+C em C e execute `ros2 bag info build/m06_sessions/navigation_sim_01/bag`.

## Interfaces Compartilhadas

| Interface | Responsabilidade |
| --- | --- |
| `/wheel/odometry`, `/imu/data` | Entradas simuladas; substitua pelos drivers de hardware do M3 |
| `/odom`, `odom → base_footprint` | EKF, publicador TF único |
| `/livox/lidar` | PointCloud2; o nome não implica simulação nativa do MID-360 |
| `/scan` | Projeção por altura para SLAM/AMCL/limpeza |
| `/perception/obstacles` | Pontos fora do solo que marcam o mapa de custo local |
| `/perception/boxes`, `/perception/detections` | Geometria, não IDs persistentes ou classes semânticas |
| `/map`, `map → odom` | SLAM durante o mapeamento; servidor de mapas/AMCL posteriormente |
| `/cmd_vel` | Twist do controlador para o acionamento nesta configuração de referência do Humble |
| `/clock` | Tempo de simulação; o hardware usa o tempo do sistema |

## Evidências e Trabalho Restante

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Measured trajectory and LiDAR cluster output" /></div>

*Figura M6-4: trajetória estimada e um quadro de detecção com marcação de tempo, com uma projeção ortográfica do agrupamento 3D.*

Os programas, as configurações e os registros independentes estão no [pacote de navegação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/README.md) e no [diretório de validação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation). Diferentes cenários e versões de configuração devem ser avaliados separadamente, sem serem combinados em uma classificação universal de desempenho.

Pendente: adaptação nativa do MID-360/Fast-LIO, rastreamento em múltiplos quadros, previsão de dois segundos, controle preditivo, coordenação on-line de múltiplos robôs e experimentos físicos. As lições 6.3/6.4 apresentam teoria, interfaces e exercícios, mas os resultados permanecem pendentes.

As tabelas de hardware aguardam modelos medidos, parâmetros extrínsecos, covariância, local, velocidade, trajetórias, fotos, vídeos e falhas. Massa, atrito e suspensão simulados continuam sendo estimativas. Envie mapas e gráficos, versões e configurações, registros de localização, planejamento e controle, figuras do detector e análise de falhas. Identifique como pendentes os trabalhos de hardware não realizados.

O [diretório de imagens](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/images/README.md) inclui arquivos-fonte editáveis do draw.io, ilustrações SVG/PNG e código de regeneração; as capturas de tela das medições permanecem no pacote complementar.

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
