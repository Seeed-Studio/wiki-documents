---
description: Guía para flashear el firmware MeshCore en el Wio Tracker L1 Pro mediante USB web o arrastrando y soltando, y configurar la aplicación para la región LoRa, el GPS y el envío de mensajes.
title: Primeros pasos con MeshCore
keywords:
  - Meshcore
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_other_mesh_firmware
sku: 114993648,114993649,114993653,114993654
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/es/get_started_with_other_mesh_firmware/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/1-100030144-wio-tracekr-l1-pro-meshcore.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-Tracker-L1-Pro-for-Meshcore-p-6717.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## Flasheo del firmware

### Método 1: mediante la herramienta web de flasheo

Conecta el dispositivo al ordenador con un cable USB. Asegúrate de que el cable admita la transmisión de datos.

:::warning
Mantén el cable USB conectado durante la transmisión de datos; de lo contrario, el dispositivo podría dañarse.
:::

Ve a la [herramienta web de flasheo de Meshcore](https://meshcore.io/flasher).

Selecciona `Seeed Studio Wio Tracker L1 Pro` en el grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

Selecciona `Companion Bluetooth`. Los dispositivos flasheados con el firmware complementario Bluetooth pueden conectarse a la aplicación. Si deseas flashear otro firmware, [haz clic aquí](https://docs.meshcore.io/) para consultar el tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Borrado de la memoria flash

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado "L1 Pro" o "TinyUSB serial". Después, haz clic en `Erase Flash` y selecciona el puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

Si has hecho clic en `Erase Flash` pero no hay respuesta, vuelve a hacer clic en `Enter DFU` y después en `Erase Flash` para asegurarte de haber entrado correctamente en DFU.

Si ves "Flashing erase firmware:100%", el dispositivo se ha borrado correctamente.

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### Flasheo del firmware

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado "L1 Pro" o "TinyUSB" serial. Después, haz clic en `Flash` y selecciona el puerto serie.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

Si has hecho clic en `Flash` pero no hay respuesta, vuelve a hacer clic en `Enter DFU` y después en `Flash` para asegurarte de haber entrado correctamente en DFU.

Cuando la barra de progreso esté completamente llena, el flasheo habrá finalizado. El dispositivo se reiniciará automáticamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### Método 2: arrastrar y soltar

Conecta el dispositivo al ordenador con un cable USB. Asegúrate de que el cable admita la transmisión de datos.

:::warning
Mantén el cable USB conectado durante la transmisión de datos; de lo contrario, el dispositivo podría dañarse.
:::

Ve a la [herramienta web de flasheo de Meshcore](https://meshcore.io/flasher).

Selecciona `Seeed Studio Wio Tracker L1 Pro` en el grupo `Community Firmware`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

Selecciona `Companion Bluetooth`. Los dispositivos flasheados con el firmware complementario Bluetooth pueden conectarse a la aplicación. Si deseas flashear otro firmware, [haz clic aquí](https://docs.meshcore.io/) para consultar el tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### Borrado de la memoria flash

Descarga el archivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Pulsa dos veces el botón RST para entrar manualmente en modo DFU. Después de 10~15 s aparecerá un disco llamado `TRACKER L1`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 descargado al disco que aparece.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DragDrop.png" alt="pir" width={800} height="auto" /></p>

El disco desaparecerá cuando el firmware se haya flasheado correctamente. En este momento no hay firmware en el dispositivo, por lo que `NOT` se reiniciará automáticamente.

#### Flasheo del firmware

Selecciona la versión más reciente del firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

Descarga el archivo UF2.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/CompanionUF2Download.png" alt="pir" width={800} height="auto" /></p>

Pulsa dos veces el botón RST para entrar manualmente en modo DFU. Después de 10~15 s aparecerá un disco llamado `TRACKER L1`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

Arrastra el archivo UF2 descargado al disco que aparece.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1FlashDragDrop.png" alt="pir" width={800} height="auto" /></p>

El disco desaparecerá cuando el firmware se haya flasheado correctamente. En este momento no hay firmware en el dispositivo, por lo que NO se reiniciará automáticamente.

## Configuración

### Encender el dispositivo

Desliza el interruptor de alimentación hacia arriba para encenderlo.

:::tip
Si el dispositivo no responde al pulsar el botón, cárgalo primero. No utilices un cargador de carga rápida.
:::

### Obtener la aplicación

Descárgala desde Google Store o Apple Store. También puedes [hacer clic aquí](https://meshcore.io/#download) para obtener la aplicación Meshcore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### Conectar mediante la aplicación

Haz clic en `Connect` y selecciona el dispositivo deseado. El identificador predeterminado del dispositivo es `Meshcore-MAC Address`. La dirección MAC se encuentra en la etiqueta de la parte inferior del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Introduce el código PIN que aparece en la pantalla del dispositivo y haz clic en `Pair` para conectarlo.

:::tip
Si la conexión falla, abre la lista de dispositivos Bluetooth de tu teléfono y selecciona `forget` o `Unpair` para el dispositivo. Después, intenta conectarlo de nuevo.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Conectar mediante la interfaz web（BLE）

1. Abre la [aplicación web MeshCore](https://app.meshcore.nz/) y haz clic en el icono **Settings**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. Selecciona la pestaña **BLE** y haz clic en **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. En la ventana emergente de Bluetooth del sistema, selecciona tu dispositivo (por ejemplo, MeshCore-xxxxxx) y haz clic en **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. Cuando se te solicite, introduce la clave Bluetooth que aparece en la pantalla del dispositivo y haz clic en **OK**. Esta clave no es `123456`.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. Espera hasta que el estado indique que está conectado y tu nodo aparezca en la interfaz de MeshCore.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### Configurar LoRa

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza el dispositivo y debe configurarse según tu ubicación regional.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

Después, reinicia el dispositivo; de lo contrario, la configuración no surtirá efecto.

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar configurando cualquier [parámetro LoRa](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) según tus necesidades.

### Configurar el GPS

Si deseas utilizar el GPS, actívalo.

Puedes ir a `Position Settings` en la aplicación para activar el GPS. También puedes ir a la página de GPS del dispositivo y pulsar el joystick de cuatro direcciones para activar o desactivar el GPS.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/GPSSetting.png" alt="pir" width={500} height="auto" /></p>

### Configurar el zumbador

Pulsa el botón User tres veces para encender o apagar el zumbador.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/User.png" alt="pir" width={500} height="auto" /></p>

### Configurar el sensor

El Wio Tracker L1 se entrega con el firmware MeshCore `1.12` preinstalado. La compatibilidad con sensores Grove a través del conector Grove integrado se añadió en el firmware `1.13`; la versión más reciente es la `1.16`.

:::note
Los sensores Grove requieren el firmware `1.13` o posterior. Si tu dispositivo todavía ejecuta la versión de fábrica `1.12`, sigue el [Método 1 mediante Web Flasher](#método1-mediante-Web-Flasher) y selecciona la versión más reciente.
:::

A partir de la versión `1.13`, esto permite integrar fácilmente sensores ambientales —de temperatura, humedad, calidad del aire y otros— mediante el conector Grove integrado del L1, sin soldaduras ni hardware adicional. Conecta un sensor Grove compatible al conector y se reconocerá automáticamente.

## Transmisión de mensajes

Si tienes dos dispositivos compatibles y no hay muchos usuarios de MeshCore cerca de ti, flashea ambos con el firmware BLE Companion para poder comunicarte con tus amigos y familiares cercanos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Frame.png" alt="pir" width={900} height="auto" /></p>

### Anuncio

MeshCore te permite difundir manualmente tu nombre, posición y clave pública de cifrado, que también está firmada para evitar la suplantación. Al pulsar el botón de anuncio, estos datos se difunden a través de LoRa. MeshCore llama a esto un anuncio. Hay dos formas de anunciarse: «sin saltos» y «por inundación».

- **Sin saltos** significa que tu anuncio se difunde a cualquiera que pueda recibirlo, y eso es todo.
- **Por inundación** significa que se difunde y luego lo repiten todos los repetidores que lo reciben.

Puedes enviar un anuncio desde la aplicación. También puedes enviarlo directamente desde la página de anuncios del dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Advert.png" alt="pir" width={500} height="auto" /></p>

### Mensaje público

Después de configurar LoRa, puedes enviar mensajes en el canal principal. Todas las personas cercanas que utilicen la misma banda de frecuencia los recibirán.

### Mensaje privado

Los dos dispositivos solo establecen una conexión cuando ambos han recibido el anuncio del otro.

## Preguntas frecuentes

### Bloqueado en la pantalla de carga

Si el dispositivo permanece en la pantalla `Loading...` después de reiniciarse y no puede conectarse a la aplicación, la causa puede ser un problema conocido de MeshCore v1.18.0. El dispositivo no se inicia cuando la lista de contactos supera su capacidad y `Overwrite Oldest` está activado. Este problema se ha corregido en la [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/l1_meshcore_stuck_loading.jpg" alt="Wio Tracker L1 Pro stuck on the Loading screen" width={300} height="auto" /></p>

**Método 1: Actualizar el firmware**

Conecta el dispositivo al ordenador con un cable USB de datos y pulsa dos veces el botón `RST` para entrar en modo DFU. En [MeshCore Web Flasher](https://flasher.meshcore.io/), selecciona `Seeed Studio Wio Tracker L1 Pro` y actualiza el firmware `Companion Bluetooth` a la versión v1.19.0 o posterior. Omite `Erase Flash` para conservar los datos existentes siempre que sea posible.

**Método 2: Borrar y volver a flashear**

Si el dispositivo sigue bloqueado en la pantalla `Loading...`, vuelve a entrar en modo DFU y haz clic en `Erase Flash` en Web Flasher. Una vez completado el borrado, vuelve a entrar en modo DFU e instala el firmware `Companion Bluetooth` (v1.19.0 o posterior).

:::warning
Borrar la memoria flash puede eliminar la identidad, los contactos y la configuración del dispositivo.
:::

Si aún no puedes recuperar el dispositivo, ponte en contacto con el [soporte técnico](#soporte-técnico-discusión-del-producto).

### Error de actualización del firmware / Recuperación OTA

Si tu Wio Tracker L1 deja de responder después de una actualización del firmware, prueba lo siguiente:

1. Conecta el dispositivo al ordenador mediante un cable USB de datos y pulsa dos veces el botón Reset para [entrar manualmente en modo DFU](#no-se-puede-entrar-en-DFU-entrar-en-modo-DFU-manualmente).
2. Si aparece la unidad UF2, sigue la guía de [Flasheo del firmware](#flasheo-del-firmware) para reinstalar el firmware de aplicación adecuado.
3. Si aún no puedes recuperar el dispositivo y hay un puerto serie DFU disponible, sigue [Dispositivo inutilizado y recuperación del gestor de arranque](#dispositivo-inutilizado-instalación-del-gestor-de-arranque) y, a continuación, reinstala el firmware de aplicación.

Si el dispositivo no puede entrar en modo DFU o el ordenador no lo detecta, ponte en contacto con el soporte técnico.

### Dispositivo inutilizado y recuperación del gestor de arranque {#device-bricked--bootloader-installation}

**Descripción:**

El dispositivo no responde, no se enciende ningún LED y no puedes emparejarlo con la aplicación. Si el dispositivo deja de funcionar por completo después de flashear tu propio firmware, también puedes intentar reinstalar el gestor de arranque.

El gestor de arranque se restaura a través del puerto serie USB (DFU serie) con `adafruit-nrfutil`.

:::danger note
Durante el flasheo, mantén estable la conexión del cable y **NO** lo desconectes, aunque cambie el número del puerto serie.
:::

**Paso 1: Preparación**

- Un dispositivo de la Serie Wio Tracker L1 (L1 / L1 Pro)
- Un cable USB de datos que funcione correctamente (no un cable solo de carga)
- Un ordenador con Windows, macOS o Linux, Python 3 y pip
- El paquete del gestor de arranque: [Haz clic aquí para descargar el gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — NO extraigas el ZIP; `adafruit-nrfutil` lo utiliza tal cual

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

Instala `adafruit-nrfutil` con pipx:

```
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

En Fedora, utiliza `sudo dnf install pipx` en lugar de apt. Vuelve a abrir la terminal y, a continuación, verifica:

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

:::note
Comprueba siempre la versión con `adafruit-nrfutil version`. NO utilices `adafruit-nrfutil --version`.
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

El dispositivo suele aparecer como `/dev/ttyACM0`; si no aparece nada en la lista, prueba también `ls /dev/ttyUSB*`.

</TabItem>
</Tabs>

**Paso 4: Flashear el gestor de arranque**

Sustituye el puerto por el que encontraste en el paso 3:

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

`--touch 1200` reinicia el dispositivo en modo DFU, por lo que el puerto serie suele cambiar y el primer comando puede detenerse con una traza de error como esta:

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

Esto NO es un fallo: el dispositivo ya ha entrado en modo DFU en un puerto NUEVO. En el ordenador con Windows utilizado para la prueba, por ejemplo, cambió de `COM43` a `COM45`:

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

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**Paso 6: Confirma el resultado**

El flasheo se realizó correctamente cuando la salida termina con `Device programmed.`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

Después, aparece una unidad UF2 en tu PC (captura de pantalla del PC con Windows utilizado en la prueba). Su etiqueta de volumen varía según la compilación del gestor de arranque: la unidad probada mostraba `XIAO-BOOT`. Esta etiqueta NO es un criterio para determinar si el proceso se realizó correctamente; no juzgues el resultado por el nombre de la unidad ni por `INFO_UF2.TXT`:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**Paso 7: Reinstala el firmware de la aplicación**

:::warning
Restaurar el gestor de arranque NO reinstala el firmware de la aplicación: el dispositivo seguirá sin tener un firmware funcional hasta que lo flashees de nuevo.
:::

Cuando hayas completado los pasos anteriores, sigue las instrucciones de [Flasheo del firmware](https://wiki.seeedstudio.com/es/get_started_with_other_mesh_firmware/#flasheo-del-firmware) para flashear el firmware de la aplicación.

**Solución de problemas**

- `adafruit-nrfutil` no se reconoce después de la instalación: añade el directorio de scripts de usuario de Python a tu PATH (`Scripts` en Windows, `bin` dentro de tu directorio personal en macOS); en Linux, vuelve a abrir la terminal después de ejecutar `pipx ensurepath`.
- Puerto ocupado / acceso denegado: cierra los monitores serie, las pestañas de herramientas de flasheo web, Arduino IDE o cualquier otra aplicación que esté utilizando el puerto.
- `FileNotFoundError: could not open port ...` después de `Touched serial port ...`: el dispositivo entró en modo DFU en un puerto nuevo; sigue el paso 5.
- No se puede entrar en modo DFU: consulta [No se puede entrar en DFU y entrada manual en modo DFU](https://wiki.seeedstudio.com/es/get_started_with_other_mesh_firmware/#no-se-puede-entrar-en-DFU--entrada-en-modo-DFU-manualmente).

**Recuperación manual mediante DFU**

Si `--touch 1200` no puede poner el dispositivo en modo DFU (por ejemplo, si el firmware no responde en absoluto), entra manualmente: conecta el dispositivo, pulsa `Reset` dos veces (el LED amarillo permanece encendido), busca el puerto serie DFU como se indica en el paso 3 y ejecuta el comando del paso 5 en ese puerto SIN `--touch 1200`. El resultado correcto es el mismo que en el paso 6.

### No se puede entrar en DFU y entrada manual en modo DFU

Conecta el dispositivo a tu PC y pulsa el botón `Reset` dos veces: el LED amarillo permanece encendido y aparece un puerto serie DFU en tu PC.

Para flashear el gestor de arranque en este modo, sigue las instrucciones de [Dispositivo inutilizado y recuperación del gestor de arranque](https://wiki.seeedstudio.com/es/get_started_with_other_mesh_firmware/#dispositivo-inutilizado--instalación-del-gestor-de-arranque), pero omite `--touch 1200`: el dispositivo ya está en modo DFU.

### Salir del modo DFU

Pulsa el botón `Reset` una vez para salir del modo DFU.

### El dispositivo se apaga automáticamente

#### Descripción

- Después de encenderse, el dispositivo se apaga o reinicia automáticamente al cabo de un tiempo.
- El registro del puerto serie funcionó durante un tiempo y luego se detuvo.

 Esto puede deberse a que se reinició o apagó el dispositivo manualmente y de forma forzada mientras se encontraba en alguno de los siguientes estados: sin haber terminado el proceso de transmisión de mensajes, durante la configuración......

#### Solución de problemas

[Borra la memoria flash](https://wiki.seeedstudio.com/es/get_started_with_other_mesh_firmware/#borrado-de-flash-1) del firmware

### Restablecimiento de fábrica

Si deseas restaurar la configuración predeterminada, puedes realizar un restablecimiento de fábrica. Hay dos métodos para hacerlo.

- [Borra la memoria flash](https://wiki.seeedstudio.com/es/get_started_with_other_mesh_firmware/#borrado-de-flash-1) del firmware

- Haz clic en el botón `Factory Reset` de la aplicación. El dispositivo se reiniciará automáticamente con la configuración de fábrica.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FactoryReset.jpg" alt="pir" width={400} height="auto" /></p>

### Calidad de la señal

- **SNR** refleja la calidad del enlace de comunicación. Los dispositivos normales suelen funcionar por encima de -7 dB. Un dispositivo con una SNR inferior a -10 dB presenta un rendimiento deficiente.

- **RSSI** está determinado conjuntamente por el dispositivo y su entorno. Un dispositivo normal suele funcionar por encima de -110 dBm. Se considera que un dispositivo con un RSSI inferior a -115 dBm tiene un rendimiento deficiente.

    Para obtener la mejor señal, utiliza el dispositivo en una zona abierta, sin obstáculos y con interferencias mínimas.

### ¿Por qué un nodo no puede recibir mis mensajes?

Si recibes con regularidad los anuncios de otro nodo, pero él rara vez recibe los tuyos, es posible que tengas un **enlace asimétrico**. Las diferencias de potencia de transmisión o la interferencia cerca de un receptor pueden hacer que una dirección sea menos fiable. Un solo anuncio perdido no indica por sí solo un fallo de hardware.

1. Haz coincidir la frecuencia, el ancho de banda, el factor de dispersión y la tasa de codificación en ambas radios.
2. A corta distancia y en un área abierta, envía por turnos un **anuncio de cero saltos**. Comprueba si aparece un anuncio nuevo en cada extremo. Un anuncio de inundación puede viajar a través de repetidores y no puede confirmar un enlace directo.
3. Repite la prueba a la distancia original. Si solo una radio deja de recibir anuncios, eleva las antenas o aleja esa radio de las fuentes de interferencia e inténtalo de nuevo.
4. Antes de probar un mensaje privado, confirma que ambas radios recibieron los anuncios de la otra. Si **Ping** está disponible, una respuesta confirma un recorrido de ida y vuelta.

### Antena compatible

Si necesitas una antena de repuesto para el L1 Pro, [haz clic aquí](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html) para conseguir una.

## Recursos

- [Gestor de arranque (paquete DFU serie)](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) Archivo de referencia para impresión 3D](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2 Nuevo joystick de cuatro direcciones) Archivo de referencia para impresión 3D](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [Concurso de diseño de carcasas para L1](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
- [Archivo de contorno](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Wio%20Tracker%20L1%20outline.dxf)
- [Certificación TELEC](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/WioL1series-TELEC.pdf)
- [Certificación FCC](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20FCC%20Certification.pdf)
- [Certificación CE](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20CE%20Certification.pdf)
- [Prueba de consumo de energía y cálculo de la duración de la batería](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20Power%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)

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