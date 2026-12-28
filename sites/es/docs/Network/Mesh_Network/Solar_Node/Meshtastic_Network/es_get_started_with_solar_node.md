---
description: Primeros pasos con SenseCAP Solar Node para Meshtastic y LoRa
title: Primeros pasos con Meshtastic
keywords:
  - Meshtastic
  - Solar
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar-node.webp
slug: /get_started_with_meshtastic_solar_node
sku: 114993633,114993643
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-05-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/es/get_started_with_meshtastic_solar_node/
---

:::danger nota
Cuando el dispositivo se encuentre en cualquiera de los siguientes estados, no lo reinicies ni lo apagues manualmente. De lo contrario, podría quedar inutilizable.
1. Mientras no haya finalizado el proceso de transmisión de mensajes
2. Mientras se esté configurando
:::
## Primeros pasos

Antes de la implementación definitiva, prueba y configura el nodo.

### Flashear el firmware

:::caution nota
No utilices `NRF-OTA` para actualizar el firmware, ya que podría hacer que el dispositivo deje de responder por completo.
Antes de flashear el firmware, ejecuta primero el paso de borrado de la memoria flash.
:::

Visita [Meshtastic Web Flasher](https://flasher.meshtastic.org/). Selecciona `Seeed SenseCAP Solar Node` como dispositivo de destino.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-solar.png" alt="pir" width={800} height="auto" /></p>

#### Borrar la memoria flash

Haz clic en el símbolo `trash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/FlashEraseIcon.png" alt="pir" width={800} height="auto" /></p>

Descarga y copia el firmware de borrado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Haz clic en `Enter DFU Mode`, selecciona y conecta el puerto serie llamado `XIAO-xxx`; debería aparecer una unidad llamada `XIAO-xxx`. Copia el firmware de borrado en la unidad.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

Este proceso puede tardar un tiempo. Espera a que desaparezca la unidad "XIAO-XXX".

#### Flashear el firmware de la aplicación

Elige la versión de firmware que desees. Haz clic en `flash`.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/3-steps.png" alt="pir" width={800} height="auto" /></p>

Descarga el archivo UF2 y entra en modo DFU. Arrastra el archivo UF2 a la unidad DFU. El firmware debería quedar flasheado después de copiar el archivo y reiniciar el dispositivo.

### Instalar la batería y el módulo GPS (opcional)

:::tip
Cuando necesites instalar o sustituir la batería, utiliza una batería 18650 (3,6 V) de tipo `button-top`.
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-battery.png" alt="pir" width={500} height="auto" /></p>
La versión P1-Pro tiene una batería y un módulo GPS integrados. En la versión P1, los usuarios deben instalar manualmente la batería y el módulo GPS si los necesitan.
:::



- Paso 1: Retira todos los tornillos y la tapa.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

- Paso 2: Instala la batería y el módulo GPS.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/install-bat-gps.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/gps_install.png" alt="pir" width={800} height="auto" /></p>

- Paso 3: Monta la carcasa.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

:::caution nota
Asegúrate de que la carcasa esté correctamente montada y los tornillos bien apretados para mantener la estanqueidad del dispositivo.
:::

### Encender el dispositivo

Antes del primer uso, es necesario activar el dispositivo conectando el cable USB. Si la luz azul de malla parpadea, el dispositivo se ha encendido correctamente, como se muestra en el siguiente vídeo:

<div class="table-center">
<iframe width="700" height="250" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solarnodeturnon.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador rápido.
:::

### Conectar mediante la aplicación

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicación para iOS">

- Selecciona el dispositivo de destino en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y luego haz clic en `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

- Haz clic en `+` y elige el dispositivo de destino.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y luego haz clic en `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


### Conectar mediante el sitio web

Si deseas enviar mensajes de texto y comunicarte con otros nodos en el cliente web, ahora puedes conectar el dispositivo al [cliente web de Meshtastic](https://client.meshtastic.org/messages/broadcast/0).

  Paso 1: Abre el sitio web

[Haz clic aquí](https://client.meshtastic.org/messages/broadcast/0) para acceder al sitio web.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  Paso 2: Añade el nuevo dispositivo 

    Haz clic en "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Hay dos formas de conectarse. Puedes elegir el método que prefieras.

 Método 1: Mediante Bluetooth

    Elige el método Bluetooth. Selecciona el ID del dispositivo en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 Método 2: Mediante puerto serie

    Elige el método de puerto serie. Abre el administrador de dispositivos para ver a qué puerto está conectado el dispositivo. Selecciona ese puerto en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Tu dispositivo aparecerá en la lista. Haz clic para conectarlo. Si la conexión se realiza correctamente, podrás ver el estado del dispositivo directamente en el sitio web.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe configurarse según tu ubicación regional.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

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

### Configurar GPS

Activa el GPS. Puedes ajustar el intervalo de actualización y el intervalo de difusión para obtener información de ubicación más actualizada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

En iOS, activa `Accurate Location`. De lo contrario, el posicionamiento podría ser impreciso.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### Botón

|Acción del botón|Descripción|
|--|--|
|Pulsar PWR durante 3 s|Encender|
|Pulsar PWR dos veces|Actualizar la información del nodo o la ubicación|
|Pulsar PWR tres veces|Activar o desactivar el GPS|
|Pulsar PWR durante 5 s|Apagar|
|Pulsar RST dos veces|Entrar manualmente en DFU|

## Instalación

:::danger nota
Dado que el dispositivo se utilizará al aire libre durante períodos prolongados, evita instalar el panel en posición horizontal. Se recomienda instalarlo inclinado o en diagonal para evitar la acumulación de agua. Además, asegúrate de que todos los tornillos estén bien apretados y la tapa esté correctamente instalada. Para mejorar la protección contra el agua, también puedes considerar medidas de sellado adicionales.
:::

- **Lista de piezas**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/part-list.png" alt="pir" width={800} height="auto" /></p>



### Guía de instalación paso a paso

- Paso 1: Fija la pieza 1 a la parte inferior del dispositivo con arandelas y tornillos.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Universal-Joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Paso 2: Conecta la articulación universal (pieza 2) y el soporte (pieza 3) con tornillos.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Paso 3: Conecta el cable de RF (pieza 4) y la antena (pieza 5).

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Paso 4: Instala la abrazadera en la posición adecuada.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/hoop-ring.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Paso 5: Conecta el soporte de la articulación universal.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connector.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Paso 6: Afloja los tornillos, ajusta la articulación universal a la posición adecuada y luego aprieta los tornillos.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Paso 7: Conecta la antena al dispositivo.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna2.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Guía completa de instalación

- Puedes completar todo el proceso de instalación e inicialización siguiendo un vídeo.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/smQe7G0Bbsk?si=kcB8BdoxiwpZqB4g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Añadir sensores al Solar Node (opcional)

- Puedes instalar tu sensor siguiendo este vídeo.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/AUFAdRgOCK8?si=9P-X1B7g8unZvVqb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- Se ha verificado que los siguientes sensores son compatibles con la interfaz Grove del dispositivo.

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
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html)、PCT2075</td>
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

### Mejorar la antena (opcional)

- Puedes sustituir la antena por una de fibra de vidrio siguiendo este vídeo.

Si necesitas una antena con mayor ganancia, recomendamos la antena [de fibra de vidrio de 860-930 MHz y 3 dBi](https://www.seeedstudio.com/LoRa-Fiberglass-Antenna-Kit-with-base-860-930MHz-3dBi-360mm-p-5315.html) y la antena [de fibra de vidrio de 902-928 MHz y 5,8 dBi](https://www.seeedstudio.com/RF-Explorer-LoRa-Fiberglass-Antenna-Kit-902-930MHz-5-8dBi-800mm-p-5275.html).

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/uCUq7VrNkzc?si=9uiAAZY45B-Sg-wD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Preguntas frecuentes

### Bucle de arranque

- Causa 

Esto suele deberse a un fallo al flashear el firmware. Mantén una conexión estable durante el flasheo.

- Solución

[Haz clic aquí](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_solar_node/#flashear-firmware) para volver a flashear el firmware.

### Dispositivo inutilizado

#### Descripción

El dispositivo no responde, el LED no se enciende y no se puede emparejar con la aplicación.

**1) Si el dispositivo aún puede entrar en modo DFU, intenta flashear el gestor de arranque**.

#### Flashear el gestor de arranque

- [Descarga del gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/xiao_nrf52840_ble_bootloader.zip)

:::danger note
Al flashear el gestor de arranque, asegúrate de que la conexión del cable sea estable y **NO** lo desconectes durante el proceso de flasheo.
:::

**Paso 1: Instalación de Adafruit-nrfutil**

Si usas Windows, pulsa las teclas "Win" y "R", escribe "cmd" en la ventana emergente y pulsa "Enter". Esto abre la línea de comandos.

Si usas Mac, pulsa las teclas "Command" y "Space" para abrir Spotlight. Luego escribe "terminal" y pulsa "Return". Esto abre la línea de comandos.

Si usas Linux, abre una terminal y utiliza la pestaña **Linux** de abajo para instalar la herramienta con pipx.

**Requisitos previos**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)


Comprueba en la línea de comandos si Python y pip se han instalado correctamente. En Linux, usa `python3` en lugar de `python` para estas comprobaciones.

```
python --version
```

```
python -m pip --version
```

Deberían aparecer "Python xxx" y "pip xxx". Si no aparecen, intenta instalar Python de nuevo.

<Tabs>
<TabItem value="pypi" label="Instalación desde PyPI">

En Windows y macOS, instala la versión más reciente con el siguiente comando. Los usuarios de Linux deben usar la pestaña **Linux**.

```
pip3 install --user adafruit-nrfutil
```


Comprueba la ruta de instalación:

```
python -m pip show adafruit-nrfutil
```

Esta es la ubicación de instalación:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Si usas Windows, es posible que debas añadir la ruta manualmente. Copia la ubicación de instalación mostrada en el paso anterior. Luego añádela de la siguiente manera:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>


</TabItem>

<TabItem value="sou" label="Instalación desde el código fuente">

Usa este método si tienes problemas para instalar desde PyPI o quieres modificar la herramienta. Primero, clona este repositorio y entra en su carpeta.

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

Nota: Los siguientes comandos usan `python3`; sin embargo, si usas Windows, es posible que debas cambiarlo por `python`, ya que las instalaciones de Python 3.x en Windows siguen usando el nombre `python.exe`.

Para instalar en el espacio de usuario de tu directorio personal:

```
pip3 install -r requirements.txt
python3 setup.py install
```

Si recibes errores de permisos al ejecutar `pip3 install`, tu versión de `pip3` es antigua o está configurada para intentar instalar en los directorios del sistema. En ese caso, usa la opción `--user`:

```
pip3 install -r --user requirements.txt
python3 setup.py install
```

Si quieres instalar en los directorios del sistema (generalmente no recomendado):

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

Para generar un archivo binario ejecutable autónomo de la utilidad (Windows y macOS), ejecuta estos comandos:

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

Encontrarás el ejecutable en `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` (con `.exe` si usas Windows).
Cópialo o muévelo a otra ubicación que te resulte cómoda, como un directorio de tu `%PATH%`.

</TabItem>

<TabItem value="linux" label="Linux">

En Ubuntu/Debian, instala `adafruit-nrfutil` con pipx. Esto aísla la herramienta del entorno Python del sistema y evita el error `externally-managed-environment`:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

En Fedora, usa `sudo dnf install pipx` en lugar de apt. Vuelve a abrir la terminal y comprueba lo siguiente:

```bash
adafruit-nrfutil version
```

Usa `adafruit-nrfutil version`, no `adafruit-nrfutil --version`. Si no se encuentra el comando, comprueba que `pipx ensurepath` se haya completado y vuelve a abrir la terminal.

</TabItem>
</Tabs>

**Paso 2: Comprueba el número de puerto**

Conecta el dispositivo a tu PC y comprueba el número de puerto.

Por ejemplo, para usuarios de Windows:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Por ejemplo, para usuarios de Mac:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**Para usuarios de Linux:**

Conecta el Solar Node P1 / P1-Pro con un cable USB de datos. Compara la siguiente salida antes y después de conectarlo para identificar su puerto serie:

```bash
ls /dev/ttyACM*
```

El dispositivo suele aparecer como `/dev/ttyACM0`; si no aparece ninguno, prueba también con `ls /dev/ttyUSB*`. Para entrar manualmente en modo DFU, pulsa dos veces el botón `RST` del dispositivo y vuelve a comprobar el puerto. Utiliza el puerto DFU actual para el flasheo.

Comprueba los permisos del puerto, sustituyendo `/dev/ttyACM0` por tu puerto real:

```bash
ls -l /dev/ttyACM0
```

En Ubuntu/Debian, los puertos serie suelen pertenecer al grupo `dialout`. Si aparece `Permission denied` y el puerto pertenece a `dialout`, añade tu usuario a ese grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Cierra sesión y vuelve a iniciarla para que el cambio surta efecto. En otras distribuciones, utiliza el grupo de acceso serie que muestra `ls -l` y sigue las instrucciones de tu distribución.

**Paso 3: Flashear el gestor de arranque**

En la terminal o el símbolo del sistema, ve al directorio donde descargaste el paquete ZIP del gestor de arranque y ejecuta el siguiente comando, sustituyendo el puerto por el correspondiente a tu dispositivo:

Mantén `xiao_nrf52840_ble_bootloader.zip` como archivo ZIP; no lo extraigas. Cierra cualquier monitor serie o herramienta de flasheo en el navegador que esté conectado al dispositivo. Si el dispositivo ya está en modo DFU después de pulsar dos veces `RST`, omite `--touch 1200` y utiliza su puerto DFU actual.

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COMXX -b 115200 --singlebank --touch 1200
```
Sustituye COMXX por el número de tu puerto COM. Por ejemplo, si tu dispositivo está en COM6, cambia el comando a:

`adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COM6 -b 115200 --singlebank --touch 1200`

Si el puerto serie cambia después de este comando, sigue el paso 4 a continuación.


- **Para macOS**:

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

- **Para Linux**:

Si entraste manualmente en modo DFU en el paso 2, ejecuta este comando sin `--touch 1200`. Sustituye `/dev/ttyACM0` por tu puerto DFU actual:

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM0 -b 115200 --singlebank
```

Si el dispositivo todavía ejecuta el firmware de la aplicación y tiene un puerto serie, puedes añadir `--touch 1200` para solicitar el modo DFU. Si no responde, pulsa dos veces `RST`, identifica de nuevo el puerto DFU y utiliza el comando sin `--touch 1200`.

**Paso 4: Gestionar un cambio de puerto serie**

`--touch 1200` solicita el modo DFU abriendo y cerrando el puerto serie a 1200 baudios. El sistema operativo puede asignar entonces un puerto diferente. Si la salida muestra `Touched serial port` seguido de un error de puerto no encontrado, comprueba si ha aparecido un nuevo puerto DFU. Este error por sí solo no confirma que el flasheo se haya realizado correctamente ni significa que el dispositivo esté dañado.

Mantén conectado el cable USB. En Linux, ejecuta de nuevo `ls /dev/ttyACM*` (o `ls /dev/ttyUSB*` si corresponde). En Windows, actualiza el Administrador de dispositivos; en macOS, comprueba `ls /dev/cu.*`. Vuelve a intentarlo utilizando el nuevo puerto DFU y **omite `--touch 1200`**. Por ejemplo, si el nuevo puerto de Linux es `/dev/ttyACM1`:

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM1 -b 115200 --singlebank
```

Utiliza el nombre real de tu puerto. Si no se puede abrir el puerto, comprueba sus permisos como se describe en el paso 2 y asegúrate de que ninguna otra aplicación lo esté utilizando. Si no aparece ningún puerto DFU, pulsa dos veces `RST` y vuelve a comprobarlo antes de intentarlo de nuevo.

**Paso 5: Confirmar el resultado y reinstalar el firmware de la aplicación**

Espera a que termine la transferencia y la herramienta muestre:

```text
Device programmed.
```

Este mensaje confirma que la transferencia del gestor de arranque se completó correctamente. Mantén el cable conectado durante la transferencia. Un cambio de puerto o la aparición de una unidad USB por sí solos no confirman que el flasheo se haya realizado correctamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/BootloaderSolar.png" alt="pir" width={800} height="auto" /></p>

Flashear el gestor de arranque no reinstala el firmware de la aplicación Meshtastic. Después de completar la transferencia, sigue las instrucciones de [Flashear el firmware](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_solar_node/#flashear-firmware) para instalarlo antes de utilizar el dispositivo.

### El dispositivo no responde o no se detecta mediante USB

Si tu Solar Node P1-Pro deja de responder repentinamente, solo se enciende el LED verde y el dispositivo no se reconoce mediante USB, prueba lo siguiente:

1. Desconecta el cable USB y mantén el panel solar alejado de la luz solar.
2. Retira con cuidado la cubierta posterior y las baterías, evitando cortocircuitos.
3. Deja las baterías fuera durante un tiempo.
4. Vuelve a instalar las baterías y comprueba si el dispositivo arranca y se reconoce mediante USB.

Si el problema persiste, ponte en contacto con el soporte técnico.

### No se puede comunicar en el canal principal

Si el dispositivo no puede comunicarse con los nodos cercanos ni enviar mensajes, comprueba primero que la región LoRa y la configuración predefinida del módem coincidan con las de los nodos cercanos. También debes comprobar si se ha cambiado la **PSK** predeterminada. Una PSK diferente en el canal principal impedirá que el dispositivo se comunique con otros nodos de ese canal.

La forma más sencilla de detectar este problema es mediante la aplicación móvil. Abre la aplicación, conéctate al dispositivo en cuestión y ve a `Settings` -> `Channels`. Selecciona el canal principal y comprueba el valor de **PSK**. Si es diferente del de los nodos cercanos, cámbialo para que coincida con su PSK y guarda la configuración del canal.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solución**

Si no estás seguro de qué ajustes se cambiaron, restaura la configuración predeterminada del dispositivo siguiendo la guía de [Restablecimiento de fábrica](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_solar_node/#restablecimiento-de-fábrica). Si solo se cambió la PSK, vuelve a establecerla en `AQ==`.

 ### El dispositivo se apaga automáticamente

 #### Descripción

 - Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo.
 - El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que el dispositivo se reinició o apagó manualmente y de forma forzada mientras se encontraba en uno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes o durante su configuración.

 #### Solución de problemas

[Haz clic aquí](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_solar_node/#borrado-de-flash) para borrar la memoria flash y, a continuación, volver a flashear el firmware más reciente.


### Restablecimiento de fábrica

Si deseas restaurar la configuración predeterminada, puedes realizar un restablecimiento de fábrica. Hay dos métodos para hacerlo.

- [Haz clic aquí](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_solar_node/#borrado-de-flash) para borrar la memoria flash y, a continuación, volver a flashear el firmware más reciente.

- Haz clic en el botón `Factory Reset` de la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Fallo de mensaje directo

#### Restablecimiento de NodeDB

NodeDB es la base de datos local que almacena información sobre los nodos descubiertos en la red de malla actual. Si no puedes comunicarte con un nodo determinado, puede deberse a que tu nodedB ha almacenado información desactualizada de ese nodo. Tendrás que actualizarla.

NodeDB almacena datos como:

- **ID del nodo**
- **Nombre de usuario**
- **Información de ubicación**
- **Información de señal (SNR)**
- **Hora de la última conexión**

Abre la aplicación y conéctate al dispositivo en cuestión. Ve a **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Intercambiar información de usuario

Cada nodo envía periódicamente su propia información para que los demás nodos de la red de malla puedan «verlo» y «reconocerlo». Dos nodos deben intercambiar su información para poder comunicarse entre sí. Si no puedes enviar o recibir mensajes privados con otro nodo de la lista, puedes solicitar manualmente que intercambien información en la aplicación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerar la clave privada

Cada nodo posee un par de claves pública y privada. Para intercambiar un mensaje privado cifrado, el remitente lo cifra con la clave pública del destinatario y solo la clave privada de ese destinatario puede descifrarlo. Por tanto, dos nodos pueden comunicarse de forma privada una vez que conocen sus respectivas claves públicas. Si un nodo sigue fallando al transmitir mensajes privados, prueba a regenerar su clave privada. Después de regenerarla, elimina ese nodo de las listas de nodos de los demás dispositivos para que puedan volver a conectarse y obtener su nueva clave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicia el dispositivo que presenta el fallo para que la configuración surta efecto.

:::note
Después de regenerar la clave, los demás dispositivos deben volver a conectarse al nodo. Por ello, es mejor eliminar el nodo de la lista de nodos de los demás dispositivos.
:::

:::tip
Ten en cuenta la diferencia entre las siguientes opciones:

- **Reset NodeDB**: Solo borra la base de datos de nodos.
- **Restablecimiento de fábrica**: Restaura la configuración de fábrica del dispositivo y elimina los datos de configuración adicionales.
:::

### Consumo de energía

El consumo de energía depende principalmente de factores como la frecuencia de transmisión de datos y la frecuencia de actualización del GPS.
Las cifras siguientes son solo orientativas; el consumo real puede variar según las condiciones de uso.

- **Consumo de energía en modo de suspensión con el dispositivo apagado**

|Descripción|Consumo|
|---|---|
|Corriente de funcionamiento de GPS_LED|1.02 mA|
|Alimentado pero no activado|56.195 μA|
|Alimentado y activado|611 μA|

**Ejemplo:**

|Capacidad de la batería |Duración de la batería|
|---|---|
|3350|136.8|
|12000|490.2|

- **Consumo de energía en modo activo**

|Modo|Corriente|
|---|---|
|Corriente estática|10.65 mA|
|Corriente de transmisión EU868|157.74 mA|
|Corriente de transmisión US915|205.22 mA|
|Corriente de funcionamiento del GPS|50 mA|
|Corriente de funcionamiento de GPS_LED|1.02 mA|

### Calidad de la señal

- **SNR** refleja la calidad del enlace de comunicación. Un dispositivo normal suele funcionar por encima de -7 dB. Un dispositivo con una SNR inferior a -10 dB presenta un rendimiento deficiente.

- **RSSI** está determinado conjuntamente por el dispositivo y su entorno. Un dispositivo normal suele funcionar por encima de -110 dBm. Se considera que un dispositivo con un RSSI inferior a -115 dBm presenta un rendimiento deficiente.

      Para obtener el mejor rendimiento de la señal, utiliza el dispositivo en una zona abierta, sin obstáculos y con interferencias mínimas.

### ¿Por qué mi P1 no recibe mensajes?

#### 1. La antena se desconectó

Sin antena, el P1 recibe muy poca señal. Cuando transmite, el puerto de antena abierto refleja la mayor parte de la potencia de salida hacia la radio. Las transmisiones repetidas en este estado pueden dañar los circuitos de transmisión.

**Apaga el P1 antes de volver a conectar la antena.** Utiliza una antena adecuada para tu banda LoRa, enciende el P1 y envíale un mensaje desde un nodo cercano.

#### 2. Hay un transmisor de alta potencia cerca

Una señal intensa puede saturar el receptor del P1 y hacer que no reciba mensajes LoRa mientras la otra radio transmite. En casos extremos, la energía de RF acoplada puede dañar el receptor.

**Realiza la prueba con el transmisor cercano inactivo.** Si se restablece la recepción, aumenta la distancia entre las antenas y separa sus cables.

### ¿Por qué los mensajes llegan solo en una dirección?

Si recibes con regularidad mensajes de otro nodo, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede alcanzarte aunque tu respuesta sea demasiado débil para que él la reciba. La interferencia cerca de ese nodo también puede enmascarar tu respuesta. Un solo mensaje perdido no indica por sí solo un fallo de hardware.

1. Comprueba que ambas radios usen la misma región, la misma configuración predefinida del módem y la misma ranura de frecuencia. Para una prueba de canal, haz coincidir el nombre y la clave del canal.
2. En un área abierta y a corta distancia, envía por turnos unos cuantos mensajes numerados por ese canal. Comprueba qué números llegaron realmente a cada extremo. Un acuse de recibo de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección se vuelve poco fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos e inténtalo de nuevo.

### ¿Cuántos paquetes ha transmitido y retransmitido mi Solar Node?

Consulta **Local Stats** en el Solar Node. El contador `numPacketsTx` muestra cuántos paquetes ha transmitido el nodo desde su último reinicio. El contador `numTxRelay` muestra cuántos de esos paquetes retransmitió para otros nodos. **El total ya incluye las retransmisiones.**

**Consulta los contadores por USB**

Instala la [CLI de Python de Meshtastic](https://meshtastic.org/docs/software/python/cli/installation/), conecta el Solar Node con un cable USB de datos y cierra cualquier aplicación que utilice su puerto serie. Si solo hay una radio conectada, ejecuta este comando.

```shell
meshtastic --dest '^local' --request-telemetry local_stats
```

Mantén las comillas alrededor de `^local`. Este argumento selecciona la radio conectada. Para identificar los puertos de varias radios, conéctalas de una en una y comprueba qué puerto aparece. Utiliza `ls -1 /dev/cu.usbmodem*` en macOS, `ls /dev/ttyACM*` en Linux o **Device Manager → Ports (COM & LPT)** en Windows.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/01-usb-ports.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/01-usb-ports.png" alt="macOS terminal showing Meshtastic CLI 2.7.7, the P1-Pro on usbmodem1201 and the X2 on usbmodem1301" width={2140} height={594} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>En este ejemplo de macOS, el P1-Pro utiliza <code>usbmodem1201</code> y el X2 utiliza <code>usbmodem1301</code>. Haz clic en cualquier captura de pantalla para ampliarla.</figcaption>
</figure>

Si hay varias radios conectadas, utiliza `--port` para seleccionar el Solar Node. Sustituye `/dev/cu.usbmodem1201` por su puerto, por ejemplo, `COM6` en Windows.

```shell
meshtastic --port /dev/cu.usbmodem1201 --dest '^local' --request-telemetry local_stats
```

**Consulta los resultados**

Busca `Telemetry received` seguido de `localStats`. En nuestra prueba, la CLI de Meshtastic `2.7.7` omitió los contadores con valor cero. Si la consulta agota el tiempo de espera, vuelve a intentarlo antes de registrar un valor.

| Radio consultada por USB | Total enviado (`numPacketsTx`) | Retransmitidos (`numTxRelay`) |
| --- | ---: | ---: |
| Solar Node P1-Pro | 5 | 0 (campo omitido) |
| MeshPager X2 | 18 | 1 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" alt="The P1-Pro transmitted 5 packets and relayed none. The X2 transmitted 18 packets, including 1 relay." width={2140} height={1962} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>Estadísticas locales del P1-Pro (arriba) y del X2 (abajo). Solo el X2 muestra <code>numTxRelay</code>.</figcaption>
</figure>

El X2 retransmitió 1 de los 18 paquetes que envió, por lo que generó `18 − 1 = 17` paquetes. Las retransmisiones canceladas (`numTxRelayCanceled`) no se incluyen en ninguno de los dos totales.

Para probar el Solar Node, consulta sus contadores antes y después de enviar un mensaje desde el X2 en un canal compartido. Si `numTxRelay` aumenta, el Solar Node retransmitió tráfico durante ese intervalo.

Para contar las retransmisiones durante una hora, toma dos lecturas de `numTxRelay` con una hora de diferencia y resta la primera de la segunda. Comprueba que `uptimeSeconds` haya aumentado unos 3.600 segundos. Si el nodo se reinició, toma una nueva lectura inicial.

<details>
<summary>Consultar un Solar Node de forma remota mediante una segunda radio</summary>

Conecta una segunda radio Meshtastic que pueda comunicarse con el Solar Node. Sustituye `!abcd1234` por el ID completo del nodo Solar Node. Si ambas radios están conectadas, utiliza `--port` para seleccionar la segunda radio.

```shell
meshtastic --dest '!abcd1234' --request-telemetry local_stats
```

El P1-Pro registró 5 transmisiones antes de responder al X2 por LoRa. La siguiente lectura por USB mostró 6 transmisiones y seguía mostrando cero retransmisiones. El P1-Pro generó la respuesta por sí mismo, por lo que solo aumentó `numPacketsTx`.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" alt="The remote query showed 5 transmissions on the P1-Pro. The subsequent USB query showed 6. Both recorded zero relays." width={2140} height={2138} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>El panel superior muestra la respuesta recibida por el X2. El panel inferior muestra los contadores del P1-Pro después de enviar la respuesta.</figcaption>
</figure>

</details>

### Corriente de carga

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar_node_diagram.png" alt="pir" width={800} height="auto" /></p>

La corriente de carga máxima del Xiao nRF-52840 Plus es de 200 mA. El chip de gestión de carga CN3165 admite 0.99 A. Por lo tanto, la corriente de carga máxima es de 1 A.

### ¿Por qué mi posición aparece desplazada en otros nodos?

Este comportamiento es normal y no se debe a un fallo del GPS ni del hardware. Cada canal tiene un ajuste **Position precision**, cuyo valor predeterminado es **13 bits**. Este redondea cada posición que transmites a una cuadrícula de aproximadamente ±2,9 km (un ajuste de privacidad predeterminado para canales compartidos), mientras que tu propio dispositivo muestra su posición con precisión completa por Bluetooth. Por eso, tu posición parece exacta en tu dispositivo, pero otros nodos la ven desplazada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar la posición con precisión completa, actívala en **todos** los dispositivos:

1. Abre **Channels** en la aplicación Meshtastic y pulsa tu canal.
2. Activa **Precise location** (establece la precisión en 32 = completa).
3. Repite el proceso en cada dispositivo: el ajuste se aplica en el emisor.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa mediante CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Nota (firmware 2.8 o posterior):** los canales públicos (sin clave, con la clave predeterminada o con una clave de un solo byte) están limitados a 15 bits (~729 m). Utiliza un **canal privado con una clave aleatoria** para obtener precisión completa.

## Recursos
- [Tabla de cálculo de la duración de la batería del Solar Node](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Solar%20Node%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)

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