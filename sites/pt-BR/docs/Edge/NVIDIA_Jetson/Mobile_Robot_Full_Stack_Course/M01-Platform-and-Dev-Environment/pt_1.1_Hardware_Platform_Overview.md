---
description: "Curso completo de robótica móvel: 1.1 Plataforma de hardware e interfaces do reComputer"
title: 1.1 Plataforma de hardware e interfaces do reComputer
keywords:
  - reComputer
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_hardware_platform_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código e configurações dos experimentos: [repositório no GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 1.1 Visão geral da plataforma de hardware e interfaces do J501

**Objetivos de aprendizagem**: Entender a arquitetura de hardware do J501 como controlador principal de um robô e dominar a seleção e a conexão das principais interfaces.

**Lista de hardware**: reComputer Robotics J501 (AGX Orin 32GB/64GB), cabo de alimentação XT30, kit de ventilador de resfriamento, cabo serial de depuração, cabo Ethernet.

## 1.1.1 Visão geral do produto

O reComputer Robotics J501X é uma placa de suporte de IA de borda de alto desempenho projetada para aplicações avançadas de robótica e industriais. É compatível com os módulos NVIDIA Jetson AGX Orin (32GB/64GB), correspondentes aos produtos [reComputer Robotics J5011](https://www.seeedstudio.com/reComputer-Robotics-J5011-with-GMSL-extension-board-p-6681.html) e [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html), respectivamente, e oferece até **275 TOPS** de desempenho de IA no modo MAXN.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.1_product_overview.png" alt="J501 product overview" /></div>

A placa de suporte oferece ampla conectividade — incluindo uma porta Ethernet 10GbE e quatro portas Ethernet 1GbE, dois slots M.2 Key M para SSDs NVMe, slots M.2 para módulos 5G e Wi-Fi/BT, várias portas USB 3.0, quatro interfaces CAN (2 nativas + 2 SPI para CAN), expansão para câmeras GMSL2 e um conjunto completo de E/S, incluindo DI/DO, I2S, UART e RS485 — tornando-a um poderoso "cérebro" para robôs que realizam fusão complexa de dados de vários sensores e processamento de IA em tempo real.

Com o **JetPack 6.2.1** e um BSP Linux pré-instalados, ela permite uma implantação simplificada. Oferece suporte a frameworks como NVIDIA Isaac ROS, Hugging Face, PyTorch e ROS 2/1. Combinando a tomada de decisões orientada por modelos de linguagem de grande porte com o controle físico de robôs, o J501 acelera o desenvolvimento de robôs autônomos por meio de interfaces prontas para uso e frameworks de IA otimizados.

## 1.1.2 Principais recursos

| Recurso | Descrição |
| ------- | ----------- |
| **IA de alto desempenho** | Equipado com um módulo Jetson AGX Orin 32/64GB, GPU Ampere e mecanismos DLA, até 275 TOPS |
| **Ampla conectividade** | Dois M.2 Key M (NVMe); Key E (WiFi/BT) + Key B (5G); 1× 10GbE + 4× 1GbE; 3× USB 3.0; 2× USB-C |
| **Quatro interfaces CAN-FD** | 2 interfaces nativas + 2 interfaces SPI para CAN com isolamento elétrico |
| **Visão GMSL2** | Uma interface GMSL2 (1 porta) para conexões de câmeras de alta velocidade |
| **Projeto de nível industrial** | Entrada de 19–48V CC; temperatura de operação de -10\~60°C; interfaces isoladas; JetPack 6.2.1 pré-instalado |
| **Voltado para robótica** | Suporta ROS 2/1 e Isaac ROS; DI/DO, I2S, UART, RS485; otimizado para cenários de AMR e automação |


## 1.1.3 Especificações

### (1) Módulo de sistema Jetson AGX Orin

| Especificação | J5011 (32GB) | J5012 (64GB) |
| ------------- | ------------ | ------------ |
| Módulo | NVIDIA Jetson AGX Orin 32GB | NVIDIA Jetson AGX Orin 64GB |
| Desempenho de IA | 200 TOPS | 275 TOPS |
| GPU | Ampere de 1792 núcleos a 930 MHz | Ampere de 2048 núcleos a 1,3 GHz |
| CPU | Cortex-A78AE de 8 núcleos a 2,0 GHz | Cortex-A78AE de 12 núcleos a 2,2 GHz |
| Memória | 32GB LPDDR5 de 256 bits a 204,8 GB/s | 64GB LPDDR5 de 256 bits a 204,8 GB/s |
| Codificação de vídeo | 1× 4K60 / 3× 4K30 / 6× 1080p60 / 12× 1080p30 (H.265) | 2× 4K60 / 6× 4K30 / 8× 1080p60 / 16× 1080p30 (H.265) |
| Decodificação de vídeo | 1× 8K30 / 2× 4K60 / 4× 4K30 / 9× 1080p60 / 18× 1080p30 (H.265) | 1× 8K30 / 3× 4K60 / 7× 4K30 / 11× 1080p60 / 22× 1080p30 (H.265) |
| Câmera CSI | Até 6 câmeras (16 canais virtuais), 16 vias MIPI CSI-2, D-PHY 2.1 (40Gbps) / C-PHY 2.0 (164Gbps) (observação: capacidade do módulo; a placa de suporte Robotics J501 não disponibiliza um conector CSI, as câmeras são conectadas via GMSL2, consulte M2.1) | Igual à coluna anterior |
| Dimensões | 100mm × 87mm, Molex Mirror Mezz de 699 pinos, placa térmica integrada | Igual à coluna anterior |

### (2) Interfaces da placa de suporte J501

| Tipo de interface | Especificação |
| -------------- | ------------- |
| Armazenamento | 2× M.2 Key-M (NVMe 2280) + 1× M.2 Key-B (4G/5G) |
| Rede | 1× M.2 Key-E (WiFi/BT) + 1× RJ45 10GbE + 4× RJ45 1GbE |
| USB | 3× USB 3.0 Tipo A + 1× USB-C 3.0 (recuperação) + 1× USB-C 2.0 (depuração) |
| DI/DO/CAN | 4× DI a 12V + 4× DO a 40V + 4× CAN-FD (isolados eletricamente) |
| GMSL | 2× Mini-Fakra (até 8 canais GMSL2, opcional) |
| Porta serial | 2× DB9 (RS232/422/485) |
| Vídeo | 1× HDMI 2.1 |
| Ventilador | 1× 12V (2,54mm) + 1× 5V (JST de 1,25mm) |
| Botões | 1× recuperação + 1× reinicialização |
| LED | 3× LED (PWR, SSD, LED do usuário) |
| RTC | 1× suporte para bateria CR1220 + 1× conector RTC de 2 pinos |
| Alimentação | 19–48V CC (borne de 5,08mm, adaptador de alimentação não incluído) |
| Consumo de energia | Até 60W para o módulo (MAXN); pico de até 75W para todo o sistema (incluindo periféricos) |
| Características mecânicas | Dimensões de 210×180×87mm (incluindo suporte); peso de 200g; montagem em mesa, parede ou trilho (suporte para trilho incluído nos acessórios) |
| Temperatura de operação | -10\~60°C (25W) / -10\~55°C (MAXN) |
| Software | JetPack 6.2.1 |
| Garantia / Certificações | 2 anos / RoHS, REACH, CE, FCC, UKCA, KC |

### (3) Especificações da placa de expansão GMSL (opcional)

| Item | Especificação |
| ---- | ------------- |
| Desserializador | MAX96712 |
| Interface GMSL | 2× conectores machos Robotics-Fakra |
| Entrada GMSL | Até 8× câmeras GMSL2 |
| POC | Suporta transmissão simultânea de energia e dados |

## 1.1.4 Visão geral do hardware

As imagens abaixo mostram uma visão geral do J501 físico (esta seção usa o reComputer Robotics J5011 como exemplo; o J5012 é semelhante). Compare-as com o dispositivo real e identifique cada componente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_top.png" alt="J501 hardware front" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_front.png" alt="J501 hardware back" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_side.png" alt="J501 hardware side" /></div>

> **Dica de aprendizagem**: Compare as imagens acima com o dispositivo real e localize as seguintes interfaces principais: terminal de alimentação, porta USB-C de depuração, porta USB-C de recuperação, HDMI, portas Ethernet (10G + 4×1G), borne CAN, portas seriais DB9 e slots M.2.

## 1.1.5 Verificação das interfaces na prática

Esta seção verifica cada tipo de interface do J501 com comandos reais. A **saída real** de cada comando vem de um dispositivo J501 real e pode ser usada como referência.

### (1) Métodos de conexão

Antes de iniciar a verificação, é necessário estabelecer uma conexão de comunicação com o J501. A maioria dos comandos funciona da mesma maneira nos diferentes métodos de conexão. Este capítulo indica em qual computador cada exemplo é executado, para que você possa acompanhá-lo de acordo com sua configuração. Três métodos comuns são apresentados abaixo.

**Método 1: HDMI + teclado/mouse USB (mais direto)**

Conecte um monitor à porta HDMI do J501 com um cabo HDMI e conecte um teclado/mouse USB às portas USB. Após ligar o dispositivo, basta abrir um terminal no ambiente de área de trabalho do J501 e operá-lo diretamente. Esse método é adequado para a configuração da primeira inicialização ou para cenários que exigem uma interface gráfica.

**Método 2: conexão remota SSH (usada com frequência neste capítulo)**

Conecte o J501 ao computador host com um cabo Ethernet (como alternativa, você pode usar um adaptador de rede para conectar-se a uma LAN etc.). Configure o compartilhamento de rede no computador host para que o J501 obtenha um endereço IP (dependendo da configuração de sub-rede dos seus dispositivos) e, em seguida, acesse-o remotamente via SSH. As etapas de conexão e configuração são as seguintes, para referência:

1. **Compartilhamento de rede**: No computador host, use o NetworkManager para definir a porta Ethernet conectada ao J501 no modo "shared". O J501 obtém o IP `192.168.55.25` via DHCP

```bash
# [Host PC terminal] List network connection names
nmcli connection show
# Find the name of the wired connection to the J501, e.g. "有线连接 1"

# [Host PC terminal] Set to shared mode
nmcli connection modify "有线连接 1" connection.autoconnect yes ipv4.method shared
nmcli connection up "有线连接 1"

# Verify: the J501 should obtain an IP in the 192.168.x.x subnet
ping 192.168.55.25
```

1. **Gerar o par de chaves**: Execute `ssh-keygen -t ed25519` no computador host para gerar um par de chaves ED25519

```bash
# [Host PC terminal] Generate a key pair (just press Enter through the prompts)
ssh-keygen -t ed25519 -C "seeed@hostpc"
```

1. **Copiar a chave pública**: Execute `ssh-copy-id seeed@192.168.55.25` para enviar a chave pública ao J501

```bash
# [Host PC terminal] The first time, you need to enter the password of the seeed user on the J501 (default: seeed)
ssh-copy-id seeed@192.168.55.25
```

1. **Configurar o SSH**: Edite `~/.ssh/config` e adicione o seguinte conteúdo:

```bash
# [Host PC terminal] Write the SSH configuration
cat >> ~/.ssh/config << 'EOF'
Host J501
    HostName 192.168.55.25
    User seeed
    IdentityFile ~/.ssh/id_ed25519
    StrictHostKeyChecking no
EOF
```

1. **Verificar o acesso sem senha**:

```bash
# [Host PC terminal] Simply run ssh J501 for passwordless login
ssh J501
# After success, the terminal prompt changes to seeed@seeed-desktop:~$
```

> **Dica**: Se você acabou de gravar o sistema no J501 (consulte a Seção 1.2), pode primeiro se conectar via HDMI ou pela porta serial de depuração e mudar para SSH após concluir a configuração de rede.

**Método 3: Porta serial de depuração**

Conecte a porta de depuração USB-C 2.0 do J501 usando um cabo USB-C de depuração e utilize uma ferramenta de porta serial no PC host para estabelecer a conexão:

```bash
# [Host PC terminal] Connect to the debug serial port with picocom
picocom -b 115200 /dev/ttyUSB0
```

> Todos os comandos subsequentes deste curso são identificados pelo local de execução: `[Host PC → J501 SSH]` significa execução remota a partir do PC host via SSH, e `[J501 local terminal]` significa execução diretamente no monitor ou no terminal serial do J501.

### (2) Verificação de dispositivos USB

```bash
# [Host PC → J501 SSH]
ssh J501 'lsusb'
```

**Saída real:**

```
Bus 002 Device 002: ID 0424:5744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
Bus 001 Device 004: ID 0424:2740 Microchip Technology, Inc. (formerly SMSC) Hub Controller
Bus 001 Device 014: ID 320f:5088 VXE VXE V87 2.4G Dongle
Bus 001 Device 013: ID 093a:2510 Pixart Imaging, Inc. Optical Mouse
Bus 001 Device 002: ID 0424:2744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
```

**Interpretação:**

- **Barramento 001/002**: Os dois barramentos para USB 2.0 (480Mbps) e USB 3.0 (5Gbps)
- **0424:5744/2744**: Controladores de hub USB Microchip/SMSC (integrados à placa de expansão)
- **320f:5088**: Adaptador USB 2.4G do teclado VXE V87
- **093a:2510**: Mouse óptico Pixart

### (3) Verificação das interfaces de rede

```bash
# [Host PC → J501 SSH]
ssh J501 'ip link show'
```

**Saída real:**

```
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
2: enp3s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:93 brd ff:ff:ff:ff:ff:ff
3: enp4s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:92 brd ff:ff:ff:ff:ff:ff
4: enp5s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:91 brd ff:ff:ff:ff:ff:ff
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
6: can1: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
7: eno1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN mode DEFAULT group default qlen 1000
    link/ether 4c:bb:47:4b:72:7c brd ff:ff:ff:ff:ff:ff
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP mode DEFAULT group default qlen 1000
    link/ether 4c:bb:47:4b:72:7d brd ff:ff:ff:ff:ff:ff
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
10: can3: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
13: l4tbr0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc noqueue state DOWN mode DEFAULT group default qlen 1000
    link/ether 3e:c7:e7:79:f3:87 brd ff:ff:ff:ff:ff:ff
14: usb0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast master l4tbr0 state DOWN mode DEFAULT group default qlen 1000
15: usb1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast master l4tbr0 state DOWN mode DEFAULT group default qlen 1000
```

**Endereços IP:**

```bash
# [Host PC → J501 SSH]
ssh J501 'ip addr show | grep -E "^[0-9]|inet "'
```

**Saída real:**

```
1: lo: <LOOPBACK,UP,LOWER_UP> ...    inet 127.0.0.1/8 scope host lo
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> ...    inet 192.168.55.25/24 brd 192.168.55.255 scope global dynamic noprefixroute eth1
```

**Tabela de mapeamento de interfaces:**

| Interface | Tipo | Estado | IP | Descrição |
| --------- | ---- | ----- | -- | ----------- |
| enp3s0 | Gigabit Ethernet | INATIVA | - | SMSC 7430, sem cabo conectado |
| enp4s0 | Gigabit Ethernet | INATIVA | - | SMSC 7430, sem cabo conectado |
| enp5s0 | Gigabit Ethernet | INATIVA | - | SMSC 7430, sem cabo conectado |
| eno1 | Gigabit Ethernet | INATIVA | - | Porta Ethernet integrada |
| eth1 | Ethernet | **ATIVA** | 192.168.55.25 | Compartilhamento de rede do PC host |
| can0\~can3 | CAN-FD | INATIVA | - | 4 canais CAN (veja os detalhes abaixo) |
| l4tbr0 | Ponte | INATIVA | - | Ponte USB (desativada) |

### (4) Verificação de dispositivos PCI

```bash
# [Host PC → J501 SSH]
ssh J501 'lspci'
```

**Saída real:**

```
0000:00:00.0 PCI bridge: NVIDIA Corporation Device 229c (rev a1)
0000:01:00.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:01.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:02.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:03.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:03:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0000:04:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0000:05:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0004:00:00.0 PCI bridge: NVIDIA Corporation Device 229c (rev a1)
0004:01:00.0 Non-Volatile memory controller: Phison Electronics Corporation PS5013 E13 NVMe Controller (rev 01)
```

**Interpretação:**

- **NVIDIA 229c**: Controlador PCIe do SoC Tegra234
- **Pericom PI7C9X2G404**: Chip de comutação PCIe que expande várias portas Ethernet
- **SMSC 7430**: Três controladores Gigabit Ethernet
- **Phison PS5013 E13**: Controlador de SSD NVMe

### (5) Verificação do barramento CAN

```bash
# [Host PC → J501 SSH]
ssh J501 'ip -details link show can0; ip -details link show can2'
```

**Saída real (can0 — CAN nativo):**

```
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mttcan: tseg1 2..255 tseg2 0..127 sjw 1..127 brp 1..511 brp-inc 1
          mttcan: dtseg1 1..31 dtseg2 0..15 dsjw 1..15 dbrp 1..15 dbrp-inc 1
          clock 50000000 numtxqueues 1 numrxqueues 1 ... parentbus platform parentdev c310000.mttcan
```

**Saída real (can2 — CAN expandido via SPI):**

```
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mcp251xfd: tseg1 2..256 tseg2 1..128 sjw 1..128 brp 1..256 brp-inc 1
          mcp251xfd: dtseg1 1..32 dtseg2 1..16 dsjw 1..16 dbrp 1..256 dbrp-inc 1
          clock 40000000 numtxqueues 1 numrxqueues 1 ... parentbus spi parentdev spi0.0
```

| Interface | Controlador | Barramento | Clock | Características |
| --------- | ---------- | --- | ----- | --------------- |
| can0 | mttcan | plataforma | 50MHz | Integrado ao SoC, CAN-FD nativo |
| can1 | mttcan | plataforma | 50MHz | Integrado ao SoC, CAN-FD nativo |
| can2 | mcp251xfd | SPI (spi0.0) | 40MHz | Chip externo, eletricamente isolado |
| can3 | mcp251xfd | SPI (spi0.1) | 40MHz | Chip externo, eletricamente isolado |

> **Conceito importante**: `mttcan` é o controlador CAN integrado ao SoC Tegra e oferece o melhor desempenho; `mcp251xfd` é um controlador CAN-FD independente da Microchip, conectado via SPI, adequado para cenários que exigem mais canais ou isolamento elétrico. A lição M3.2 aborda detalhadamente a configuração do CAN-FD.

### (6) Verificação de I2C / SPI / UART

```bash
# [Host PC → J501 SSH]
ssh J501 'echo "I2C:"; ls /dev/i2c-*; echo "SPI:"; ls /dev/spidev*; echo "UART:"; ls /dev/ttyTHS*'
```

**Saída real:**

```
I2C:
/dev/i2c-0
/dev/i2c-1
/dev/i2c-2
/dev/i2c-3
/dev/i2c-4
/dev/i2c-5
/dev/i2c-6
/dev/i2c-7
/dev/i2c-8
SPI:
/dev/spidev1.0
/dev/spidev1.1
/dev/spidev2.0
/dev/spidev2.1
UART:
/dev/ttyTHS1
/dev/ttyTHS2
/dev/ttyTHS4
```

| Barramento | Quantidade | Caminhos dos dispositivos | Usos típicos |
| --- | ----- | ------------ | ------------ |
| I2C | 9 | /dev/i2c-0 \~ /dev/i2c-8 | Sensores, IMU, controladores |
| SPI | 4 | /dev/spidev1.0\~1.1, 2.0\~2.1 | Expansão CAN, telas |
| UART | 3 | /dev/ttyTHS1, 2, 4 | Porta serial de depuração, IMU, GPS |

### (7) Verificação do armazenamento NVMe

```bash
# [Host PC → J501 SSH]
ssh J501 'lsblk'
```

**Saída real:**

```
NAME         MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
nvme0n1      259:0    0 119.2G  0 disk
|-nvme0n1p1  259:1    0 117.8G  0 part /
|-nvme0n1p10 259:10   0    64M  0 part /boot/efi
...
mmcblk0      179:0    0  59.2G  0 disk
zram0-7      252:0-7  0   1.9G  0 disk [SWAP]
```

**Interpretação:** SSD NVMe de 119,2 GB (Phison PS5013 E13); a partição do sistema de 117,8 GB está montada em `/`. Há também 59,2 GB de eMMC (mmcblk0) e 8×1,9 GB de swap zram.

### (8) Teste de velocidade de leitura/gravação do SSD

```bash
# [Host PC → J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**Saída real:**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**Resultado: velocidade de gravação do SSD NVMe de 335 MB/s**, que atende às necessidades de aquisição de dados em tempo real e carregamento de modelos de IA.

### (9) Temperatura e resfriamento

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /sys/class/thermal/thermal_zone*/temp; echo "---"; cat /sys/class/thermal/cooling_device*/cur_state'
```

**Saída real:**

```
39375
35781
37062
38093
37000
39375
---
0
0
0
0
0
0
0
0
0
0
0
0
0
```

**Interpretação:** Os seis sensores de temperatura registram de 35,8°C \~ 39,4°C (em repouso no modo de 40 W), e todos os 13 dispositivos de resfriamento estão em 0 (as ventoinhas não estão funcionando em velocidade máxima).

### (10) Modelo e número de série do dispositivo

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /proc/device-tree/model; echo; cat /proc/device-tree/compatible; echo; cat /proc/device-tree/serial-number; echo'
```

**Saída real:**

```
NVIDIA Jetson AGX Orin Developer Kit
nvidia,p3737-0000+p3701-0004nvidia,p3701-0004nvidia,tegra234
1424225004690
```

## 1.1.6 Expansão da interface M.2

### (1) M.2 Key M (SSD NVMe)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_m2_key_m.png" alt="M.2 Key M installation" /></div>

Dois slots M.2 Key M, compatíveis com SSDs NVMe PCIe Gen4x4. Capacidades compatíveis: 128GB / 256GB / 512GB / 1TB / 2TB.

**Teste de gravação do SSD:**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_ssd_write_test.png" alt="SSD write test" /></div>

**Visualizar informações do SSD (sudo necessário):**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_nvme_list.png" alt="NVMe device list" /></div>

### (2) M.2 Key E (WiFi/BT)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_m2_key_e.png" alt="M.2 Key E installation" /></div>

Compatível com módulos Wi-Fi 6 e Bluetooth 5.x. Para módulos e antenas compatíveis, consulte a [lista de módulos sem fio](https://wiki.seeedstudio.com/pt-br/Wireless_Module_List). Antes da instalação, remova os parafusos do gabinete:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_module_install.png" alt="Module installation illustration" /></div>

**Teste de desempenho do WiFi:**

```bash
# [J501 local terminal] iperf3 must be installed first
# Server side (Host PC) runs: iperf3 -s
# On the J501 run:
iperf3 -c <服务器IP>
```

### (3) M.2 Key B (módulo 4G/5G)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.3_m2_key_b.png" alt="M.2 Key B installation" /></div>

Compatível com módulos de rede celular 4G/5G, com um slot para cartão Nano SIM. Para módulos 4G compatíveis, consulte a [lista de módulos 4G](https://wiki.seeedstudio.com/pt-br/4G_Module_List). Etapas de verificação (apenas para referência):

```bash
# [J501 local terminal] The following commands must be run directly on the J501 (some require sudo)
# 1. Check hardware detection
lsusb
# 2. Verify the driver
lsmod | grep option
# 3. Install ModemManager
sudo apt install modemmanager && sudo systemctl restart ModemManager
# 4. Verify detection
mmcli -L
# 5. Set the APN (China Mobile example)
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method auto
# 6. Activate the connection
sudo nmcli con up "gsm"
# 7. Check the status
mmcli -m 0
```

## 1.1.7 Tabela de mapeamento das funções das interfaces

| Interface | Nome do dispositivo | Tipo | Finalidade | Estado | Aula subsequente |
| --------- | ----------- | ---- | ------- | ----- | ---------------- |
| Ethernet Gigabit 1 | enp3s0 | RJ45 | Conexão do LiDAR | INATIVO | M3.1 |
| Ethernet Gigabit 2 | enp4s0 | RJ45 | Reserva | INATIVO | - |
| Ethernet Gigabit 3 | enp5s0 | RJ45 | Reserva | INATIVO | - |
| Ethernet integrada | eno1 | RJ45 | Reserva | INATIVO | - |
| Ethernet compartilhada | eth1 | - | Conexão ao computador host | ATIVO (192.168.55.25) | 1.3 |
| CAN-FD 1 | can0 | Bloco de terminais | Comunicação com o chassi | PARADO | M3.2 |
| CAN-FD 2 | can1 | Bloco de terminais | Gimbal/expansão | PARADO | M3.2 |
| CAN-FD 3 | can2 | Bloco de terminais (SPI) | Barramento de expansão | PARADO | M3.2 |
| CAN-FD 4 | can3 | Bloco de terminais (SPI) | Barramento de expansão | PARADO | M3.2 |
| I2C 0-8 | /dev/i2c-\[0-8] | 4 pinos | Sensores/drivers | Disponível | M3.2 |
| SPI 1-2 | /dev/spidev\[1-2].\[0-1] | 6 pinos | Expansão CAN/sensores | Disponível | M3.2 |
| UART 1 | /dev/ttyTHS1 | 4 pinos | Porta serial de depuração | Disponível | 1.2 |
| UART 2 | /dev/ttyTHS2 | 4 pinos | IMU/GPS | Disponível | M3.2 |
| UART 3 | /dev/ttyTHS4 | 4 pinos | Porta serial de expansão | Disponível | M3.2 |
| USB 3.0 | Barramento 001/002 | Tipo A | Câmeras/periféricos | Disponível | M2.2 |
| USB-C de depuração | - | Tipo C | UART de depuração | Disponível | 1.2 |
| USB-C de recuperação | - | Tipo C | Gravação de firmware | Disponível | 1.2 |
| SSD NVMe | /dev/nvme0n1 | M.2 M | Armazenamento do sistema (119GB) | 39% utilizado | - |
| HDMI | - | HDMI 2.1 | Saída de vídeo | Disponível | - |
| M.2 Key E | - | M.2 | WiFi/BT | Não instalado | - |
| M.2 Key B | - | M.2 | 4G/5G | Não instalado | - |
| GMSL2 | - | Mini-Fakra | Expansão de câmeras | Não instalado | M2.1 |


## 1.1.8 Topologia de conexões

Tanto o computador host quanto o J501 podem se conectar à Internet pelo mesmo roteador (por conveniência, este curso usa uma conexão direta ao computador host; consulte a seção 1.3.2 para obter detalhes). O diagrama de topologia a seguir mostra um esquema típico de conexões do J501 em um sistema robótico, abrangendo três aspectos principais: percepção, comunicação e atuação:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.8_wiring_topology.png" alt="J501 wiring topology" /></div>

> Para os nomes dos dispositivos correspondentes a cada interface e as aulas subsequentes, consulte a tabela de mapeamento das funções das interfaces na seção 1.1.7.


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
