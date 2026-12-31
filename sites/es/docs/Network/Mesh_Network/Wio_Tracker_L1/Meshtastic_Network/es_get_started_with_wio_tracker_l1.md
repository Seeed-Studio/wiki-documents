---
description: Primeros pasos con Wio Tracker L1 Serie
title: Primeros pasos con Meshtastic
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_meshtastic_wio_tracker_l1
sku: 114993648,114993649,114993653,114993654
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::tip
Los dispositivos de Wio Tracker L1 Serie comparten la misma arquitectura de hardware. Aunque la guía en vídeo se creó para el L1 Pro, también se aplica a todos los demás productos de la serie L1.
:::

## Tutorial en vídeo

### Parte 1: Desembalaje

Cuando utilices los modelos L1, L1 Lite o L1 E-Ink por primera vez, después de conectarlos a una fuente de alimentación USB, levanta el interruptor de alimentación para encenderlos.

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 2: Flasheo del firmware

:::caution nota
Por favor, `don't use NRF-OTA` para actualizar el firmware, ya que podría dejar el dispositivo completamente inutilizable.
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 3: Uso del dispositivo

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### Joystick de cuatro direcciones

La `latest Alpha firmware` del firmware de L1 E-Ink es compatible actualmente con el joystick de cuatro direcciones. Si quieres utilizar el joystick, [haz clic aquí](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#parte-2-flasheo-del-firmware) para actualizar el firmware. 

#### Barra de menú

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="pir" width={600} height="auto" /></p>
Solo el firmware 2.7 es compatible con la barra de menú. Si quieres utilizarla, sigue el [tutorial de flasheo del firmware](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#parte-2-flasheo-del-firmware) para actualizar el firmware.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

#### Zumbador

Si quieres activar o desactivar el zumbador, primero debes `update the firmware` a la versión `2.7`, ya que solo la versión 2.7 del firmware tiene la barra de menú.

- Activar el zumbador
Setting (icono con forma de engranaje) -> Notification -> Buzzer Action -> Disable
- Desactivar el zumbador
Setting (icono con forma de engranaje) -> Notification -> Buzzer Action -> All enabled

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Parte 4: Conexión al teléfono

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 5: Diferentes estados

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Primeros pasos

:::danger nota
Cuando el dispositivo se encuentre en los siguientes estados, no lo reinicies ni lo apagues manualmente. De lo contrario, podría quedar inutilizable.

1. Cuando no haya finalizado el proceso de transmisión de mensajes
2. Cuando se esté configurando
:::

### Flashear el firmware

:::caution nota
Por favor, `don't use NRF-OTA` para actualizar el firmware, ya que podría dejar el dispositivo completamente inutilizable.
:::

Para el modelo **1W**, sigue [las instrucciones de flasheo de Wio Tracker L1 1W](/es/get_started_with_wio_tracker_l1_1w/#flashear-firmware) para seleccionar su firmware específico.

Visita [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Para L1, L1 Lite y L1 Pro, selecciona `Seeed Wio Tracker L1` como dispositivo de destino y elige el firmware más reciente; después, haz clic en `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

Para L1 E-Ink, selecciona `Seeed Wio Tracker L1 E-Ink` como dispositivo de destino y elige el firmware más reciente; después, haz clic en `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%201.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%202.png" alt="pir" width={800} height="auto" /></p>

Enciende el dispositivo y haz clic en `Enter DFU Mode`. Aparecerá un puerto serie llamado `Tracker L1`; haz clic en él y conéctalo. Debería aparecer una unidad llamada `Tracker L1`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 a la unidad DFU. El firmware debería quedar flasheado después de que se descargue el archivo y se reinicie el dispositivo.

### Encender el dispositivo

Conecta el cable USB para activar el dispositivo. Levanta el interruptor de alimentación para encenderlo.

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador de carga rápida.
:::

### Conectar mediante la aplicación

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicación para iOS">

- Selecciona el dispositivo de destino en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- Introduce el código que aparece en la pantalla y haz clic en `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

- Haz clic en `+` y elige el dispositivo de destino.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="pir" width={600} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y haz clic en `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe configurarse según tu ubicación regional.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No disponible|No disponible|No disponible|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Consulta [Región LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa.

:::info
**EU_868** debe cumplir un límite de ciclo de trabajo horario del 10 %, calculado cada minuto sobre una ventana móvil de una hora. Si alcanzas ese límite, el dispositivo dejará de transmitir hasta que vuelva a estar permitido.
:::

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar ajustando las [configuraciones de LoRa](https://meshtastic.org/docs/configuration/radio/lora/) según tus necesidades.

## Configuración avanzada

### Conectar mediante el sitio web

Si quieres enviar mensajes de texto y comunicarte con otros nodos en el sitio web, ahora puedes conectar el dispositivo al [sitio web de Meshtastic](https://client.meshtastic.org/messages/broadcast/0).

  Paso 1: Abrir el sitio web

[Haz clic aquí](https://client.meshtastic.org/messages/broadcast/0) para ir al sitio web.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  Paso 2: Añadir el nuevo dispositivo

    Haz clic en "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Hay dos formas de conectarse. Puedes elegir el método que prefieras.

 Método 1: Mediante Bluetooth

    Elige el método Bluetooth. Selecciona el ID del dispositivo en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 Método 2: Mediante puerto serie

    Elige el método de conexión serie. Abre el administrador de dispositivos para ver a qué puerto está conectado el dispositivo. Selecciona ese puerto en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Tu dispositivo aparecerá en la lista. Haz clic para conectarlo. Si la conexión se realiza correctamente, podrás ver el estado del dispositivo directamente en el sitio web.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configurar GPS

Activa el GPS. Puedes ajustar el intervalo de actualización y el intervalo de transmisión para obtener información de ubicación más actualizada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

En iOS, activa `Accurate Location`. De lo contrario, la ubicación puede presentar desviaciones.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### Conexión de sensores

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/SensorConnection.jpg" alt="pir" width={700} height="auto" /></p>

Puedes añadir sensores al dispositivo mediante la interfaz Grove. Se ha verificado que los siguientes sensores son compatibles con la interfaz Grove del dispositivo.

<table>
  <tr>
    <th colspan="2">Tipo de sensor</th>
    <th colspan="1">Modelo de sensor</th>
  </tr>
  <tr>
    <td rowspan="4">Sensor ambiental</td>
    <td>Presión</td>
    <td>BMP085</td>
  </tr>
  <tr>
    <td>Temperatura</td>
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html) 、PCT2075</td>
  </tr>
  <tr>
    <td>Temperatura y humedad</td>
    <td>[SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)/SHTC3/[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10</td>
  </tr>
  <tr>
    <td>Temperatura, humedad y presión</td>
    <td>[BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)</td>
  </tr>
  <tr>
    <td rowspan="2">Otros</td>
    <td>Frecuencia cardíaca y SpO₂</td>
    <td>[MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html)</td>
  </tr>
  <tr>
    <td>Teclado I2C</td>
    <td>CardKB</td>
  </tr>
</table>

<Tabs>

<TabItem value="ios" label="IOS">

- Activa la telemetría para obtener datos de los sensores. Si quieres mostrar los datos de los sensores en la pantalla OLED, activa `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/temp_sensor123.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- Activa la telemetría para obtener datos de los sensores. Si quieres mostrar los datos de los sensores en la pantalla OLED, activa `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

La pantalla OLED mostrará los datos de los sensores si activas `on screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="pir" width={800} height="auto" /></p>

### Conexión de pantalla

- Pantalla de tinta electrónica
  [Haz clic aquí](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html) para conseguir la pantalla de tinta electrónica compatible.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/E-Ink_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

- Pantalla OLED
[Haz clic aquí](https://www.seeedstudio.com/1-3inch-OLED-128-64-White-FPC-p-6614.html) para conseguir la pantalla OLED compatible. El controlador OLED actual es SSD1306.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/OLED_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

### Teclado virtual

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/virtual_keyboard.png" alt="pir" width={600} height="auto" /></p>
¡La versión 2.7 del firmware ahora admite un teclado virtual! Puedes escribir mensajes directamente en el dispositivo para comunicarte con otros dispositivos. Sigue el [tutorial de flasheo de firmware](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#parte-2-flasheo-de-firmware) para actualizar el firmware.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

### Configurar tono de llamada

Ve a `Settings` -> `Ringtone Config` e introduce la cadena RTTTL del tono de llamada que quieras usar para las notificaciones externas.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_ringtone123.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: obtención de objeto">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="Tema de Super Mario (corto)">

```plain
24:d=4,o=5,b=100:16e6,16e6,32p,8e6,16c6,8e6,8g6,8p,8g
```
</TabItem>

<TabItem value="15" label="Moneda de Mario">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="Tono de llamada de Nokia">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="Potenciador de Mario">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="Código Morse CQ">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

## Preguntas frecuentes

### Fallo de actualización del firmware / Recuperación OTA

Si tu Wio Tracker L1 deja de responder después de una actualización de firmware NRF-OTA, prueba lo siguiente:

1. Conecta el dispositivo a tu ordenador mediante un cable USB de datos y pulsa dos veces el botón Reset para [entrar manualmente en modo DFU](#no-se-puede-entrar-en-DFU-entrar-en-modo-DFU-manualmente).
2. Si aparece la unidad UF2, sigue la guía de [flasheo de firmware](#flashear-firmware) para reinstalar el firmware de aplicación adecuado.
3. Si aún no se puede recuperar el dispositivo y hay un puerto serie DFU disponible, sigue [Dispositivo bloqueado y recuperación del gestor de arranque](#dispositivo-bloqueado-instalación-del-gestor-de-arranque) y, a continuación, reinstala el firmware de aplicación.

Si el dispositivo no puede entrar en modo DFU o tu ordenador no lo detecta, ponte en contacto con el soporte técnico.

### Dispositivo bloqueado y recuperación del gestor de arranque {#device-bricked--bootloader-installation}

**Descripción:**

El dispositivo no responde, ningún LED se enciende y no se puede emparejar con la aplicación. Si el dispositivo deja de funcionar por completo después de flashear tu propio firmware, también puedes intentar reinstalar el gestor de arranque.

El gestor de arranque se restaura a través del puerto serie USB (DFU serie) con `adafruit-nrfutil`.

:::danger nota
Durante el flasheo, mantén estable la conexión del cable y **NO** lo desconectes, aunque cambie el número del puerto serie.
:::

**Paso 1: Preparación**

- Un dispositivo de la Serie Wio Tracker L1 (L1 / L1 Pro)
- Un cable USB de datos que funcione correctamente (no un cable solo de carga)
- Un ordenador con Windows, macOS o Linux, Python 3 y pip
- El paquete del gestor de arranque: [Haz clic aquí para descargar el gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — NO extraigas el ZIP; `adafruit-nrfutil` lo utiliza tal como está

**Paso 2: Instalar adafruit-nrfutil**

<Tabs>
<TabItem value="windows" label="Windows">

Comprueba que Python 3 y pip estén disponibles (si falta pip, ejecuta primero `python -m ensurepip --upgrade`):

```
python --version
python -m pip --version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/00_python_pip_check.png" alt="Check Python and pip on Windows" width={600} height="auto" /></p>

A continuación, instala y verifica (la versión probada para esta guía es `0.5.3.post16`):

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/01_nrfutil_version.png" alt="adafruit-nrfutil version output on Windows" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Si falta pip, ejecuta primero `python3 -m ensurepip --upgrade`.

</TabItem>

<TabItem value="linux" label="Linux">

En Ubuntu/Debian, instala `adafruit-nrfutil` con pipx. Esto aísla la herramienta del entorno Python del sistema y evita el error `externally-managed-environment`:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

En Fedora, usa `sudo dnf install pipx` en lugar de apt. Vuelve a abrir la terminal y verifica:

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

:::note
Comprueba siempre la versión con `adafruit-nrfutil version`. NO uses `adafruit-nrfutil --version`.
:::

**Paso 3: Comprobar el puerto serie**

Anota el puerto serie del dispositivo; los siguientes ejemplos varían según el ordenador:

<Tabs>
<TabItem value="windows" label="Windows">

Abre **Device Manager → Ports (COM & LPT)**, por ejemplo:

```
USB Serial Device (COM43)
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/02_normal_com_port.png" alt="Wio Tracker L1 serial port in Windows Device Manager" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
ls /dev/cu.*
```

El dispositivo aparece como `/dev/cu.usbmodemXXXX`.

</TabItem>

<TabItem value="linux" label="Linux">

```
ls /dev/ttyACM*
```

El dispositivo suele aparecer como `/dev/ttyACM0`; si no aparece nada, prueba también `ls /dev/ttyUSB*`. Compara los resultados antes y después de conectar el dispositivo para identificar su puerto. Compruébalo de nuevo después de entrar en modo DFU, ya que el número de puerto puede cambiar.

Comprueba los permisos del puerto, sustituyendo `/dev/ttyACM0` por tu puerto real:

```bash
ls -l /dev/ttyACM0
```

En Ubuntu/Debian, los puertos serie suelen pertenecer al grupo `dialout`. Si recibes `Permission denied` y el puerto pertenece a `dialout`, añade tu usuario a ese grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Cierra sesión y vuelve a iniciarla para que el cambio surta efecto. En otras distribuciones, utiliza el grupo de acceso serie que muestra `ls -l` y sigue las instrucciones de tu distribución.

</TabItem>
</Tabs>

**Paso 4: Flashear el gestor de arranque**

Sustituye el puerto por el que encontraste en el paso 3:

Cierra cualquier monitor serie o herramienta de flasheo del navegador que esté conectado al dispositivo. Si ya has entrado en modo DFU pulsando dos veces `Reset`, utiliza el puerto DFU actual y omite `--touch 1200` en los siguientes comandos.

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

Si el ZIP no está en la carpeta actual de la terminal, pasa su ruta completa a `--package`, por ejemplo, `"C:\path\to\wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip"`.

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**Paso 5: Gestionar el cambio de puerto serie**

`--touch 1200` solicita el modo DFU abriendo y cerrando el puerto serie a 1200 baudios. El sistema operativo puede asignar entonces un puerto diferente y el primer comando puede detenerse con una traza de error como esta:

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

Comprueba si ha aparecido un nuevo puerto DFU antes de volver a intentarlo. Este error por sí solo no confirma que el dispositivo haya entrado en modo DFU ni que el gestor de arranque se haya flasheado correctamente. En el PC con Windows utilizado para la prueba, el puerto cambió de `COM43` a `COM45`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/03_dfu_com_port.png" alt="DFU serial port after re-enumeration in Windows Device Manager" width={600} height="auto" /></p>

**Mantén conectado el cable USB.** Busca el nuevo puerto (actualiza **Device Manager → Ports (COM & LPT)** o vuelve a ejecutar `ls /dev/cu.*` / `ls /dev/ttyACM*`) y, a continuación, vuelve a flashear en el nuevo puerto SIN `--touch 1200`:

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

Por ejemplo, si el nuevo puerto DFU es `/dev/ttyACM1`, utiliza el siguiente comando. Sustitúyelo por tu puerto real:

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM1 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**Paso 6: Confirmar el resultado**

El flasheo se ha realizado correctamente cuando la salida termina con `Device programmed.`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

Después, aparece una unidad UF2 en tu PC (captura de pantalla del PC con Windows utilizado para la prueba). Su etiqueta de volumen varía según la compilación del gestor de arranque —la unidad probada mostraba `XIAO-BOOT`— y NO es un criterio para determinar si el proceso se ha realizado correctamente; no juzgues el resultado por el nombre de la unidad ni por `INFO_UF2.TXT`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**Paso 7: Reinstalar el firmware de la aplicación**

:::warning
Restaurar el gestor de arranque NO reinstala el firmware de la aplicación: el dispositivo seguirá sin tener un firmware funcional hasta que lo vuelvas a flashear.
:::

Cuando hayas completado los pasos anteriores, sigue [Flashear el firmware](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#flashear-firmware) para flashear el firmware de la aplicación.

**Solución de problemas**

- `adafruit-nrfutil` no se reconoce después de la instalación: añade el directorio de scripts de usuario de Python a tu PATH (`Scripts` en Windows, `bin` dentro de tu directorio personal en macOS); en Linux, vuelve a abrir la terminal después de `pipx ensurepath`.
- Puerto ocupado / acceso denegado: cierra los monitores serie, las pestañas de herramientas de flasheo web, Arduino IDE o cualquier otra aplicación que esté utilizando el puerto. En Linux, comprueba también los permisos del puerto serie y la pertenencia al grupo, como se describe en el paso 3.
- `FileNotFoundError: could not open port ...` después de `Touched serial port ...`: comprueba si ha aparecido un nuevo puerto DFU y sigue el paso 5. Si no aparece ningún puerto DFU, prueba la recuperación manual de DFU que se describe a continuación.
- No se puede entrar en modo DFU: consulta [No se puede entrar en DFU y entrada manual en modo DFU](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#no-se-puede-entrar-en-dfu--entrada-en-modo-dfu-manualmente).

**Recuperación manual de DFU**

Si `--touch 1200` no puede poner el dispositivo en modo DFU (por ejemplo, si el firmware no responde en absoluto), entra manualmente: conecta el dispositivo, pulsa dos veces `Reset` (el LED amarillo permanece encendido de forma fija), busca el puerto serie DFU como en el paso 3 y ejecuta el comando del paso 5 en ese puerto SIN `--touch 1200`. El resultado correcto es el mismo que en el paso 6.

### No se puede entrar en DFU y entrada manual en modo DFU

Conecta el dispositivo a tu PC y pulsa dos veces el botón `Reset`: el LED amarillo permanece encendido de forma fija y aparece un puerto serie DFU en tu PC.

Para flashear el gestor de arranque en este modo, sigue [Dispositivo bloqueado y recuperación del gestor de arranque](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#dispositivo-bloqueado--instalación-del-gestor-de-arranque), pero omite `--touch 1200`: el dispositivo ya está en modo DFU.

### Salir del modo DFU

Pulsa el botón `Reset` una vez para salir del modo DFU.

### No se puede comunicar en el canal principal

Si el dispositivo no puede comunicarse con los nodos cercanos ni enviar mensajes, comprueba primero que la región LoRa y la configuración predefinida del módem coincidan con las de los nodos cercanos. También debes comprobar si se ha cambiado la **PSK** predeterminada. Una PSK diferente en el canal principal impedirá que el dispositivo se comunique con otros nodos de ese canal.

La forma más sencilla de detectar este problema es mediante la aplicación móvil. Abre la aplicación, conéctate al dispositivo de destino y, a continuación, ve a `Settings` -> `Channels`. Selecciona el canal principal y comprueba el valor de **PSK**. Si es diferente del de los nodos cercanos, actualízalo para que coincida con su PSK y guarda la configuración del canal.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solución**

Si no estás seguro de qué ajustes se han cambiado, restaura la configuración predeterminada del dispositivo siguiendo la guía de [Restablecimiento de fábrica](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#restablecimiento-de-fábrica). Si solo se ha cambiado la PSK, vuelve a establecerla en `AQ==`.

### El dispositivo se apaga automáticamente

#### Descripción

- Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo.
- El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que se haya reiniciado o apagado el dispositivo manualmente y de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante su configuración......

#### Solución de problemas

[Haz clic aquí](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#parte-2-flasheo-del-firmware) para ver el vídeo. Debes borrar la memoria flash y volver a flashear el firmware más reciente.

### Restablecimiento de fábrica

Si quieres restaurar la configuración predeterminada, puedes realizar un restablecimiento de fábrica. Hay dos métodos para hacerlo.

- [Haz clic aquí](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#parte-2-flasheo-del-firmware) para ver el vídeo. Debes borrar la memoria flash y volver a flashear el firmware más reciente.

- Haz clic en el botón `Factory Reset` de la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Fallo de mensaje directo

#### Restablecimiento de NodeDB

NodeDB es la base de datos local que almacena información sobre los nodos descubiertos en la red Mesh actual. Si no puedes comunicarte con un nodo determinado, puede deberse a que tu NodeDB haya almacenado información obsoleta sobre ese nodo. Tendrás que actualizarla.

Abre la aplicación y conéctate al dispositivo de destino. Ve a **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Intercambiar información de usuario

Cada nodo enviará periódicamente su propia información para que otros nodos de la malla puedan «verlo» y «reconocerlo». Dos nodos deben intercambiar su información para poder comunicarse entre sí. Si no puedes enviar ni recibir mensajes privados con otro nodo de la lista, puedes solicitar manualmente que intercambien información en la aplicación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerar la clave privada

Cada nodo posee un par de claves pública y privada. Para intercambiar un mensaje privado cifrado, el remitente lo cifra con la clave pública del destinatario y solo la clave privada de ese destinatario puede descifrarlo. Por lo tanto, dos nodos pueden comunicarse de forma privada una vez que conocen sus respectivas claves públicas. Si un nodo sigue fallando al transmitir mensajes privados, intenta regenerar su clave privada. Después, elimina ese nodo de las listas de nodos de los demás dispositivos para que puedan volver a conectarse y obtener su nueva clave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicia el dispositivo que presenta el fallo para que la configuración surta efecto.

:::note
Después de regenerar la clave, el otro dispositivo debe volver a conectarse al nodo. Por ello, es mejor eliminar el nodo de la lista de nodos del otro dispositivo.
:::

### Calidad de la señal

- **SNR** refleja la calidad del enlace de comunicación. Un dispositivo normal suele funcionar por encima de -7 dB. Un dispositivo con una SNR inferior a -10 dB presenta un rendimiento deficiente.

- **RSSI** está determinada conjuntamente por el dispositivo y su entorno. Un dispositivo normal suele funcionar por encima de -110 dBm. Se considera que un dispositivo con una RSSI inferior a -115 dBm presenta un rendimiento deficiente.

      Para obtener la mejor señal, utiliza el dispositivo en una zona abierta, sin obstáculos y con interferencias mínimas.

### ¿Por qué los mensajes solo llegan en una dirección?

Si recibes mensajes de otro nodo con regularidad, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede llegar hasta ti aunque tu respuesta sea demasiado débil para que la reciba. Las interferencias cerca de ese nodo también pueden ocultar tu respuesta. Un solo mensaje perdido no indica un fallo de hardware.

1. Comprueba que ambas radios utilicen la misma región, configuración predefinida del módem y ranura de frecuencia. Para probar un canal, asegúrate de que coincidan el nombre y la clave del canal.
2. En una zona abierta y a corta distancia, envíen por turnos algunos mensajes numerados en ese canal. Comprueben qué números llegaron realmente a cada extremo. Una confirmación de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección deja de ser fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos y vuelve a intentarlo.

### Antena compatible

Si necesitas una antena de repuesto para L1 Pro, [haz clic aquí](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html) para conseguir una.

### ¿Por qué aparece desplazada mi posición en otros nodos?

Este comportamiento es normal y no se debe a un fallo del GPS ni del hardware. Cada canal tiene un ajuste **Position precision**, cuyo valor predeterminado es **13 bits**. Este redondea cada posición que transmites a una cuadrícula de aproximadamente ±2,9 km (un valor predeterminado de privacidad para canales compartidos), mientras que tu propio dispositivo muestra su posición con precisión completa a través de Bluetooth. Por eso, tu posición parece precisa en tu dispositivo, pero otros nodos la ven desplazada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar la posición con precisión completa, actívala en **todos** los dispositivos:

1. Abre **Channels** en la aplicación Meshtastic y pulsa tu canal.
2. Activa **Precise location** (establece la precisión en 32 = completa).
3. Repite el procedimiento en cada dispositivo: el ajuste surte efecto en el emisor.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa mediante CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Nota (firmware 2.8 o posterior):** los canales públicos (sin clave, con la clave predeterminada o con una clave de un solo byte) están limitados a 15 bits (aproximadamente 729 m). Utiliza un **canal privado con una clave aleatoria** para obtener precisión completa.

### La pantalla permanece negra después de flashear el firmware

Si tu L1 o L1 Pro emite un pitido o se conecta a tu teléfono, pero la pantalla OLED permanece en blanco, comprueba primero que hayas flasheado el modelo correcto. Para Meshtastic, selecciona `Seeed Wio Tracker L1`. Si la pantalla sigue en blanco, puedes probarla por separado.

:::caution
La prueba experimental de OLED **sustituye tu aplicación actual**. Ten preparado tu firmware habitual para reinstalarlo. Si solo pulsas **Reset**, la prueba se ejecutará de nuevo.

Utiliza esta prueba únicamente en un Wio Tracker L1 o L1 Pro estándar con una pantalla OLED de 128 × 64 y el gestor de arranque UF2 original con S140 v7. No la utilices en modelos de 1 W, E-Ink o sin pantalla.
:::

1. Descarga [L1-OLED-Recovery-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-v1.0.zip) y descomprímelo en tu ordenador. Cierra todas las herramientas de flasheo y los monitores serie.
2. Enciende el rastreador, conéctalo con un cable USB de datos y pulsa **Reset** dos veces rápidamente. Si no aparece ninguna unidad UF2, prueba con otro cable o puerto USB. Si la unidad sigue sin aparecer, detente y sigue los [pasos de solución de problemas de DFU](#no-se-puede-entrar-en-DFU--entrar-en-modo-DFU-manualmente).
3. Copia únicamente `L1-OLED-Recovery-v1.0.uf2` en la unidad. Mantén el cable conectado mientras se reinicia el rastreador.

**¿Qué debería mostrar la pantalla OLED?**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-Guide.png" alt="L1 OLED test. The screen lights up, shows two opposite checkerboards and ends with a framed L1 OLED label. A dark, frozen or cropped image is abnormal." width={920} height="auto" /></a></p>

- **Normal.** La pantalla se vuelve blanca brevemente. Aparece un tablero de cuadros y, después, los cuadros claros y oscuros intercambian sus posiciones. La prueba termina con **L1 OLED** dentro de un borde completo. La imagen se atenúa después de unos 90 segundos.
- **Anormal.** La pantalla permanece oscura, se queda bloqueada en blanco o en un tablero de cuadros, o muestra solo una parte del texto o del borde.

**Comprueba el LED de estado**

Después de 15 segundos, cuenta los destellos cortos entre las pausas largas. Ignora la luz de carga.

| Destellos por grupo | Significado |
| --- | --- |
| 1 | El controlador aceptó los datos. Si la pantalla permaneció oscura, informa de ello incluso si hubo un solo destello. |
| 2 | Ninguna de las direcciones OLED respondió (`0x3D` o `0x3C`). |
| 3 | Una línea I²C permaneció en nivel bajo. |
| 4 | El controlador respondió al principio y después dejó de confirmar las escrituras. |
| Sin patrón repetitivo | Es posible que la prueba no se haya iniciado. Esto por sí solo no confirma un fallo de pantalla. |

**Reinstala tu firmware habitual aunque la pantalla haya permanecido en blanco.** Vuelve a pulsar **Reset** dos veces. Para [Meshtastic](https://flasher.meshtastic.org/), selecciona `Seeed Wio Tracker L1`. Para [MeshCore](https://flasher.meshcore.io/), selecciona `Seeed Studio Wio Tracker L1 Pro` y tu función anterior. Omite **Erase Flash**. Después de la instalación, apaga el rastreador y vuelve a encenderlo.

Después de reiniciar, deberías ver tu pantalla de inicio y menú habituales. Si la pantalla vuelve a ponerse negra, indica al [soporte de Seeed](mailto:techsupport@seeed.io) si viste la imagen completa de `L1 OLED` y cuántas veces parpadeó el LED de estado.

## Recursos

- [Gestor de arranque (paquete DFU serie)](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) Archivo de referencia para impresión 3D](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2, nuevo joystick de cuatro direcciones) Archivo de referencia para impresión 3D](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [Desafío de diseño de carcasa para L1](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
- [Archivo de contorno](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Wio%20Tracker%20L1%20outline.dxf)
- [Certificación TELEC](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/WioL1series-TELEC.pdf)
- [Certificación FCC](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20FCC%20Certification.pdf)
- [Certificación CE](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20CE%20Certification.pdf)
- [Prueba de consumo de energía y cálculo de duración de la batería](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20Power%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)


## Soporte técnico y debate sobre productos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>