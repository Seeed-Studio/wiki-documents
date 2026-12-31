---
title: "Integração de sensores IMU, GPS e CAN-FD no Jetson"
description: "Curso full-stack de robótica móvel: 3.2 Integração de sensores IMU, GPS e CAN-FD"
keywords:
  - reComputer
  - Jetson
  - Robótica
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_imu_gnss_can_fd_integration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações do experimento: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 3.2 Integração de sensores IMU, GPS e CAN-FD

Apenas com LiDAR, um robô pode observar a geometria do ambiente ao seu redor, mas não consegue determinar com confiabilidade sua atitude, seu movimento de curto prazo ou sua posição global. Esta lição acrescenta três fontes complementares de informação: uma IMU fornece velocidade angular e aceleração em alta frequência, o GNSS/GPS fornece posição absoluta em baixa frequência e o CAN-FD transmite à plataforma computacional a velocidade das rodas, o esterçamento e o estado dos dispositivos do chassi.

## Objetivos de aprendizagem

- Entender os pontos fortes e as limitações dos dados de IMU, GNSS e velocidade das rodas;
- Validar mensagens `Imu`, `NavSatFix` e `Odometry`;
- Habilitar e testar o CAN-FD com o SocketCAN do Linux;
- Gerar odometria das rodas com covariância a partir de sinais CAN;
- Preparar dados bem estruturados para sincronização temporal e alinhamento de coordenadas na próxima lição.

## 3.2.1 Como os três tipos de sensores se complementam

| Fonte | Frequência típica | Pontos fortes | Principais erros |
| --- | ---: | --- | --- |
| IMU | 100–1000 Hz | Resposta rápida; mede rotação e aceleração de curto prazo | Viés e deriva térmica; deriva da integração |
| GNSS/GPS | 1–20 Hz | Fornece posição global absoluta sem acumular deriva de longo prazo | Obstrução, multipercurso, saltos de posição e latência |
| Velocidade das rodas/CAN do chassi | 20–200 Hz | Velocidade planar estável e conexão direta com a malha de controle | Deslizamento, erro no raio das rodas e folga mecânica |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_gnss_canfd_integration.png" alt="IMU, GNSS, and CAN-FD data integrated into the mobile robot computing platform" /></div>

> A IMU captura mudanças rápidas de atitude, o GNSS fornece a posição global e o CAN-FD informa o movimento do chassi. Os três fluxos de dados entram na plataforma computacional embarcada.

A fusão não é uma simples média. Ela utiliza a incerteza das medições para que cada sensor contribua na escala de tempo em que apresenta o melhor desempenho.

## 3.2.2 Integração e validação da IMU

### Convenções de coordenadas

Sempre que possível, use um referencial do corpo de mão direita: `x` para a frente, `y` para a esquerda e `z` para cima. Fabricantes de IMU frequentemente usam NED (Norte, Leste, Baixo) ou outras convenções de eixos. O driver deve convertê-las para a convenção ENU/do corpo comumente usada pelo ROS.

Uma mensagem padrão `sensor_msgs/msg/Imu` contém:

- `orientation`: atitude como um quatérnion;
- `angular_velocity`: velocidade angular em `rad/s`;
- `linear_acceleration`: aceleração linear em `m/s²`;
- Três matrizes de covariância `3×3`.

Se o dispositivo não fornecer uma determinada estimativa, marque-a como indisponível de acordo com a especificação da mensagem. Não use uma covariância composta apenas por zeros para indicar falsamente que ela é perfeitamente precisa.

Após iniciar o driver do fabricante, execute:

```bash
ros2 topic info /imu/data --verbose
ros2 topic hz /imu/data
ros2 topic echo /imu/data --once
```

Um teste com o dispositivo parado deve incluir:

1. Deixe a unidade parada por 60 segundos; a velocidade angular média deve estar próxima de zero;
2. Quando a unidade estiver nivelada, a magnitude da aceleração deve estar próxima da aceleração gravitacional, embora o eixo exato e a remoção ou não da gravidade dependam do driver;
3. Gire no sentido anti-horário em torno do eixo `z`; de acordo com a regra da mão direita, `angular_velocity.z` deve ser positivo;
4. Verifique se a norma do quatérnion de orientação está próxima de 1;
5. Registre como o viés varia com a temperatura após uma partida a frio.

> Magnetômetros são facilmente afetados por motores, cabos de alimentação e estruturas de aço. Não confie cegamente na direção absoluta antes de concluir a calibração magnética e verificar o ambiente de instalação.

### Exemplo prático: IMU integrada ao Livox MID-360

O exemplo a seguir usa a IMU integrada ao Livox MID-360 para ir além da confirmação de que um tópico existe e validar sua frequência, seus carimbos de tempo, seu viés estático, suas unidades, sua orientação e sua covariância.

#### 1. Ambiente de teste

| Item | Configuração testada |
| --- | --- |
| Plataforma computacional | reComputer Robotics J5011 |
| Sistema operacional | Ubuntu 22.04.5 LTS, aarch64 |
| ROS 2 | Humble |
| Sensor | IMU integrada ao Livox MID-360 |
| Driver ROS | Livox ROS Driver2 1.2.7 |
| IP da conexão cabeada do Jetson | `192.168.1.5` |
| IP do MID-360 | `192.168.1.3` |
| Tópico da IMU | `/livox/imu` |
| Tipo de mensagem | `sensor_msgs/msg/Imu` |
| Referencial de coordenadas | `livox_frame` |

Consulte a seção 3.1.4 para obter informações sobre a instalação do Livox-SDK2, a compilação do driver e a configuração de rede do MID-360. Esta seção começa com uma conexão LiDAR em funcionamento:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 launch livox_ros_driver2 msg_MID360_launch.py
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/launch_mid360.jpg" alt="Starting the Livox driver" /></div>

#### 2. Inspecione o tópico, o publicador e a QoS

Em um segundo terminal, execute:

```bash
source /opt/ros/humble/setup.bash
source ~/ws_livox/install/setup.bash
ros2 topic list -t
ros2 topic info /livox/imu --verbose
```

Resultado de referência:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_topic.jpg" alt="IMU topic" /></div>

Isso confirma o tipo de mensagem, a existência de um único publicador e a QoS, mas ainda não comprova que as unidades numéricas e os campos de orientação estão corretos.

#### 3. Inspecione uma mensagem real

```bash
ros2 topic echo /livox/imu --once
```

Uma mensagem de referência capturada com o dispositivo parado é apresentada abaixo:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration/images/imu_data.jpg" alt="IMU data" /></div>

Uma única mensagem revela apenas o formato, não a estabilidade. Colete dados por pelo menos alguns segundos e calcule a média, o desvio padrão, o intervalo de tempo e a latência.

#### 4. Frequência de publicação, carimbos de tempo e latência

```bash
ros2 topic hz /livox/imu
```

Resultado medido na linha de comando:

```text
average rate: 199.99 Hz
min: 0.004 s
max: 0.006 s
```

Estatísticas de 2.000 mensagens consecutivas:

| Métrica | Resultado medido |
| --- | ---: |
| Número de mensagens | 2000 |
| Duração da captura | 9.998 s |
| Frequência calculada a partir do horário de recebimento | 200.030 Hz |
| Frequência calculada a partir dos carimbos de tempo das mensagens | 199.984 Hz |
| Intervalo médio entre carimbos de tempo | 4.999808 ms |
| Desvio padrão do intervalo entre carimbos de tempo | 0.746762 ms |
| Intervalo mínimo / máximo | 3.803991 / 6.085605 ms |
| Carimbos de tempo não crescentes | 0 |
| Intervalos superiores a 7,5 ms | 0 |
| Latência média das mensagens | 0.700 ms |
| Latência mínima / máxima | 0.360 / 1.387 ms |

Neste teste, `/livox/imu` permaneceu estável em aproximadamente 200 Hz, os carimbos de tempo aumentaram estritamente e nenhum intervalo anormal evidente foi observado. Um sistema em produção ainda precisa monitorar essas métricas continuamente; um único teste não garante o desempenho em todas as condições de rede e carga.

## 3.2.3 Integração e validação de GNSS/GPS

GNSS é o termo geral para sistemas de navegação por satélite; GPS é um desses sistemas. Os receptores geralmente transmitem dados em NMEA, UBX ou protocolos binários específicos do fabricante por UART, USB ou Ethernet. O driver deve converter os dados para `sensor_msgs/msg/NavSatFix`.

O reComputer Robotics J5011 inclui uma interface M.2 Key B reservada. Um módulo 4G/5G com posicionamento GPS pode ser instalado nela. Para obter detalhes, consulte:
https://wiki.seeedstudio.com/pt-br/ai_robotics_recomputer_j501_robotics_getting_started/#m2-key-b-4g5g-module

Deixe o receptor parado em uma área aberta por 5–10 minutos e registre a dispersão da posição, o estado, o número de satélites e a covariância. Ao usar RTK, registre separadamente os estados de posicionamento fixo, flutuante e autônomo. Uma única observação fixa não significa que o receptor manteve uma solução fixa durante todo o teste.

## 3.2.4 Integração do CAN-FD

Em comparação com o CAN clássico, o CAN-FD pode usar uma taxa de bits mais alta durante a fase de dados e transportar até 64 bytes de dados por quadro. As duas extremidades do barramento devem ter resistores de terminação compatíveis. Com a alimentação desligada, a resistência medida entre CAN-H e CAN-L costuma ser de aproximadamente 60 Ω, dependendo do projeto real do hardware.

Instale as ferramentas e inspecione a interface:

```bash
sudo apt update
sudo apt install -y can-utils
ip -details link show can0
```

O exemplo a seguir usa uma taxa de arbitragem de 500 kbit/s e uma taxa de dados de 2 Mbit/s. Esses parâmetros devem ser iguais em todos os nós do barramento:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000 dbitrate 2000000 fd on restart-ms 100
sudo ip link set can0 up
ip -details -statistics link show can0
```

Monitore o barramento:

```bash
candump -tz can0
```

Antes de enviar um quadro de teste, verifique se o dispositivo permite o ID selecionado e proteja o robô real mantendo suas rodas suspensas, uma parada de emergência disponível ou controles de segurança equivalentes. Exemplo de quadro CAN-FD:

```bash
cansend can0 123##1DEADBEEF
```

A notação `##` indica CAN-FD; o primeiro caractere hexadecimal que vem em seguida contém os sinalizadores FD. Nunca envie quadros arbitrários a um chassi em produção cujo protocolo seja desconhecido.

### Testes offline com CAN virtual

Quando não houver hardware disponível, use `vcan` para se familiarizar com as ferramentas:

```bash
sudo modprobe vcan
sudo ip link add dev vcan0 type vcan
sudo ip link set vcan0 up

# Terminal A
candump vcan0
# Terminal B
cansend vcan0 123#11223344
```

O `vcan` valida apenas o caminho de transmissão e recepção do software. Ele não valida taxas de bits, terminação, transceptores ou a camada física.

### Exemplo prático: depuração de um chassi de dois motores com reComputer Robotics J5011

Este exemplo valida um reComputer Robotics J5011 conectado a um chassi com dois motores DM-H65. A interface `CAN0` do J5011 se conecta ao barramento compartilhado dos motores. O motor esquerdo usa o ID `0x01`, e o motor direito usa o ID `0x02`.

> **Primeiro, diferencie CAN de CAN-FD:** Os motores DM-H65 neste exemplo usam **CAN clássico a 1 Mbit/s**. O comando `ip -details link show can0` informa uma MTU de 16, e a configuração não contém `fd on` nem `dbitrate`. Não aplique a configuração CAN-FD anterior a esses motores, pois a comunicação falhará.

#### 1. Verificações antes de ligar

1. Eleve e fixe o chassi para que as rodas não possam entrar em contato com pessoas ou objetos enquanto giram. Mantenha uma parada de emergência ou um dispositivo de desconexão da alimentação do chassi ao alcance;
2. Verifique se o J5011, os controladores dos motores e o sistema de alimentação dos motores compartilham um aterramento confiável e se CAN-H e CAN-L não estão invertidos;
3. Com a alimentação desligada, inspecione a terminação nas duas extremidades do barramento;
4. As verificações nesta seção são somente de leitura e não emitem comandos de movimento. O primeiro teste de movimento exige uma confirmação de segurança separada no local.

#### 2. Inspecionar os serviços do sistema e a CAN0

Este projeto fornece serviços para inicialização da CAN, terminação do J5011 e interface web do chassi. Verifique primeiro o status deles:

```bash
systemctl status dm-h65-can.service \
  dm-h65-can-termination.service \
  dm-h65-webui.service --no-pager

ip -details -statistics link show can0
```

Se os serviços não tiverem sido configurados, inicie a interface manualmente como CAN clássico a 1 Mbit/s:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 1000000 berr-reporting on restart-ms 100
sudo ip link set can0 txqueuelen 1000
sudo ip link set can0 up
```

Se `dm-h65-can.service` já estiver ativo, não repita a configuração manual. O status medido da interface foi:

| Verificação | Resultado medido | Interpretação |
| --- | --- | --- |
| Estado do enlace | `UP, LOWER_UP` | A interface está habilitada |
| Formato do quadro | MTU 16, CAN clássico | Compatível com o DM-H65 |
| Taxa de arbitragem | `1000000 bit/s` | Compatível com ambos os motores |
| Estado do controlador | `ERROR-ACTIVE` | O controlador pode participar da comunicação no barramento no momento |
| Contadores de erros atuais | `tx 0, rx 0` | O controlador não está em estado de aviso de erro no momento |
| Reinicialização automática | `restart-ms 100` | Reinicia 100 ms após o estado de desconexão do barramento |

#### 3. Confirmar as respostas de ambos os motores com uma captura somente de leitura

A interface web do chassi lê periodicamente o status dos motores, portanto `candump` pode observar o tráfego passivamente sem enviar um quadro de teste:

```bash
timeout 4s candump -L can0
```

O teste mostrou continuamente pares de solicitação e resposta semelhantes a:

```text
can0  7FF   [4]  01 00 33 3C
can0  000   [8]  01 00 33 3C ...
can0  7FF   [4]  02 00 33 3C
can0  000   [8]  02 00 33 3C ...
```

Aqui, o ID de arbitragem CAN `0x7FF` transporta uma solicitação de leitura e `0x000` transporta uma resposta. O primeiro byte da carga útil, `01` ou `02`, é o ID do motor. O controlador consulta estes registradores:

| Registrador | Significado |
| --- | --- |
| `0x3C` | Tensão do barramento |
| `0x3D` | Temperatura da placa de circuito impresso do controlador |
| `0x3E` | Temperatura do motor |
| `0x50` | Posição do motor |

Solicitações e respostas para ambos os IDs de motor apareceram continuamente, confirmando a comunicação bidirecional entre a CAN0, o chicote de cabos e ambos os nós. Não confunda o ID de arbitragem de resposta `0x000` com um ID de motor e não tente adivinhar quadros de controle com `cansend` sem entender o protocolo.

#### 4. Ler o estado decodificado em tempo real

Abra `http://192.168.3.201:8765` em um navegador para acessar o console de depuração do chassi. A API também pode ser consultada localmente no J5011 sem gravar dados:

```bash
curl -s http://127.0.0.1:8765/api/state | python3 -m json.tool
```

Resultados do teste de hardware com o equipamento parado em 11 de setembro de 2026:

| Item | Roda esquerda `0x01` | Roda direita `0x02` |
| --- | ---: | ---: |
| Estado de conexão | Conectada | Conectada |
| Velocidade | 0.0 rad/s | 0.0 rad/s |
| Tensão do barramento | 50.23 V | 50.45 V |
| Temperatura do motor | 24.0 °C | 24.0 °C |
| Temperatura da placa de circuito impresso do controlador | 49.79 °C | 50.86 °C |

A interface estava operando em modo de hardware. Ambos os motores estavam conectados e parados, e os valores de tensão e temperatura foram decodificados de forma consistente. Isso concluiu a validação do ciclo de comunicação sem girar as rodas.

Consulte [`hardware/robot_drivers`](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md) para obter o driver, os scripts de teste e as orientações completas de segurança.

## 3.2.5 Conversão da velocidade das rodas via CAN em odometria

Para um chassi com acionamento diferencial, sejam $v_l$ e $v_r$ as velocidades lineares das rodas esquerda e direita, e $b$ a distância entre as rodas:

$$
v = \frac{v_r+v_l}{2}, \qquad \omega = \frac{v_r-v_l}{b}
$$

A integração discreta fornece a pose no plano:

$$
\theta_{k+1}=\theta_k+\omega\Delta t
$$

$$
x_{k+1}=x_k+v\cos\theta\Delta t, \qquad
y_{k+1}=y_k+v\sin\theta\Delta t
$$

O nó decodificador CAN deve:

1. Validar o ID do quadro, o comprimento, a ordem dos bytes, os bits de sinal e a escala de acordo com o protocolo;
2. Usar o horário de recebimento ou um carimbo de tempo de hardware fornecido pelo controlador;
3. Detectar contadores parados, tempos limite e saltos anormais;
4. Publicar `nav_msgs/msg/Odometry` com `frame_id=odom` e `child_frame_id=base_link`;
5. Preencher covariâncias razoáveis de velocidade e pose;
6. Garantir que apenas um nó publique `odom → base_link` para evitar conflitos de TF.

Se o SDK do chassi já fornecer o status das rodas esquerda e direita, reutilize sua análise de protocolo e seus mecanismos de segurança. Use a camada de adaptação ROS 2 apenas para padronizar o formato das mensagens.

## Solução de problemas

| Sintoma | Possível causa | Ação corretiva |
| --- | --- | --- |
| A IMU indica rotação contínua enquanto está parada | Desvio, deriva térmica, unidades incorretas ou eixos errados | Aqueça e calibre a IMU; verifique `rad/s` e as convenções de coordenadas |
| O GNSS fornece coordenadas, mas a trajetória apresenta saltos | Multipercurso, solução de posicionamento inválida ou covariância incorreta | Vá para uma área aberta e inspecione o status da solução de posicionamento e a covariância |
| A interface CAN entra em estado de desconexão do barramento | Taxa de bits, terminação, cabeamento ou referência de aterramento incorretos | Interrompa a transmissão e inspecione a camada física e os contadores de erros |
| Os valores CAN têm a ordem de grandeza errada | Ordem dos bytes, bit de sinal ou fator de escala incorretos | Valide cada campo em relação ao protocolo e a uma condição de operação conhecida |
| A odometria indica rotação na direção errada | O mapeamento das rodas esquerda e direita ou a convenção de direção positiva está incorreto | Eleve as rodas, teste em baixa velocidade e padronize os sinais |

## Resumo

Esta lição estabeleceu os caminhos de dados da IMU, do GNSS e da CAN-FD do chassi e ampliou a validação para além da simples existência de dados, verificando a confiabilidade das unidades, coordenadas, carimbos de tempo e incertezas. A próxima lição alinha os relógios e os referenciais de coordenadas desses sensores.

## Referências

- [ROS 2 Humble: Mensagem Imu](https://docs.ros.org/en/humble/p/sensor_msgs/msg/Imu.html)
- [ROS 2 Humble: Mensagem NavSatFix](https://docs.ros.org/en/humble/p/sensor_msgs/msg/NavSatFix.html)
- [Kernel Linux: SocketCAN](https://docs.kernel.org/networking/can.html)
- [ROS REP-103: Convenções de coordenadas e unidades](https://www.ros.org/reps/rep-0103.html)
- [Protocolo de comunicação Ethernet do Livox MID-360](https://github.com/Livox-SDK/livox_wiki_en/blob/master/source/tutorials/new_product/mid360/livox_eth_protocol_mid360.md)
- [Driver ROS Livox 2](https://github.com/Livox-SDK/livox_ros_driver2)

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
