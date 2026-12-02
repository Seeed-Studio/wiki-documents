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
## Flashear el firmware

:::note
Si compraste el kit XIAO ESP32S3 y Wio-SX1262 antes del **24 de octubre de 2024**, flashea el firmware en tu dispositivo siguiendo este tutorial paso a paso. Este kit no admite actualizaciones OTA (inalámbricas). Actualiza el firmware mediante Meshtastic Web Flasher o por flasheo serie.
:::

**Paso 1**: Primero, abre un navegador y visita https://flasher.meshtastic.org/#. Se requiere el navegador Chrome o Edge.

**Paso 2**: A continuación, utiliza un cable USB adecuado para conectar el dispositivo al PC. Es posible que debas apagarlo y luego **mantener pulsado el botón BOOT** mientras conectas el cable USB.

**Paso 3**: Sigue las instrucciones proporcionadas para realizar las siguientes operaciones de flasheo. Selecciona "**Seeed Xiao ESP32-S3**" como dispositivo y la versión **más reciente** como firmware; después, haz clic en "**Flash**". No olvides marcar "**Full Erase and Install**" si deseas sobrescribir el firmware anterior.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## Descripción general del software

Meshtastic ofrece software para varias plataformas, entre ellas una aplicación para Android, una aplicación para Apple y un cliente web. También proporciona una CLI de Python, una versión nativa para Linux y métodos de integración para desarrolladores.

Para obtener información específica, consulta [el sitio web oficial de Meshtastic](https://meshtastic.org/docs/software/).

- [Aplicación para Android](https://meshtastic.org/docs/category/android-app/): La aplicación para Android está disponible en el repositorio F-Droid y en Google Play Store. Permite conectar tu teléfono Android al dispositivo Meshtastic mediante Bluetooth, Wi-Fi (si están en la misma red) o USB On-The-Go (OTG).
- [Aplicación para Apple](https://meshtastic.org/docs/category/apple-apps/): Está disponible en la App Store. De forma predeterminada, la aplicación Meshtastic para iOS admite el uso de Apple Maps sin conexión de forma nativa.
- [Cliente web](https://meshtastic.org/docs/software/web-client/): Meshtastic Web es un cliente de Meshtastic que se ejecuta directamente en tu navegador.
- [CLI de Python](https://meshtastic.org/docs/software/python/cli/): El paquete pip de Python instala un ejecutable de línea de comandos llamado "meshtastic", que muestra los paquetes enviados por la red en formato JSON y permite ver la información de depuración serie de los dispositivos Meshtastic.
- [Linux nativo](https://meshtastic.org/docs/software/linux-native/): El software del dispositivo también puede ejecutarse de forma nativa en una máquina Linux gracias al framework Portduino.
- [Integraciones de Meshtastic](https://meshtastic.org/docs/software/integrations/): El ecosistema Meshtastic es altamente extensible y permite integrarse fácilmente con diversos productos y proyectos de software existentes.

## Conexión del dispositivo

Antes de usar Meshtastic, es necesario conectar el dispositivo. Hay dos métodos de conexión. El primero consiste en utilizar una placa de expansión, que mostrará la información correspondiente en la pantalla. Después, se puede realizar la configuración en la plataforma correspondiente según la información mostrada. El segundo consiste en conectar el XIAO y el módulo Wio-SX1262 y utilizar una herramienta de puerto serie para obtener el ID del nodo y la contraseña.

### Conexión a la batería

El XIAO ESP32S3 incorpora un chip de gestión de energía que permite alimentarlo de forma independiente mediante una batería o cargar la batería a través de su puerto USB.

Si deseas conectar una batería al XIAO, te recomendamos adquirir una batería recargable de `3.7V lithium` de calidad con `protection circuit`. Al soldar la batería, ten cuidado de distinguir entre los terminales positivo y negativo. El terminal negativo de la alimentación debe estar en el lado más cercano al puerto USB y el positivo, en el lado más alejado.



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### Conexión a la placa de expansión

Después de flashear el firmware y descargar la aplicación Meshtastic, la placa de expansión es una buena herramienta para la conexión y para aplicaciones adicionales, como añadir fácilmente sensores y módulos Grove.

**Paso 1**: Asegúrate de que el dispositivo que deseas conectar esté encendido y en modo detectable. Abre la aplicación Meshtastic en tu teléfono móvil.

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

Selecciona la herramienta de depuración de puerto serie que prefieras. A continuación, usaré Comtool en Mac como ejemplo. Selecciona la conexión **serie**, elige **el puerto correspondiente**, configura la velocidad en baudios en **115200** y activa **RTS y DTR**. Abre la conexión y podrás ver los datos de conexión.
Busca "**nodenum**" para encontrar el ID del nodo correspondiente. Su **contraseña predeterminada es 123456**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
Los últimos cuatro dígitos de nodenum son el ID del dispositivo detectado por la aplicación Meshtastic. Por ejemplo, "nodenum 0x9e20d02c" corresponde a "Meshtastic_d02c" en Meshtastic.
:::


### Conexión al SX-1262

El SX-1262 se puede conectar al Xiao ESP32-S3 mediante la interfaz B2B. El SX-1262 utiliza SPI para comunicarse con el Xiao ESP32-S3.

El siguiente diagrama muestra la asignación de pines B2B entre el XIAO ESP32S3 y el Wio-SX1262.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>
:::warning
El SX-1262 compatible solo se puede adquirir como parte del kit.
:::
## Comunicación con Wio Tracker T1000-E

**Paso 1**. Conecta el Wio Tracker T1000-E siguiendo la [wiki](https://wiki.seeedstudio.com/es/sensecap_t1000_e/#primeros-pasos-1).

**Paso 2**. Asegúrate de que los siguientes ajustes coincidan con la configuración de tu XIAO ESP32S3 para Meshtastic.

1. Activación y configuración del dispositivo

- Asegúrate de que ambos dispositivos estén encendidos y funcionen con normalidad.
- La función de comunicación inalámbrica del dispositivo, como Bluetooth o LoRa, debe estar activada. Comprueba los ajustes correspondientes para asegurarte de que no esté desactivada o restringida accidentalmente.

2. Distancia e intensidad de la señal

- La distancia entre los dos dispositivos no debe ser excesiva. Según las pruebas iniciales, la distancia de comunicación del XIAO ESP32S3 para Meshtastic con una antena IPEX de 2 dBi supera los 2,5 km. En general, en un entorno más abierto puede superar los 20 km.

3. Configuración de red

- Asegúrate de que los dispositivos tengan el mismo modo de red o la misma configuración de canal. Puedes establecer fácilmente los mismos valores de 'lora region' y 'Modem preset' mediante la aplicación Meshtastic.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**Paso 3**. Comunícate con Wio Tracker T1000-E

Una vez conectado, puedes empezar a enviar y recibir mensajes a través de la red Meshtastic. Los mensajes pueden ser de texto o admitir funciones adicionales según las capacidades de los dispositivos y de la aplicación. También puedes supervisar la actividad de la red y ver qué dispositivos están conectados y activos en ese momento.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Conexión de sensores

En la aplicación Meshtastic, el kit Wio-SX1262 con XIAO ESP32S3 admite una amplia variedad de sensores. Cuando se utiliza junto con la placa de expansión XIAO, puede admitir numerosos sensores Grove; consulta [aquí](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10). Además, al combinarlo con el módulo adicional GNSS, forma el módulo más pequeño de Meshtastic con funcionalidad GPS.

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

**Paso 1**: Conecta el sensor Grove DHT20 de la placa de expansión XIAO

**Paso 2**: En la aplicación Meshtastic, abre Module Configuration → Telemetry y activa Environment Metrics. El Grove DHT20 (compatible con AHT20, dirección I²C 0x38) se detecta automáticamente al iniciar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### Sensor GNSS

<div class="table-center">
  <table align="center">
    <tr>
      <th>Módulo GNSS L76K para XIAO</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO-Expansion-Board/GPS_Module/L76K/1-L76K-GNSS-Module-for-Seeed-Studio-XIAO-45font.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## Configuración inicial

:::note
Para obtener más detalles, consulta [Meshtastic](https://meshtastic.org/docs).
:::

### Configuración de radio

El firmware de Meshtastic tiene varias secciones de configuración, que se dividen para poder enviarlas como pequeños mensajes de administración a través de la red de malla.

| Nombre | Descripción |
| ---- | ---- |
| [Bluetooth](https://meshtastic.org/docs/configuration/radio/bluetooth/) | Las opciones de configuración de Bluetooth son: activación, modo de emparejamiento y PIN fijo. |
| [Canales](https://meshtastic.org/docs/configuration/radio/channels/) | Las opciones de configuración de canales son: índice, función y ajustes. |
| [Dispositivo](https://meshtastic.org/docs/configuration/radio/device/) | Las opciones de configuración del dispositivo son: función del dispositivo, salida serie, registro de depuración y restablecimiento de fábrica. |
| [Pantalla](https://meshtastic.org/docs/configuration/radio/display/) | Las opciones de configuración de la pantalla son: duración de encendido de la pantalla, intervalo de carrusel automático, orientación permanente hacia el norte y formato GPS. |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | Las opciones de configuración de LoRa son: región, preajuste del módem, saltos máximos, potencia de transmisión, ancho de banda, factor de dispersión, tasa de codificación, desplazamiento de frecuencia, transmisión desactivada y lista de elementos entrantes que se deben ignorar. |
| [Red](https://meshtastic.org/docs/configuration/radio/network/) | Las opciones de configuración de red son: activación de WiFi, SSID de WiFi, PSK de WiFi, modo WiFi y servidor NTP. |
| [Posición](https://meshtastic.org/docs/configuration/radio/position/) | Las opciones de configuración de posición son: activación de GPS, intervalo de actualización de GPS, tiempo de intento de GPS, posición fija, difusión inteligente, intervalo de difusión e indicadores de paquetes de posición. |
| [Alimentación](https://meshtastic.org/docs/configuration/radio/power/) | Las opciones de configuración de alimentación son: corriente de carga, ahorro de energía, apagado tras la pérdida de alimentación, anulación del multiplicador ADC, intervalo de espera de Bluetooth, intervalo de suspensión ligera e intervalo mínimo de activación. |
| [Usuario](https://meshtastic.org/docs/configuration/radio/user/) | Las opciones de configuración de usuario son: nombre largo, nombre corto y si tiene licencia. |

### Configuración de módulos

Los módulos están incluidos en el firmware y permiten a los usuarios ampliar las funciones de su red de malla o dispositivo.

| Nombre | Descripción |
| ---- | ---- |
| [Iluminación ambiental](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | Ajusta el brillo de los LED RGB I2C NCP5623. |
| [Audio](https://meshtastic.org/docs/configuration/module/audio/) | Activa la compatibilidad con comunicaciones de voz Codec2 en determinados dispositivos. |
| [Mensaje predefinido](https://meshtastic.org/docs/configuration/module/canned-message/) | Configura varios mensajes predefinidos para enviarlos directamente desde el dispositivo mediante un dispositivo de entrada, como un codificador rotatorio. |
| [Sensor de detección](https://meshtastic.org/docs/configuration/module/detection-sensor/) | Configura un pin GPIO para supervisar un estado alto o bajo específico y enviar alertas de texto. |
| [Notificación externa](https://meshtastic.org/docs/configuration/module/external-notification/) | Los mensajes entrantes pueden alertarte mediante circuitos conectados al dispositivo (LED, zumbadores, etc.). |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | Reenvía paquetes a un servidor MQTT. Esto permite a los usuarios de la red de malla local comunicarse con usuarios de otra red de malla a través de Internet. |
| [Información de vecinos](https://meshtastic.org/docs/configuration/module/neighbor-info/)| Envía información sobre los vecinos a 0 saltos a la red de malla. |
| [Paxcounter](https://meshtastic.org/docs/configuration/module/paxcounter/) | Cuenta el número de dispositivos BLE y WiFi que pasan cerca de un nodo. |
| [Prueba de alcance](https://meshtastic.org/docs/configuration/module/range-test/) | Envía mensajes con la ubicación GPS a intervalos para probar la distancia a la que pueden comunicarse tus dispositivos. Requiere configurar al menos un dispositivo como emisor y otro como receptor. Los receptores registrarán todos los mensajes entrantes en un archivo CSV. |
| [Hardware remoto](https://meshtastic.org/docs/configuration/module/remote-hardware/) | Establece y lee el estado de un GPIO de forma remota a través de la red de malla. |
| [Módulo serie](https://meshtastic.org/docs/configuration/module/serial/) | Envía mensajes a través de la red de malla mediante cadenas enviadas por un puerto serie. |
| [Almacenamiento y reenvío](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | Almacena mensajes en un dispositivo para entregarlos cuando los clientes desconectados vuelvan a unirse a la red de malla. |
| [Telemetría](https://meshtastic.org/docs/configuration/module/telemetry/) | Conecta sensores al dispositivo y transmite lecturas a intervalos regulares a la red de malla. |
| [Rastreo de ruta](https://meshtastic.org/docs/configuration/module/traceroute/) | Rastrea los nodos utilizados para transmitir un mensaje mediante saltos hasta un destino determinado. |
## Recursos
- **[PDF]**[Diagrama esquemático del SX1262 compatible con Xiao ESP32-S3](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Hoja de datos del módulo Wio-SX1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[Archivo 3D de Wio-SX1262 para XlAO](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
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
