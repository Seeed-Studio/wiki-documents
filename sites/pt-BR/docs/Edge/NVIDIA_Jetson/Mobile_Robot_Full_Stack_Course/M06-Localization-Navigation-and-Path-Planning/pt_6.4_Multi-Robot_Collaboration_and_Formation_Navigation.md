---
title: "Colaboração multirrobô e navegação em formação no Jetson"
description: "Curso completo de robótica móvel: 6.4 Colaboração multirrobô e navegação em formação"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_robot_collaboration_formation_navigation
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 6.4 Colaboração multirrobô e navegação em formação

[Anterior: desvio de obstáculos](/pt-br/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) | [Visão geral do M6](/pt-br/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)

Sistemas multirrobô acrescentam comunicação, coordenadas compartilhadas, atribuição de tarefas e tratamento local de falhas à navegação de um único robô. Esta lição usa a geometria líder-seguidor para estabelecer esses fundamentos.

São fornecidas instruções de comunicação e um programa offline para calcular alvos de formação. **Ainda não são fornecidos um lançamento de formação com dois J501/Fortress, um coordenador online ou um resultado validado de navegação com dois robôs.** A integração abaixo é um plano de projeto, não uma evidência obtida por medições.

## Objetivos e preparação

Verificar a comunicação por tópicos DDS e a QoS; distinguir namespaces de IDs de referenciais TF; calcular objetivos dos seguidores em um mapa compartilhado; comparar métodos de formação; projetar o comportamento para estados desatualizados e cancelamentos.

Pré-requisito: localização e navegação da seção 6.1. As extensões de rastreamento reutilizam M4.2; o desvio local reutiliza a seção 6.3. Uma hora de aula aborda princípios, comunicação e geometria; a integração de dois robôs vem depois.

Use dois computadores com ambientes ROS 2 compatíveis. Os testes físicos posteriores acrescentam dois sistemas J501, chassis e sensores. Dois terminais em um único host demonstram a comunicação entre processos, mas não comprovam a comunicação em rede entre máquinas.

## Parte A. Comunicação e referenciais

### 6.4.1 Descoberta e dados

O DDS descobre participantes e associa tópicos, tipos e QoS. A descoberta não comprova que todos os caminhos de dados funcionam: firewalls, isolamento, tipos e políticas de confiabilidade ainda podem impedir a recepção.

| Configuração | Significado | Limitação |
| --- | --- | --- |
| `ROS_DOMAIN_ID` | Partição do domínio de descoberta | Não alinha mapas nem torna redes acessíveis |
| `ROS_LOCALHOST_ONLY` | Restrição ao host local | A operação entre máquinas exige `0` |
| RMW | Implementação ROS/DDS | A configuração do servidor de descoberta depende da implementação |
| Confiabilidade/durabilidade | Políticas de entrega e histórico | O mesmo nome de tópico não garante compatibilidade |
| Namespace | Nomenclatura de nós, tópicos e ações | Não reescreve o `frame_id` das mensagens |

Comece com multicast em uma rede pequena. O Fast DDS Discovery Server é opcional quando o multicast é restrito ou a descoberta precisa ser dimensionada. Ele não retransmite todos os dados de usuário da navegação nem sincroniza relógios.

### 6.4.2 Missão central, controle local

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/multi_robot.png" alt="Multi-robot architecture design" /></div>

*Figura 6.4-1: coordenação proposta. Cada robô mantém localização, Nav2 e tratamento local de falhas. Esta não é uma captura de tela de um resultado com dois robôs.*

Um coordenador atribui objetivos; cada robô mantém odometria, sensoriamento, controle e parada por tempo limite. Enviar poses e estados costuma ser mais fácil de validar do que trocar nuvens de pontos completas. Nuvens compartilhadas exigem avaliação separada de largura de banda, tempo, compressão e perdas.

### 6.4.3 Namespace não isola TF

Dois publicadores de `odom → base_footprint` em tópicos TF compartilhados entram em conflito, mesmo que os nomes dos nós usem `/robot1` e `/robot2`.

| Abordagem | Configuração | Coordenador |
| --- | --- | --- |
| Tópicos TF privados | Remapear `/tf` e `/tf_static` por robô | Manter buffers separados |
| Referenciais únicos | Usar `robot1/odom`, `robot1/base_footprint` etc. | Ler uma árvore compartilhada com prefixos consistentes |

URDF, AMCL, mapas de custo e cabeçalhos dos sensores devem ser consistentes entre si. A simulação atual de um único robô usa tópicos absolutos e um nome de modelo fixo; adicionar `namespace:=robot2` não é suficiente.

### 6.4.4 Mapa compartilhado

```math
{}^{map}T_{base_1}={}^{map}T_{odom_1}\,{}^{odom_1}T_{base_1},\qquad
{}^{map}T_{base_2}={}^{map}T_{odom_2}\,{}^{odom_2}T_{base_2}.
```

Cada robô se relocaliza de forma independente. Verifique imagem, origem, orientação, resolução e referencial. Mapas independentes exigem uma transformação explícita entre mapas e sua incerteza; duas origens `(0,0)` não são automaticamente o mesmo lugar.

## Parte B. Geometria de formação

### 6.4.5 Métodos de formação

| Método | Ideia | Compensação |
| --- | --- | --- |
| Líder-seguidor | Manter a pose relativa | A latência do estado do líder se propaga |
| Estrutura virtual | Tratar a formação como um corpo rígido | A geometria pode ser inviável em passagens |
| Baseado em comportamentos | Combinar seguimento, separação e desvio | Ponderação, oscilação e verificação |

Aqui, apenas a geometria de alvos líder-seguidor pode ser executada.

### 6.4.6 Transformar um deslocamento

A pose do líder é $(x_L,y_L,\theta_L)$ em um mapa compartilhado. O deslocamento desejado $[\Delta x,\Delta y]^T$ está no referencial do corpo do líder:

```math
\begin{bmatrix}
x_{F}^{\star} \\
y_{F}^{\star}
\end{bmatrix}
=
\begin{bmatrix}
x_{L} \\
y_{L}
\end{bmatrix}
+
\begin{bmatrix}
\cos\theta_{L} & -\sin\theta_{L} \\
\sin\theta_{L} & \cos\theta_{L}
\end{bmatrix}
\begin{bmatrix}
\Delta x \\
\Delta y
\end{bmatrix}.
```

Seguir a uma distância $d$ atrás significa $\Delta x=-d,\Delta y=0$:

```math
x_{F}^{\star}=x_{L}-d\cos\theta_{L},\qquad
y_{F}^{\star}=y_{L}-d\sin\theta_{L}.
```

Uma orientação simples para o alvo é $\theta_{F}^{\star}=\theta_{L}$. Esse cálculo não controla a velocidade nem verifica se o alvo está livre.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/formation_geometry.png" alt="Formation geometry illustration" /></div>

*Figura 6.4-2: o deslocamento desejado gira com o líder, em vez de sempre subtrair a distância ao longo do eixo X do mapa.*

### 6.4.7 Erro e atraso

```math
\mathbf e=R(\theta_L)^T(\mathbf p_F-\mathbf p_L)-\Delta\mathbf p.
```

Registre os erros longitudinal e lateral, não apenas a distância entre robôs. O atraso $\tau$ introduz uma defasagem aproximada de posição $`\lVert\mathbf{v}_{L}\rVert_{2}\tau`$, sem considerar curvas e aceleração.

Um coordenador online deve atualizar objetivos usando limites de deslocamento, ângulo e tempo, em vez de cancelar e reenviar a cada quadro do sensor. Defina a confirmação de cancelamento, o tratamento de alvos inalcançáveis e o comportamento de espera.

### 6.4.8 O desvio pode deformar a formação

O ponto atrás de um líder em curva pode estar dentro de uma parede. A geometria do objetivo não resolve o desvio de colisões entre robôs. Cada seguidor mantém seu sensoriamento e controle e pode parar ou mudar de formação em passagens estreitas.

```mermaid
stateDiagram-v2
  [*] --> WaitForState
  WaitForState --> Following: Localization and leader state valid
  Following --> Hold: Unreachable goal or insufficient separation
  Following --> Lost: Leader state stale
  Hold --> Following: Conditions revalidated
  Lost --> WaitForState: Cancel goal and request stop
```

Este é um projeto de coordenador ainda pendente. Uma única mensagem de velocidade zero não garante, por si só, a manutenção da parada enquanto outros publicadores ou controladores permanecem ativos; inclua arbitragem, cancelamento e tempo limite do driver.

## Parte C. Exercícios de comunicação e geometria

### 6.4.9 Tópicos básicos entre máquinas

Exemplos de endereços: A `192.168.10.10`, B `192.168.10.11`. Substitua pelos endereços reais acessíveis. A partir de B:

```bash
ping -c 3 192.168.10.10
```

A acessibilidade via ICMP não comprova o funcionamento do DDS. No terminal de cada máquina:

```bash
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=42
export ROS_LOCALHOST_ONLY=0
export RMW_IMPLEMENTATION=rmw_fastrtps_cpp
```

Ambas precisam de `demo_nodes_cpp` e `rmw_fastrtps_cpp`. Verifique com `ros2 pkg prefix demo_nodes_cpp`; se estiverem ausentes, instale os pacotes Humble correspondentes.

Antes de iniciar o publicador, configure C com o mesmo domínio, RMW e rede das duas máquinas e grave o tópico de comunicação usando a hora do sistema:

```bash
mkdir -p build/m06_sessions
ros2 bag record -s sqlite3 -o build/m06_sessions/dds_status_01 /robot1/status
```

O gravador aguarda a descoberta do tópico. Inicie o publicador e o assinante abaixo e confirme a assinatura de gravação e o recebimento contínuo de mensagens. Depois, pressione Ctrl+C no gravador e inspecione a contagem de mensagens com `ros2 bag info build/m06_sessions/dds_status_01`. Trabalhos futuros com dois robôs exigem sensores e TF explicitamente separados por namespace, além de registros de sincronização; o utilitário para um único robô não adapta essas interfaces automaticamente. Consulte o [laboratório de bags](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). O cálculo geométrico offline em si não precisa de um bag.

A publica:

```bash
ros2 run demo_nodes_cpp talker --ros-args \
  -r __ns:=/robot1 -r chatter:=status
```

B recebe:

```bash
ros2 run demo_nodes_cpp listener --ros-args \
  -r __ns:=/robot2 -r chatter:=/robot1/status
```

B deve exibir continuamente as cadeias de texto de A. Isso testa apenas a comunicação, não TF ou navegação. Em outro terminal configurado da mesma forma:

```bash
ros2 topic info /robot1/status --verbose
ros2 node list
```

Se os resultados do grafo na CLI permanecerem desatualizados após a alteração das variáveis de ambiente, pare o `ros2 daemon` local e tente novamente. Diferencie as informações do grafo em cache da recepção real.

### 6.4.10 Fast DDS Discovery Server opcional

Primeiro, conclua a descoberta básica e pare o publicador e o assinante. Verifique `command -v fastdds`; instale e configure uma CLI compatível antes deste experimento opcional.

Em A:

```bash
fastdds discovery -i 0 -l 192.168.10.10 -p 11811
```

Nos terminais de ambos os nós ROS:

```bash
export ROS_DISCOVERY_SERVER=192.168.10.10:11811
```

Repita o teste com o publicador e o assinante. Os terminais de diagnóstico exigem configuração consistente de descoberta e RMW; a visibilidade completa do grafo e as configurações de Super Client dependem da versão do Fast DDS.

Não se apresenta aqui nenhum registro de rede entre duas máquinas. Registre o tempo de descoberta, a continuidade da recepção, o comportamento de reconexão e o ambiente.

### 6.4.11 Programa offline de cálculo de alvos

[formation_goal.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py) não publica mensagens ROS nem movimenta robôs:

```bash
# Run from your course repository root / 在课程仓库根目录执行
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation/code/formation_goal.py \
  --leader 2 3 1.5707963267948966 --offset -1 0
```

Para o líder em `(2,3)` apontando na direção +Y do mapa, o alvo é aproximadamente `(2,2)` com guinada de `1.5708 rad`. Repita com guinadas de `0`, `π/2`, `π`, `−π/2` e, em seguida, teste deslocamentos laterais positivos e negativos usando a convenção do ROS de x para frente e y para a esquerda.

## Parte D. Integração e aceitação pendentes

### 6.4.12 Plano de simulação com dois robôs

1. Parametrize os nomes dos modelos, os tópicos de comando, odometria e sensores e as pontes.
2. Execute EKF, AMCL e Nav2 independentes com um esquema completo de isolamento de TF.
3. Relocalize e teste cada robô independentemente no mapa comum.
4. Envie a pose e o estado do líder com marcação de tempo para um coordenador.
5. Valide as atualizações, os cancelamentos e as falhas de `NavigateToPose` do seguidor.
6. Adicione verificações de alcançabilidade, mecanismos de vigilância para estados desatualizados e arbitragem de parada local.
7. Só então teste os casos de trajetos retos, curvas, passagens, obstáculos e desconexões.

O exemplo de múltiplos TurtleBot3 do Humble ilustra espaços de nomes, mas seu lançamento no Classic não é uma implementação de dois J501 no Fortress. Não substitua essa adaptação por dois lançamentos de robô único com nomes fixos.

### 6.4.13 Registros e campos reservados para hardware

| Item | Evidência | Status |
| --- | --- | --- |
| Geometria do alvo calculada offline | Comando e valores esperados | Programa fornecido |
| DDS entre máquinas | Registros de ambiente, IP e recepção | Instruções fornecidas; medição pendente |
| TF/localização comum | Duas árvores TF e verificações do mapa e da pose inicial | Integração pendente |
| Erros de formação e de curva | Duas trajetórias, erro longitudinal e lateral, atraso | Simulação pendente |
| Perda de comunicação | Tempo limite, cancelamento e tempo de parada | Pendente |
| Imagens/vídeo de dois J501 | Hardware, local e configurações | Não iniciado |

Apresente uma arquitetura de comunicação e TF, verificações de geometria e observações sobre a comunicação. Deixe os resultados da formação física em branco até que sejam medidos; uma demonstração com cone e um único robô não é evidência de funcionamento com dois robôs.

## Referências

- [Ambiente ROS 2 Humble](https://docs.ros.org/en/humble/Tutorials/Beginner-CLI-Tools/Configuring-ROS2-Environment.html)
- [Tutorial do servidor de descoberta](https://docs.ros.org/en/humble/Tutorials/Advanced/Discovery-Server/Discovery-Server.html)
- [Código-fonte para múltiplos robôs no Humble](https://github.com/ros-navigation/navigation2/blob/humble/nav2_bringup/launch/cloned_multi_tb3_simulation_launch.py)
- [Pacote do chassi do curso](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_chassis_description/README.md)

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
