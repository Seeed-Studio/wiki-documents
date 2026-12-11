---
description: Conecte e verifique dispositivos USB, Ethernet, câmeras GMSL, CAN, dispositivos seriais e módulos de expansão no sistema completo reComputer J601.
title: Hardware e E/S do reComputer J601
keywords:
  - reComputer J601
  - Jetson AGX Thor
  - Hardware
  - Interfaces
  - Robótica
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/hardware_and_interface_usage
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/pt-br/jetson/recomputer_j601/hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# Hardware e E/S do reComputer J601

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

O sistema completo reComputer J601 usa a placa de suporte J601. Esta página aborda a conexão de periféricos e a verificação de interfaces no computador montado. Para opções de configuração, especificações, requisitos de alimentação e o processo completo de gravação, consulte o [Guia de início rápido](/pt-br/jetson/recomputer_j601/getting_started/).

O módulo instalado determina as conexões disponíveis: **J6015 / T5000 oferece suporte a quatro portas 10GbE e quatro interfaces CAN isoladas; J6014 / T4000 oferece suporte a três portas 10GbE e duas interfaces CAN isoladas**.

## Visão geral do hardware

<div className="jetson-product-hardware-gallery jetson-product-hardware-gallery--two">
  <figure>
    <img src="https://files.seeedstudio.com/wiki/other/J601-side1.png" alt="reComputer J601 side 1" loading="lazy" />
    <figcaption>Lado 1</figcaption>
  </figure>
  <figure>
    <img src="https://files.seeedstudio.com/wiki/other/J601-side2.png" alt="reComputer J601 side 2" loading="lazy" />
    <figcaption>Lado 2</figcaption>
  </figure>
</div>

### Guia de interfaces

| Tarefa | Seção |
| --- | --- |
| Conectar a alimentação e um monitor | [Alimentação e monitor](#alimentação-e-monitor) |
| Conectar periféricos USB ou um console de depuração | [USB](#usb) |
| Conectar uma rede cabeada | [Ethernet](#ethernet) |
| Conectar câmeras GMSL | [Câmeras GMSL](#câmeras-gmsl) |
| Conectar controladores de robôs | [CAN](#can) e [Interfaces seriais](#interfaces-seriais) |
| Conectar sensores e áudio | [E/S de sensores e áudio](#e/s-de-sensores-e-áudio) |
| Verificar o armazenamento ou adicionar conectividade sem fio | [Armazenamento e expansão](#armazenamento-e-expansão) |
| Verificar indicadores de status ou regravar | [Indicadores e recuperação](#indicadores-e-recuperação) |

Desligue o sistema e desconecte a fonte de alimentação antes de fazer conexões nos conectores de pinos ou instalar módulos de expansão. Os nomes de conectores, como **J4** e **J31** abaixo, identificam os conectores internos da placa de suporte. Use as etiquetas do gabinete para conexões externas e as pinagens da placa de suporte indicadas nos links para conexões internas.

## Alimentação e monitor

Conecte uma fonte de alimentação compatível de **19–48 V CC** à entrada de alimentação **XT30**. Conecte um monitor à saída **HDMI 2.1** e um teclado e um mouse às portas USB Tipo A para a configuração local.

Mantenha a entrada de ar do ventilador e as aberturas de ventilação do gabinete desobstruídas durante a operação.

## USB

| Porta | Finalidade |
| --- | --- |
| 4× USB 3.2 Tipo A | Portas de host para periféricos; até 10 Gbps |
| USB Tipo C identificada como **Debug** | Console de depuração USB 2.0; conector J3 da placa de suporte |
| USB Tipo C identificada como **Device** | Conexão USB 3.0 para recuperação/gravação; conector J4 da placa de suporte |

Use um cabo USB de **dados** para depuração ou gravação. As portas Debug e Device têm finalidades diferentes.

### Verificar periféricos USB

Conecte o periférico a uma porta Tipo A e verifique a enumeração e a velocidade negociada no J601:

```bash
lsusb
lsusb -t
lsblk -f
```

`lsblk -f` ajuda a identificar dispositivos de armazenamento USB. Para um teste de taxa de transferência com arquivos temporários, siga o [teste de velocidade USB do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#teste-de-velocidade-usb-32).

### Console de depuração

Conecte o computador host à porta USB Tipo C **Debug**. Em um host Linux, identifique o dispositivo serial USB e abra o console a **115200 baud**:

```bash
sudo dmesg | tail -n 30
ls /dev/ttyUSB*
sudo apt install minicom
sudo minicom -D /dev/ttyUSB0 -b 115200
```

Substitua `/dev/ttyUSB0` pelo dispositivo enumerado no host. Entre com o nome de usuário e a senha do sistema. Para instalar o driver no Windows e configurar o terminal, consulte as [instruções do console de depuração do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#porta-de-depuração-usb-20-tipo-c).

## Ethernet

O J6015 / T5000 oferece **quatro conexões RJ45 10GbE**; o J6014 / T4000 oferece **três**. Conecte a porta em teste a um sistema compatível e identifique sua interface Linux:

```bash
ip -br link
ip -br address
```

Instale `iperf3` nos dois sistemas. No outro sistema, inicie um servidor:

```bash
sudo apt install iperf3
iperf3 -s
```

No J601, instale `iperf3` e teste as duas direções, substituindo os endereços pelos do outro sistema e da porta do J601 em teste:

```bash
sudo apt install iperf3
iperf3 -c <server_ip> -B <bind_ip>
iperf3 -c <server_ip> -B <bind_ip> -R
```

A taxa de transferência depende da velocidade negociada da conexão, do cabo, do outro sistema e da carga de trabalho do teste. Consulte o [guia de Ethernet da placa de suporte](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#ethernet) para obter resultados de referência.

## Câmeras GMSL

A plataforma J601 oferece suporte a até **oito câmeras GMSL2** por meio de duas placas de expansão GMSL e conexões Mini-Fakra. Use câmeras, cabos de derivação e drivers compatíveis com o hardware de expansão instalado e o BSP.

Com a alimentação desconectada, conecte as câmeras aos conectores de expansão GMSL. Após a inicialização, verifique os dispositivos de vídeo:

```bash
ls /dev/video*
```

A inicialização da câmera e as configurações de transmissão dependem do modelo do sensor. Consulte o [guia GMSL do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gmsl) para obter informações sobre câmeras compatíveis, configuração de drivers e comandos de captura, incluindo o exemplo da Orbbec Gemini 335Lg.

## CAN

O J6015 / T5000 oferece suporte a **quatro interfaces CAN FD isoladas**. O J6014 / T4000 oferece suporte a **duas**. Identifique as interfaces fornecidas pelo BSP antes de selecionar um par:

```bash
ip -details link show type can
```

### Referência dos conectores

| Interface | Conector da placa de suporte | Pino 1 | Pino 2 | Pino 3 | Pino 4 |
| --- | --- | --- | --- | --- | --- |
| CAN0 | J31 | GND | CAN_L | CAN_H | 5V |
| CAN1 | J30 | GND | CAN_L | CAN_H | 5V |
| CAN2 | J28 | GND | CAN_L | CAN_H | 5V |
| CAN3 | J25 | GND | CAN_L | CAN_H | 5V |

Conecte CAN_H, CAN_L e terra aos respectivos sinais ao ligar um par para teste e instale resistores de terminação de 120 Ω nas duas extremidades do barramento. O pino 4 de cada conector é uma **saída de alimentação de 5 V**. Consulte o [guia CAN do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#can) para obter informações sobre GPIOs de controle de terminação, configuração de CAN FD e o script de teste completo.

### Teste de CAN clássico

Conecte CAN0 e CAN1 conforme descrito acima, instale os utilitários e configure ambas as interfaces a 500 kbit/s:

```bash
sudo apt update
sudo apt install can-utils
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can1 type can bitrate 500000
sudo ip link set can0 up
sudo ip link set can1 up
```

Monitore CAN1 em um terminal:

```bash
candump can1
```

Envie um quadro de CAN0 em outro terminal:

```bash
cansend can0 123#DEADBEEF
```

O terminal receptor deve exibir o ID de quadro `123` com a carga útil `DE AD BE EF`.

## Interfaces seriais

| Interface | Referência da placa de suporte | Dispositivo Linux / configuração |
| --- | --- | --- |
| DB9 RS-232/422/485 | J2 | `/dev/ttyAMA9`; selecione o modo de hardware correspondente antes da comunicação |
| RS-485 isolada dedicada | J24 | Siga as instruções de configuração e teste da porta no guia dedicado de RS-485 |
| UART | Conector de pinos JST | `/dev/ttyTHS1`, 115200 baud no exemplo de referência |

### DB9 RS-232 / RS-422 / RS-485

As atribuições dos pinos DB9 mudam conforme o modo de comunicação selecionado. Com a alimentação desconectada, ajuste a chave de modo da placa de suporte e conecte o dispositivo externo de acordo com as [instruções de pinagem e modo do DB9](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#db9). Esse guia também fornece o comando de habilitação do transceptor e testes de terminal para cada modo.

### RS-485 dedicada

A conexão RS-485 dedicada é separada da porta DB9. Consulte o [guia de conexão e configuração RS-485 do J24](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rs485) para obter a pinagem, a configuração do transceptor e o teste de envio e recebimento.

### UART

Para um adaptador USB para TTL compatível, cruze **TX com RX**, **RX com TX** e conecte **GND a GND**. Verifique a tensão do sinal e a pinagem antes de fazer as conexões. O [guia UART do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#uart) inclui um teste serial em Python usando `/dev/ttyTHS1`.

## E/S de sensores e áudio

| Interface | Conector da placa de suporte | Uso e instruções detalhadas |
| --- | --- | --- |
| I2C | J12 | Conexão de sensor de 3,3 V; [pinagem e verificações do barramento I2C](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#i2c) |
| I2S | J14 | Sinais de áudio de 3,3 V; [pinagem e configuração de áudio](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#i2s) |
| 4× GPI | J20 | Entradas digitais de 3,3 V; [conexões e comandos GPIO](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gpio-gpigpo) |
| 4× GPO | J17 | Saídas digitais de 3,3 V; [conexões e comandos GPIO](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gpio-gpigpo) |
| Áudio analógico | Entrada / saída de áudio | Entrada de microfone e saída de áudio no gabinete |

O esquema do J601 V1.0 identifica **GPO como J17** e **I2S como J14**. Confirme as identificações dos conectores de acordo com a revisão da sua placa antes de fazer as conexões.

Para enumerar os barramentos I2C e verificar os mapeamentos GPIO no dispositivo de destino:

```bash
sudo apt install i2c-tools gpiod
i2cdetect -l
gpioinfo
```

Use as pinagens indicadas nos links para identificar o barramento, o chip GPIO e a linha corretos antes de acessar um dispositivo conectado.

## Armazenamento e expansão

### SSD NVMe

O slot interno **M.2 Key M** oferece suporte a um **SSD NVMe 2280**. Verifique o armazenamento e o sistema de arquivos raiz com o sistema em execução:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt /
```

Para instalar o sistema operacional, siga as instruções em [Gravar o JetPack](/pt-br/jetson/recomputer_j601/getting_started/#gravar-jetpack).

### Wi-Fi e Bluetooth

O slot interno **M.2 Key E** oferece suporte a um **módulo Wi-Fi/Bluetooth M.2 2230** compatível. Instale o módulo e conecte suas antenas com a alimentação desconectada. Os drivers e o firmware dependem do módulo.

O [guia de Wi-Fi/Bluetooth do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#m2-key-e) inclui um exemplo com o RTL8822CE. Execute esses comandos de firmware somente quando esse módulo estiver instalado.

### Conectividade celular

O slot interno **M.2 Key B** é compatível com **módulos 4G/5G**. A operação celular também exige antenas adequadas, um SIM/plano de serviço, quando aplicável, e drivers e configurações específicos do módulo. Consulte o [guia do módulo celular J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#módulo-5g-m2-key-b) para obter a referência de instalação e o fluxo de comandos AT.

## Indicadores e recuperação

| Indicador | Função |
| --- | --- |
| PWR | Status da alimentação |
| ACT / SSD | Atividade de armazenamento |
| USR | Indicador de status RGB controlável pelo usuário |

Para ver o exemplo de controle do LED RGB, consulte [LED RGB do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rgb).

Use um pino fino para manter pressionado o botão embutido **RECOVERY** pelo orifício identificado como **REC**, junto com a conexão USB Type-C **Device**, para entrar no modo de recuperação forçada. Siga o [fluxo ilustrado de recuperação e gravação](/pt-br/jetson/recomputer_j601/getting_started/#gravar-jetpack) para conhecer a sequência de inicialização e os IDs USB específicos do módulo.

## Recursos

Use a [coleção de recursos de início rápido](/pt-br/jetson/recomputer_j601/getting_started/#recursos) para acessar a folha de dados da placa portadora, o esquema, o modelo mecânico e o código-fonte do BSP.

## Suporte técnico e discussão sobre o produto

Para obter ajuda, visite o [fórum da comunidade Seeed](https://forum.seeedstudio.com/) ou [entre em contato com o suporte da Seeed](https://www.seeedstudio.com/contacts).

</div>
