---
description: Meshtastic basado en el kit XIAO ESP32S3 y Wio-SX1262
title: Primeros pasos con el kit XIAO ESP32-S3 y Wio-SX1262
image: https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/2.png
slug: /xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic
sidebar_position: 1
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2024-10-09'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/es/xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic/
---


[Meshtastic®](https://meshtastic.org/) es una red de malla descentralizada, de código abierto e independiente de la infraestructura, diseñada para funcionar en dispositivos asequibles y de bajo consumo. Seeed Studio ofrece una amplia gama de dispositivos Meshtastic listos para usar, tanto para aficionados como para usuarios industriales. El kit XIAO ESP32S3 y Wio-SX1262 es una solución flexible para desarrolladores y creadores de Meshtastic.
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora </font></span></strong>
    </a>
</div>

## Descripción general

![imagen principal](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_kit_hero.jpg)

### Características

- Microcontrolador versátil: ESP32-S3R8 de doble núcleo Xtensa LX7 de hasta 240 MHz, 8 MB de memoria flash + 8 MB de PSRAM; Wi-Fi de 2,4 GHz + BLE 5.0; Arduino / MicroPython.
- LoRa potente: Semtech SX1262, 862–930 MHz, conectado mediante B2B (SPI).
- Conectividad inalámbrica dual: Wi-Fi + BLE + LoRa.
- Compacto: formato XIAO, dimensiones de 21 × 17,8 mm.
- Alimentación: USB-C de 5 V; gestión integrada de carga de baterías de iones de litio de 3,7 V.

### Especificaciones

| Elemento | Valor |
| ---- | ---- |
| MCU | ESP32-S3R8, doble núcleo Xtensa LX7, hasta 240 MHz |
| LoRa | Semtech SX1262, 862–930 MHz |
| Conectividad inalámbrica | Wi-Fi de 2,4 GHz + Bluetooth 5.0 |
| Interfaz | ESP32-S3: UART/I2C/SPI/GPIO + B2B; Wio-SX1262: SPI |
| Alimentación | Tipo C de 5 V; BAT de iones de litio de 3,7 V nominales (4,2 V con carga completa); para la corriente de carga, consulta la [wiki de XIAO ESP32-S3](https://wiki.seeedstudio.com/es/xiao_esp32s3_getting_started/) |
| Temperatura de funcionamiento | -20 °C ~ 65 °C |
| Dimensiones | 21 × 17,8 mm (formato XIAO) |

### Distribución de pines

Consulta la [distribución interactiva de pines](https://www.seeedstudio.com/xiao-series-page/playground/pinout/), el mapa de pines B2B en «Conexión a SX-1262» y la hoja de distribución de pines en Recursos.

## Flashear el firmware

:::note
Si compraste el kit XIAO ESP32S3 y Wio-SX1262 antes del **24 de octubre de 2024**, flashea el firmware en tu dispositivo siguiendo este tutorial paso a paso. Los kits comprados a partir del 24 de octubre de 2024 se envían con el firmware de Meshtastic preinstalado y funcionan de inmediato. Este kit no admite actualizaciones OTA (inalámbricas). Actualiza el firmware mediante Meshtastic Web Flasher o mediante flasheo por puerto serie.
:::

**Paso 1**: Primero, abre un navegador y visita https://flasher.meshtastic.org/#. Se requiere el navegador Chrome o Edge.

**Paso 2**: A continuación, utiliza un cable USB adecuado para conectar el dispositivo al PC. Si no se detecta el dispositivo, desconecta el cable USB, **mantén pulsado el botón BOOT** y vuelve a conectar el cable USB mientras mantienes pulsado BOOT.

**Paso 3**: Sigue las instrucciones proporcionadas a continuación para realizar las operaciones de flasheo. Selecciona "**Seeed Xiao ESP32-S3**" como dispositivo y **la versión más reciente** como firmware; después, haz clic en "**Flash**". No olvides marcar "**Full Erase and Install**" si deseas sobrescribir el firmware anterior.

:::caution
"Full Erase and Install" borra toda la configuración del nodo (canales, claves y región). Exporta primero tu configuración si deseas conservarla; utiliza el borrado completo solo para una instalación limpia o para solucionar problemas.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## Descripción general del software

Meshtastic ofrece software para varias plataformas, entre ellas una aplicación para Android, una aplicación para Apple y un cliente web. También ofrece una CLI de Python, Linux Native y métodos de integración para desarrolladores.

Para obtener información específica, consulta [el sitio web oficial de Meshtastic](https://meshtastic.org/docs/software/).

- [Aplicación para Android](https://meshtastic.org/docs/category/android-app/): La aplicación para Android está disponible en el repositorio F-Droid y en Google Play Store. Permite conectar tu teléfono Android al dispositivo Meshtastic mediante Bluetooth, Wi-Fi (si están en la misma red) o USB On-The-Go (OTG).
- [Aplicación para Apple](https://meshtastic.org/docs/category/apple-apps/): Está disponible en la tienda de aplicaciones. De forma predeterminada, la aplicación Meshtastic para iOS admite el uso de Apple Maps sin conexión de forma nativa.
- [Cliente web](https://meshtastic.org/docs/software/web-client/): Meshtastic Web es un cliente de Meshtastic que se ejecuta directamente en tu navegador.
- [CLI de Python](https://meshtastic.org/docs/software/python/cli/): El paquete pip de Python instala un ejecutable de línea de comandos llamado "meshtastic", que muestra los paquetes enviados por la red en formato JSON y permite ver la información de depuración serie de los dispositivos Meshtastic.
- [Linux Native](https://meshtastic.org/docs/software/linux-native/): El software del dispositivo también puede ejecutarse de forma nativa en una máquina Linux gracias al entorno Portduino.
- [Integraciones de Meshtastic](https://meshtastic.org/docs/software/integrations/): El ecosistema de Meshtastic es muy extensible y permite integrarlo fácilmente con diversos productos y proyectos de software existentes.

## Conexión del dispositivo

Antes de usar Meshtastic, es necesario conectar el dispositivo. Hay dos métodos de conexión. El primero consiste en utilizar una placa de expansión, que mostrará la información correspondiente en la pantalla. Después, se puede realizar la configuración en la plataforma correspondiente según la información mostrada. El segundo consiste en conectar el XIAO y el módulo Wio-SX1262, y utilizar una herramienta de puerto serie para obtener el ID y la contraseña del nodo.

### Conexión mediante Bluetooth (sin placa de expansión)

**Paso 1**: Alimenta el dispositivo mediante USB o una batería.

**Paso 2**: Abre la aplicación Meshtastic y pulsa "+" para buscar dispositivos cercanos.

**Paso 3**: Selecciona el dispositivo llamado Meshtastic_xxxx (los últimos 4 dígitos de nodenum).

**Paso 4**: Introduce el PIN de emparejamiento Bluetooth (123456 de forma predeterminada).

**Paso 5**: Configura la región LoRa; el dispositivo se reiniciará y se unirá a la red de malla.

### Configurar la región LoRa

|**Código de región**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: |
|US|902.0–928.0|100|30|
|EU_868|869.4–869.65|10|27|

Consulta [Región LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa.

:::note
EU_868 cumple un ciclo de trabajo del 10 % por hora (en una ventana móvil de 1 hora); el dispositivo deja de transmitir cuando alcanza ese límite.
:::

### Conexión a una batería

El XIAO ESP32S3 tiene un chip de gestión de energía integrado que permite alimentar el XIAO ESP32S3 de forma independiente mediante una batería o cargar la batería a través del puerto USB del XIAO ESP32S3.

Si deseas conectar una batería al XIAO, te recomendamos adquirir una batería recargable de `3.7V lithium` de calidad y con `protection circuit`. Al soldar la batería, ten cuidado de distinguir entre los terminales positivo y negativo. El terminal negativo de la alimentación debe estar en el lado más cercano al puerto USB, y el terminal positivo en el lado más alejado del puerto USB.

:::note
El XIAO ESP32-S3 no tiene un GPIO en la línea de detección de la batería, por lo que Meshtastic no puede medir el voltaje ni el nivel de la batería en este kit. Con USB muestra "Plugged in"; con batería, el nivel puede ser desconocido o inexacto. (El kit nRF52840 puede leer el voltaje de la batería).
:::



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### Conexión a una placa de expansión

Después de flashear el firmware y descargar la aplicación Meshtastic, una placa de expansión puede ser una buena herramienta para la conexión y para aplicaciones adicionales, como añadir fácilmente sensores y módulos Grove.

**Paso 1**: Asegúrate de que el dispositivo que deseas conectar esté encendido y en modo detectable. Abre también la aplicación Meshtastic en tu teléfono móvil.

**Paso 2**: En la aplicación Meshtastic hay un icono "+" en la esquina inferior derecha. Púlsalo para que la aplicación comience a buscar dispositivos cercanos disponibles para conectarse. Después, selecciona el ID del dispositivo correspondiente que aparece en la pantalla OLED.

**Paso 3**: Una vez seleccionado el dispositivo correcto, introduce el código que aparece en la pantalla OLED. Pulsa el botón para cambiar de pantalla.

**Funciones del botón:**

- Pulsa una vez para cambiar de pantalla.
- Pulsa dos veces para transmitir.
- Pulsa tres veces para cambiar el modo GPS.

**Paso 4**: Configura la región LoRa y el dispositivo se reiniciará.

**Paso 5**: Una vez finalizado el reinicio, puedes comprobar el estado del dispositivo en la aplicación Meshtastic y en la pantalla OLED.

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/dzqx32lBJso" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Herramienta de puerto serie

Selecciona la herramienta de depuración de puerto serie que prefieras. El siguiente ejemplo utiliza Comtool en macOS; cualquier terminal serie sirve. Selecciona la conexión **serie**, elige **el puerto correspondiente**, configura la velocidad en baudios en **115200** y activa **RTS y DTR**. Abre la conexión y podrás ver los datos de conexión.
Busca "**nodenum**" para encontrar el ID del nodo correspondiente. El **PIN de emparejamiento Bluetooth predeterminado es 123456**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
Los últimos cuatro dígitos de nodenum son el ID del dispositivo detectado por la aplicación Meshtastic. Por ejemplo, "nodenum 0x9e20d02c" corresponde a "Meshtastic_d02c" en Meshtastic.
:::


### Conexión a SX-1262

El SX-1262 se puede conectar al Xiao ESP32-S3 mediante la interfaz B2B. El SX-1262 utiliza SPI para comunicarse con el Xiao ESP32-S3.

El siguiente diagrama muestra la asignación de pines B2B entre XIAO ESP32S3 y Wio-SX1262.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>

Conecta la antena LoRa IPEX FPC incluida al conector IPEX del Wio-SX1262 antes del primer uso. No transmitas sin una antena conectada.

:::warning
El Wio-SX1262 compatible con ESP32-S3 solo se vende como parte de este kit. El [Wio-SX1262 para XIAO](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html), que se vende por separado, utiliza la configuración de pines del nRF52840 y no es compatible con el firmware Meshtastic/MeshCore para ESP32-S3.
:::
## Comunicación con Wio Tracker T1000-E

**Paso 1**. Conecta el Wio Tracker T1000-E siguiendo la [wiki](https://wiki.seeedstudio.com/es/sensecap_t1000_e/#primeros-pasos-1).

**Paso 2**. Asegúrate de que los siguientes ajustes coincidan con la configuración de tu XIAO ESP32S3 para Meshtastic.

1. Activación y configuración de los dispositivos

- Asegúrate de que ambos dispositivos estén encendidos y funcionen con normalidad.
- La función de comunicación inalámbrica de los dispositivos (como Bluetooth, LoRa, etc.) debe estar habilitada. Comprueba los ajustes correspondientes para asegurarte de que no esté desactivada o restringida accidentalmente.

2. Distancia e intensidad de la señal

- La distancia entre los dos dispositivos no debe ser excesiva. Con la antena IPEX de 2 dBi incluida, el alcance típico de LoRa es de 2 a 5 km en espacios abiertos y con línea de visión directa. El alcance real varía según el entorno, la ubicación de la antena y los ajustes de radio.

3. Configuración de red

- Asegúrate de que los dispositivos tengan el mismo modo de red o la misma configuración de canal. Puedes establecer fácilmente la misma 'lora region' y el mismo 'Modem preset' mediante la aplicación Meshtastic.
- Mismo canal: ambos dispositivos deben compartir el mismo canal (el predeterminado LongFast, o un nombre de canal y una PSK idénticos).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**Paso 3**. Comunícate con Wio Tracker T1000-E

Una vez conectado, puedes empezar a enviar y recibir mensajes a través de la red Meshtastic. Los mensajes pueden ser de texto o admitir funciones adicionales según las capacidades de los dispositivos y de la aplicación. También puedes supervisar la actividad de la red y ver qué dispositivos están conectados y activos en ese momento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Conexión de sensores

En la aplicación Meshtastic, el kit Wio-SX1262 con XIAO ESP32S3 admite una amplia variedad de sensores. Cuando se utiliza junto con la placa de expansión XIAO, admite numerosos sensores Grove; consulta la lista [aquí](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10). Además, al combinarlo con el módulo adicional GNSS, forma uno de los módulos Meshtastic más pequeños con funcionalidad GPS.

### Sensor de temperatura y humedad

<div class="table-center">
  <table align="center">
    <tr>
      <th>Sensor de temperatura y humedad DHT20</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Temperature-Humidity-Sensor/Tem-humidity-sensor1.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

**Paso 1**: Conecta el sensor Grove DHT20 a la placa de expansión XIAO

**Paso 2**: En la aplicación Meshtastic, abre Module Configuration → Telemetry y habilita Environment Metrics. El Grove DHT20 (compatible con AHT20, dirección I²C 0x38) se detecta automáticamente al iniciar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### Sensor GNSS (L76K)

El [módulo GNSS L76K para XIAO](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html) añade posicionamiento GPS / BeiDou / GLONASS / QZSS.

![apilamiento](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_l76k_stack.jpg)

**Preparación del hardware**

1. Suelda los conectores hembra al módulo L76K (si no vienen soldados).
2. Conecta la antena GNSS activa incluida al conector U.FL del L76K.
3. Apila el L76K con el kit XIAO ESP32-S3 + Wio-SX1262, alineando el pin 1 y la orientación del USB.

:::caution
Presta especial atención a la orientación de instalación. NO conectes el L76K al revés, ya que podrías quemar el módulo o el XIAO.
:::

**Habilitar GPS**

4. En la aplicación o el cliente web de Meshtastic: Device configuration → Position → establece GPS Mode = ENABLED (opcionalmente, configura Update Interval).

![posición](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_position_gps_enabled.jpg)

**Verificar la posición**

5. Coloca el dispositivo al aire libre o cerca de una ventana con una vista despejada del cielo; espera unos 30 s para un arranque en frío; mantén la antena cerámica orientada hacia arriba.
6. Comprueba la posición indicada en la aplicación o el cliente web (Nodes → nodo → Position, o la vista Map).

![nodo](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_node_details.jpg)

![nodos](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_nodes_list.jpg)

![mapa](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_map_position.jpg)

:::note
En el kit ESP32-S3, el L76K utiliza UART (RX GPIO44 / TX GPIO43).
:::

## Configuración inicial

:::note
Para obtener más información, consulta [Meshtastic](https://meshtastic.org/docs).
:::

### Configuración de radio

El firmware de Meshtastic tiene varias secciones de configuración, que se dividen para poder enviarlas como pequeños mensajes de administración a través de la red de malla.

| Nombre | Descripción |
| ---- | ---- |
| [Bluetooth](https://meshtastic.org/docs/configuration/radio/bluetooth/) | Las opciones de configuración de Bluetooth son: Enabled, Pairing Mode y Fixed PIN. |
| [Canales](https://meshtastic.org/docs/configuration/radio/channels/) | Las opciones de configuración de canales son: Index, Role y Settings. |
| [Dispositivo](https://meshtastic.org/docs/configuration/radio/device/) | Las opciones de configuración del dispositivo son: Device Role, Serial Output, Debug Log y Factory Reset. |
| [Pantalla](https://meshtastic.org/docs/configuration/radio/display/) | Las opciones de configuración de pantalla son: Screen On Duration, Auto Carousel Interval, Always Point North y GPS Format. |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | Las opciones de configuración de LoRa son: Region, Modem Preset, Max Hops, Transmit Power, Bandwidth, Spread Factor, Coding Rate, Frequency Offset, Transmit Disabled e Ignore Incoming Array. |
| [Red](https://meshtastic.org/docs/configuration/radio/network/) | Las opciones de configuración de red son: WiFi Enabled, WiFi SSID, WiFi PSK, WiFi Mode y NTP Server. |
| [Posición](https://meshtastic.org/docs/configuration/radio/position/) | Las opciones de configuración de posición son: GPS Enabled, GPS Update Interval, GPS Attempt Time, Fixed Position, Smart Broadcast, Broadcast Interval y Position Packet Flags. |
| [Alimentación](https://meshtastic.org/docs/configuration/radio/power/) | Las opciones de configuración de alimentación son: Charge Current, Power Saving, Shutdown after losing power, ADC Multiplier Override, Wait Bluetooth Interval, Light Sleep Interval y Minimum Wake Interval. |
| [Usuario](https://meshtastic.org/docs/configuration/radio/user/) | Las opciones de configuración de usuario son: Long Name, Short Name e Is Licensed. |

### Configuración de módulos

Los módulos están incluidos en el firmware y permiten a los usuarios ampliar la funcionalidad de su red de malla o dispositivo.

| Nombre | Descripción |
| ---- | ---- |
| [Iluminación ambiental](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | Ajusta el brillo de los LED RGB I2C NCP5623. |
| [Audio](https://meshtastic.org/docs/configuration/module/audio/) | Habilita la compatibilidad con comunicaciones de voz Codec2 en determinados dispositivos. |
| [Mensaje predefinido](https://meshtastic.org/docs/configuration/module/canned-message/) | Configura varios mensajes predefinidos para enviarlos directamente desde el dispositivo mediante un dispositivo de entrada, como un codificador rotatorio. |
| [Sensor de detección](https://meshtastic.org/docs/configuration/module/detection-sensor/) | Configura un pin GPIO para supervisar un estado alto o bajo específico y enviar alertas de texto. |
| [Notificación externa](https://meshtastic.org/docs/configuration/module/external-notification/) | Los mensajes entrantes pueden generar alertas mediante circuitos conectados al dispositivo (LED, zumbadores, etc.). |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | Reenvía paquetes a un servidor MQTT. Esto permite a los usuarios de la red de malla local comunicarse con usuarios de otra red de malla a través de Internet. |
| [Información de vecinos](https://meshtastic.org/docs/configuration/module/neighbor-info/)| Envía a la red de malla información sobre los vecinos a 0 saltos. |
| [Paxcounter](https://meshtastic.org/docs/configuration/module/paxcounter/) | Cuenta el número de dispositivos BLE y WiFi que pasan cerca de un nodo. |
| [Prueba de alcance](https://meshtastic.org/docs/configuration/module/range-test/) | Envía mensajes con la ubicación GPS a intervalos para probar la distancia a la que pueden comunicarse tus dispositivos. Requiere al menos un dispositivo configurado como emisor y otro como receptor. Los receptores registrarán todos los mensajes entrantes en un archivo CSV. |
| [Hardware remoto](https://meshtastic.org/docs/configuration/module/remote-hardware/) | Establece y lee el estado de un GPIO de forma remota a través de la red de malla. |
| [Módulo serie](https://meshtastic.org/docs/configuration/module/serial/) | Envía mensajes a través de la red de malla mediante cadenas enviadas por un puerto serie. |
| [Almacenamiento y reenvío](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | Almacena mensajes en un dispositivo para entregarlos cuando los clientes desconectados vuelvan a unirse a la red de malla. |
| [Telemetría](https://meshtastic.org/docs/configuration/module/telemetry/) | Conecta sensores al dispositivo y transmite sus lecturas a la red de malla a intervalos regulares. |
| [Trazado de ruta](https://meshtastic.org/docs/configuration/module/traceroute/) | Rastrea qué nodos se utilizan para transmitir un mensaje mediante saltos hasta un destino determinado. |
## Preguntas frecuentes y solución de problemas

### ¿No se detecta el dispositivo o no se puede entrar en modo de flasheo?

ESP32-S3: desconecta el USB, mantén pulsado BOOT y vuelve a conectarlo. nRF52840: pulsa dos veces RST para montar la unidad UF2 XIAO-xxx.

### ¿Bluetooth no se empareja o solicita un PIN?

El PIN de emparejamiento predeterminado es 123456; asegúrate de que BLE esté activado, olvida el dispositivo y vuelve a emparejarlo.

### ¿No se obtiene una señal GPS o falta la posición?

Comprueba que la antena GNSS esté conectada y que el módulo no esté conectado al revés; establece GPS Mode = ENABLED; sal al exterior con vista despejada del cielo; espera unos 30 s para el arranque en frío.

### ¿La batería muestra "Plugged in" o un nivel incorrecto?

Cuando está conectado por USB, la aplicación muestra "Plugged in". El ESP32-S3 no tiene un ADC para la batería, por lo que el nivel de batería es desconocido o impreciso; el kit nRF52840 puede leer el voltaje de la batería.

### ¿El dispositivo no transmite o no puede comunicarse con otros nodos?

Configura primero la región LoRa; usa el mismo canal y ajuste preestablecido del módem que los demás nodos; mantén conectada la antena LoRa.

### ¿Por qué los mensajes llegan solo en una dirección?

Si recibes con regularidad mensajes de otro nodo, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede alcanzarte aunque tu respuesta sea demasiado débil para que él la reciba. La interferencia cerca de ese nodo también puede enmascarar tu respuesta. Un solo mensaje perdido no indica por sí solo un fallo de hardware.

1. Comprueba que ambas radios usen la misma región, la misma configuración predefinida del módem y la misma ranura de frecuencia. Para una prueba de canal, haz coincidir el nombre y la clave del canal.
2. En un área abierta y a corta distancia, envía por turnos unos cuantos mensajes numerados por ese canal. Comprueba qué números llegaron realmente a cada extremo. Un acuse de recibo de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección se vuelve poco fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos e inténtalo de nuevo.

### ¿Desaparecieron los ajustes o canales después del flasheo?

"Full Erase and Install" borra toda la configuración del nodo; expórtala antes del flasheo y vuelve a importarla después.

### ¿Cómo actualizar el firmware?

ESP32-S3: Web Flasher / conexión serie (sin OTA). nRF52840: arrastrar y soltar UF2 / Web Flasher; recupera un dispositivo que no arranca pulsando dos veces RST y arrastrando un archivo .uf2 nuevo.

## Recursos
- **[PDF]**[Diagrama esquemático del SX1262 compatible con Xiao ESP32-S3](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Hoja de datos del módulo Wio-SX1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[Archivo 3D de Wio-SX1262 para XIAO](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
- **[PDF]** [Esquema de Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_SCH_v1.2.pdf)
- [Biblioteca KiCad del kit XIAO ESP32S3](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20Wio%20SX1262%20for%20XIAO%20ESP32S3)
- **[STEP]** [Modelo 3D de Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip)
- **[ZIP]** [Bibliotecas Eagle de Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_SCH&PCB_230327.zip)
- **[DXF]** [Dimensiones de Seeed Studio XIAO ESP32S3 en DXF](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf)
- **[LBR]** [Huella de Eagle de Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed-Studio-XIAO-ESP32S3-footprint-eagle.lbr)
- **[ZIP]** [Firmware de fábrica de Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip)
- **[XLSX]** [Hoja de distribución de pines de Seeed Studio XIAO ESP32S3](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx)
- 🔗 **[Kicad]** [Huella de Seeed Studio XIAO ESP32S3](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- [Archivo 3D de la carcasa](https://www.thingiverse.com/thing:6888371)
## Recursos del curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Libro electrónico]** [XIAO: Gran potencia, placa pequeña: domina Arduino y TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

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
