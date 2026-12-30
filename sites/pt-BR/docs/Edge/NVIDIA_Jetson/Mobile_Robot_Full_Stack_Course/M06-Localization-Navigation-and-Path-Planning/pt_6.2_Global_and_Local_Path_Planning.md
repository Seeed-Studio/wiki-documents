---
title: "Algoritmos de planejamento de caminho global e local no Jetson para robôs móveis"
description: "Curso completo de robótica móvel: 6.2 Algoritmos de Planejamento Global e Local de Caminhos"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_global_local_path_planning
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.2 Algoritmos de Planejamento Global e Local de Caminhos

[Anterior: configuração do Nav2](/pt-br/jetson_mobile_robot_nav_setup_configuration) | [Próximo: obstáculos detectados por LiDAR](/pt-br/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction)

O planejamento global escolhe corredores em um mapa conhecido. O controle local seleciona repetidamente velocidades executáveis usando o estado atual, o caminho de referência e as observações próximas. Esta lição isola ambos usando um mapa com várias salas e obstáculos não mapeados.

## Objetivos e Cenários dos Experimentos

Entenda Dijkstra/A*/Theta*, DWA/DWB/MPPI/RPP, o ajuste de mapas de custo e a avaliação reproduzível. Conclua primeiro a seção 6.1. Uma hora de aula preparada abrange uma comparação global e uma tarefa local de desvio de obstáculos; varreduras repetidas de parâmetros ficam para atividades posteriores.

| Rota | Objetivo | Coordenadas |
| --- | --- | --- |
| Mapa obtido por medições + AMCL | Fluxo de trabalho completo do curso | Objetivo aproximadamente em `(9,5.7,0)` |
| Cenário predefinido explícito | Reproduzir registros dos algoritmos em mapa fixo | `(-4.5,-3)` → `(4.5,2.7)` |

A Parte B usa deliberadamente o cenário predefinido. Ele não substitui a validação do mapeamento e da relocalização.

## Parte A. Princípios e Implementações

### 6.2.1 Rota, Previsão e Trajetória Executada

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_loop.png" alt="Global and local navigation loop" /></div>

*Figura 6.2-1: uma rota descreve o espaço; um controlador prevê o movimento de curto prazo e executa velocidades repetidamente.*

Um caminho geralmente é uma sequência:

```math
\mathcal P=\{(x_0,y_0,\theta_0),\ldots,(x_N,y_N,\theta_N)\}.
```

Ele não é automaticamente parametrizado no tempo. O controle busca uma sequência de velocidades com horizonte finito e executa seu primeiro passo antes de observar novamente.

O mapa de custo global do curso tem camadas estática e de inflação; o mapa de custo local também recebe os obstáculos atuais. Outros sistemas podem atualizar o mapa global com observações; essa separação é uma configuração do experimento.

### 6.2.2 Dijkstra

Represente as células transitáveis como um grafo com custos de aresta não negativos. Relaxe os vizinhos:

```math
g_{new}(v)=\min\{g(v),g(u)+c(u,v)\}.
```

Expandir o menor custo acumulado produz um caminho de menor custo no grafo sob as hipóteses padrão, mas pode explorar regiões irrelevantes. O custo pode combinar geometria e penalidades de ocupação:

```math
c(u,v)=\ell(u,v)+\lambda_c C(v).
```

Alterar o modelo de custo altera o problema de otimização; “mais curto” não significa necessariamente o menor comprimento geométrico.

### 6.2.3 A*

```math
f(n)=g(n)+h(n),\qquad h(n)=\sqrt{(x_n-x_g)^2+(y_n-y_g)^2}.
```

Uma heurística admissível, com condições de busca adequadas, preserva a otimalidade; a consistência ajuda a evitar reexpansões desnecessárias. As unidades e a escala da heurística devem corresponder ao modelo de arestas.

O Navfn do Nav2 usa propagação de potencial e extração de caminho. `use_astar` altera a estratégia de propagação; diferenças na extração podem produzir comprimentos ligeiramente diferentes para A* e Dijkstra. Ele não é idêntico à implementação didática independente com fila de prioridade.

### 6.2.4 Theta*

Quando um sucessor tem linha de visão livre de colisões até o nó pai do nó atual, tente:

```math
g(s')\leftarrow g(parent(s))+\|parent(s)-s'\|.
```

Isso reduz as restrições de direção da grade e permite caminhos em qualquer ângulo, sem garantir o caminho contínuo exato mais curto. A verificação de visibilidade deve considerar as células ao longo do segmento e os cantos bloqueados, não apenas os pontos finais.

A [implementação didática](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/grid_search.py) inclui as três buscas, inflação e verificações de cantos diagonais. A navegação real usa plugins nativos do Nav2 em C++.

### 6.2.5 Extensão Hybrid A*

Veículos com restrições de raio de giro podem precisar do estado `(x,y,theta)` e de expansões cinematicamente viáveis, como:

```math
\dot x=v\cos\theta,\quad\dot y=v\sin\theta,\quad\dot\theta=\frac{v}{L}\tan\delta.
```

Aqui, Hybrid A* é um exercício de extensão do Smac, não um dos três planejadores validados. Chassis diferenciais e omnidirecionais exigem modelos de movimento adequados.

### 6.2.6 DWA e DWB do Nav2

Uma janela dinâmica conceitual em torno da velocidade atual é:

```math
V_d=[v_k-a_v\Delta t,v_k+a_v\Delta t]\times
[\omega_k-a_\omega\Delta t,\omega_k+a_\omega\Delta t].
```

Faça a interseção com as restrições de velocidade e parada, simule os candidatos, rejeite colisões e atribua pontuações:

```math
x_{k+1}=x_k+v\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega\Delta t,\qquad J=\sum_jw_jJ_j.
```

O DWB modulariza a geração e a avaliação de trajetórias. Seu comportamento exato de alcançabilidade e frenagem depende dos componentes configurados; nem toda configuração do DWB garante as mesmas propriedades de janela dinâmica.

Este curso usa `ObstacleFootprint` e Rotation Shim para o alinhamento inicial da orientação. O DWB e o verificador geral de objetivo usam uma tolerância de posição de 0,18 m para evitar condições de conclusão inconsistentes.

### 6.2.7 MPPI

Perturbe uma sequência de controle, simule cada amostra, calcule o custo e forme atualizações ponderadas:

```math
\tilde w_i=\exp[-(S_i-S_{min})/\lambda],\qquad
u_k^{new}=u_k+\frac{\sum_i\tilde w_i\epsilon_k^{(i)}}{\sum_i\tilde w_i}.
```

Isso apresenta a ideia central; o MPPI completo inclui detalhes da distribuição de amostragem e do custo de controle, além de restrições. Execute o primeiro controle e avance o horizonte.

A configuração de referência usa 80 passos de aproximadamente 0,0667 s, um horizonte de cerca de 5,33 s, 1.000 amostras e duas iterações. Horizontes mais longos e mais amostras aumentam o processamento e podem ajudar a desviar de obstáculos; eles não eliminam mínimos locais. Mantenha o passo do modelo e a frequência do controlador consistentes.

### 6.2.8 RPP e TEB

A perseguição pura usa um ponto de antecipação nas coordenadas do robô:

```math
\kappa=2y_L/L_d^2,\qquad\omega=v\kappa.
```

O RPP regula a velocidade usando curvatura, custo de obstáculos e previsão de colisões. Ele pode parar em vez de buscar um desvio lateral, exigindo espera ou uma rota global atualizada.

O TEB otimiza conjuntamente as poses do caminho e os intervalos de tempo segundo objetivos de suavidade, obstáculos, temporização e cinemática. Ele permanece como um exercício de teoria e validação de portabilidade; nenhuma adaptação verificada do TEB para o Nav2 é fornecida aqui.

### 6.2.9 Inflação

Um decaimento ilustrativo fora da região inscrita é:

```math
C(d)\approx252\exp[-k(d-r_{inscribed})],\quad
r_{inscribed}\lt d\le r_{inflation}.
```

Células letais, inscritas e desconhecidas têm regras distintas. `inflation_radius` define o alcance da influência; aumentar `cost_scaling_factor` faz os custos decaírem mais rapidamente, não automaticamente a uma distância maior dos obstáculos.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_principles.png" alt="Inflation and sampled local motion illustrations" /></div>

*Figura 6.2-2: ilustrações baseadas em fórmulas, não medições do controlador. As curvas de amostra omitem verificações completas de viabilidade da área ocupada pelo robô.*

## Parte B. Comparações Executáveis

### 6.2.10 Iniciar o Cenário Predefinido

Pare a simulação anterior. Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  demo_map:=true lidar:=2d odometry_source:=wheel
```

Isso carrega explicitamente o mapa predefinido e inicializa a localização. Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/office_map.png" alt="Fixture and goals" /></div>

*Figura 6.2-3: aproximadamente 12,4 × 10,4 m, com células de 0,05 m. As anotações laranja ilustram obstáculos experimentais não mapeados, não células ocupadas do cenário predefinido.*

Antes de planejar ou movimentar o robô, carregue o mesmo ambiente de trabalho no terminal C e inicie a gravação deste teste:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/planning_mppi_01/bag"
```

Arquive o mapa, a pose inicial, as configurações de execução e o JSON do caminho usando o [laboratório de bags](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). Feche o bag anterior e use um novo diretório após cada reinicialização do cenário ou troca de controlador. O `grid_plan` independente não tem fonte ROS e não precisa de um bag vazio. As saídas de controle offline não comprovam o sucesso do ciclo de realimentação em tempo real.

### 6.2.11 Planejadores Globais Nativos

```bash
ros2 run j501_navigation global_plan --planner astar \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/astar.json
ros2 run j501_navigation global_plan --planner dijkstra \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/dijkstra.json
ros2 run j501_navigation global_plan --planner theta_star \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/theta_star.json
ros2 run j501_navigation benchmark --trials 3
```

`ComputePathToPose` não movimenta o chassi. Inspecione `/plan`, os pontos, o comprimento e a duração informada pelo servidor; a temporização pelo relógio da simulação não é uma medição de desempenho da CPU.

| Planejador | Implementação no Humble |
| --- | --- |
| A* | `nav2_navfn_planner/NavfnPlanner`, `use_astar=true` |
| Dijkstra | Mesmo plugin, `use_astar=false` |
| Theta* | `nav2_theta_star_planner/ThetaStarPlanner` |

[Registros históricos](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/nav2_global_planners.json), com três testes cada, apresentam comprimentos de aproximadamente 12,709 m, 12,584 m e 12,373 m, respectivamente. Eles não estabelecem uma classificação universal dos algoritmos.

### 6.2.12 Busca didática independente

Após compilar e carregar o ambiente, não é necessário executar nós ROS nem o Gazebo:

```bash
ros2 run j501_navigation grid_plan --algorithm astar --output build/m06_results/grid_astar.json
ros2 run j501_navigation grid_plan --algorithm dijkstra --output build/m06_results/grid_dijkstra.json
ros2 run j501_navigation grid_plan --algorithm theta_star --output build/m06_results/grid_theta.json
```

Estude a conversão de coordenadas em células, a inflação, a geração de vizinhos, a visibilidade, a fila de prioridade e a extração. Seus custos e sua extração diferem dos plugins nativos; compare os resultados separadamente.

### 6.2.13 Navegação combinada

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 4.5 2.7 0 --output build/m06_results/fixture_navigation.json
```

`NavigateToPose` seleciona os algoritmos e executa a árvore. Repita independentemente com DWB/RPP após restaurar a mesma posição inicial. O carregamento do plugin, por si só, não comprova o sucesso da tarefa; há casos registrados de estagnação do DWB em curvas.

Em um mapa medido, use o fluxo de relocalização da seção 6.1 e o objetivo desse mapa próximo de `(9,5.7)`.

### 6.2.14 Desvio local isolado

Reinicie o cenário de teste em sua pose inicial. Salve uma referência reta e adicione uma caixa não mapeada:

```bash
ros2 run j501_navigation global_plan --planner astar \
  --goal -2 -3 0 --output build/m06_results/local_path.json
ros2 run j501_navigation obstacle
ros2 run j501_navigation local_follow --controller MPPI \
  --path build/m06_results/local_path.json \
  --obstacle -3.3 -3.15 0.35 0.35 --timeout 90 \
  --output build/m06_results/local_mppi.json
ros2 run j501_navigation obstacle --remove
```

`FollowPath` usa uma referência fixa sem replanejamento global. `--obstacle` fornece a geometria apenas para avaliação independente; a detecção e o controle usam LiDAR.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/planning_results.png" alt="Native global paths and a separate MPPI local task" /></div>

*Figura 6.2-4: tarefas diferentes, não uma comparação de velocidade dos controladores.*

O [registro local](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/local_mppi_obstacle.json) foi bem-sucedido, com um percurso real de aproximadamente 2,596 m e uma distância mínima amostrada de 0,148 m. O custo local do obstáculo atingiu o pico de 99, contra zero no ponto global. Esta é uma tarefa com uma caixa na sala inicial, distinta da tarefa do cone de chegada.

## Parte C. Ajuste e avaliação

### 6.2.15 Altere um fator

Edite os [parâmetros de origem](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/nav2_params.yaml) e reinicie; os arquivos de parâmetros gerados na inicialização em `/tmp` não são configurações persistentes.

| Fator | Observe | Compensação |
| --- | --- | --- |
| Contorno/margem | Viabilidade de passagens e curvas | Muito pequeno deixa de detectar colisões; muito grande bloqueia rotas |
| Velocidade/horizonte do DWB | Paradas, curvas e oscilação | Um horizonte maior ou velocidade mais alta nem sempre melhora o percurso |
| Horizonte/amostras do MPPI | Sucesso do desvio e tempo de ciclo | Maior custo computacional |
| Peso do alinhamento ao caminho | Desvio ao redor de bloqueios | Peso excessivo pode prender o controle perto de uma rota bloqueada |
| Raio/decaimento da inflação | Distância livre e formato da rota | Pode alterar a escolha do corredor |
| Tolerâncias do objetivo | Comportamento de conclusão | Incompatibilidades podem causar rotações ou tempos limite |

### 6.2.16 Métricas

```math
L=\sum_i\|\mathbf p_i-\mathbf p_{i-1}\|,\qquad
S=\sum_i|\mathrm{wrap}(\psi_{i+1}-\psi_i)|.
```

Compare a suavidade angular após a reamostragem em distâncias comuns. O cálculo da distância livre usa os polígonos completos do contorno:

```math
d_{min}=\min_{k,j}\mathrm{dist}(\mathcal F(x_k,y_k,\theta_k),\mathcal O_j).
```

Informe também a conclusão, a duração, o erro de posição e de guinada, as recuperações e o tempo de ciclo. A ausência de contatos discretos não comprova a ausência de colisões em tempo contínuo.

### 6.2.17 Falhas são resultados

- [Estagnação do MPPI diante de bloqueio simétrico](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/mppi_initial_symmetric.json): mínimos locais/horizonte/amostragem.
- [Incompatibilidade de tolerâncias do DWB](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_tolerance_timeout.json): verificações de chegada inconsistentes.
- [Estagnação do DWB em uma curva antes do cone](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_arrival_cone_stagnation.json): falha antes de alcançar o cone, não uma evidência de falha na detecção do cone.

Escolha um caso e documente o gatilho, as observações, a hipótese e um teste de um único fator, em vez de fazer um julgamento não verificável sobre o algoritmo.

### 6.2.18 Entregáveis e pendências de hardware

Envie três registros JSON globais do mesmo cenário, uma tarefa de controle local, as configurações de parâmetros e imagens do mapa de custos e das trajetórias. A calibração do contorno físico e da frenagem, os testes em passagens estreitas, os obstáculos dinâmicos, as configurações finais e os vídeos permanecem pendentes. Não preencha resultados de hardware que não tenham sido medidos.

## Referências

- [Navfn](https://github.com/ros-navigation/navigation2/tree/humble/nav2_navfn_planner)
- [Theta*](https://github.com/ros-navigation/navigation2/tree/humble/nav2_theta_star_planner)
- [DWB](https://github.com/ros-navigation/navigation2/tree/humble/nav2_dwb_controller)
- [MPPI](https://github.com/ros-navigation/navigation2/tree/humble/nav2_mppi_controller)
- [RPP](https://github.com/ros-navigation/navigation2/tree/humble/nav2_regulated_pure_pursuit_controller)
- [Ajuste do Nav2](https://docs.nav2.org/rolling/configuration_and_development/tuning_guide/): use a configuração real do Humble como referência para os parâmetros.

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
