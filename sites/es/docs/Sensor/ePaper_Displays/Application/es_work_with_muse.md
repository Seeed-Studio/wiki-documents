---
description: Conecta la pantalla de tinta electrónica reTerminal E1001/E1002 a Muse, el asistente de IA de la aplicación Muse - flashea el firmware, vincula el dispositivo y muestra imágenes, el tiempo y mucho más en tu pantalla.
title: Trabajar con Muse
keywords:
  - pantalla de tinta electrónica
  - Muse
  - muse.ai
  - asistente de voz con IA
  - reTerminal
  - XIAO
  - TRMNL
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/44.webp
slug: /epaper_work_with_muse
sidebar_position: 13
last_update:
  date: 12/01/2026
  author: Clair
createdAt: '2026-12-01'
url: https://wiki.seeedstudio.com/es/epaper_work_with_muse/
updatedAt: '2026-12-01'
---

# Trabajar con Muse

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_00_device_scene.jpg" style={{width:800, height:'auto'}}/></div>

[**Muse**](https://gadgets.muse.ai) es el asistente de IA de la aplicación Muse. Con el [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) de código abierto, tu pantalla de tinta electrónica Seeed se convierte en un **dispositivo Muse**: se conecta a tu red Wi-Fi y se comunica con Muse, para que puedas conversar con Muse en la aplicación y pedirle que muestre imágenes, la hora, el tiempo y mucho más directamente en la pantalla. Los reTerminal E1001 y E1002 también informan a Muse de la temperatura y la humedad de la habitación, así que puedes preguntar simplemente: «¿Qué temperatura hace en mi habitación?».

Esta página te guía por todo el proceso: instalar el firmware con la herramienta de flasheo web, vincular el dispositivo a tu cuenta de Muse en la aplicación y pedirle a Muse que muestre contenido en la pantalla.

## Hardware compatible

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/145.jpg" style={{width:200, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/146.jpg" style={{width:200, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center">7,5" monocromo<br/>Terminal integrado<br/>Estado e imágenes en blanco y negro de Muse, temperatura y humedad</td>
      <td align="center">7,3" Spectra 6 (color)<br/>Terminal integrado<br/>Estado e imágenes de Muse, temperatura y humedad, con imágenes en color de Muse</td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1002-p-6533.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## Requisitos previos

- **Tu reTerminal E1001 o E1002**, cargado o conectado a la corriente.
- **Un cable USB-C que transmita datos.** 
- **Un ordenador** con el navegador **Chrome** o **Edge** (Windows, macOS o Linux).
- **La aplicación Muse** en tu iPhone o teléfono Android, con la sesión iniciada en tu cuenta de Muse.
- **El nombre y la contraseña de tu red Wi-Fi de 2,4 GHz.** El dispositivo solo funciona en redes de 2,4 GHz.
- **Un token de SDK** de Muse; consulta el paso 1 a continuación.

:::caution
La instalación de este firmware sustituye el software que venía con tu dispositivo.
:::

## Paso 1: Instalar el firmware

Todo se hace en el navegador con [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/); no necesitas experiencia en programación.

### Obtener tu token de SDK

Cada dispositivo Muse necesita un token de SDK para conectarse a Muse. Es un código de 48 caracteres que comienza por `mgst_` y vincula el dispositivo a tu cuenta.

1. Abre [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) e inicia sesión con tu cuenta de Muse.
2. Ve a **Account > SDK tokens**, acepta las condiciones del token y haz clic en **Generate token**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" style={{width:600, height:'auto'}}/></div>

3. Copia el token y guárdalo en un lugar accesible: lo pegarás en la herramienta de flasheo web.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" style={{width:600, height:'auto'}}/></div>

### Flashear con la herramienta web

1. **Conecta el dispositivo**: conecta el reTerminal al ordenador con el cable USB.
2. **Abre la herramienta de flasheo web**: visita [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) en Chrome o Edge.
3. **Pega tu token de SDK**: en el campo **SDK token** de la parte superior de la página, pega el token que generaste anteriormente.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" style={{width:500, height:'auto'}}/></div>

4. **Elige tu placa y conéctala**: en **Install**, selecciona **Seeed Studio reTerminal E1001 (7.5" e-paper)** o **E1002 (7.3" colour e-paper)** en el menú desplegable **Board** y, a continuación, haz clic en **Connect & install**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_04_choose_device.jpg" style={{width:500, height:'auto'}}/></div>

5. **Elige el puerto serie**: el navegador te pide que elijas un puerto serie. Selecciona el de tu dispositivo y haz clic en **Connect**. 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_05_install.png" style={{width:500, height:'auto'}}/></div>

6. **Inicia la instalación**: haz clic en **Install** y confirma.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_06_install2.png" style={{width:500, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_07_confirm_install.png" style={{width:500, height:'auto'}}/></div>

7. **Espera a que termine**: mantén la pestaña en primer plano y el cable conectado mientras se escribe el firmware. Tarda uno o dos minutos.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_08_waitforinstalling.png" style={{width:500, height:'auto'}}/></div>

8. **Listo**: cuando indique que ha terminado, cierra la ventana del instalador. La página enviará entonces tu token de SDK al dispositivo, que se reiniciará.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_09_install_done.png" style={{width:500, height:'auto'}}/></div>

Tras el reinicio, la pantalla de tinta electrónica muestra **Ready to pair over Bluetooth**: el dispositivo está esperando a que lo configures en la aplicación Muse.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_10_installed_device_show.jpg" style={{width:600, height:'auto'}}/></div>

## Paso 2: Vincular y configurar

### Añadir el dispositivo en la aplicación Muse

1. Mantén el teléfono cerca del dispositivo, con Bluetooth activado.
2. En la aplicación Muse, pulsa el icono **Settings** (abajo a la izquierda) y abre **Devices**.
3. Pulsa **Add Device** (el **+** de la parte superior derecha).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" style={{width:800, height:'auto'}}/></div>

### Conectar y confirmar en el dispositivo

1. Elige el dispositivo cuyo nombre comience por **MuseGadget** y coincida con tu dispositivo (por ejemplo, `MuseGadget-Disp-A6AE44`) y pulsa **Connect**.
2. Cuando la aplicación te pida que confirmes en el dispositivo, pulsa el **botón verde** del reTerminal. La pantalla también muestra **Press the green button to confirm**.
3. Elige tu red Wi-Fi de 2,4 GHz e introduce su contraseña.


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_12_app_bind2.jpg" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_13_bind_device_show.jpg" style={{width:600, height:'auto'}}/></div>

4. Espera hasta que la aplicación muestre el dispositivo como **Active**. El estado de Muse aparece en la pantalla de tinta electrónica.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_14_bind_success.jpg" style={{width:400, height:'auto'}}/></div>

## Paso 3: Subir imágenes

Cada dispositivo registra sus capacidades en Muse, así que en la aplicación Muse solo tienes que pedir lo que quieras con palabras sencillas. Por ejemplo, dile a Muse:

> En el dispositivo reTerminal E1001 que acabo de añadir, muestra la hora y la fecha actuales de hoy en San Francisco, junto con el tiempo, la temperatura y la humedad ambientales, y el logotipo de abajo.

Muse dibuja el contenido y lo envía al dispositivo: la respuesta muestra lo que se ha dibujado y cuánto ha tardado, y la pantalla de tinta electrónica se actualiza unos segundos después.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_15_talkwithmuse.jpg" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_16_uploadimage.jpg" style={{width:600, height:'auto'}}/></div>

También puedes pedir imágenes: *«Muestra una imagen de una puesta de sol en mi reTerminal»*. La pantalla de tinta electrónica tarda unos segundos en actualizarse y hasta unos 30 segundos para una imagen a todo color en el E1002. El reTerminal también tiene un sensor de temperatura y humedad, así que *«¿Qué temperatura y humedad hay en mi habitación?»* también funciona.

---

## Para desarrolladores: crea tu propia aplicación Muse

Los pasos anteriores instalan un firmware precompilado y controlan el dispositivo mediante una conversación en la aplicación Muse. Esta sección te muestra cómo ir un paso más allá: **añadir tu propia función al firmware y permitir que Muse la utilice**, mientras tu agente de programación con IA hace la mayor parte del trabajo.

### Los tres repositorios

El ecosistema Muse Gadget abarca tres repositorios. Lo primero que debes tener claro es en cuál estás trabajando:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)**: el repositorio original. El SDK oficial de código abierto de Meta: el firmware principal que convierte una placa en un dispositivo Muse (Wi-Fi, emparejamiento BLE, la sesión cifrada con Muse, el marco de comandos y la interfaz en pantalla). Solo incluye placas compatibles con Meta y rara vez se modifica directamente; aquí se incorporan las correcciones generales independientes de la placa.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — la copia de Seeed y **el repositorio que clonas y desde el que compilas**. Es el SDK original más la compatibilidad de Seeed con dispositivos: configuraciones de placa para reTerminal E1001/E1002/Sticky, SenseCAP Watcher/Indicator y pantallas XIAO, la herramienta web de flasheo y la documentación de uso diario de este proyecto. Todo lo que se describe en esta sección se realiza en una copia local de este repositorio.

**Tu propia bifurcación** — tu copia pública en GitHub del repositorio de Seeed, donde reside el código de tu proyecto. Desarrollas en una rama de esa copia y, cuando creas algo de utilidad general —compatibilidad con dispositivos, funciones independientes de la placa o correcciones—, lo envías al repositorio de Seeed mediante una solicitud de incorporación de cambios. Si participas en el [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (consulta la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) del SDK), publicarás esa misma bifurcación en CodeCraft Hub.

### Deja que tu agente de programación haga el trabajo

El SDK se creó para esto: su archivo raíz [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) es un mapa de todo el repositorio legible por máquina: comandos de compilación, identificación de placas, ubicación del código, patrón de comandos asíncronos, convenciones de pruebas y seguridad de tokens. En lugar de leerlo todo tú, se lo entregas a tu agente de programación y revisas lo que hace.

Aquí intervienen dos IA con funciones distintas, y conviene diferenciarlas:

- **Muse** — el asistente de IA de la aplicación Muse. Se ejecuta en la nube, lee los comandos que anuncia el dispositivo al conectarse y los invoca para el usuario final. Nunca programas Muse ni escribes «si el usuario dice X» en el firmware.
- **Tu agente de programación** — Claude Code, Codex, GLM Coding o cualquier agente que ejecutes en tu terminal. Lee AGENTS.md, navega por el SDK, escribe tu función, compila y flashea. Es el que tú diriges.

Tu trabajo pasa de «conocer cada archivo» a **dar instrucciones y revisar**. Cuatro pasos:

**1. Clona el SDK e inicia tu agente dentro de él.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Indícale qué dispositivo tienes.** Basta una frase: el agente lee AGENTS.md y realiza toda la configuración por su cuenta: instala **ESP-IDF v6.0.1** (la única versión que funciona), identifica la placa conectada, te pide tu token del SDK y flashea el firmware.

> Lee AGENTS.md. Tengo un reTerminal E1001. Configura el entorno de compilación y flashea el firmware en mi dispositivo. Pregúntame antes de realizar descargas grandes o flashear.

Tres cosas siguen siendo responsabilidad tuya, no del agente: **el token del SDK** (`mgst_…` de [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens): tú lo pegas, el agente lo coloca en la configuración de compilación y nunca lo incluye en un commit), **el hardware** (conectarlo, pulsar el botón verde y observar la pantalla) y **la decisión de continuar o no** en cada paso que proponga el agente.

:::note
**Usuarios de Windows + WSL:** WSL no puede ver tu puerto serie USB de forma predeterminada. Compártelo con [usbipd-win](https://learn.microsoft.com/windows/wsl/connect-usb): ejecuta `usbipd list` en PowerShell como administrador, busca el BUSID de la placa (`1a86:7523` para el CH340 de reTerminal) y ejecuta `usbipd bind --busid <BUSID>` y después `usbipd attach --wsl --busid <BUSID>`. Vuelve a ejecutar `attach` cada vez que reconectes el dispositivo o reinicies WSL.
:::

Después del flasheo, el dispositivo muestra **Ready to pair over Bluetooth**; vincúlalo en la aplicación Muse exactamente como se indica en el [Paso 2](#paso-2-vinculación--configuración) anterior.

**3. Comprueba que la conexión funciona.** Pide al agente que ejecute las herramientas del SDK o ejecútalas tú desde `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

Si Muse responde con las capacidades del dispositivo (dibujar en la pantalla, temperatura/humedad), toda la cadena —placa → sesión cifrada → máquina virtual de Muse → registro de comandos— funciona. En placas con pantalla de estado como reTerminal E1001, `chat.py` no funciona; comprueba lo mismo conversando en la aplicación Muse.

**4. Describe el proyecto, no los pasos.** A partir de las [directrices de desarrollo de aplicaciones](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), explica lo que quieres en lenguaje sencillo:

> Añade un temporizador pomodoro al firmware de reTerminal E1001: un comando `pomodoro.start` que reciba minutos, muestre la cuenta atrás en la pantalla de tinta electrónica y avise a Muse cuando termine, además de `pomodoro.stop`. Sigue las convenciones de AGENTS.md: tarea asíncrona, activación mediante Kconfig y prueba en el equipo anfitrión.

El agente lee la documentación pertinente, escribe el código donde corresponde, compila y pregunta antes de flashear. Tú apruebas, observas y revisas los cambios; después pruebas en el hardware y, si algo falla, pegas el registro serie para que el agente lo revise.

### Ejemplo: la aplicación pomodoro

Ahora viene lo importante: **hacer que el dispositivo haga algo que antes no podía hacer**. Creamos una aplicación pomodoro completa en reTerminal E1001 exactamente de esta manera: dos comandos nuevos de firmware —`pomodoro.start` (muestra la cuenta atrás en la línea del título de la pantalla de tinta electrónica) y `pomodoro.stop`— y, cuando termina el temporizador, el propio dispositivo envía un evento a Muse, que el usuario ve como una notificación en la aplicación.

**Cómo funciona durante la ejecución:**

```
Muse app: "Start a 1-minute pomodoro on my reTerminal."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
E-paper title line: "Pomodoro 00:59" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**El cambio completo, de principio a fin.** Le dimos al agente la instrucción de una frase del paso 4 anterior y él hizo todo lo demás: creó dos archivos (`main/pomodoro.h`, `main/pomodoro.c`), realizó tres pequeños cambios (`noise_control.cpp` para anunciar los comandos, `app.c` para despacharlos y `CMakeLists.txt` para compilar el nuevo archivo) y compiló el firmware. Esta fue la respuesta completa del agente:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**Compila, flashea, vuelve a vincular y pruébalo**: los mismos comandos con los que terminó el agente:

```sh
tools/board.sh reterminal-e1001 build
tools/board.sh reterminal-e1001 flash
```

**Vuelve a vincular después del flasheo**: el firmware ha cambiado, por lo que Muse debe volver a leer el registro de comandos para ver `pomodoro.start`: elimina el dispositivo de la aplicación y añádelo de nuevo ([Paso 2](#paso-2-vinculación--configuración)). Después di:

> Inicia un pomodoro de 1 minuto en mi reTerminal.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" alt="Muse confirms the pomodoro.start command" width="300"/></p></a>
</div>

Lo que deberías ver: Muse confirma el inicio, el título de la pantalla de tinta electrónica muestra `Pomodoro 00:59` con la cuenta atrás y `Time is up!` cuando termina, y la aplicación Muse recibe la notificación de finalización, enviada por *tu* código, no por ninguna función integrada en el SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" alt="Pomodoro countdown on the reTerminal E1001" width="500"/></p></a>
</div>

Un minuto después, la tarea terminó de forma natural y envió el evento de finalización a Muse:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" alt="Time is up! when the pomodoro finishes" width="500"/></p></a>
</div>

El registro serie del dispositivo muestra el momento exacto en que Muse invoca *tu* código:

```
I (55779) link.noise_ctrl: invoke request: command=pomodoro.start
I (55784) link.noise_ctrl: sent control message (137 bytes)
I (58574) link.led: e-paper fast refresh in 920 ms
I (60151) link.heartbeat: hb t=59s setup=done wifi=up ws=up raw=up ble=off ...
```

Lee las tres líneas: Muse solicitó `pomodoro.start` (línea 1), el firmware lo aceptó y respondió (línea 2), y la pantalla de tinta electrónica se actualizó con la cuenta atrás (línea 3). Los mensajes de latido que aparecen alrededor son las señales rutinarias del SDK que indican que «todo está bien» —`setup=done wifi=up ws=up`—; tu comando se ejecutó en pleno funcionamiento normal.

**¿Quién diseñó cada cosa?** Muse no dibujó nada. Muse solo hace dos cosas: entender tu frase («el usuario quiere un pomodoro de 1 minuto») y elegir una herramienta. La caja de herramientas es el registro de comandos que el firmware anuncia al conectarse: el cambio en `noise_control.cpp` que hizo el agente, con cada comando descrito en inglés sencillo para que Muse pueda decidir cuándo usarlo. Una vez invocado `pomodoro.start`, todo lo que aparece en pantalla —la tarea de cuenta atrás, las actualizaciones del título y el evento de finalización— lo ejecuta *tu* código C, compilado en el firmware. Muse nunca escribe código ni ve la pantalla.

:::tip
**La misma frase, distintas herramientas.** Dile «Inicia un pomodoro de 1 minuto» a un E1001 que ejecute el firmware predeterminado del flasheador web y obtendrás algo completamente distinto: Muse improvisa con los comandos genéricos que anuncia ese dispositivo, porque `pomodoro.start` no está entre sus herramientas. Esa comparación resume todo el patrón: el dispositivo anuncia lo que *puede* hacer y la IA decide *cuándo* hacerlo. Escribir comandos de firmware es la forma de poner nuevas herramientas en manos de Muse: nunca programas Muse directamente. Sustituye la lógica del pomodoro por un relé, un sistema de consulta de sensores o un brazo robótico y nada más cambia.
:::


### Dónde va tu código a continuación

Ese es todo el ciclo, y se repite para cualquier función que puedas imaginar. Explica al agente lo que quieres; esta tabla (de [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) le indica, y también a ti, dónde corresponde cada tipo de cambio:

| Quieres... | Impleméntalo como |
|---|---|
| Que Muse lea un sensor | Una lectura en `sensors.read` |
| Que Muse active o accione algo | Un comando nuevo (p. ej., `relay.set`) |
| Que Muse muestre algo en pantalla | `display.draw_url` / un comando de pantalla nuevo |
| Una interfaz de pantalla diferente | Cambios en `components/muse/` |
| Que Muse controle dispositivos de tu red | Una habilidad: un archivo Markdown, sin cambios en el firmware |
| Lo mismo en una Raspberry Pi | El SDK de Linux |

Referencias más detalladas para cuando las necesites: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (añadir comandos y pruebas), [esp32/devices/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/AGENTS.md) (adaptar una placa nueva) y la [guía del desafío](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publicar en CodeCraft Hub). El repositorio de Seeed acepta solicitudes de extracción para añadir compatibilidad con dispositivos y funciones independientes de la placa; el agente que acabas de usar también es la mejor herramienta para preparar una.

## Recursos

- **[Repositorio de Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — código fuente, placas compatibles e instrucciones para compilarlo por tu cuenta
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — la herramienta de flasheo basada en navegador utilizada en el paso 1
- **[Tokens del SDK](https://gadgets.muse.ai/settings/sdk-tokens)** — crea y administra tus tokens de Muse SDK
- **[Términos de Gadget SDK](https://gadgets.muse.ai/sdk-terms)** — los términos de uso del SDK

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
