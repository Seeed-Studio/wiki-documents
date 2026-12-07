---
description: 'Interfaces de reComputer Super: CSI, USB, M.2 Key M y E, Mini PCIe, RTC, Ethernet, LED, ventilador y CAN. Distribución de pines, cableado y comandos probados.'
title: Uso del hardware y las interfaces de reComputer Super
keywords:
  - reComputer Super
  - Uso de interfaces
  - Jetson
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_hardware_interfaces_usage
last_update:
  date: 11/06/2026
  author: Zibo
createdAt: '2025-05-29'
updatedAt: '2026-11-09'
url: https://wiki.seeedstudio.com/es/recomputer_jetson_super_hardware_interfaces_usage/
---

<div align="center">
  <img alt="reComputer Super, bare carrier board beside the assembled unit showing the front ports" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super.png"/>  
</div>

El reComputer Super ofrece cuatro puertos de cámara MIPI CSI, USB 3.2 y USB 2.0 Type-C, M.2 Key M y Key E, Mini PCIe, RTC, CAN, Ethernet y un conector de expansión de 40 pines. Cada sección siguiente explica cómo conectar una interfaz y proporciona el comando o la comprobación para confirmar que funciona.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
</a></div>

## Cámara CSI

El reComputer Super admite 4 cámaras MIPI CSI estándar para capturar imágenes y vídeo. Sigue los pasos a continuación para conectar y probar tu cámara.

### Conexión del hardware

<div align="center">
  <img alt="MIPI CSI camera ribbon connected to the CSI slot inside the reComputer Super enclosure" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/sci.jpg"/>  
</div>

**Paso 1.** Abre la cubierta posterior del reComputer Super.

**Paso 2.** Conecta la cámara MIPI CSI al puerto CSI correspondiente de la placa reComputer Super.

**Paso 3.** Fija la cámara y asegúrate de que la conexión sea firme.

### Instrucciones de uso

:::note
Antes de usar la cámara CSI, asegúrate de haber instalado una versión de JetPack con los controladores de cámara necesarios.
:::

:::info
**Alcance de la versión:** los comandos siguientes siguen la organización de las herramientas de cámara y GPIO de JetPack 6.x. NVIDIA modificó partes de la pila de cámara en versiones posteriores, por lo que en JetPack 7.2 debes confirmar que `nvgstcapture-1.0` esté instalado antes de ejecutarlo; si el binario no está disponible, utiliza `gst-launch-1.0` y `nvarguscamerasrc` para controlar el sensor.
:::

**Paso 1.** Comprueba si el sistema reconoce la cámara:

```bash
ls /dev/video*
```

**Paso 2.** (Opcional) Instala las utilidades de vídeo si aún no están instaladas:

```bash
sudo apt install v4l-utils
```

**Paso 3.** Inicia la cámara y muestra la transmisión de vídeo con el siguiente comando:

```bash
nvgstcapture-1.0 --sensor-id=0
```

:::info
Cambia `--sensor-id` al valor correspondiente si tienes varias cámaras.
:::

<div align="center">
  <img alt="CSI camera preview window on the reComputer Super desktop" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/csi.png"/>
</div>

---

## USB

El reComputer Super tiene un total de 4 puertos USB 3.2 y 1 puerto USB 2.0 Type-C para depuración.

### Puerto USB 3.2

Podemos introducir `watch -n 1 lsusb -tv` en la terminal de Jetson para examinar los puertos USB. Una vez conectado un dispositivo USB, aquí se mostrará la información detallada de ese puerto.

<div align="center">
  <img alt="watch lsusb output listing the USB devices attached to the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/usb_lsusb.png"/>
</div>

Además, puedes probar la velocidad de lectura y escritura de los dispositivos de almacenamiento USB con el comando `dd`:

- **Lectura:**

  ```bash
  sudo dd if=/dev/sda of=/dev/null bs=1024M count=5 iflag=direct
  ```

 <div align="center">
  <img alt="dd read test output measuring read speed from a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_read.png"/>
</div>

- **Escritura:**

  ```bash
  sudo dd if=/dev/zero of=/dev/sda bs=1024M count=5 conv=fdatasync
  ```

<div align="center">
  <img alt="dd write test output measuring write speed to a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_w.png"/>
</div>

### Puerto USB 2.0 Type-C

Mediante este puerto serie y un cable de datos USB C, puedes supervisar la información de depuración de entrada y salida desde el PC.

**Paso 1.** Coloca el interruptor en modo de depuración.

<div align="center">
  <img alt="Debug and flash mode switch on the reComputer Super set to debug mode" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug.jpg"/>
</div>

**Paso 2.** Conecta el PC mediante un cable de datos USB y descarga el [controlador CP210X](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers?tab=downloads) en tu PC.

<div align="center">
  <img alt="Silicon Labs CP210x VCP driver download page" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/download_driver.png"/>
</div>

**Paso 3.** Conecta el PC mediante un cable de datos USB, extrae el archivo descargado e instala el controlador en tu PC.

<div align="center">
  <img alt="CP210xVCPInstaller_x64.exe selected in the extracted driver folder" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/install_driver.png"/>
</div>

**Paso 4.** Abre el Administrador de dispositivos en tu PC con Windows y comprueba el número de puerto COM asignado al reComputer Super. Debería aparecer en "Ports (COM & LPT)" como "Silicon Labs CP210x USB to UART Bridge (COMX)", donde X es el número de puerto COM.

<div align="center">
  <img alt="Windows Device Manager showing the CP210x COM port under Ports" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug1.png"/>
</div>

**Paso 5.** Abre la herramienta de puerto serie (aquí usamos MobaXterm como ejemplo) y crea una nueva sesión.

<div align="center">
  <img alt="MobaXterm main window with the recent sessions list, including COM3" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png"/>
</div>

**Paso 6.** Selecciona la herramienta Serial.

<div align="center">
  <img alt="MobaXterm session type chooser with Serial highlighted" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png"/>
</div>

**Paso 7.** Selecciona el puerto serie correspondiente, establece la velocidad en baudios en 115200 y haz clic en "OK".

<div align="center">
  <img alt="MobaXterm serial settings with the COM port and 115200 baud rate chosen" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/3.png"/>
</div>

**Paso 8.** Inicia sesión en tu reComputer Super con el nombre de usuario y la contraseña.

<div align="center">
  <img alt="Serial console logged into the reComputer Super through the debug port" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4.png"/>
</div>

## M.2 Key M

M.2 Key M es una interfaz diseñada para unidades de estado sólido (SSD) de alta velocidad, que ofrece velocidades de transferencia de datos ultrarrápidas, ideales para aplicaciones de alto rendimiento.

### Los SSD compatibles son los siguientes

- [SSD interno de 128 GB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [SSD interno de 256 GB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [SSD interno de 512 GB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [SSD interno de 1 TB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [SSD interno de 2 TB NVMe M.2 PCle Gen3x4 2280](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### Conexión del hardware

<div align="center">
  <img alt="NVMe SSD seated in the M.2 Key M slot on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd.jpg"/>  
</div>

### Instrucciones de uso

Abre la terminal en el dispositivo Jetson e introduce el siguiente comando para probar la velocidad de lectura y escritura del SSD.

```bash
#create a blank test file first
sudo touch /ssd/test
dd if=/dev/zero of=/home/seeed/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img alt="Terminal output of the dd write test measuring NVMe SSD throughput" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd_w.png"/>
</div>

:::danger
Ejecuta el comando `sudo rm /home/seeed/ssd/test` para eliminar los archivos de caché una vez finalizada la prueba.
:::

## M.2 Key E

La interfaz M.2 Key E es una interfaz de datos compacta y de alta velocidad diseñada para módulos de comunicación inalámbrica como Wi-Fi y Bluetooth, que se utiliza para ampliar las capacidades inalámbricas.

### Conexión del hardware

<div align="center">
  <img alt="Wi-Fi module installed in the M.2 Key E slot with the antenna leads attached" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/wifi_c.png"/>
</div>

### Instrucciones de uso

Después de instalar el módulo Wi-Fi y encender el dispositivo, podemos configurar los ajustes de Wi-Fi y Bluetooth del dispositivo.

<div align="center">
  <img alt="Ubuntu desktop showing the Wi-Fi and Bluetooth indicators after installing the wireless module" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif"/>
</div>

También podemos comprobar el estado de funcionamiento del dispositivo mediante los siguientes comandos.

```bash
ifconfig
```

<div align="center">
  <img alt="ifconfig output listing the wireless interface on the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/wifi_ifconfig.png"/>
</div>

**Bluetooth:**

  ```bash
  bluetoothctl
  scan on
  ```

<div align="center">
  <img alt="bluetoothctl scan on starting discovery on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/bluetooth.png"/>
</div>

## Mini PCIe

El reComputer Super incluye una ranura Mini PCIe para un módulo LTE 4G.

### Conexión del hardware

<div align="center">
  <img alt="Quectel EC25 4G module in the Mini PCIe slot with three antenna leads connected" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/mini_p.png"/>
</div>

:::note
Si deseas extraer la tarjeta SIM, presiónala hacia dentro para activar el resorte interno y que salga de la ranura.
:::

### Instrucciones de uso

**Paso 1.** Instala minicom:

```bash
sudo apt update
sudo apt install minicom -y
```

**Paso 2.** Accede a la consola serie del módulo 4G conectado para poder introducir comandos AT e interactuar con el módulo 4G:

```bash
sudo minicom -D /dev/ttyUSB2 -b 115200
```

**Paso 3.** Pulsa Ctrl+A y luego E para activar el eco local.

**Paso 4.** Introduce el comando "AT" y pulsa Intro. Si recibes la respuesta "OK", el módulo 4G funciona correctamente.

<div align="center">
  <img alt="Serial terminal returning OK after the AT command is sent to the 4G module" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/22.jpg"/>
</div>

**Paso 5.** Introduce el comando "ATI" para consultar la información del módulo.

<div align="center">
  <img alt="Serial terminal returning the module information after the ATI command" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/23.png"/>
</div>

Uso de la red 4G para acceder a Internet

<div align="center">
  <img alt="Network settings showing the 4G connection carrying internet traffic" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4g2.png"/>
</div>

## RTC

El reComputer Super cuenta con interfaces RTC que mantienen la hora con precisión incluso cuando el sistema está apagado.

### Conexión del hardware

Conecta una pila de botón CR1225 de 3 V al zócalo RTC de la placa, como se muestra a continuación. Asegúrate de que el extremo **positivo (+)** de la pila esté orientado hacia arriba.

<div align="center">
  <img alt="CR1225 coin cell installed in the RTC socket on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc.jpg"/>
</div>

### Instrucciones de uso

**Paso 1.** Conecta una pila RTC como se indicó anteriormente.

**Paso 2.** Enciende el reComputer Super.

**Paso 3.** En el escritorio de Ubuntu, haz clic en el menú desplegable de la esquina superior derecha, accede a `Settings > Date & Time`, conéctate a una red mediante un cable Ethernet y selecciona **Automatic Date & Time** para obtener la fecha y la hora automáticamente.

<div align="center">
  <img alt="Ubuntu Date and Time settings page used to enable automatic time setting" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png"/>
</div>

:::note
Si no te has conectado a Internet mediante Ethernet, puedes ajustar la fecha y la hora manualmente aquí.
:::

**Paso 4.** Abre una ventana de terminal y ejecuta el siguiente comando para comprobar la hora del reloj de hardware:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

<div align="center">
  <img alt="Terminal reading the RTC time from the nvvrs-pseq-rtc device" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time1(1).png"/>
</div>

**Paso 5.** Desconecta la conexión de red y reinicia el dispositivo. Verás que la hora del sistema se mantiene correctamente incluso después de perder la alimentación.
<div align="center">
  <img alt="Terminal showing the system time kept by the RTC after the network is disconnected" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time2.png"/>
</div>

## Ethernet

El reComputer Super dispone de 2 puertos RJ45 Gigabit Ethernet compatibles con 10/100/1000M. ETH0 es el puerto Ethernet nativo y el otro, ETH1, se convierte desde PCIe.

<div align="center">
  <img alt="Two RJ45 Gigabit Ethernet ports labelled ETH0 and ETH1 on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth.jpg"/>
</div>

Cada puerto Ethernet tiene 2 LED (verde y amarillo):

- LED verde: encendido solo cuando está conectado a una red de 1000M/10G.
- LED amarillo: muestra el estado de actividad de la red.

Comprueba la velocidad de Ethernet:

```bash
iperf3 -c 192.168.254.100 -R
```

:::info
-c `<ip address>` es la dirección IP del servidor y -R indica el modo inverso.
:::

<div align="center">
  <img alt="iperf3 reverse-mode client on the reComputer Super, receiving 942 Mbits/sec" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_a.png"/>
</div>

```bash
iperf3 -c 192.168.254.100
```

<div align="center">
  <img alt="iperf3 client output measuring Gigabit Ethernet throughput on the reComputer Super" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_p.png"/>
</div>

## Indicadores LED

El reComputer Super está equipado con 2 indicadores LED (PWR y ACT) que muestran el estado de alimentación y la actividad del sistema, lo que permite supervisar el funcionamiento del dispositivo en tiempo real.

<div align="center">
  <img alt="PWR and ACT LED indicators on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/led.jpg"/>
</div>

## Ventilador

El reComputer Super está equipado con dos tipos de conectores para ventiladores que satisfacen distintas necesidades de tensión y refrigeración:

- 1 conector de ventilador de 4 pines (PWM de 5 V): diseñado para ventiladores silenciosos de baja tensión y bajo consumo, este conector admite el control de velocidad mediante PWM, lo que permite ajustar la velocidad del ventilador de forma inteligente según la temperatura del sistema para mejorar la eficiencia energética y reducir el ruido.

- 1 conector de ventilador de 4 pines (PWM de 12 V): compatible con ventiladores PWM estándar de 12 V, también admite un control preciso de la velocidad, lo que lo hace ideal para necesidades de refrigeración de alto rendimiento.

### Conexión del hardware

<div align="center">
  <img alt="12V and 5V PWM fan connectors on the reComputer Super board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/fan.jpg"/>
</div>

:::note
Para obtener más información, consulta [aquí](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

**Ajustar la velocidad del ventilador:**

  ```bash
  sudo -i
  echo 100 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
  ```

Además, podemos ajustar manualmente la velocidad del ventilador mediante la herramienta jtop.

## CAN

La Serie reComputer Super proporciona una interfaz CAN cuya señal sale directamente del SOM a niveles TTL/CMOS; se trata de una señal diferencial no estándar que requiere un transceptor CAN externo para conectarse a un bus CAN estándar. Admite formatos de trama CAN FD, lo que permite una mayor longitud de datos y velocidades de transmisión más altas, por lo que resulta adecuada para la automatización industrial, la robótica, la creación de prototipos de automoción y otras aplicaciones que requieren una comunicación fiable en tiempo real.

### Conexión del hardware

Ten en cuenta el orden de las líneas conectadas (R OUT ↔ RX, D IN ↔ TX) y, a continuación, conviértelas a CAN_L y CAN_H mediante el transceptor del bus CAN.

<div align="center">
  <img alt="CAN TX and RX pins wired to the CAN bus transceiver on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can1.png"/>
</div>

Según la [hoja de datos del reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf), conecta la cabecera CAN al transceptor del bus CAN de la manera correspondiente; después, conecta el transceptor del bus CAN al [adaptador analizador USB a CAN](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html) y, por último, conéctalo al Jetson para realizar pruebas de comunicación en bucle.

<div align="center">
  <img alt="Datasheet table for the CAN Bus Header listing the TX, RX, GND and 3V3 pins" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_port.png"/>
</div>


<div align="center">
  <img alt="USB-to-CAN analyzer wired to the CAN header on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_connect.png"/>
</div>

### Instrucciones de uso

**Paso 1.** Configura y activa can0:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```
**Paso 2.** Prueba de comunicación.
Abre una terminal para recibir señales.
```bash
candump can0
```

**Paso 3.** Abre otra terminal para enviar la señal.
```bash
cansend can0 123#abcdabcd
```
<div align="center">
  <img alt="cansend and candump output showing a CAN frame looped back on can0" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_loop.png"/>
</div>

## Puerto de expansión

El puerto de expansión incluye una cabecera de expansión de 40 pines y una cabecera de control y UART de 12 pines, que ofrecen diversas opciones de conexión para periféricos e interfaces de comunicación.

### Cabecera de expansión de 40 pines

<div align="center">
  <img alt="40-pin extension header on the reComputer Super carrier board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40pin3.jpg"/>
</div>

La cabecera de expansión de 40 pines es una interfaz de expansión versátil que proporciona diversas funciones, como GPIO, I2C, SPI y UART, lo que facilita la conexión de sensores, periféricos u otros módulos.

A continuación se muestran los detalles de la cabecera de 40 pines:

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>Pin de la cabecera</th>
  <th>Señal</th>
  <th>Pin BGA</th>
  <th>Función predeterminada</th>
</tr>
</thead>
<tbody>
<tr><td>1</td><td>3.3V</td><td>-</td><td>Alimentación principal de 3,3 V</td></tr>
<tr><td>2</td><td>5V</td><td>-</td><td>Alimentación principal de 5 V</td></tr>
<tr><td>3</td><td>I2C1_SDA</td><td>PDD.02</td><td>Datos I2C n.º 1</td></tr>
<tr><td>4</td><td>5V</td><td>-</td><td>Alimentación principal de 5 V</td></tr>
<tr><td>5</td><td>I2C1_SCL</td><td>PDD.01</td><td>Reloj I2C n.º 1</td></tr>
<tr><td>6</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>7</td><td>GPIO09</td><td>PAC.06</td><td>Entrada/salida de propósito general</td></tr>
<tr><td>8</td><td>UART1_TXD</td><td>PR.02</td><td>Transmisión UART n.º 1</td></tr>
<tr><td>9</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>10</td><td>UART1_RXD</td><td>PR.03</td><td>Recepción UART n.º 1</td></tr>
<tr><td>11</td><td>UART1_RTS</td><td>PR.04</td><td>Solicitud de envío UART n.º 1</td></tr>
<tr><td>12</td><td>I2S0_SCLK</td><td>PH.07</td><td>Reloj de audio I2S n.º 0</td></tr>
<tr><td>13</td><td>SPI1_SCK</td><td>PY.00</td><td>Reloj SPI n.º 1</td></tr>
<tr><td>14</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>15</td><td>GPIO12</td><td>PN.01</td><td>E/S de propósito general</td></tr>
<tr><td>16</td><td>SPI1_CS1</td><td>PY.04</td><td>Selección de chip #1 de SPI #1</td></tr>
<tr><td>17</td><td>3.3V</td><td>-</td><td>Alimentación principal de 3,3 V</td></tr>
<tr><td>18</td><td>SPI1_CS0</td><td>PY.03</td><td>Selección de chip #0 de SPI #1</td></tr>
<tr><td>19</td><td>SPI0_MOSI</td><td>PZ.05</td><td>SPI #0 salida del maestro / entrada del esclavo</td></tr>
<tr><td>20</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>21</td><td>SPI0_MISO</td><td>PZ.04</td><td>SPI #0 entrada del maestro / salida del esclavo</td></tr>
<tr><td>22</td><td>SPI1_MISO</td><td>PY.01</td><td>SPI #1 entrada del maestro / salida del esclavo</td></tr>
<tr><td>23</td><td>SPI0_SCK</td><td>PZ.03</td><td>Reloj de SPI #0</td></tr>
<tr><td>24</td><td>SPI0_CS0</td><td>PZ.06</td><td>Selección de chip #0 de SPI #0</td></tr>
<tr><td>25</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>26</td><td>SPI0_CS1</td><td>PZ.07</td><td>Selección de chip #1 de SPI #0</td></tr>
<tr><td>27</td><td>ID_I2C_SDA (I2C0_SDA)</td><td>PDD.00</td><td>Datos de I2C #0</td></tr>
<tr><td>28</td><td>ID_I2C_SCL (I2C0_SCL)</td><td>PCC.07</td><td>Reloj de I2C #0</td></tr>
<tr><td>29</td><td>GPIO01</td><td>PQ.05</td><td>E/S de propósito general</td></tr>
<tr><td>30</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>31</td><td>GPIO11</td><td>PQ.06</td><td>E/S de propósito general</td></tr>
<tr><td>32</td><td>GPIO07</td><td>PG.06</td><td>E/S de propósito general</td></tr>
<tr><td>33</td><td>GPIO13</td><td>PG.00</td><td>Reservado para el sistema</td></tr>
<tr><td>34</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>35</td><td>I2S0_LRCK (I2S0_FS)</td><td>PI.02</td><td>Sincronización de trama de audio I2S #0</td></tr>
<tr><td>36</td><td>UART1_CTS</td><td>PR.05</td><td>UART #1 listo para enviar</td></tr>
<tr><td>37</td><td>SPI1_MOSI</td><td>PY.02</td><td>SPI #1 salida del maestro / entrada del esclavo</td></tr>
<tr><td>38</td><td>I2S0_SDIN (I2S0_DIN)</td><td>PI.01</td><td>Entrada de datos de audio I2S #0</td></tr>
<tr><td>39</td><td>GND</td><td>-</td><td>Tierra</td></tr>
<tr><td>40</td><td>I2S0_SDOUT (I2S0_DOUT)</td><td>PI.00</td><td>Salida de datos de audio I2S #0</td></tr>
</tbody>
</table>
</div>


### Instrucciones de uso

Ejemplo sencillo de control de GPIO
```bash
#install
sudo apt-get install gpiod

# Search for the corresponding number for the pin
sudo gpiofind PH.00
gpiochip0 43

#Set the pin to H, then press Enter to release.
sudo gpioset --mode=wait 0 43=1

#Set the Pin to L, then press Enter to release.
sudo gpioset --mode=wait 0 43=0

#gpio 0_119 Low level maintained for 2 seconds
sudo gpioset --mode=time -s 2 0 119=0

#input
sudo gpioget 0 43
```
**Si deseas configurar un GPIO que no está habilitado de forma predeterminada, sigue estos pasos:**

Habilita el conector de 40 pines:
```bash
  sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img alt="jetson-io.py main menu listing the 40-pin header configuration options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_1.png"/>
</div>

<div align="center">
  <img alt="Jetson Expansion Header Tool showing the 40-pin header pin map with the configurable options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_2.png"/>

</div>

<div align="center">
  <img alt="function selection list for the 40-pin header with uarta.cts and uarta.rts toggled" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_3.png"/>
</div>

Guarda y reinicia.

**Configura el GPIO no controlado mediante la configuración de superposición:**

**Paso 1.** Descarga y extrae el [paquete de superposición](https://files.seeedstudio.com/wiki/overlay.zip) en tu dispositivo Jetson.
```bash
wget https://files.seeedstudio.com/wiki/overlay.zip
```
**Paso 2.** Copia build.sh y gpio-overlay.dts en Jetson.

**Paso 3.** Edita el archivo `pio-overlay.dts` y modifícalo para incluir las definiciones de multiplexación de los pines que necesitas.
:::info
Puedes consultar más detalles en [configuración de multiplexación de pines de Jetson Orin NX y Orin Nano Serie](https://developer.nvidia.com/downloads/jetson-orin-nx-and-orin-nano-series-pinmux-config-template)
:::

**Paso 3.**   Habilita la configuración de superposición.
```bash
sudo bash ./build.sh
#The following command needs to be executed only once.
sudo /opt/nvidia/jetson-io/config-by-hardware.py -n "seeed gpio config Overlay"
```
**Paso 4.** Reinicia el dispositivo para que la configuración surta efecto.
```bash
sudo reboot
```
**Paso 5.** Ahora puedes controlar con `gpioset` los pines que acabas de modificar.
```bash
#For example px7
sudo gpioset --mode=wait 0 121=1
```


### Conector de control y UART de 12 pines

<div align="center">
  <img alt="12-pin button and LED header with its pin list: PC_LED, UART2, AC OK, SYS_RESET, FORCE_RECOVERY and PWR_BTN" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/12pin2.jpg"/>
</div>

El conector de control y UART de 12 pines proporciona señales de control esenciales e interfaces de comunicación UART para conectar y gestionar dispositivos externos.

:::note
Las funciones de los pines de reComputer Super son similares a las de reComputer Classic. Para obtener información más detallada, consulta [aquí](https://wiki.seeedstudio.com/es/J401_carrierboard_Hardware_Interfaces_Usage/#gpio).
:::

## HDMI

reComputer Super está equipado con un puerto HDMI 2.1 de tipo A, que admite una resolución de 7680x4320. Esto permite la salida de vídeo de ultraalta definición.

## Preguntas frecuentes

**¿Cuántas cámaras pueden manejar los puertos CSI a la vez?**
Cuatro. La placa dispone de cuatro puertos de cámara MIPI CSI, y la prueba de esta página muestra la vista previa de una de ellas con `nvgstcapture`, cambiando `--sensor-id` cuando hay más de una cámara conectada.

**¿Por qué solo ETH0 aparece como interfaz nativa?**
ETH1 se convierte desde PCIe, por lo que los dos puertos no comparten el mismo controlador. Ambos negocian velocidades de 10/100/1000 Mbps, pero solo ETH0 procede directamente del módulo.

**¿Necesito una pila para que el RTC mantenga la hora?**
Sí. Coloca una pila de botón CR1225 de 3 V en el zócalo del RTC con el lado positivo hacia arriba; de lo contrario, el reloj perderá la hora cuando se apague la placa.

**El módulo 4G responde a los comandos AT, pero no hay conexión a Internet.**
Una respuesta `OK` solo demuestra que el módulo está activo en el puerto serie. Activa la conexión de datos desde la configuración de red y confirma que el tráfico sale a través de ella, como se muestra en el paso de 4G de esta página.

**¿Cuál es la diferencia entre los conectores de 40 y 12 pines?**
El conector de 40 pines incluye el conjunto estándar de GPIO de Jetson y se configura mediante `jetson-io.py`. El conector de 12 pines es un conector independiente de control y UART para periféricos, que no forma parte del mapa de 40 pines.

## Recursos relacionados

- [Primeros pasos con reComputer Super](/es/recomputer_jetson_super_getting_started/)
- [reComputer Super frente a Classic: rendimiento de IA en inferencia en el borde](/es/recomputer_jetson_super_performance/)
- [Instalación de la antena de reComputer](/es/recomputer_antenna_installation/)
- [Página del producto reComputer Super J4012](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)
- [Repositorio y debates de wiki-documents](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## Recursos
- [Manual de usuario y hoja de datos](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [Informe de pruebas de temperatura](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Super_Temperature_Test_Report.pdf)
- [Esquema](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [Archivo 3D](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [Documento mecánico de reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [Documento mecánico de la PCBA de reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
