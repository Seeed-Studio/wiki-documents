---
description: "Conecta la pantalla táctil IPS XIAO de 1,47'' (ESP32-S3) a Muse: flashea el firmware de Muse, vincula el dispositivo, habla con Muse mediante el micrófono integrado y añade tus propias funciones al firmware con un agente de programación con IA."
title: Pantalla táctil IPS de 1,47'' para Muse
keywords:
  - XIAO
  - ESP32-S3
  - Pantalla IPS de 1,47
  - Muse
  - muse.ai
  - Asistente de IA
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.webp
slug: /147_inch_touch_display_for_muse
sidebar_position: 3
last_update:
  date: 12/07/2026
  author: Clair
createdAt: '2026-12-07'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/es/147_inch_touch_display_for_muse/
---

# Pantalla táctil IPS de 1,47'' para Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" alt="The display on a desk showing a week of weather drawn by Muse" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) es el asistente de IA de la aplicación Muse. Con el [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código abierto, tu pantalla táctil IPS XIAO de 1,47'' se convierte en un **dispositivo Muse**. Esto es lo que pueden hacer juntos:

- **Habla con Muse directamente desde la placa**: la placa tiene un micrófono PDM integrado. Mantén pulsado **USR1**, habla y suéltalo para enviar tu voz a Muse como nota de voz. No hay altavoz, por lo que **la respuesta de Muse aparece como texto desplazable en la pantalla de 172×320**.
- **Pantalla táctil y botones**: desliza para abrir Settings (ganancia del micrófono, Wi-Fi, vinculación), desplázate deslizando y pulsa **USR2** para apagar y activar la pantalla.
- **Haz cosas que la demostración original nunca podría hacer**: el SDK te permite añadir tus propios comandos al firmware y Muse los utilizará como cualquier comando integrado. El firmware de Muse aún no utiliza la IMU, la ranura MicroSD ni la entrada de batería de la placa: puedes integrarlas tú mismo.

Esta página te guía por todo el proceso:

- **Para todos**: flashea el firmware de Muse con la herramienta web, vincula el dispositivo en la aplicación Muse y empieza a hablar con Muse.
- **Para desarrolladores**: los tres repositorios del ecosistema Muse Gadget, cómo dar instrucciones a tu agente de programación con IA (Claude Code, Codex, GLM Coding, …) mediante el archivo AGENTS.md del SDK y un ejemplo completo: añadir un temporizador pomodoro al firmware con una sola frase.

## Requisitos previos

- Pantalla táctil IPS XIAO de 1,47'' (ESP32-S3)
- Cable de datos USB Type-C
- La aplicación Muse, con la sesión iniciada en tu cuenta de muse.ai
- Una red Wi-Fi de 2,4 GHz (no se admiten redes empresariales con autenticación secundaria)

## Paso 1: Obtén un token y flashea el firmware

Todos los dispositivos Muse necesitan tu **token del SDK** para vincularse. La herramienta web de flasheo lo envía al dispositivo por USB durante el paso de flasheo que se describe a continuación, y el dispositivo lo conserva durante las actualizaciones. Primero, obtén el token:

1. Inicia sesión en [gadgets.muse.ai](https://gadgets.muse.ai) con tu cuenta de muse.ai y abre **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Marca la casilla de los términos y haz clic en **Generate token**; es gratis:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copia** el token `mgst_…` generado y guárdalo (puedes volver a copiarlo más tarde desde **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Ahora flashea el firmware de Muse con la [herramienta web de flasheo](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

3. Conecta la placa al ordenador con el cable USB-C, abre la herramienta web de flasheo en Chrome/Edge y **pega tu token del SDK** en el campo **SDK token**. Después, selecciona **Seeed Studio XIAO ESP32-S3 1.47" Touch Display** en la lista de placas y haz clic en **Connect & install**. La placa aparece a través de su **puerto USB nativo**; no hay ningún puente USB-UART independiente que debas distinguir, así que selecciona el puerto que ofrece el navegador:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" alt="Web flasher: pick the XIAO 1.47-inch touch display and Connect & install" width="500"/></p></a>
</div>

4. El navegador solicita instalar el controlador serie de la herramienta de flasheo. Haz clic en **Install** y acepta la solicitud:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" alt="The browser asks to install the flasher's serial driver — click Install" width="450"/></p></a>
</div>

5. El instalador solicita **borrar el dispositivo**. Marca la opción y continúa. La placa no conserva datos de vinculación de fábrica que el firmware de Muse pueda sobrescribir, por lo que es seguro borrarla (además, así el firmware comienza con una NVS limpia):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" alt="Erase device: safe on this board" width="450"/></p></a>
</div>

6. Confirma la instalación: el navegador muestra exactamente lo que se escribirá en la placa:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" alt="Confirm Installation dialog listing the files to be flashed" width="450"/></p></a>
</div>

7. El flasheo tarda **aproximadamente un minuto**. Mantén la pestaña en primer plano y observa el progreso:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" alt="Installing: the flash progress bar" width="450"/></p></a>
</div>

8. Cuando aparezca **Done**, la placa se reiniciará directamente en Muse y mostrará su nombre `MuseGadget-XXXXXX`:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" alt="Installer showing Done — the board reboots into Muse" width="450"/></p></a>
</div>

## Paso 2: Vincula el dispositivo en la aplicación Muse

1. En la aplicación Muse, abre **Settings > Devices > +** y después **Add Device** :

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Selecciona `MuseGadget-XXXXXX` en la lista (la pantalla muestra el mismo nombre) y confirma en la placa cuando se te solicite: **toca Confirm en la pantalla táctil**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" alt="Phone asking to connect to MuseGadget-XXXXXX, with Confirm on the board's touchscreen" width="400"/></p></a>
</div>

3. Elige tu red Wi-Fi e introduce la contraseña en la aplicación. La placa muestra **Set up Wi-Fi** mientras espera las credenciales; cuando la aplicación indique que el dispositivo está **Active**, habrás terminado:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" alt="The board waiting for Wi-Fi credentials, showing Set up Wi-Fi and its MuseGadget name" width="400"/></p></a>
</div>

## Paso 3: Habla con Muse

**Mantén pulsado USR1 y habla**. Para obtener los mejores resultados, sitúate a unos 20 cm en una habitación silenciosa. Mientras lo mantienes pulsado, aparece un marco rojo en la pantalla:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" alt="Holding USR1: the screen is framed in red while recording" width="400"/></p></a>
</div>

Suéltalo y tu voz se enviará a Muse como nota de voz. Prueba a preguntar por el tiempo:

> ¿Qué tiempo hace hoy?

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" alt="Muse's reply scrolls on the 1.47-inch screen" width="400"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" alt="The Muse app showing the voice note, the question and Muse's reply" width="400"/></p></a>
</div>


## Para desarrolladores: crea tu propia aplicación Muse

Los pasos anteriores permiten flashear firmware precompilado y controlar el dispositivo mediante el chat de la aplicación Muse. Esta sección te muestra cómo ir un paso más allá: **añadir tu propia función al firmware y permitir que Muse la utilice**, dejando que tu agente de programación con IA haga la mayor parte del trabajo.

### Los tres repositorios

El ecosistema de Muse Gadget abarca tres repositorios. Lo primero es tener claro en cuál estás trabajando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — el repositorio original. El SDK oficial de código abierto de Meta: el firmware principal que convierte una placa en un dispositivo Muse (Wi-Fi, emparejamiento BLE, la sesión cifrada con Muse, el marco de comandos y la interfaz en pantalla). Solo incluye placas compatibles con Meta y rara vez lo modificarás directamente: aquí se incorporan las correcciones generales independientes de la placa.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — la copia de Seeed y **el repositorio que clonas y desde el que compilas**. Es el SDK original con la compatibilidad de dispositivos de Seeed añadida: configuraciones de placa para SenseCAP Watcher, reTerminal E1001/E1002/Sticky, SenseCAP Indicator, esta pantalla y las demás placas XIAO, la herramienta web de flasheo y la documentación de uso diario de este proyecto.

**Tu propia bifurcación** — tu copia pública en GitHub del repositorio de Seeed, donde reside el código de tu proyecto. Desarrollas en una rama de esa copia y, cuando creas algo de utilidad general —compatibilidad con dispositivos, funciones independientes de la placa o correcciones—, lo envías al repositorio de Seeed mediante una solicitud de incorporación de cambios. Si participas en el [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulta la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) del SDK), publicarás esa misma bifurcación en CodeCraft Hub.

### Deja que tu agente de programación haga el trabajo

El SDK se creó para esto: su archivo raíz [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) es un mapa de todo el repositorio legible por máquina: comandos de compilación, identificación de placas, ubicación del código, el patrón de comandos asíncronos, convenciones de pruebas y seguridad de los tokens. En lugar de leerlo todo tú mismo, se lo entregas a tu agente de programación y revisas lo que hace.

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

**2. Indícale qué dispositivo tienes.** Una frase basta: el agente lee AGENTS.md y realiza toda la configuración por su cuenta: instala **ESP-IDF v6.0.1** (la única versión que funciona), identifica qué placa está conectada (esta se identifica a través de su USB nativo), te pide tu token del SDK y flashea el firmware.

> Lee AGENTS.md. Tengo una Seeed XIAO ESP32-S3 1.47 Touch Display. Configura el entorno de compilación y flashea el firmware en mi dispositivo. Pregúntame antes de realizar descargas grandes o flashear.

**3. Comprueba que la conexión funciona.** Las herramientas serie del SDK se comunican con la placa a través del mismo cable USB nativo: pide al agente que las ejecute o ejecútalas tú mismo desde `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Describe el proyecto, no los pasos.** Siguiendo la [guía de desarrollo de aplicaciones](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), explica lo que quieres en lenguaje sencillo:

> Añade un temporizador pomodoro al firmware: un comando `pomodoro.start` que reciba los minutos, muestre la cuenta atrás en la pantalla y avise a Muse cuando termine, además de `pomodoro.stop`. Sigue las convenciones de AGENTS.md: tarea asíncrona y prueba en el equipo anfitrión.

El agente lee la documentación pertinente, escribe el código donde corresponde, compila y pregunta antes de flashear. Tú apruebas, observas y revisas los cambios; después pruebas en el hardware y, si algo falla, pegas el registro serie para que el agente lo revise.

### Ejemplo: la aplicación pomodoro

Ahora viene lo importante: **hacer que el dispositivo haga algo que antes no podía hacer**. Le dimos al agente una instrucción de una sola frase y creó una aplicación pomodoro completa: dos comandos nuevos (`pomodoro.start` / `pomodoro.stop`) que Muse puede invocar, con la cuenta atrás dibujada en la pantalla. Esta es la historia completa.

**Cómo funciona durante la ejecución:**

```
Muse app: "Start a 1-minute pomodoro on my display."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**El cambio completo, de principio a fin.** Le dimos al agente la instrucción de una sola frase del paso 4 anterior y él hizo todo lo demás: creó dos archivos (`main/pomodoro.h`, `main/pomodoro.c`), realizó tres pequeños cambios (`noise_control.cpp` para anunciar los comandos, `app.c` para despacharlos y `CMakeLists.txt` para compilar el nuevo archivo) y compiló el firmware. Esta fue la respuesta completa del agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: build passed, binary size, flash instructions" width="700"/></p></a>
</div>

**Compila, flashea, vuelve a emparejar y pruébalo**: los mismos comandos con los que terminó el agente (observa el orden de los argumentos: esta placa usa `tools/muse/board.sh` del SDK, que recibe `build|flash` primero):

```sh
tools/muse/board.sh build xiao147
tools/muse/board.sh flash xiao147
```

:::note
Vuelve a emparejar después de flashear: el firmware ha cambiado, por lo que Muse debe volver a leer el registro de comandos para ver `pomodoro.start`. Elimina el dispositivo de la aplicación y añádelo de nuevo. Después di:

> Inicia un pomodoro de 1 minuto en mi pantalla.
:::

Lo que deberías ver: Muse confirma el inicio, la pantalla muestra la cuenta atrás como `Pomodoro 00:59` y `Time is up!` cuando termina, y la aplicación Muse recibe la notificación de finalización, enviada por *tu* código, no por ninguna función integrada en el SDK.

### Firmware original frente a tu firmware: ¿quién diseña la experiencia?

La aplicación pomodoro también muestra dónde está el límite entre Muse y tu código. Si le pides a una placa que ejecuta el **firmware original de la herramienta web de flasheo** que inicie un pomodoro, obtendrás algo completamente distinto: `pomodoro.start` no está en el conjunto de herramientas de ese dispositivo, así que Muse improvisa: elige los comandos genéricos que anuncia el firmware original y diseña por sí mismo lo que aparece en la pantalla («no tiene un temporizador integrado, así que voy cambiando los fotogramas»). Esa es la experiencia original: **Muse se encarga del diseño**, y es diferente cada vez.

Modifica el SDK y los papeles cambian. Tu `pomodoro.start` pone en manos de Muse una herramienta creada para ese fin: la interfaz de la cuenta atrás es fija, determinista y reproducible —*tú* diseñaste esa parte—, mientras que Muse sigue encargándose de lo que hace bien: decidir **cuándo** invocar el comando y formular la respuesta para el usuario. El dispositivo anuncia lo que *puede* hacer; la IA decide *cuándo* hacerlo. Nunca programas Muse en sí: le proporcionas mejores herramientas.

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

Y esta placa te ofrece un siguiente paso evidente: **el firmware de Muse aún no utiliza su IMU LSM6DS3 ni su ranura MicroSD**. «Muse, ¿alguien acaba de levantar la pantalla?» está a una entrada de `sensors.read` de distancia: da instrucciones al agente, revisa los cambios y flashea.

Referencias más detalladas para cuando las necesites: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (añadir comandos y pruebas), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) y la [guía de configuración](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/seeed-xiao-s3-147.md) de esta placa (secuencia del panel, micrófono PDM y pines), y la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicación en CodeCraft Hub). El repositorio de Seeed acepta solicitudes de incorporación de cambios para compatibilidad con dispositivos y funciones independientes de la placa; el agente que acabas de usar también es la mejor herramienta para preparar una.

## Recursos

- **[Repositorio de Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código fuente, placas compatibles e instrucciones para compilarlo tú mismo
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — la herramienta de flasheo basada en navegador utilizada en el paso 1
- **[Tokens del SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crea y administra tus tokens de Muse SDK
- **[Términos de Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — los términos de uso del SDK
- **[Primeros pasos con XIAO 1.47'' IPS Display](https://wiki.seeedstudio.com/es/getting_started_1.47_inch_touch_display_esp32s3/)** — la página principal de la placa en la wiki (demostraciones de Arduino y descripción general del hardware)


## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintos tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
