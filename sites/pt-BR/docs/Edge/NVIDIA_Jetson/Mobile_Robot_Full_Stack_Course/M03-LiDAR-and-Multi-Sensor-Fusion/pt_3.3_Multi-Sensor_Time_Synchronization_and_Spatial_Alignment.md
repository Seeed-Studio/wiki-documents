---
title: "3.3 Sincronização temporal e alinhamento espacial de múltiplos sensores"
description: "Curso completo de robótica móvel: 3.3 Sincronização temporal e alinhamento espacial de múltiplos sensores"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_sensor_time_synchronization_spatial
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.3 Sincronização temporal e alinhamento espacial de múltiplos sensores

A fusão de sensores exige mais do que ter todos os tópicos publicando dados. Cada medição deve responder a duas perguntas: quando foi produzida? Onde no robô foi realizada e em qual direção? A primeira diz respeito à sincronização temporal; a segunda, ao alinhamento espacial. Um erro em qualquer uma delas pode fazer um ambiente estático parecer se mover enquanto o robô está em movimento.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment/images/time_and_spatial_alignment.png" alt="Multi-sensor time pulse synchronization and coordinate-frame alignment" /></div>

> Figura 3.3: À esquerda, os carimbos de data e hora de diferentes sensores estão alinhados a um relógio comum. À direita, os referenciais de coordenadas dos sensores são transformados para o referencial do corpo do robô usando parâmetros extrínsecos.

## Objetivos de aprendizagem

- Distinguir tempo de amostragem, tempo do dispositivo, tempo de recebimento pelo host e tempo ROS;
- Estabelecer um relógio comum no nível dos hosts usando chrony ou PTP;
- Projetar uma árvore TF `map → odom → base_link → sensor_link` correta;
- Compreender parâmetros intrínsecos, parâmetros extrínsecos e convenções de coordenadas;
- Verificar desvios temporais e erros extrínsecos usando métodos reproduzíveis.

## 3.3.1 Por que a sincronização temporal é importante

Suponha que um robô se desloque a $1\,m/s$. Se os dados do LiDAR e da velocidade das rodas diferirem em $100\,ms$, suas posições correspondentes poderão diferir em $0.1\,m$. Durante a rotação, mesmo alguns milissegundos de erro podem produzir bordas duplicadas em uma nuvem de pontos.

Uma mensagem de sensor pode envolver:

- **Tempo de amostragem**: quando a grandeza física foi efetivamente medida;
- **Tempo do dispositivo**: o carimbo de data e hora registrado pelo relógio interno do sensor;
- **Tempo de recebimento**: quando os dados chegaram ao driver no J501;
- **Tempo ROS**: o domínio de tempo usado pelo `header.stamp` da mensagem;
- **Tempo de processamento**: quando o algoritmo concluiu o processamento e publicou seu resultado.

Sempre que possível, o driver deve definir `header.stamp` como o tempo de amostragem, em vez do horário de início da função de retorno ou de publicação da mensagem. A transmissão pela rede e o agrupamento de pacotes podem introduzir variação no tempo de recebimento.

## 3.3.2 Seleção de um método de sincronização

| Método | Condições de aplicação | Características |
| --- | --- | --- |
| Linha de disparo/sincronização por hardware | O dispositivo oferece suporte a disparo, PPS ou sincronização | Maior precisão; alinha os instantes reais de amostragem |
| PTP (IEEE 1588) | Dispositivos e placas de rede oferecem suporte à marcação de tempo por hardware | Adequado para LiDARs Ethernet, câmeras e sistemas com vários computadores |
| PPS GNSS + mensagem de tempo | Um receptor GNSS está disponível | O PPS fornece o início de cada segundo; a mensagem fornece o tempo absoluto |
| NTP/chrony | Dispositivos de rede em geral | Fácil de implantar para sincronizar os relógios dos hosts; a precisão depende da rede |
| Sincronização aproximada por software | Já existem mensagens com carimbos de data e hora | Apenas associa mensagens próximas no tempo; não corrige carimbos incorretos |

A prioridade usual é: relógio de hardware compartilhado ou disparo por hardware > PTP/PPS > chrony > associação de mensagens apenas por software.

## 3.3.3 Sincronização dos relógios dos hosts

### chrony

O chrony é adequado quando o J501 e o host de desenvolvimento estão na mesma rede local, mas os dispositivos não oferecem suporte a PTP por hardware:

```bash
sudo apt install -y chrony
chronyc tracking
chronyc sources -v
```

Inspecione `System time`, `Last offset` e o status da fonte. Sincronizar apenas os relógios dos hosts não é suficiente; o driver ainda precisa converter corretamente o tempo do dispositivo do sensor.

### PTP

Primeiro, verifique os recursos de marcação de tempo da placa de rede:

```bash
ethtool -T eth1
ls -l /dev/ptp*
```

A seguir são apresentados comandos típicos para depurar um dispositivo PTP subordinado. A interface, a configuração e as funções de mestre e subordinado dependem do projeto da rede:

```bash
sudo apt install -y linuxptp
sudo ptp4l -i eth1 -m -s
sudo phc2sys -s eth1 -c CLOCK_REALTIME -m
```

Para implantação em produção, use serviços systemd e um arquivo de configuração explícito. Não permita que o chrony e o `phc2sys` disputem o controle do relógio do sistema. Registre a faixa estável do desvio PTP e aguarde a sincronização do relógio antes de iniciar a fusão de sensores.

## 3.3.4 Diagnóstico de carimbos de data e hora no ROS 2

```bash
ros2 topic echo /points_raw --once --field header
ros2 topic echo /imu/data --once --field header
ros2 topic echo /wheel/odometry --once --field header
```

Faça as seguintes verificações:

- Os carimbos de data e hora devem ser diferentes de zero e aumentar monotonicamente;
- Uma reinicialização do dispositivo ou troca da fonte de tempo não deve fazer o tempo retroceder sem aviso;
- Todas as mensagens em um mesmo rosbag devem usar o mesmo domínio de tempo;
- Ao reproduzir um rosbag, use `/clock` e `use_sim_time=true` de forma consistente;
- Meça latência, variação temporal e perda de pacotes separadamente. Uma latência média baixa não implica baixa variação temporal.

A sincronização aproximada apenas associa mensagens cuja diferença entre carimbos de data e hora esteja dentro de um limite. Um limite muito pequeno descarta pares com frequência; um limite muito grande combina medições de instantes diferentes. Meça a distribuição das diferenças entre carimbos antes de definir o tamanho da fila e a tolerância.

```python
from message_filters import Subscriber, ApproximateTimeSynchronizer
from sensor_msgs.msg import Imu, PointCloud2

cloud_sub = Subscriber(node, PointCloud2, '/points_raw')
imu_sub = Subscriber(node, Imu, '/imu/data')
sync = ApproximateTimeSynchronizer(
    [cloud_sub, imu_sub], queue_size=30, slop=0.02)
sync.registerCallback(synchronized_callback)
```

`slop=0.02` apenas permite uma diferença de aproximadamente 20 ms entre os tempos das mensagens; não é um método de sincronização de relógios. A correção da distorção causada pelo movimento do LiDAR geralmente também exige o desvio temporal de cada ponto em relação à varredura completa.

## 3.3.5 Construção de uma árvore TF unificada

Estrutura básica recomendada:

```text
map                 Global continuity is not guaranteed; corrected by localization
└── odom            Locally continuous and jump-free, but drifts over time
    └── base_link   Robot body reference frame
        ├── lidar_link
        ├── imu_link
        └── gps_link
```

- `map → odom` normalmente é publicado pela localização global ou pelo SLAM;
- `odom → base_link` normalmente é publicado pela odometria ou por um nó de fusão local;
- `base_link → sensor_link` é uma transformação extrínseca estática obtida por medição ou calibração;
- Cada par de referenciais pai-filho deve ter exatamente um publicador.

De acordo com a REP-103, a convenção usual para o referencial do corpo é `x` para a frente, `y` para a esquerda e `z` para cima. Se os eixos nativos de um sensor forem diferentes, o driver ou uma transformação fixa deverá convertê-los explicitamente. Alterar apenas o nome de `frame_id` não transforma os dados.

## 3.3.6 Medição e publicação de parâmetros extrínsecos

Uma transformação extrínseca consiste em uma translação $t$ e uma rotação $R$:

$$
p_{base}=R_{base}^{sensor}p_{sensor}+t_{base}^{sensor}
$$

Obtenha uma estimativa inicial usando uma trena, paquímetros e instrumentos de medição angular; depois, refine-a usando planos, cantos de paredes ou um alvo de calibração. Registre as unidades, a ordem de rotação, os referenciais pai e filho e a data da calibração.

O exemplo a seguir posiciona o sensor 0,20 m à frente de `base_link`, 0 m à sua esquerda e 0,35 m acima dele, sem rotação:

```bash
ros2 run tf2_ros static_transform_publisher \
  --x 0.20 --y 0.00 --z 0.35 \
  --roll 0.0 --pitch 0.0 --yaw 0.0 \
  --frame-id base_link --child-frame-id lidar_link
```

Substitua esses valores de exemplo por medições reais; não os copie diretamente para um robô real.

Inspecione a TF:

```bash
ros2 run tf2_ros tf2_echo base_link lidar_link
ros2 run tf2_tools view_frames
ros2 topic echo /tf_static --once
```

`view_frames` gera um relatório da árvore de coordenadas. Se a consulta à TF falhar, verifique a grafia dos referenciais, a direção da publicação, os carimbos de data e hora, as subárvores desconectadas e os publicadores duplicados.

## 3.3.7 Validação espaço-temporal conjunta

### Validação estática

1. Mantenha o robô parado em um piso nivelado, próximo a uma parede vertical;
2. Transforme a nuvem de pontos para `base_link`;
3. O piso deve aparecer aproximadamente horizontal e a parede, vertical;
4. Mova uma placa de calibração ao redor do sensor e verifique se as direções para a frente, para a esquerda e para cima correspondem às do RViz2.

### Validação dinâmica

1. Conduza o robô lentamente em linha reta, passando por um canto fixo de parede;
2. Em seguida, gire-o lentamente uma volta completa no próprio lugar;
3. Registre simultaneamente a nuvem de pontos, os dados da IMU, a velocidade das rodas, a TF e o status do relógio;
4. Se os dados estiverem alinhados com o robô parado, mas apresentarem bordas duplas ou curvatura em movimento, suspeite primeiro de um desvio temporal;
5. Se um desvio direcional fixo aparecer tanto com o robô parado quanto em movimento, suspeite primeiro da transformação extrínseca.

Pequenas alterações controladas no desvio temporal ou no parâmetro extrínseco de guinada podem ajudar a identificar se o erro diminui sistematicamente. Os parâmetros finais, porém, devem ser fundamentados em dados, e não ajustados apenas visualmente.

## Laboratório e critérios de aceitação

1. Exporte o status de sincronização do chrony ou PTP;
2. Meça as taxas de mensagens e as diferenças entre carimbos de data e hora consecutivos dos dados do LiDAR, da IMU e da velocidade das rodas;
3. Publique os parâmetros extrínsecos estáticos dos três sensores e gere uma árvore TF completa;
4. Realize um teste estático com parede, um teste em linha reta e um teste de rotação no próprio lugar;
5. Salve o rosbag, o relatório TF e os parâmetros extrínsecos finais.

Critérios de aceitação: todas as mensagens usam o mesmo domínio de tempo e os carimbos de data e hora nunca retrocedem; o erro de sincronização dos hosts atende aos requisitos do algoritmo selecionado; a árvore TF não tem ciclos, referenciais desconectados ou publicadores duplicados; a nuvem de pontos tem a orientação correta em `base_link`; e as cenas em movimento não apresentam imagens fantasma evidentes causadas por desvios temporais.

## Solução de problemas

| Sintoma | Possível causa | Ação corretiva |
| --- | --- | --- |
| A TF informa “extrapolação para o futuro” | O relógio do sensor está adiantado ou o tempo de simulação está misturado ao tempo real | Unifique os relógios e a configuração de `use_sim_time` |
| Os dados se alinham com o robô parado, mas apresentam imagens fantasma em movimento | Desvio temporal entre mensagens ou temporização incorreta por ponto | Verifique o tempo de amostragem, a latência da conexão e a correção de distorção |
| Todos os pontos apresentam uma rotação angular fixa | Direção incorreta da rotação extrínseca ou ordem RPY incorreta | Verifique os referenciais pai e filho e a regra da mão direita |
| As mensagens são associadas apenas ocasionalmente e os dados são descartados com frequência | A tolerância de sincronização é muito pequena ou as taxas apresentam variação | Meça as diferenças e ajuste o tamanho da fila e a tolerância |
| A árvore TF apresenta saltos | Vários nós publicam a mesma transformação | Identifique e interrompa o publicador duplicado |

## Resumo

Esta lição estabeleceu um relógio comum, uma árvore TF bem estruturada e um método conjunto de validação estática e dinâmica. A próxima lição usa essa base espaço-temporal confiável para combinar dados de velocidade das rodas e da IMU com um EKF e explica como o GNSS é incorporado à estimativa de estado global.

## Referências

- [ROS 2 Humble: message_filters](https://docs.ros.org/en/humble/p/message_filters/)
- [ROS 2 Humble: tf2](https://docs.ros.org/en/humble/Concepts/Intermediate/About-Tf2.html)
- [ROS REP-105: Sistemas de coordenadas para plataformas móveis](https://www.ros.org/reps/rep-0105.html)
- [Documentação do linuxptp](https://www.linuxptp.org/documentation/)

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
