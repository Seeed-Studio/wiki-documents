---
description: Primeros pasos con SenseCAP MeshTracker X1 para Meshcore. Guía para la instalación del dispositivo, el flasheo del firmware y la conexión del dispositivo.
title: Primeros pasos con MeshCore
keywords:
  - Rastreador
  - Meshtastic
  - GNSS de doble banda
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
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

Cuando la barra de progreso esté completamente llena, el flasheo habrá finalizado. A continuación, el dispositivo se reiniciará automáticamente.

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

Arrastra el archivo UF2 descargado a la unidad que aparece.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

La unidad desaparecerá cuando el firmware se haya flasheado correctamente. En este punto, el dispositivo no tiene firmware, por lo que `NOT` se reiniciará automáticamente.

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

Arrastra el archivo UF2 descargado a la unidad que aparece.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

La unidad desaparecerá cuando el firmware se haya flasheado correctamente. En este punto, el dispositivo no tiene firmware, por lo que se reiniciará automáticamente.

</TabItem>

</Tabs>

## Configuración

### Encender el dispositivo

Pulsa el botón para encenderlo. El LED se encenderá y sonará una melodía ascendente.

### Apagar el dispositivo

Pulsa el botón durante 3 s para apagarlo. El LED se apagará y sonará una melodía descendente.

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador de carga rápida.
:::

### Conexión a la aplicación

Descárgala desde Google Store o Apple Store. También puedes [hacer clic aquí](https://meshcore.io/#download) para obtener la aplicación Meshcore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
Haz clic en `Connect` y selecciona el dispositivo deseado. El ID predeterminado del dispositivo es `Meshcore-MAC Address`. La dirección MAC se encuentra en la parte posterior del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Introduce el código PIN predeterminado `123456` y haz clic en `Pair` para conectar el dispositivo.

:::tip
Si la conexión falla, abre la lista de dispositivos Bluetooth de tu teléfono y selecciona `forget` o `Unpair` para el dispositivo. Después, intenta conectarlo de nuevo.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza el dispositivo y debe configurarse según tu ubicación regional.


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

A continuación, reinicia el dispositivo; de lo contrario, la configuración no surtirá efecto.

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar configurando cualquier [parámetro LoRa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) según tus necesidades.


## Configuración avanzada

### Conectar mediante la interfaz web（BLE）

1. Abre la [aplicación web MeshCore](https://app.meshcore.nz/) y haz clic en el icono **Settings**.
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

Si tienes dos dispositivos compatibles y no hay muchos usuarios de MeshCore cerca de ti, flashea ambos con el firmware BLE Companion para comunicarte con tus amigos y familiares cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### Anuncio

MeshCore te permite difundir manualmente tu nombre, posición y clave pública de cifrado; estos datos también se firman para evitar la suplantación. Al pulsar el botón de anuncio, se difunden esos datos mediante LoRa. MeshCore llama a esto un anuncio. Hay dos formas de anunciarse: «cero saltos» e «inundación».

- **Cero saltos** significa que tu anuncio se difunde a cualquiera que pueda recibirlo, y eso es todo.
- **Inundación** significa que se difunde y luego lo repiten todos los repetidores que lo reciben.

Puedes enviar un anuncio desde la aplicación. También puedes enviarlo directamente desde la página de anuncios del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### Mensaje público

Después de configurar LoRa, puedes enviar mensajes en el canal principal. Todas las personas cercanas que usen la misma banda de frecuencia los recibirán.


### Mensaje privado

Los dos dispositivos solo establecen una conexión cuando ambos han recibido el anuncio del otro.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Preguntas frecuentes

### Atajos del botón

El firmware X1 Companion (v1.18.0+) admite atajos mediante pulsaciones múltiples del botón. Cada pulsación debe realizarse antes de que transcurran 0,5 segundos desde la anterior.

| Acción del botón | Función |
| --- | --- |
| Doble pulsación | Enviar un anuncio |
| Triple pulsación | Cambiar el modo de alerta: sonido y vibración → solo sonido → solo vibración → silencio |
| Cuádruple pulsación | Activar o desactivar el GPS |
| Pulsación prolongada de 3 s (con el cable de carga) | Forzar el reinicio / entrar en modo DFU |

:::note
- Tras una triple pulsación, el nuevo modo de alerta se confirma con un pitido o una vibración, o ambos, para que puedas cambiar de modo sin abrir la aplicación.
- Pulsar el botón 4 veces o más siempre se considera una cuádruple pulsación.
- Para obtener detalles sobre el comportamiento de la pulsación prolongada (reinicio y modo DFU), consulta [Cómo reiniciar el dispositivo](#cómo-reiniciar-el-dispositivo).
:::

### Comportamiento de alertas y notificaciones

Cuando llega un mensaje, el dispositivo vibra **tanto si la aplicación está conectada como si no**. La melodía del zumbador para los mensajes entrantes solo suena cuando la **aplicación NO está conectada**, para que no recibas una notificación duplicada en la aplicación y en el dispositivo.

- Los cambios del modo de alerta se guardan automáticamente y se conservan tras los reinicios.
- Después de cambiar a `Alerts: Silent` (triple pulsación), no hay confirmación mediante pitido ni vibración. Pulsa tres veces más para volver a `Alerts: Buzz+Vibe` y volverás a oír el pitido y sentir la vibración.

### Indicadores LED de estado

El LED RGB de estado utiliza diferentes colores para indicar el estado del dispositivo:

| Efecto del LED | Significado |
| --- | --- |
| Barrido de arcoíris (~1,2 s) | Encendiendo |
| Barrido de arcoíris (~0,8 s) | Nuevo mensaje recibido |
| Parpadeo verde breve (cada 4 s) | Señal de actividad normal: todo correcto, sin mensajes sin leer |
| Parpadeo azul breve | Aplicación conectada |
| Parpadeo ámbar (cada 4 s) | Mensajes sin leer |
| Parpadeo rojo breve | Batería baja (menos de 3,5 V) |
| Pulsación luminosa ámbar | Cargando (cuando no hay mensajes sin leer) |
| Verde tenue fijo | Carga completa |

Prioridad cuando se cumplen varias condiciones: **Rojo (batería baja) > Ámbar (sin leer) > Azul (conectado) > Verde (señal de actividad)**. Los indicadores de carga (pulsación luminosa / verde fijo) solo se muestran cuando no hay mensajes sin leer, por lo que nunca ocultan un recordatorio de mensajes sin leer.

### Batería y carga

- El porcentaje de batería que se muestra en la aplicación se calcula linealmente desde 3,0 V (0 %) hasta 4,2 V (100 %).
  - Esto se aplica al firmware MeshCore Companion. El firmware Meshtastic utiliza en su lugar la tabla de consulta OCV que se muestra en [Correspondencia de la batería](#correspondencia-de-la-batería).
- Cuando el voltaje de la batería cae por debajo de **3,5 V**, el LED de estado comienza a parpadear en rojo. Carga el dispositivo cuando veas el parpadeo rojo.
- Durante la carga, el LED emite una pulsación luminosa ámbar; cuando está completamente cargado, permanece en verde tenue (siempre que no haya mensajes sin leer).

### Cómo comprobar el ID del dispositivo

Los `last four digits` de la dirección MAC son el ID del dispositivo

Por ejemplo, el ID del dispositivo que aparece a continuación sería `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### Cómo reiniciar el dispositivo

 Mantén pulsado el botón, conecta el cable de carga y suelta el botón inmediatamente.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  Mantén pulsado el botón y conecta el cable de carga; si sigues pulsándolo durante más de 3 s, forzarás la entrada del dispositivo en modo DFU.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   Si quieres salir del modo DFU, mantén pulsado el botón, conecta el cable de carga y suelta el botón inmediatamente.

 :::

### El dispositivo parece inutilizado

Si el dispositivo deja de responder después de un reinicio, sin indicación LED y sin que el ordenador detecte ningún puerto serie, la causa puede ser un problema conocido de MeshCore v1.18.0. El dispositivo no arranca cuando la lista de contactos supera su capacidad y `Overwrite Oldest` está activado. Este problema se ha corregido en [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782). Para recuperar el dispositivo, entra primero en modo DFU manualmente: mantén pulsado el botón, conecta el dispositivo al ordenador con un cable USB y sigue pulsando el botón hasta que el LED blanco permanezca encendido.

**Método 1: Actualizar el firmware**

En [MeshCore Web Flasher](https://flasher.meshcore.io/), selecciona `Seeed Studio SenseCAP MeshTracker X1` y actualiza el firmware `Companion Bluetooth` a la versión v1.19.0 o posterior. Omite `Erase Flash` para conservar los datos existentes siempre que sea posible.

**Método 2: Borrar y volver a flashear**

Si el dispositivo sigue sin arrancar, vuelve a entrar manualmente en modo DFU y haz clic en `Erase Flash` en Web Flasher. Una vez completado el borrado, vuelve a entrar en modo DFU e instala el firmware `Companion Bluetooth` (v1.19.0 o posterior).

:::warning
Borrar la memoria flash puede eliminar la identidad del dispositivo, los contactos y la configuración.
:::

Si aún no puedes recuperar el dispositivo, ponte en contacto con el [soporte técnico](#soporte-técnico--discusión-del-producto).

### ¿Por qué no recibo mensajes?

Si tu dispositivo parece estar conectado pero no recibes mensajes, comprueba lo siguiente en orden:

1. **Mismo canal**: Asegúrate de que ambos dispositivos hayan seleccionado el mismo canal (para los canales de grupo, el nombre del canal y la clave precompartida deben coincidir exactamente).
2. **Misma región / frecuencia LoRa**: Ambos dispositivos deben estar configurados en la misma región y, por tanto, en la misma frecuencia. Consulta [Configurar LoRa](#configurar-el-lora).
3. **Dentro del alcance**: MeshCore utiliza transmisión LoRa, que funciona mejor con línea de visión directa. Las zonas abiertas al aire libre ofrecen mucho más alcance que los interiores; las paredes, los edificios y el terreno reducen considerablemente el alcance. Lleva ambos dispositivos a un lugar abierto y vuelve a intentarlo.
4. **Condiciones de radio**: Comprueba los informes de calidad de señal en ambos dispositivos; consulta [Calidad de señal](#calidad-de-señal). Si la señal es deficiente, aumenta la distancia al nodo más cercano o añade un repetidor entre ambos extremos.

### ¿Por qué puedo recibir los anuncios de otro nodo cuando él no puede recibir los míos?

Si recibes con regularidad los anuncios de otro nodo, pero él rara vez recibe los tuyos, es posible que tengas un **enlace asimétrico**. Las diferencias de potencia de transmisión o la interferencia cerca de un receptor pueden hacer que una dirección sea menos fiable. Un solo anuncio perdido no indica por sí solo un fallo de hardware.

1. Haz coincidir la frecuencia, el ancho de banda, el factor de dispersión y la tasa de codificación en ambas radios.
2. A corta distancia y en un área abierta, envía por turnos un **anuncio de cero saltos**. Comprueba si aparece un anuncio nuevo en cada extremo. Un anuncio de inundación puede viajar a través de repetidores y no puede confirmar un enlace directo.
3. Repite la prueba a la distancia original. Si solo una radio deja de recibir anuncios, eleva las antenas o aleja esa radio de las fuentes de interferencia e inténtalo de nuevo.

## Solución de problemas

### Fallo de actualización del firmware / recuperación OTA

Si tu SenseCAP MeshTracker X1 no arranca, deja de responder o el LED blanco ⚪️ permanece encendido después de una actualización del firmware, es posible que el dispositivo esté bloqueado en modo DFU. Prueba lo siguiente:

1. Fuerza un reinicio para salir del modo DFU: desconecta el cable de carga USB, mantén pulsado el botón del dispositivo, conecta el cable de carga USB y suelta el botón inmediatamente. No mantengas pulsado el botón: si lo mantienes pulsado durante más de 3 segundos después de conectar el cable, el dispositivo volverá a entrar en modo DFU.
2. Comprueba si el dispositivo arranca normalmente. Si no es así, conecta el dispositivo al ordenador con un cable de datos USB y sigue la guía de [Flasheo del firmware](#flasheo-del-firmware) para entrar en modo DFU, borrar la memoria flash y reinstalar el firmware MeshCore.
3. Si aún no puedes recuperar el dispositivo, sigue [Instalación del gestor de arranque](#instalación-del-gestor-de-arranque) para volver a flashear el gestor de arranque y, después, reinstala el firmware de la aplicación.

No fuerces un reinicio ni desconectes el cable USB mientras se borra o flashea el firmware. Si el dispositivo no puede entrar en modo DFU o el ordenador no lo detecta, ponte en contacto con el soporte técnico.

### El dispositivo nunca se enciende

- Utiliza un cable USB que sepas que funciona para `charge the device` de forma continua durante 1–2 horas y asegurarte de que la batería tenga suficiente energía para activar el sistema.

- Si el dispositivo sigue sin responder después de cargarlo, `perform a hard reset` de la siguiente manera: desconecta el cable USB. Mantén pulsado el botón, conecta el cable USB y suelta el botón inmediatamente. Esto fuerza un reinicio del sistema.

 - Si aún no funciona, conecta un cable USB a un ordenador. Mantén pulsado el botón del dispositivo y, a continuación, conecta el dispositivo al ordenador; comprueba si aparece una unidad de disco en tu PC. Si es así, reinstala el cargador de arranque.

### El dispositivo está atrapado en un bucle de arranque

**Descripción:**

El dispositivo se reinicia repetidamente y el puerto serie se conecta y desconecta de forma continua.

**Solución:**

- Paso 1: Intenta entrar manualmente en el modo DFU: mantén pulsado el botón del dispositivo y, a continuación, conecta **rápidamente** el dispositivo al ordenador mediante un cable USB. Mantén pulsado el botón hasta que se encienda un LED blanco ⚪️.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

El dispositivo está en modo DFU si el LED blanco permanece encendido.

:::note
Para entrar correctamente en el modo DFU, debes realizar esta operación rápidamente. Es posible que tengas que intentarlo varias veces.
:::

- Paso 2: Borra la memoria flash

- Paso 3: Flashea el firmware

### Instalación del cargador de arranque


- [Descarga del cargador de arranque](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Bootloader.zip)

:::danger note
Al flashear el cargador de arranque, asegúrate de que la conexión del cable sea estable y **NO** lo desconectes durante el proceso de flasheo.
:::

**Paso 1: Instalación de Adafruit-nrfutil**

Si usas Windows, pulsa las teclas "Win" y "r", introduce "cmd" en la ventana emergente y pulsa "Enter". Esto abrirá la línea de comandos. 

Si usas MAC, pulsa las teclas "Command" y "Space" para abrir Spotlight. A continuación, introduce "termial" y pulsa "Return". Esto abrirá la línea de comandos. 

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

Si usas Windows, es posible que debas añadir la ruta manualmente. Copia la ubicación de instalación mostrada en el paso anterior. A continuación, añádela como se indica:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**Paso 2: Comprueba el número de puerto**

Conecta el dispositivo a tu PC y comprueba el número de puerto.

Si usas Windows, abre el administrador de dispositivos y ve a `port`; el número de puerto que aparece tras conectar el dispositivo es el número de puerto del dispositivo.

Por ejemplo, para usuarios de Mac:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Por ejemplo, para usuarios de Windows:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**Paso 3: Flashea el cargador de arranque**

En la terminal o el símbolo del sistema, navega hasta el directorio donde descargaste el paquete ZIP del cargador de arranque y ejecuta el siguiente comando, sustituyendo el puerto por el correspondiente a tu dispositivo:

- **Para Windows**:

```
adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p COMxx -b 115200 --singlebank --touch 1200
```

Sustituye COMXX por tu número COM. Por ejemplo, si tu dispositivo está en com6, cambia el comando a:

`adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Algunos dispositivos cambian su número de puerto después de introducir este comando. Por lo tanto, si la instalación falla, comprueba de nuevo el número de puerto.

- **Para otros sistemas**:

```
adafruit-nrfutil --verbose dfu serial --package Bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

Una vez completados los pasos anteriores, puedes seguir este [paso](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware) para flashear el firmware de la aplicación.


**2) El dispositivo no puede entrar en modo DFU, pero se puede detectar el puerto serie**.

- Abre una herramienta de puerto serie

- Establece la velocidad en baudios en `1200`.

- Conecta el dispositivo.
   La luz parpadeará brevemente al conectarlo. Sigue intentándolo hasta que la luz permanezca encendida, lo que significa que el dispositivo puede volver al modo DFU; a continuación, [flashea el cargador de arranque](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#instalación-del-cargador-de-arranque) -> [borra la memoria flash](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware) -> [flashea el firmware](https://wiki.seeedstudio.com/es/sensecap_meshtracker_x1_meshcore/#flasheo-de-firmware).

**3) El dispositivo no puede entrar en modo DFU y no se muestra ningún puerto serie**

- Mantén pulsado el botón del dispositivo, conecta el cable de carga y suelta el botón inmediatamente. Cuando aparezca una unidad de disco en tu PC, es posible que puedas ver el puerto serie.

- Si aún no funciona, desconecta el cable de carga y deja el dispositivo durante unos días hasta que la batería se agote por completo; después, conecta el cable de carga e intenta emparejarlo de nuevo.

**4) Si ninguno de los pasos anteriores funciona, ponte en contacto con el soporte técnico: support@sensecapmx.com**

 ### El dispositivo se apaga automáticamente

- **Descripción del problema**

 - Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo. 
 - El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que el dispositivo se haya reiniciado o apagado manualmente y de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante la configuración......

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
