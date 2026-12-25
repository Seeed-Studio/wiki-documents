---
description: Aprende a flashear una demostración de código Morse de Meshtastic en SenseCAP MeshTracker X1 y a escuchar los mensajes de texto entrantes como puntos y rayas.
title: Reproducción de código Morse con Meshtastic en SenseCAP MeshTracker X1
sidebar_label: Código Morse
keywords:
  - Meshtastic
  - MeshTracker X1
  - Código Morse
  - CW
  - Malla LoRa
  - Zumbador
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/timing.png
slug: /meshtastic_morse_code_x1
sku: 100093876,100019795
sidebar_position: 3
last_update:
  date: 12/18/2026
  author: Michelle Huang
createdAt: 2026-12-18T00:00:00.000Z
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/es/meshtastic_morse_code_x1/
---

## Cómo funciona

Envía **OK** desde un nodo Meshtastic normal. Un SenseCAP MeshTracker X1 que ejecuta la demostración CW RX reproduce **O** (tres tonos largos), hace una pausa y luego reproduce **K** (largo, corto, largo). El remitente escribe texto normal. Solo el X1 receptor necesita el firmware personalizado.

1. **Enviar texto.** La aplicación Meshtastic transmite el mensaje al dispositivo emisor por Bluetooth. El nodo lo envía como un paquete Meshtastic a través de LoRa.
2. **Leer el mensaje.** El X1 receptor comprueba el destino, los ajustes de silencio y las preferencias de notificación. Si el paquete de texto cumple los requisitos, lee solo el cuerpo del mensaje. No añade el nombre del remitente.
3. **Reproducir código Morse.** El nRF52840 programa tonos de 1100 Hz en el zumbador integrado. El firmware gestiona cada tono y pausa por turnos para poder seguir procesando el tráfico de la malla durante la reproducción.

Aquí, CW se refiere al sonido generado en X1. La radio transporta paquetes digitales. Un receptor convencional de onda continua no puede escuchar las letras directamente por radio.

## Cuándo usarlo

| Situación | Cómo usar la demostración |
| --- | --- |
| Avisos durante una ruta | Acuerda mensajes cortos como `OK` y `WAIT`. Aprende sus ritmos antes de guardar el teléfono. |
| Práctica de escucha de Morse | Pide a otra persona que alterne entre `E`, `T`, `S` y `EEE`. Escucha la diferencia entre una pausa corta dentro de una letra y la pausa más larga entre letras. |
| Una demostración con dos nodos | Muestra el texto en el teléfono emisor mientras el público lo escucha en X1. Desconecta el teléfono del receptor y repite la prueba para demostrar la reproducción local. |

Usa la aplicación para instrucciones largas, coordenadas e información privada. Las personas cercanas pueden oír el zumbador. Los mensajes largos o recibidos cuando el dispositivo está ocupado pueden omitirse de la reproducción de audio, así que no dependas de esta demostración para alertas de emergencia.

## Qué necesitas

| Elemento | Función |
| --- | --- |
| **Nodo A** · [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/es/meshtracker_x1_intro/) | Receptor con zumbador integrado y un gestor de arranque UF2 nRF52840 S140 v7 compatible |
| **Nodo B** · otro nodo Meshtastic | Emisor que ejecuta el firmware estándar de Meshtastic |
| Ordenador y cable de datos USB-C | Instalar la demostración en A |
| [Aplicación Meshtastic](https://meshtastic.org/docs/software/) | Configurar ambos nodos y enviar mensajes de prueba. Dos teléfonos facilitan la visualización de ambos extremos. |

Ambos nodos deben ejecutar Meshtastic. Un nodo MeshCore o TapTap no puede enviar mensajes directamente a esta demostración.

## 1. Flashear el receptor por USB

Esta demostración de la comunidad se basa en [Meshtastic 2.8.4, commit 4a85983](https://github.com/meshtastic/firmware/tree/4a8598314d4abc541f21f5481d331ce0dbeedd4f). El proceso de recepción y reproducción se ha probado en X1. Esta compilación es **solo para MeshTracker X1**. No la flashees en un T1000-E ni en otra placa.

:::caution
Haz una copia de seguridad de la identidad del nodo, las claves de canal y los ajustes antes de borrar. El borrado elimina la configuración almacenada. Conserva una copia de recuperación del firmware estándar de X1. Sigue la [guía de inicio de X1](https://wiki.seeedstudio.com/es/x1_get_started_for_meshtastic/) y usa DFU por USB. Seeed desaconseja las actualizaciones OTA en X1.
:::

### Entrar en modo DFU

Mantén pulsado el botón del dispositivo y, a continuación, conecta **rápidamente** X1 al ordenador con un cable USB. Sigue pulsando el botón hasta que se encienda el LED blanco.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

En modo DFU, el LED blanco permanece encendido y aparece una unidad llamada `X1` en el ordenador.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

Si la unidad no aparece, prueba con un cable de datos y repite la secuencia. También puedes usar **Enter DFU Mode** en [Meshtastic Web Flasher](https://flasher.meshtastic.org/) con X1 seleccionado.

### Instalar la demostración CW

1. Descarga [X1-Meshtastic-CW-RX-v1.uf2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-Meshtastic-CW-RX-v1.uf2)
2. Copia ese archivo en la unidad **X1**.
3. Espera a que termine la transferencia y se reinicie X1. La unidad debería desaparecer. Vuelve a conectarte con la aplicación Meshtastic. Si falla un emparejamiento Bluetooth anterior, elimínalo y vuelve a emparejar.

## 2. Configurar Meshtastic

### Hacer coincidir los ajustes de radio y canal

Enciende ambos nodos. En la aplicación Meshtastic, selecciona la región permitida en tu ubicación. Haz coincidir la configuración predefinida del módem, la ranura de frecuencia, el nombre del canal y la clave del canal. Guarda los ajustes y vuelve a conectarte después de cada reinicio. Usa un canal de prueba privado siempre que sea posible.

### Activar las notificaciones sonoras de mensajes en A

Abre **Settings → Module configuration → External Notification** y activa la notificación externa y el zumbador. Las capturas de pantalla siguientes muestran la interfaz de Android. Las etiquetas pueden variar según la versión de la aplicación.

![Ajustes y configuración de módulos de Android con la notificación externa resaltada](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/settings.png)

## 3. Enviar un mensaje y escuchar

Abre el mismo canal en ambos teléfonos. Desde **B**, envía cada cadena de prueba como un mensaje independiente. Confirma que el texto llega a **A** y escucha el zumbador. Espera a que termine cada secuencia antes de enviar el siguiente mensaje.

| Enviar desde B | Código Morse | Qué se escucha en A |
| --- | --- | --- |
| `E` | `.` | Un tono corto |
| `T` | `-` | Un tono largo |
| `S` | `...` | Tres tonos cortos muy próximos |
| `EEE` | `. . .` | Tres tonos cortos con pausas más largas |
| `OK` | `--- -.-` | Tres tonos largos y luego largo, corto, largo |
| `X1` | `-..- .----` | Una letra seguida de un dígito |

Escucha la referencia sintetizada para E, T, S, EEE y OK
<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/reference.wav"></audio>

## Personalizar el firmware

Para añadir la reproducción de Morse a Meshtastic, empieza por el **gestor de notificaciones del receptor**. Meshtastic ya entrega el texto decodificado a este gestor. Puedes convertir el texto en sonido sin cambiar el emisor, el formato del paquete ni el controlador LoRa.

El [código fuente de la demostración de X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-CW-Demo.zip) incluye `demo/X1-CW.patch`, que muestra los cambios en los cuatro archivos siguientes. Las rutas son relativas a `demo/mesh/`. La demostración usa directivas condicionales `MESH_TRACKER_X1` para limitar los cambios a X1.

### 1. Decidir qué mensajes deben reproducirse

En `src/modules/ExternalNotificationModule.cpp`, busca `ExternalNotificationModule::handleReceived()`. Añade una rama donde Meshtastic normalmente decide si debe reproducir el tono de notificación del mensaje.

- Conserva las comprobaciones existentes para mensajes enviados localmente, notificaciones silenciadas, remitentes o canales silenciados y los ajustes del zumbador del usuario.
- Para los paquetes `TEXT_MESSAGE_APP` normales, acepta los mensajes directos dirigidos a este nodo y las difusiones de canal permitidas por el modo actual del zumbador. Deja los mensajes que contienen el carácter de campana en el flujo de alerta estándar.
- Para el texto que cumpla los requisitos, pasa la carga útil y su número de bytes al codificador Morse. Omite el tono de notificación normal de ese mensaje para que ambos sonidos no compitan por el zumbador.

```cpp
cwPlayer.start(p.payload.bytes, p.payload.size, isDmToUs, millis());
```

Al pasar solo el cuerpo, se excluye el nombre del remitente del audio. El codificador lee los bytes inmediatamente y almacena la secuencia resultante, por lo que la reproducción puede continuar después de que finalice el gestor de paquetes.

### 2. Codificar tanto los tonos como los silencios

Añade `src/modules/X1Morse.h`. Asigna dos responsabilidades al codificador. En `lookup()`, normaliza las letras minúsculas y asigna a cada carácter compatible sus puntos y rayas. En `start()`, inserta las pausas que indican al oyente dónde termina una letra o palabra.

La demostración almacena los puntos y las rayas como `.` y `-`. Los dígitos `1`, `3` y `7` de la **secuencia interna** representan silencios medidos en unidades de tiempo. Nunca se transmiten.

| Texto entrante | Secuencia interna | Qué escucha el oyente |
| --- | --- | --- |
| `S` | `.1.1.` | Tres puntos con pausas de una unidad |
| `EEE` | `.3.3.` | Tres letras separadas por pausas de tres unidades |
| `E T` | `.7-` | Un punto y una raya separados por una pausa entre palabras |

Usa una sola pausa en cada separación. Por ejemplo, la pausa de siete unidades entre palabras sustituye a la pausa de tres unidades entre letras. Añadir ambas haría que la pausa fuera demasiado larga.

### 3. Reproducir un evento a la vez

En `src/modules/TextMessageModule.cpp`, define un `X1Morse cwPlayer` compartido e implementa `x1MorseTick()`. El reproductor lleva el control del siguiente evento y su hora de inicio. Cuando llega ese momento, lee un evento, calcula su duración e inicia un tono temporizado o espera en silencio.

```cpp
// e is the next event. left is the duration in milliseconds.
bool sound = e == '.' || e == '-';
left = cw.unit * (sound ? (e == '.' ? 1 : 3) : e - '0');
if (sound) tone(PIN_BUZZER, 1100, left);
cw.due = now + left;
```

En `src/main.cpp`, llama al reproductor desde `loop()` inmediatamente después de que el planificador calcule cuánto tiempo puede permanecer inactivo:

```cpp
long delayMsec = mainController.runOrDelay();
#ifdef MESH_TRACKER_X1
    extern long x1MorseTick(long);
    delayMsec = x1MorseTick(delayMsec);
#endif
```

El reproductor devuelve el menor valor entre la espera del planificador y el tiempo hasta el siguiente evento Morse. Esto permite que la radio y otras tareas se ejecuten entre tonos. Un bucle que llamara a `delay()` para cada punto y raya bloquearía esas tareas durante todo el mensaje.

<details>
<summary>Ajustar la velocidad, la frecuencia o el conjunto de caracteres</summary>

- **Velocidad:** Establece `unit` en `X1Morse.h` en `1200 / WPM` milisegundos. A 10 WPM, un punto dura 120 ms y una raya dura 360 ms. Para 20 WPM, establece `unit` en 60.
- **Frecuencia:** Cambia el segundo argumento de `tone()` en `x1MorseTick()` de `1100` a `800` para obtener un tono de 800 Hz. Deja sin cambios la duración y el pin del zumbador de X1.
- **Caracteres:** Para admitir un signo de interrogación, añade `if (c == '?') return "..--..";` al principio de `lookup()`. El codificador inserta las pausas automáticamente. Sin esta asignación, la demostración trata el signo de interrogación como una separación entre palabras.

</details>

## Referencia y solución de problemas

<details>
<summary>Referencia rápida del código Morse internacional</summary>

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

</details>
