---
description: "Escribe una frase y deja que un agente de programación edite, flashee y pruebe el firmware. Dos ejemplos, el más fácil primero: tu Wi‑Fi y un botón de hello-world, luego una página donde dibujas una trayectoria y el coche la recorre."
title: Desarrollo asistido por IA
keywords:
  - xiao robot kit
  - coding agent
  - ai agent
  - vibe coding
  - claude code
  - codex
  - cursor
  - beginner
  - esp32s3
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_ai_assisted_development
sku: 100058302
sidebar_position: 4
last_update:
  date: 11/19/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/es/xiao_robot_kit_ai_assisted_development/
---

# Desarrollo asistido por IA

<div class="table-center">
<table align="center">
  <tr>
    <th>Kit de Robot XIAO</th>
    <th>Placa de Robot XIAO</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.jpg" style={{width:320, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/bazaar_xiao_robot_board1.jpg" style={{width:320, height:'auto'}}/></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Consigue uno ahora 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> Consigue uno ahora 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

:::info Cómo funciona esta página

**Tú escribes una frase. Un agente de programación edita el firmware, flashea la placa y te devuelve el registro serie.**

:::

## Descripción general

Dos ejemplos, empezando por el más fácil. Ambos siguen los mismos tres pasos: describes el cambio, el agente lo escribe y flashea la placa, y tú lees el registro que te devuelve.

- **[Ejemplo 1: Tu red y luego un botón](#example-1)**: dos líneas de configuración y un botón. Unos diez minutos.
- **[Ejemplo 2: Un mando que dibuja trayectorias](#example-2)**: una página donde dibujas una trayectoria en centímetros y el coche la recorre tramo a tramo. Más largo, y el agente hace la mayor parte del trabajo.

Ambos funcionan en el [repositorio de ejemplos](https://github.com/Seeed-Projects/XIAO-Robot-Kit). Los pines, el cableado y la alimentación están en [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/) y [Experimentos de hardware](https://wiki.seeedstudio.com/es/xiao_robot_kit_hardware_experiments/).

El rover que se ejecuta en el Honor Robot Phone es un proyecto terminado sobre esta base: consulta el [Ejemplo 5](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/#example-5-robot-phone) en Primeros pasos.

Un *agente* aquí es una herramienta que actúa por sí sola: Claude Code, Codex, Cursor o cualquier otro agente de programación con IA. Lee la carpeta del proyecto, ejecuta el compilador y el cargador, y mantiene abierto el puerto serie. Tú decides qué debe cambiar; él lo escribe, lo flashea y te cuenta qué ha devuelto.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/from_code_to_motion.png" style={{width:700, height:'auto'}}/></div>

## Lo que necesitas

- Un **Kit de Robot XIAO** con una batería cargada en el **conector de batería**: los motores consumen más de lo que puede dar un puerto USB
- El **núcleo esp32 3.x** en el IDE de Arduino: [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/) lo explica paso a paso. Si falta, solo dilo: el agente lo configura por ti y pregunta antes de instalar nada
- El código de ejemplo: [XIAO-Robot-Kit](https://github.com/Seeed-Projects/XIAO-Robot-Kit): no tienes que clonarlo tú mismo; ambos prompts de abajo piden al agente que compruebe si el repositorio está y lo clone cuando falte
- Una herramienta de programación con IA, instalada e iniciada sesión con tu propia cuenta: **Claude Code** o **Codex**, agentes de terminal, o **Cursor**, un editor con un panel de chat junto a los archivos

Instala la que elijas desde la propia página del proveedor: todo lo que sigue empieza una vez que esté en marcha. Iníciala en cualquier carpeta en la que puedas escribir, no necesariamente el repositorio. Escribe primero `test`: una respuesta significa que la herramienta está funcionando.

Cada ejemplo se ejecuta sobre el mismo chasis de coche. Si quieres imprimirlo tú mismo, los archivos 3D están en la sección **Resources** de [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/#resources), en **Mechanical Design**.

:::tip
Los ejemplos 1 y 2 dejan que el agente flashee la placa y lea su puerto serie. Para cargar a mano en su lugar, sigue los pasos del IDE de Arduino en [Primeros pasos](https://wiki.seeedstudio.com/es/xiao_robot_kit_getting_started/).
:::

## 1. Tu red y luego un botón {#example-1}

El Ejemplo 1 es un único prompt con dos tareas. Primero el agente introduce tu Wi‑Fi en el ejemplo, lo flashea y lee la dirección que imprime la placa. Luego añade un botón que imprime hello world.

La primera tarea son dos cadenas en un único archivo de cabecera, así que viaja junto con la segunda en lugar de tener su propia sección.

### El prompt

Conecta la batería, conecta el cable USB y pega esto:

```text
First check where you are: run git remote -v and look for github.com/Seeed-Projects/XIAO-Robot-Kit.
If that remote is not there, clone https://github.com/Seeed-Projects/XIAO-Robot-Kit.git and do
everything below inside it.

The repository holds three example projects: examples/xiao_robot_kit_web_remote (Arduino,
a Wi-Fi remote control), examples/xiao_robot_kit_ble_control (ESP-IDF, BLE commands) and
examples/xiao_robot_kit_ble_skill (the BLE firmware plus a phone agent skill).
Work on the Wi-Fi remote one.

Step 1, the network: put my home network into it — name MyHome-2.4G, password 12345678.
Tell me which file and which lines you changed. Then flash the board, keep watching its
serial port until it joins the network, and tell me the address it printed — both the IP
and the name it answers to.

Step 2, the button: still in examples/xiao_robot_kit_web_remote, add a button to the web
page. Pressing it prints hello world in the serial log. Leave the motors and the driving
page alone. Then flash again, open the page, press the new button, and keep reading the
serial port until hello world appears. Tell me which files you touched and whether the
test passed.
```

Sustituye los dos valores por los de tu propia red antes de pegar. La placa solo se une cuando el nombre y la contraseña coinciden con tu router.

### Lo que vuelve

- **Los archivos y líneas** que tocó, y la dirección que imprimió la placa después de unirse.
- **Dónde comprobar**: esos dos valores están al principio de `examples/xiao_robot_kit_web_remote/src/app/car_config.h`, en `WIFI_SSID` y `WIFI_PASS`, y no debería cambiar nada más.
- **La dirección** es una placa en una red concreta, así que la tuya será distinta y cambia con la red.
- **`xiaorobot.local`** es el nombre mDNS: pruébalo primero y recurre a la IP cuando tu red lo descarte.

:::tip
La placa solo se une a redes de **2,4 GHz**. Si el nombre y la contraseña son correctos y aun así no se conecta, probablemente tu router esté publicando un único nombre para ambas bandas: dale a la banda de 2,4 GHz su propio SSID.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_hello_button_report.jpg" style={{width:700, height:'auto'}}/></div>

Pulsa tú mismo el nuevo botón y `hello world` aparecerá en el monitor serie. Si compila y no aparece nada, pega la salida serie de nuevo en el chat.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_hello_button.jpg" style={{width:320, height:'auto'}}/></div>

:::note
Lo que obtengas puede verse diferente: el botón cae donde tu agente haya decidido ponerlo, así que toma esto como un posible resultado. Lo que tiene que cumplirse es el mensaje: pulsas el botón y `hello world` aparece en el monitor serie.
:::

## 2. Un mando que dibuja trayectorias {#example-2}

El Ejemplo 1 cambió dos líneas y añadió un botón. Ahora vamos con algo más grande: un coche que recorre una trayectoria que tú dibujas.

Tú lo describes, el agente lo construye y lo flashea, luego prueba su propio trabajo antes de entregártelo, por eso el prompt de abajo es un poco más largo. También puedes saltarte escribirlo: comenta la idea con el agente y deja que escriba su propio prompt y lo ejecute.

### Lo que debe tener el proyecto

1. **Un lienzo**: dibujar con ratón o dedo, medir en centímetros, y la escala tiene que significar algo.
2. **Una vista de depuración**: una ventana de registro que muestre la salida serie del firmware y los eventos del protocolo.
3. **Los botones**: calibrar, ejecutar, parada de emergencia, limpiar y progreso. El mando antiguo sigue funcionando también.
4. **Criterios de aceptación**: qué cuenta como terminado, fijado antes de escribir ninguna línea de código.

La imagen de abajo es solo ilustrativa: lo que realmente obtengas variará según tu prompt y la IA que uses.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_path_drawing_page.jpg" style={{width:620, height:'auto'}}/></div>

### El prompt

El prompt lleva `COM59` y `HelloWorld`: el puerto y la red de la máquina en la que se escribió. Cambia ambos antes de pegarlo y mantén la contraseña fuera de git.

```text
First locate the repo: run `git remote -v` and check for `github.com/Seeed-Projects/XIAO-Robot-Kit`. If that remote
is not there, `git clone https://github.com/Seeed-Projects/XIAO-Robot-Kit.git` and do everything below inside it.
Inside the repo use relative paths only — no absolute paths.

You are a senior embedded firmware + web engineer and an autonomous lead. Own the whole feature end to end — do not
ask for step-by-step details.

**Task.** Build a "path-drawing remote" web page for the XIAO Robot Kit (ESP32-S3, Arduino):
- Draw a path on a canvas (mouse + touch); scale in **cm** with a grid ruler (changing scale changes real distance).
- The page converts the path to motion commands and drives the car segment-by-segment over WebSocket.
- Controls: **zero/calibrate**, **start/run**, **e-stop**, clear — plus live progress (done/remaining cm, current
segment).
- Built-in **log window** (mirrors firmware serial + protocol events), so I can send you "log + symptom" for a
round-2 iteration.

**Reference & hardware reuse.** `examples/xiao_robot_kit_web_remote` — reuse its hardware layer (pins, motors,
encoders, IMU) and its drive / encoder-odometry / heading-hold algorithm directly; implement in a **new standalone
folder**, don't modify the example's original files. The new feature **must also keep the example's original remote
control** working: directional keys / joystick, e-stop, calibrate, etc.

**Environment.** Board is **suspended for debug — no real motion**; verify via logs / protocol acks, not movement.
Serial `COM59`. The car joins the same Wi-Fi as this PC: SSID `HelloWorld`, password `HelloWorld` (in your own config
header; don't commit credentials).

**Deliverable.** Flash the final firmware to the board **yourself** (via COM59). Then provide me with: (1) the
**URL / IP address** where the web page is served (e.g., `http://<device-ip>/`) , obtained from the serial log after
the device joins Wi-Fi, and (2) a concise **usage guide** explaining how to open the page, draw a path, set the scale,
calibrate, run, and e-stop — so I can open the page and use it directly. Mark clearly anything not hardware-verified.

**How to work.** Interpret the requirements → write a full spec (architecture, protocol, units, task split) →
dispatch sub-agents per sub-task (firmware closed-loop drive, canvas, scale, send-down state machine, integration) →
each sub-task leaves evidence (real commands + output) → **create your own test agent to run black-box tests**
(drawing, scaling, send-down, e-stop, link-loss, etc.), **and only release after black-box tests pass** → **flash
the final firmware yourself** → then **report the URL and device IP** along with usage instructions.

**Hard requirements.** UI in cm, firmware in mm/deg; waypoint execution = turn angle + straight segment; implement
an encoder-odometry closed-loop "drive N mm"; confirm each segment before sending the next; auto-stop on link loss /
timeout.
```

### Qué devuelve

Toma la guía de uso que te devuelve, abre la página y empieza a probar.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_path_drawing.gif" style={{width:320, height:'auto'}}/></div>

### Si se comporta mal

Espera errores en el primer intento. Los LLM rara vez aciertan un proyecto complejo a la primera. Sigue hablando con él: di qué salió mal y, para los casos más difíciles, pega el registro reciente.

```text
<the symptom, in one sentence — for example: the path turns left but the car turns right>
<the recent log output, pasted>
```

El agente escribió las pruebas y las líneas de registro, así que puede leer su propia salida y corregirla. Las cinco pruebas de caja negra en el prompt también son las primeras sospechosas: dibujo, escalado, envío, parada de emergencia, pérdida de enlace.

## Preguntas frecuentes

### P1: Informa de la edición, pero nada ha cambiado

R: Arduino almacena en caché las compilaciones. Pide `compile --clean` y luego vuelve a subir.

### P2: El agente dice que flasheó, pero la página no se abre

R: Lee el registro serie de la etapa de flasheo y usa la dirección que aparece allí, no una que recuerdes. Si no aparece ninguna dirección, la placa nunca se unió a la red: comprueba el nombre y la contraseña, y luego la nota anterior sobre 2.4 GHz.

### P3: La placa nunca aparece como un puerto COM

R: Vuelve a ponerla en el bootloader: mantén pulsado **BOOT** en la XIAO, conecta el cable USB-C, suelta y luego vuelve a flashear.

## Soporte técnico y debate sobre el producto

Gracias por elegir nuestros productos. Estamos aquí para ofrecerte diferentes tipos de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para adaptarnos a distintas preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>