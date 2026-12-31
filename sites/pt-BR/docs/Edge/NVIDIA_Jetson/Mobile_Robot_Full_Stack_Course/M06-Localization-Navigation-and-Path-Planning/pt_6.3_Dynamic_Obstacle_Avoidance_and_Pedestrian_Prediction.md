---
title: "Desvio dinâmico de obstáculos e previsão de pedestres no NVIDIA Jetson"
description: "Curso full-stack de robótica móvel: 6.3 Desvio de Obstáculos Dinâmicos e Predição de Pedestres"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.3 Desvio de Obstáculos Dinâmicos e Predição de Pedestres

[Anterior: planejamento](/pt-br/jetson_mobile_robot_global_local_path_planning) | [Próximo: sistemas multirrobôs](/pt-br/jetson_mobile_robot_multi_robot_collaboration_formation_navigation)

Um mapa descreve o ambiente no momento da aquisição. Novos cones, carrinhos e pedestres exigem sensoriamento em tempo real. Esta lição implementa a detecção geométrica por LiDAR e explica a associação, a compensação de movimento e a incerteza adicionais necessárias para rastreamento e predição.

A separação do solo, o agrupamento, as caixas, a integração ao mapa de custos local e o desvio de cones são executáveis. IDs persistentes, predição de pedestres e controle que considera predições continuam sendo extensões, não experimentos concluídos.

## Objetivos e Preparação

Entenda as transformações de nuvens de pontos, a filtragem por ROI/voxel, o RANSAC, o agrupamento euclidiano, a integração ao mapa de custos e a visualização. Derive os conceitos básicos de predição por Kalman/velocidade constante e de VO/ORCA. Os pré-requisitos são sensoriamento/sincronização de tempo em M3, localização em M6.1 e controle em M6.2; a fusão visual também utiliza [M4.2](/pt-br/jetson_mobile_robot_multi_object_tracking).

Uma hora de aula preparada enfatiza a detecção e um desvio em malha fechada. Rastreamento e predição são temas de derivação e trabalho posterior.

## Parte A. Detecção Geométrica de Obstáculos

### 6.3.1 Detecção Não É Rastreamento

| Etapa | Saída | Status |
| --- | --- | --- |
| Detecção | Agrupamentos/centros/tamanhos/marcas de tempo atuais | Implementada |
| Rastreamento | ID persistente, velocidade, covariância | Projeto de extensão |
| Predição | Distribuição de posições futuras | Teoria/extensão |
| Planejamento preditivo | Custo/restrição de colisão dependente do tempo | Interface pendente |

Um agrupamento pode ser parte de uma parede, pessoa, prateleira ou cone. Uma caixa não determina a classe semântica nem o movimento. Rótulos como `C15` são locais a cada quadro.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/lidar_detection.png" alt="LiDAR processing pipeline" /></div>

*Figura 6.3-1: varreduras projetadas dão suporte a SLAM/AMCL/limpeza; pontos que não pertencem ao solo marcam obstáculos; o agrupamento revela candidatos a objetos.*

### 6.3.2 Transformação e ROI

Transforme os pontos do sensor no instante da aquisição:

```math
\mathbf p_B(t)=R_{BL}(t)\mathbf p_L(t)+\mathbf t_{BL}(t).
```

Aguarde uma TF válida em vez de usar uma marca de tempo incorreta. Remova NaN/Inf, retornos próximos ao próprio robô e pontos fora da ROI: alcance planar de aproximadamente 0,35–10 m e altura de −0,15–1,5 m. Os limites de processamento não são os limites físicos do sensor.

### 6.3.3 Redução por Voxel

```math
\mathbf v_i=\lfloor\mathbf p_i/l\rfloor,\qquad
\overline{\mathbf p}_{v}=\frac{1}{N_v}\sum_{i\in v}\mathbf p_i.
```

A configuração de referência usa voxels de 0,06 m. Voxels menores preservam detalhes com mais processamento; maiores podem unir ou eliminar objetos pequenos. Escolha conforme o tamanho do alvo e a densidade dos retornos.

### 6.3.4 RANSAC com Restrições para o Solo

```math
\mathbf n^T\mathbf p+d=0,\quad\|\mathbf n\|=1,\qquad
|\mathbf n^T\mathbf p_i+d|\lt \tau.
```

Amostre três pontos não colineares, ajuste planos candidatos e conte os pontos compatíveis. O curso restringe as normais a até 15° da vertical e a altura do solo à proximidade do plano de base calibrado, usando tolerância de 0,04 m para pontos compatíveis. Pontos candidatos baixos reduzem a seleção de tampos de mesa.

Para amostragem independente com proporção de pontos compatíveis $w$, uma estimativa ideal de iterações é:

```math
N\ge\frac{\log(1-p)}{\log(1-w^3)}.
```

A implementação usa no máximo 45 candidatos sujeitos a restrições; ela não garante dinamicamente essa probabilidade de sucesso. Retornos esparsos do solo informam explicitamente `ground_fitted=false` e usam um plano horizontal calibrado como alternativa. A suposição de solo plano não abrange rampas, escadas ou buracos.

### 6.3.5 Agrupamentos Euclidianos e Caixas

Conecte pontos dentro do raio:

```math
\|\mathbf p_i-\mathbf p_j\|_2\le r_c.
```

Consultas por raio em uma árvore KD e expansão por conectividade produzem agrupamentos. A tolerância de referência é de 0,18 m, com cinco pontos necessários para uma caixa de detecção. Calcule:

```math
\mathbf c=(\mathbf p_{max}+\mathbf p_{min})/2,\qquad
\mathbf s=\mathbf p_{max}-\mathbf p_{min}.
```

As caixas se alinham aos eixos de `base_footprint`, portanto podem aparecer rotacionadas quando exibidas em `map`. Paredes conectadas podem se unir; oclusão ou raios esparsos podem dividir objetos. O tamanho mínimo do agrupamento afeta apenas as caixas: todos os pontos aceitos que não pertencem ao solo ainda participam da marcação de obstáculos.

Consulte os [algoritmos](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/lidar_algorithms.py) e o [nó ROS](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/perception.py).

### 6.3.6 Interfaces de Controle

| Tópico | Conteúdo | Consumidor |
| --- | --- | --- |
| `/livox/lidar` | `PointCloud2` bruto | Entrada da aproximação do campo de visão do MID-360 |
| `/scan` | Faixa de altura de 0,12–0,42 m | SLAM, AMCL, limpeza |
| `/perception/ground` | Nuvem de pontos do solo | Inspeção do ajuste |
| `/perception/obstacles` | Nuvem de pontos que não pertencem ao solo | Marcação local de obstáculos |
| `/perception/boxes` | Todos os marcadores de agrupamentos | Visualização bruta |
| `/perception/detections` | Geometria/contagens/tempos em JSON | Gravação e ajuste |
| `/lab/algorithm_markers` | Caixas/rótulos compactos | Exibição em sala de aula, não é entrada de controle |

No modo 3D, as nuvens marcam com `marking=true, clearing=false`; as varreduras limpam com `clearing=true, marking=false`, seguidas de inflação. Os controladores consomem mapas de custos, não caixas do RViz.

A projeção usa os pontos mais próximos de cada raio e Inf para intervalos vazios. Varreduras reais não repetitivas da Livox devem distinguir direções não varridas de direções observadas sem retorno antes de reutilizar as regras de limpeza. Oclusão, diferenças de altura e latência podem deixar resíduos.

## Parte B. Detecção e Desvio Executáveis

Para recalcular a detecção a partir de um bag de nuvem de pontos existente, siga as [seções 0 e 5 do laboratório de bags](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md): A executa `replay.launch.py mode:=perception lidar:=3d`, enquanto B define `BAG` como o diretório real e reproduz a lista de entradas brutas permitidas. Forneça as configurações de detecção separadamente por meio de `perception_params:=/absolute/path/lidar_perception.yaml`. As observações subsequentes permanecem fixas no bag; valide o desvio com o experimento ao vivo abaixo.

### 6.3.7 Iniciar e Relocalizar

Primeiro conclua [6.1](/pt-br/jetson_mobile_robot_nav_setup_configuration). Em uma máquina com um mapa EKF existente, no terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  map:="$PWD/build/m06_maps/ekf/office.yaml" algorithm_view:=true
```

Um clone recém-criado não inclui esse mapa gerado em `build/`. Use o utilitário padrão após salvar seu próprio mapa da seção 6.1.

Primeiro grave em C e confirme as entradas antes da relocalização em B, da posterior inserção ou movimentação de obstáculos e da navegação:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/lidar_avoidance_01/bag"
```

Preserve nuvens de pontos brutas, TF, varreduras, caixas, JSON de detecção e mapas de custos. Use o [laboratório compartilhado](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) com `replay.launch.py mode:=perception` e sua lista de entradas brutas permitidas para comparar parâmetros, excluindo varreduras e detecções antigas. Após o desvio ao vivo, pare o movimento, exporte os resultados, feche o bag e inspecione-o com `ros2 bag info`.

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation relocalize --pose 0 0 0
```

Aguarde a confirmação de sucesso. O lançamento já inicia a percepção e a visualização do algoritmo; não os inicie novamente.

### 6.3.8 Inspecionar a Saída

```bash
ros2 topic info /perception/obstacles --verbose
ros2 topic echo /perception/detections --once
ros2 topic hz /perception/obstacles
```

Interrompa a medição contínua de frequência com Ctrl+C. O processamento é limitado a cerca de 5 Hz no tempo de simulação; meça a taxa e a latência reais. `processing_ms` é o tempo de trabalho do nó, não a latência de ponta a ponta entre o sensoriamento e o controle.

Somente com um driver compatível em execução independente, inicie o detector isoladamente:

```bash
ros2 run j501_navigation lidar_perception --ros-args \
  --params-file docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml
```

Ajuste os parâmetros de tópico e referencial para que correspondam. O `CustomMsg` da Livox sem adaptação não é compatível.

### 6.3.9 Navegar Desviando do Novo Cone

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/lidar_avoidance.json
```

O mapeamento omitiu o cone; a navegação o restaura. “Não mapeado” não significa em movimento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/arrival_cone.png" alt="Actual Gazebo cone" /></div>

*Figura 6.3-2: superfícies visíveis e geometria de colisão produzem retornos reais do laser.*

Acompanhe a cadeia causal: retornos → pontos que não pertencem ao solo → caixas → custos locais/inflação → alteração de velocidade/rota. O mapa global ainda reflete o espaço livre anterior.

### 6.3.10 Ler e Exportar a Visualização do Algoritmo

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Navigation and actual cluster detections" /></div>

*Figura 6.3-3: saída da simulação registrada. Trajetória estimada completa, desvio local e um quadro de agrupamentos com marcação de tempo e projeção de caixas 3D.*

- Verde tracejado: referência global inicial; o `/plan` em tempo real pode mudar.
- Azul: trajetória localizada por AMCL/EKF, não a posição real do simulador.
- Laranja: pontos que não pertencem ao solo no quadro selecionado.
- Caixas coloridas: candidatos geométricos compactos; sem classe semântica ou ID de rastreamento.

Ative `LiDAR detected boxes` para todos os agrupamentos brutos, incluindo grandes grupos de paredes. A filtragem da exibição não altera as observações de colisão.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view_rviz.png" alt="Actual RViz view" /></div>

*Figura 6.3-4: a trajetória permanece após a navegação.*

Mantenha o terminal A em execução e exporte:

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

Saídas: `build/m06_results/algorithm_view.png` e `.json`. Gere novamente o gráfico do registro fornecido, sem conexão:

```bash
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/plot_algorithm_view.py \
  docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json \
  --output build/m06_results/replot.png
```

Consulte o [instantâneo](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json) e o [resultado da navegação](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/navigation.json). Uma trajetória de execução completa sobreposta a um único quadro não é um mapa cumulativo de detecções.

### 6.3.11 Observação opcional de objetos em movimento

Em outro terminal com o ambiente carregado, enquanto o mesmo mundo estiver em execução:

```bash
ros2 run j501_navigation obstacle --name crossing_box \
  --x 4.0 --y 1.0 --size 0.35 0.35 --crossing --duration 20
```

As posições do serviço usam coordenadas do mundo Gazebo, não o referencial SLAM da primeira varredura. Verifique visualmente o posicionamento. Esta ferramenta de escopo limitado atualiza as poses de forma discreta; ela não simula a dinâmica de pedestres. O modelo permanece em sua pose final depois disso:

```bash
ros2 run j501_navigation obstacle --name crossing_box --remove
```

Inspecione a detecção, a limpeza e os vestígios antes dos testes com movimento simultâneo do robô. O funcionamento da ferramenta não significa a aceitação de todos os cenários de desvio dinâmico; registre paradas, estagnação e falhas.

## Parte C. Extensões de rastreamento e previsão

### 6.3.12 Compensação do movimento próprio

Paredes estacionárias se movem nas coordenadas do robô durante as curvas. Transforme as observações no momento da aquisição para o referencial de odometria contínua antes de associá-las ou estimar a velocidade:

```math
\mathbf p_{O,k}=R_{OB}(t_k)\mathbf p_{B,k}+\mathbf t_{OB}(t_k).
```

As correções do mapa pelo AMCL podem apresentar saltos; o rastreamento local contínuo e a conversão posterior para o mapa evitam confundir correções com movimento de objetos.

### 6.3.13 Modelo de Kalman de velocidade constante

```math
\mathbf x=[p_x,p_y,v_x,v_y]^T,\quad
F=\begin{bmatrix}1&0&\Delta t&0\\0&1&0&\Delta t\\0&0&1&0\\0&0&0&1\end{bmatrix},\quad
H=\begin{bmatrix}1&0&0&0\\0&1&0&0\end{bmatrix}.
```

```math
\hat{\mathbf x}_k^-=F\hat{\mathbf x}_{k-1},\quad P_k^-=FP_{k-1}F^T+Q,
```

```math
K_k=P_k^-H^T(HP_k^-H^T+R)^{-1},\quad
\hat{\mathbf x}_k=\hat{\mathbf x}_k^-+K_k(\mathbf z_k-H\hat{\mathbf x}_k^-).
```

A associação vem primeiro: filtragem por distância/Mahalanobis e atribuição um a um, além de confirmação de trajetórias, tempo de permanência após detecções perdidas e exclusão. Os números de agrupamentos locais a cada quadro são insuficientes.

### 6.3.14 Previsão de dois segundos

```math
\hat{\mathbf p}(t+\tau)=\hat{\mathbf p}(t)+\hat{\mathbf v}(t)\tau,\quad\tau=2\ s,
```

```math
P(t+\tau)=F(\tau)P(t)F(\tau)^T+Q(\tau).
```

Curvas, aceleração e oclusão invalidam a hipótese de velocidade constante; amplie a incerteza ou faça as previsões expirarem. A integração com visualização e planejamento exige aceitação separada. As camadas de obstáculos padrão não usam automaticamente um tópico de pontos futuros.

```mermaid
flowchart LR
  D[Clusters] --> T[Transform to odom at acquisition time]
  T --> A[Association and track lifecycle]
  A --> K[Kalman state and covariance]
  K --> P[Two-second position distribution]
  P --> V[Visualization and offline evaluation]
  P --> C[Pending time-dependent planning interface]
```

### 6.3.15 VO e ORCA

Seja $\mathbf p=\mathbf p_o-\mathbf p_r$ a posição do obstáculo em relação ao robô, com raio combinado $R$. Expresse a velocidade candidata do robô $\mathbf v_r$ e a velocidade do obstáculo $\mathbf v_o$ no mesmo referencial. Para um horizonte $T>0$:

```math
\mathrm{VO}_{T}=
\left\{
\mathbf{v}_{r}\in\mathbb{R}^{2}
\;\middle|\;
\exists t\in(0,T],\quad
\left\lVert\mathbf{p}-(\mathbf{v}_{r}-\mathbf{v}_{o})t\right\rVert_{2}\lt R
\right\}.
```

VO exclui velocidades candidatas que causariam colisão. ORCA compartilha a correção de desvio sob pressupostos de cooperação recíproca e constrói semiplanos de velocidades permitidas. Pedestres não são obrigados a cooperar; robôs com acionamento diferencial não conseguem executar instantaneamente uma velocidade planar arbitrária. Aceleração, rastreamento e cinemática continuam sendo importantes.

Nenhum controlador VO/ORCA está integrado aqui; isto é teoria, não uma opção de parâmetro.

## Parte D. Avaliação e pendências de hardware

| Sintoma | Investigar |
| --- | --- |
| Chão marcado como obstáculo | Altura extrínseca, modelo de solo, `ground_fitted` |
| Sem caixa, mas com redução de velocidade | Poucos pontos para formar uma caixa; inspecione a nuvem de pontos que não pertencem ao solo |
| Caixa de agrupamento enorme | Paredes/prateleiras conectadas e tolerância |
| Vestígios de objetos em movimento | Raios de limpeza, oclusão, altura, latência |
| Caixas que saltam | Tempo do TF, correção de localização, mudanças na composição dos agrupamentos |
| Dados ausentes na exportação | São necessários uma rota, movimento e uma detecção compacta próxima |

Envie os parâmetros do detector, um quadro JSON com marcação de tempo, a visualização, evidências do mapa de custos local e o resultado da tarefa. Varie separadamente o tamanho do voxel, o raio de agrupamento e o limiar de solo. Acompanhe detecções falsas ou perdidas, agrupamentos mesclados ou divididos e tempos de processamento.

As extensões de rastreamento avaliam separadamente a continuidade dos IDs, a velocidade, o comportamento diante de oclusões e o erro em dois segundos. Os dados de referência servem apenas para avaliação independente. A contagem de quadros de detecção associados não representa a precisão de toda a cena sem rótulos, critérios de associação e estatísticas definidos.

Parâmetros extrínsecos do hardware, formato dos pontos, amostras de terreno, vazão/latência, cruzamentos de carrinhos e pedestres, fotos e vídeos continuam pendentes. Rastreamento, previsão e controle preditivo exigem implementação e aceitação próprias.

## Referências

- [Agrupamento euclidiano do PCL](https://pointclouds.org/documentation/tutorials/cluster_extraction.html)
- [Segmentação de planos do PCL](https://pointclouds.org/documentation/tutorials/planar_segmentation.html)
- [Camada de obstáculos do Nav2](https://docs.nav2.org/rolling/configuration_and_development/configuration_guide/core_servers/costmap_2d/costmap_plugins/obstacle/): a página on-line é voltada ao Rolling; use a configuração e o código-fonte Humble deste repositório para consultar os nomes e tipos dos parâmetros.
- [ORCA](https://gamma-web.iacs.umd.edu/ORCA/)
- [Configuração do detector](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml)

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
