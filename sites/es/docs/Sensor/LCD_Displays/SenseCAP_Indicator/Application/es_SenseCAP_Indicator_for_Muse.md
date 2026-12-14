---
description: "Conecta el SenseCAP Indicator a Muse, el asistente de IA de la aplicación Muse: flashea el firmware de Muse, vincula el dispositivo, chatea por texto, deja que Muse dibuje en la pantalla de 4 pulgadas y lee los sensores integrados."
title: SenseCAP Indicator para Muse
keywords:
  - SenseCAP Indicator
  - Muse
  - muse.ai
  - asistente de IA
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.webp
slug: /sensecap_indicator_for_muse
sidebar_position: 10
last_update:
  date: 12/04/2026
  author: Clair
createdAt: '2026-12-04'
url: https://wiki.seeedstudio.com/es/sensecap_indicator_for_muse/
---

# SenseCAP Indicator para Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" alt="The SenseCAP Indicator running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) es el asistente de IA de la aplicación Muse. Con el [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código abierto, tu SenseCAP Indicator se convierte en un **dispositivo Muse**: se conecta a tu red Wi-Fi y se comunica con Muse, y tú controlas todo **conversando en lenguaje natural** en la aplicación. Esto es lo que pueden hacer juntos:

- **Mostrar contenido en la pantalla a color de 4 pulgadas y 480×480**: la función principal. Muse diseña y envía lo que se ajuste a tu petición: una tarjeta meteorológica, una foto como marco de escritorio, una nota o lista de tareas, una cuenta atrás. Cada actualización de pantalla tarda unos segundos en llegar, así que piensa en una **presentación lenta, no en vídeo en directo**: cada pantalla es una imagen fija enviada por Muse.
- **Chatear por texto**: el Indicator no tiene micrófono ni altavoz, así que escribes en la aplicación; la respuesta aparece tanto en la aplicación como en la pantalla del dispositivo.
- **Medir el aire de la habitación (D1S / D1Pro)**: Muse lee los sensores integrados de CO₂ y tVOC, además de la temperatura y la humedad del Grove AHT20, y responde con valores en tiempo real. Las variantes D1 y D1L no tienen sensores.
- **Supervisar tu red doméstica**: el firmware puede escanear tu LAN y Muse puede decirte qué dispositivos están conectados.
- **Hacer cosas que el dispositivo original nunca podría hacer**: el SDK te permite añadir tus propios comandos al firmware y Muse los utilizará como cualquier comando integrado.

Esta página te guía por todo el proceso:

- **Para todos**: flashea el firmware de Muse con la herramienta web, vincula el dispositivo en la aplicación Muse y empieza a chatear.
- **Para desarrolladores**: los tres repositorios del ecosistema Muse Gadget, cómo dar instrucciones a tu agente de programación con IA mediante el archivo AGENTS.md del SDK y un ejemplo completo: añadir un temporizador pomodoro al firmware con una sola frase.

## Requisitos previos

- SenseCAP Indicator (D1, D1S, D1Pro, D1L): las funciones de sensores de aire requieren un D1S o D1Pro
- Cable de datos USB tipo C
- La aplicación Muse, con la sesión iniciada en tu cuenta de muse.ai
- Una red Wi-Fi de 2,4 GHz (no se admiten redes empresariales con autenticación secundaria)

## Paso 1: Obtén un token y flashea el firmware

Todos los dispositivos Muse necesitan tu **token del SDK** para vincularse: la herramienta web de flasheo lo envía al dispositivo por USB durante el paso de flasheo que se describe a continuación, y el dispositivo lo conserva durante las actualizaciones. Primero, obtén el token:

1. Inicia sesión en [gadgets.muse.ai](https://gadgets.muse.ai) con tu cuenta de muse.ai y abre **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Marca la casilla de los términos y haz clic en **Generate token**: es gratis:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copia** el token `mgst_…` generado y guárdalo (puedes volver a copiarlo más tarde desde **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Ahora flashea el firmware de Muse con la [herramienta web de flasheo](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

3. Abre la herramienta web de flasheo en Chrome/Edge y **pega tu token del SDK** en el campo **SDK token**; después, selecciona **Seeed Studio SenseCAP Indicator** en la lista de placas y haz clic en **Connect & install**. Elige el puerto que tenga **USB-SERIAL CH340** en su nombre (`COMx` en Windows, `/dev/ttyUSB*` en Linux/WSL; el otro dispositivo USB que muestra el Indicator es su núcleo de sensores RP2040, no el puerto de flasheo):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" alt="Web flasher: pick the SenseCAP Indicator and Connect & install" width="500"/></p></a>
</div>

4. En la ventana emergente, haz clic en **Install Muse Gadget (Seeed Studio SenseCAP Indicator)**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" alt="Install Muse Gadget (Seeed Studio SenseCAP Indicator)" width="500"/></p></a>
</div>

5. El instalador solicita **borrar el dispositivo**: marca **Erase device** y haz clic en **Next**; después, confirma con **Install**. A diferencia del Watcher, el Indicator no conserva datos de vinculación de fábrica que el firmware de Muse pueda sobrescribir, por lo que es seguro borrarlo. (Para volver más adelante al firmware original de Seeed, flashea de nuevo el dispositivo con [Flash Download Tool](https://wiki.seeedstudio.com/es/SenseCAP_Indicator_How_To_Flash_The_Default_Firmware).)

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_03_erase.png" alt="Erase device: tick and Next" width="450"/></p>
</div>

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_04_confirm.png" alt="Confirm Installation: click Install" width="450"/></p>
</div>

6. El flasheo tarda **unos 2 minutos**: mantén la pestaña en primer plano. Cuando aparezca **Done**, el Indicator se reinicia en Muse con el token ya enviado:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" alt="Done: the web flasher finishes" width="400"/></p></a>
</div>

Así se ve en el dispositivo: el Indicator se reinicia directamente en Muse:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" alt="The Indicator reboots into Muse" width="400"/></p></a>
</div>

## Paso 2: Vincula el dispositivo en la aplicación Muse

1. En la aplicación Muse, abre **Settings > Devices > Developer mode** y después **Add Device** (el icono **+**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Selecciona `MuseGadget-Disp-XXXXXX` en la lista (la pantalla del Indicator muestra el mismo nombre) y confirma en el Indicator cuando se te solicite: **pulsa el botón situado en la parte superior de la carcasa**; la pantalla parpadea durante la vinculación:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_08_pair_button.gif" alt="Pairing on the Indicator: the screen flashes while waiting for the button" width="400"/></p>
</div>

3. Elige tu red Wi-Fi e introduce la contraseña en la aplicación. Cuando el Indicator muestre la mascota de Muse y la aplicación lo indique como **Active**, habrás terminado:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_07_pair_ready.jpg" alt="Paired: the Indicator shows the Muse mascot" width="500"/></p>
</div>

## Paso 3: Chatea con Muse

Escribe en la aplicación Muse: la respuesta llegará tanto a la aplicación como a la pantalla del Indicator. Prueba a preguntar por el tiempo y deja que Muse lo muestre en la pantalla:

> ¿Qué tiempo ha hecho en Los Ángeles últimamente? Muéstralo en el SenseCAP Indicator.

Muse escribe la respuesta en la aplicación y, por su cuenta, diseña una tarjeta meteorológica para la pantalla de 480×480, con los últimos días y la semana siguiente, indicando las fuentes y la fecha y hora:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_09_chat_app.jpg" alt="Muse answers in the app and says the card is on the Indicator" width="300"/></p>
</div>
<div class="get_one_now_container" align="center">

    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_10_weather_card.jpg" alt="The weather card Muse designed, shown on the Indicator" width="500"/></p>
</div>

Este es el patrón que debes recordar: **tú preguntas en lenguaje natural y Muse decide cómo usar el dispositivo**: una respuesta de texto, un dibujo en la pantalla, una lectura de sensores... lo que mejor se ajuste a la petición.

En los modelos **D1S y D1Pro**, el Indicator también tiene sensores de aire integrados (CO₂ y tVOC; la temperatura y la humedad proceden del Grove AHT20 incluido en la caja: conéctalo). Muse los lee todos a la vez con `sensors.read` y responde con valores en tiempo real. Prueba a preguntar: «¿Cuál es el nivel de CO₂ en esta habitación ahora mismo?».

## Para desarrolladores: crea tu propia aplicación Muse

Los pasos anteriores flashean firmware precompilado y controlan el dispositivo mediante conversaciones en la aplicación Muse. Esta sección te muestra cómo ir un paso más allá: **añadir tu propia función al firmware y dejar que Muse la utilice**, con tu agente de programación con IA haciendo la mayor parte del trabajo.

### Los tres repositorios

El ecosistema Muse Gadget abarca tres repositorios. Lo primero que debes tener claro es en cuál estás trabajando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — el repositorio original. El SDK oficial de código abierto de Meta: el firmware principal que convierte una placa en un dispositivo Muse (Wi-Fi, emparejamiento BLE, la sesión cifrada con Muse, el marco de comandos y la interfaz en pantalla). Solo incluye placas compatibles con Meta y rara vez se modifica directamente: aquí se incorporan las correcciones generales independientes de la placa.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — la copia de Seeed y **el repositorio que clonas y compilas**. Es el SDK original con la compatibilidad de dispositivos de Seeed: configuraciones de placa para SenseCAP Watcher, reTerminal E1001/E1002/Sticky, SenseCAP Indicator y pantallas XIAO, la herramienta web de flasheo y la documentación de uso diario de este proyecto. Todo lo que se describe en esta sección se realiza en una copia local de este repositorio.

**Tu propio fork** — tu copia pública en GitHub del repositorio de Seeed, donde reside el código de tu proyecto. Desarrollas en una rama de ese fork y, cuando creas algo de utilidad general —compatibilidad con dispositivos, funciones independientes de la placa o correcciones—, lo envías al repositorio de Seeed mediante una solicitud de incorporación de cambios. Si participas en el [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulta la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) del SDK), publicarás ese mismo fork en CodeCraft Hub.

### Deja que tu agente de programación haga el trabajo

El SDK se creó para esto: su archivo raíz [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) es un mapa de todo el repositorio legible por máquina: comandos de compilación, identificación de placas, ubicación del código, patrón de comandos asíncronos, convenciones de pruebas y seguridad de tokens. En lugar de leerlo todo tú mismo, se lo entregas a tu agente de programación y revisas lo que hace.

Aquí intervienen dos IA con funciones distintas, y conviene diferenciarlas:

- **Muse** — el asistente de IA de la aplicación Muse. Se ejecuta en la nube, lee los comandos que anuncia el dispositivo al conectarse y los invoca para el usuario final. Nunca programas Muse ni escribes «si el usuario dice X» en el firmware.
- **Tu agente de programación** — Claude Code, Codex, GLM Coding o cualquier agente que ejecutes en tu terminal. Lee AGENTS.md, explora el SDK, escribe tu función, compila y flashea. Este es el que diriges tú.

Tu trabajo pasa de «conocer cada archivo» a **dar instrucciones y revisar**. Cuatro pasos:

**1. Clona el SDK e inicia tu agente en él.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Indícale qué dispositivo tienes.** Una frase basta: el agente lee AGENTS.md y realiza toda la configuración por su cuenta: instala **ESP-IDF v6.0.1** (la única versión que funciona), identifica qué placa está conectada, te pide tu token del SDK y flashea el firmware.

> Lee AGENTS.md. Tengo un SenseCAP Indicator. Configura el entorno de compilación y flashea el firmware en mi dispositivo. Pregúntame antes de realizar descargas grandes o flashear.

**3. Comprueba que la conexión funciona.** Indicator es compatible con las herramientas serie del SDK: pide al agente que las ejecute o ejecútalas tú mismo desde `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Describe el proyecto, no los pasos.** Siguiendo las [directrices de desarrollo de aplicaciones](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), explica lo que quieres en lenguaje sencillo:

> Añade un temporizador pomodoro al firmware de SenseCAP Indicator: un comando `pomodoro.start` que reciba los minutos, muestre la cuenta atrás en la pantalla y avise a Muse cuando termine, además de `pomodoro.stop`. Sigue las convenciones de AGENTS.md: tarea asíncrona, activación mediante Kconfig y prueba en el equipo anfitrión.

El agente lee la documentación pertinente, escribe el código donde corresponde, compila y pregunta antes de flashear. Tú apruebas, observas y revisas los cambios; después pruebas en el hardware y, si algo falla, pegas el registro serie para que el agente lo revise.

### Ejemplo: la aplicación pomodoro

Ahora viene lo importante: **hacer que el dispositivo haga algo que antes no podía hacer**. Le dimos al agente una instrucción de una sola frase y creó una aplicación pomodoro completa para Indicator: dos comandos nuevos (`pomodoro.start` / `pomodoro.stop`) que Muse puede invocar, con la cuenta atrás dibujada en la pantalla de Indicator. Esta es la historia completa.

**Cómo funciona durante la ejecución:**

```
Muse app: "Start a 1-minute pomodoro on my Indicator."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Indicator display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**El cambio completo, de principio a fin.** Le dimos al agente la instrucción de una sola frase del paso 4 anterior y él hizo todo lo demás: creó dos archivos (`main/pomodoro.h`, `main/pomodoro.c`), realizó tres pequeños cambios (`noise_control.cpp` para anunciar los comandos, `app.c` para despacharlos y `CMakeLists.txt` para compilar el nuevo archivo) y compiló el firmware. Esta fue la respuesta completa del agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**Compila, flashea, vuelve a emparejar y prueba**: los mismos comandos con los que terminó el agente:

```sh
tools/board.sh sensecap-indicator build
tools/board.sh sensecap-indicator flash
```

:::note
Vuelve a emparejar después de flashear: el firmware ha cambiado, por lo que Muse debe volver a leer el registro de comandos para ver `pomodoro.start`. Elimina el dispositivo de la aplicación y añádelo de nuevo. Después di:

> Inicia un pomodoro de 1 minuto en mi Indicator.
:::

Lo que deberías ver: Muse confirma el inicio, la pantalla de Indicator muestra la cuenta atrás y `Time is up!` cuando termina, y la aplicación Muse recibe la notificación de finalización, enviada por *tu* código, no por ninguna función integrada en el SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" alt="The Indicator counting down a 1-minute pomodoro started from the app" width="450"/></p></a>
</div>

### Firmware original frente a tu firmware: ¿quién diseña la experiencia?

La aplicación pomodoro también muestra dónde está el límite entre Muse y tu código. Pide a un Indicator que ejecuta el **firmware original de la herramienta web de flasheo** que inicie un pomodoro y obtendrás algo completamente distinto: `pomodoro.start` no está en la caja de herramientas de ese dispositivo, así que Muse improvisa: elige los comandos genéricos que anuncia el firmware original y diseña por sí mismo lo que aparece en la pantalla. Esa es la experiencia original: **Muse se encarga del diseño**, y es diferente cada vez.

Modifica el SDK y las funciones cambian. Tu `pomodoro.start` pone una herramienta diseñada para ese fin en manos de Muse: la interfaz de la cuenta atrás es fija, determinista y reproducible —*tú* diseñaste esa parte—, mientras que Muse sigue encargándose de aquello que hace bien: decidir **cuándo** invocar el comando y formular la respuesta para el usuario. El dispositivo anuncia lo que *puede* hacer; la IA decide *cuándo* hacerlo. Nunca programas Muse en sí: le proporcionas mejores herramientas.

Eso es lo que hace que merezca la pena modificar el SDK: todo lo creativo que quieres que sea fiable —la disposición de la pantalla, el bucle del sensor, la lógica del relé— lo incorporas al firmware, y Muse se encarga de todo lo que se beneficia de la inteligencia. Sustituye la lógica del pomodoro por un relé, un sistema de consulta de sensores o un brazo robótico y nada más cambia.

### El siguiente paso para tu código

Ese es el ciclo completo, y se repite para cualquier función que puedas imaginar. Indica al agente lo que quieres; esta tabla (de [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) le indica a él —y a ti— dónde corresponde cada tipo de cambio:

| Quieres... | Impleméntalo como |
|---|---|
| Que Muse lea un sensor | Una lectura en `sensors.read` |
| Que Muse active o conmute algo | Un comando nuevo (p. ej., `relay.set`) |
| Que Muse muestre algo en pantalla | `display.draw_url` / un comando de pantalla nuevo |
| Una interfaz de pantalla diferente | Cambios en `components/muse/` |
| Que Muse controle dispositivos de tu red | Una habilidad: un archivo Markdown, sin cambios en el firmware |
| Lo mismo en una Raspberry Pi | El SDK de Linux |

Referencias más detalladas para cuando las necesites: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (añadir comandos y pruebas), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) (cadena de sensores de Indicator y detalles del controlador de pantalla) y la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicación en CodeCraft Hub). El repositorio de Seeed acepta solicitudes de incorporación de cambios para compatibilidad con dispositivos y funciones independientes de la placa; el agente que acabas de usar también es la mejor herramienta para preparar una.

## Recursos

- **[Repositorio de Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código fuente, placas compatibles e instrucciones para compilarlo tú mismo
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — la herramienta de flasheo basada en navegador utilizada en el paso 1
- **[Tokens del SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crea y administra tus tokens de Muse SDK
- **[Términos de Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — los términos de uso del SDK
- **[Wiki de SenseCAP Indicator](https://wiki.seeedstudio.com/es/Sensor/SenseCAP/SenseCAP_Indicator/Get_started_with_SenseCAP_Indicator/)** — la página principal del producto Indicator

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
