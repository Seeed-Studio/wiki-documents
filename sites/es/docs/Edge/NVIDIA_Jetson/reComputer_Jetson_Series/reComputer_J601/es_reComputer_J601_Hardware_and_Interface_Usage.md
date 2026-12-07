---
description: Conecta y comprueba cámaras USB, Ethernet y GMSL, dispositivos CAN y serie, y módulos de expansión en el sistema completo reComputer J601.
title: Hardware y E/S de reComputer J601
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
url: https://wiki.seeedstudio.com/es/jetson/recomputer_j601/hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# Hardware y E/S de reComputer J601

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

El sistema completo reComputer J601 utiliza la placa portadora J601. Esta página explica cómo conectar periféricos y comprobar las interfaces del equipo ensamblado. Para conocer las opciones de configuración, las especificaciones, los requisitos de alimentación y el proceso completo de flasheo, consulta [Inicio rápido](/es/jetson/recomputer_j601/getting_started/).

El módulo instalado determina las conexiones disponibles: **J6015 / T5000 admite cuatro puertos 10GbE y cuatro interfaces CAN aisladas; J6014 / T4000 admite tres puertos 10GbE y dos interfaces CAN aisladas**.

## Descripción general del hardware

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista frontal</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista posterior</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Vista lateral</figcaption>
  </figure>
</div>

### Guía de interfaces

| Tarea | Sección |
| --- | --- |
| Conectar la alimentación y una pantalla | [Alimentación y pantalla](#alimentación-y-pantalla) |
| Conectar periféricos USB o una consola de depuración | [USB](#USB) |
| Conectar una red cableada | [Ethernet](#Ethernet) |
| Conectar cámaras GMSL | [Cámaras GMSL](#GMSL-cámaras) |
| Conectar controladores de robots | [CAN](#CAN) e [Interfaces serie](#interfaces-serie) |
| Conectar sensores y audio | [E/S de sensores y audio](#sensor-E/S-y-audio) |
| Comprobar el almacenamiento o añadir conectividad inalámbrica | [Almacenamiento y expansión](#almacenamiento-y-expansión) |
| Comprobar los indicadores de estado o volver a flashear | [Indicadores y recuperación](#indicadores-y-recuperación) |

Apaga el sistema y desconecta la fuente de alimentación antes de cablear los conectores o instalar módulos de expansión. Los nombres de conectores como **J4** y **J31** que aparecen a continuación identifican los conectores internos de la placa portadora. Utiliza las etiquetas de la carcasa para las conexiones externas y los diagramas de pines de la placa portadora enlazados para el cableado interno.

## Alimentación y pantalla

Conecta una fuente de alimentación compatible de **19–48 V CC** a la entrada de alimentación **XT30**. Conecta una pantalla a la salida **HDMI 2.1** y un teclado y un ratón a los puertos USB tipo A para la configuración local.

Mantén despejadas la entrada de aire del ventilador y las aberturas de ventilación de la carcasa durante el funcionamiento.

## USB

| Puerto | Función |
| --- | --- |
| 4× USB 3.2 tipo A | Puertos de host para periféricos; hasta 10 Gbps |
| USB tipo C etiquetado **Debug** | Consola de depuración USB 2.0; conector J3 de la placa portadora |
| USB tipo C etiquetado **Device** | Conexión USB 3.0 para recuperación y flasheo; conector J4 de la placa portadora |

Utiliza un cable USB de **datos** para depurar o flashear. Los puertos Debug y Device tienen funciones diferentes.

### Comprobar periféricos USB

Conecta el periférico a un puerto tipo A y, a continuación, comprueba la enumeración y la velocidad negociada en el J601:

```bash
lsusb
lsusb -t
lsblk -f
```

`lsblk -f` ayuda a identificar los dispositivos de almacenamiento USB. Para realizar una prueba de rendimiento con un archivo temporal, sigue la [prueba de velocidad USB del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#USB-32-prueba-de-velocidad).

### Consola de depuración

Conecta el PC anfitrión al puerto USB tipo C **Debug**. En un equipo anfitrión Linux, identifica el dispositivo serie USB y abre la consola a **115200 baudios**:

```bash
sudo dmesg | tail -n 30
ls /dev/ttyUSB*
sudo apt install minicom
sudo minicom -D /dev/ttyUSB0 -b 115200
```

Sustituye `/dev/ttyUSB0` por el dispositivo enumerado en tu equipo anfitrión. Inicia sesión con el nombre de usuario y la contraseña del sistema. Para instalar los controladores y configurar el terminal en Windows, consulta las [instrucciones de la consola de depuración del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#USB-20-tipo-C-puerto-de-depuración).

## Ethernet

J6015 / T5000 ofrece **cuatro conexiones RJ45 10GbE**; J6014 / T4000 ofrece **tres**. Conecta el puerto que se va a probar a un sistema remoto adecuado e identifica su interfaz Linux:

```bash
ip -br link
ip -br address
```

Instala `iperf3` en ambos sistemas. En el sistema remoto, inicia un servidor:

```bash
sudo apt install iperf3
iperf3 -s
```

En el J601, instala `iperf3` y prueba ambas direcciones, sustituyendo las direcciones por las del sistema remoto y el puerto del J601 que se está probando:

```bash
sudo apt install iperf3
iperf3 -c <server_ip> -B <bind_ip>
iperf3 -c <server_ip> -B <bind_ip> -R
```

El rendimiento depende de la velocidad de enlace negociada, el cable, el sistema remoto y la carga de trabajo de la prueba. Consulta la [guía Ethernet de la placa portadora](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#Ethernet) para ver resultados de referencia.

## Cámaras GMSL

La plataforma J601 admite hasta **ocho cámaras GMSL2** mediante dos placas de expansión GMSL y conexiones Mini-Fakra. Utiliza cámaras, cables de derivación y controladores compatibles con el hardware de expansión y el BSP instalados.

Con la alimentación desconectada, conecta las cámaras a los conectores de expansión GMSL. Después de arrancar, comprueba los dispositivos de vídeo:

```bash
ls /dev/video*
```

La inicialización de la cámara y la configuración del flujo dependen del modelo del sensor. Consulta la [guía GMSL del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GMSL) para conocer las cámaras compatibles, la configuración de los controladores y los comandos de captura, incluido el ejemplo de Orbbec Gemini 335Lg.

## CAN

J6015 / T5000 admite **cuatro interfaces CAN FD aisladas**. J6014 / T4000 admite **dos**. Identifica las interfaces proporcionadas por tu BSP antes de seleccionar un par:

```bash
ip -details link show type can
```

### Referencia de conectores

| Interfaz | Conector de la placa portadora | Pin 1 | Pin 2 | Pin 3 | Pin 4 |
| --- | --- | --- | --- | --- | --- |
| CAN0 | J31 | GND | CAN_L | CAN_H | 5V |
| CAN1 | J30 | GND | CAN_L | CAN_H | 5V |
| CAN2 | J28 | GND | CAN_L | CAN_H | 5V |
| CAN3 | J25 | GND | CAN_L | CAN_H | 5V |

Conecta CAN_H, CAN_L y tierra con sus correspondientes señales al cablear un par de prueba, y coloca una resistencia de terminación de 120 Ω en ambos extremos del bus. El pin 4 de cada conector es una **salida de alimentación de 5 V**. Consulta la [guía CAN del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#CAN) para conocer los GPIO de control de terminación, la configuración de CAN FD y el script de prueba completo.

### Prueba de CAN clásico

Conecta CAN0 y CAN1 como se describe arriba; después, instala las utilidades y configura ambas interfaces a 500 kbit/s:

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

Escucha en CAN1 desde un terminal:

```bash
candump can1
```

Envía una trama desde CAN0 en otro terminal:

```bash
cansend can0 123#DEADBEEF
```

El terminal receptor debería mostrar el ID de trama `123` con la carga útil `DE AD BE EF`.

## Interfaces serie

| Interfaz | Referencia de la placa portadora | Dispositivo Linux / configuración |
| --- | --- | --- |
| DB9 RS-232/422/485 | J2 | `/dev/ttyAMA9`; selecciona el modo de hardware correspondiente antes de comunicarte |
| RS-485 aislado dedicado | J24 | Sigue la configuración y la prueba del puerto en la guía de RS-485 dedicado |
| UART | Conector JST | `/dev/ttyTHS1`, 115200 baudios en el ejemplo de referencia |

### DB9 RS-232 / RS-422 / RS-485

Las asignaciones de pines del DB9 cambian según el modo de comunicación seleccionado. Con la alimentación desconectada, ajusta el interruptor de modo de la placa portadora y cablea el dispositivo externo según las [instrucciones de pines y modos del DB9](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#DB9). Esa guía también proporciona el comando para habilitar el transceptor y las pruebas de terminal para cada modo.

### RS-485 dedicado

La conexión RS-485 dedicada es independiente del puerto DB9. Consulta la [guía de cableado y configuración de RS-485 J24](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#RS485) para conocer la asignación de pines, la configuración del transceptor y la prueba de envío y recepción.

### UART

Para un adaptador USB a TTL compatible, cruza **TX con RX**, **RX con TX** y conecta **GND con GND**. Comprueba la tensión de señal y la asignación de pines antes de realizar el cableado. La [guía UART del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#UART) incluye una prueba serie en Python que utiliza `/dev/ttyTHS1`.

## E/S de sensores y audio

| Interfaz | Conector de la placa portadora | Uso e instrucciones detalladas |
| --- | --- | --- |
| I2C | J12 | Conexión de sensores de 3,3 V; [asignación de pines y comprobaciones del bus I2C](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2C) |
| I2S | J14 | Señales de audio de 3,3 V; [asignación de pines y configuración de audio](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2S) |
| 4× GPI | J20 | Entradas digitales de 3,3 V; [cableado y comandos GPIO](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPIGPO) |
| 4× GPO | J17 | Salidas digitales de 3,3 V; [cableado y comandos GPIO](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPIGPO) |
| Audio analógico | Entrada / salida de audio | Entrada de micrófono y salida de audio en la carcasa |

El esquema del J601 V1.0 identifica **GPO como J17** e **I2S como J14**. Comprueba las etiquetas de los conectores según la revisión de tu placa antes de realizar el cableado.

Para enumerar los buses I2C y comprobar las asignaciones GPIO en el dispositivo de destino:

```bash
sudo apt install i2c-tools gpiod
i2cdetect -l
gpioinfo
```

Utiliza los diagramas de pines enlazados para identificar el bus, el chip GPIO y la línea correctos antes de acceder a un dispositivo conectado.

## Almacenamiento y expansión

### SSD NVMe

La ranura interna **M.2 Key M** admite un **SSD NVMe 2280**. Comprueba el almacenamiento y el sistema de archivos raíz en el sistema en funcionamiento:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt /
```

Para instalar el sistema operativo, sigue [Flashear JetPack](/es/jetson/recomputer_j601/getting_started/#flashear-JetPack).

### Wi-Fi y Bluetooth

La ranura interna **M.2 Key E** admite un **módulo M.2 2230 Wi-Fi/Bluetooth** compatible. Instala el módulo y conecta sus antenas con la alimentación desconectada. Los controladores y el firmware dependen del módulo.

La [guía de Wi-Fi/Bluetooth del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#m2-key-e) incluye un ejemplo con RTL8822CE. Aplica esos comandos de firmware solo cuando ese módulo esté instalado.

### Conectividad celular

La ranura interna **M.2 Key B** admite **módulos 4G/5G** compatibles. El funcionamiento celular también requiere antenas adecuadas, una SIM y un plan de servicio cuando corresponda, así como controladores y configuración específicos del módulo. Consulta la [guía de módulos celulares del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#módulo-5g-m2-key-b) para conocer la instalación de referencia y el procedimiento con comandos AT.

## Indicadores y recuperación

| Indicador | Función |
| --- | --- |
| PWR | Estado de alimentación |
| ACT / SSD | Actividad de almacenamiento |
| USR | Indicador de estado RGB controlable por el usuario |

Para ver el ejemplo de control del LED RGB, consulta [LED RGB del J601](/es/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rgb).

Usa una punta fina para mantener pulsado el botón empotrado **RECOVERY** a través del orificio marcado **REC**, junto con la conexión USB Type-C **Device**, para entrar en el modo de recuperación forzada. Sigue el [procedimiento ilustrado de recuperación y flasheo](/es/jetson/recomputer_j601/getting_started/#flashear-jetpack) para conocer la secuencia de encendido y los identificadores USB específicos del módulo.

## Recursos

Utiliza la [colección de recursos de inicio rápido](/es/jetson/recomputer_j601/getting_started/#recursos) para consultar la hoja de datos de la placa portadora, el esquema, el modelo mecánico y el código fuente del BSP.

## Soporte técnico y debate sobre productos

Para obtener ayuda, visita el [foro de la comunidad de Seeed](https://forum.seeedstudio.com/) o [contacta con el soporte de Seeed](https://www.seeedstudio.com/contacts).

</div>
