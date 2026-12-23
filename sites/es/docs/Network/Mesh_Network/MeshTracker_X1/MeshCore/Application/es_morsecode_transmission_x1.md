---
description: Esta guía explica cómo TapTap convierte el texto entrante de MeshCore en audio Morse en MeshTracker X1, cuándo utilizarlo y cómo responder con mensajes predefinidos mediante el botón.
title: Mensajería en código Morse con SenseCAP MeshTracker X1
sidebar_label: Mensajería en código Morse
keywords:
  - Código Morse
  - CW
  - MeshCore
  - MeshTracker X1
  - Malla LoRa
  - TapTap
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png
slug: /morsecode_transmission_x1
sku: 100019795,100093876
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-11-13T00:00:00.000Z
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/es/morsecode_transmission_x1/
---

## Cómo funciona la mensajería Morse en X1

Cuando un compañero envía **OK** a través de MeshCore, tu SenseCAP MeshTracker X1 puede reproducir el mensaje mediante su zumbador. Con TapTap en modo CW, escucharás tres tonos largos para la **O** (`---`), una pausa entre letras y luego largo–corto–largo para la **K** (`-.-`). Es posible que se reproduzca un prefijo del remitente antes del mensaje. La reproducción Morse funciona mejor con mensajes cortos y conocidos en lugares donde puedas oír el zumbador. Es adecuada para:

- Comunicaciones de seguimiento en senderos o en el campo: acordad mensajes cortos como `OK` y `WAIT`. 
- Practicar la escucha de código Morse
- Comprobar una configuración de dos nodos

Este tutorial te mostrará cómo flashear el firmware de TapTap y utilizarlo para enviar código Morse.

## Instalar el firmware de TapTap

### USB con MTools Flasher

**Paso 1. Selecciona la compilación para X1**

Abre [MTools Firmware Flasher](https://mtoolstec.com/flasher/) y selecciona **nRF52840** -> **MeshTracker X1 TapTapFW**.

![MTools Flasher con MeshTracker X1 TapTapFW seleccionado y compatibilidad con ADS-B indicada en las notas de la versión](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**Paso 2. Conéctate al gestor de arranque**

1. Conecta X1 al ordenador. Haz clic en **Enter DFU Mode** y selecciona el puerto serie de X1 si se te solicita.
2. Espera a que X1 se reinicie en su gestor de arranque. El puerto serie original puede desaparecer brevemente. Cuando aparezca el nuevo puerto, haz clic en **Connect**, selecciona el puerto del gestor de arranque de X1 y confirma en el navegador.
3. Comprueba el estado de la conexión. 

![Panel de conexión del dispositivo con los controles Connect y Enter DFU Mode antes de conectar X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**Paso 3. Flashea y espera a que se reinicie**

Haz clic una vez en **Flash Firmware**. Deja abierta la pestaña del navegador y mantén el cable conectado hasta que termine la transferencia.

![Botón Flash Firmware antes de conectar el gestor de arranque](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

Espera a que X1 se reinicie antes de desconectarlo. Si el registro muestra `Flash failed`, comprueba el dispositivo de destino seleccionado y el puerto del gestor de arranque antes de volver a intentarlo.

## Preparar dos nodos

| Nodo | Firmware |
| --- | --- |
| A · Receptor | TapTapFW |
| B · Emisor | MeshCore BLE Companion|

## Verificar la mensajería de texto bidireccional

1. Mantén A en modo MeshCore. En la aplicación MeshCore de cada teléfono, selecciona **Connect → Bluetooth** y conéctate al nodo correspondiente.
2. Selecciona en ambos nodos la misma configuración de radio predefinida permitida en tu región. Guarda, reinicia y vuelve a conectar.
3. Abre **Public** en ambos teléfonos. Envía `HELLO` desde B y comprueba que aparezca en A. Responde con `OK` desde A y léelo en B.

Si solo ves burbujas de mensajes salientes, soluciona los problemas del enlace de radio antes de cambiar la configuración del zumbador.

## Activar la reproducción Morse en A

Envía cada comando por separado en **Public** en A. Espera la respuesta del dispositivo después de cada comando. Una marca de verificación **Sent** por sí sola no confirma un cambio de configuración.

| Comando | Qué comprobar |
| --- | --- |
| `/wpm` | Anota la velocidad original y el intervalo admitido. |
| `/buz` | Anota los modos del canal y global para poder restaurarlos más adelante. |
| `/buz cw` | Activa la reproducción Morse para los mensajes entrantes de este canal. Es posible que el propio comando no emita sonido. |
| `/wpm 5` | Reduce la velocidad de reproducción a cinco palabras por minuto para la prueba de escucha. |
| `/wpm` y luego `/buz` | Confirma 5 WPM y CW para Public. |

![Tres transmisiones grabadas alineadas en la primera raya. El azul marca MESHCORE X1 y el verde marca cada mensaje.](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/Basic_Test_CW.png)

Las siguientes respuestas proceden de un X1 antes de reducir la velocidad de reproducción.

```text
CW speed: 20 WPM (range 5-60)
Usage: /wpm [5-60]
Buzzer CH0(Public): cw, global=rtttl
```

El [sitio web de TapTap](https://taptap.mtoolstec.com/) indica 5–50 WPM. El firmware del ejemplo indica 5–60 WPM. Utiliza el intervalo que indique tu dispositivo. Los valores del canal y globales pueden diferir, así que verifica el resultado con un mensaje entrante.

## Escuchar E, T y EEE

Envía cada entrada desde B. Espera a que termine la reproducción antes de enviar la siguiente. A baja velocidad, un mensaje con prefijo puede tardar más de 30 segundos.

| Texto de B | Texto Morse | Escucha este final |
| --- | --- | --- |
| `E` | `.` | Un tono corto |
| `T` | `-` | Un tono largo |
| `EEE` | `. . .` | Tres tonos cortos con pausas claras entre letras |

![Tres transmisiones grabadas alineadas en la primera raya. El azul marca MESHCORE X1 y el verde marca cada mensaje.](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png)

La secuencia común se decodifica como **MESHCORE X1**. Los finales de los tres mensajes comienzan aproximadamente a los 35,20, 83,50 y 124,78 segundos de la grabación original. En EEE, los tonos cortos comienzan con una separación aproximada de 0,96 segundos. Los tres puntos de una sola S estarían más juntos.

### Acortar el prefijo del remitente

Si TapTap reproduce tu nombre de usuario antes de cada mensaje del canal, un nombre más corto permite que los demás escuchen el mensaje antes. Cambia el nombre en el **nodo emisor** (B en esta prueba).

1. En la aplicación MeshCore conectada a B, abre **Settings → Public Info → Name**.
2. Sustituye un nombre largo como `MeshCore X1` por uno corto que tu grupo pueda reconocer, como `1` o `A`. Pulsa la **marca de verificación** en la esquina superior derecha para guardar.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/CW_Name.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

3. Envía `T` de nuevo desde B. Escucha en A una secuencia inicial más corta seguida del mismo tono largo para T.

Para un prefijo especialmente corto, elige una letra como `E` (un punto). El dígito `1` requiere cinco elementos Morse (`.----`). Si quieres prefijos más cortos en los mensajes entrantes, pide a los demás remitentes que también acorten sus nombres.

### Probar la reproducción sin teléfono

Desconecta el teléfono de A y deja X1 encendido. Envía `A` desde B. Un tono corto seguido de uno largo al final confirma que este X1 puede reproducir texto entrante sin un teléfono conectado.

## Responder con el botón de X1

Vuelve a conectar A. Envía `/msg` y guarda la lista actual; después, utiliza `/tap` para anotar el destino. En un canal donde se permita el tráfico de prueba, envía `/tap here` y verifica el destino con `/tap`.

El siguiente comando **sustituye los mensajes predefinidos existentes**. Introdúcelo en una sola línea.

```text
/msg TEST0|TEST1|TEST2|TEST3|TEST4|TEST5|TEST6|TEST7
```

1. Confirma las ocho entradas con `/msg`. Pulsa dos veces el botón de X1 para entrar en el modo de selección.
2. Pulsa una vez para avanzar una posición. Dos alturas de tono representan los tres dígitos binarios del número de cada posición, de `000` a `111`.
3. Mantén pulsado para confirmar y suelta cuando escuches la señal de confirmación. Mantenerlo pulsado durante cinco segundos puede apagar el dispositivo.
4. Comprueba qué mensaje de prueba llegó a B. Restaura tus mensajes predefinidos, el destino y la velocidad de reproducción.

## Referencia y solución de problemas

<details>
<summary>Mensajes que no llegan, reproducción silenciosa o un tono de llamada en lugar de Morse</summary>

| Síntoma | Qué probar |
| --- | --- |
| Ningún nodo recibe texto | Confirma que ambos ejecutan MeshCore en modo de malla. Asegúrate de que coincidan la frecuencia, el ancho de banda, el factor de dispersión, la tasa de codificación y la clave del canal. |
| El texto llega sin sonido | Comprueba `/buz` en el canal receptor. Desconecta el teléfono de A y envía un nuevo texto desde B. Si es compatible, utiliza `/play Test:d=4,o=5,b=120:c,e,g` para probar el sonido local por separado. |
| Se reproduce una melodía | Comprueba la configuración del canal y la global. Si la respuesta indica explícitamente una anulación global, guarda la configuración anterior antes de probar `/buz cw --global`. Esto afecta a todos los canales. |
| Quieres volver a usar un tono de llamada | Consulta `/ringtone`. Para sustituirlo, prueba `/ringtone Test:d=4,o=5,b=120:c,e,g` y luego selecciona `/buz rtttl`. Utiliza `/buz off` para silenciar las alertas. |
| Solo aparecen tus propios mensajes | Envía un mensaje nuevo desde el otro nodo. Es posible que los mensajes salientes no activen la reproducción de mensajes entrantes. |

</details>

<details>
<summary>Código Morse internacional y temporización</summary>

Un punto es un tono corto y una raya es un tono largo. La compatibilidad con signos de puntuación, emojis y escrituras no latinas varía según el firmware.

| Letra | Código | Letra | Código | Dígito | Código |
| --- | --- | --- | --- | --- | --- |
| A | `.-` | N | `-.` | 0 | `-----` |
| B | `-...` | O | `---` | 1 | `.----` |
| C | `-.-.` | P | `.--.` | 2 | `..---` |
| D | `-..` | Q | `--.-` | 3 | `...--` |
| E | `.` | R | `.-.` | 4 | `....-` |
| F | `..-.` | S | `...` | 5 | `.....` |
| G | `--.` | T | `-` | 6 | `-....` |
| H | `....` | U | `..-` | 7 | `--...` |
| I | `..` | V | `...-` | 8 | `---..` |
| J | `.---` | W | `.--` | 9 | `----.` |
| K | `-.-` | X | `-..-` |  |  |
| L | `.-..` | Y | `-.--` |  |  |
| M | `--` | Z | `--..` |  |  |

La temporización estándar PARIS establece una duración del punto de `1200 / WPM` milisegundos. Una raya dura tres unidades. Las pausas dentro de una letra, entre letras y entre palabras duran una, tres y siete unidades, respectivamente.

En esta grabación, los puntos duraron aproximadamente 240 ms y las rayas unos 960 ms. La raya medida es más larga que los 720 ms estándar a 5 WPM. Considera esta medición válida únicamente para esta muestra.

Consulta [ITU-R M.1677, Código Morse internacional](https://www.itu.int/rec/R-REC-M.1677/en).

</details>
