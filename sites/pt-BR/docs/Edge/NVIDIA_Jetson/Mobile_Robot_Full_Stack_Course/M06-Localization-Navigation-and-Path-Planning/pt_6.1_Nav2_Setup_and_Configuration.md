---
title: "6.1 Instalação e configuração do ROS 2 Nav2"
description: "Curso full-stack de robótica móvel: 6.1 Instalação e configuração do ROS 2 Nav2"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_nav_setup_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.1 Instalação e configuração do ROS 2 Nav2

[Visão geral do M6](M06-Localization-Navigation-and-Path-Planning_index.md) | [Próximo: planejamento de trajetória](6.2_Global_and_Local_Path_Planning.md)

O M3 estabeleceu sensores, transformações e odometria contínua; o M5 estabeleceu o SLAM. Esta aula conecta esses resultados à navegação: adquirir observações do laser, construir e salvar um mapa, reiniciar, relocalizar com AMCL e, em seguida, deixar o Nav2 planejar e controlar o chassi.

São fornecidos programas de simulação e resultados registrados. Os experimentos com o robô físico ainda não começaram; suas tabelas de registro permanecem explicitamente pendentes.

## Objetivos de aprendizagem e pré-requisitos

- Distinguir SLAM, localização, planejamento global e controle local.
- Identificar o único publicador de cada aresta TF e diagnosticar erros de relógio e transformação.
- Concluir o mapeamento, salvamento, reinicialização, relocalização e navegação.
- Explicar a ativação do ciclo de vida do Nav2 e a recuperação por árvore de comportamento.
- Manter separadas as coordenadas de destino do mapa medido e do mapa de referência.

| Pré-requisito | Capacidade reutilizada |
| --- | --- |
| [M3.1 Integração do LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) | Formato dos pontos, alcance, parâmetros extrínsecos |
| [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | Fusão de rodas e IMU e odometria contínua |
| [M5.1 Estimativa de movimento](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) | VO/VIO/LIO, requisitos de entrada do Fast-LIO2, odometria contínua |
| [M5.2 SLAM completo](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) | Fechamento de loop, grafos de poses, otimização do mapa global |
| [M5.5 Gerenciamento de mapas e interfaces de navegação](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | Capítulo reservado para a transição, com o texto da aula pendente; esta aula fornece um fluxo de trabalho 2D executável |

Uma hora de aula preparada abrange a arquitetura, uma execução de mapeamento e navegação e uma revisão. O download de dependências e os ajustes repetidos devem ser feitos antes da aula ou em atividades posteriores.

## Parte A. Estimativa de estado e navegação

### 6.1.1 Arquitetura

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Sensors, localization, costmaps, and Nav2" /></div>

*Figura 6.1-1: arquitetura do curso. SLAM e AMCL são executados em fases separadas; apenas um deles é responsável por `map → odom` por vez.*

| Componente | Função | Implementação |
| --- | --- | --- |
| Estimativa local | Pose e velocidade contínuas | EKF do `robot_localization` → `/odom` |
| SLAM | Varredura e odometria → mapa observado | SLAM Toolbox, apenas mapeamento |
| Servidor de mapas | Ocupação salva → `/map` | `.yaml + .pgm` |
| AMCL | Mapa, varredura e odometria → localização global | Publica `map → odom` |
| Servidor de planejamento | Início, destino e mapa de custos global → trajetória | A*, Dijkstra, Theta* |
| Servidor de controle | Trajetória, estado e mapa de custos local → velocidade | MPPI por padrão; DWB e RPP disponíveis |
| Navegador BT | Organizar planejamento, acompanhamento e recuperação | `NavigateToPose` e árvore de comportamento |
| Gerenciador de ciclo de vida | Configuração, ativação e integridade | A navegação é ativada após as verificações de localização |

O Nav2 é um framework de navegação; o Gazebo fornece a simulação física. A descrição do robô, os sensores e as pontes continuam sendo trabalhos de integração separados. O J501 é a plataforma computacional, enquanto este curso modela um chassi específico com tração diferencial.

### 6.1.2 Referenciais e tempo

```text
map -- SLAM/AMCL --> odom -- EKF --> base_footprint -- URDF --> base_link --> laser_link
```

Com ${}^{A}T_B$ representando uma transformação de B para A:

```math
{}^{map}T_{base}={}^{map}T_{odom}\,{}^{odom}T_{base}.
```

A odometria permanece localmente contínua; a localização no mapa pode corrigir o desvio acumulado. O SLAM/AMCL ajusta `map → odom` sem redefinir o referencial de odometria de curto prazo.

Os pontos dos sensores exigem parâmetros extrínsecos calibrados:

```math
{}^{base}\mathbf p={}^{base}R_{laser}\,{}^{laser}\mathbf p+{}^{base}\mathbf t_{laser}.
```

Uma transformação incorreta introduz um viés em cada observação. Uma incompatibilidade de marcas de tempo desalinha as varreduras durante o movimento. Verifique ambos antes de ajustar o SLAM para lidar com paredes distorcidas.

### 6.1.3 EKF de rodas e IMU

Para tração diferencial:

```math
x_{k+1}=x_k+v_k\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v_k\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega_k\Delta t.
```

O erro de orientação se acumula e gera erro de posição. Rodízios simulados e deslizamento das rodas também podem comprometer a orientação calculada apenas pelos encoders.

A [configuração do EKF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/ekf.yaml) combina a velocidade longitudinal das rodas, a velocidade lateral nula e a velocidade angular no eixo Z da IMU. Ela exclui a posição e o ângulo de guinada integrados a partir das rodas e a orientação absoluta da IMU, evitando a duplicação de informações da fonte e a inicialização da orientação pelo referencial do mundo do simulador.

```math
P_k^-=F_kP_{k-1}F_k^T+Q_k,\qquad
K_k=P_k^-H_k^T(H_kP_k^-H_k^T+R_k)^{-1}.
```

O padrão `odometry_source:=ekf` torna o EKF o único publicador de `odom → base_footprint`. O TF bruto das rodas permanece em `/wheel/tf`, sem passar pela ponte. `odometry_source:=wheel` é um modo explícito de comparação.

### 6.1.4 Relocalização com AMCL

O AMCL aproxima a probabilidade da pose usando partículas. A odometria propaga as amostras; a concordância entre varredura e mapa altera seus pesos:

```math
\overline{x}_k^{(i)}\sim p(x_k\mid x_{k-1}^{(i)},u_k),\qquad
w_k^{(i)}\propto p(z_k\mid\overline{x}_k^{(i)},m)w_{k-1}^{(i)}.
```

Normalize e reamostre. **2D Pose Estimate** fornece uma estimativa inicial aproximada, não uma prova de que a localização foi bem-sucedida.

O monitor do curso exige desvio padrão da posição inferior a 0,20 m, desvio padrão do ângulo de guinada inferior a 0,30 rad, concordância de pelo menos 55% entre os pontos finais da varredura e as células ocupadas, observações recentes e cinco atualizações distintas do AMCL que atendam aos critérios. O TF é consultado no instante de aquisição da varredura. Somente então a navegação é ativada.

Esses limites didáticos não podem descartar uma solução incorreta com baixa covariância em um ambiente simétrico. Verifique a geometria e as observações distintivas em vez de ignorar as verificações.

### 6.1.5 Árvore de comportamento e ciclo de vida

Os nós da árvore de comportamento retornam `SUCCESS`, `FAILURE` ou `RUNNING`. Sequências avançam pelos nós filhos; nós de alternativa selecionam opções; nós de recuperação organizam novas tentativas.

A [árvore do curso](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/behavior_trees/navigate.xml) seleciona o planejador e o controlador, calcula periodicamente uma trajetória e a segue. Seu `RateController hz="0.5"` limita o replanejamento global a 0,5 Hz, diferentemente do controlador de 15 Hz. A inicialização substitui o controlador padrão do modelo XML pelo solicitado. A recuperação inclui limpar mapas de custos, esperar, girar e recuar; a disponibilidade da recuperação não garante o sucesso.

Os estados do ciclo de vida incluem `unconfigured`, `inactive` e `active`. O mapeamento não inicia nós de navegação do Nav2. No modo de navegação, nós não configurados podem estar aguardando deliberadamente a relocalização.

## Parte B. Plataforma de simulação

### 6.1.6 Limites do ambiente e dos sensores

| Item | Referência |
| --- | --- |
| Sistema operacional / ROS | Ubuntu 22.04 / ROS 2 Humble |
| Simulador / navegação | Fortress 6.16.0 / Nav2 1.1.20 nas execuções registradas |
| Chassi | Tração diferencial derivada de STEP; área ocupada conservadora de aproximadamente 0,49 × 0,49 m |
| LiDAR | `gpu_lidar` do Fortress, 720 × 32 raios regulares, 10 Hz |
| Campo de visão | 360° na horizontal, −7° a 52° na vertical |
| Alcance | Máximo de 12 m para o sensor; ROI de processamento de 10 m |
| Mapeamento | Fatia de altura da nuvem 3D → LaserScan → SLAM Toolbox |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="Actual Gazebo course world" /></div>

*Figura 6.1-2: paredes, portas e prateleiras exigem um desvio entre o início e o destino.*

Mantenha esta interface do Gazebo aberta para observar o movimento físico do chassi, juntamente com as varreduras, os mapas e as trajetórias no RViz2. Use a árvore de entidades para identificar paredes e prateleiras. Durante o mapeamento, observe o mapa se expandir à medida que o chassi passa pelas portas; durante a navegação, verifique se ele segue as passagens planejadas. Mantenha a simulação em execução, pois pausar o Gazebo interrompe o tempo de simulação.

Este não é o simulador completo do MID-360. O [plugin Livox](https://github.com/Livox-SDK/livox_laser_simulation/tree/main) fornecido é destinado ao ROS Melodic / Gazebo 9 e não pode ser carregado diretamente no Fortress. O curso aproxima seu campo de visão, sem varredura não repetitiva nativa, temporização por ponto, correção de distorção ou ruído realista. `/livox/lidar` é `PointCloud2`, não `CustomMsg`.

Esta aula reutiliza os conceitos de odometria e temporização do M5.1 e os princípios de mapeamento e fechamento de loop do M5.2, implementando o percurso 2D executável com o SLAM Toolbox no Fortress. A migração do Fast-LIO2 do M5.1 também exige tipos de pontos e temporização verificados, sincronização da IMU e parâmetros extrínsecos.

### 6.1.7 Arquivos e fases

`docs/M06-Localization-Navigation-and-Path-Planning/modules/` contém auxiliares de compilação e configuração, auxiliares de inicialização de mapeamento e navegação, a descrição do chassi e o pacote de navegação. Esse pacote mantém configurações, clientes de algoritmos, árvores de comportamento, visualização e registros de validação.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping and relocalization phase flow" /></div>

*Figura 6.1-3: salvar um mapa não altera o modo de inicialização em execução. Interrompa o mapeamento antes da localização.*

## Parte C. Fluxo de trabalho executável

Com um bag existente de dados brutos dos sensores, siga a [seção 0 do laboratório de bags](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md): passe o diretório do seu bag para `ros2 bag play "$BAG"` e execute `replay.launch.py mode:=mapping` para mapeamento offline. Não é necessário usar o Gazebo nem `survey`. As seções 6.1.8–6.1.10 abaixo abordam uma nova aquisição online; a seção 5 do laboratório de bags fornece comandos para salvar mapas offline. Depois, carregue o mapa salvo para validar a navegação em simulação ou hardware em tempo real.

### 6.1.8 Compilar e iniciar o mapeamento

Interrompa as simulações anteriores no mesmo domínio. Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

As dependências ausentes são baixadas e extraídas em `build/m06_nav2_deps/` sem alterar a instalação do sistema. Os downloads iniciais exigem acesso à rede. Adicione `headless:=true rviz:=false` para executar apenas no servidor.

O mundo de mapeamento omite o cone; a navegação o restaura como um obstáculo ausente do mapa salvo.

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 topic info /livox/lidar
ros2 topic info /wheel/odometry
ros2 topic info /imu/data
ros2 topic info /odom
ros2 topic info /scan
ros2 run tf2_ros tf2_echo odom base_footprint
```

Interrompa o comando contínuo `tf2_echo` com Ctrl+C após verificá-lo. Carregue o ambiente do espaço de trabalho em cada terminal de comandos.

### Grave o bag de mapeamento antes do levantamento

Siga o [laboratório de gravação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) para verificar as entradas e a QoS. Em um terminal C separado, execute:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

Confirme as assinaturas de entrada necessárias antes de executar `survey` em B. Para hardware, escolha `real` com os drivers M3, em vez deste inicializador de simulação.

### 6.1.9 Levantamento e fechamento de loop

```bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
```

A rota de 14 pontos escolhida manualmente atravessa a passagem, cobre a região do objetivo e retorna em direção ao início. O controle usa a pose do SLAM em tempo real e as varreduras ao vivo, não um mapa prévio ou os dados de referência do simulador. Trata-se de um levantamento didático, não de exploração autônoma.

Inspecione a expansão do mapa, a continuidade das paredes e o fechamento de loop. Regiões cinzas desconhecidas podem estar ocultas ou dentro de objetos; não as preencha como espaço livre apenas por aparência. Verifique a IMU, a odometria, o TF e o tempo de aquisição antes de alterar os parâmetros de correspondência.

### 6.1.10 Salvar a ocupação e o grafo de poses

Mantenha A em execução e pare o robô. Em B:

```bash
ros2 run j501_navigation save_map --output build/m06_maps/office
```

| Saída | Finalidade |
| --- | --- |
| `office.pgm`, `office.yaml` | Ocupação observada para Map Server, AMCL e Nav2 |
| `office_posegraph.posegraph`, `.data` | Estado serializado do SLAM |
| `office.metadata.json` | Relação entre referenciais da simulação, apenas para avaliação |

A ferramenta salva o `/map` em tempo real e solicita a serialização do SLAM; ela não rasteriza o YAML da cena como substituto do mapeamento. Ao compartilhar, copie as saídas de `build/m06_maps/` para um diretório persistente de sua escolha. Salve antes de interromper o SLAM.

Após salvar, pressione Ctrl+C em C e aguarde o encerramento do gravador; em seguida, execute `ros2 bag info build/m06_sessions/mapping_sim_01/bag`. Verifique se as contagens de entradas de odometria, IMU, LiDAR e TF estático são diferentes de zero e se o levantamento foi totalmente coberto. Arquive os parâmetros, o mapa e o grafo de poses antes de reiniciar a simulação.

### 6.1.11 Reiniciar e relocalizar

Pressione Ctrl+C no terminal A e, em seguida:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

Por padrão, é lido `build/m06_maps/office.yaml`; um mapa ausente não é substituído silenciosamente. Para usar outro mapa medido existente:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh map:="$PWD/build/m06_maps/ekf/office.yaml"
```

Esse caminho existe apenas nas máquinas em que o mapa EKF foi salvo. Em um clone recém-criado, execute o fluxo de mapeamento desta lição.

Em C, inicie um novo bag de navegação e confirme as entradas antes de relocalizar em B:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

Em B:

```bash
ros2 run j501_navigation relocalize --pose 0 0 0 \
  --output build/m06_results/relocalization.json
```

Aguarde por `"succeeded": true`. Uma alternativa é usar **2D Pose Estimate** no RViz e realizar uma rotação lenta. `relocalize --global` solicita a inicialização global, mas não garante a convergência.

```bash
ros2 topic echo /localization/metrics --once
ros2 topic echo /localization_ready --once
ros2 lifecycle get /bt_navigator
```

A navegação deve passar para `active`. Não a ative manualmente para contornar uma falha de localização.

### 6.1.12 Navegar e exportar uma figura

```bash
ros2 run j501_navigation global_plan --planner astar --goal 9 5.7 0
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/mapped_navigation.json
```

O objetivo no mapa da primeira varredura é aproximadamente `(9,5.7)`, em comparação com `(4.5,2.7)` no cenário de teste. A relação entre eles é:

```math
\mathbf p_{world}=R(\theta_0)\mathbf p_{map}+\mathbf t_0.
```

O levantamento começa próximo à translação `(-4.5,-3)` no referencial do mundo. Se a pose ou a orientação da primeira varredura mudar, será necessário selecionar novamente os objetivos no RViz.

A visualização padrão do algoritmo mostra a referência inicial em verde, a trajetória localizada em azul e os pontos e caixas do LiDAR. Após a navegação, mantenha A em execução:

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

As saídas são `build/m06_results/algorithm_view.png` e `.json`. O traçado representa a localização estimada; os pontos e as caixas correspondem a um quadro de detecção com marca de tempo.

Após a navegação, interrompa o movimento, salve a figura e, em seguida, feche e inspecione o `navigation_sim_01/bag` de C. Envie os dois relatórios de informações dos bags e as configurações. O `replay.launch.py` do laboratório compartilhado recalcula o EKF, a detecção e o SLAM a partir das entradas brutas de mapeamento, sem o Gazebo.

## Parte D. Resultados e solução de problemas

### 6.1.13 Interpretar as evidências

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/mapping_drift_comparison.png" alt="Encoder-only and EKF measured maps" /></div>

*Figura 6.1-4: execuções medidas separadamente. O EKF melhorou a estimativa prévia das curvas e reduziu paredes inclinadas ou duplicadas.*

O [registro de mapeamento com EKF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/environment.json) informa que o percentil 95 da distância das células ocupadas às superfícies conhecidas da cena diminuiu de cerca de 0,400 m para 0,075 m. Essa métrica unidirecional, calculada offline, não mede a completude das áreas desconhecidas nem a precisão da pose ao longo de todo o tempo. A geometria da cena nunca é usada como entrada para o SLAM ou o EKF.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/lidar_workflow.png" alt="Recorded mapping-to-navigation workflow" /></div>

*Figura 6.1-5: uma execução anterior registrada do fluxo. Diferentes versões de mapas e configurações devem manter suas próprias medições.*

Os registros de [relocalização com EKF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/relocalization.json) e [navegação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/navigation.json) fornecem status, erros e distâncias livres amostradas. A ausência de amostras de contato não comprova a segurança contínua nem constitui aceitação do hardware.

### 6.1.14 Solução de problemas

| Sintoma | Primeira verificação | Ação |
| --- | --- | --- |
| Navegador ausente, SLAM presente | Ainda está no modo de mapeamento? | Salve, interrompa o mapeamento e inicie a navegação |
| Navegador não configurado | Estimativa inicial e verificações do AMCL | Relocalize e inspecione as métricas |
| `actual_trajectory_map: null` | Metadados e modo de avaliação | Não é evidência de localização válida |
| Paredes inclinadas ou duplicadas | IMU, odometria, TF, marcas de tempo | Restaure a configuração de referência do EKF e mapeie novamente |
| Objetivo fora do mapa | Coordenadas do cenário de teste e medidas misturadas | Selecione o objetivo no mapa atual |
| Novo mapa não carregado | Caminho absoluto do mapa e horário de salvamento | Reinicie com `map:=` explícito |
| Traçado azul ausente | Nova inicialização, localização e movimento | Inspecione `/lab/estimated_path` |

### 6.1.15 Exercícios e pendências de hardware

Desenhe a árvore TF com publicadores únicos; inspecione o estado do planejador antes da localização; salve seu próprio mapa e configuração; compare duas estimativas iniciais; teste três objetivos alcançáveis e registre os resultados medidos ou “não testado”. Explique o referencial e os limites de cada métrica de erro.

| Registro de hardware | Status |
| --- | --- |
| Driver do chassi, LiDAR, parâmetros extrínsecos | Calibração pendente |
| Covariância das rodas e da IMU e EKF | Aquisição pendente |
| Mapa do local e relocalização | Mapeamento pendente |
| Trajetória, parada, erro no ponto final | Testes em baixa velocidade pendentes |
| Fotos, vídeo e falhas | Adicionar após os experimentos |

No hardware, desative o tempo de simulação, reutilize as entradas M3, evite TF duplicado e calibre a área ocupada pelo robô, a velocidade, a distância de frenagem e o tempo limite dos comandos antes da navegação.

## Referências

- [Conceitos do Nav2](https://docs.nav2.org/rolling/getting_started/navigation_concepts/): verifique a compatibilidade com o Humble.
- [Inicialização do Nav2 Humble](https://github.com/ros-navigation/navigation2/tree/humble/nav2_bringup)
- [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox)
- [robot_localization](https://docs.ros.org/en/humble/p/robot_localization/)
- [Requisitos de simulação do Livox](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)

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
