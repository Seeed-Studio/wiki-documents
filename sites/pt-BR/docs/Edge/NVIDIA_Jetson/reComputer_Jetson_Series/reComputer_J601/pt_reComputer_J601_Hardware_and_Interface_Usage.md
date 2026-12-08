---
description: Conecte e verifique câmeras USB, Ethernet e GMSL, dispositivos CAN e seriais e módulos de expansão no sistema completo reComputer J601.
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

O sistema completo reComputer J601 usa a placa de suporte J601. Esta página aborda a conexão de periféricos e a verificação de interfaces no computador montado. Para opções de configuração, especificações, requisitos de alimentação e o fluxo completo de gravação, consulte o [Guia de início rápido](/pt-br/jetson/recomputer_j601/getting_started/).

O módulo instalado determina as conexões disponíveis: **J6015 / T5000 oferece suporte a quatro portas 10GbE e quatro interfaces CAN isoladas; J6014 / T4000 oferece suporte a três portas 10GbE e duas interfaces CAN isoladas**.

## Visão geral do hardware

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista frontal</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista traseira</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista lateral</figcaption>
  </figure>
</div>

### Guia de interfaces

| Tarefa | Seção |
| --- | --- |
| Conectar a alimentação e um monitor | [Alimentação e monitor](#alimentação-e-monitor) |
| Conectar periféricos USB ou um console de depuração | [USB](#USB) |
| Conectar uma rede cabeada | [Ethernet](#Ethernet) |
| Conectar câmeras GMSL | [Câmeras GMSL](#GMSL-câmeras) |
| Conectar controladores de robôs | [CAN](#CAN) e [Interfaces seriais](#interfaces-seriais) |
| Conectar sensores e áudio | [E/S de sensores e áudio](#sensor-E/S-e-áudio) |
| Verificar o armazenamento ou adicionar conectividade sem fio | [Armazenamento e expansão](#armazenamento-e-expansão) |
| Verificar indicadores de status ou gravar novamente | [Indicadores e recuperação](#indicadores-e-recuperação) |

Desligue o sistema e desconecte a fonte de alimentação antes de conectar fios aos conectores ou instalar módulos de expansão. Nomes de conectores como **J4** e **J31** abaixo identificam os conectores internos da placa de suporte. Use as etiquetas do gabinete para conexões externas e as pinagens da placa de suporte indicadas nos links para a fiação interna.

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

O comando `lsblk -f` ajuda a identificar dispositivos de armazenamento USB. Para um teste de taxa de transferência com arquivo temporário, siga o [teste de velocidade USB do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#teste-de-velocidade-USB-32).

### Console de depuração

Conecte o PC host à porta USB Tipo C **Debug**. Em um host Linux, identifique o dispositivo serial USB e abra o console a **115200 baud**:

```bash
sudo dmesg | tail -n 30
ls /dev/ttyUSB*
sudo apt install minicom
sudo minicom -D /dev/ttyUSB0 -b 115200
```

Substitua `/dev/ttyUSB0` pelo dispositivo enumerado no seu host. Entre com o nome de usuário e a senha do sistema. Para instalar o driver e configurar o terminal no Windows, consulte as [instruções do console de depuração do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#porta-de-depuração-USB-20-tipo-C).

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

A taxa de transferência depende da velocidade negociada da conexão, do cabo, do outro sistema e da carga de trabalho do teste. Consulte o [guia de Ethernet da placa de suporte](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#Ethernet) para obter resultados de referência.

## Câmeras GMSL

A plataforma J601 oferece suporte a até **oito câmeras GMSL2** por meio de duas placas de expansão GMSL e conexões Mini-Fakra. Use câmeras, cabos de derivação e drivers compatíveis com o hardware de expansão e o BSP instalados.

Com a alimentação desconectada, conecte as câmeras aos conectores de expansão GMSL. Após a inicialização, verifique os dispositivos de vídeo:

```bash
ls /dev/video*
```

A inicialização da câmera e as configurações de transmissão dependem do modelo do sensor. Consulte o [guia GMSL do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GMSL) para conhecer as câmeras compatíveis, a configuração dos drivers e os comandos de captura, incluindo o exemplo da Orbbec Gemini 335Lg.

## CAN

O J6015 / T5000 oferece suporte a **quatro interfaces CAN FD isoladas**. O J6014 / T4000 oferece suporte a **duas**. Identifique as interfaces fornecidas pelo seu BSP antes de selecionar um par:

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

Conecte CAN_H, CAN_L e terra aos respectivos sinais ao ligar um par de teste e termine ambas as extremidades do barramento com 120Ω. O pino 4 de cada conector é uma **saída de alimentação de 5V**. Consulte o [guia CAN do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#CAN) para obter informações sobre os GPIOs de controle de terminação, a configuração CAN FD e o script de teste completo.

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
| RS-485 isolada dedicada | J24 | Siga a configuração e o teste da porta no guia dedicado de RS-485 |
| UART | Conector JST | `/dev/ttyTHS1`, 115200 baud no exemplo de referência |

### DB9 RS-232 / RS-422 / RS-485

As atribuições dos pinos DB9 mudam conforme o modo de comunicação selecionado. Com a alimentação desconectada, ajuste a chave de modo da placa de suporte e conecte o dispositivo externo de acordo com as [instruções de pinagem e modo do DB9](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#DB9). Esse guia também fornece o comando de habilitação do transceptor e testes de terminal para cada modo.

### RS-485 dedicada

A conexão RS-485 dedicada é separada da porta DB9. Consulte o [guia de fiação e configuração RS-485 do J24](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#RS485) para obter a pinagem, a configuração do transceptor e o teste de envio/recebimento.

### UART

Para um adaptador USB para TTL compatível, cruze **TX com RX**, **RX com TX** e conecte **GND a GND**. Verifique a tensão do sinal e a pinagem antes de conectar os fios. O [guia UART do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#UART) inclui um teste serial em Python usando `/dev/ttyTHS1`.

## E/S de sensores e áudio

| Interface | Conector da placa de suporte | Uso e instruções detalhadas |
| --- | --- | --- |
| I2C | J12 | Conexão de sensor de 3,3V; [pinagem e verificações do barramento I2C](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2C) |
| I2S | J14 | Sinais de áudio de 3,3V; [pinagem e configuração de áudio](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2S) |
| 4× GPI | J20 | Entradas digitais de 3,3V; [fiação e comandos GPIO](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPI/GPO) |
| 4× GPO | J17 | Saídas digitais de 3,3V; [fiação e comandos GPIO](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPI/GPO) |
| Áudio analógico | Entrada / saída de áudio | Entrada de microfone e saída de áudio no gabinete |

O esquema do J601 V1.0 identifica **GPO como J17** e **I2S como J14**. Confirme as etiquetas dos conectores de acordo com a revisão da sua placa antes de conectar os fios.

Para enumerar os barramentos I2C e verificar os mapeamentos GPIO no dispositivo de destino:

```bash
sudo apt install i2c-tools gpiod
i2cdetect -l
gpioinfo
```

Use as pinagens indicadas nos links para identificar o barramento, o chip GPIO e a linha corretos antes de acessar um dispositivo conectado.

## Armazenamento e expansão

### SSD NVMe

O slot interno **M.2 Key M** oferece suporte a um **SSD NVMe 2280**. Verifique o armazenamento e o sistema de arquivos raiz no sistema em execução:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt /
```

Para instalar o sistema operacional, siga as instruções em [Gravar o JetPack](/pt-br/jetson/recomputer_j601/getting_started/#gravar-JetPack).

### Wi-Fi e Bluetooth

O slot interno **M.2 Key E** oferece suporte a um **módulo Wi-Fi/Bluetooth M.2 2230** compatível. Instale o módulo e conecte suas antenas com a alimentação desconectada. Os drivers e o firmware dependem do módulo.

O [guia de Wi-Fi/Bluetooth do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#m2-chave-e) inclui um exemplo com o RTL8822CE. Aplique esses comandos de firmware somente quando esse módulo estiver instalado.

### Conectividade celular

O slot interno **M.2 Key B** é compatível com **módulos 4G/5G**. A operação celular também requer antenas adequadas, um SIM/plano de serviço, quando aplicável, e drivers e configurações específicos do módulo. Consulte o [guia de módulos celulares do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#5g-módulo-m2-chave-b) para obter a instalação de referência e o fluxo de trabalho com comandos AT.

## Indicadores e recuperação

| Indicador | Função |
| --- | --- |
| PWR | Status da alimentação |
| ACT / SSD | Atividade de armazenamento |
| USR | Indicador de status RGB controlável pelo usuário |

Para ver o exemplo de controle do LED RGB, consulte [LED RGB do J601](/pt-br/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rgb).

Use um pino fino para pressionar e manter pressionado o botão embutido **RECOVERY** pelo orifício identificado como **REC**, junto com a conexão USB Type-C **Device**, para entrar no modo de recuperação forçada. Siga o [fluxo de trabalho ilustrado de recuperação e gravação](/pt-br/jetson/recomputer_j601/getting_started/#gravar-jetpack) para conhecer a sequência de inicialização e os IDs USB específicos do módulo.

## Recursos

Use a [coleção de recursos de início rápido](/pt-br/jetson/recomputer_j601/getting_started/#recursos) para acessar a folha de dados, o esquema, o modelo mecânico e o código-fonte do BSP da placa de suporte.

## Suporte técnico e discussão sobre produtos

Para obter ajuda, visite o [fórum da comunidade Seeed](https://forum.seeedstudio.com/) ou [entre em contato com o suporte da Seeed](https://www.seeedstudio.com/contacts).

</div>
