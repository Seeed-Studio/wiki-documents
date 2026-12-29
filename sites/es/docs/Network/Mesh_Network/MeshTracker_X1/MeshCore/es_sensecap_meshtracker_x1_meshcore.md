---
description: Primeros pasos con SenseCAP MeshTracker X1 para Meshcore. Guía para la instalación del dispositivo, el flasheo del firmware y la conexión del dispositivo.
title: Primeros pasos con MeshCore
keywords:
  - Rastreador
  - Meshtastic
  - GNSS de doble banda
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93b8a25d/1/0/100093876._._.png
slug: /sensecap_meshtracker_x1_meshcore
sku: 100087698
sidebar_position: 3
last_update:
  date: 10/30/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=640%2Cquality=75/media/catalog/product/1/-/1-1100019795-sensecap-meshtracker-x1-for-meshcore.jpeg" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html?qid=fxlglhxr_1797387019462&c_event_medium=search%3A%3Aquick_search" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora </font></span></strong>
    </a>
</div>

## Flasheo del firmware

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

<Tabs>
<TabItem value="111" label="Mediante la herramienta web de flasheo">

Conecta el dispositivo al ordenador con un cable USB. 

:::warning
Mantén el cable USB conectado durante la transmisión de datos; de lo contrario, el dispositivo podría dañarse.
:::

Accede a la [herramienta web de flasheo de Meshcore](https://meshcore.io/flasher). 

Selecciona `Seeed Studio SenseCAP MeshTracker X1` en el grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

Selecciona `Companion Bluetooth`. Los dispositivos flasheados con el firmware complementario Bluetooth pueden conectarse a la aplicación. Si deseas flashear otro firmware, [haz clic aquí](https://docs.meshcore.io/) para consultar el tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

**Paso 1: Borrar la memoria flash**

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado "nRF xxx" o "TinyUSB". A continuación, haz clic en `Erase Flash` y selecciona el puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

Si has hecho clic en `Erase Flash` pero no hay respuesta, vuelve a hacer clic en `Enter DFU` y después en `Erase Flash` para asegurarte de haber entrado correctamente en el modo DFU.

Si ves "Flashing erase firmware:100%", el dispositivo se ha borrado correctamente.

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

**Paso 2: Flashear el firmware**

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado "nRF xxx" o "TinyUSB". A continuación, haz clic en `Flash` y selecciona el puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

Si has hecho clic en `Flash` pero no hay respuesta, vuelve a hacer clic en `Enter DFU` y después en `Flash` para asegurarte de haber entrado correctamente en el modo DFU.

Cuando la barra de progreso esté completamente llena, el flasheo habrá finalizado. El dispositivo se reiniciará automáticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="222" label="Arrastrar y soltar">
Conecta el dispositivo al ordenador con un cable USB.

:::warning
Mantén el cable USB conectado durante la transmisión de datos; de lo contrario, el dispositivo podría dañarse.
:::

Accede a la [herramienta web de flasheo de Meshcore](https://meshcore.io/flasher). 

Selecciona `Seeed Studio SenseCAP MeshTracker X1` en el grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

Selecciona `Companion Bluetooth`. Los dispositivos flasheados con el firmware complementario Bluetooth pueden conectarse a la aplicación. Si deseas flashear otro firmware, [haz clic aquí](https://docs.meshcore.io/) para consultar el tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

**Paso 1: Borrar la memoria flash**

Descarga el archivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseFirmware.png" alt="pir" width={800} height="auto" /></p>

Intenta entrar manualmente en el modo DFU: mantén pulsado el botón del dispositivo y, a continuación, conecta **rápidamente** el dispositivo al ordenador mediante un cable USB. Mantén pulsado el botón hasta que se encienda un LED blanco ⚪️.

:::warning
Para entrar correctamente en el modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

Después de 10 a 15 s, aparecerá una unidad llamada `X1`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 descargado a la unidad que ha aparecido.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

La unidad desaparecerá cuando el firmware se haya flasheado correctamente. En este punto no hay firmware en el dispositivo, por lo que `NOT` se reiniciará automáticamente.

**Paso 2: Flashear el firmware**

Selecciona la versión más reciente del firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/VersionSelection.png" alt="pir" width={500} height="auto" /></p>

Descarga el archivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Firmwareuf2.png" alt="pir" width={500} height="auto" /></p>

Intenta entrar manualmente en el modo DFU: mantén pulsado el botón del dispositivo y, a continuación, conecta **rápidamente** el dispositivo al ordenador mediante un cable USB. Mantén pulsado el botón hasta que se encienda un LED blanco ⚪️.

:::warning
Para entrar correctamente en el modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

Después de 10 a 15 s, aparecerá una unidad llamada `X1`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 descargado a la unidad que ha aparecido.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

La unidad desaparecerá cuando el firmware se haya flasheado correctamente. En este punto no hay firmware en el dispositivo, por lo que se reiniciará automáticamente.

</TabItem>
</Tabs>

</TabItem>

<TabItem value="ota" label="OTA">

Utiliza **nRF Device Firmware Update** para instalar el firmware **Companion Bluetooth** de MeshCore de forma inalámbrica. Comienza con un X1 cargado y visible por Bluetooth.

1. Abre las [versiones de MeshCore](https://github.com/meshcore-dev/MeshCore/releases) y elige una versión **Companion**. Despliega **Assets** y selecciona **Show all assets** si es necesario.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

2. Guarda el paquete Bluetooth del X1 en tu teléfono. Busca `MeshTracker_X1_companion_radio_ble-` seguido del número de compilación y `.zip`, por ejemplo, `MeshTracker_X1_companion_radio_ble-v1.17.1-d929643.zip`. **Mantén el ZIP intacto.** Omite las compilaciones USB, de repetidor y de servidor de sala.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

3. Anota el nombre Bluetooth de tu X1 y, a continuación, desconéctalo de la aplicación complementaria. Sigue los pasos correspondientes a tu teléfono que se indican a continuación.

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

Instala **nRF Device Firmware Update** de Nordic Semiconductor desde [Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu). Activa Bluetooth y permite que la aplicación busque dispositivos cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. Abre **nRF Device Firmware Update**. Pulsa **Select** junto a **File** y selecciona el ZIP de Bluetooth de MeshCore.
2. Pulsa **Select** junto a **Device** y selecciona tu X1 por su nombre Bluetooth actual.
3. Pulsa **Upload**. Mantén la aplicación abierta mientras el X1 entra en modo DFU y comienza la carga. Mantén el teléfono cerca hasta que aparezca **Completed**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_MeshCore.jpg" alt="Android showing Completed for the MeshCore Bluetooth ZIP" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

Instala **nRF Device Firmware Update** de Nordic Semiconductor desde la [App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660). Activa Bluetooth y permite que la aplicación busque dispositivos cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

En el iPhone, actualiza el emparejamiento Bluetooth **después de que el X1 entre en modo DFU y antes de que comience la carga del firmware**.

1. Abre **nRF Device Firmware Update**. Pulsa **File → Select** y elige el ZIP de MeshCore Bluetooth. Pulsa **Device → Select** y elige tu X1 por su nombre actual, por ejemplo, `MeshCore-2`.
2. Pulsa **Upload**. Espera a que aparezca una marca verde junto a **Bootloader enabled** y el mensaje **Initializing DFU…**. En ese momento, abre el selector de aplicaciones de iOS y desliza hacia arriba la tarjeta de **nRF Device Firmware Update** para forzar el cierre de la aplicación. Deja el X1 encendido.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_IOS_Enter_DFU_then_clear_the_app.png" alt="Bootloader enabled and Initializing DFU before closing the iOS app" width={320} height="auto" /></p>

:::warning
Si ya aparece **Uploading firmware…** o un porcentaje de transferencia, deja que termine la transferencia. No fuerces el cierre de la aplicación, no olvides el dispositivo ni apagues el X1 durante una transferencia activa.
:::

3. Abre **Settings → Bluetooth**. Pulsa el botón de información **ⓘ** junto al X1, selecciona **Forget This Device** y confirma con **Forget Device**. Esto elimina el emparejamiento guardado para que iOS pueda conectarse al gestor de arranque.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Forget_Device.png" alt="Forget This Device and confirm Forget Device for MTX1_DFU" width={320} height="auto" /></p>

4. Vuelve a abrir **nRF Device Firmware Update**. Si es necesario, selecciona de nuevo el mismo ZIP. Pulsa **Device → Select** y elige **`X1DFU`**. El X1 del ejemplo aparece como **`MTX1_DFU`**. Usa la entrada DFU de tu rastreador.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_ING.png" alt="Firmware uploading to MTX1_DFU on iPhone" width={320} height="auto" /></p>

5. Pulsa **Upload** de nuevo. Espera a que aparezca **DFU initialized** y después **Uploading firmware…**. Mantén el teléfono activo y la aplicación abierta hasta que aparezca **Completed**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Succeed.png" alt="All four progress indicators checked on iPhone" width={320} height="auto" /></p>

</TabItem>
</Tabs>

**Verificar la actualización**

Cuando aparezca **Completed**, espera a que el X1 se reinicie. Abre MeshCore, vuelve a conectarte al rastreador, emparéjalo de nuevo si se te solicita y comprueba la versión del firmware. Si el X1 no se reinicia, sigue las instrucciones de [Error de actualización del firmware / Recuperación OTA](#solución-de-problemas).

</TabItem>
</Tabs>

## Configuración

### Encender el dispositivo

Pulsa el botón para encenderlo. El LED se encenderá y sonará una melodía ascendente.

### Apagar el dispositivo

Mantén pulsado el botón durante 3 s para apagarlo. El LED se apagará y sonará una melodía descendente.

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador de carga rápida.
:::

### Conexión de la aplicación

Descarga la aplicación Meshcore desde Google Store o Apple Store. También puedes [hacer clic aquí](https://meshcore.io/#download) para obtenerla.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
Haz clic en `Connect` y elige el dispositivo deseado. El ID predeterminado del dispositivo es `Meshcore-MAC Address`. La dirección MAC se encuentra en la parte posterior del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Introduce el código PIN predeterminado `123456` y haz clic en `Pair` para conectar el dispositivo.

:::tip
Si la conexión falla, abre la lista de dispositivos Bluetooth de tu teléfono y selecciona `forget` o `Unpair` para el dispositivo. Después, intenta conectarlo de nuevo.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe configurarse según tu ubicación regional.


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

Después, reinicia el dispositivo; de lo contrario, la configuración no surtirá efecto.

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar configurando cualquier [parámetro LoRa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) según tus necesidades.


## Configuración avanzada

### Conectarse mediante la interfaz web（BLE）

1. Abre la [aplicación web de MeshCore](https://app.meshcore.nz/) y haz clic en el icono **Settings**.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={800} height="auto" /></p>

2. Selecciona la pestaña **BLE** y haz clic en **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={800} height="auto" /></p>

3. En la ventana emergente de Bluetooth del sistema, selecciona tu dispositivo (por ejemplo, Meshcore-xxxxxx) y haz clic en **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={800} height="auto" /></p>

4. Cuando se te solicite, introduce la clave Bluetooth predeterminada `123456` y haz clic en **OK**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={800} height="auto" /></p>

5. Espera hasta que el estado cambie a conectado y tu nodo aparezca en la interfaz de MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={800} height="auto" /></p>

### Configurar GPS

Si quieres usar el GPS, actívalo. 

Puedes ir a `Position Settings` en la aplicación para activar el GPS. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>


## Transmisión de mensajes

Si tienes dos dispositivos compatibles y no hay muchos usuarios de MeshCore cerca de ti, instala el firmware BLE Companion en ambos para poder comunicarte con tus amigos y familiares cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### Anuncio

MeshCore te permite difundir manualmente tu nombre, posición y clave pública de cifrado; los datos también se firman para evitar la suplantación. Al pulsar el botón de anuncio, estos datos se difunden a través de LoRa. MeshCore llama a esto un anuncio. Hay dos formas de anunciarse: «sin saltos» y «por inundación».

- **Sin saltos** significa que tu anuncio se difunde a cualquiera que pueda recibirlo, y eso es todo.
- **Por inundación** significa que se difunde y después lo repiten todos los repetidores que lo reciben.

Puedes enviar un anuncio desde la aplicación. También puedes enviarlo directamente desde la página de anuncios del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### Mensaje público

Después de configurar LoRa, puedes enviar mensajes en el canal principal. Todas las personas cercanas que utilicen la misma banda de frecuencia los recibirán.


### Mensaje privado

Los dos dispositivos solo establecen una conexión cuando ambos han recibido el anuncio del otro.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Preguntas frecuentes

### Atajos del botón

El firmware X1 Companion (v1.18.0+) admite atajos mediante pulsaciones múltiples del botón. Cada pulsación debe realizarse en un plazo de 0,5 segundos desde la anterior.

| Acción del botón | Función |
| --- | --- |
| Doble pulsación | Enviar un anuncio |
| Triple pulsación | Cambiar el modo de alerta: sonido y vibración → solo sonido → solo vibración → silencio |
| Cuádruple pulsación | Activar o desactivar el GPS |
| Pulsación larga de 3 s (con el cable de carga) | Forzar el reinicio / entrar en modo DFU |

:::note
- Tras una triple pulsación, el nuevo modo de alerta se confirma con un pitido o una vibración, o ambos, para que puedas cambiar de modo sin abrir la aplicación.
- Pulsar el botón 4 veces o más siempre se considera una cuádruple pulsación.
- Para obtener más información sobre el comportamiento de la pulsación larga (reinicio y modo DFU), consulta [Cómo reiniciar el dispositivo](#cómo-reiniciar-el-dispositivo).
:::

### Comportamiento de alertas y notificaciones

Cuando llega un mensaje, el dispositivo vibra **tanto si la aplicación está conectada como si no**. La melodía del zumbador para los mensajes entrantes solo suena cuando la **aplicación NO está conectada**, para que no recibas una notificación duplicada en la aplicación y en el dispositivo.

- Los cambios del modo de alerta se guardan automáticamente y se conservan después de reiniciar.
- Después de cambiar a `Alerts: Silent` (triple pulsación), no hay confirmación mediante pitido ni vibración. Pulsa tres veces más para volver a `Alerts: Buzz+Vibe` y volverás a oír el pitido y sentir la vibración.

### Indicadores LED de estado

El LED RGB de estado utiliza diferentes colores para indicar el estado del dispositivo:

| Efecto del LED | Significado |
| --- | --- |
| Barrido de arcoíris (~1,2 s) | Encendido |
| Barrido de arcoíris (~0,8 s) | Nuevo mensaje recibido |
| Parpadeo verde breve (cada 4 s) | Señal de funcionamiento normal: todo correcto, sin mensajes sin leer |
| Parpadeo azul breve | Aplicación conectada |
| Parpadeo ámbar (cada 4 s) | Mensajes sin leer |
| Parpadeo rojo breve | Batería baja (por debajo de 3,5 V) |
| Pulsación ámbar | Cargando (cuando no hay mensajes sin leer) |
| Verde tenue fijo | Carga completa |

Prioridad cuando se aplican varias condiciones: **Rojo (batería baja) > Ámbar (sin leer) > Azul (conectado) > Verde (latido)**. Los indicadores de carga (pulsación / verde fijo) solo se muestran cuando no hay mensajes sin leer, por lo que nunca ocultan un recordatorio de mensajes sin leer.

### Batería y carga

- El porcentaje de batería que se muestra en la aplicación se calcula linealmente desde 3,0 V (0 %) hasta 4,2 V (100 %).
  - Esto se aplica al firmware MeshCore Companion. El firmware Meshtastic utiliza en su lugar la tabla de consulta OCV que se muestra en [Asignación de batería](#asignación-de-batería).
- Cuando el voltaje de la batería cae por debajo de **3,5 V**, el LED de estado comienza a parpadear en rojo. Carga el dispositivo cuando veas el parpadeo rojo.
- Durante la carga, el LED pulsa en ámbar; cuando está completamente cargado, permanece en verde tenue (siempre que no haya mensajes sin leer).

### Cómo consultar el ID del dispositivo

Los `last four digits` de la dirección MAC son el ID del dispositivo

Por ejemplo, el ID del dispositivo que aparece a continuación sería `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### Cómo reiniciar el dispositivo

 Mantén pulsado el botón, conecta el cable de carga y suelta el botón inmediatamente.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  Mantén pulsado el botón y conecta el cable de carga; si lo mantienes pulsado durante más de 3 s, el dispositivo entrará forzosamente en modo DFU.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   Si quieres salir del modo DFU, mantén pulsado el botón, conecta el cable de carga y suelta el botón inmediatamente.

 :::

### El dispositivo parece inutilizado

Si el dispositivo deja de responder después de reiniciarse, sin indicación LED y sin que el ordenador detecte ningún puerto serie, la causa puede ser un problema conocido de MeshCore v1.18.0. El dispositivo no arranca cuando la lista de contactos supera su capacidad y `Overwrite Oldest` está activado. Este problema se ha corregido en [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782). Para recuperar el dispositivo, primero entra manualmente en modo DFU: mantén pulsado el botón, conecta el dispositivo al ordenador con un cable USB y sigue pulsando el botón hasta que el LED blanco permanezca encendido.

**Método 1: Actualizar el firmware**

En [MeshCore Web Flasher](https://flasher.meshcore.io/), selecciona `Seeed Studio SenseCAP MeshTracker X1` y actualiza el firmware `Companion Bluetooth` a la versión v1.19.0 o posterior. Omite `Erase Flash` para conservar los datos existentes en la medida de lo posible.

**Método 2: Borrar y volver a flashear**

Si el dispositivo sigue sin arrancar, vuelve a entrar manualmente en modo DFU y haz clic en `Erase Flash` en Web Flasher. Una vez completado el borrado, vuelve a entrar en modo DFU e instala el firmware `Companion Bluetooth` (v1.19.0 o posterior).

:::warning
Borrar la memoria flash puede eliminar la identidad del dispositivo, los contactos y la configuración.
:::

Si aún no puedes recuperar el dispositivo, ponte en contacto con el [soporte técnico](#soporte-técnico--discusión-del-producto).

### ¿Por qué no recibo mensajes?

Si el dispositivo parece estar conectado pero no recibes mensajes, comprueba lo siguiente en orden:

1. **Mismo canal**: Asegúrate de que ambos dispositivos hayan seleccionado el mismo canal (para los canales de grupo, el nombre del canal y la clave precompartida deben coincidir exactamente).
2. **Misma región / frecuencia LoRa**: Ambos dispositivos deben estar configurados en la misma región y, por tanto, en la misma frecuencia. Consulta [Configurar LoRa](#configurar-la-lora).
3. **Dentro del alcance**: MeshCore utiliza transmisión LoRa que funciona mejor con línea de visión directa. Las zonas abiertas al aire libre ofrecen mucho más alcance que los interiores; las paredes, los edificios y el terreno reducen considerablemente el alcance. Traslada ambos dispositivos a un lugar abierto y vuelve a intentarlo.
4. **Condiciones de radio**: Comprueba los informes de calidad de señal en ambos dispositivos; consulta [Calidad de señal](#calidad-de-señal). Si la señal es débil, acerca los nodos o añade un repetidor entre ellos.

### ¿Por qué puedo recibir los anuncios de otro nodo cuando este no puede recibir los míos?

Si recibes habitualmente los anuncios de otro nodo pero este rara vez recibe los tuyos, es posible que tengas un **enlace asimétrico**. Las diferencias en la potencia de transmisión o las interferencias cerca de uno de los receptores pueden hacer que una dirección sea menos fiable. Un único anuncio no recibido no indica por sí solo un fallo de hardware.

1. Configura la misma frecuencia, ancho de banda, factor de dispersión y tasa de codificación en ambas radios.
2. A corta distancia en una zona abierta, enviad por turnos un **anuncio de cero saltos**. Comprueba si hay un anuncio nuevo en cada extremo. Un anuncio por inundación puede viajar a través de repetidores y no permite confirmar un enlace directo.
3. Repite la prueba a la distancia original. Si solo una radio deja de recibir anuncios, eleva las antenas o aleja esa radio de las fuentes de interferencia y vuelve a intentarlo.

## Solución de problemas

### Fallo de actualización del firmware / Recuperación OTA

Si tu SenseCAP MeshTracker X1 no arranca, deja de responder o el LED blanco ⚪️ permanece encendido de forma fija después de una actualización de firmware, es posible que el dispositivo esté bloqueado en modo DFU. Prueba lo siguiente:

1. Fuerza un reinicio para salir del modo DFU: desconecta el cable de carga USB, mantén pulsado el botón del dispositivo, conecta el cable de carga USB y suelta el botón inmediatamente. No sigas pulsando el botón: mantenerlo pulsado durante más de 3 segundos después de conectar el cable hará que el dispositivo vuelva a entrar en modo DFU.
2. Comprueba si el dispositivo arranca normalmente. Si no es así, conecta el dispositivo al ordenador con un cable de datos USB y sigue la guía de [Flasheo del firmware](#flasheo-del-firmware) para entrar en modo DFU, borrar la memoria flash y reinstalar el firmware MeshCore.
3. Si aún no puedes recuperar el dispositivo, sigue las instrucciones de [Instalación del gestor de arranque](#instalación-del-gestor-de-arranque) para volver a flashear el gestor de arranque y, a continuación, reinstala el firmware de la aplicación.

No fuerces un reinicio ni desconectes el cable USB mientras se borra o flashea el firmware. Si el dispositivo no puede entrar en modo DFU o el ordenador no lo detecta, ponte en contacto con el soporte técnico.

### El dispositivo nunca se enciende

- Utiliza un cable USB que sepas que funciona para `charge the device` de forma continua durante 1–2 horas y asegurarte de que la batería tenga suficiente energía para activar el sistema.

- Si el dispositivo sigue sin responder después de cargarlo, `perform a hard reset` de la siguiente manera: desconecta el cable USB. Mantén pulsado el botón, conecta el cable USB y suelta el botón inmediatamente. Esto fuerza un reinicio del sistema.

 - Si sigue sin funcionar, conecta un cable USB a un ordenador. Mantén pulsado el botón del dispositivo, conecta el dispositivo al ordenador y comprueba si aparece una unidad de disco en el PC. Si es así, reinstala el gestor de arranque

### El dispositivo está atrapado en un bucle de arranque

**Descripción:**

El dispositivo se reinicia repetidamente y el puerto serie se conecta y desconecta de forma continua.

**Solución:**

- Paso 1: Intenta entrar manualmente en modo DFU: mantén pulsado el botón del dispositivo y conecta **rápidamente** el dispositivo al ordenador mediante un cable USB; sigue pulsando el botón hasta que se encienda un LED blanco ⚪️.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

El dispositivo está en modo DFU si el LED blanco permanece encendido de forma fija.

:::note
Para entrar correctamente en modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

- Paso 2: Borrar la memoria flash

- Paso 3: Flashear el firmware

### Instalación del gestor de arranque


- [Descarga del gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
Cuando flashees el gestor de arranque, asegúrate de que la conexión del cable sea estable y **NO** lo desconectes durante el proceso de flasheo.
:::

**Paso 1: Instalación de Adafruit-nrfutil**

Si usas Windows, pulsa las teclas "Win" y "r", introduce "cmd" en la ventana emergente y pulsa "Enter". Esto abre la línea de comandos. 

Si usas MAC, pulsa las teclas "Command" y "Space" para abrir Spotlight. A continuación, introduce "termial" y pulsa "Return". Esto abre la línea de comandos. 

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

A continuación deberían aparecer "Python xxx" y "pip xxx". Si no aparecen, intenta instalar Python de nuevo.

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

Si usas Windows, es posible que debas añadir la ruta manualmente. Copia la ubicación de instalación mostrada en el paso anterior. Después, añádela de la siguiente manera:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**Paso 2: Comprueba el número de puerto**

Conecta el dispositivo al PC y comprueba el número de puerto.

Si usas Windows, abre el administrador de dispositivos y ve a `port`; el número de puerto que aparece después de conectar el dispositivo es el número de puerto del dispositivo.

Por ejemplo, para usuarios de Mac:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Por ejemplo, para usuarios de Windows:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**Paso 3: Flashea el gestor de arranque**

En la terminal o el símbolo del sistema, navega hasta el directorio donde descargaste el paquete ZIP del gestor de arranque y ejecuta el siguiente comando, sustituyendo el puerto por el correspondiente a tu dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

Cambia COMXX por tu número de puerto COM. Por ejemplo, si tu dispositivo está en com6, cambia el comando a:

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Algunos dispositivos cambiarán su número de puerto después de introducir este comando. Si la instalación falla, comprueba de nuevo el número de puerto.

- **Para otros**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Cuando hayas completado los pasos anteriores, puedes seguir este [paso](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware) para flashear el firmware de la aplicación.


**2) El dispositivo no puede entrar en modo DFU, pero se puede detectar el puerto serie**.

- Abre una herramienta de puerto serie

- Establece la velocidad en baudios en `1200`.

- Conecta el dispositivo.
   La luz parpadeará brevemente al conectarlo. Sigue intentándolo hasta que la luz permanezca encendida, lo que significa que el dispositivo puede volver al modo DFU; después, [flashea el gestor de arranque](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#instalación-del-gestor-de-arranque) -> [borra la memoria flash](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware) -> [flashea el firmware](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware).

**3) El dispositivo no puede entrar en modo DFU y no se muestra ningún puerto serie**

- Mantén pulsado el botón del dispositivo, conecta el cable de carga y suelta el botón inmediatamente. Cuando aparezca una unidad en tu PC, es posible que veas el puerto serie.

- Si sigue sin funcionar, desconecta el cable de carga y deja el dispositivo unos días hasta que la batería se agote por completo; después, conecta el cable de carga e intenta emparejarlo de nuevo.

**4) Si ninguno de los pasos anteriores funciona, contacta con el soporte técnico: support@sensecapmx.com**

 ### El dispositivo se apaga automáticamente

- **Descripción de los síntomas**

 - Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo. 
 - El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que se haya reiniciado o apagado el dispositivo manualmente y de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante la configuración......

- **Solución de problemas**

 [Haz clic aquí](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware) para borrar la memoria flash. 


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
