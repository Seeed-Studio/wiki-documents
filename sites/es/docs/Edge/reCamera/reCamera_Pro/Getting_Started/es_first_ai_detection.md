---
description: "Enciende reCamera Pro, inicia sesión en la interfaz web, inicia la vista previa en directo y confirma tu primer resultado de detección con IA: la forma más rápida de pasar del desembalaje a una cámara con IA en funcionamiento."
title: 'Inicio rápido: observa tu primera detección con IA'
keywords:
  - reCamera
  - reCamera Pro
  - IA en el borde
  - inicio rápido
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_getting_started
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/es/recamera_pro_getting_started/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Inicio rápido: observa tu primera detección con IA

Esta guía te lleva desde el desembalaje de reCamera Pro hasta una vista previa de vídeo en directo con resultados de detección con IA, en unos 10 minutos:

1. [Conecta el hardware](#1-conecta-el-hardware)
2. [Inicia sesión en la interfaz web](#2-inicia-sesión-en-la-interfaz-web)
3. [Inicia la vista previa en directo](#3-inicia-la-vista-previa-en-directo)
4. [Confirma que la detección con IA funciona](#4-confirma-que-la-detección-con-IA-funciona)

{/* TODO(verify): add a "detection success" screenshot showing the live preview with a bounding box overlaid on a person, and confirm which model ships preloaded on current firmware and which firmware versions this first-login flow applies to. */}

## Vídeo de la guía

Antes de comenzar, mira este vídeo de inicio rápido para obtener una visión general de todo el proceso de configuración:

<iframe width="800" height="450" src="https://www.youtube.com/embed/cQpdKcCFZys" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 1. Conecta el hardware

Antes de comenzar, asegúrate de tener:

- **Fuente de alimentación**: el cable de alimentación de CC (especificación: **12 V, 1 A** como mínimo; la fuente de alimentación de fábrica es de 12 V, 3 A).
- **Cable de datos**: un cable USB tipo C compatible con la **transferencia de datos** (no un cable solo de carga), para la conexión directa inicial a tu ordenador.

Pasos de conexión:

1. Conecta el cable de alimentación de 12 V CC a la interfaz de alimentación del dispositivo. Conecta un extremo del cable USB tipo C a reCamera Pro y el otro extremo a tu ordenador (a continuación se muestra un ordenador con Windows).
2. Observa el indicador de estado: cuando el **LED verde permanezca encendido**, el dispositivo habrá terminado de arrancar.

![Diagrama del indicador de estado del sistema y la conexión de cables](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_hardware_line.png)

### Referencia del indicador de estado

El LED verde muestra el estado del sistema; el LED rojo es el indicador de alimentación.

| Estado del LED verde | Significado |
| --- | --- |
| Pulsación gradual | El dispositivo se está encendiendo |
| Encendido fijo | El dispositivo funciona con normalidad |
| Apagado | Estado anómalo: el proceso principal no se está ejecutando |
| Parpadeo de 100 ms | Actualización OTA en curso |
| Parpadeo breve | Se ha detectado una tarjeta SD con un sistema de archivos marcado como sucio |

## 2. Inicia sesión en la interfaz web

reCamera Pro tiene una interfaz web integrada, por lo que no es necesario instalar software cliente. Con el cable USB conectado, tu ordenador accede directamente al dispositivo mediante su dirección predeterminada.

:::note
Asegúrate de que el cable USB tipo C esté correctamente conectado y de que el LED verde permanezca encendido antes de iniciar sesión.
:::

1. Abre un navegador en tu ordenador (se recomienda Chrome o Edge).
2. Accede a la dirección IP predeterminada: `http://192.168.42.1`.
3. **Primer inicio de sesión**: la contraseña inicial es `recamera`. Se te pedirá que establezcas una nueva contraseña; introdúcela y, a continuación, inicia sesión con el nombre de usuario `admin` y tu nueva contraseña.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/img_v3_0213c_17e852c5-c73f-4a05-8ede-e02e2c7be6dg.png" />

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_a6gnjmMqnt.png" />

4. Después de iniciar sesión, accederás a la interfaz principal (la página **Real-time Preview** de forma predeterminada).

![Diagrama del inicio de sesión web y la interfaz principal](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/web_login.png)

:::tip ¿No puedes acceder a 192.168.42.1 en Windows?
Si la página no se carga, normalmente se debe a que el adaptador de red virtual de Windows no obtuvo una dirección IP automáticamente. Consulta [Solución de problemas por síntoma](/es/recamera_pro_qa/#solución-de-problemas-por-síntoma) para corregir el adaptador paso a paso.
:::

:::info ¿Quieres usar una conexión inalámbrica?
La conexión USB solo es necesaria para la configuración inicial. Para administrar el dispositivo a través de tu red local, sigue las instrucciones de [Accede al dispositivo mediante Wi-Fi](/es/recamera_pro_wifi_access/).
:::

## 3. Inicia la vista previa en directo

En la página **Real-time Preview**, haz clic en **Start** para iniciar la reproducción. Deberías ver la señal de vídeo en directo de la cámara en tu navegador; úsala para orientar la cámara, ajustar el objetivo y comprobar la calidad de imagen.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/2026-07-08 181849.png" />

La página de vista previa también permite tomar fotos, grabar manualmente y alternar entre el flujo principal y el secundario. Más detalles: [Vista previa, captura y grabación manual](/es/recamera_pro_live_preview/).

## 4. Confirma que la detección con IA funciona

La vista previa en directo solo demuestra que la transmisión de vídeo funciona. Para confirmar que la **detección con IA** funciona, ejecuta la tarea de inferencia y observa sus resultados:

1. Abre **AI Inference** en la barra de navegación izquierda.
2. En **Inference Configuration**, asegúrate de que **Inference Enable** esté activado, selecciona el modelo que se ejecutará (el dispositivo incluye un modelo de detección precargado) y haz clic en **Save Configuration**.
3. Comprueba que **Inference Status** muestre **Running** y que los FPS en tiempo real sean distintos de cero.
4. Observa el área **Real-time Inference Monitoring**: cuando aparece un objetivo en el campo de visión, los resultados de detección llegan como registros con los campos `class_name`, `score`, `bbox` y `detection_count`.

**Cómo verificarlo**: ponte delante de la cámara (o muestra un teléfono o una imagen de una persona). En uno o dos segundos deberías ver entradas como `class_name: person` con una puntuación de confianza `score`, así como un cuadro delimitador dibujado en la vista previa. Si aparecen resultados, tu primera detección con IA está confirmada.

La referencia completa de configuración de inferencia (selección de modelos, categorías de detección, umbrales de confianza/IOU, frecuencia de inferencia y controles de supervisión) se encuentra en la [página de configuración de inferencia con IA](/es/recamera_pro_ai_inference/).

{/* TODO(verify): confirm the exact preloaded model name shown in Running Model on current shipping firmware, and capture a screenshot of Real-time Inference Monitoring with a person detection. */}

## Próximos pasos

- [Primera tarea: detectar y grabar](/es/recamera_pro_first_recording/): convierte una detección en una grabación de evento y reprodúcela.
- [Accede al dispositivo mediante Wi-Fi](/es/recamera_pro_wifi_access/): desconecta el cable USB y administra el dispositivo de forma inalámbrica.
- [Lista de comprobación previa a la implementación](/es/recamera_pro_deploy_checklist/): consúltala antes de instalar el dispositivo en su ubicación definitiva.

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
