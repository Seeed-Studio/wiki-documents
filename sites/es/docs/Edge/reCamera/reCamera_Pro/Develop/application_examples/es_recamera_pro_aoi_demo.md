---
description: "Construye una estación AOI (inspección óptica automatizada) de escritorio con reCamera Pro y XIAO ESP32-C5: detección de componentes de PCB de 34 clases en el dispositivo, plataforma giratoria de 4 estaciones accionada por servo y anillo LED WS2812B de APROBADO/RECHAZADO."
title: Demostración AOI - Inspección de componentes de PCB en 4 estaciones
keywords:
  - reCamera
  - reCamera Pro
  - AOI
  - Inspección óptica automatizada
  - Inspección de PCB
  - XIAO ESP32-C5
  - RKNN
  - IA en el borde
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_aoi_demo
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/es/recamera_pro_aoi_demo/
createdAt: '2026-11-13'
updatedAt: '2026-12-03'
---

# Demostración AOI: inspección de componentes de PCB en 4 estaciones

:::warning Alcance de la demostración: lee esto primero
**reCamera Pro es plenamente capaz de realizar inspecciones AOI reales.** Para obtener buenos resultados, debes ajustar el detector con imágenes de tus propias PCB —o entrenar un modelo específico para PCB— y combinarlo con iluminación y dispositivos de sujeción controlados. Esta demostración incluye deliberadamente un **modelo de propósito general sin ajustar**, por lo que lo que ves aquí muestra el flujo de trabajo tal como viene, **no la precisión de inspección que el hardware puede llegar a ofrecer**.

Este proyecto es una **demostración del proceso completo**, **no un método AOI (inspección óptica automatizada) riguroso y apto para producción**. Como el detector del dispositivo es un **modelo de componentes de propósito general que no se ha ajustado** para estas PCB específicas, a veces verás:

- **Recuadros de piezas faltantes («fantasma») que no coinciden con las posiciones reales de los componentes**;
- **Detecciones falsas**: una placa intacta marcada como RECHAZADA o una pieza realmente faltante que pasa desapercibida.

La calidad de la detección también depende de la iluminación, la colocación de la placa y la plantilla de referencia. Un sistema AOI de producción requeriría un modelo entrenado o ajustado para la tarea específica, iluminación y dispositivos de sujeción controlados, y reglas de decisión validadas. Considera todo lo que se muestra aquí únicamente como una demostración de viabilidad.
:::

Este proyecto convierte una [reCamera Pro](/es/recamera_pro) (RV1126B) en una estación de escritorio de **inspección óptica automatizada (AOI)**: una plataforma giratoria de 4 estaciones accionada por servo presenta las PCB a la cámara, un detector de componentes de 34 clases en el dispositivo inspecciona cada placa con la NPU y un motor de reglas muestra **APROBADO (verde) / RECHAZADO (rojo)** en un anillo LED WS2812B. Además del simple recuento, la demostración localiza **qué componentes faltan** en cada placa y puede marcarlos con «recuadros fantasma» rojos discontinuos en una pantalla MIPI opcional. Todo —la aplicación de la cámara, el modelo RKNN, el firmware del MCU, los scripts de la placa, el cableado y la lista de materiales— es de código abierto en el repositorio **[xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_14.gif" alt="Desktop AOI station in action" /></div>

:::tip Código fuente
Todo lo que necesitas para reproducir este proyecto —la aplicación de la cámara y el modelo RKNN, el firmware de XIAO, los scripts de la placa (incluida la **interfaz web bilingüe en chino e inglés para calibrar el servo**), los diagramas de cableado y la lista completa de materiales— es de código abierto y está disponible en **[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**.
:::

## Introducción

Siguiendo este tutorial construirás un ciclo de inspección completamente autónomo que se ejecuta **íntegramente en el borde**: una vez implementada la demostración, no se necesita ni PC ni nube:

- **Visión**: una aplicación nativa de reCamera Pro (`aoi-pcb-detect`) ejecuta un modelo YOLOv8n RKNN (34 clases de componentes electrónicos, FP16) en la NPU RV1126B a unos 4–5 fps y publica los recuadros de detección de cada fotograma mediante un WebSocket local (`ws://127.0.0.1:8124`).
- **Movimiento y resultado**: una Seeed **XIAO ESP32-C5** (MicroPython) recibe comandos ASCII de la cámara mediante UART, acciona una plataforma giratoria con servo **DS3218** entre 4 estaciones de PCB y muestra el resultado de la inspección en un **anillo WS2812B de 16 LED**.
- **Detección de piezas faltantes**: un script «coordinador» en la cámara toma muestras de los recuadros de detección, los compara con una **plantilla de referencia** capturada una vez a partir de una PCB intacta y escribe la lista de componentes faltantes en `/userdata/aoi-missing.json`.
- **Ciclo de demostración** (por vuelta, estaciones 1→4, perfil rápido M8b): girar el servo → pausa breve de 0,5 s → tomar muestras de los recuadros de detección durante 5 s → comparar con la plantilla (filtro ROI + alineación por traslación + filtrado de modo común) → escribir la lista de piezas faltantes → resultado LED (APROBADO en verde fijo / RECHAZADO con 3 parpadeos rojos / sin datos en ámbar) → esperar 3,5 s → siguiente estación. **~10 s por estación, ~44 s por vuelta completa**; consulta [Coordinador y tiempos](#coordinador-y-tiempos-m8b).

```
┌──────────────────────────────────────────────────────────────────┐
│                        reCamera Pro (RV1126B)                    │
│  aoi-pcb-detect app ── RKNN NPU inference ──► det boxes WS :8124   │
│                              ▲                                   │
│  aoi_conductor.py ── samples WS boxes, golden-template matching  │
│        │ SERVO <angle>                     LED ALL 0 200 0 / red │
│        ▼ UART4 (/dev/ttyS4, 115200 8N1)                          │
│  aoi_cal_server.py ── web UI :8899 for servo calibration         │
└────────┼─────────────────────────────────────────────────────────┘
         ▼ 3 wires (TX/RX/GND) via base board J7
┌─────────────────────────────┐
│  XIAO ESP32-C5 (main.py)    │──PWM──► DS3218 servo ──► 4-slot turntable
│  fw v0.3-c5, MicroPython    │──DIN──► WS2812B 16-LED ring (verdict)
└─────────────────────────────┘
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_10.jpg" alt="System architecture diagram of the AOI station" /></div>

El montaje completo lleva aproximadamente una tarde: no requiere soldadura, solo cableado Dupont, y en la cámara basta con ejecutar un script de instalación con un solo clic.

## Preparación del hardware

El núcleo de este proyecto es una **reCamera Pro** (RV1126B) con su placa base, además de una **XIAO ESP32-C5** como controladora de la plataforma giratoria:

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
  <th>Seeed Studio XIAO ESP32-C5</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Comprar ahora 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-Pre-Soldered-p-6610.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Comprar ahora 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>

Una vez ensambladas las piezas de la lista de materiales siguiente, la estación terminada tiene este aspecto: la reCamera Pro está montada en una estructura de perfiles de aluminio 2020 y apunta directamente hacia abajo, a la plataforma giratoria de 4 ranuras accionada por servo, mientras que la XIAO ESP32-C5 y el anillo WS2812B que indica el resultado se encuentran en la base.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="Completed desktop AOI station: reCamera Pro over the 4-slot servo turntable, XIAO ESP32-C5 and WS2812B LED ring" /></div>

### Lista de materiales (BOM)

> 📷 **Marcador de posición de [Imagen 3]**: fotografía cenital de todos los elementos de la lista de materiales sobre una mesa: reCamera Pro y placa base, XIAO ESP32-C5, servo DS3218, anillo WS2812B de 16 LED, fuente de alimentación de CC de 5 V/4 A y conector de CC, perfiles de aluminio 2020 (2×15 cm + 1×30 cm) y asa de 9 cm, adaptador de 1/4" a M5, cable MX1.25, cables Dupont, disco de 4 ranuras impreso en 3D y 4 muestras de PCB. Cada elemento está etiquetado con un número que coincide con la tabla.

| # | Elemento | Especificación | Cant. | Notas |
|---|------|------|-----|-------|
| 1 | reCamera Pro | RV1126B, reCamera OS | 1 | visión y ejecución de la aplicación |
| 2 | Placa base de reCamera Pro | con conector J7 MX1.25 de 10 pines | 1 | proporciona UART4 y alimentación |
| 3 | Seeed XIAO ESP32-C5 | placa de desarrollo compatible con MicroPython | 1 | controladora de la plataforma giratoria |
| 4 | Servo digital DS3218 | 20 kg·cm, **versión de 270°**, PWM de 50 Hz | 1 | gira el disco de la plataforma |
| 5 | Anillo LED WS2812B | 16 píxeles, 5 V | 1 | indicador de resultado APROBADO/RECHAZADO |
| 6 | Fuente de alimentación | adaptador de CC de 5 V / 4 A | 1 | servo y anillo LED (¡no USB!) |
| 7 | Cable MX1.25 | de 10 pines o cables individuales | 1 | conexión a los pines de J7 |
| 8 | Cables Dupont | hembra/macho según sea necesario | ~6 | XIAO ↔ J7 / servo / LED |
| 9 | Disco de plataforma giratoria para servo (impreso en 3D) | Ø160 × 5 mm, PETG (PLA aceptable) | 1 | STL en el repositorio: [`hardware/servo_disc_160mm_DS3218_v4.stl`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/hardware/servo_disc_160mm_DS3218_v4.stl): capas de 0,2 mm, 3 paredes, **100% de relleno**, sin soportes; se monta en el brazo de 25 dientes del DS3218 con 4 tornillos **M3×5** |
| 10 | Muestras de PCB para pruebas | placas con cantidades conocidas de componentes | 4 | 1 intacta + 3 con piezas retiradas |
| 11 | Perfil de aluminio 2020 | 15 cm | 2 | montantes de la estructura |
| 12 | Perfil de aluminio 2020 | 30 cm | 1 | travesaño de la base de la estructura |
| 13 | Asa para perfil 2020 | 9 cm | 1 | asa de transporte |
| 14 | Conector de alimentación de CC | montaje en panel, compatible con el enchufe de la fuente | 1 | conector de entrada de 5 V |
| 15 | Adaptador de tornillo de 1/4"-20 a M5 | adaptador de rosca para cámara | 1 | montaje de la cámara |

Las versiones del software están fijadas en el repositorio: MicroPython **v1.29.0** para XIAO ESP32-C5 (binario incluido) y el modelo `components34.rknn` (incluido en el archivo comprimido de la aplicación de la cámara). Las sumas de verificación de la versión se publican en el [README del repositorio](https://github.com/xr686/recamera-pro-aoi-demo#release-checksums); verifícalas después de clonar si quieres asegurarte de que el paquete está intacto.

## Cómo funciona

El sistema tiene tres capas, cada una reemplazable de forma independiente:

1. **Capa de detección (aplicación de la cámara)**. La aplicación `aoi-pcb-detect` captura fotogramas, ejecuta el modelo RKNN en la NPU y transmite las detecciones de cada fotograma como mensajes JSON en `ws://127.0.0.1:8124`. Cada mensaje tiene el formato `{"type":"results","frame":{"width":1280,"height":720},"results":[{"cls_name":"ic","box":[x1,y1,x2,y2]}, ...]}` con coordenadas en píxeles. La aplicación también escribe los recuentos de cada fotograma en su registro (`/userdata/local/apps/aoi-pcb-detect/logs/app.log`), que el coordinador conserva como alternativa basada únicamente en recuentos.
2. **Capa de evaluación (coordinador)**. `aoi_conductor.py` en la placa controla todo el ciclo: envía comandos `SERVO <angle>` mediante UART4 para posicionar cada estación, toma muestras del WebSocket durante un intervalo fijo, normaliza los recuadros a coordenadas de 0–1, filtra los recuadros fuera de la ROI, demasiado grandes o que tocan los bordes, alinea las detecciones actuales con la plantilla de referencia mediante un desplazamiento de traslación mediano (limitado a 0,15), comprueba si cada recuadro de la plantilla tiene una detección actual correspondiente, descarta los recuadros «faltantes» de modo común (componentes poco visibles que el detector no puede ver ni siquiera en la placa de referencia intacta) y escribe el resultado de forma atómica en `/userdata/aoi-missing.json`.
3. **Capa de movimiento e indicación (firmware de XIAO)**. El firmware MicroPython (`main.py`, firmware v0.3-c5) escucha en UART (y en el puerto serie USB) un protocolo ASCII basado en líneas (`SERVO`, `GOTO`, `LED`, `STATUS`, …), genera PWM de 50 Hz para el servo DS3218 y controla el anillo WS2812B. No mantiene estado de la inspección: toda la evaluación se realiza en la cámara.

Una **cuarta capa opcional** es la interfaz de la pantalla MIPI del dispositivo (`aoi_display`), que consulta periódicamente `aoi-missing.json` y dibuja recuadros fantasma rojos discontinuos en las posiciones donde faltan componentes. Es una personalización de la placa y **no forma parte del paquete de código abierto**; consulta [Opcional: pantalla MIPI](#opcional-pantalla-MIPI-interfaz-de-la-placa).

### Requisitos previos

- Una **reCamera Pro** con la placa base, que ejecute reCamera OS y sea accesible por SSH desde tu PC (consulta [Terminal, SSH y UART de depuración](/es/recamera_pro_terminal/)). Necesitas la dirección IP de la placa y su contraseña de root.
- Un PC (Linux/macOS/Windows) con **Python 3.8+**, `pip` y clientes SSH/SCP. `install.py` también necesita `paramiko`; los scripts de flasheo de XIAO necesitan `esptool` y `mpremote` (instalados por `prep.sh`).
- Los componentes indicados en la [lista de materiales](#preparación-del-hardware) anterior, incluida una **fuente de alimentación de 5 V / 4 A** para el servo y el anillo LED.
- 4 PCB de prueba: una **placa de referencia intacta** (estación 1) y tres placas con algunos componentes retirados (estaciones 2–4). Las placas con diseños idénticos funcionan mejor: todas las estaciones comparten la misma plantilla de referencia.
- Un disco giratorio impreso en 3D que se monte en el brazo del servo DS3218 y mantenga cada PCB plana bajo la lente; el STL final (v4, Ø160 × 5 mm) está en el repositorio, en [`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware) (preferiblemente PETG, con relleno al 100 %; fíjalo con tornillos **M3×5**, ya que los M3×8 chocarían con la carcasa del servo).
## Cableado

Solo hay **tres cables de señal** entre la reCamera Pro y el XIAO (TX, RX, GND). El servo y el anillo LED se alimentan desde la fuente externa de 5 V, nunca desde el XIAO ni desde la cámara.

### J7 de la placa base de reCamera Pro (10 pines, MX1.25)

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_9.jpg" alt="reCamera Pro base board J7 10-pin MX1.25 header close-up" /></div>

| Pin | Función | Nota |
|-----|----------|------|
| 1–4 | CAN0_RXD / CAN0_TXD / CAN1_RXD / CAN1_TXD (M0) | no se utiliza en esta demostración |
| 5 | UART4_TX (GPIO5_A2) | placa → XIAO (lado RX) |
| 6 | UART4_RX (GPIO5_A3) | placa ← XIAO (lado TX) |
| 7–8 | alimentación de 12–24 V (12to24V_IO1 / IO2) | ⚠️ **ALTA TENSIÓN: NUNCA los conectes al XIAO** |
| 9 | GND | tierra común |
| 10 | DC_IN (línea de entrada de CC de la placa, protegida por fusible de 1,5 A) | ⚠️ línea de alimentación: **no la conectes al XIAO** |

:::danger
Los pines **7 y 8 de J7 llevan 12–24 V**, y el pin **10 es la línea de entrada de CC de la placa** (protegida por un fusible de 1,5 A). Comprueba dos veces la distribución de pines antes de conectar nada: conectar cualquiera de ellos al XIAO lo destruirá. El conector J7 **no proporciona ningún pin de alimentación de 3,3 V/5 V**, por lo que el XIAO debe alimentarse por separado a través de su puerto USB-C.
:::

En la placa, UART4 aparece como `/dev/ttyS4` (115200 8N1, sin procesar).

### Lado del XIAO ESP32-C5

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_4.jpg" alt="XIAO ESP32-C5 pin wiring close-up" /></div>

| Pin del XIAO | GPIO | Función | Conectar a |
|----------|------|----------|-----------|
| D7 | GPIO12 | RX de UART | pin 5 de J7 (UART4_TX) |
| D6 | GPIO11 | TX de UART | pin 6 de J7 (UART4_RX) |
| D0 | GPIO1 | PWM del servo (50 Hz) | señal del DS3218 (naranja) |
| D1 | GPIO0 | entrada de datos WS2812 | DIN del anillo LED |
| 5V | — | alimentación del servo y los LED | fuente externa de 5 V 4 A (+) |
| GND | — | tierra común | fuente externa (−) **y** pin 9 de J7 |

:::caution
El ESP32-C5 **no tiene UART2** (a diferencia del ESP32 clásico). El firmware utiliza UART0/UART1 reasignados a **GPIO11 (TX) / GPIO12 (RX)**. Alimenta el servo y el anillo LED desde la fuente externa de 5 V 4 A, no desde la línea USB/3V3 del XIAO: la corriente de bloqueo del servo provocará una caída de tensión en el MCU.
:::

### Resumen de conexiones

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_5.jpg" alt="DC 5V power input wiring close-up" /></div>

```
reCamera Pro J7 pin5 (UART4_TX) ──► XIAO D7 (GPIO12 RX)
reCamera Pro J7 pin6 (UART4_RX) ◄── XIAO D6 (GPIO11 TX)
reCamera Pro J7 pin9 (GND)      ─── XIAO GND ─── PSU GND   (three-way common ground)
XIAO 5V                         ─── PSU 5V (+)
DS3218: orange=D0(GPIO1), red=PSU 5V, brown=PSU GND
WS2812B ring: DIN=D1(GPIO0), VCC=PSU 5V, GND=PSU GND
```

La velocidad es **115200, 8N1**, sin control de flujo, con un protocolo ASCII basado en líneas. Las fotos de referencia del cableado están en [`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md).

:::tip Comprueba antes de encender
1. Los pines 7/8 de J7 (12–24 V) **no** están conectados a nada en el lado del XIAO.
2. El negativo de la fuente, GND del XIAO y el pin 9 de J7 están conectados entre sí: la ausencia de una tierra común es la causa principal de las sacudidas del servo (consulta Solución de problemas).
3. El XIAO tiene su propia fuente de alimentación USB-C; el servo y el anillo LED reciben 5 V de la fuente, no del XIAO.
:::
## Flashear el firmware del XIAO ESP32-C5

:::danger ADVERTENCIA DE BLOQUEO
El desplazamiento del gestor de arranque del ESP32-C5 es **`0x2000`**. Flashear el archivo binario de MicroPython en `0x0` o `0x1000` (el desplazamiento del ESP32 clásico) sobrescribe el área de arranque y particiones y hace que la placa parezca incapaz de arrancar. El `flash.sh` proporcionado ya utiliza el desplazamiento correcto; si flasheas manualmente con esptool, compruébalo dos veces.
:::

Desde un PC, con el XIAO conectado por USB-C:

```bash
git clone https://github.com/xr686/recamera-pro-aoi-demo.git
cd recamera-pro-aoi-demo/xiao-firmware
./prep.sh                       # once per host PC: installs esptool/mpremote/pyserial
PORT=/dev/ttyACM0 ./flash.sh    # Linux; macOS: /dev/cu.usbmodem*, Windows: COMx
python3 verify.py               # optional: full USB-serial command self-test
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_11.jpg" alt="Terminal output of a successful XIAO flash.sh run" /></div>

`flash.sh` realiza cuatro acciones en orden:

1. **Borra la memoria flash** (`esptool --chip esp32c5 erase_flash`).
2. **Escribe MicroPython v1.29.0** desde el archivo incluido `SEEED_XIAO_ESP32C5-v1.29.0.bin` en el desplazamiento **`0x2000`** con `--flash_mode dio --flash_freq 80m --flash_size 8MB`.
3. **Carga el firmware** `main.py` (firmware v0.3-c5) en el sistema de archivos de MicroPython mediante `mpremote`.
4. **Reinicia la placa** para que `main.py` se ejecute inmediatamente.

Si no se encuentra el puerto serie o no se puede escribir en él: en Linux, añade tu usuario al grupo `dialout` (`sudo usermod -aG dialout $USER` y, después, vuelve a iniciar sesión). Si la placa no se detecta en absoluto, entra en modo de descarga: mantén pulsado **BOOT**, pulsa **RESET**, suelta BOOT y vuelve a ejecutar `flash.sh`.

**Autocomprobación al encender**: en cada arranque, el firmware mueve el servo a 90°, ejecuta una pasada de arcoíris en el anillo LED, apaga los LED y después imprime `AOI-TEST-FW v0.3 XIAO-ESP32C5 READY (type HELP)`. Ver el arcoíris al encender significa que el servo, los LED y el firmware funcionan correctamente.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_6.jpg" alt="WS2812B LED ring rainbow self-test at XIAO power-on" /></div>

:::note Flasheo manual (avanzado)
Si prefieres usar comandos directos de esptool, la invocación exacta que utiliza `flash.sh` es:

```bash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 erase_flash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 \
  --before default_reset --after hard_reset \
  write_flash -z --flash_mode dio --flash_freq 80m --flash_size 8MB \
  0x2000 SEEED_XIAO_ESP32C5-v1.29.0.bin
mpremote connect /dev/ttyACM0 fs cp main.py :main.py
mpremote connect /dev/ttyACM0 reset
```

Mantén el chip (`esp32c5`), el desplazamiento (`0x2000`) y los parámetros de la memoria flash exactamente como se muestran: las configuraciones copiadas de tutoriales del ESP32 clásico o del ESP32-S3 son la causa habitual de que una placa parezca «muerta» después del flasheo manual.
:::

## Instalar la aplicación de la cámara

El modelo de detección y la aplicación se distribuyen como un **único paquete** (`camera-app/aoi-pcb-detect.tar.gz`, 5,4 MB): código de la aplicación, manifiesto, archivos de bloqueo de integridad **y** el modelo RKNN (`components34.rknn`, YOLOv8n, 34 clases, FP16, destino `rv1126b`). No es necesario descargar ni convertir el modelo por separado.

### Instalación con un clic (recomendada)

Desde un PC que pueda acceder a la placa por SSH:

```bash
cd recamera-pro-aoi-demo/camera-app
pip install paramiko
export BOARD_PASS='<your board root secret>'
python3 install.py --host <BOARD_IP>
```

`install.py` lo hace todo en una sola ejecución:

1. **Omisión de la verificación de firmas (solo para desarrollo)**: guarda `APPMGR_REQUIRE_SIGNATURE=0` de forma persistente en `/etc/profile.d/RkEnv.sh` y reinicia `appmgr` con esa variable de entorno (primero se crea una copia de seguridad del archivo original). Omite este paso con `--no-fix-sig` si tu placa ya acepta paquetes sin firmar.
2. Carga el paquete mediante SFTP en `/userdata/appstage/`.
3. Llama a la API local de appMgr: `upload` → `install` → `switch` (activar).
4. Verifica durante un máximo de 150 s que la aplicación figure en `running_apps` **y** genere líneas de inferencia `frame#` en `/userdata/local/apps/aoi-pcb-detect/logs/app.log`.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_12.jpg" alt="Terminal output of a successful install.py one-click installation" /></div>

Cuando termine, deberías ver la transmisión de detección en directo en la interfaz web de la placa (App Center → **AOI PCB Detect**), con una inferencia de aproximadamente 4–5 fps para 34 clases de componentes.

> 📷 **Marcador de posición de [Imagen 10]**: captura de pantalla de App Center en la interfaz web de reCamera Pro con la aplicación AOI PCB Detect en ejecución: vídeo en directo con recuadros de detección de colores sobre los componentes de la PCB y etiquetas de clase, con el indicador de fps visible.

Opciones útiles de `install.py`: `--user` (usuario SSH, por defecto `root`), `--tar` (ruta a otro paquete), `--no-fix-sig` (omitir la desactivación de la verificación de firmas), `--timeout` (tiempo de espera de conexión SSH). La contraseña se lee **solo** de la variable de entorno `BOARD_PASS`; nunca se pasa en la línea de comandos.

### Instalación manual (alternativa)

Si no puedes ejecutar `install.py` (por ejemplo, si no tienes Python en tu PC), puedes instalar el paquete mediante la interfaz web de la placa:

1. Conéctate a la placa por SSH y aplica la misma omisión de la verificación de firmas para desarrollo que utiliza el instalador: añade `export APPMGR_REQUIRE_SIGNATURE=0` a `/etc/profile.d/RkEnv.sh` (primero haz una copia de seguridad del archivo) y después reinicia `appmgr` para que recoja la variable de entorno.
2. Copia `camera-app/aoi-pcb-detect.tar.gz` a la placa (por ejemplo, mediante `scp` a `/userdata/appstage/`).
3. En la interfaz web de la placa, abre **App Center**, utiliza el proceso local de carga e instalación para instalar el paquete y después activa la aplicación.
4. Confirma que se ejecuta: `tail -f /userdata/local/apps/aoi-pcb-detect/logs/app.log` debería mostrar líneas de inferencia `frame#`.

:::caution
`APPMGR_REQUIRE_SIGNATURE=0` desactiva la verificación de firmas de los paquetes de aplicaciones para que se pueda instalar este paquete de demostración sin firmar; **úsalo solo en dispositivos de desarrollo o demostración**, nunca en un producto comercializado. Para revertirlo: elimina la línea `export APPMGR_REQUIRE_SIGNATURE=0` de `/etc/profile.d/RkEnv.sh` (el instalador crea automáticamente una copia `.bak`) y reinicia.
:::

:::tip Avanzado: usa tu propio modelo
El modelo del paquete se convirtió a partir de [lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 con rknn-toolkit2 2.3.2 (`target_platform="rv1126b"`, FP16, sin cuantización, media 0 / desviación estándar 255). Para volver a entrenar o convertir tu propio detector, consulta el directorio [`model-conversion/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/model-conversion), que incluye los scripts de exportación y conversión y un informe completo de conversión. Para conocer el flujo de trabajo general de conversión, consulta [Convertir modelos con RKNN-Toolkit2](/es/recamera_pro_rknn_model_conversion/).
:::
## Desplegar los scripts de la placa

Los scripts de demostración se encuentran en [`board-scripts/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/board-scripts). Tres de ellos se ejecutan **en la reCamera Pro** (reCamera OS, entorno de usuario busybox); `calibration.html` se ejecuta **en tu PC** y no requiere instalación:

| Archivo | Instalar en | Propósito |
|------|-----------|---------|
| `calibration.html` | (ninguno: ábrelo en tu PC con Chrome/Edge) | página de calibración del servo **sin instalación**: Web Serial por USB directamente al XIAO, sin necesidad de Python |
| `aoi_cal_server.py` | `/userdata/aoi_cal_server.py` | interfaz web de calibración del servo en el puerto **8899** (alternativa mediante UART de la placa) |
| `aoi_conductor.py` | `/userdata/aoi_conductor.py` | bucle principal de demostración (M8b): girar → muestrear detecciones WS → comparar con la plantilla de referencia → listar componentes ausentes → indicar el resultado mediante LED |
| `aoi_conductor_legacy.py` | (solo como referencia) | controlador original basado en recuentos (supervisa `app.log`, reglas de recuento mediano exacto), conservado como referencia o para volver a la versión anterior |
| `S98aoi_autostart` | `/etc/init.d/S98aoi_autostart` (chmod +x) | inicio automático al encender + configuración de UART/GPIO |

Instala desde un PC con acceso SSH:

```bash
cd recamera-pro-aoi-demo/board-scripts
scp aoi_cal_server.py aoi_conductor.py root@<BOARD_IP>:/userdata/
scp S98aoi_autostart root@<BOARD_IP>:/etc/init.d/
ssh root@<BOARD_IP> 'chmod +x /etc/init.d/S98aoi_autostart && /etc/init.d/S98aoi_autostart start'
```

Estos scripts **no** inician la aplicación de detección: `boot_restore` de appmgr la inicia automáticamente en cada arranque (consulta [Inicio automático al arrancar](#inicio-automático-al-arrancar)).

## Calibración

### Paso 1 — Calibrar los ángulos de la plataforma giratoria

Hay dos formas de calibrar; elige la que te resulte más cómoda:

**Opción A — página HTML sin instalación (recomendada).** Descarga [`board-scripts/calibration.html`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/calibration.html) del repositorio de demostración y **ábrelo directamente en Chrome o Edge de escritorio**; no necesitas Python ni desplegar nada en la placa. Conecta el XIAO ESP32-C5 a tu ordenador con un cable USB, haz clic en **🔌 Connect XIAO (USB)** y selecciona su puerto serie (115200 baudios). La página utiliza la API Web Serial del navegador para enviar los mismos comandos que el firmware ya acepta en su consola USB. Desplaza cada estación bajo la lente, registra su ángulo, haz clic en **💾 Export aoi-cal.json** y copia el archivo a la placa de la cámara:

```bash
scp aoi-cal.json root@<BOARD_IP>:/userdata/aoi-cal.json
```

:::note
Web Serial requiere Chrome/Edge de escritorio (Firefox, Safari y los navegadores de teléfonos no son compatibles). Al calibrar por USB, detén primero el controlador (`touch /tmp/aoi_conductor.stop`) para que el enlace UART de la placa y tus comandos USB no compitan por el control del servo; reinícialo cuando termines.
:::

**Opción B — interfaz web en la placa (:8899).** Abre `http://<BOARD_IP>:8899/` en un navegador de la misma red; usa esta opción si prefieres calibrar mediante el enlace UART de la placa mientras el XIAO permanece conectado a la placa base. El servidor de calibración solo reenvía al XIAO los comandos autorizados (`STATUS`, `HELP`, `SERVO 0-180`, `GOTO 0-3`) a través de `/dev/ttyS4`, y los ángulos se guardan automáticamente en `/userdata/aoi-cal.json`.

Ambas páginas son **bilingües (inglés / chino)**: aparecen en inglés de forma predeterminada y un selector de idioma en el encabezado permite cambiar al chino al instante (la elección se guarda en tu navegador).

> 📷 **Marcador de posición de [Imagen 11]** — Captura de pantalla de la página de calibración (calibration.html o :8899): control deslizante de movimiento del servo con botones de ajuste de ±1°/±5°, los cuatro botones de registro de estación ("record current angle") y la indicación del ángulo actual.

1. Mueve el servo con el control deslizante hasta que **la ranura para PCB de la estación 1 quede centrada bajo la lente de la cámara**.
2. Haz clic en **record current angle** para la estación 1.
3. Repite el proceso para las estaciones 2, 3 y 4: cada PCB debe llegar bajo la lente con la **misma orientación y posición**, ya que las cuatro estaciones comparten una única plantilla de referencia.
4. Los ángulos se guardan en `/userdata/aoi-cal.json` (exportados y copiados en la opción A, guardados automáticamente en la opción B):

```json
{"slots": {"1": 45, "2": 90, "3": 135, "4": 180}}
```

:::tip
Los ángulos calibrados son grados reales (0–270); el controlador los convierte a las unidades de servo del firmware, de 0 a 180, antes de enviarlos. Si una placa queda descentrada, vuelve a registrar esa estación; no lo compenses mediante software, o la plantilla compartida quedará desalineada.
:::

### Paso 2 — Capturar la plantilla de referencia

La plantilla de referencia `/userdata/aoi-template.json` es una lista de cuadros de componentes muestreados **una sola vez** de la **PCB de referencia intacta** situada bajo la lente en la estación 1. Formato (coordenadas normalizadas de 0 a 1):

```json
{"meta": {"station": 1, "note": "intact reference PCB"},
 "single": [{"cls_name": "ic", "x1": 0.12, "y1": 0.08, "x2": 0.18, "y2": 0.14}]}
```

Para capturarla, coloca la estación 1 bajo la lente (mediante la interfaz de calibración del paso 1) y recopila las detecciones WebSocket en directo de la aplicación **en la placa**. La aplicación publica mensajes `{"type":"results","frame":{"width":W,"height":H},"results":[{"cls_name":...,"box":[x1,y1,x2,y2]},...]}` en `ws://127.0.0.1:8124`; normaliza cada cuadro según el tamaño del fotograma. Un script mínimo de captura (ejecútalo con el mismo entorno de Python que usa el controlador, que tiene `websockets` instalado):

```python
import asyncio, json, websockets

async def main():
    boxes = {}
    async with websockets.connect("ws://127.0.0.1:8124",
                                  close_timeout=0.5) as ws:
        try:
            for _ in range(60):          # ~60 frames is plenty
                j = json.loads(await asyncio.wait_for(ws.recv(), 5))
                if j.get("type") != "results":
                    continue
                fr = j.get("frame") or {}
                fw, fh = fr.get("width", 1280), fr.get("height", 720)
                for it in j.get("results") or []:
                    b = it.get("box")
                    if not b or len(b) < 4:
                        continue
                    key = (it.get("cls_name"), round(b[0]/fw, 3),
                           round(b[1]/fh, 3))
                    boxes[key] = {"cls_name": it["cls_name"],
                                  "x1": b[0]/fw, "y1": b[1]/fh,
                                  "x2": b[2]/fw, "y2": b[3]/fh}
        finally:
            ws.transport.abort()         # kit WS server ignores close handshake
    tpl = {"meta": {"station": 1}, "single": list(boxes.values())}
    with open("/userdata/aoi-template.json", "w") as f:
        json.dump(tpl, f)
    print("template boxes:", len(tpl["single"]))

asyncio.run(main())
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_3.jpg" alt="Four PCBs arranged in a cross pattern on the servo turntable" /></div>

Elimina los cuadros duplicados entre fotogramas (el fragmento usa como clave la clase y la esquina superior izquierda redondeada) y captura con la **misma iluminación** que usarás en la demostración: la sensibilidad de detección varía con la luz ambiental y los componentes poco visibles que no se detecten durante la captura aparecerán después como cuadros «ausentes» comunes.

Para mantener estable la iluminación, este montaje añade una **luz de relleno blanca** junto a la lente. Ilumina la PCB con luz uniforme y neutra para que las puntuaciones de detección se mantengan constantes entre la captura de la plantilla y la demostración en directo, independientemente de la iluminación de la sala:

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_2.jpg" alt="Close-up of the white fill light mounted next to the reCamera Pro lens" /></div>

### Paso 3 — Configurar las reglas de inspección

`/userdata/aoi-rules.json` contiene una tolerancia de recuento unilateral para cada grupo de componentes:

```json
{"single": {"ic": 26, "capacitor": 8}}
```

Un recuento en directo inferior a `want − 1` no supera la inspección; las detecciones adicionales «espurias» debidas al umbral bajo nunca hacen que una placa intacta falle. Sin un archivo de plantilla, el controlador recurre a la evaluación anterior basada únicamente en recuentos de `app.log` (reglas de coincidencia exacta por estación, como en `aoi_conductor_legacy.py`).

### Cómo funciona la comparación (por estación)

1. **Filtro de ROI** — descarta los cuadros en directo fuera de la ROI que engloba la plantilla, los cuadros demasiado grandes (área normalizada > 0.06) y los que tocan el borde del fotograma (< 0.01 o > 0.99).
2. **Alineación por traslación** — estima un desplazamiento global a partir de la mediana de los desplazamientos entre los cuadros en directo y los cuadros de plantilla más cercanos (limitado a 0.15; usa un desplazamiento cero si hay muy pocas muestras) y después desplaza la plantilla.
3. **Comprobación de presencia** — un cuadro de plantilla está *presente* si un cuadro en directo del mismo grupo de clases coincide con él (distancia entre centros ≤ 0.5 × diagonal de la plantilla, o IoU > 0.2) en suficientes fotogramas muestreados.
4. **Filtro de modo común** — los cuadros que ya están «ausentes» en la placa de referencia intacta (guardados desde la estación 1 en `/userdata/aoi-missing-st1.json`) se restan de las estaciones 2–4, para que los componentes poco visibles que el detector no puede ver no se notifiquen como piezas retiradas.
5. **Escritura atómica** — la lista de componentes ausentes se escribe en `/userdata/aoi-missing.json` mediante un archivo temporal y un cambio de nombre, de modo que una interfaz de visualización que consulte el archivo periódicamente nunca lea un JSON escrito a medias.
## Opcional: pantalla MIPI (interfaz en la placa)

:::note Alcance real
La interfaz de pantalla MIPI del dispositivo (`aoi_display`) utilizada en la configuración de referencia es una **personalización de la placa y NO forma parte del paquete de código abierto**. No la necesitas para reproducir la demostración: los veredictos del anillo LED y `/userdata/aoi-missing.json` funcionan plenamente sin ninguna pantalla. Esta sección documenta su funcionamiento y la interfaz de datos pública para que puedas crear tu propia interfaz sobre ella.
:::

En la configuración de referencia, una pequeña interfaz nativa se muestra en un panel MIPI DSI de 720×1280 conectado a la reCamera Pro:

- vídeo de cámara en directo con cuadros de detección,
- **cuadros fantasma rojos discontinuos** dibujados en las posiciones de los componentes ausentes, además de una lista de piezas ausentes y una barra de estado (nota: dado que el detector es un modelo de propósito general sin ajustar, los cuadros fantasma pueden estar desplazados respecto a las posiciones reales de los componentes; consulta la [advertencia sobre el alcance de la demostración](#aoi-demostración-4-estación-pcb-componente-inspección) al principio),
- información de veredicto y estado por estación.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_7.jpg" alt="Inspection screen showing a red FAIL verdict with the missing-parts list (Capacitor MISS / IC MISS)" /></div>

**La interfaz de datos pública** es el archivo que el controlador escribe después de cada estación:

```json
{"station": 4, "ts": 1764000000000, "verdict": "FAIL",
 "missing": [{"cls_name": "ic", "x1": 0.31, "y1": 0.22, "x2": 0.36, "y2": 0.27}],
 "counts": {"ic": 9, "capacitor": 16}}
```

- `station`: 1–4, la estación que se acaba de evaluar; `ts`: milisegundos desde la época Unix.
- `verdict`: `PASS` / `FAIL` / `NODATA`, según lo decidido por el controlador.
- `missing`: cuadros normalizados (0–1) de componentes presentes en la plantilla de referencia pero no encontrados en directo; las coordenadas ya están alineadas por traslación, por lo que una interfaz puede dibujarlos directamente sobre el fotograma de vídeo.
- `counts`: medianas de los recuentos de grupos detectados en directo para la estación.

Cualquier interfaz (LVGL, una aplicación DRM/KMS nativa o incluso una página web servida desde la placa) puede consultar periódicamente este archivo: se reemplaza de forma atómica, por lo que un bucle de lectura simple es seguro. En la configuración de referencia, la pantalla se inicia durante el arranque mediante un script de inicio `S99aoi_display` (después de `S98aoi_autostart`), y su lanzador verifica `/proc/<pid>/cmdline` del PID antes de confiar en un archivo PID; consulta la pregunta y respuesta sobre la reutilización de PID más abajo para saber por qué es importante en sistemas busybox.

## Controlador y tiempos (M8b)

### Ejecutar el bucle

Con la aplicación instalada, los scripts desplegados, la plataforma giratoria calibrada y la plantilla y las reglas configuradas, inicia el bucle (`/etc/init.d/S98aoi_autostart start` o simplemente reinicia) y observa el anillo LED:

- **Verde fijo**: APROBADO.
- **Rojo intermitente ×3**: FALLO.
- **Ámbar**: la aplicación de detección no está produciendo datos (consulta el registro de la aplicación).

El registro del controlador (`/userdata/aoi-conductor.log`) muestra cada ronda: movimientos del servo, fotogramas muestreados, desplazamientos de alineación, recuentos de ausencias y veredictos. Detén el proceso de forma controlada con `touch /tmp/aoi_conductor.stop`. Para evaluar manualmente una sola estación mientras el bucle está en pausa:

```bash
python3 /userdata/aoi_conductor.py --once <1|2|3|4> [--rotate]
```

`--once` no modifica el indicador de parada ni inicia el bucle; sin `--rotate`, evalúa la estación que se encuentre en ese momento bajo la cámara.

:::note Los veredictos de la demostración están predefinidos y cómo cambiar a una evaluación real
En la configuración de demostración suministrada, los veredictos LED están **predefinidos para la exhibición**: la estación 1 lleva la PCB de referencia intacta (siempre APROBADO) y las estaciones 2–4 llevan placas a las que se les han retirado componentes (siempre FALLO). Esto está fijado mediante dos indicadores cerca del principio de `aoi_conductor.py`:

```python
ST1_FORCE_PASS = True    # station 1 verdict hardwired PASS
ST234_FORCE_FAIL = True  # stations 2/3/4 hardwired FAIL
```

Las **anotaciones de componentes ausentes siempre se calculan en directo** mediante la comparación con la plantilla, independientemente de estos indicadores; el resultado bruto de la comparación sigue registrándose. Para que el motor de comparación decida los veredictos (modo de inspección real), establece ambos indicadores en `False` en `/userdata/aoi_conductor.py` y reinicia el controlador (`/etc/init.d/S98aoi_autostart restart`). En el modo real, el veredicto sigue la comparación con la plantilla y las reglas de recuento unilaterales, por lo que también pueden producirse FALLOS en la placa intacta si la iluminación reduce la sensibilidad de detección (consulta la nota sobre la concesión más abajo).
:::

### Cadencia de detección y rendimiento

El perfil rápido M8b es un **cambio exclusivamente de parámetros**: el código de comparación y evaluación es idéntico byte por byte al de la versión original con una ventana de 30 s:

| Métrica | Perfil original | Perfil rápido M8b |
|--------|------------------|------------------|
| Por estación | ~72–75 s | **~10 s** (medidos 9,4–10,9 s) |
| Ronda completa (4 estaciones) | ~295 s | **~44 s** (6,7 veces más rápido) |
| Ventana de muestreo | 30 s | 5 s (~25 fotogramas a ~4–5 fps) |
| Espera de estabilización del servo | 3,5 s | 0,5 s (sin estabilización completa) |

| Parámetro | Original | M8b | Nota |
|-----------|----------|-----|------|
| `SAMPLE_S` | 30.0 | **5.0** | una ventana de reintento si los fotogramas < `MIN_FRAMES` |
| `MIN_FRAMES` | 5 | **3** | |
| `SETTLE_S` | 3.5 | **0.5** | la plataforma giratoria aún puede estar en movimiento |
| `HOLD_S` | 6.0 | **3.5** | parpadeo 1,05 s + mantenimiento 3,5 s ≤ 5 s |
| Encendido/apagado del parpadeo rojo | 0,4 / 0,3 s | **0,2 / 0,15 s** | ×3 |
| Espera del bucle principal | 1,0 s | **0,3 s** | |

Todos los parámetros están al principio de `board-scripts/aoi_conductor.py`: edita, vuelve a transferir con `scp` y reinicia.

:::caution Concesión aceptada
La ventana corta y el muestreo antes de que la plataforma giratoria se estabilice por completo hacen que el *recuento de componentes ausentes* fluctúe entre rondas (por ejemplo, 13–15 / 18–21 / 21–26 en las estaciones 2/3/4 de la configuración de referencia). Los veredictos predefinidos de la demostración no se ven afectados; la anotación con cuadros fantasma sigue siendo el resultado principal. Si necesitas recuentos estables, aumenta `SAMPLE_S` y `SETTLE_S` hacia sus valores originales.
:::

### Corrección del intercambio de cierre de WebSocket (esencial)

El servidor WS del kit no responde al intercambio de cierre de RFC 6455, por lo que un cierre controlado de `websockets` se bloquea durante todo su tiempo de espera de 30 s: una ventana de «5 s» tarda en realidad ~35 s. El controlador suministrado se conecta con `close_timeout=0.5` y llama a `ws.transport.abort()` justo después del muestreo (una desconexión no controlada; el servidor la trata como una desconexión normal, verificado tras numerosas reconexiones). **Si modificas el código de muestreo, conserva ambas partes de esta corrección**, o el tiempo por estación volverá a aumentar silenciosamente en 30 s. El fragmento de captura de plantilla anterior incluye la misma corrección.
## Inicio automático al arrancar

`S98aoi_autostart` (instalado en `/etc/init.d/`, se ejecuta mediante el sistema de inicio de busybox después de `S94appmgr`) realiza, en orden, lo siguiente:

1. Exporta **GPIO201** (LED externo) y lo establece en nivel alto.
2. Configura `/dev/ttyS4` a **115200 en modo sin procesar** (`stty`).
3. Inicia `aoi_cal_server.py` (:8899) si aún no se está ejecutando.
4. Inicia `aoi_conductor.py` si aún no se está ejecutando (registro de arranque: `/userdata/aoi-conductor-boot.log`).

La condición «ya se está ejecutando» se comprueba examinando `/proc/*/cmdline`: `pgrep` de busybox no es fiable en reCamera OS, y comprobar únicamente si el proceso del archivo PID sigue activo (`kill -0`) tampoco basta, porque **los PID se reutilizan después de reiniciar** (consulta las preguntas y respuestas). Adminístralo con:

```bash
/etc/init.d/S98aoi_autostart start|stop|restart
# logs: /userdata/aoi-autostart.log, /userdata/aoi_cal_server.log, /userdata/aoi-conductor-boot.log
```

La propia aplicación de detección se restaura automáticamente mediante `boot_restore` de appmgr en cada arranque, sin necesidad de configuración adicional. Si utilizas la pantalla MIPI opcional, asígnale su propio script de inicio `S99aoi_display` (con un orden de inicio posterior a S98) que gestione el archivo PID verificando cmdline.

## Verificar la demostración

Sigue esta lista de comprobación después del despliegue; cada paso aísla una capa del sistema.

1. **Autoprueba de XIAO**: apaga y vuelve a encender el XIAO → servo a 90° + una pasada de arcoíris + mensaje `AOI-TEST-FW v0.3 … READY` en el puerto serie USB.
2. **Nodo serie de la placa**: en la reCamera Pro, ejecuta `ls /dev/ttyS4` y `stty -F /dev/ttyS4 115200 raw`.
3. **Comprobación UART**: ejecuta `echo STATUS > /dev/ttyS4` y captura la respuesta (busybox no tiene `timeout`; usa `cat /dev/ttyS4 > /tmp/uart.log &` en segundo plano); deberías recibir `OK angle=… leds=… uart=1 fw=v0.3-c5`.
4. **Respuesta visible**: envía `LED ALL 255 0 0` (anillo rojo) y `GOTO 2` (servo a 120°); si el hardware reacciona, la comunicación de la placa al XIAO funciona correctamente.
5. **Inferencia de la aplicación**: `tail /userdata/local/apps/aoi-pcb-detect/logs/app.log` muestra líneas `frame#`; la transmisión en directo de la interfaz web dibuja cuadros a ~4–5 fps.
6. **Bucle completo**: inicia el controlador y observa una ronda completa: 4 estaciones, ~10 s cada una, **~44 s en total**, veredictos verde (estación 1) / rojo intermitente ×3 (estaciones 2–4) con los indicadores de demostración suministrados.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_8.jpg" alt="Inspection screen showing a green PASS verdict with the LED ring lit green" /></div>

7. **Lista de ausencias**: después de una ronda, `cat /userdata/aoi-missing.json` muestra el veredicto de la última estación y los cuadros de componentes ausentes; el registro del controlador muestra los movimientos del servo, los recuentos de fotogramas muestreados (~25 por ventana de 5 s), los desplazamientos de alineación y los tiempos por estación.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_13.jpg" alt="Conductor log terminal covering one full inspection round" /></div>

### Referencia del protocolo de comandos de XIAO (115200 8N1, un comando por línea)

| Comando | Acción | Respuesta |
|---------|--------|-------|
| `HELP` | enumerar comandos | cadena de uso |
| `STATUS` | informar del estado | `OK angle=<n> leds=<n> uart=<0\|1> fw=v0.3-c5` |
| `SERVO <0-180>` | mover el servo al ángulo indicado | `OK SERVO <angle>` |
| `GOTO <0-3>` | mover a la estación (0=0°, 1=60°, 2=120°, 3=180°) | `OK GOTO <i> angle=<n>` |
| `SWEEP` | demostración de barrido 0→60→120→180→90 | `OK SWEEP done angle=<n>` |
| `LED <idx\|ALL> <r> <g> <b>` | establecer el color del LED (0-255) | `OK LED ...` |
| `RAINBOW [cycles]` | demostración de arcoíris | `OK RAINBOW` |
| `OFF` | apagar todos los LED | `OK OFF` |
| `LEDCOUNT <n>` | cambiar el número de LED (16 por defecto) | `OK LEDCOUNT <n>` |

El mismo protocolo se acepta **tanto** en la consola serie USB del XIAO como en el enlace UART con la reCamera Pro.

## Solución de problemas

| Síntoma | Causa / Solución |
|---------|-------------|
| El servo tiembla u oscila de izquierda a derecha | Falta una **tierra común**. La fuente de alimentación del servo, el XIAO y la reCamera Pro deben compartir GND (conexión triple: fuente(−) ↔ GND del XIAO ↔ pin 9 de J7). Corrige la conexión a tierra antes de modificar el firmware. |
| Los recuentos TX de la placa aumentan, pero RX permanece en 0 | Lo más probable es que el XIAO **no esté alimentado**: J7 no tiene un pin de 3,3 V/5 V, por lo que los cables de señal no pueden alimentarlo. Proporciona al XIAO su propia alimentación USB-C y pulsa reinicio; deberías ver el mensaje de arranque en la captura serie de la placa. |
| No se detecta el XIAO al flashear | Entra en modo de descarga: mantén pulsado **BOOT**, pulsa **RESET**, suelta BOOT y vuelve a ejecutar `flash.sh`. En Linux, comprueba también los permisos del grupo dialout. |
| El XIAO no responde después de flashear manualmente con esptool | Desplazamiento del cargador de arranque o parámetros de flasheo incorrectos: ESP32-C5 requiere **0x2000** con `dio/80m/8MB`, no la configuración del ESP32 clásico/S3. Vuelve a flashear con el `flash.sh` suministrado. |
| Los comandos introducidos en el XIAO generan `SyntaxError` | Estás escribiendo en el REPL de MicroPython (`>>>`): `main.py` se interrumpió. Pulsa Ctrl-D para realizar un reinicio por software y luego envía los comandos del protocolo. |
| El anillo LED solo enciende 12 de los 16 píxeles | El valor predeterminado de `led_count` del firmware no coincide: envía `LEDCOUNT 16` (ya es el valor predeterminado en v0.3-c5). |
| Anillo ámbar (sin datos) | La aplicación de detección no se está ejecutando o no está registrando datos. Comprueba `/userdata/local/apps/aoi-pcb-detect/logs/app.log` y el estado de la aplicación en la interfaz web. |
| La instalación falla en la comprobación de firma | `appmgr` requiere `APPMGR_REQUIRE_SIGNATURE=0` para paquetes sin firmar; vuelve a ejecutar `install.py` sin `--no-fix-sig` y ten en cuenta que appmgr no se reinicia automáticamente: el instalador lo reinicia por ti. |
| Los recuentos fluctúan alrededor del umbral de la regla | El controlador M8b necesita ≥3 fotogramas por estación; con la ventana de 5 s se espera cierta fluctuación (consulta la nota sobre la concesión anterior). Mejora la iluminación, mantén la PCB plana en la ranura o aumenta `SAMPLE_S`/`SETTLE_S`. |
| Cada estación tarda ~35 s pese a una ventana de muestreo de 5 s | El servidor WS del kit no responde al intercambio de cierre de WebSocket: un cierre controlado se bloquea durante los 30 s completos del tiempo de espera. Conserva `close_timeout=0.5` + `ws.transport.abort()` del controlador después del muestreo. |
| La placa de referencia intacta se indica como FALLO en modo real (sin veredictos predefinidos) | La sensibilidad de detección varía con la luz ambiental: los componentes visibles al capturar la plantilla pueden ser invisibles ahora (puntuaciones por debajo del umbral). Vuelve a capturar la plantilla con la iluminación de la demostración o mejora y uniformiza la iluminación. |
| El inicio automático indica «ya se está ejecutando», pero no ocurre nada después de reiniciar | **Problema de reutilización de PID**: otro proceso puede ocupar el PID de un archivo PID obsoleto después de reiniciar, por lo que una comprobación simple con `kill -0` da un falso positivo. Verifica que `/proc/<pid>/cmdline` contenga realmente el nombre de tu script antes de confiar en un archivo PID; elimina el archivo PID obsoleto y reinicia. |
| La pantalla MIPI permanece negra después de reiniciar mientras todo lo demás funciona | Es el mismo problema de reutilización de PID en el lanzador de la pantalla: el panel, la retroiluminación y DRM funcionan correctamente, pero el proceso de la interfaz nunca se inició porque el archivo PID obsoleto «demostraba» que se estaba ejecutando. Añade la verificación de cmdline al lanzador, elimina el archivo PID obsoleto y reinicia el servicio de la interfaz. |
## Preguntas y respuestas

**P: El servo tiembla o se mueve continuamente de izquierda a derecha. ¿Está defectuoso el firmware?**

R: Casi nunca. Es un síntoma de **ausencia de tierra común**. La fuente de alimentación del servo, el XIAO y la reCamera Pro deben compartir GND (PSU(−) ↔ XIAO GND ↔ pin 9 de J7). Corrige el cableado antes de modificar cualquier software.

**P: La placa envía comandos, pero el XIAO nunca responde (rx = 0). ¿Qué compruebo primero?**

R: Comprueba que el XIAO esté **alimentado**. J7 no proporciona ningún pin de 3,3 V/5 V: los cables de señal no pueden alimentar la placa. Conecta el XIAO a su propia fuente USB-C, pulsa el botón de reinicio y busca el mensaje de arranque `AOI-TEST-FW v0.3 … READY`.

**P: Flasheé el firmware manualmente con esptool y el XIAO parece no responder. ¿Lo he inutilizado?**

R: Probablemente flasheaste en un desplazamiento incorrecto o con parámetros de memoria flash incorrectos. El desplazamiento del cargador de arranque del ESP32-C5 es **`0x2000`** (no `0x0`/`0x1000` como en el ESP32 clásico), con `--flash_mode dio --flash_freq 80m --flash_size 8MB`: las instrucciones copiadas de tutoriales de ESP32-S3 no son aplicables. Vuelve a flashear con el archivo `flash.sh` proporcionado, que utiliza la combinación correcta.

**P: El anillo LED muestra ámbar en lugar de APROBADO/RECHAZADO.**

R: El ámbar significa que el controlador **no recibió datos de detección**. Abre App Center en la interfaz web de la placa y confirma que `aoi-pcb-detect` esté en ejecución; después, busca líneas `frame#` en `/userdata/local/apps/aoi-pcb-detect/logs/app.log`.

**P: La demostración siempre APRUEBA la estación 1 y siempre RECHAZA las estaciones 2–4, incluso cuando coloco una placa en buen estado en la estación 2. ¿Está fallando la comparación?**

R: No: ese es el **modo de exhibición programado**. `ST1_FORCE_PASS` / `ST234_FORCE_FAIL` (cerca del principio de `aoi_conductor.py`) fijan los resultados de los LED, mientras que las anotaciones de componentes ausentes siempre se calculan en tiempo real. Para ejecutar una evaluación real basada en plantillas, establece ambos indicadores en `False` y reinicia el controlador. Consulta [Controlador y tiempos](#controlador-y-tiempos-m8b).

**P: ¿Puedo usar mi propio modelo entrenado en lugar del detector de 34 clases incluido?**

R: Sí. El directorio `model-conversion/` del repositorio contiene los scripts de exportación y conversión y un informe completo (rknn-toolkit2, `target_platform="rv1126b"`, FP16). Vuelve a entrenar el modelo con tu propio conjunto de datos, conviértelo y vuelve a empaquetar la aplicación.

**P: ¿Es seguro dejar activado `APPMGR_REQUIRE_SIGNATURE=0`?**

R: No: desactiva la verificación de firmas de aplicaciones y está destinado **únicamente a dispositivos de desarrollo o demostración**. Para revertirlo, elimina la línea `export APPMGR_REQUIRE_SIGNATURE=0` de `/etc/profile.d/RkEnv.sh` (se crea automáticamente una copia de seguridad `.bak`) y reinicia.

**P: Acorté la ventana de muestreo, pero cada estación sigue tardando unos 35 segundos. ¿Por qué?**

R: Se trata de la **trampa del intercambio de cierre de WebSocket**. El servidor WS del kit no responde al intercambio de cierre de RFC 6455, por lo que un cierre ordenado de `websockets` espera hasta agotar el tiempo de espera de 30 s: una ventana de «5 s» tarda en realidad unos 35 s. El controlador incluido lo soluciona conectándose con `close_timeout=0.5` y llamando a `ws.transport.abort()` justo después del muestreo (una desconexión no ordenada; el servidor la trata como una desconexión normal, lo que se ha verificado tras numerosas reconexiones). Si modificas el código de muestreo, conserva ambas partes de esta solución o el tiempo por estación volverá a aumentar 30 s sin aviso.

**P: El número de componentes ausentes cambia entre rondas. ¿Está fallando la detección?**

R: No necesariamente. En el perfil rápido M8b, la ventana de 5 s comienza antes de que la plataforma giratoria se estabilice por completo, por lo que la estimación del desplazamiento y el número de recuadros de componentes ausentes notificados fluctúan (por ejemplo, 13–15 frente a 18–21 entre rondas). Los resultados de la demostración están programados y no se ven afectados. Para obtener recuentos estables, aumenta `SAMPLE_S` y `SETTLE_S`; para la demostración de exhibición, la fluctuación es una concesión aceptada.

**P: En el modo real (no programado), mi placa de referencia intacta se marca como RECHAZADA con algunos componentes «ausentes».**

R: Se trata de una variación en la sensibilidad de detección, no de un error de plantilla o de umbral: con una iluminación ambiental diferente, las puntuaciones del detector para algunos componentes poco visibles caen por debajo del umbral de confianza (pueden dejar de detectarse incluso con umbrales muy bajos). El filtro de modo común los compensa en las estaciones 2–4 una vez registrados en la estación 1. Soluciones prácticas: normaliza o mejora la iluminación, vuelve a capturar la plantilla de referencia con la misma iluminación que usarás en la demostración y mantén la PCB plana y centrada en su ranura.

**P: La pantalla MIPI (u otro servicio de la placa) permanece en negro después de reiniciar, pero el panel, la retroiluminación y DRM superan todas las pruebas.**

R: Es la clásica **trampa de reutilización de PID** en sistemas busybox: un lanzador que solo comprueba un archivo PID con `kill -0` puede confundirse después de reiniciar, porque otro proceso (en el caso de referencia, el servicio de cámara) puede heredar el PID obsoleto; entonces el lanzador cree que la interfaz «ya está en ejecución» y omite su inicio. Solución: verifica que `/proc/<pid>/cmdline` contenga realmente el nombre del programa esperado, elimina el archivo PID obsoleto y reinicia. Nunca permitas que los scripts `stop` terminen procesos basándose únicamente en el archivo PID sin esa comprobación: en la compilación de referencia, ese error terminó una vez el proceso equivocado y fue necesario reiniciar por completo para recuperarlo.

### ¿Sigues sin poder resolverlo? Exporta los registros y contacta con el soporte técnico

Si las secciones anteriores de preguntas y respuestas y solución de problemas no resuelven tu problema, recopila los registros de la demostración y envíalos al soporte técnico de Seeed: es la forma más rápida de obtener ayuda.

1. Desde un PC que pueda acceder a la placa mediante SSH, ejecuta lo siguiente (copia y pega el bloque completo):

```bash
ssh root@<BOARD_IP> '
  mkdir -p /tmp/aoi-logs
  cp /userdata/local/apps/aoi-pcb-detect/logs/app.log \
     /userdata/aoi-conductor.log \
     /userdata/aoi-conductor-boot.log \
     /userdata/aoi_cal_server.log \
     /userdata/aoi-autostart.log \
     /userdata/aoi-cal.json /userdata/aoi-rules.json \
     /userdata/aoi-template.json /userdata/aoi-missing.json \
     /tmp/aoi-logs/ 2>/dev/null
  dmesg > /tmp/aoi-logs/dmesg.log
  cd /tmp && tar czf aoi-logs.tar.gz aoi-logs/'
scp root@<BOARD_IP>:/tmp/aoi-logs.tar.gz .
```

2. Envía por correo electrónico el archivo descargado `aoi-logs.tar.gz` a **techsupport@seeed.io**, junto con:
   - una descripción del problema (qué hiciste, qué ocurrió y qué esperabas);
   - tu lista de hardware (versión del firmware de reCamera Pro —mostrada en la página System de la interfaz web—, modelo de XIAO y tipo de servo/anillo LED);
   - el paso de este tutorial en el que se produce el problema.

El archivo contiene el registro de la aplicación de detección, el registro del controlador, el registro del servidor de calibración, el registro de inicio automático, los mensajes del kernel (`dmesg`) y tus archivos JSON de calibración, reglas, plantilla y lista de componentes ausentes: todo lo que necesita el equipo de soporte para localizar el problema.

## Recursos

- Código fuente completo, scripts y documentación: **[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**
- Tabla de cableado y fotos: [`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md) · Lista de materiales: [`docs/bom.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/bom.md) · STL del disco de la plataforma giratoria y notas de impresión: [`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware)
- Guía de scripts de la placa: [`board-scripts/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/README.md) · Guía de firmware: [`xiao-firmware/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/xiao-firmware/README.md)
- Páginas wiki relacionadas: [Enviar resultados de detección mediante HTTP o UART](/es/recamera_pro_http_uart/) · [Cargar y configurar un modelo RKNN](/es/recamera_pro_rknn_upload/) · [Terminal, SSH y UART de depuración](/es/recamera_pro_terminal/)
- Fuente del modelo: [lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 · Inspiración para el flujo de procesamiento: [MukeshSankhla/Edge-Ai-Vision-Inspection](https://github.com/MukeshSankhla/Edge-Ai-Vision-Inspection)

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
