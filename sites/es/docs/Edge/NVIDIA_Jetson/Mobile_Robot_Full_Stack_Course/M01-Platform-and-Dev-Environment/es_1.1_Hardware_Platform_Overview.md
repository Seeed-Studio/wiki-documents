---
description: "Curso integral de robótica móvil: 1.1 Plataforma de hardware e interfaces de reComputer"
title: 1.1 Plataforma de hardware e interfaces de reComputer
keywords:
  - reComputer
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_hardware_platform_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Código y configuraciones del experimento: [repositorio de GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# 1.1 Descripción general de la plataforma de hardware J501 y sus interfaces

**Objetivos de aprendizaje**: Comprender la arquitectura de hardware del J501 como controlador principal de un robot y dominar la selección y el cableado de las interfaces principales.

**Lista de hardware**: reComputer Robotics J501 (AGX Orin 32GB/64GB), cable de alimentación XT30, kit de ventilador de refrigeración, cable serie de depuración, cable Ethernet.

## 1.1.1 Descripción general del producto

La reComputer Robotics J501X es una placa portadora de IA de alto rendimiento para el procesamiento en el borde, diseñada para aplicaciones avanzadas de robótica e industriales. Es compatible con los módulos NVIDIA Jetson AGX Orin (32GB/64GB), que corresponden respectivamente a los productos [reComputer Robotics J5011](https://www.seeedstudio.com/reComputer-Robotics-J5011-with-GMSL-extension-board-p-6681.html) y [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html), y ofrece hasta **275 TOPS** de rendimiento de IA en modo MAXN.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.1_product_overview.png" alt="J501 product overview" /></div>

La placa portadora ofrece amplia conectividad: un puerto Ethernet de 10GbE y cuatro de 1GbE, dos ranuras M.2 Key M para SSD NVMe, ranuras M.2 para módulos 5G y Wi-Fi/BT, varios puertos USB 3.0, cuatro interfaces CAN (2 nativas + 2 SPI a CAN), expansión para cámaras GMSL2 y un conjunto completo de E/S que incluye DI/DO, I2S, UART y RS485. Todo ello la convierte en un potente «cerebro» para robots, capaz de realizar fusión compleja de múltiples sensores y procesamiento de IA en tiempo real.

Con **JetPack 6.2.1** y un BSP de Linux preinstalados, permite una implementación sencilla. Es compatible con entornos como NVIDIA Isaac ROS, Hugging Face, PyTorch y ROS 2/1. Al combinar la toma de decisiones basada en modelos de lenguaje de gran tamaño con el control físico de robots, el J501 acelera el desarrollo de robótica autónoma mediante interfaces listas para usar y entornos de IA optimizados.

## 1.1.2 Características principales

| Característica | Descripción |
| ------- | ----------- |
| **IA de alto rendimiento** | Equipado con un módulo Jetson AGX Orin de 32/64GB, GPU Ampere y motores DLA, hasta 275 TOPS |
| **Amplia conectividad** | Dos M.2 Key M (NVMe); Key E (WiFi/BT) + Key B (5G); 1× 10GbE + 4× 1GbE; 3× USB 3.0; 2× USB-C |
| **Cuatro CAN-FD** | 2 interfaces nativas + 2 SPI a CAN con aislamiento eléctrico |
| **Visión GMSL2** | Una interfaz GMSL2 (1 puerto) para conexiones de cámaras de alta velocidad |
| **Diseño de grado industrial** | Entrada de 19–48V CC; temperatura de funcionamiento de -10\~60°C; interfaces aisladas; JetPack 6.2.1 preinstalado |
| **Orientado a la robótica** | Compatible con ROS 2/1 e Isaac ROS; DI/DO, I2S, UART, RS485; optimizado para escenarios de AMR y automatización |


## 1.1.3 Especificaciones

### (1) Módulo de sistema Jetson AGX Orin

| Especificación | J5011 (32GB) | J5012 (64GB) |
| ------------- | ------------ | ------------ |
| Módulo | NVIDIA Jetson AGX Orin 32GB | NVIDIA Jetson AGX Orin 64GB |
| Rendimiento de IA | 200 TOPS | 275 TOPS |
| GPU | Ampere de 1792 núcleos a 930 MHz | Ampere de 2048 núcleos a 1.3 GHz |
| CPU | Cortex-A78AE de 8 núcleos a 2.0 GHz | Cortex-A78AE de 12 núcleos a 2.2 GHz |
| Memoria | 32GB LPDDR5 de 256 bits a 204.8 GB/s | 64GB LPDDR5 de 256 bits a 204.8 GB/s |
| Codificación de vídeo | 1× 4K60 / 3× 4K30 / 6× 1080p60 / 12× 1080p30 (H.265) | 2× 4K60 / 6× 4K30 / 8× 1080p60 / 16× 1080p30 (H.265) |
| Decodificación de vídeo | 1× 8K30 / 2× 4K60 / 4× 4K30 / 9× 1080p60 / 18× 1080p30 (H.265) | 1× 8K30 / 3× 4K60 / 7× 4K30 / 11× 1080p60 / 22× 1080p30 (H.265) |
| Cámara CSI | Hasta 6 cámaras (16 canales virtuales), 16 carriles MIPI CSI-2, D-PHY 2.1 (40Gbps) / C-PHY 2.0 (164Gbps) (nota: capacidad del módulo; la placa portadora Robotics J501 no expone un conector CSI, las cámaras se conectan mediante GMSL2, véase M2.1) | Igual que a la izquierda |
| Dimensiones | 100mm × 87mm, Molex Mirror Mezz de 699 pines, placa térmica integrada | Igual que a la izquierda |

### (2) Interfaces de la placa portadora J501

| Tipo de interfaz | Especificación |
| -------------- | ------------- |
| Almacenamiento | 2× M.2 Key-M (NVMe 2280) + 1× M.2 Key-B (4G/5G) |
| Conectividad de red | 1× M.2 Key-E (WiFi/BT) + 1× RJ45 10GbE + 4× RJ45 1GbE |
| USB | 3× USB 3.0 tipo A + 1× USB-C 3.0 (recuperación) + 1× USB-C 2.0 (depuración) |
| DI/DO/CAN | 4× DI a 12V + 4× DO a 40V + 4× CAN-FD (con aislamiento eléctrico) |
| GMSL | 2× Mini-Fakra (hasta 8 canales GMSL2, opcional) |
| Puerto serie | 2× DB9 (RS232/422/485) |
| Pantalla | 1× HDMI 2.1 |
| Ventilador | 1× 12V (2.54mm) + 1× 5V (1.25mm JST) |
| Botones | 1× recuperación + 1× reinicio |
| LED | 3× LED (PWR, SSD, LED de usuario) |
| RTC | 1× portapilas CR1220 + 1× conector RTC de 2 pines |
| Alimentación | 19–48V CC (bornera de 5.08mm, adaptador de corriente no incluido) |
| Consumo de energía | Hasta 60W para el módulo (MAXN); hasta 75W de pico para todo el sistema (incluidos los periféricos) |
| Características mecánicas | Dimensiones de 210×180×87mm (incluido el soporte); peso de 200g; montaje en escritorio, pared o carril (soporte para carril incluido entre los accesorios) |
| Temperatura de funcionamiento | -10\~60°C (25W) / -10\~55°C (MAXN) |
| Software | JetPack 6.2.1 |
| Garantía / Certificaciones | 2 años / RoHS, REACH, CE, FCC, UKCA, KC |

### (3) Especificaciones de la placa de expansión GMSL (opcional)

| Elemento | Especificación |
| ---- | ------------- |
| Deserializador | MAX96712 |
| Interfaz GMSL | 2× conectores macho Robotics-Fakra |
| Entrada GMSL | Hasta 8× cámaras GMSL2 |
| POC | Admite la transmisión simultánea de alimentación y datos |

## 1.1.4 Descripción general del hardware

Las siguientes imágenes muestran una vista general del J501 físico (esta sección utiliza el reComputer Robotics J5011 como ejemplo; el J5012 es similar). Compáralas con el dispositivo real e identifica cada componente.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_top.png" alt="J501 hardware front" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_front.png" alt="J501 hardware back" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_side.png" alt="J501 hardware side" /></div>

> **Consejo de aprendizaje**: Compara las imágenes anteriores con el dispositivo real y localiza las siguientes interfaces principales: terminal de alimentación, puerto USB-C de depuración, puerto USB-C de recuperación, HDMI, puertos Ethernet (10G + 4×1G), bornera CAN, puertos serie DB9 y ranuras M.2.

## 1.1.5 Verificación práctica de las interfaces

Esta sección verifica cada tipo de interfaz del J501 mediante comandos reales. La **salida real** de cada comando procede de un dispositivo J501 real y puede utilizarse como referencia.

### (1) Métodos de conexión

Antes de comenzar la verificación, debes establecer una conexión de comunicación con el J501. La mayoría de los comandos funcionan de la misma manera con distintos métodos de conexión. Este capítulo indica en qué equipo se ejecuta cada ejemplo, para que puedas seguirlo según tu propia configuración. A continuación se presentan tres métodos habituales.

**Método 1: HDMI + teclado/ratón USB (el más directo)**

Conecta un monitor al puerto HDMI del J501 mediante un cable HDMI y conecta un teclado/ratón USB a los puertos USB. Después de encenderlo, simplemente abre una terminal en el entorno de escritorio del J501 y trabaja directamente. Este método es adecuado para la configuración del primer arranque o para situaciones que requieren una interfaz gráfica.

**Método 2: Conexión remota SSH (utilizada habitualmente en este capítulo)**

Conecta el J501 al PC anfitrión mediante un cable Ethernet (también puedes utilizar un adaptador de red para conectarte a una LAN, etc.). Configura la conexión compartida en el PC anfitrión para que el J501 obtenga una dirección IP (según la configuración de subred de tus dispositivos) y, a continuación, inicia sesión de forma remota mediante SSH. Los pasos de cableado y configuración son los siguientes, a modo de referencia:

1. **Conexión compartida**: En el PC anfitrión, utiliza NetworkManager para establecer el puerto Ethernet conectado al J501 en modo "shared". El J501 obtiene la IP `192.168.55.25` mediante DHCP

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

1. **Generar el par de claves**: Ejecuta `ssh-keygen -t ed25519` en el PC anfitrión para generar un par de claves ED25519

```bash
# [Host PC terminal] Generate a key pair (just press Enter through the prompts)
ssh-keygen -t ed25519 -C "seeed@hostpc"
```

1. **Copiar la clave pública**: Ejecuta `ssh-copy-id seeed@192.168.55.25` para enviar la clave pública al J501

```bash
# [Host PC terminal] The first time, you need to enter the password of the seeed user on the J501 (default: seeed)
ssh-copy-id seeed@192.168.55.25
```

1. **Configurar SSH**: Edita `~/.ssh/config` y añade el siguiente contenido:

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

1. **Verificar el inicio de sesión sin contraseña**:

```bash
# [Host PC terminal] Simply run ssh J501 for passwordless login
ssh J501
# After success, the terminal prompt changes to seeed@seeed-desktop:~$
```

> **Consejo**: Si acabas de flashear tu J501 (consulta la sección 1.2), puedes conectarte primero mediante HDMI o el puerto serie de depuración y cambiar a SSH después de completar la configuración de red.

**Método 3: Puerto serie de depuración**

Conecta el puerto de depuración USB-C 2.0 del J501 con un cable de depuración USB-C y utiliza una herramienta de puerto serie en el PC anfitrión para conectarte:

```bash
# [Host PC terminal] Connect to the debug serial port with picocom
picocom -b 115200 /dev/ttyUSB0
```

> Todos los comandos posteriores de este curso indican dónde deben ejecutarse: `[Host PC → J501 SSH]` significa que se ejecutan de forma remota desde el PC anfitrión mediante SSH, y `[J501 local terminal]` significa que se ejecutan directamente en la pantalla o el terminal serie del J501.

### (2) Comprobación de dispositivos USB

```bash
# [Host PC → J501 SSH]
ssh J501 'lsusb'
```

**Salida real:**

```
Bus 002 Device 002: ID 0424:5744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
Bus 001 Device 004: ID 0424:2740 Microchip Technology, Inc. (formerly SMSC) Hub Controller
Bus 001 Device 014: ID 320f:5088 VXE VXE V87 2.4G Dongle
Bus 001 Device 013: ID 093a:2510 Pixart Imaging, Inc. Optical Mouse
Bus 001 Device 002: ID 0424:2744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
```

**Interpretación:**

- **Bus 001/002**: Los dos buses para USB 2.0 (480Mbps) y USB 3.0 (5Gbps)
- **0424:5744/2744**: Controladores de concentrador USB Microchip/SMSC (integrados en la placa portadora)
- **320f:5088**: Adaptador de 2,4 GHz del teclado VXE V87
- **093a:2510**: Ratón óptico Pixart

### (3) Comprobación de interfaces de red

```bash
# [Host PC → J501 SSH]
ssh J501 'ip link show'
```

**Salida real:**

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

**Direcciones IP:**

```bash
# [Host PC → J501 SSH]
ssh J501 'ip addr show | grep -E "^[0-9]|inet "'
```

**Salida real:**

```
1: lo: <LOOPBACK,UP,LOWER_UP> ...    inet 127.0.0.1/8 scope host lo
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> ...    inet 192.168.55.25/24 brd 192.168.55.255 scope global dynamic noprefixroute eth1
```

**Tabla de correspondencia de interfaces:**

| Interfaz | Tipo | Estado | IP | Descripción |
| --------- | ---- | ----- | -- | ----------- |
| enp3s0 | Gigabit Ethernet | INACTIVA | - | SMSC 7430, sin cable |
| enp4s0 | Gigabit Ethernet | INACTIVA | - | SMSC 7430, sin cable |
| enp5s0 | Gigabit Ethernet | INACTIVA | - | SMSC 7430, sin cable |
| eno1 | Gigabit Ethernet | INACTIVA | - | Puerto Ethernet integrado |
| eth1 | Ethernet | **ACTIVA** | 192.168.55.25 | Conexión de red compartida del PC anfitrión |
| can0\~can3 | CAN-FD | INACTIVA | - | 4 canales CAN (consulta los detalles a continuación) |
| l4tbr0 | Puente | INACTIVA | - | Puente USB (deshabilitado) |

### (4) Comprobación de dispositivos PCI

```bash
# [Host PC → J501 SSH]
ssh J501 'lspci'
```

**Salida real:**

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

**Interpretación:**

- **NVIDIA 229c**: Controlador PCIe del SoC Tegra234
- **Pericom PI7C9X2G404**: Chip conmutador PCIe que amplía el número de puertos Ethernet
- **SMSC 7430**: Tres controladores Gigabit Ethernet
- **Phison PS5013 E13**: Controlador de SSD NVMe

### (5) Comprobación del bus CAN

```bash
# [Host PC → J501 SSH]
ssh J501 'ip -details link show can0; ip -details link show can2'
```

**Salida real (can0 — CAN nativo):**

```
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mttcan: tseg1 2..255 tseg2 0..127 sjw 1..127 brp 1..511 brp-inc 1
          mttcan: dtseg1 1..31 dtseg2 0..15 dsjw 1..15 dbrp 1..15 dbrp-inc 1
          clock 50000000 numtxqueues 1 numrxqueues 1 ... parentbus platform parentdev c310000.mttcan
```

**Salida real (can2 — CAN ampliado mediante SPI):**

```
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mcp251xfd: tseg1 2..256 tseg2 1..128 sjw 1..128 brp 1..256 brp-inc 1
          mcp251xfd: dtseg1 1..32 dtseg2 1..16 dsjw 1..16 dbrp 1..256 dbrp-inc 1
          clock 40000000 numtxqueues 1 numrxqueues 1 ... parentbus spi parentdev spi0.0
```

| Interfaz | Controlador | Bus | Reloj | Características |
| --------- | ---------- | --- | ----- | --------------- |
| can0 | mttcan | plataforma | 50MHz | Integrado en el SoC, CAN-FD nativo |
| can1 | mttcan | plataforma | 50MHz | Integrado en el SoC, CAN-FD nativo |
| can2 | mcp251xfd | SPI (spi0.0) | 40MHz | Chip externo, aislado eléctricamente |
| can3 | mcp251xfd | SPI (spi0.1) | 40MHz | Chip externo, aislado eléctricamente |

> **Concepto clave**: `mttcan` es el controlador CAN integrado del SoC Tegra y ofrece el mejor rendimiento; `mcp251xfd` es un controlador CAN-FD independiente de Microchip, conectado mediante SPI, adecuado para situaciones que requieren más canales o aislamiento eléctrico. La lección M3.2 explica en detalle la configuración de CAN-FD.

### (6) Comprobación de I2C / SPI / UART

```bash
# [Host PC → J501 SSH]
ssh J501 'echo "I2C:"; ls /dev/i2c-*; echo "SPI:"; ls /dev/spidev*; echo "UART:"; ls /dev/ttyTHS*'
```

**Salida real:**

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

| Bus | Cantidad | Rutas de dispositivos | Usos habituales |
| --- | ----- | ------------ | ------------ |
| I2C | 9 | /dev/i2c-0 \~ /dev/i2c-8 | Sensores, IMU, controladores |
| SPI | 4 | /dev/spidev1.0\~1.1, 2.0\~2.1 | Ampliación CAN, pantallas |
| UART | 3 | /dev/ttyTHS1, 2, 4 | Puerto serie de depuración, IMU, GPS |

### (7) Comprobación del almacenamiento NVMe

```bash
# [Host PC → J501 SSH]
ssh J501 'lsblk'
```

**Salida real:**

```
NAME         MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
nvme0n1      259:0    0 119.2G  0 disk
|-nvme0n1p1  259:1    0 117.8G  0 part /
|-nvme0n1p10 259:10   0    64M  0 part /boot/efi
...
mmcblk0      179:0    0  59.2G  0 disk
zram0-7      252:0-7  0   1.9G  0 disk [SWAP]
```

**Interpretación:** SSD NVMe de 119,2 GB (Phison PS5013 E13); la partición del sistema de 117,8 GB está montada en `/`. También hay 59,2 GB de eMMC (mmcblk0) y 8×1,9 GB de intercambio zram.

### (8) Prueba de velocidad de lectura y escritura del SSD

```bash
# [Host PC → J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**Salida real:**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**Resultado: velocidad de escritura del SSD NVMe de 335 MB/s**, suficiente para la adquisición de datos en tiempo real y la carga de modelos de IA.

### (9) Temperatura y refrigeración

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /sys/class/thermal/thermal_zone*/temp; echo "---"; cat /sys/class/thermal/cooling_device*/cur_state'
```

**Salida real:**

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

**Interpretación:** Los seis sensores de temperatura registran entre 35,8 °C y 39,4 °C (en reposo en modo de 40 W), y los 13 dispositivos de refrigeración están en 0 (los ventiladores no funcionan a máxima velocidad).

### (10) Modelo y número de serie del dispositivo

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /proc/device-tree/model; echo; cat /proc/device-tree/compatible; echo; cat /proc/device-tree/serial-number; echo'
```

**Salida real:**

```
NVIDIA Jetson AGX Orin Developer Kit
nvidia,p3737-0000+p3701-0004nvidia,p3701-0004nvidia,tegra234
1424225004690
```

## 1.1.6 Expansión de interfaces M.2

### (1) M.2 Key M (SSD NVMe)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_m2_key_m.png" alt="M.2 Key M installation" /></div>

Dos ranuras M.2 Key M compatibles con SSD NVMe PCIe Gen4x4. Capacidades compatibles: 128 GB / 256 GB / 512 GB / 1 TB / 2 TB.

**Prueba de escritura del SSD:**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_ssd_write_test.png" alt="SSD write test" /></div>

**Consultar información del SSD (requiere sudo):**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_nvme_list.png" alt="NVMe device list" /></div>

### (2) M.2 Key E (WiFi/BT)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_m2_key_e.png" alt="M.2 Key E installation" /></div>

Compatible con módulos Wi-Fi 6 y Bluetooth 5.x. Para consultar los módulos y antenas compatibles, consulta la [lista de módulos inalámbricos](https://wiki.seeedstudio.com/es/Wireless_Module_List). Antes de la instalación, retira los tornillos de la carcasa:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_module_install.png" alt="Module installation illustration" /></div>

**Prueba de rendimiento de WiFi:**

```bash
# [J501 local terminal] iperf3 must be installed first
# Server side (Host PC) runs: iperf3 -s
# On the J501 run:
iperf3 -c <服务器IP>
```

### (3) M.2 Key B (módulo 4G/5G)

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.3_m2_key_b.png" alt="M.2 Key B installation" /></div>

Compatible con módulos de telefonía móvil 4G/5G y dispone de una ranura para tarjetas Nano SIM. Para consultar los módulos 4G compatibles, consulta la [lista de módulos 4G](https://wiki.seeedstudio.com/es/4G_Module_List). Pasos de verificación (solo como referencia):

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

## 1.1.7 Tabla de correspondencia de funciones de las interfaces

| Interfaz | Nombre del dispositivo | Tipo | Uso | Estado | Lección posterior |
| --------- | ----------- | ---- | ------- | ----- | ---------------- |
| Ethernet Gigabit 1 | enp3s0 | RJ45 | Conexión LiDAR | INACTIVO | M3.1 |
| Ethernet Gigabit 2 | enp4s0 | RJ45 | Reserva | INACTIVO | - |
| Ethernet Gigabit 3 | enp5s0 | RJ45 | Reserva | INACTIVO | - |
| Ethernet integrado | eno1 | RJ45 | Reserva | INACTIVO | - |
| Ethernet compartido | eth1 | - | Conexión al PC anfitrión | ACTIVO (192.168.55.25) | 1.3 |
| CAN-FD 1 | can0 | Bloque de terminales | Comunicación con el chasis | DETENIDO | M3.2 |
| CAN-FD 2 | can1 | Bloque de terminales | Estabilizador/expansión | DETENIDO | M3.2 |
| CAN-FD 3 | can2 | Bloque de terminales (SPI) | Bus de expansión | DETENIDO | M3.2 |
| CAN-FD 4 | can3 | Bloque de terminales (SPI) | Bus de expansión | DETENIDO | M3.2 |
| I2C 0-8 | /dev/i2c-\[0-8] | 4 pines | Sensores/controladores | Disponible | M3.2 |
| SPI 1-2 | /dev/spidev\[1-2].\[0-1] | 6 pines | Expansión CAN/sensores | Disponible | M3.2 |
| UART 1 | /dev/ttyTHS1 | 4 pines | Puerto serie de depuración | Disponible | 1.2 |
| UART 2 | /dev/ttyTHS2 | 4 pines | IMU/GPS | Disponible | M3.2 |
| UART 3 | /dev/ttyTHS4 | 4 pines | Puerto serie de expansión | Disponible | M3.2 |
| USB 3.0 | Bus 001/002 | Tipo A | Cámaras/periféricos | Disponible | M2.2 |
| Depuración USB-C | - | Tipo C | UART de depuración | Disponible | 1.2 |
| Recuperación USB-C | - | Tipo C | Flasheo | Disponible | 1.2 |
| SSD NVMe | /dev/nvme0n1 | M.2 M | Almacenamiento del sistema (119 GB) | 39 % utilizado | - |
| HDMI | - | HDMI 2.1 | Salida de pantalla | Disponible | - |
| M.2 Key E | - | M.2 | WiFi/BT | No instalado | - |
| M.2 Key B | - | M.2 | 4G/5G | No instalado | - |
| GMSL2 | - | Mini-Fakra | Expansión de cámaras | No instalado | M2.1 |


## 1.1.8 Topología de cableado

Tanto el PC anfitrión como el J501 pueden conectarse a Internet a través del mismo router (por comodidad, este curso utiliza una conexión directa al PC anfitrión; consulta la sección 1.3.2 para obtener más información). El siguiente diagrama de topología muestra un esquema de cableado típico para el J501 en un sistema robótico, que abarca tres aspectos principales: percepción, comunicación y actuación:

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.8_wiring_topology.png" alt="J501 wiring topology" /></div>

> Para consultar los nombres de los dispositivos correspondientes a cada interfaz y las lecciones posteriores, consulta la tabla de correspondencia de funciones de las interfaces en la sección 1.1.7.


## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
