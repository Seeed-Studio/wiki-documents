---
description: Primeros pasos con SenseCAP MeshTracker X1 para Meshtastic. Este tutorial presenta la guía de configuración y las preguntas frecuentes del dispositivo
title: Primeros pasos con Meshtastic
keywords:
  - Rastreador
  - Meshtastic
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /x1_get_started_for_meshtastic
sku: 100087698
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-07-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/
---
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::danger nota
Cuando el dispositivo se encuentre en los siguientes estados, no lo reinicies ni lo apagues manualmente. De lo contrario, podría quedar inutilizable.
1. Cuando no haya terminado el proceso de transmisión de mensajes
2. Cuando se esté configurando
:::


## Primeros pasos

### Vista rápida

<div className="table-center">
  <video width="730" height="500" autoPlay muted playsInline controls>
    <source
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/x1-open-box.mp4"
      type="video/mp4"
    />
    Tu navegador no admite la etiqueta de vídeo.
  </video>
</div>


### Encender el dispositivo

Pulsa una vez para encender el dispositivo. Sonará una melodía ascendente y el LED verde 🟢 permanecerá encendido durante aproximadamente 1 s.

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador de carga rápida.
::: 

### Apagar el dispositivo

Mantén pulsado el botón durante más de 5 s. El dispositivo se apagará después de que el zumbador emita tres pitidos.

### Conectar mediante la aplicación

Descarga la aplicación `Meshtastic`:

- [Aplicación para iOS](https://apps.apple.com/us/app/meshtastic/id1586432531)
- [Aplicación para Android](https://play.google.com/store/apps/details?id=com.geeksville.mesh&referrer=utm_source=downloads-page)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicación para iOS">

- Selecciona el dispositivo deseado en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y luego pulsa `Pair` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

- Selecciona el dispositivo deseado en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y luego pulsa `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1PinCodee.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe configurarse según tu ubicación.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Consulta [Región LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa.

:::info
**EU_868** debe respetar un límite de ciclo de trabajo horario del 10 %, calculado cada minuto sobre una ventana móvil de 1 hora. Si alcanzas ese límite, el dispositivo dejará de transmitir hasta que vuelva a estar permitido.
:::

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar ajustando las [configuraciones de LoRa](https://meshtastic.org/docs/configuration/radio/lora/) según tus necesidades.

### Estado del dispositivo

<table>
  <tr>
    <th colspan="2">Estado de la luz</th>
    <th colspan="1">Estado del dispositivo</th>
  </tr>
  <tr>
    <td rowspan="4">🟢verde</td>
    <td>Fija</td>
    <td>Dispositivo encendiéndose</td>
  </tr>
  <tr>
    <td>Parpadeo rápido </td>
    <td>Funcionamiento normal</td>
  </tr>
  <tr>
    <td>Parpadeo lento </td>
    <td>Cargando</td>
  </tr>
 <tr>
    <td>Fija</td>
    <td>Completamente cargado</td>
  </tr>
  <tr>
    <td>🔴Rojo</td>
    <td>Parpadeando</td>
    <td>Batería baja</td>
  </tr>
    <tr>
    <td>⚪️blanco</td>
    <td>Fija</td>
    <td>Modo DFU/Modo de cargador de arranque</td>
  </tr>
</table>

### Control mediante el botón

<table>
  <tr>
    <th colspan="1">Control mediante el botón</th>
    <th colspan="1">Respuesta del dispositivo</th>
  </tr>
  <tr>
   <td>Pulsar una vez (apagado)</td>
    <td>Dispositivo encendiéndose</td>
  </tr>
  <tr>
   <td>Mantener pulsado durante 5 s</td>
    <td>Dispositivo apagándose</td>
  </tr>
  <tr>
    <td>Pulsar dos veces</td>
    <td>Transmitir el ID y la posición del nodo</td>
  </tr>
  <tr>
    <td>Pulsar tres veces</td>
    <td>Activar/desactivar el GPS</td>
  </tr>
  <tr>
    <td>Pulsar cuatro veces</td>
    <td>Activar/desactivar temporalmente el zumbador</td>
  </tr>
</table>

## Flashear el firmware

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

### Flashear Meshtastic mediante USB

**Firmware de fábrica**

El X1 se suministra con el firmware de Meshtastic **v2.7.23** preinstalado ([`firmware-mesh-tracker-x1-2.7.23.2546839.uf2`](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/firmware-mesh-tracker-x1-2.7.23.2546839.uf2)). Si deseas restaurar el firmware de fábrica, puedes descargar y flashear esta versión mediante Web Flasher o el modo DFU.

:::note
**¿Por qué no hay una compilación v2.7.26 para el X1?**

El equipo de Meshtastic publicó la v2.7.26 como versión estable antes del lanzamiento del X1, por lo que no se creó una compilación específica de la v2.7.26 para este dispositivo. El equipo oficial también ha decidido no trasladar las correcciones de errores de la v2.8 a la rama v2.7, por lo que no se añadirá una compilación de este tipo más adelante. Si deseas obtener las correcciones más recientes, flashea la última versión estable desde Web Flasher.
:::

#### Paso 1: Entrar en modo DFU

Entra en modo DFU mediante Web Flasher. Si falla varias veces, entra en modo DFU manualmente.

<Tabs>
<TabItem value="method1" label="Mediante Web Flasher">

Visita [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Conecta el dispositivo a tu PC, selecciona `SenseCAP Mesh Tracker X1` como dispositivo y elige el firmware más reciente; después, haz clic en `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SelectX1111.png" alt="pir" width={800} height="auto" /></p>

Haz clic en `Enter DFU Mode`; aparecerá un puerto serie llamado `X1 xxx`. Haz clic en él y conéctalo. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SerialSelectionX111.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="method2" label="Entrar manualmente">

Intenta entrar en modo DFU manualmente: mantén pulsado el botón del dispositivo y, a continuación, conecta **rápidamente** el dispositivo al ordenador mediante un cable USB; sigue pulsando el botón hasta que se encienda un LED blanco ⚪️.

:::warning
Para entrar correctamente en modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

El LED blanco ⚪️ permanecerá encendido de forma fija si el X1 está en modo DFU. Además, debería aparecer una unidad llamada `X1` en tu ordenador.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

#### Paso 2: Borrar la memoria flash

¡Antes de flashear el firmware, borra primero la memoria flash!

Haz clic en el símbolo `trash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EraseX11.png" alt="pir" width={800} height="auto" /></p>

Descarga el firmware de borrado y cópialo en la unidad.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashFirmwareX11.png" alt="pir" width={800} height="auto" /></p>

Este proceso puede tardar un tiempo; espera a que desaparezca la unidad.

#### Paso 3: Flashear el firmware

Selecciona el firmware más reciente y descarga el archivo `UF2`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashClick.png" alt="pir" width={800} height="auto" /></p>

Copia el archivo UF2 en la unidad DFU. El firmware debería quedar flasheado después de que se descargue el archivo y se reinicie el dispositivo.

</TabItem>

<TabItem value="ota" label="OTA">

### Actualizar Meshtastic mediante Bluetooth (OTA)

Utiliza este método si tu X1 arranca normalmente y su cargador de arranque admite la actualización de firmware del dispositivo mediante Bluetooth (DFU). Para restaurar los valores de fábrica o si el dispositivo no puede conectarse mediante Bluetooth, selecciona la pestaña **USB**.

:::caution
Carga el X1 antes de comenzar. Una [actualización OTA de nRF52](https://meshtastic.org/docs/getting-started/flashing-firmware/nrf52/ota/) interrumpida puede requerir una [recuperación mediante USB](#solución-de-problemas). Mantén el teléfono activo y cerca del X1 durante toda la transferencia.
:::

#### Descargar el paquete OTA del X1 desde GitHub

1. Abre las [versiones de firmware de Meshtastic](https://github.com/meshtastic/firmware/releases) y elige una versión que incluya el X1. Omite la v2.7.26, que no tiene una compilación para el X1.

2. Despliega **Assets** y pulsa **Show all assets** si es necesario. Descarga `firmware-nrf52840-<version>.zip`. Omite los archivos de depuración y los archivos de código fuente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

3. Extrae el archivo descargado una vez. Busca `seeed_mesh_tracker_X1` en la carpeta extraída y localiza el archivo que termina en `-ota.zip`. Por ejemplo, el paquete del X1 para la compilación 2.8.4.518d1da es `firmware-seeed_mesh_tracker_X1-2.8.4.518d1da-ota.zip`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

4. **Mantén intacto el ZIP OTA interno.** Si lo descargaste en un ordenador, copia ese ZIP a tu teléfono. Si el archivo no contiene un ZIP OTA correspondiente al X1, elige otra versión. El archivo externo y el archivo USB `.uf2` no se pueden usar en la aplicación nRF.

#### Cargar con nRF Device Firmware Update

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

Instala **nRF Device Firmware Update** de Nordic Semiconductor desde [Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu). Activa Bluetooth y permite que la aplicación busque dispositivos cercanos.

1. Anota el nombre Bluetooth de tu X1 y desconéctalo de la aplicación Meshtastic.
2. Abre **nRF Device Firmware Update**. En **File**, pulsa **Select** y elige el archivo `-ota.zip` del X1 que guardaste anteriormente.
3. En **Device**, pulsa **Select** y elige tu X1 por su nombre Bluetooth. Si el X1 ya está en modo DFU, elige su entrada DFU.
4. Pulsa **Upload**. Cuando aparezca **Uploading**, mantén la aplicación abierta y el X1 encendido hasta que aparezca **Completed**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_ING_meshtastic.jpg" alt="Meshtastic X1 firmware uploading at 3 percent" width={320} height="auto" /></p>

5. Espera a que el X1 se reinicie. Vuelve a conectarlo en Meshtastic y comprueba que la versión del firmware coincida con la versión que descargaste.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_Finished_meshtastic.jpg" alt="Meshtastic OTA update completed on Android" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

Instala **nRF Device Firmware Update** de Nordic Semiconductor desde la [App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660). Activa Bluetooth y permite que la aplicación busque dispositivos cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. Guarda el archivo `-ota.zip` del X1 en **Files** en tu iPhone. Mantén este ZIP intacto.
2. Anota el nombre Bluetooth de tu X1 y desconéctalo de la aplicación Meshtastic.
3. Abre **nRF Device Firmware Update**. Pulsa **File → Select** y elige el ZIP OTA del X1 en **Files**.
4. Pulsa **Device → Select** y elige tu X1 por su nombre Bluetooth. Si ya está en modo DFU, selecciona su entrada DFU.
5. Pulsa **Upload**. Mantén la aplicación abierta y la pantalla encendida hasta que aparezca **Completed**.
6. Espera a que el X1 se reinicie, vuelve a conectarlo en Meshtastic y verifica la versión del firmware.

</TabItem>
</Tabs>

</TabItem>
</Tabs>

## Tutorial avanzado

### Configurar GPS

Activa el GPS. Puedes ajustar el intervalo de actualización y el intervalo de difusión para obtener información de ubicación más actualizada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

En iOS, activa `Accurate Location`. De lo contrario, la ubicación puede ser imprecisa.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### Conectar a través del sitio web

Si quieres enviar mensajes de texto y comunicarte con otros nodos en el sitio web, ahora puedes conectar el dispositivo al [sitio web de Meshtastic](https://client.meshtastic.org/messages/broadcast/0). 

  Paso 1: Abre el sitio web

    [Haz clic aquí](https://client.meshtastic.org/messages/broadcast/0) para ir al sitio web.

  Paso 2: Añade el nuevo dispositivo 

    Haz clic en "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Hay dos formas de conectarse. Puedes elegir el método que prefieras.

<Tabs>

<TabItem value="11" label="Bluetooth">


    Elige Bluetooth. Selecciona el ID del dispositivo en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="12" label="Serie">

    Elige el método de conexión serie. Abre el administrador de dispositivos para ver a qué puerto está conectado el dispositivo. Selecciona ese puerto en la ventana emergente.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>
</Tabs>

  Tu dispositivo aparecerá en la lista. Haz clic para conectarlo. Si la conexión se establece correctamente, podrás ver el estado del dispositivo directamente en el sitio web.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Websitestatus.png" alt="pir" width={300} height="auto" /></p>

### Configurar el sensor

|Sensor|Descripción|
|-|-|
|Presión|✅|
|Sensor de 6 ejes (versión futura)|✅|
|Sensor de 3 ejes (versión futura)|✅|

**Configuración del zumbador y el LED**

||Tipo|Pin de salida|
|-|-|-|
|Zumbador|Zumbador PWM|25|
|LED|RGB|R:03<br/>G:24<br/>B:28|
|Vibración|-|05|

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

Ve a `Settings` -> `External Notification` -> Activa `GPIO` -> Configura `Output Pin GPIO`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-en.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

Ve a `Settings` -> `External Notification` -> Activa `GPIO` -> Configura `Output Pin GPIO`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-an.png" alt="pir" width={500} height="auto" /></p>

</TabItem>
</Tabs>

Consulta [Configuración de notificaciones externas](https://meshtastic.org/docs/configuration/module/external-notification/) para obtener más información.

:::tip
Después de actualizar la configuración del dispositivo, este se reiniciará, lo que puede tardar un tiempo.
:::

### Configurar el tono de llamada

Ve a `Settings` -> `Ringtone Config` y, a continuación, introduce la cadena RTTTL del tono que quieras usar para las notificaciones externas.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="pir" width={500} height="auto" /></p>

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

### Configurar el zumbador

El zumbador está activado de forma predeterminada. Si quieres desactivarlo, configura `Alert Message buzzer`, `Alert bell buzzer` y `Use PWM buzzer` como se muestra en la siguiente captura de pantalla.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/buzzer.png" alt="pir" width={200} height="auto" /></p>

### Configurar la alerta de mensajes

La alerta de mensajes se puede configurar en `External Notification`.

<Tabs>

<TabItem value="aaa" label="iOS">

Ve a `Setting` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ExternalNotificationIOS.png" alt="pir" width={300} height="auto" /></p>

Puedes configurar `buzzer off + vibra off`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IONotificationOff.png" alt="pir" width={600} height="auto" /></p>

O `buzzer on + vibra on`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IOSNotificationOn.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="bbb" label="Android">

Ve a `Setting` -> `Module Configuration` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Module_Notification_Android.png" alt="pir" width={600} height="auto" /></p>

Activa `External notification enabled` y, a continuación, puedes configurar `buzzer only`, `vibra only` o `buzzer on + vibra on`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/NotificationSettingConfig.png" alt="pir" width={900} height="auto" /></p>

Desactiva `External notification enabled` y, a continuación, puedes configurar `buzzer off + vibra off`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Notificationoff.jpg" alt="pir" width={300} height="auto" /></p>


</TabItem>

</Tabs>

## Preguntas frecuentes


### Cómo comprobar el ID del dispositivo

<Tabs>
<TabItem value="23" label="Comprueba la parte posterior del dispositivo">
Los `last four digits` de la dirección MAC son el ID del dispositivo

Por ejemplo, el ID del dispositivo que aparece a continuación sería `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="22" label="Mediante la herramienta serie">
Visita [Meshtastic Web Flasher](https://flasher.meshtastic.org/).<br/>

 Haz clic en `Open Serial Monitor`, conecta el dispositivo a tu PC y comprueba el registro serie buscando la palabra clave `using nodenum`.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/monitor2.png" alt="pir" width={800} height="auto" /></p>

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/UsingNodeName.png" alt="pir" width={800} height="auto" /></p>


</TabItem>
</Tabs>

### Cómo reiniciar el dispositivo

Mantén pulsado el botón, conecta el cable de carga y suelta el botón inmediatamente.

### Precisión de la lectura de temperatura

Los datos de temperatura se leen del barómetro, no de un sensor de temperatura independiente. El dispositivo genera calor durante su funcionamiento, por lo que la temperatura medida será superior a la temperatura real.

### Consumo de energía

Puedes calcular el consumo de energía mediante la [tabla de consumo de energía](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ffiles.seeedstudio.com%2Fwiki%2FSenseCAP%2FMeshTrackerX1%2FX1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx&wdOrigin=BROWSELINK). Este dispositivo está equipado con una batería de alto voltaje. Cuando la carga de la batería es baja, el proceso de descarga se acelera. Este dispositivo está equipado con una batería de alto voltaje. Cuando la carga de la batería es baja, el proceso de descarga se acelera. Por eso notarás que el dispositivo consume energía muy rápidamente cuando la batería está baja.

### ¿Por qué los mensajes solo llegan en una dirección?

Si recibes mensajes regularmente de otro nodo, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede llegar hasta ti aunque tu respuesta sea demasiado débil para que la reciba. Las interferencias cerca de ese nodo también pueden ocultar tu respuesta. Un solo mensaje perdido no indica un fallo de hardware.

1. Comprueba que ambas radios utilicen la misma región, configuración predefinida del módem y ranura de frecuencia. Para probar un canal, asegúrate de que coincidan el nombre y la clave del canal.
2. En una zona abierta y a corta distancia, enviad por turnos algunos mensajes numerados en ese canal. Comprueba qué números llegaron realmente a cada extremo. Una confirmación de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección deja de ser fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos y vuelve a intentarlo.

### ¿Por qué aparece desplazada mi posición en otros nodos?

Este es el comportamiento esperado, no un fallo del GPS ni del hardware. Cada canal tiene un ajuste **Position precision**, cuyo valor predeterminado es **13 bits**. Esto redondea cada posición que transmites a una cuadrícula de aproximadamente ±2,9 km (un valor predeterminado de privacidad para canales compartidos), mientras que tu propio dispositivo muestra su ubicación con precisión completa mediante Bluetooth; por eso tu posición parece precisa en tu dispositivo, pero otros nodos la ven desplazada.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

Para enviar la posición con precisión completa, actívala en **cada** dispositivo:

1. Abre **Channels** en la aplicación Meshtastic y pulsa tu canal.
2. Activa **Precise location** (establece la precisión en 32 = completa).
3. Repite el proceso en cada dispositivo: el ajuste se aplica en el emisor.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

Alternativa mediante CLI: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Nota (firmware 2.8+):** los canales públicos (sin clave, con la clave predeterminada o con una clave de un solo byte) están limitados a 15 bits (~729 m). Utiliza un **canal privado con una clave aleatoria** para obtener precisión completa.

## Solución de problemas

### Fallo de actualización del firmware / Recuperación OTA

Si tu SenseCAP MeshTracker X1 no arranca, deja de responder o el LED blanco ⚪️ permanece encendido de forma continua después de una actualización de firmware, es posible que el dispositivo esté bloqueado en modo DFU. Prueba lo siguiente:

1. Fuerza un reinicio para salir del modo DFU: desconecta el cable de carga USB, mantén pulsado el botón del dispositivo, conecta el cable de carga USB y suelta el botón inmediatamente. No mantengas pulsado el botón: si lo mantienes pulsado durante más de 3 segundos después de conectar el cable, el dispositivo volverá al modo DFU.
2. Comprueba si el dispositivo arranca normalmente. Si no es así, conecta el dispositivo al ordenador con un cable de datos USB y sigue el [Paso 1: Entrar en modo DFU](#paso-1-entrar-en-modo-DFU); después, realiza el [Paso 2: Borrar la memoria flash](#paso-2-borrado-de-flash) y el [Paso 3: Flashear el firmware](#paso-3-flashear-firmware) para reinstalar el firmware de Meshtastic.
3. Si aún no puedes recuperar el dispositivo, sigue las instrucciones de [Instalación del gestor de arranque](#instalación-del-gestor-de-arranque) para volver a flashear el gestor de arranque y, después, reinstala el firmware de la aplicación.

No fuerces un reinicio ni desconectes el cable USB mientras se borra o flashea el firmware. Si el dispositivo no puede entrar en modo DFU o el ordenador no lo detecta, ponte en contacto con el soporte técnico.

### El dispositivo nunca se enciende

- El dispositivo puede parecer apagado cuando el indicador LED y el zumbador no están activados. Antes de realizar los pasos anteriores, se recomienda `check the following parameters`:

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/LEDLightEnable.png" alt="pir" width={600} height="auto" /></p>

- Utiliza un cable USB que sepas que funciona para `charge the device` de forma continua durante 1–2 horas y asegurarte de que la batería tenga suficiente carga para activar el sistema.

- Si el dispositivo sigue sin responder después de cargarlo, debes `perform a hard reset` de la siguiente manera: desconecta el cable USB. Mantén pulsado el botón, conecta el cable USB y suelta el botón inmediatamente. 

 - Si sigue sin funcionar, conecta un cable USB a un ordenador. Mantén pulsado el botón del dispositivo, conecta el dispositivo al ordenador y suelta el botón; comprueba si aparece una unidad de disco en tu PC. Si es así, reinstala el gestor de arranque.

### Dispositivo bloqueado en un bucle de arranque

**Descripción:**

El dispositivo se reinicia repetidamente y el puerto serie se conecta y desconecta de forma continua.

**Solución:**

- Paso 1: Intenta entrar manualmente en modo DFU: mantén pulsado el botón del dispositivo y, a continuación, conecta **rápidamente** el dispositivo al ordenador mediante un cable USB. Mantén pulsado el botón hasta que se encienda un LED blanco ⚪️.

:::warning
Para entrar correctamente en modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

El dispositivo está en modo DFU si el LED blanco permanece encendido de forma continua.

- Paso 2: [Borrar la memoria flash](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#paso-2-borrado-de-flash)

- Paso 3: [Flashear el firmware](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#paso-3-flashear-firmware)

### Instalación del gestor de arranque


- [Descarga del gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
Cuando flashees el gestor de arranque, asegúrate de que la conexión del cable sea estable y **NO** lo desconectes durante el proceso de flasheo.
:::

**Paso 1: Instalación de Adafruit-nrfutil**

Si utilizas Windows, pulsa las teclas "Win" y "r", escribe "cmd" en la ventana emergente y pulsa "Enter". Esto abrirá la línea de comandos. 

Si utilizas MAC, pulsa las teclas "Command" y "Space" para abrir Spotlight. Después, escribe "termial" y pulsa "Return". Esto abrirá la línea de comandos. 

**Requisitos previos**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

Comprueba en la línea de comandos si Python y pip se han instalado correctamente.

```
python --version
```

```
python -m pip --version
```

Deberían aparecer "Python xxx" y "pip xxx". Si no aparecen, intenta instalar Python de nuevo.

Este es el método recomendado para instalar la versión más reciente:

```
pip3 install --user adafruit-nrfutil
```

Comprueba la ruta de instalación:

```
python -m pip show adafruit-nrfutil
```

Esta es la ubicación de instalación:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Si utilizas Windows, es posible que debas añadir la ruta manualmente. Copia la ubicación de instalación mostrada en el paso anterior. Después, añádela de la siguiente manera:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**Paso 2: Comprueba el número de puerto**

Conecta el dispositivo a tu PC y comprueba el número de puerto.

Si utilizas Windows, abre el administrador de dispositivos y ve a `port`; el número de puerto que aparece después de conectar el dispositivo es el número de puerto del dispositivo.

Para usuarios de Mac, por ejemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Para usuarios de Windows, por ejemplo:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**Paso 3: Flashea el gestor de arranque**

En la terminal o el símbolo del sistema, ve al directorio donde descargaste el paquete ZIP del gestor de arranque y ejecuta el siguiente comando, sustituyendo el puerto por el correspondiente a tu dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

Cambia COMXX por tu número de puerto COM. Por ejemplo, si tu dispositivo está en com6, cambia el comando de la siguiente manera:

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Algunos dispositivos cambiarán su número de puerto después de introducir este comando. Por lo tanto, si la instalación falla, comprueba de nuevo el número de puerto.

- **Para los demás**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Cuando hayas completado los pasos anteriores, puedes seguir este [paso](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#flashear-firmware) para flashear el firmware de la aplicación.



**2) El dispositivo no puede entrar en modo DFU, pero se puede detectar el puerto serie**.

- Abre una herramienta de puerto serie

- Establece la velocidad en baudios en `1200`.

- Conecta el dispositivo.
   La luz parpadeará brevemente cuando lo conectes. Sigue intentándolo hasta que la luz permanezca encendida, lo que significa que el dispositivo puede volver al modo DFU; después, [flashea el gestor de arranque](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#instalación-del-gestor-de-arranque) -> [borra la memoria flash](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#paso-2-borrado-de-flash) -> [flashea el firmware](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#paso-3-flashear-firmware).

**3) El dispositivo no puede entrar en modo DFU y no se muestra ningún puerto serie**

- Mantén pulsado el botón del dispositivo, conecta el cable de carga y suelta el botón inmediatamente. Cuando aparezca una unidad de disco en tu PC, es posible que veas el puerto serie.

- Si sigue sin funcionar, desconecta el cable de carga y deja el dispositivo durante unos días hasta que la batería se agote por completo; después, conecta el cable de carga e intenta emparejarlo de nuevo.

**4) Si ninguno de los pasos anteriores funciona, ponte en contacto con el soporte técnico: support@sensecapmx.com**

 ### El dispositivo se apaga automáticamente

- **Descripción de los síntomas**

 - Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo. 
 - El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que el dispositivo se haya reiniciado o apagado manualmente y de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante la configuración......

- **Solución de problemas**

 [Haz clic aquí](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#paso-2-borrado-de-flash) para borrar la memoria flash. 

 ### Restablecimiento de fábrica
Si quieres restaurar la configuración predeterminada, puedes realizar un restablecimiento de fábrica. Hay dos métodos para hacerlo.

- [Haz clic aquí](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/#paso-2-borrado-de-flash) para borrar la memoria flash del dispositivo y, después, volver a flashear el firmware más reciente.

- Haz clic en el botón `Factory Reset` de la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Fallo de mensajes directos

#### Restablecimiento de NodeDB

NodeDB es la base de datos local que almacena información sobre los nodos descubiertos en la red de malla actual. Si no puedes comunicarte con un nodo determinado, puede deberse a que tu nodeDB haya almacenado información desactualizada de ese nodo. Tendrás que actualizarla.

Abre la aplicación y conéctate al dispositivo de destino. Ve a **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

#### Intercambiar información de usuario

Cada nodo enviará periódicamente su propia información para que los demás nodos de la malla puedan «verlo» y «reconocerlo». Dos nodos deben intercambiar su información para poder comunicarse entre sí. Si no puedes enviar o recibir mensajes privados con otro nodo de la lista, puedes solicitar manualmente que intercambien información en la aplicación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerar la clave privada

Cada nodo conserva su clave privada y nunca la comparte. Para comunicarse de forma privada, dos nodos intercambian sus claves públicas a través de la malla. Si un nodo sigue fallando al transmitir mensajes privados, intenta regenerar su clave privada: esto renueva su par de claves, por lo que los demás nodos deberán volver a sincronizarse con su nueva clave pública.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reinicia el dispositivo que presenta el fallo para que la configuración surta efecto.

:::note
Después de regenerar la clave, los demás dispositivos deben volver a conectarse al nodo. Por eso, es mejor eliminar el nodo de la lista de nodos del otro dispositivo.
:::

### Calidad de la señal

  - **SNR** refleja la calidad del enlace de comunicación. Un dispositivo normal suele funcionar por encima de -7 dB. Un dispositivo con una SNR inferior a -10 dB presenta un rendimiento deficiente.

  - **RSSI** está determinado conjuntamente por el dispositivo y su entorno. Un dispositivo normal suele funcionar por encima de -110 dBm. Se considera que un dispositivo con un RSSI inferior a -115 dBm tiene un rendimiento deficiente. 

      Para obtener la mejor señal, utiliza el dispositivo en una zona abierta, sin obstáculos y con interferencias mínimas.

### Correspondencia de la batería

```bash
#define OCV_ARRAY 4290, 4118, 4002, 3889, 3798, 3728, 3677, 3643, 3594, 3500, 3100
```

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
