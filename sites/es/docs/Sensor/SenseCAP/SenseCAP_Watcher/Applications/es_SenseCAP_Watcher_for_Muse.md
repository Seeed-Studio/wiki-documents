---
description: "Conecta el SenseCAP Watcher a Muse, el asistente de IA de la aplicación Muse: haz una copia de seguridad de los datos de fábrica, flashea el firmware de Muse, vincula el dispositivo y conversa por voz con Muse desde tu Watcher."
title: SenseCAP Watcher para Muse
keywords:
  - SenseCAP
  - Watcher
  - Muse
  - muse.ai
  - Asistente de voz con IA
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.webp
slug: /sensecap_watcher_for_muse
sidebar_position: 9
last_update:
  date: 12/03/2026
  author: Clair
createdAt: '2026-12-03'
url: https://wiki.seeedstudio.com/es/sensecap_watcher_for_muse/
updatedAt: '2026-12-03'
---

# SenseCAP Watcher para Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" alt="The SenseCAP Watcher running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) es el asistente de IA de la aplicación Muse. Con el [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código abierto, tu SenseCAP Watcher se convierte en un **dispositivo Muse**: se conecta a tu red Wi-Fi y se comunica con Muse, para que puedas conversar **por voz**: mantén pulsado el botón de la rueda y habla, y la respuesta de Muse aparecerá en la pantalla redonda. El SDK también te permite añadir tus propios comandos de firmware, para que Muse pueda hacer cosas que el dispositivo original nunca podría hacer. Sigue leyendo para conocer todo el proceso.

Esta página te guía por todo el proceso:

- **Para todos**: haz una copia de seguridad de los datos de fábrica, flashea el firmware de Muse con la herramienta web, vincula el dispositivo en la aplicación Muse y empieza a hablar con Muse.
- **Para desarrolladores**: los tres repositorios del ecosistema Muse Gadget, cómo proporcionar instrucciones a tu agente de programación con IA (Claude Code, Codex, GLM Coding, …) mediante el archivo AGENTS.md del SDK y un ejemplo completo: añadir un temporizador pomodoro al firmware con una sola frase.

:::caution
Al flashear el firmware de Muse se **sobrescriben los datos de fábrica del Watcher**, es decir, la identidad que utiliza SenseCraft APP. Haz primero una copia de seguridad (con un comando, que se muestra en el paso 1) y conserva el archivo: con él siempre podrás volver al firmware original.
:::

## Requisitos previos

- SenseCAP Watcher
- Cable de datos USB tipo C
- La aplicación Muse, con la sesión iniciada en tu cuenta de muse.ai
- Una red Wi-Fi de 2,4 GHz (no se admiten redes empresariales con autenticación secundaria)

## Paso 1: Obtén un token, haz una copia de seguridad de los datos de fábrica y flashea el firmware

Todos los dispositivos Muse necesitan tu **token del SDK** para emparejarse: la herramienta web de flasheo lo envía al dispositivo por USB durante el paso de flasheo que se describe a continuación, y el dispositivo lo conserva durante las actualizaciones. Obténlo primero:

1. Inicia sesión en [gadgets.muse.ai](https://gadgets.muse.ai) con tu cuenta de muse.ai y abre **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Marca la casilla de los términos y haz clic en **Generate token**; es gratuito:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copia** el token `mgst_…` generado y guárdalo (puedes volver a copiarlo más tarde desde **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

El Watcher guarda su identidad de fábrica en una partición de memoria flash que el firmware de Muse reemplaza. **Haz una copia de seguridad antes del primer flasheo**: no utilices ninguna opción para borrar la memoria flash o perderás los datos.

3. Conecta el Watcher a tu ordenador con el cable USB-C.
4. En una terminal, ejecuta la herramienta de flasheo a velocidad controlada del SDK desde el [repositorio del SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) (envía los datos lo suficientemente despacio para el puente USB del Watcher):

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk/esp32
python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT read-flash 0x9000 0x32000 nvsfactory.bin
```

Sustituye `PORT` por el puerto serie del Watcher (`/dev/ttyUSB*` en Linux/WSL, `COMx` en Windows). Esto crea `nvsfactory.bin`; guárdalo en un lugar seguro.

Ahora flashea el firmware de Muse con la [herramienta web de flasheo](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

5. Abre la herramienta web de flasheo en Chrome/Edge y **pega tu token del SDK** en el campo **SDK token**; después, selecciona **Seeed Studio SenseCAP Watcher** en la lista de placas. La propia herramienta te guía por dos detalles específicos del Watcher: selecciona el **segundo** puerto USB Dual_Serial (el primero pertenece al chip de la cámara) y mantén la pestaña en primer plano, ya que el flasheo tarda **unos 4 minutos**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" alt="Web flasher: paste the SDK token before installing" width="500"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" alt="Web flasher: choose the SenseCAP Watcher and connect to the second USB serial port" width="500"/></p></a>
</div>

6. Haz clic en **Install Muse Gadget (Seeed Studio SenseCAP Watcher)** y espera a que aparezca **Done**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" alt="Install Muse Gadget on the Watcher" width="500"/></p></a>
</div>

7. Cuando termine el flasheo, el Watcher se reinicia con Muse y muestra **Set up Wi-Fi** junto con su nombre `MuseGadget-XXXXXX`.

Para volver más adelante al firmware original de Seeed: sigue la [guía de inicio](https://wiki.seeedstudio.com/es/getting_started_with_watcher/) del Watcher para volver a flashear el firmware original del agente y, después, restaura la copia de seguridad con `python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT write-flash 0x9000 nvsfactory.bin`.

## Paso 2: Vincula el dispositivo en la aplicación Muse

1. En la aplicación Muse, abre **Settings > Devices > Developer mode** y después **Add Device** (el icono **+**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Selecciona `MuseGadget-XXXXXX` en la lista (la pantalla del Watcher muestra el mismo nombre debajo de **Set up Wi-Fi**) y confirma en el Watcher cuando se te solicite: la pantalla te pide que **pulses el botón de la rueda**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_07_pair_press.jpg" alt="Pair with Muse app: press the wheel button" width="400"/></p>
</div>

3. Elige tu red Wi-Fi e introduce la contraseña en la aplicación. Cuando el Watcher muestre **Connected** y la aplicación lo indique como **Active**, habrás terminado.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" alt="Set up Wi-Fi: MuseGadget waiting for the app" width="400"/></p></a>
</div>

## Paso 3: Habla con Muse

**Mantén pulsado el botón de la rueda y habla**: el anillo se vuelve rojo durante la grabación y la pantalla muestra **Listening**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_press_wheel_listening.jpg" alt="Hold the wheel button and speak: the Watcher is listening" width="400"/></p>
</div>

Suelta el botón y el Watcher enviará tu voz a Muse; la pantalla mostrará **Note sent, waiting for Muse**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_11_note_sent.jpg" alt="Note sent, waiting for Muse" width="400"/></p>
</div>

La respuesta de Muse llega poco después y **se desplaza por la pantalla del Watcher**. Prueba a preguntar por el tiempo:

> ¿Qué tiempo hace hoy?

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_12_dialog_sunny.jpg" alt="Muse answers the weather on the Watcher" width="400"/></p>
</div>

La misma conversación aparece en la aplicación Muse junto con la nota de voz:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_app_weather.jpg" alt="The same weather exchange in the Muse app, with the voice note and Muse's reply" width="300"/></p>
</div>

## Para desarrolladores: crea tu propia aplicación Muse

En los pasos anteriores se flashea firmware precompilado y se controla el dispositivo mediante conversaciones en la aplicación Muse. Esta sección te muestra cómo ir un paso más allá: **añadir tu propia función al firmware y permitir que Muse la utilice**, mientras tu agente de programación con IA hace la mayor parte del trabajo.

### Los tres repositorios

El ecosistema Muse Gadget abarca tres repositorios. Lo primero que debes tener claro es en cuál estás trabajando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)**: el repositorio original. El SDK oficial de código abierto de Meta: el firmware principal que convierte una placa en un dispositivo Muse (Wi-Fi, emparejamiento BLE, la sesión cifrada con Muse, el marco de comandos y la interfaz en pantalla). Solo incluye placas compatibles con Meta y rara vez tendrás que modificarlo directamente; aquí se incorporan las correcciones generales independientes de la placa.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)**: la copia de Seeed y **el repositorio que debes clonar y desde el que debes compilar**. Es el SDK original con compatibilidad añadida para dispositivos de Seeed: configuraciones de placa para SenseCAP Watcher, reTerminal E1001/E1002/Sticky, SenseCAP Indicator y pantallas XIAO, la herramienta web de flasheo y la documentación diaria de este proyecto. Todo lo que se describe en esta sección se realiza dentro de una copia de trabajo de este repositorio.

**Tu propia bifurcación**: tu copia pública del repositorio de Seeed en GitHub, donde reside el código de tu proyecto. Desarrollas en una rama de esa copia y, cuando creas algo de utilidad general —compatibilidad con dispositivos, funciones independientes de la placa o correcciones—, lo envías al repositorio de Seeed mediante una solicitud de incorporación de cambios. Si participas en el [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulta la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) del SDK), publicarás esa misma bifurcación en CodeCraft Hub.

### Deja que tu agente de programación haga el trabajo

El SDK se creó para esto: su archivo raíz [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) es un mapa de todo el repositorio legible por máquina: comandos de compilación, identificación de placas, ubicación del código, patrón de comandos asíncronos, convenciones de prueba y seguridad de los tokens. En lugar de leerlo todo tú mismo, se lo entregas a tu agente de programación y revisas lo que hace.

Aquí intervienen dos IA con funciones diferentes, y conviene distinguirlas:

- **Muse**: el asistente de IA de la aplicación Muse. Se ejecuta en la nube, lee los comandos que anuncia el dispositivo al conectarse y los invoca para el usuario final. Nunca programas Muse ni escribes «si el usuario dice X» en el firmware.
- **Tu agente de programación**: Claude Code, Codex, GLM Coding o cualquier agente que ejecutes en tu terminal. Lee AGENTS.md, explora el SDK, escribe tu función, compila y flashea. Este es el que tú diriges.

Tu trabajo pasa de «conocer cada archivo» a **dar instrucciones y revisar**. Cuatro pasos:

**1. Clona el SDK e inicia tu agente en él.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Indícale qué dispositivo tienes.** Una frase basta: el agente lee AGENTS.md y realiza toda la configuración por su cuenta: instala **ESP-IDF v6.0.1** (la única versión que funciona), identifica qué placa está conectada, te pide tu token del SDK y flashea el firmware.

> Lee AGENTS.md. Tengo un SenseCAP Watcher. Configura el entorno de compilación y flashea el firmware en mi dispositivo. Pregúntame antes de realizar descargas grandes o flashear.

:::note
El Watcher necesita la herramienta de flasheo controlado del SDK (`tools/muse/paced_esptool.py`), ya que su puente USB corrompe los datos a velocidades de transmisión altas, y la copia de seguridad de los datos de fábrica del paso 1. AGENTS.md cubre ambos aspectos; asegúrate de que el agente los mencione antes de flashear.
:::

**3. Comprueba que la conexión funciona.** El Watcher es compatible con las herramientas serie del SDK: pide al agente que las ejecute o ejecútalas tú mismo desde `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Describe el proyecto, no los pasos.** Siguiendo las [indicaciones para el desarrollo de aplicaciones](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), explica lo que quieres en lenguaje sencillo:

> Añade un temporizador pomodoro al firmware de SenseCAP Watcher: un comando `pomodoro.start` que reciba los minutos, muestre la cuenta atrás en la línea del título de la pantalla y notifique a Muse cuando termine, además de `pomodoro.stop`. Sigue las convenciones de AGENTS.md: tarea asíncrona, activación mediante Kconfig y prueba en el equipo anfitrión.

El agente lee la documentación pertinente, escribe el código donde corresponde, compila y pregunta antes de flashear. Tú apruebas, observas y revisas los cambios; después pruebas en el hardware y, si algo falla, pegas el registro serie para que el agente lo revise.

### Ejemplo: la aplicación pomodoro

Ahora viene lo importante: **hacer que el dispositivo haga algo que antes no podía hacer**. Le dimos al agente una instrucción de una sola frase y creó una aplicación pomodoro completa para el Watcher: dos comandos nuevos (`pomodoro.start` / `pomodoro.stop`) que Muse puede invocar, con la cuenta atrás dibujada en la pantalla del Watcher. Esta es la historia completa.

**Cómo funciona durante la ejecución:**

```
Muse app: "Start a 1-minute pomodoro on my Watcher."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Watcher display title line: "Pomodoro 01:00" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**El cambio completo, de principio a fin.** Le dimos al agente la instrucción de una sola frase del paso 4 anterior y él hizo todo lo demás: creó dos archivos (`main/pomodoro.h`, `main/pomodoro.c`), realizó tres pequeños cambios (`noise_control.cpp` para anunciar los comandos, `app.c` para despacharlos y `CMakeLists.txt` para compilar el nuevo archivo) y compiló el firmware. Esta fue la respuesta completa del agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" alt="The coding agent's reply to the pomodoro brief: files changed, Watcher build passed, flash instructions" width="700"/></p></a>
</div>

**Compila, flashea, vuelve a emparejar y prueba**: los mismos comandos con los que terminó el agente:

```sh
tools/board.sh watcher build
tools/board.sh watcher flash
```

:::note
La misma precaución sobre los datos de fábrica del paso 1 se aplica cada vez que vuelvas a flashear: guarda `nvsfactory.bin` en un lugar seguro. Vuelve a emparejar después de flashear: el firmware ha cambiado, por lo que Muse debe volver a leer el registro de comandos para detectar `pomodoro.start`. Elimina el dispositivo de la aplicación y añádelo de nuevo. Después di:

> Inicia un pomodoro de 1 minuto en mi Watcher.
:::

Lo que deberías ver: Muse confirma el inicio, la pantalla del Watcher muestra la cuenta atrás, aparece `Time is up!` cuando termina y la aplicación Muse recibe la notificación de finalización, enviada por *tu* código, no por ninguna función integrada en el SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" alt="The Watcher counting down a 1-minute pomodoro started by voice" width="300"/></p></a>
</div>

### Firmware original frente a tu firmware: ¿quién diseña la experiencia?

Si dices «Inicia un pomodoro de 1 minuto» a un Watcher que ejecuta el **firmware original del flasheador web**, obtendrás algo completamente diferente: `pomodoro.start` no está en el conjunto de herramientas de ese dispositivo, así que Muse improvisa: elige entre los comandos genéricos que anuncia el firmware original y diseña por sí mismo lo que aparece en la pantalla. Esa es la experiencia original: **Muse se encarga del diseño**, y es diferente cada vez.

Modifica el SDK y las funciones cambian. Tu `pomodoro.start` pone en manos de Muse una herramienta diseñada para ese propósito: la interfaz de la cuenta atrás es fija, determinista y reproducible —*tú* diseñaste esa parte—, mientras que Muse sigue encargándose de aquello que hace bien: decidir **cuándo** invocar el comando y formular la respuesta para el usuario. El dispositivo anuncia lo que *puede* hacer; la IA decide *cuándo* hacerlo. Nunca programas Muse directamente: le proporcionas mejores herramientas.

Por eso merece la pena modificar el SDK: todo lo creativo que quieres que sea fiable —el diseño de la pantalla, el bucle del sensor, la lógica del relé— lo incorporas al firmware, y Muse se encarga de todo lo que se beneficia de la inteligencia. Sustituye la lógica del pomodoro por un relé, una consulta periódica de sensores o un brazo robótico y nada más cambia.

### El siguiente paso para tu código

Ese es el ciclo completo, y se repite para cualquier función que puedas imaginar. Indica al agente lo que quieres; esta tabla (de [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) le indica a él —y a ti— dónde corresponde cada tipo de cambio:

| Quieres... | Impleméntalo como |
|---|---|
| Que Muse lea un sensor | Una lectura en `sensors.read` |
| Que Muse active o conmute algo | Un comando nuevo (p. ej., `relay.set`) |
| Que Muse muestre algo en pantalla | `display.draw_url` / un comando de pantalla nuevo |
| Que Muse use la cámara del Watcher | `camera.capture` (actívalo primero en menuconfig) |
| Una interfaz de pantalla diferente | Cambios en `components/muse/` |
| Que Muse controle dispositivos de tu red | Una habilidad: un archivo Markdown, sin cambios en el firmware |
| Lo mismo en una Raspberry Pi | El SDK de Linux |

Referencias más detalladas para cuando las necesites: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (añadir comandos y pruebas), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) (comportamiento de alimentación del Watcher, cámara y distribución de particiones) y la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicación en CodeCraft Hub). El repositorio de Seeed acepta solicitudes de incorporación de cambios para compatibilidad con dispositivos y funciones independientes de la placa; el agente que acabas de usar también es la mejor herramienta para preparar una.

## Recursos

- **[Repositorio de Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)**: código fuente, placas compatibles e instrucciones para compilarlo tú mismo
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)**: la herramienta de flasheo basada en navegador utilizada en el paso 1
- **[Tokens del SDK](https://gadgets.muse.ai/settings/sdk-tokens)**: crea y administra tus tokens de Muse SDK
- **[Términos de Gadget SDK](https://gadgets.muse.ai/sdk-terms)**: los términos de uso del SDK
- **[Wiki de SenseCAP Watcher](https://wiki.seeedstudio.com/es/watcher/)**: la página principal del producto Watcher

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
