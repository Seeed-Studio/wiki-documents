---
description: "Crea un Muse Gadget con el reSpeaker XVF3800 y el XIAO ESP32-S3: flashea el firmware I2S de XMOS, compila el SDK oficial de Muse Gadget con ESP-IDF v6.0.3, empareja mediante BLE y envía notas de voz mediante pulsar para hablar a tu máquina virtual Muse."
title: Muse Gadget en reSpeaker XVF3800
keywords:
  - reSpeaker
  - reSpeaker XVF3800
  - XIAO ESP32-S3
  - Muse
  - Asistente de voz
  - Pulsar para hablar
  - BLE
  - ESP-IDF
  - TTS
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_muse_gadget
last_update:
  date: 12/14/2026
  author: Kasun Thushara
createdAt: '2026-11-09'
updatedAt: '2026-12-14'
url: https://wiki.seeedstudio.com/es/respeaker_xvf3800_muse_gadget/
---

## Introducción

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/WEcYu1k428E"
          title="Muse Gadget on reSpeaker XVF3800"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

Este proyecto convierte la matriz de 4 micrófonos **reSpeaker XVF3800** y un **XIAO ESP32-S3** en un **Muse Gadget**. El dispositivo se empareja con la aplicación móvil de Muse mediante BLE, se conecta a tu red Wi-Fi y mantiene una sesión Noise cifrada con tu máquina virtual Muse en la nube.

- **Mantén pulsado** el botón: graba una nota de voz. Muse la transcribe y responde en la aplicación Muse.
- **Pulsa brevemente** (suelta antes de unos 0,3 s): inicia una llamada de voz en directo, solo si el firmware se compiló con `CONFIG_MUSE_REALTIME_VOICE`.
- **Pulsa brevemente** de nuevo: cuelga.

A grandes rasgos, el recorrido de los datos es el siguiente:

```text
XIAO ESP32-S3 ──BLE──> Muse app (pairing)
      │
      └──Wi-Fi──> encrypted Noise session ──> Muse VM
                        │
                        ├── /link-control : device.health, voice.configure, …
                        └── /chat/stream  : voice note → transcript → reply
```

El XIAO es el **maestro I2S**; el XVF3800 ejecuta el firmware **esclavo I2S de 16 kHz** y controla su anillo de 12 LED y su amplificador. La adaptación `seeed-respeaker-xvf3800` está **integrada en el proyecto oficial**: las solicitudes de incorporación de cambios [#592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592) (anillo, botón para hablar, silencio, volumen y audio I2S) y [#612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612) (MSS de TCP y comprobación de actividad de sesiones inactivas) ya se han integrado, por lo que **no se necesita una bifurcación**.



<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.jpg" alt="reSpeaker XVF3800 with XIAO ESP32-S3" width={600} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

## Características

- **Captación de campo lejano con cuatro micrófonos**: el XVF3800 gestiona AEC, AGC, formación de haces, eliminación de reverberación, DoA y supresión de ruido.
- **Notas de voz mediante pulsar para hablar**: mantén pulsado el botón BOOT del XIAO, habla y suéltalo.
- **Anillo de estado**: los 12 LED WS2812 del XVF3800 indican los estados de anuncio, conexión en curso, conectado y error.
- **Silencio por hardware**: el botón Mute del XVF3800 se lee mediante I2C a través de `X0D30`; el audio silenciado o ilegible se descarta antes de llegar a Muse.
- **Control de volumen**: del 0 al 100 %, distribuido uniformemente en dB desde −36 dB hasta +9 dB; el 0 % silencia el DAC.
- **Sesión cifrada**: BLE para la configuración y, después, una sesión Noise mediante Wi-Fi.
- **Respuestas de texto en la aplicación Muse**: la compilación oficial predeterminada muestra las respuestas como texto. Las respuestas habladas son una función opcional del firmware (consulta [Opcional: respuestas habladas](#opcional-respuestas-habladas-tts)).
- **Llamadas en directo opcionales**: con `CONFIG_MUSE_REALTIME_VOICE` incluido en la compilación, una pulsación breve inicia o finaliza una llamada semidúplex.

## Qué necesitas

| Elemento | Notas |
|---|---|
| **Matriz de 4 micrófonos reSpeaker XVF3800 con XIAO ESP32-S3** | Usa la referencia con el **XIAO ESP32-S3 presoldado**, 8 MB de memoria flash y 8 MB de PSRAM octal. Las versiones sin XIAO no son compatibles. |
| **Cable de datos USB-C** | El XIAO ofrece USB Serial/JTAG nativo (`303a:1001`). |
| **Altavoz JST de 5 W** (o auriculares de 3,5 mm) | El amplificador del XVF3800 alimenta el conector JST. |
| **Wi-Fi de 2,4 GHz** | Las redes que solo funcionan a 5 GHz no son compatibles. |
| **Teléfono con la aplicación Muse** | Android o iPhone, con la sesión iniciada en tu cuenta de Muse. |
| **Ordenador** | Windows, macOS o Linux, con un puerto USB libre. |
| **Token del SDK de Muse** | Comienza por `mgst_` y tiene 48 caracteres. |
| **Opcional: clave de AssemblyAI o Groq** | Solo para la compilación opcional con respuestas habladas (TTS). |
| **Opcional: Grove Button** | Botón externo para pulsar y hablar. Consulta [Botón externo opcional para hablar](#opcional-externo-botón-para-hablar-grove-button). |

## Preparación del hardware

### Antena

El XIAO tiene su propia antena en la PCB; conecta la antena externa si tu kit incluye una. Mantén la placa alejada del metal y usa un punto de acceso de 2,4 GHz.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="XIAO antenna connection" width={600} height="auto" /></p>

### Orientación del micrófono

La entrada del micrófono (el lado con el logotipo de Seeed Studio) debe orientarse hacia la habitación o la persona que habla. Mantén despejada la matriz de 66 mm.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="Microphone inlet on the reSpeaker XVF3800" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="reSpeaker XVF3800 with the XIAO ESP32-S3 fitted" width={600} height="auto" /></p>

### Distribución de pines

El XIAO es el maestro I2S. El XVF3800 ejecuta el firmware esclavo I2S de 16 kHz y mantiene el control de sus LED, su botón de silencio y su amplificador.

| Señal | GPIO del XIAO |
|---|---|
| I2S BCLK | 8 |
| I2S WS / LRCLK | 7 |
| Salida de datos I2S (ESP32 → XVF3800) | 44 |
| Entrada de datos I2S (XVF3800 → ESP32) | 43 |
| I2C SDA | 5 |
| I2C SCL | 6 |
| Dirección I2C de XMOS | `0x2C` |
| Dirección del códec AIC3104 | `0x18` |
| Botón BOOT | 0 (activo en nivel bajo, resistencia pull-up interna) |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="XIAO ESP32-S3 pinout on the reSpeaker XVF3800" width={900} height="auto" /></p>

### Botón externo opcional para hablar (Grove Button)

Puedes añadir un [Grove Button](https://www.seeedstudio.com/Grove-Button.html) para pulsar y hablar en lugar de usar el botón BOOT del XIAO.

| Grove Button | XIAO | GPIO |
|---|---|---|
| GND | GND | — |
| VCC | **D3** | 4 (configurado en nivel alto) |
| SIG | **D0** | 1 (entrada, activa en nivel alto) |
| NC | — | — |

La configuración superpuesta predeterminada mantiene habilitado el botón BOOT del XIAO en GPIO0 y activo en nivel bajo. Para usar el Grove Button, comenta las dos líneas de BOOT en `devices/sdkconfig.seeed-respeaker-xvf3800` y añade estas opciones al `sdkconfig` de **compilación**; después, vuelve a compilar:

```ini
CONFIG_HOMEHUB_BUTTON_GPIO=1
CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH=y
CONFIG_HOMEHUB_BUTTON_POWER_GPIO=4
CONFIG_HOMEHUB_BUTTON_LABEL="TALK"
```

El firmware establece GPIO4 en nivel alto para alimentar el módulo y lee GPIO1 con una resistencia pull-down. Otros GPIO libres también funcionan si cambias los valores.

## Preparación del software

### 1. Instala la aplicación Muse

Instala **Muse from Meta** (desarrollador: **Meta Platforms, Inc.**):

- **iPhone / iPad:** [Muse from Meta en App Store](https://apps.apple.com/us/app/muse-from-meta/id6760173601) (iOS/iPadOS 18.0 o posterior).
- **Android:** busca **Muse from Meta** en Google Play o usa el centro de descargas oficial en [muse.ai/join](https://muse.ai/join).

Inicia sesión con tu cuenta de Muse. La aplicación móvil es necesaria para el emparejamiento BLE, aunque también uses Muse en la web. Muse se lanzó en Estados Unidos y Canadá; si la aplicación no está disponible en tu región, el proceso de emparejamiento con el teléfono no estará disponible.

### 2. Crea un token del SDK

1. Abre [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) e inicia sesión.
2. Crea un nuevo **token del SDK**.
3. Copia el token. Comienza por `mgst_` y tiene 48 caracteres.

> **Importante:** Trata el token del SDK como un secreto. Está integrado en la imagen del firmware, así que no lo incluyas en una confirmación de cambios, no lo pegues en una incidencia ni compartas un directorio de compilación que lo contenga. Si se filtra, revócalo y sustitúyelo en la misma página.

Debes introducir el token en el **`sdkconfig` generado en el directorio de compilación** (que Git ignora), nunca en un archivo de configuración superpuesta bajo seguimiento.

### 3. Activa el modo de desarrollador en la aplicación

En la aplicación Muse:

1. Abre **Settings → Devices**.
2. Activa **Developer mode**.
3. Asegúrate de que **Allow community devices** esté activado.

El emparejamiento comunitario requiere pulsar expresamente un botón del dispositivo en lugar de usar la certificación del fabricante, así que configura el dispositivo en una red de confianza.

### 4. Instala las herramientas de compilación

Necesitas:

- **Git**
- **Python 3**
- **ESP-IDF v6.0.3** con el destino `esp32s3`
- **dfu-util** solo si necesitas actualizar el firmware XMOS del XVF3800

Instala ESP-IDF v6.0.3:

```sh
git clone -b v6.0.3 --recursive https://github.com/espressif/esp-idf.git
cd esp-idf
./install.sh esp32s3      # Windows: install.bat esp32s3
. ./export.sh             # Windows: export.bat
```

> **Nota:** Se requiere ESP-IDF v6.0.3. La versión v6.0.2 puede compilar con `CONFIG_MBEDTLS_CERTIFICATE_BUNDLE_CROSS_SIGNED_VERIFY=n`, pero esa no es una configuración de producción.

En Windows, `tools/board.sh` es un script de bash. Ejecútalo desde **Git Bash** después de cargar `export.sh` de ESP-IDF, o usa los comandos `idf.py` que se muestran a continuación desde el acceso directo **ESP-IDF PowerShell**.

### 5. Instala dfu-util

Instala `dfu-util` para actualizar el firmware XMOS:

- **Windows:** descarga los archivos binarios de `dfu-util`, añade `dfu-util.exe` a `PATH` y usa **Zadig** para instalar **WinUSB** si `dfu-util -l` no puede abrir el dispositivo.
- **macOS:** `brew install dfu-util`
- **Linux:** `sudo apt install dfu-util` y añade la regla udev del fabricante:

  ```sh
  SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
  ```

## Actualiza el firmware del XVF3800

El XIAO es el maestro I2S, por lo que el XVF3800 debe ejecutar la imagen **esclava I2S de 16 kHz**. La imagen de audio USB predeterminada, la imagen de 48 kHz y la imagen maestra I2S no funcionan con este firmware.

Usa la imagen base de Seeed:

```text
xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

de [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY). Es posible que funcionen imágenes esclavas I2S de 16 kHz más recientes con la misma versión principal; mantén el enrutamiento de salida predeterminado de dos canales.

### Entra en modo seguro

La imagen I2S no ofrece audio USB, por lo que la actualización DFU se realiza desde el modo seguro:

1. Apaga el reSpeaker por completo.
2. Mantén pulsado el botón **Mute**.
3. Vuelve a conectar la alimentación mientras mantienes pulsado Mute.
4. El LED rojo parpadea: el modo seguro está activo.

Conecta el cable USB-C al **puerto USB-C de XMOS** (el que está cerca del conector de 3,5 mm), no al puerto del XIAO.

### Flashear la imagen

```sh
dfu-util -R -e -a 1 -D respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

Si tu imagen requiere DFU por I2C, sigue la [guía de DFU del proveedor](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/dfu_guide.md).

### Verificar

El firmware de Muse registra la versión al arrancar:

```text
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
```

También puedes ejecutar `xvf_host VERSION` con la herramienta de control del proveedor.

> **Nota:** Flashear el XIAO **no** actualiza el firmware de XMOS. El ESP32 acepta una imagen con la misma versión principal y una versión mínima de 1.0.9, pero `VERSION` por sí solo no demuestra la familia de la imagen, el enrutamiento de canales ni la configuración de salida.

### Resumen del firmware

| Componente | Firmware | Notas |
|---|---|---|
| XMOS XVF3800 | `respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin` | Esclavo I2S de 16 kHz; pueden funcionar imágenes más recientes de esclavo I2S de 16 kHz con la misma versión principal |
| XIAO ESP32-S3 | `main` del repositorio original, diciembre de 2026 o posterior | Incluye #592 y #612 |
| TTS opcional | PR #593 / una compilación de una bifurcación | No se ha integrado en el repositorio original; sin ella, las respuestas son solo de texto |

## Compilar el firmware

### 1. Clonar el repositorio

```sh
git clone https://github.com/facebookincubator/muse-gadget-sdk.git
cd muse-gadget-sdk/esp32
```

### 2. Compilar el perfil XVF3800

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

En Windows sin una consola bash, usa `idf.py` directamente desde `esp32/`:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" build
```

### 3. Añadir tu token del SDK

```sh
idf.py -B build-seeed-respeaker-xvf3800 menuconfig
```

Ve a **ESP32 Device SDK → Muse Gadgets SDK token**, pega el token `mgst_…`, guarda y sal. Vuelve a compilar:

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

> **Consejo:** También puedes editar `build-seeed-respeaker-xvf3800/sdkconfig` directamente y establecer `CONFIG_GADGET_SDK_TOKEN="mgst_…"`. Git ignora ese archivo. No pongas el token en `devices/sdkconfig.seeed-respeaker-xvf3800`, que sí está bajo seguimiento.

El archivo generado `build-*/sdkconfig` tiene prioridad sobre la configuración superpuesta. Después de cambiar `devices/sdkconfig.seeed-respeaker-xvf3800`, actualiza o elimina el archivo `sdkconfig` generado.

La imagen se escribe en:

```text
esp32/build-seeed-respeaker-xvf3800/muse-gadget.bin
```

## Flashear y supervisar

Primero, busca el puerto del XIAO. En Windows es un puerto `COM`; en macOS, `/dev/cu.usbmodem*`; en Linux, `/dev/ttyACM*`.

```sh
tools/board.sh seeed-respeaker-xvf3800 flash COM8
```

O bien, con `idf.py`:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" -p COM8 flash
```

Sustituye `COM8` por el puerto del XIAO. Si no se puede establecer la conexión para flashear, mantén pulsado **BOOT**, pulsa brevemente **RESET**, suelta **BOOT** y vuelve a intentarlo. Cierra cualquier monitor serie que esté usando el puerto.

> **Nota:** Al volver a flashear se conservan las credenciales de emparejamiento y Wi-Fi en NVS. `idf.py erase-flash` las borra.

Abre el monitor:

```sh
tools/board.sh seeed-respeaker-xvf3800 monitor COM8
```

o:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -p COM8 monitor
```

Pulsa `Ctrl+]` para salir del monitor.

## Emparejar y probar

1. Enciende el reSpeaker. El anillo debería emitir una luz **naranja** pulsante, lo que significa que el XIAO se está anunciando por BLE.
2. En la aplicación Muse, abre **Settings → Devices** y pulsa **Add device**.
3. Elige **`MuseGadget-xvf3800-XXXXXX`**.
4. Cuando la aplicación lo solicite, **pulsa el botón BOOT del XIAO** para confirmar el emparejamiento.
5. Elige tu red Wi-Fi de **2,4 GHz** e introduce la contraseña.
6. El anillo se ilumina en **azul** mientras se establecen la conexión Wi-Fi y la sesión, después en **verde** durante unos segundos al conectarse y luego se apaga.

> **Nota:** Con la etiqueta plateada del XIAO orientada hacia ti y el USB-C arriba, BOOT es el pequeño botón marcado con **B** a la derecha del USB-C. **R** reinicia el ESP32.

Si el dispositivo no aparece:

- Comprueba que **Allow community devices** esté activado.
- Comprueba que el Bluetooth del teléfono esté activado y que el dispositivo esté encendido.
- Busca `advertising as MuseGadget-xvf3800-XXXXXX` en el registro serie.
- Mantén pulsado BOOT durante 5 segundos para olvidar el emparejamiento y la red Wi-Fi anteriores y vuelve a intentarlo.

### Ajustes de la aplicación

- **Volumen:** usa el control de volumen del dispositivo en la aplicación Muse (o pídele a Muse que lo ajuste). El 0 % silencia; el 100 % es el volumen máximo.
- **Respuestas:** se muestran como texto en la aplicación con una compilación estándar.
- **Modo de desarrollador:** puede permanecer activado mientras realizas pruebas.

## Uso del dispositivo

### Enviar una nota de voz

1. **Mantén pulsado** el botón BOOT del XIAO durante al menos unos 0,5 s.
2. Habla.
3. **Suelta** el botón para enviar.

Una pulsación breve (soltar antes de unos 0,3 s) no envía una nota. En una compilación solo con Link se ignora; en una compilación con `CONFIG_MUSE_REALTIME_VOICE` inicia una llamada. Mantén pulsado el botón hasta que termines de hablar.

La secuencia esperada en el registro:

```text
link.voice: recorded 4.4s
muse_chat_session: voice note: 4.42s, 188834 byte request
muse_chat_session: chat/stream ack: user message 036f9b79-...
muse_chat_session: timing (ms after release): sent +3 ack +1175 text +12780 done +13721
```

El texto de la respuesta aparece en la aplicación Muse. En una compilación estándar, el altavoz permanece en silencio durante la respuesta; `link.voice: reply: … of speech` contabiliza el silencio temporizado, no el audio.

### Llamadas en directo opcionales

La compilación estándar solo con Link no incluye llamadas de voz en directo. Si compilas con `CONFIG_MUSE_REALTIME_VOICE`:

- una pulsación breve (soltar antes de unos 0,3 s) inicia una llamada;
- una segunda pulsación breve cuelga;
- las llamadas son semidúplex porque esta adaptación no declara una ruta verificada de referencia de reproducción para AEC.

### Silencio, reinicio y volumen

| Control | Acción |
|---|---|
| **Mute** (en el reSpeaker) | Silencia los micrófonos. Mientras están silenciados, BOOT conserva su función de configuración. |
| **Mantener pulsado BOOT 5 s** | Olvida el emparejamiento y la red Wi-Fi. |
| **Volumen 0–100 %** | Se ajusta en la aplicación Muse; el 0 % silencia el DAC. |
| **BOOT** | Mantén pulsado para grabar; suelta para enviar. |
| **Botón Grove** (opcional) | Igual que BOOT cuando se configuran las opciones del botón. |

### Comprobar el estado

**Anillo:**

| Anillo | Significado |
|---|---|
| Naranja, pulsante | Anuncio BLE, esperando la configuración |
| Azul, pulsante | Se está estableciendo la conexión Wi-Fi o la sesión de Muse |
| Verde (unos segundos) | Conectado |
| Apagado | Conectado e inactivo |
| Amarillo, parpadeante | Conexión perdida o cambio de VM |
| Rojo, parpadeante | Error |

**Aplicación:** el dispositivo aparece conectado en **Settings → Devices** y las respuestas aparecen en el chat.

**Puerto serie:** un arranque y una conexión correctos tienen este aspecto:

```text
link.main: Muse Gadget starting
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
link.led: LED status ready: XVF3800 12-LED ring (I2C 0x2c)
link.voice: ready
link.ble: advertising as MuseGadget-xvf3800-XXXXXX
link.heartbeat: hb t=... setup=done wifi=up ws=up
```

`wifi=up ws=up` en la señal periódica indica que tanto la conexión Wi-Fi como la sesión de Muse están activas.

### Limitaciones

- La validación se realizó en una unidad: emparejamiento y conexión Wi-Fi, colores de estado del anillo, mantener pulsado para grabar, pulsar para llamar y pulsar para colgar.
- No se volvieron a comprobar el silencio durante la captura, el rango completo de volumen ni la reconexión tras un largo periodo de inactividad.
- No se declara compatibilidad con AEC, por lo que las llamadas siguen siendo semidúplex.
- La compilación estándar no reproduce las respuestas en voz alta; el altavoz se usa para llamadas y para el parche TTS opcional.
- El controlador captura la ranura I2S izquierda; el firmware 1.0.7 y posteriores transmiten el haz ASR 0 en ambas ranuras.
- El controlador no reinicia el XMOS, no reescribe las rutas de salida ni guarda la configuración de XMOS.

## Opcional: respuestas habladas (TTS)

El firmware `main` del repositorio original **no** reproduce las respuestas en voz alta. El texto de Muse se muestra en la aplicación y el altavoz reproduce silencio al ritmo de lectura. Las respuestas habladas son un parche opcional, propuesto para el repositorio original en [PR #593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593). Esa PR está abierta y actualmente presenta conflictos con `main`, así que considérala un complemento para una compilación personal, no parte de la guía estándar.

Si compilas un firmware con el parche TTS (por ejemplo, una bifurcación que lo incluya sobre `main`), configura las opciones de TTS en el `sdkconfig` de la **compilación**:

```ini
CONFIG_MUSE_TTS_ENABLE=y
CONFIG_MUSE_TTS_URL="https://tts.us.assemblyai.com/v1/openai/audio/speech"
CONFIG_MUSE_TTS_MODEL="assemblyai-tts-en"
CONFIG_MUSE_TTS_VOICE="alloy"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="mp3"
CONFIG_MUSE_TTS_MAX_CHARS=800
CONFIG_MUSE_TTS_TIMEOUT_MS=15000
CONFIG_MUSE_TTS_API_KEY="YOUR_ASSEMBLYAI_KEY"
```

Alternativa de Groq (Orpheus, límite de entrada de 200 caracteres):

```ini
CONFIG_MUSE_TTS_URL="https://api.groq.com/openai/v1/audio/speech"
CONFIG_MUSE_TTS_MODEL="canopylabs/orpheus-v1-english"
CONFIG_MUSE_TTS_VOICE="hannah"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="wav"
CONFIG_MUSE_TTS_MAX_CHARS=200
CONFIG_MUSE_TTS_API_KEY="gsk_..."
```

> **Notas:**
> - La aplicación del teléfono no tiene ningún ajuste de proveedor de TTS; TTS se configura íntegramente en el firmware.
> - Una clave de AssemblyAI tiene 32 caracteres y no empieza por `gsk_`.
> - La clave de TTS se guarda en el `sdkconfig` de compilación que Git ignora. No la incluyas en ningún commit.
> - Las opciones `CONFIG_MUSE_TTS_*` no existen en el `main` estándar; proceden del parche opcional.

## Solución de problemas

| Síntoma | Qué comprobar |
|---|---|
| **No hay puerto COM** | Usa un cable USB de **datos**; mantén pulsado BOOT, pulsa brevemente RESET y suelta BOOT; comprueba el Administrador de dispositivos / `lsusb`. |
| **La compilación falla en ESP-IDF** | Usa **v6.0.3**. Los errores por archivos de cabecera ausentes suelen indicar una versión incorrecta de IDF. |
| **El anillo permanece apagado** | Comprueba I2C en GPIO5/6 y la línea de registro `LED status ready: XVF3800 12-LED ring`. |
| **No se empareja** | Activa **Allow community devices**; usa Wi-Fi de 2,4 GHz; incluye un token del SDK válido en la compilación; pulsa BOOT para confirmar. |
| **Las notas fallan con `send failed (8235 bytes)`** | Actualiza a `main` con la PR #612 (`CONFIG_LWIP_TCP_MSS=1200`). |
| **`disconnect: server went quiet`** | Un punto de acceso del teléfono o el NAT del operador interrumpió el flujo. La comprobación de #612 reconecta antes de un turno, pero una interrupción durante la carga aún puede hacer que ese turno falle. Vuelve a intentarlo. |
| **`/voice/realtime` devuelve 404** | Las llamadas en directo no están habilitadas para tu VM o cuenta de Muse. Es un problema del servidor, no del firmware. |
| **Las respuestas no tienen sonido** | Es lo esperado en una compilación estándar: las respuestas son texto. El altavoz se usa para llamadas y para el parche TTS opcional. |
| **No hay ningún sonido** | Conecta bien el altavoz JST; comprueba el amplificador (`X0D31` en nivel bajo está encendido), el volumen y la línea de registro `XVF3800 firmware 1.0.9`. |
| **TTS sin sonido** (solo en compilaciones con TTS) | Comprueba `TTS: N chars` en el registro, la clave de API y si la red puede acceder al servidor de TTS. |
| **Micrófono sin sonido** | Comprueba que el XVF3800 ejecute la imagen 1.0.9 de esclavo I2S. La captura usa la ranura izquierda; el firmware 1.0.7 y posteriores transmiten el haz ASR 0 en ambas. Si sigue sin haber sonido, prueba la otra ranura (`s_raw[2 * i + 1]`) en `voice_board_xvf3800.c`. |
| **Volumen bloqueado en 0** | Ajústalo en la aplicación Muse. Un 0 guardado en NVS mantiene el DAC silenciado tras los reinicios. |
| **No se detecta el botón** | La configuración superpuesta usa BOOT del XIAO en GPIO0, activo en nivel bajo. Para un módulo activo en nivel alto, establece `CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH` y `CONFIG_HOMEHUB_BUTTON_POWER_GPIO` si un GPIO lo alimenta. |

## Notas de seguridad

- El token del SDK está integrado en la imagen del firmware; si se filtra, revócalo y sustitúyelo en [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens). Nunca compartas un directorio de compilación que lo contenga.
- Nunca incluyas `build-*/sdkconfig` ni una clave de API de TTS en un commit.
- El emparejamiento comunitario no cuenta con certificación del fabricante y no impide un ataque activo de intermediario. Realiza el emparejamiento en una red de confianza.
- El arranque seguro y el cifrado de la memoria flash permanecen **desactivados**, por lo que puedes volver a flashear la placa libremente. No los actives a menos que tengas intención de grabar los eFuses.
- Se recomienda el cifrado de NVS (`CONFIG_HOMEHUB_NVS_ENCRYPTION`), que deriva automáticamente su clave de una clave HMAC de eFuse; decide si lo activarás antes de almacenar credenciales.
- No actives `CONFIG_HOMEHUB_PAIRING_EFUSE_AUTH` a menos que tengas activado el arranque seguro.

## Recursos

- **Muse Gadget SDK (proyecto original):** [facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)
- **Guía del dispositivo XVF3800 (proyecto original):** [seeed-respeaker-xvf3800.md](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/esp32/devices/seeed-respeaker-xvf3800.md)
- **PR #592 — adaptación para XVF3800:** [pull/592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)
- **PR #612 — correcciones de MSS y comprobación de actividad:** [pull/612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)
- **PR #593 — TTS opcional:** [pull/593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593)
- **Primeros pasos con reSpeaker XVF3800 + XIAO:** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_getting_started](https://wiki.seeedstudio.com/es/respeaker_xvf3800_xiao_getting_started/)
- **Guía de firmware y DFU de XMOS:** [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)
- **Reproducción y grabación mediante I2S:** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_i2s](https://wiki.seeedstudio.com/es/respeaker_xvf3800_xiao_i2s/)
- **Lista de controles I2C:** [wiki.seeedstudio.com/respeaker_xvf_3800_i2c_list](https://wiki.seeedstudio.com/es/respeaker_xvf_3800_i2c_list/)
- **API de TTS de AssemblyAI:** [Referencia de TTS HTTP de AssemblyAI](https://www.assemblyai.com/docs/tts/api-reference/http-api/create-speech-openai)
- **Conversión de texto a voz de Groq:** [Documentación de TTS de Groq](https://console.groq.com/docs/text-to-speech)
- **Tokens del SDK de Muse:** [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)
- **Discord de Muse Gadgets:** [discord.gg/3bhjCkZdd6](https://discord.gg/3bhjCkZdd6)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
