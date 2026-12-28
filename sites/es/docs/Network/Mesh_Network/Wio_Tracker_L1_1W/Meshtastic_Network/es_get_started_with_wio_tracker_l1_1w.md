---
description: Configura Wio Tracker L1 Pro (1W) y Wio Tracker L1 1W Dev Kit, incluidos la alimentación, el emparejamiento Bluetooth, los ajustes LoRa y las conexiones de periféricos.
title: Primeros pasos con Wio Tracker L1 1W
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-in-use.jpg
slug: /get_started_with_wio_tracker_l1_1w
sidebar_position: 3
last_update:
  date: 12/05/2026
  author: Seeed Studio
createdAt: '2026-08-03'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/es/get_started_with_wio_tracker_l1_1w/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Esta guía abarca **Wio Tracker L1 Pro (1W)** (SKU **100069265**) y **Wio Tracker L1 1W Dev Kit** (SKU **100098816**). Para consultar las diferencias entre modelos, las especificaciones, los requisitos de alimentación y las asignaciones de pines, consulta [Introducción a Wio Tracker L1 1W](/es/wio_tracker_l1_1w_intro/).

:::tip
Los vídeos y algunas capturas de pantalla utilizan el L1 Pro original u otros dispositivos Meshtastic como referencia de la interfaz. Para seleccionar el firmware, cargar el dispositivo y realizar las conexiones de hardware, sigue las instrucciones escritas para 1W en lugar de los vídeos del L1 original. Los nombres de los menús pueden variar según las versiones del firmware y de la aplicación.
:::

:::tip Potencia de transmisión predeterminada
La potencia de transmisión predeterminada de ambos modelos 1W es de `30 dBm` (1 W). Cuando el nivel de batería mostrado es de aproximadamente el 30 %, la protección por batería baja reduce la potencia de salida a `22 dBm`; consulta [Reducción automática de la potencia de transmisión con batería baja](#reducción-automática-de-la-potencia-de-transmisión-con-batería-baja).
:::

La potencia nominal de 1 W es la capacidad de transmisión del hardware, no un requisito para transmitir a plena potencia. Configura la región correcta y utiliza un ajuste de potencia de transmisión permitido para tu ubicación e instalación de antena.

## Descripción general del hardware

El hardware 1W utiliza un módulo LoRa Wio-SX1262-1W dedicado.

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back with labels for the display, buttons, switches, LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

Para consultar los diagramas de bloques de los sistemas Pro y Dev Kit, consulta [Descripción general del hardware](/es/wio_tracker_l1_1w_intro/#descripción-general-del-hardware).

| Componente | Especificación |
| --- | --- |
| MCU | Nordic nRF52840 |
| Módulo LoRa | Wio-SX1262-1W |
| Módulo GNSS | Quectel L76KB |
| Memoria flash externa | P25Q16SH, 16 Mbit (2 MB) |
| Batería | Pro: batería integrada de 2300 mAh; Dev Kit: no incluye batería |
| Conector de batería | 2 pines, paso de 2,5 mm (J2, XH-2A-WT) |
| Controlador de carga | BQ25616, con interruptor físico de habilitación de carga (SW3) |
| Conector Grove | 4 pines, paso de 2,0 mm, con alimentación conmutada de 5 V; salida máxima del elevador de tensión de 200 mA |
| Interfaz de pantalla | Conector FPC con señales I2C |
| Controles | Interruptor de alimentación, interruptor de habilitación de carga, botón de reinicio, botón de menú y joystick de cuatro direcciones con pulsación |

## Videotutorial

### Parte 1: Desembalaje

Coloca el interruptor principal de alimentación en `ON` para encender el Pro o el Dev Kit. Si el Dev Kit no tiene una batería instalada, conéctalo primero a una fuente de alimentación externa.

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 2: Flasheo del firmware

:::caution nota
No utilices NRF-OTA para actualizar el firmware. Utiliza el procedimiento UF2 específico del dispositivo descrito en [Flashear el firmware](#flashear-el-firmware).
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Parte 3: Uso del dispositivo

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### Barra de menú

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="Menu reference screenshot" width={600} height="auto" /></p>

#### Zumbador

Puedes activar o desactivar el zumbador desde la barra de menú.

- Activar el zumbador: `Settings` -> `Notification` -> `Buzzer Action` -> `All enabled`.
- Desactivar el zumbador: `Settings` -> `Notification` -> `Buzzer Action` -> `Disable`.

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

:::danger
Conecta siempre una antena LoRa compatible con tu banda de frecuencia antes de transmitir. La antena debe admitir una potencia de entrada de RF de al menos 1 W.
:::

:::danger nota
No desconectes la alimentación mientras flasheas el firmware o un gestor de arranque. Espera a que se terminen de guardar los cambios de configuración antes de reiniciar el dispositivo.
:::

### Flashear el firmware

1. Conecta el L1 1W a tu ordenador con un cable USB de datos. Abre [Meshtastic Web Flasher](https://flasher.meshtastic.org/) en Chrome o Edge para escritorio.
2. Haz clic en **Select Target Device** y busca `L1`. Elige **Seeed Wio Tracker L1 Pro 1W**, la tarjeta resaltada a continuación. Las opciones L1 estándar y L1 E-Ink utilizan un firmware diferente.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-target.png" alt="Three L1 search results with the Seeed Wio Tracker L1 Pro 1W card outlined in red" width={1024} height={694} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. En **Firmware**, selecciona una versión que incluya la compilación 1W. La captura muestra **2.8.3.65961e2 Alpha**, que proporciona el archivo UF2 para 1W. Haz clic en **Flash**, revisa las notas de la versión y haz clic en **Continue** si se te solicita.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-firmware.png" alt="Web Flasher with Seeed Wio Tracker L1 Pro 1W and an example Alpha release selected beside the Flash button" width={1315} height={446} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. En **Flash Seeed Wio Tracker L1 Pro 1W**, haz clic en **Enter DFU Mode**, selecciona el puerto serie USB del dispositivo y haz clic en **Connect**. También puedes entrar en modo DFU pulsando rápidamente dos veces el botón **Reset** del dispositivo. Aparecerá una unidad extraíble en el ordenador. Su nombre depende del gestor de arranque.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-dfu.png" alt="L1 Pro 1W flash dialog showing Enter DFU Mode, the removable drive example, and Download UF2" width={1035} height={782} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. Haz clic en **Download UF2**. El nombre del archivo de firmware comienza con `firmware-seeed_wio_tracker_L1_Pro_1W-` y termina en `.uf2`. Copia el archivo a la unidad extraíble. Mantén el USB conectado mientras se copia. La unidad desaparece cuando el dispositivo se reinicia. Una vez que se inicie Meshtastic, vuelve a conectarte con la aplicación y comprueba la versión del firmware.

Si **Download UF2** devuelve un error 404, vuelve a **Firmware** y elige una versión que incluya el archivo 1W, como en el ejemplo anterior. Si la unidad no aparece, consulta [Entrar manualmente en modo DFU](#no-se-puede-entrar-en-DFU-entrar-manualmente-en-modo-DFU).

### Encender el dispositivo

:::caution Requisito de alimentación para el Dev Kit
Para utilizar el Wio Tracker L1 1W Dev Kit a 1 W sin batería, aliméntalo con una fuente estable de `5 V` capaz de suministrar al menos `2 A`. El Pro incluye una batería integrada de 2300 mAh. Cuando utilices alimentación USB o cargues cualquiera de los dos modelos, utiliza una fuente estable de `5 V`.
:::

Levanta el interruptor de alimentación para encender el dispositivo.

:::tip
Si el dispositivo alimentado por batería no arranca, comprueba el interruptor principal de alimentación y carga la batería con la carga habilitada. En un Dev Kit sin batería, comprueba la fuente de alimentación externa y el cable USB. Utiliza una fuente USB regulada de 5 V; no apliques una tensión superior directamente a la entrada USB.
:::

<div id="activate-battery-charging-on-wio-tracker-l1-1w-lite" />

### Activar la carga de la batería en Wio Tracker L1 1W Dev Kit

El Dev Kit no incluye una batería de forma predeterminada. Si instalas una batería compatible, debes activar manualmente la función de carga de la batería.

1. Instala una batería recargable de iones de litio de una sola celda compatible mediante el conector de batería de 2 pines y paso de 2,5 mm. Comprueba que la polaridad del conector sea correcta. El circuito de carga está configurado para una tensión de carga de 4,2 V.
2. Mueve el interruptor `CHARGE` a la posición `ON` como se muestra a continuación.
3. Conecta la placa a una fuente de alimentación USB para cargar la batería.

Si el interruptor `CHARGE` permanece en la posición `OFF`, la carga de la batería queda deshabilitada tanto para la entrada USB como para la solar. Este interruptor controla el pin de habilitación de carga del BQ25616; es independiente del interruptor principal de alimentación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/L1_1W/23431412.png" alt="Set the Wio Tracker L1 1W Dev Kit CHARGE switch to ON" width={400} height="auto" /></p>

### Conectar mediante la aplicación

<Tabs>

<TabItem value="ios" label="Aplicación para iOS">

- Selecciona el dispositivo deseado en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="Select the target device in the iOS app" width={300} height="auto" /></p>

- Introduce el PIN de emparejamiento configurado en tu dispositivo y haz clic en `OK`. Si el firmware suministrado utiliza un PIN fijo, puede ser `123456`; de lo contrario, utiliza el PIN que aparece en la pantalla del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="Enter the pairing code in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

- Haz clic en `+` y selecciona el dispositivo deseado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="Select the target device in the Android app" width={600} height="auto" /></p>

- Introduce el PIN de emparejamiento configurado en tu dispositivo y haz clic en `OK`. Si el firmware suministrado utiliza un PIN fijo, puede ser `123456`; de lo contrario, utiliza el PIN que aparece en la pantalla del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="Enter the pairing code in the Android app" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar LoRa

Para comenzar a comunicarte a través de la red de malla, debes establecer tu región. Esta configuración controla el rango de frecuencias que utiliza tu dispositivo y debe ajustarse según tu ubicación geográfica.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="Configure the LoRa region in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="Configure the LoRa region in the Android app" width={600} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|N/D|N/D|N/D|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Consulta [Región LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa.

:::info
**EU_868** debe cumplir un límite de ciclo de trabajo horario del 10 %, calculado cada minuto sobre una ventana móvil de una hora. Si alcanzas ese límite, tu dispositivo dejará de transmitir hasta que se permita de nuevo.
:::

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar ajustando las [configuraciones de LoRa](https://meshtastic.org/docs/configuration/radio/lora/) según tus necesidades.

## Configuración avanzada

### Conectar a través del sitio web

Si quieres enviar mensajes de texto y comunicarte con otros nodos desde el sitio web, ahora puedes conectar el dispositivo al [sitio web de Meshtastic](https://client.meshtastic.org/messages/broadcast/0).

  Paso 1: Abre el sitio web

[Haz clic aquí](https://client.meshtastic.org/messages/broadcast/0) para acceder al sitio web.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="MeshtasticWeb reference screenshot" width={1000} height="auto" /></p>

  Paso 2: Añade el nuevo dispositivo

    Haz clic en "+ New Connection".

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="WebsiteAddNewConnection reference screenshot" width={600} height="auto" /></p>

    Hay dos formas de conectarse. Puedes elegir el método que prefieras.

 Método 1: A través de Bluetooth

    Elige el método Bluetooth. Selecciona el ID del dispositivo en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="MeshWebBluetooth reference screenshot" width={1000} height="auto" /></p>

 Método 2: A través del puerto serie

    Elige el método de conexión serie. Abre el administrador de dispositivos para ver a qué puerto está conectado el dispositivo. Selecciona ese puerto en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="WebsiteSerialConnection reference screenshot" width={1000} height="auto" /></p>

    Tu dispositivo aparecerá en la lista. Haz clic para conectarlo. Si la conexión se establece correctamente, podrás ver el estado del dispositivo directamente en el sitio web.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="WebsiteConnectionSuccess reference screenshot" width={300} height="auto" /></p>

### Configurar GPS

Activa el GPS. Puedes ajustar el intervalo de actualización y el intervalo de difusión para obtener información de ubicación más actualizada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="MeshGPS reference screenshot" width={500} height="auto" /></p>

En iOS, activa `Accurate Location`. De lo contrario, la posición puede presentar desviaciones.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="IOSAccurateLocation reference screenshot" width={200} height="auto" /></p>

### Conexión de sensores

El conector Grove proporciona una alimentación conmutada de 5 V con una salida máxima del elevador de tensión de 200 mA. Utiliza un módulo cuyos niveles de alimentación y señal sean compatibles con esta interfaz; el nombre del chip del sensor por sí solo no garantiza la compatibilidad eléctrica. Consulta las [interfaces de hardware y la lista de pines](/es/wio_tracker_l1_1w_intro/#lista-de-pines) para conocer las conexiones de la placa.

1. Apaga el dispositivo y desconecta la alimentación externa antes de conectar un periférico.
2. Comprueba la tensión de alimentación, los niveles de señal, el orden de los pines y el consumo de corriente del módulo. Mantén la carga total de Grove dentro de los 200 mA.
3. Conecta el módulo y enciende el dispositivo. El firmware instalado debe habilitar la alimentación Grove y ser compatible con el periférico conectado.
4. Para un sensor ambiental, habilita la telemetría ambiental y comprueba que las lecturas aparezcan en la aplicación. Para un teclado CardKB, habilita la configuración de entrada correspondiente.

Los siguientes periféricos cuentan con controladores implementados en Meshtastic. Su funcionamiento en el dispositivo 1W sigue dependiendo del módulo exacto, el cableado, la alimentación Grove y el firmware instalado; cada combinación requiere una validación del hardware.

| Medición o entrada | Periférico | Requisito de configuración |
| --- | --- | --- |
| Presión | BMP085 | Módulo compatible y compatibilidad con telemetría ambiental |
| Temperatura | [MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html), PCT2075 | Módulo compatible y compatibilidad con telemetría ambiental |
| Temperatura y humedad | [SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html), SHTC3, [SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html), AHT10 | Módulo compatible y compatibilidad con telemetría ambiental |
| Temperatura, humedad y presión | [BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html) | Módulo compatible y compatibilidad con telemetría ambiental |
| Frecuencia cardíaca y SpO₂ | [MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html) | Requiere una compilación personalizada con telemetría de salud habilitada; está excluido de la compilación predeterminada del proyecto original |
| Entrada de teclado | CardKB | Requiere compatibilidad con la entrada CardKB; conéctalo antes de encender el dispositivo para que se detecte durante el arranque |

<Tabs>

<TabItem value="ios" label="iOS">

- Habilita la telemetría ambiental para un sensor ambiental compatible. Para mostrar sus lecturas en la pantalla OLED, habilita `On Screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="TelemetryIOS reference screenshot" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- Habilita la telemetría ambiental para un sensor ambiental compatible. Para mostrar sus lecturas en la pantalla OLED, habilita `On Screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="TelemetryAndroid reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

Con lecturas válidas del sensor y `On Screen` habilitado, la pantalla OLED puede mostrar la página de telemetría ambiental.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="Telemetryscreen reference screenshot" width={800} height="auto" /></p>

### Conexión de la pantalla

Utiliza la pantalla suministrada con tu dispositivo. Si necesitas una de repuesto, asegúrate de que la distribución de pines del FPC de 30 contactos, la tensión de alimentación y el controlador de pantalla sean compatibles con la placa y el firmware instalado. Confirma las especificaciones del repuesto antes de realizar el pedido; un conector coincidente por sí solo no garantiza la compatibilidad.

Apaga el dispositivo y desconecta la alimentación externa antes de conectar o desconectar la pantalla. Comprueba la orientación de los contactos del cable, inserta el FPC sin forzarlo y asegura el conector antes de encender el dispositivo. Consulta la [interfaz de pantalla y la lista de pines](/es/wio_tracker_l1_1w_intro/#lista-de-pines) para conocer las señales I2C de la pantalla OLED.

### Configurar el tono de llamada

Ve a `Settings` -> `Ringtone Config` e introduce la cadena RTTTL del tono que quieras utilizar para las notificaciones externas.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="T1000E20260410 reference screenshot" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="ringtonex1 reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: Obtención de objeto">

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

<TabItem value="18" label="CQ en código Morse">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

## Preguntas frecuentes

### Restricción de configuración de la potencia de transmisión del SX1262

:::caution Requisito para el desarrollo de firmware
Al desarrollar firmware para el Wio Tracker L1 1W, **no configures la potencia de transmisión del chip SX1262 en `14 dBm`**. Esta configuración puede provocar la saturación del amplificador de potencia (PA) interno o una caída de la tensión de alimentación.
:::

Esta restricción se aplica a la configuración de potencia del chip SX1262. No la confundas con la potencia de salida de RF del dispositivo 1W completo, como los niveles de `30 dBm` y `22 dBm` descritos a continuación.

### Reducción automática de la potencia de transmisión con batería baja

Cuando el nivel de batería mostrado alcanza aproximadamente el **30 %**, correspondiente a una tensión de batería de unos **3,512 V**, el dispositivo reduce automáticamente su potencia de transmisión de RF de **30 dBm a 22 dBm**.

Esta es una medida de protección por batería baja. Reduce la demanda de corriente durante la transmisión para evitar que la tensión de alimentación de la MCU caiga lo suficiente como para provocar un reinicio.

### Saltos en el porcentaje de batería durante la descarga

El porcentaje de batería mostrado puede variar bruscamente de forma temporal mientras la batería se descarga. En las pruebas, esto solo afectó al valor mostrado y a los registros; no se observó ningún otro comportamiento anómalo visible para el usuario.

La lectura de la batería vuelve a la normalidad por sí sola en **1–2 minutos**. Espera a que la lectura se estabilice antes de volver a comprobar el nivel de batería.

### El dispositivo se bloquea al seleccionar Delete All Chats

El bloqueo provocado por **Delete All Chats** es un error conocido de **Meshtastic 2.7**. Está corregido en **Meshtastic 2.8**.

Si encuentras este problema en la versión 2.7, actualiza a una **compilación de firmware de Meshtastic 2.8 compatible con 1W** siguiendo las instrucciones de [Flashear firmware](#flashear-firmware).

<div id="linux-recover-the-bootloader-via-serial-dfu" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}} />

### Dispositivo inutilizado y recuperación del gestor de arranque {#device-bricked--bootloader-installation}

Si el dispositivo deja de responder después de una actualización de firmware, la [guía oficial de recuperación de Wio Tracker L1](https://wiki.seeedstudio.com/es/get_started_with_meshtastic_wio_tracker_l1/#dispositivo-inutilizado--instalación-del-gestor-de-arranque) describe cómo restaurar el gestor de arranque a través del puerto serie USB (DFU serie) con `adafruit-nrfutil`. Sigue los pasos siguientes y selecciona tu sistema operativo en las pestañas. Consulta la nota de compatibilidad del paquete antes de continuar.

:::danger Mantén el USB conectado
Durante el flasheo, mantén conectado el cable de datos USB y **NO** interrumpas la alimentación, aunque cambie el número del puerto serie.
:::

**Paso 1: Preparar el paquete del gestor de arranque**

- Utiliza un ordenador con Windows, macOS o Linux, Python 3 y un cable de datos USB que sepas que funciona, no un cable solo de carga.
- Descarga el [ZIP del gestor de arranque enlazado en la guía oficial de L1](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip).
- **No extraigas el ZIP.** `adafruit-nrfutil` lo lee directamente; un archivo UF2 de aplicación no puede sustituirlo.

:::caution Comprueba el paquete para tu dispositivo 1W
La descarga oficial está publicada para **Wio Tracker L1 / L1 Pro**; la página enlazada no confirma explícitamente la variante **1W**. Confirma la compatibilidad con el [soporte de Seeed Studio](https://www.seeedstudio.com/contacts) antes de flashearlo en un dispositivo 1W. Si Seeed proporciona un ZIP diferente del gestor de arranque para 1W, utiliza ese nombre de archivo en los comandos siguientes.
:::

**Paso 2: Instalar adafruit-nrfutil**

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Comprueba que Python 3 y pip estén disponibles:

```text
python --version
python -m pip --version
```

Si falta pip, ejecuta primero `python -m ensurepip --upgrade`. Después, instala y verifica la herramienta:

```text
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

Si falta pip, ejecuta primero `python3 -m ensurepip --upgrade`.

</TabItem>

<TabItem value="linux" label="Linux">

En Ubuntu/Debian, utiliza pipx para evitar modificar el entorno de Python del sistema:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

En Fedora, utiliza `sudo dnf install pipx` en lugar de los dos comandos `apt`. Vuelve a abrir la terminal y verifica la instalación:

```bash
adafruit-nrfutil version
```

</TabItem>
</Tabs>

Utiliza `adafruit-nrfutil version`, **no** `adafruit-nrfutil --version`. La guía oficial indica que se probó la versión `0.5.3.post16`.

**Paso 3: Identificar el puerto serie**

Conecta el dispositivo y cierra los monitores serie, las herramientas de flasheo del navegador y otros programas que utilicen su puerto. Compara los puertos disponibles antes y después de conectar el dispositivo para identificarlo; los nombres siguientes son ejemplos.

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Abre **Device Manager → Ports (COM & LPT)** y busca el dispositivo, por ejemplo:

```text
USB Serial Device (COM43)
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
ls /dev/cu.*
```

El dispositivo suele aparecer como `/dev/cu.usbmodemXXXX`. Utiliza el puerto real que se muestra en tu ordenador.

</TabItem>

<TabItem value="linux" label="Linux">

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Compara la lista antes y después de conectar el dispositivo. Suele aparecer como `/dev/ttyACM0`, pero utiliza el puerto que realmente se muestra en tu ordenador. Comprueba sus permisos:

```bash
ls -l /dev/ttyACM0
```

En Ubuntu/Debian, si se deniega el acceso y el puerto pertenece a `dialout`, añade tu usuario a ese grupo:

```bash
sudo usermod -aG dialout "$USER"
```

Cierra sesión y vuelve a iniciarla para que el cambio surta efecto. Otras distribuciones pueden utilizar un grupo diferente para el acceso serie; comprueba la salida de `ls -l` y sigue las instrucciones de tu distribución. No ejecutes la herramienta de flasheo como root para eludir los permisos.

</TabItem>
</Tabs>

**Paso 4: Iniciar la actualización del gestor de arranque**

Abre una terminal en la carpeta que contiene el ZIP descargado o pasa su ruta completa a `--package`. Después de confirmar la compatibilidad del paquete en el paso 1, ejecuta el comando con tu puerto serie actual:

Si ya has entrado en modo DFU pulsando dos veces `Reset`, omite este comando y utiliza el comando del paso 5 en el puerto DFU actual **sin `--touch 1200`**.

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**Paso 5: Gestionar un cambio de puerto serie**

Si el paso 4 ya terminó con `Device programmed.`, continúa con el paso 6 sin volver a flashear.

`--touch 1200` solicita el modo DFU abriendo y cerrando el puerto a 1200 baudios. El dispositivo puede volver a conectarse en un puerto diferente, lo que provoca que el primer comando se detenga con `FileNotFoundError: could not open port ...`. Este error por sí solo **no** significa que el gestor de arranque se haya flasheado correctamente.

Mantén el USB conectado e identifica el nuevo puerto DFU antes de volver a intentarlo. Ejecuta la actualización en ese puerto **sin `--touch 1200`**:

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Actualiza **Device Manager → Ports (COM & LPT)**. Por ejemplo, si el puerto cambió de `COM43` a `COM45`, vuelve a intentarlo con:

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

Vuelve a listar los puertos:

```bash
ls /dev/cu.*
```

Sustituye `/dev/cu.usbmodemXXXX` a continuación por el puerto DFU actual:

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

Vuelve a listar los puertos:

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Por ejemplo, si el puerto DFU es ahora `/dev/ttyACM1`, vuelve a intentarlo con ese puerto y **omite `--touch 1200`**:

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM1 -b 115200 --singlebank
```

Sustituye `/dev/ttyACM1` por el puerto DFU real; el número es solo un ejemplo.

</TabItem>
</Tabs>

Si no aparece ningún puerto DFU, intenta [entrar en modo DFU manualmente](#no-se-puede-entrar-en-DFU--entrar-en-modo-DFU-manualmente).

**Paso 6: Confirmar que se completó correctamente**

Espera a que la herramienta termine correctamente y muestre:

```text
Device programmed.
```

A continuación debería aparecer una unidad UF2. Su nombre depende de la compilación del gestor de arranque; el ejemplo de Windows de la guía oficial muestra `XIAO-BOOT`. Ni el nombre de la unidad ni el contenido de `INFO_UF2.TXT` demuestran por sí solos que la actualización se haya realizado correctamente.

**Paso 7: Reinstalar el firmware de la aplicación**

La recuperación del gestor de arranque **no** reinstala Meshtastic. Sigue [Flashear firmware](#flashear-firmware) para instalar el firmware de la aplicación para **Wio Tracker L1 1W**, no la imagen de aplicación estándar de L1.

**Solución de problemas**

- `Command not found`: comprueba que el directorio de scripts de usuario de Python esté en tu PATH (`Scripts` en Windows o el directorio `bin` del usuario en macOS). En Linux, vuelve a abrir la terminal después de ejecutar `pipx ensurepath`.
- `Permission denied` o `Port busy`: cierra cualquier programa que esté usando el puerto serie del dispositivo. En Linux, comprueba también los permisos del puerto en el paso 3.
- El puerto desaparece después de `--touch 1200`: sigue el paso 5; no envíes repetidamente el comando al puerto anterior.
- No aparece ningún puerto serie DFU después de un reinicio manual con un cable y una fuente de alimentación que funcionan correctamente: este método requiere un cargador de arranque DFU serie funcional. Ponte en contacto con Seeed Studio para obtener instrucciones de recuperación específicas de la placa o de programación mediante SWD; DFU serie no puede restaurar un cargador de arranque borrado.

### No se puede entrar en DFU y entrada manual en modo DFU

Conecta el dispositivo a tu PC con un cable USB de datos y pulsa `Reset` dos veces. Comprueba si aparece una unidad DFU extraíble; el nombre de la unidad y la indicación LED dependen del cargador de arranque instalado. Si no aparece ninguna unidad, prueba con otro cable de datos o puerto USB y comprueba la fuente de alimentación. Un cable solo de carga no puede transferir firmware.

Para recuperar el cargador de arranque, identifica el puerto serie DFU y sigue el paso 5 de [Dispositivo inutilizado y recuperación del cargador de arranque](#dispositivo-inutilizado--instalación-del-cargador-de-arranque) para tu sistema operativo, **sin `--touch 1200`**, ya que el dispositivo ya está en modo DFU.

### Salir del modo DFU

Pulsa el botón `Reset` una vez para salir del modo DFU.

### No se puede comunicar en el canal principal

Si el dispositivo no puede comunicarse con los nodos cercanos ni enviar mensajes, comprueba primero que la región LoRa y la configuración predefinida del módem coincidan con las de los nodos cercanos. También debes comprobar si se ha cambiado la **PSK** predeterminada. Una PSK diferente en el canal principal impedirá que el dispositivo se comunique con otros nodos de ese canal.

La forma más sencilla de detectar este problema es mediante la aplicación móvil. Abre la aplicación, conéctate al dispositivo de destino y ve a `Settings` -> `Channels`. Selecciona el canal principal y comprueba el valor de **PSK**. Si es diferente del de los nodos cercanos, cámbialo para que coincida y guarda la configuración del canal.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solución**

Si no sabes con certeza qué ajustes se cambiaron, restaura la configuración predeterminada del dispositivo siguiendo la guía de [Restablecimiento de fábrica](#restablecimiento-de-fábrica). Si solo se cambió la PSK, vuelve a establecerla en `AQ==`.

### Apagado o reinicio inesperado

#### Descripción

- Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo.
- El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

Entre las posibles causas se incluyen una batería baja, una fuente de alimentación externa inestable, un cable USB defectuoso o un firmware que no corresponde al hardware de 1 W. No supongas que un reinicio durante el uso normal ha dañado permanentemente el dispositivo.

#### Solución de problemas

1. Carga la batería con la carga habilitada o comprueba la alimentación de 5 V del Dev Kit.
2. Prueba con un cable USB de datos y un puerto USB que funcionen correctamente.
3. Confirma que el firmware instalado esté destinado a la placa de 1 W.
4. Si el problema persiste, sigue [Flashear firmware](#flashear-firmware) para reinstalar un firmware compatible. Haz una copia de seguridad de la configuración antes de realizar cualquier borrado o restablecimiento de fábrica.

### Restablecimiento de fábrica

El restablecimiento de fábrica restaura la configuración predeterminada del dispositivo. Anota tu región, la configuración de los canales y cualquier otro ajuste personalizado antes de continuar.

- Utiliza primero la acción `Factory Reset` de la aplicación conectada. Si la aplicación no puede conectarse, utiliza un procedimiento de borrado o restablecimiento solo cuando esté documentado para el firmware compatible de 1 W y, a continuación, sigue [Flashear firmware](#flashear-firmware).

- Haz clic en el botón `Factory Reset` de la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Factory reference screenshot" width={400} height="auto" /></p>

### Fallan los mensajes directos

#### Restablecimiento de NodeDB

NodeDB es la base de datos local que almacena información sobre los nodos descubiertos en la red de malla actual. Si no puedes comunicarte con un nodo determinado, puede deberse a que NodeDB haya almacenado información desactualizada de ese nodo. Tendrás que actualizarla.

Abre la aplicación y conéctate al dispositivo de destino. Ve a **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDBmerge.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Intercambiar información de usuario

Cada nodo envía periódicamente su propia información, lo que permite que otros nodos de la malla lo «vean» y lo «reconozcan». Dos nodos deben intercambiar su información para poder comunicarse entre sí. Si no puedes enviar o recibir mensajes privados con otro nodo de la lista, puedes solicitar manualmente que intercambien información en la aplicación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerar la clave privada

Para los mensajes directos cifrados, los nodos intercambian claves públicas; las claves privadas deben permanecer en sus respectivos dispositivos y nunca deben compartirse. Comprueba primero la conectividad y actualiza la información de los nodos. Regenera la clave del nodo afectado solo si sospechas que hay una discrepancia de claves, ya que cambiarla requiere que los demás nodos conozcan la nueva clave pública. Consulta [Configuración de seguridad de Meshtastic](https://meshtastic.org/docs/configuration/radio/security/).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Guarda el cambio y reinicia si la aplicación te lo solicita.

:::note
Después de regenerar la clave, actualiza la entrada del nodo afectado en los demás dispositivos y vuelve a intercambiar la información de los nodos. Si queda una entrada antigua, elimínala o restablece NodeDB antes de volver a intentarlo.
:::

### Calidad de la señal

- **SNR** compara el nivel de la señal recibida con el nivel de ruido. LoRa puede recibir señales con una SNR negativa; el rango utilizable depende de la configuración predefinida del módem y del factor de dispersión.

- **RSSI** indica la intensidad de la señal recibida. Un valor menos negativo suele indicar una señal recibida más intensa, pero el RSSI por sí solo no determina si un enlace es fiable.

Compara la entrega de paquetes, la SNR y el RSSI usando la misma configuración predefinida del módem, en lugar de considerar un único umbral como prueba de éxito o fallo. Para mejorar la recepción, utiliza una antena correctamente adaptada en un lugar abierto, alejado de obstáculos e interferencias.

### ¿Por qué otros nodos pueden oír mi radio de 1 W cuando yo no puedo oírlos?

Un nodo de menor potencia puede recibir tu transmisión de 1 W aunque su respuesta sea demasiado débil para que tu radio la decodifique. Esto es un **enlace asimétrico**. Una mayor potencia de transmisión puede ampliar tu alcance de salida sin mejorar la sensibilidad de tu receptor. La interferencia cerca de tu receptor también puede enmascarar la respuesta.

1. Comprueba que ambas radios usen la misma región, la misma configuración predefinida del módem y la misma ranura de frecuencia. Para una prueba de canal, haz coincidir el nombre y la clave del canal.
2. En un área abierta y a corta distancia, envía por turnos unos cuantos mensajes numerados por ese canal. Comprueba qué números llegaron realmente a cada extremo. Un acuse de recibo de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección se vuelve poco fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos e inténtalo de nuevo.

### Antena compatible

Utiliza una antena LoRa que coincida con la frecuencia de funcionamiento y admita una potencia de entrada de RF de al menos 1 W.

### ¿Por qué aparece desplazada mi posición en otros nodos?

Cuando te conectas a tu Wio Tracker L1 1W mediante Bluetooth, la aplicación Meshtastic muestra la posición GPS del dispositivo con precisión completa. Los demás nodos ven la posición que tu dispositivo transmite en el canal. De forma predeterminada, **Position precision** del canal es de 13 bits (aproximadamente ±2,9 km), por lo que la posición compartida puede aparecer a cierta distancia de tu ubicación real.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location turned off with the precision slider set to ±2.9 km" width={300} height="auto" /></p>

Para compartir una posición con precisión completa:

1. En la aplicación Meshtastic, abre **Channels** y selecciona el canal que utilizas para compartir tu posición.
2. Activa **Precise location** para establecer la precisión de la posición en **32 bits**.
3. Repite el procedimiento en cada dispositivo cuya posición quieras compartir con precisión completa. Cada emisor controla la precisión de sus propias transmisiones.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location turned on for full-precision position sharing" width={300} height="auto" /></p>

Para aplicar la misma configuración con la CLI, utiliza el índice del canal que quieras configurar. Para el canal 0, ejecuta:

```shell
meshtastic --ch-set module_settings.position_precision 32 --ch-index 0
```

:::note
En la versión 2.8 del firmware y posteriores, los canales públicos (sin clave, con la clave predeterminada o con una clave de un solo byte) están limitados a 15 bits de precisión de posición (aproximadamente 729 m). Para compartir la posición con precisión completa, utiliza un canal privado con una clave aleatoria.
:::

## Recursos

- [Comparación de modelos y especificaciones de Wio Tracker L1 1W](/es/wio_tracker_l1_1w_intro/)
- [Lista de pines de Wio Tracker L1 1W](/es/wio_tracker_l1_1w_intro/#lista-de-pines)
- [Configuración de telemetría ambiental de Meshtastic](https://meshtastic.org/docs/configuration/module/telemetry/)
- [Configuración de LoRa de Meshtastic](https://meshtastic.org/docs/configuration/radio/lora/)
- [Soporte técnico de Seeed Studio](https://www.seeedstudio.com/contacts)

## Soporte técnico y debate sobre productos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
