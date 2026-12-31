---
description: Comienza a usar el reSpeaker XVF3800 USB 4-Mic Array, un módulo de interfaz de voz de alto rendimiento con captura de voz y compatibilidad multiplataforma mediante USB o I2C.
title: Primeros pasos con reSpeaker XVF3800 USB Mic Array
keywords:
  - reSpeaker
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array.webp
slug: /respeaker_xvf3800_introduction
sku: 101991441,114993701
last_update:
  date: 11/16/2026
  author: Kasun Thushara
createdAt: '2025-08-20'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/respeaker_xvf3800_introduction/
---

# Primeros pasos con reSpeaker XVF3800

## Descripción general

El reSpeaker XVF3800 USB 4-Mic Array es una matriz circular profesional de 4 micrófonos con XMOS XVF3800, que ofrece AEC, AGC, DoA, formación de haces, VAD, supresión de ruido, eliminación de reverberación, captura de voz de 360° (hasta 5 m) y dos modos de funcionamiento para aplicaciones de voz avanzadas.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/banner-new.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-USB-Mic-Array-p-6488.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

## Características

- **Actualización del chip** :De XVF3000 a XVF3800

- **Matriz de cuatro micrófonos** :4 micrófonos de alto rendimiento en disposición circular para capturar voz de campo lejano en 360° hasta 5 metros

- **Procesamiento de audio avanzado** :Impulsado por XVF3800 con AEC, formación de múltiples haces, eliminación de reverberación, detección de DoA, supresión dinámica de ruido y rango de AGC de 60 dB

- **Número de serie único del dispositivo** :El número de serie integrado permite implementaciones con varios dispositivos y una gestión avanzada de estos

- **Dos modos de funcionamiento** :Modo USB de conexión inmediata para conectarse al instante a un PC y modo INT-Device (I2S) para integrarse con sistemas embebidos, configurables mediante comandos USB o I2C al cambiar el firmware correspondiente

- **Compatible con código abierto** :Funciona con dispositivos anfitriones USB (Windows, macOS, Raspberry Pi OS) y dispositivos anfitriones I2S (XIAO Serie, ESP32, Arduino).

- **Indicadores visuales** :Los LED RGB programables y los indicadores de estado muestran el estado del dispositivo y la actividad de voz

- **Calidad de audio igual o superior** :en comparación con el modelo anterior

- **Amplificador de altavoz integrado**: Permite conectar un altavoz de 5 W y 4 Ω mediante el conector JST y proporciona una salida AUX de 3,5 mm para auriculares.

:::note
Cuando tanto el conector de audio de 3,5 mm como el altavoz JST están conectados, el audio se reproduce únicamente a través del conector de 3,5 mm y el altavoz JST se silencia automáticamente.
:::

## Descripción general del hardware

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/no-xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### Componentes principales

| **Componente / Característica**       | **Descripción**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Procesador de audio principal**      | **XMOS XVF3800**, se encarga del procesamiento de audio, incluidos AEC, formación de haces, supresión de ruido, etc.       |
| **Matriz de micrófonos**          | **Cuatro micrófonos PDM MEMS** en disposición circular, compatibles con la **captura de voz de campo lejano en 360° (5 m)**. |
| **Códec de audio**               | **TLV320AIC3104**, se encarga de la conversión y salida de audio.                                              |
| **Amplificador**               | **LM48511**, amplificador de clase D                                              |
| **LED RGB**                  | **12 LED RGB WS2812** direccionables individualmente para indicaciones visuales (p. ej., estado y actividad de voz). |
| **Botón de silencio**               | Púlsalo para **silenciar o activar** la entrada del micrófono.                                                       |
| **LED indicador de silencio**        | Se enciende (normalmente en rojo) para indicar que el audio está silenciado.                                               |
| **Botón de reinicio**              | Reinicio por hardware de la placa o el sistema.                                                                 |
| **Puerto USB tipo C**           | Se utiliza tanto para **alimentación como para datos** (compatible con USB Audio Class 2.0).                                    |
| **Conector AUX de 3,5 mm para auriculares**  | Salida de audio para auriculares o altavoces activos.                                                      |
| **Conector de altavoz**         | **Interfaz JST para altavoz**, compatible con **altavoces amplificados de 5 W**.                                       |
| **Contactos de depuración**                | Acceso de depuración para **XTAG4** u otros programadores.                                                     |
| **Conectores I2C e I2S**         | Conectores accesibles para la **comunicación I2C e I2S** con dispositivos externos.                             |
| **Contactos de E/S sin usar (XIAO)**     | Contactos de soldadura de E/S adicionales conectados al módulo XIAO.                                                 |
| **Comunicación I2S e I2C**   | Permite la conexión a dispositivos anfitriones externos como Raspberry Pi, PC, etc., mediante estos protocolos.             |
| **Modos USB e INT-Device**    | Funcionamiento en dos modos: USB de conexión inmediata o modo de dispositivo interno INT mediante I2S.                          |
| **Número de serie único**      | **Número de serie del dispositivo** integrado para identificación y gestión de varios dispositivos.                               |
| **Compatibilidad con código abierto** | Funciona con **Arduino, Raspberry Pi, PC/Mac** y es compatible con **XIAO Serie**.                   |
| **Funciones de audio avanzadas**   | AEC, formación de haces, eliminación de reverberación, **detección de DoA**, supresión de ruido basada en DNN y AGC de 60 dB.         |
| **Indicadores visuales**           | El estado del dispositivo y la actividad de audio se muestran mediante **patrones de LED RGB** e **indicadores de estado**.            |
| **Calidad de audio**             | Igual o superior a la de los **diseños anteriores basados en XVF3000**.                                         |

:::note
El reSpeaker XVF3800 se ofrece en dos variantes: una sin XIAO y otra con el XIAO ESP32S3 integrado. La versión sin XIAO funciona con el firmware USB predeterminado. Para usar la versión con XIAO integrado, debes flashear el firmware diseñado para el **modo INT-Device (I2S)**. Para obtener instrucciones detalladas de configuración, consulta la [guía oficial de la wiki](/es/respeaker_xvf3800_xiao_getting_started).
:::

### Compatibilidad con XIAO ESP32S3

- Entrada y salida I2S estéreo con múltiples opciones de salida; interfaz I2C para configurar y gestionar los parámetros del XVF3800.
- Reinicio de XIAO mediante un pin de E/S
- Interfaz y contactos de soldadura

### Distribución de pines

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/gpio_sk.png" alt="pir" width={600} height="auto" /></p>

### Descripción general de GPIO

El reSpeaker XVF3800 ofrece 3 pines de entrada (GPI) y 5 pines de salida (GPO) para control externo. Puedes utilizarlos para leer el estado de los botones o controlar hardware como el LED de silencio, el amplificador o los LED.

| **Nombre del pin** | **Dirección** | **Función**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | Entrada (RO)    | Estado del botón de silencio (alto cuando está suelto)              |
| X1D13        | Entrada (RO)    | Flotante                                             |
| X1D34        | Entrada (RO)    | Flotante                                             |
| X0D11        | Salida (RW)   | Flotante                                             |
| X0D30        | Salida (RW)   | Control del LED de silencio y del silenciamiento del micrófono (alto = silencio)            |
| X0D31        | Salida (RW)   | Activación del amplificador (bajo = activado)                     |
| X0D33        | Salida (RW)   | Control de alimentación de los LED WS2812 (alto = encendido)                 |
| X0D39        | Salida (RW)   | Flotante                                             |

## Primeros pasos

### Preparación del hardware

- Cable USB tipo C  
- Ordenador anfitrión o Raspberry Pi

### Preparación del software

### Uso inmediato

:::note

Para garantizar una captación de voz óptima y el funcionamiento correcto de los algoritmos de audio, asegúrate de que la abertura del micrófono en la parte posterior del dispositivo esté orientada hacia la fuente de sonido. La abertura del micrófono se encuentra en el lado que lleva impreso el logotipo de Seeed Studio.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

#### DOA (dirección de llegada)

Puedes observar cómo la matriz de LED sigue la dirección de la voz entrante.

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/nYxsTq_2bw4"
          title="reSpeaker XVF3800 Plug & Play: Boot Light Show and DOA Demo"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

#### Botón de silencio

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.jpg" alt="pir" width={600} height="auto"/></p>

El **botón de silencio** de tu reSpeaker se utiliza para **desactivar temporalmente la captura de voz** de la matriz de micrófonos.
¿Qué ocurre cuando pulsas el botón de silencio?

- Los **micrófonos se silencian**: las voces externas dejan de capturarse o procesarse.
- Se **enciende un LED rojo** para indicar que **el modo de silencio está activo**.
- Esto significa que el reSpeaker **no enviará ninguna entrada de audio** a tu ordenador o dispositivo anfitrión.

**Pruébalo con Audacity**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.gif" alt="pir" width={600} height="auto"/></p>

#### Botón de reinicio

El botón de reinicio (RST) permite reiniciar el XVF3800 por hardware: al pulsarlo, reinicia el chip y vuelve a inicializar el sistema desde el principio, como si se apagara y encendiera por completo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/reset.gif" alt="pir" width={600} height="auto"/></p>

#### Conexión de altavoces

El reSpeaker XVF3800 proporciona dos interfaces de salida de audio:

- **Conector JST para altavoz:** Para conectar un altavoz pasivo.
- **Salida de audio de 3,5 mm:** Para conectar auriculares o altavoces activos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/audio.gif" alt="pir" width={600} height="auto"/></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/speaker.jpg" alt="pir" width={600} height="auto"/></p>

**Conexión del altavoz con la carcasa**

Para el reSpeaker XVF3800 con carcasa, recomendamos utilizar la salida de audio de 3,5 mm para conectar altavoces activos o auriculares con cable sin abrir la carcasa.

Para conectar un altavoz pasivo, [abre la carcasa](#cómo-puedo-abrir-la-carcasa-sin-dañarla) y conecta el altavoz al conector JST para altavoz de la placa. El cable del altavoz puede pasarse por el orificio de montaje de la cubierta inferior, como se muestra a continuación.

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_speaker_connection.jpg" alt="Passive speaker connection and cable routing with the XVF3800 enclosure" width={600} />
</p>

Pasar el cable de esta manera puede impedir que el dispositivo quede apoyado de forma plana sobre una superficie.

:::note

**Cómo utilizar la cancelación de eco acústico (AEC)**

Para utilizar AEC, recomendamos conectar el altavoz al conector JST para altavoz de la placa o a la salida de audio de 3,5 mm. Envía el audio de reproducción al XVF3800 mediante USB o I2S, según el firmware utilizado.

Con esta configuración, el XVF3800 utiliza el audio de reproducción como señal de referencia de AEC para reducir los ecos acústicos captados por los micrófonos. **No se requiere ninguna conexión adicional para la señal de referencia.**

:::

#### Modo seguro

El modo seguro es un modo especial de recuperación del reSpeaker XVF3800 que permite flashear firmware mediante USB DFU o I2C para dispositivos como Raspberry Pi y ESP32. Si anteriormente flasheaste el firmware I2S y quieres volver al firmware USB, puedes entrar en modo seguro y volver a flashear el firmware USB mediante USB DFU.

:::note
Cada tipo de firmware del reSpeaker XVF3800 admite diferentes métodos de actualización:

- El **firmware USB** solo admite **USB DFU**, lo que significa que puedes actualizar el dispositivo mediante una conexión USB. Sin embargo, **no admite I2C DFU**.

- El **firmware I2S** funciona a la inversa: admite **I2C DFU**, lo que permite actualizar el firmware mediante una interfaz I2C, pero **no admite USB DFU**.

- El **firmware del modo seguro**, almacenado en la partición de fábrica, es el más flexible. Admite **tanto USB DFU como I2C DFU**.

:::

**Cuándo utilizar el modo seguro**

- El firmware no funciona correctamente (por ejemplo, no se detecta el USB o el LED no se enciende como se espera).
- Necesitas volver a flashear un firmware nuevo, pero el actual no responde.
- Flasheaste algo incorrecto por accidente y quieres recuperar el dispositivo.

**Cómo entrar en modo seguro**

- Apaga el dispositivo por completo.
- Mantén pulsado el botón de silencio.
- Mientras mantienes pulsado el botón de silencio, vuelve a conectar la alimentación.
- El LED rojo comenzará a parpadear, lo que confirma que el dispositivo está en modo seguro.
- Ahora el dispositivo ejecuta el firmware del modo seguro almacenado en la partición de fábrica.

### Actualizar el firmware

Las imágenes de firmware USB e I2S están disponibles en el repositorio oficial de GitHub. Puedes elegir y flashear el firmware adecuado según los requisitos de tu aplicación. Para obtener más información y acceder a las descargas, consulta el [enlace de GitHub](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

:::note
**NO** utilices "save as" para descargar los archivos de firmware de GitHub, ya que se dañarán. Clona el repositorio o utiliza "Download as ZIP" para descargar el repositorio completo (y todos los archivos incluidos) como archivo ZIP.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

### Firmware USB

El firmware USB está destinado a sistemas anfitriones como Windows, Linux y macOS. El registro de cambios oficial del firmware USB indica que la versión actual es la v2.1.0, y el directorio actual de firmware contiene estas imágenes v2.1.0:

| Imagen de firmware | Perfil USB indicado en el repositorio |
| --- | --- |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0.bin` | Imagen USB estándar v2.1.0. Su nombre de archivo no indica una frecuencia de muestreo ni un número de canales. |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_16k6ch.bin` | Imagen USB de 16 kHz y 6 canales. |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_48k2ch.bin` | Imagen USB de 48 kHz y 2 canales. |

Elige la imagen cuyo perfil indicado coincida con tu aplicación. Para la captura USB de dos canales a 48 kHz, utiliza exactamente la imagen `_48k2ch`; no deduzcas que se admiten 48 kHz a partir del nombre de archivo genérico de la v2.1.0.

El directorio de firmware y el registro de cambios no publican un volcado de descriptores de clase de audio USB para estos archivos binarios. Después de flashear, verifica los formatos que comunica el sistema anfitrión antes de configurar la aplicación de grabación. No afirmes que se admite una profundidad de muestra USB ni ninguna combinación adicional de frecuencia de muestreo y canales sin pruebas en los descriptores del dispositivo.
</TabItem>

 <TabItem value="I2S" label="I2S / HA">

### Firmware I2S e integración con Home Assistant

El firmware I2S está destinado a utilizarse cuando el dispositivo está conectado a un microcontrolador anfitrión como el **XIAO ESP32S3**. Elige el firmware XMOS cuya frecuencia de muestreo y función de reloj I2S coincidan con las de tu ESP32 u otro dispositivo conectado.

| Firmware | Frecuencia de muestreo | Función del XVF3800 | Función requerida del dispositivo conectado |
| --- | --- | --- | --- |
| [`respeaker_xvf3800_i2s_master_v1.0.9_48k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_master_v1.0.9_48k.bin) | 48 kHz | Maestro | Esclavo |
| [`respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin) | 16 kHz | Esclavo | Maestro |

Para configuraciones de Home Assistant / ESPHome que requieren que el XVF3800 proporcione señales de reloj I2S de 48 kHz, utiliza **respeaker_xvf3800_i2s_master_v1.0.9_48k.bin** y configura el ESP32 como esclavo I2S.

"Maestro" y "esclavo" describen quién proporciona BCLK y WS/LRCLK, independientemente de la dirección de transmisión o recepción de audio.

Estas imágenes se ejecutan en el XMOS XVF3800. El ESP32 requiere su propio firmware de aplicación compatible.

Consulta el [directorio de firmware I2S y el registro de cambios](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares/i2s) para conocer los archivos actuales y los cambios específicos de cada versión. Las imágenes anteriores se almacenan en `old_firmwares`.

</TabItem>
</Tabs>

Conecta el reSpeaker XVF3800 a tu PC mediante el cable USB. Ten en cuenta que debes utilizar el puerto USB-C de XMOS (cerca del conector de 3,5 mm) para flashear el firmware de XMOS.

#### Instalar DFU Util

[`dfu-util`](http://dfu-util.sourceforge.net/) es una herramienta de línea de comandos para actualizar el firmware de dispositivos mediante USB.

<Tabs>
<TabItem value="windows" label="Windows">

- Descarga `dfu-util-0.11-binaries.tar.xz` y extráelo, por ejemplo, en `D:\dfu-util-0.11-binaries\win64\`  
  [Enlace de descarga](http://dfu-util.sourceforge.net/)

- Añade la ruta de `dfu-util.exe` a la variable `Path` del sistema:  
  `My Computer > Properties > Advanced > Environment Variables > Path`

- Abre **Command Prompt** (`cmd`) y verifica la instalación:

```bash
dfu-util -V
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image.png" alt="pir" width={600} height="auto"/></p>

- Conecta el reSpeaker XVF3800 y comprueba que se detecte el dispositivo:

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> Si aparece:  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> Continúa con el paso de instalación del controlador que se indica a continuación.

- Instala [Zadig](https://zadig.akeo.ie/)  
  - Abre Zadig → `Options > List All Devices`  
  - Selecciona `reSpeaker 3800` o `reSpeaker XVF3800 4-Mic Array`  
  - Instala el controlador **WinUSB**  
  - Apaga y vuelve a encender el dispositivo  
  - Ejecuta `dfu-util -l` de nuevo para confirmar la detección.

</TabItem>

 <TabItem value="macos" label="macOS">

- Instala dfu-util con Homebrew:

```bash
brew install dfu-util
```

- Comprueba si se detecta el dispositivo:

```bash
dfu-util -l
```

**Salida esperada:**

```
dfu-util -l
dfu-util 0.11

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2021 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

</TabItem>

<TabItem value="linux" label="Linux">

- Instala dfu-util:

```bash
sudo apt install dfu-util
```

- Conecta el XVF3800 y comprueba que se detecte:

```bash
sudo dfu-util -l
```

**Salida esperada:**

```bash
pi@raspberrypi:~ $ sudo dfu-util -l
dfu-util 0.9

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2016 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

  </TabItem>
</Tabs>

#### Flashear el firmware

Descarga el repositorio completo de firmware de GitHub aquí: [`XMOS XVF 3800`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

- Ejecuta el siguiente comando para flashear el firmware

```bash

dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- En Linux, ejecútalo con sudo

```bash
sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- La opción `-R` reiniciará automáticamente la placa después del flasheo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image3.png" alt="pir" width={600} height="auto"/></p>

- Comprueba de nuevo la versión del firmware con el comando `dfu-util -l` para asegurarte de que se ha flasheado el nuevo firmware

## Grabación y reproducción

<Tabs>
<TabItem value="windows" label="Windows">

### Configurar Audacity (Windows)

1. Abre **Audacity**
2. Ve a **Audio Setup > Audio Settings**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw1.png" alt="pir" width={600} height="auto"/></p>

3. Configura:
   - **Host**: `Windows WASAPI`
   - **Recording Device**: `reSpeaker 3800`
   - **Channels**: `2 (Stereo)`
   - **Sample Rate**: `16000 Hz` (tanto para **Project** como para **Default Sample Rate**)
   - **Sample Format**: `24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw2.png" alt="pir" width={600} height="auto"/></p>

1. Haz clic en **OK**
2. ¡Ya puedes empezar a grabar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### Configurar Audacity (macOS)

1. Abre **Audacity**
2. Ve a **Audio Setup** y selecciona **reSpeaker 3800** como **Recording Device**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. Ve a **Audio Setting** y configura:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**: `reSpeaker 3800`
- **Channels**: `2 (Stereo)`
- **Sample Rate**: `16000 Hz` (tanto para **Project** como para **Default Sample Rate**)
- **Sample Format**: `24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac4.png" alt="pir" width={600} height="auto"/></p>

4. Haz clic en **OK**
5. ¡Ya puedes grabar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac5.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="linux" label="Raspberry Pi / Linux">

### Grabación en Raspberry Pi (línea de comandos)

1. **Busca el número de la tarjeta de sonido**:

```bash
arecord -l
```

Ejemplo de salida:

```
**** List of CAPTURE Hardware Devices ****
card 4: Array [reSpeaker XVF3800 4-Mic Array], device 0: USB Audio [USB Audio]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

 En este caso, **el número de tarjeta es 4**

---

2. **Graba audio (5 segundos)**:

```bash
arecord -D plughw:4,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 Sustituye `4` por el número real de tu tarjeta de sonido

---

3. **Ajustar el volumen de reSpeaker XVF3800 en ALSA**

```bash
alsamixer
```

En alsamixer, usa las teclas de flecha izquierda y derecha para desplazarte hasta el dispositivo de sonido correcto. Usa la tecla de flecha arriba para aumentar el volumen.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **Reproducción**:

```bash
aplay -D plughw:4,0 output.wav
```

### Grabación en Raspberry Pi (Audacity)

1. **Instala Pi-Apps (si aún no está instalado)**

Abre una terminal en tu Raspberry Pi. Ejecuta el siguiente comando para instalar Pi-Apps

```bash
wget -qO- https://raw.githubusercontent.com/Botspot/pi-apps/master/install | bash
```

Espera a que finalice la instalación. Aparecerá un nuevo icono de Pi-Apps en tu menú.

2. **Instala Audacity mediante Pi-Apps**

3. **Configura la entrada y salida de audio**

- Haz clic en "Audio Setup" en la barra de herramientas.
- Selecciona "Audio Settings" en el menú desplegable.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-1.PNG" alt="pir" width={600} height="auto"/></p>

- En la ventana Audio Settings:
  - Elige el Recording Device correcto (por ejemplo, reSpeaker XVF3800).
  - Elige el Playback Device adecuado (por ejemplo, reSpeaker XVF3800).
  - Asegúrate de que Host esté configurado como ALSA para obtener la mejor compatibilidad con Raspberry Pi.
- Haz clic en OK para aplicar la configuración.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **Graba y reproduce audio**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## ¿Cómo ajustar los parámetros?

El ajuste permite a los usuarios configurar los parámetros de los algoritmos de audio integrados y comunicarse directamente con el chip XMOS.

Se proporciona una interfaz de control específica en Python para configurar parámetros e interactuar con el dispositivo.

[**Directorio de control de Python**](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/python_control)

Con los scripts de Python proporcionados, puedes:

- Configurar los parámetros de los algoritmos de audio integrados
- Obtener datos de DoA (dirección de llegada)
- Obtener datos de VAD (detección de actividad de voz)
- Controlar los LED integrados
- Controlar la cadena de procesamiento de voz
- Comunicarte directamente con el dispositivo XMOS

**Requisitos del sistema**

Se requieren las siguientes dependencias para usar la interfaz de control de Python:

- Python 3.6 o posterior
- Biblioteca de Python `pyusb`
- Biblioteca del sistema `libusb`

### Instalación y dependencias

Instala la dependencia de Python necesaria con:

```bash
pip install pyusb
```

Según tu sistema operativo, es posible que también debas instalar el paquete `libusb` por separado.

### Uso

**Sintaxis básica**

```bash
python xvf_host.py [options] command [value(s)...]
```

**Opciones de comandos**

| Opción         | Descripción                                           |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | Enumera todos los comandos compatibles con información detallada |
| `--vid`        | Establece el ID de proveedor USB (predeterminado: `0x2886`) |
| `--pid`        | Establece el ID de producto USB (predeterminado: `0x001A`) |
| `--values`     | Proporciona valores para los comandos de escritura (opcional) |

### Ejemplos de uso

**Enumerar los comandos disponibles**

Muestra todos los comandos de firmware compatibles.

```bash
python xvf_host.py --list
```

**Leer la versión del firmware**

Obtiene la versión del firmware que se ejecuta actualmente en el dispositivo.

```bash
python xvf_host.py VERSION
```

**Ejemplo de salida**

```text
VERSION: [2, 0, 7]
```

**Leer la dirección de llegada (DOA)**

Obtiene la dirección detectada de la fuente de sonido.

```bash
python xvf_host.py DOA_VALUE
```

**Ejemplo de salida**

```text
DOA_VALUE: [135]
```

**Establecer el color de los LED**

Configura el color de los LED mediante un valor RGB hexadecimal.

```bash
python xvf_host.py LED_COLOR --values 0xFF0000
```

**Establecer el brillo de los LED**

Ajusta el porcentaje de brillo de los LED.

```bash
python xvf_host.py LED_BRIGHTNESS --values 50
```

**Leer la geometría de la matriz de micrófonos**

Obtiene las coordenadas de los micrófonos utilizadas por los algoritmos de procesamiento acústico.

```bash
python xvf_host.py AEC_MIC_ARRAY_GEO
```

**Ejemplo de salida**

```text
AEC_MIC_ARRAY_GEO:
[0.033, -0.033, 0.000,
 0.033,  0.033, 0.000,
-0.033,  0.033, 0.000,
-0.033, -0.033, 0.000]
```

## Aplicación reSpeaker XVF_HOST

La aplicación `xvf_host` es una utilidad del equipo anfitrión que se utiliza para comunicarse con el reSpeaker XVF3800 mediante USB. Permite leer o modificar los parámetros de control del XVF3800, comprobar la versión del firmware, leer valores GPIO y acceder a funciones como la dirección de llegada (DoA).


La aplicación de control del equipo anfitrión se encuentra [aquí](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)

### Archivos de la aplicación del equipo anfitrión

La aplicación del equipo anfitrión se encuentra en el directorio `host_control` del repositorio.

Los directorios habituales de las plataformas incluyen:

```text
host_control/
├── linux_x86_64/
├── mac_arm64/
├── win32/
└── ...
```

Cada directorio de plataforma contiene la aplicación del equipo anfitrión y las bibliotecas que esta requiere.

Por ejemplo:

**Windows**

```text
host_control/win32/
├── command_map.dll
├── device_usb.dll
└── xvf_host.exe
```

**Linux**

```text
host_control/linux_x86_64/
├── libcommand_map.so
├── libdevice_usb.so
└── xvf_host
```

**macOS**

```text
host_control/mac_arm64/
├── libcommand_map.dylib
├── libdevice_usb.dylib
├── libusb-1.0.0.dylib
└── xvf_host
```

> **Importante:** Mantén unido el directorio completo de la plataforma al copiar la aplicación del equipo anfitrión a otro ordenador. El ejecutable depende de las bibliotecas ubicadas en el mismo directorio.

<Tabs>
<TabItem value="windows" label="Windows">

**1. Conecta el XVF3800**

Conecta el reSpeaker XVF3800 al PC con Windows mediante USB.

**2. Abre el símbolo del sistema o PowerShell**

Ve al directorio de la aplicación del equipo anfitrión para Windows:

```powershell
cd C:\path\to\reSpeaker_XVF3800_USB_4MIC_ARRAY\host_control\win32
```

**3. Comprueba la aplicación del equipo anfitrión**

Ejecuta:

```powershell
xvf_host.exe --help
```

Si la aplicación funciona correctamente, se mostrará la información de ayuda.

Para mostrar todos los comandos de control disponibles:

```powershell
xvf_host.exe --list-commands
```

La opción `--list-commands` muestra los comandos compatibles con la aplicación del equipo anfitrión.

**4. Comprueba la conexión del XVF3800**

Ejecuta:

```powershell
xvf_host.exe VERSION
```

Si la conexión se establece correctamente, debería aparecer una salida similar a esta:

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

La versión del firmware dependerá del firmware instalado en el XVF3800.

El comando `VERSION` es una forma sencilla de verificar que `xvf_host.exe` puede comunicarse con el XVF3800.

**5. Lee los valores GPI**

```powershell
xvf_host.exe GPI_READ_VALUES
```

**6. Lee los valores GPO**

```powershell
xvf_host.exe GPO_READ_VALUES
```

**7. Lee la dirección de llegada (DoA)**

```powershell
xvf_host.exe AEC_AZIMUTH_VALUES
```

El valor de azimut devuelto se puede utilizar para determinar la dirección detectada de la fuente de sonido.

**8. Enumerar los comandos disponibles**

Para ver todos los comandos de la aplicación anfitriona disponibles para el XVF3800:

```powershell
xvf_host.exe --list-commands
```

A continuación, puedes utilizar cualquier comando compatible con:

```powershell
xvf_host.exe <COMMAND>
```

Por ejemplo:

```powershell
xvf_host.exe VERSION
```

</TabItem>

<TabItem value="linux" label="Linux">

**1. Conectar el XVF3800**

Conecta el reSpeaker XVF3800 al ordenador Linux mediante USB.

**2. Acceder al directorio de la aplicación anfitriona para Linux**

Para un sistema Linux x86-64:

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/linux_x86_64
```

**3. Conceder permiso de ejecución a la aplicación**

Ejecuta:

```bash
chmod +x xvf_host
```

**4. Comprobar la aplicación anfitriona**

Ejecuta:

```bash
./xvf_host --help
```

Para mostrar todos los comandos de control disponibles:

```bash
./xvf_host --list-commands
```

**5. Comprobar la conexión del XVF3800**

Ejecuta:

```bash
./xvf_host VERSION
```

Si la conexión se establece correctamente, debería aparecer una salida similar a esta:

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

La versión del firmware dependerá del firmware instalado en el XVF3800.

El comando `VERSION` es una forma sencilla de verificar que `xvf_host` puede comunicarse con el XVF3800.

**6. Si se deniega el permiso USB**

Si la aplicación no puede acceder al dispositivo USB debido a los permisos USB de Linux, puedes probarla con:

```bash
sudo ./xvf_host VERSION
```

Si el comando funciona con `sudo` pero no sin él, es probable que el problema esté relacionado con los permisos del dispositivo USB en Linux o con las reglas de udev.

**7. Leer los valores GPI**

```bash
./xvf_host GPI_READ_VALUES
```

**8. Leer los valores GPO**

```bash
./xvf_host GPO_READ_VALUES
```

**9. Leer la dirección de llegada (DoA)**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**10. Enumerar los comandos disponibles**

```bash
./xvf_host --list-commands
```

A continuación, puedes ejecutar un comando compatible mediante:

```bash
./xvf_host <COMMAND>
```

Por ejemplo:

```bash
./xvf_host VERSION
```

</TabItem>

<TabItem value="macos" label="macOS">

**1. Conectar el XVF3800**

Conecta el reSpeaker XVF3800 al Mac mediante USB.

**2. Acceder al directorio de la aplicación anfitriona para macOS**

Para un Mac con Apple Silicon:

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/mac_arm64
```

**3. Conceder permiso de ejecución a la aplicación**

Ejecuta:

```bash
chmod +x xvf_host
```

**4. Comprobar la aplicación anfitriona**

Ejecuta:

```bash
./xvf_host --help
```

Para mostrar todos los comandos de control disponibles:

```bash
./xvf_host --list-commands
```

**5. Comprobar la conexión del XVF3800**

Ejecuta:

```bash
./xvf_host VERSION
```

Si la conexión se establece correctamente, debería aparecer una salida similar a esta:

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

La versión del firmware dependerá del firmware instalado en el XVF3800.

**6. Leer los valores GPI**

```bash
./xvf_host GPI_READ_VALUES
```

**7. Leer los valores GPO**

```bash
./xvf_host GPO_READ_VALUES
```

**8. Leer la dirección de llegada (DoA)**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**9. Enumerar los comandos disponibles**

```bash
./xvf_host --list-commands
```

</TabItem>
</Tabs>

### Comandos comunes

Los siguientes comandos son útiles para realizar pruebas básicas del XVF3800:

| Comando              | Descripción                        |
| -------------------- | ---------------------------------- |
| `--help`             | Mostrar la ayuda de la aplicación anfitriona      |
| `--list-commands`    | Mostrar los comandos disponibles del XVF3800 |
| `VERSION`            | Leer la versión del firmware del XVF3800  |
| `GPI_READ_VALUES`    | Leer los valores GPI                    |
| `GPO_READ_VALUES`    | Leer los valores GPO                    |
| `AEC_AZIMUTH_VALUES` | Leer el valor actual de DoA/azimut |


Puedes encontrar más comandos [aquí](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)


## Aplicación reSpeaker Console

Hemos preparado una aplicación de escritorio para controlar y configurar tu dispositivo reSpeaker.

Con esta aplicación, puedes:

- Conectarte a tu dispositivo reSpeaker
- Configurar los ajustes de audio (supresión de ruido, ganancia, AEC y configuración de canales)
- Supervisar la dirección de llegada (DoA) y la detección de actividad de voz (VAD)
- Controlar los efectos LED
- Ajustar los parámetros del dispositivo

### Instalación de la aplicación

Descarga la versión más reciente desde:

https://github.com/respeaker/respeaker-console/releases

| Plataforma | Arquitectura  | Tipo de paquete         |
| -------- | ------------- | -------------------- |
| Windows  | x64           | `.msi` / `.exe`      |
| macOS    | Apple Silicon | `.dmg` (aarch64)     |
| macOS    | Intel         | `.dmg` (x86_64)      |
| Linux    | x64           | `.deb` / `.AppImage` |

### Windows: configuración del controlador USB

Antes de utilizar la aplicación por primera vez, instala el controlador **WinUSB** mediante **Zadig**.

**Paso 1:** Descarga y ejecuta **Zadig**.

**Paso 2:** Selecciona **Options → List All Devices**.

**Paso 3:** Selecciona **reSpeaker 3800** o **reSpeaker XVF3800 4-Mic Array** en la lista de dispositivos.

**Paso 4:** Elige **WinUSB** como controlador.

**Paso 5:** Haz clic en **Install Driver**.

**Paso 6:** Desconecta y vuelve a conectar el dispositivo.

**Paso 7:** Ejecuta el siguiente comando para verificar que se detecta el dispositivo:

```bash
dfu-util -l
```

:::note
`dfu-util.exe` se incluye con la aplicación, por lo que no es necesario instalarlo por separado.
:::

### Linux: instalar dfu-util y configurar los permisos USB

Instala **dfu-util**:

```bash
sudo apt install dfu-util
```

El acceso USB también requiere una regla de **udev**.

Crea el siguiente archivo:

```text
/etc/udev/rules.d/99-respeaker.rules
```

Añade la siguiente línea:

```text
SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
```

Vuelve a cargar las reglas de udev:

```bash
sudo udevadm control --reload-rules && sudo udevadm trigger
```

Por último, desconecta y vuelve a conectar el dispositivo.

### macOS: instalar dfu-util

Instala **dfu-util** antes de utilizar la función de actualización del firmware.

```bash
brew install dfu-util
```

### Uso de la aplicación

Después de instalar la aplicación, ejecútala para acceder a **reSpeaker Console**.

Veamos cada sección de la barra lateral.

#### Conexión del dispositivo

Primero, conecta tu dispositivo reSpeaker.

1. Haz clic en **Scan Devices**.
2. La aplicación mostrará todos los dispositivos detectados.
3. Selecciona tu dispositivo.
4. Haz clic en **Connect** para establecer la conexión.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/scan.jpg" alt="Device Connection" width={800} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/connect.jpg" alt="Device Connection" width={800} height="auto"/></p>

#### Audio

La pestaña **Audio** te permite configurar y mejorar la cadena de procesamiento de audio.

Aquí puedes configurar:

- Supresión de ruido no estacionario
- Supresión de ruido estacionario
- Control automático de ganancia (AGC)
- Cancelación de eco acústico (AEC)
- Configuración de los canales de salida
- Asignación de los canales izquierdo y derecho

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/audio.jpg" alt="Audio Tab" width={800} height="auto"/></p>

#### Monitorización

La pestaña **Monitor** proporciona una visualización en tiempo real del procesamiento del micrófono.

Puedes supervisar:

- Dirección de llegada (DoA)
- Detección de actividad de voz (VAD)
- Niveles de energía del haz

Estos indicadores te ayudan a verificar que el dispositivo detecta la voz correctamente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/monitor.jpg" alt="Monitor Tab" width={800} height="auto"/></p>

#### LED

La pestaña **LEDs** te permite personalizar el anillo LED.

Las funciones disponibles incluyen:

- Efecto de respiración
- Efecto arcoíris
- Efecto de anillo
- Ajuste del brillo
- Control de la velocidad de animación
- Selección de color RGB

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/led.jpg" alt="LEDs Tab" width={800} height="auto"/></p>

#### Parámetros

La pestaña **Parameters** proporciona acceso a todos los parámetros configurables del dispositivo.

Los ajustes se organizan en categorías como:

- Audio
- Cancelación de eco acústico (AEC)
- Posprocesamiento
- LED / GPIO
- Sistema

Desde esta interfaz, puedes actualizar directamente los valores de los parámetros.

Cada parámetro incluye una descripción para ayudarte a comprender su propósito y el intervalo de valores recomendado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/parameters.jpg" alt="Parameters Tab" width={800} height="auto"/></p>

## Solución de problemas

### ¿El volumen de reproducción del altavoz es insuficiente?

Si el volumen de salida del altavoz del **reSpeaker XVF3800** es demasiado bajo en Linux, es posible que debas ajustar los **niveles del mezclador ALSA** de la tarjeta de sonido XVF3800. Sigue los pasos siguientes para aumentar el volumen de salida.

**Paso 1: Abrir el mezclador ALSA**

1. Abre una terminal.
2. Escribe el siguiente comando y pulsa **Enter**:

   ```bash
   alsamixer
   ```

**Paso 2: Seleccionar la tarjeta de sonido XVF3800**

1. Pulsa **F6** para abrir el menú de selección de la tarjeta de sonido.
2. Utiliza las **teclas de flecha arriba/abajo** para resaltar la tarjeta de sonido **XVF3800**.
3. Pulsa **Enter** para confirmar la selección.

**Paso 3: Ajustar el volumen de PCM-1**

1. Utiliza las **teclas de flecha izquierda/derecha** para desplazarte hasta **PCM-1**.
2. Utiliza la **tecla de flecha arriba** para aumentar el nivel de volumen hasta el **100%**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**Paso 4: Guardar la configuración de ALSA**

1. Pulsa **ESC** para salir de `alsamixer`.
2. Antes de desconectar el XVF3800, ejecuta el siguiente comando para guardar la configuración:

```bash
   sudo alsactl store
   ```

**Paso 5: Opción adicional (mediante PulseAudio)**

Si sigues sin escuchar el sonido con claridad después de ajustar los niveles de ALSA, prueba a instalar **PulseAudio Volume Control** para realizar ajustes de volumen más detallados:

```bash
sudo apt install pavucontrol -y
```

A continuación, puedes abrir **pavucontrol** y aumentar el volumen de salida por encima del 100 % si es necesario.

### Después de reinstalar los controladores USB, mi reSpeaker no graba ni reproduce audio

Desinstala todos los controladores asociados con reSpeaker en el Administrador de dispositivos. Esto resolvió el problema.

### ¿No puedes usarlo como dispositivo de sonido en Windows después de flashear el firmware?

Abre el menú de inicio y escribe Administrador de dispositivos. Busca los dispositivos reSpeaker XVF 3800 relacionados, haz clic derecho en ellos y selecciona Desinstalar dispositivos. Después, reinicia el dispositivo (desconecta y vuelve a conectar el USB) y Windows reinstalará el controlador de tarjeta de sonido adecuado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### ¿Cómo puedo abrir la carcasa sin dañarla?

Puedes usar las uñas para levantar suavemente los bordes de la carcasa. Hay tres pestañas de cierre que sujetan la tapa. Una vez que liberes una de ellas, podrás abrir la carcasa con relativa facilidad. Manipula la carcasa con cuidado para evitar dañar las pestañas o la propia carcasa.

### ¿Por qué no se detecta mi reSpeaker XVF3800 como dispositivo de sonido?

La versión ESP32 de reSpeaker XVF3800 se suministra con firmware I2S de forma predeterminada, por lo que no aparecerá como dispositivo de audio USB al conectarla a un PC. Esta información se menciona en nuestra página de producto de Bazaar y en la documentación oficial.

Si quieres usar el dispositivo como **dispositivo de audio USB**, debes volver a flashearlo con el firmware USB. Sigue estos pasos:

1. **Entra primero en modo seguro:**
   [Instrucciones para el modo seguro](https://wiki.seeedstudio.com/es/respeaker_xvf3800_introduction/#modo-seguro)

2. **Flashea el firmware USB:**
   [Instrucciones para actualizar el firmware](https://wiki.seeedstudio.com/es/respeaker_xvf3800_introduction/#actualizar-firmware)

### ¿Por qué algunos canales no emiten sonido con el firmware de 6 canales del XVF3800?

Es posible que debas habilitar los canales de micrófono sin procesar mediante los controles del mezclador de audio del sistema después de flashear el firmware de 6 canales.

En Linux, comprueba primero el ID de la tarjeta de audio:

```bash
arecord -l
```

Por ejemplo, si el XVF3800 aparece como **tarjeta 1**, habilita los canales de captura y ajusta su volumen:

```bash
amixer -c 1 cset numid=8 on,on,on,on,on,on
amixer -c 1 cset numid=10 60,60,60,60,60,60
```

Ajusta los valores de volumen según sea necesario y guarda la configuración:

```bash
sudo alsactl store 1
```

Después de aplicar esta configuración, los seis canales deberían capturar audio con valores distintos de cero.

**Windows:** Si algunos canales siguen sin emitir sonido, prueba a desinstalar el controlador del dispositivo XVF3800 desde el **Administrador de dispositivos** y, a continuación, desconecta y vuelve a conectar el dispositivo. Esto permite que Windows vuelva a configurar el dispositivo y el controlador.

## ¿Cómo usar comandos I2C para controlar la matriz de micrófonos USB reSpeaker XVF3800 con XIAO ESP32S3?

Proporcionamos una lista detallada de comandos I2C y ejemplos de código. Consulta la sección [Uso de comandos I2C para controlar la matriz de micrófonos USB reSpeaker XVF3800 con XIAO ESP32S3](/es/respeaker_xvf_3800_i2c_list).

## Tutoriales de aplicación

- [Implementa el asistente de voz XiaoZhi AI con XIAO ESP32S3 + reSpeaker XVF3800](/es/respeaker_xvf_3800_xiaozhi): Conecta `XIAO ESP32S3 + reSpeaker XVF3800` a XiaoZhi AI, un sistema de interacción multimodal y por voz con IA en tiempo real para hardware inteligente (implementación de referencia oficial de código abierto para ESP32 y repositorio del [protocolo de comunicación](https://github.com/78/xiaozhi-esp32/tree/main/docs): [78/xiaozhi-esp32](https://github.com/78/xiaozhi-esp32) | [Documentación oficial](https://docs.xiaozhi.me/en/)).

## Recursos

- [Archivo 2D de reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_2d_mechanical_drawing.pdf)
- [Archivo 3D de reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/respeaker_mic_array_xvf3800_1_with-xiao-0820.stp)
- [Archivo 3D de la parte superior de la carcasa de reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-up.stp)
- [Archivo 3D de la parte inferior de la carcasa de reSpeaker XVF3800](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-down.stp)

## Referencia

- [Hoja de datos del chip XMOS XVF3800](https://www.xmos.com/documentation/XM-014888-PC/html/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
