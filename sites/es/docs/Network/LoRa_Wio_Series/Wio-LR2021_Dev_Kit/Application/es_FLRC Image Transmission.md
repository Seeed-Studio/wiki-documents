---
description: Envía imágenes de cámara entre dos Wio-LR2021 Dev Kits mediante FLRC a 913.76 MHz, ejecuta modelos de detección facial, gestos y lectura de contadores de agua en el transmisor y consulta el resultado en un navegador.
title: Demostración de transmisión de imágenes por FLRC con Wio-LR2021 Dev Kit
keywords:
  - Wio-LR2021
  - LR2021
  - FLRC
  - transmisión de imágenes
  - cámara
  - detector facial
  - reconocimiento de gestos
  - contador de agua
  - ESP32-S3
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_flrc_image_transmission_demo
sku: 100038329
type: project
sidebar_position: 1
last_update:
  date: 11/19/2026
  author: David Du
createdAt: '2026-11-19'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/es/wio_lr2021_dev_kit_flrc_image_transmission_demo/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Demostración de transmisión de imágenes por FLRC con Wio-LR2021 Dev Kit

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

<div className="table-center">
  <table align="center">
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Wio-LR2021-Dev-Kit-p-7040.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  Consigue uno ahora 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## Introducción

Dos Wio-LR2021 Dev Kits son suficientes para crear un enlace inalámbrico completo de cámara. Un kit captura un fotograma de `320 × 240`, ejecuta un pequeño detector en el **ESP32-S3**, dibuja el resultado y comprime el fotograma como JPEG. Envía el JPEG mediante **FLRC** a 2.6 Mbps. El segundo kit reensambla la imagen en la PSRAM y la sirve desde una página web. Un teléfono o portátil se conecta al punto de acceso del receptor y visualiza el enlace en un navegador, sin necesidad de instalar ninguna aplicación. El resultado es una secuencia de imágenes fijas, no una transmisión de vídeo.

La demostración cuenta con cuatro versiones de firmware para el transmisor. Tres ejecutan un modelo: **detección facial**, **reconocimiento de gestos de la mano** y **lectura de contadores de agua**. La cuarta envía la imagen de la cámara sin inferencia y establece la referencia para el enlace. Se flashea una versión a la vez, por lo que el mismo hardware transmisor puede mostrar cualquiera de los cuatro modos.

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/flrc_demo_summary.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
La versión facial es un **detector facial**, no un sistema de reconocimiento facial. Detecta una cara y dibuja un recuadro a su alrededor. No identifica a la persona y no es adecuada para la autenticación.
:::

### Qué vas a construir

- Un **transmisor** que captura una imagen, ejecuta un modelo Swift-YOLO, dibuja recuadros y etiquetas, y envía el JPEG anotado mediante FLRC.
- Un **receptor** que reensambla la imagen, la comprueba y publica el fotograma completo más reciente mediante Wi-Fi.
- Una **vista en el navegador** en `192.168.4.1` que muestra la imagen, el número de imágenes completas y la tasa de fotogramas actual.

## Cómo funciona

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/flrc_demo_architecture.png" style={{width:1000, height:'auto'}} alt="Block diagram of the FLRC camera link: camera, ESP32-S3 inference and JPEG, LR2021 transmitter, FLRC burst, LR2021 receiver, PSRAM reassembly, SoftAP and browser"/>
</div>

### Flujo del transmisor

El transmisor ejecuta todo el proceso en una sola placa:

1. La cámara **GC2145** del Media HAT captura un fotograma de `320 × 240 RGB565`.
2. El **ESP32-S3** ajusta el tamaño del fotograma a la entrada del modelo y ejecuta la inferencia.
3. El firmware dibuja cada detección en el fotograma, incluida la etiqueta de clase y un porcentaje de confianza. La versión para contadores de agua también dibuja una puntuación por dígito y una línea `READING:`.
4. El fotograma anotado se comprime como JPEG.
5. El LR2021 divide el JPEG en fragmentos, añade un identificador de imagen y un CRC32, y envía la imagen en una ráfaga FLRC.

La cámara y el codificador JPEG están fijados en esta versión del firmware. 

### Flujo del receptor

El receptor no ejecuta ningún modelo. Escucha en la misma frecuencia FLRC y transfiere los paquetes recibidos a la PSRAM mediante SPI DMA. El ESP32-S3 reensambla los fragmentos, comprueba el tamaño y el CRC32, y publica la imagen completa más reciente. Una imagen incompleta se descarta en lugar de mostrarse por partes.

El ESP32-S3 también ejecuta un `SoftAP` y un pequeño servidor HTTP. La página solicita el JPEG más reciente y los contadores aproximadamente cada 200 ms, por lo que el navegador siempre muestra el último fotograma completo. Toda la inferencia y el dibujo se realizan antes de la transmisión; el navegador recibe un JPEG terminado.

### Por qué FLRC

LoRa sacrifica velocidad de datos a cambio de alcance. FLRC hace lo contrario: envía una ráfaga corta a alta velocidad y acepta un alcance menor. A 2.6 Mbps, un JPEG de 320 × 240 ocupa una fracción de segundo de tiempo de transmisión. Esto es lo que hace posible una demostración de cámara con una radio de clase LoRa.

La cifra de 2.6 Mbps es la velocidad de transmisión por radio de FLRC, no la tasa de fotogramas. La captura, la inferencia, la codificación JPEG, la transmisión y el reensamblaje añaden tiempo. La sección [Rendimiento](#rendimiento) muestra las tasas medidas en el receptor durante los vídeos.

## Preparación del hardware

### Qué necesitas

| Elemento | Cantidad | Notas |
| --- | --- | --- |
| Wio-LR2021 Dev Kit | 2 | Un transmisor y un receptor |
| Media HAT con cámara GC2145 | 1 | Se instala solo en el transmisor |
| Antena sub-GHz | 2 | Una en cada placa, marcada como `SUB-1G` |
| Antena de 2.4 GHz | 1 | Solo para el receptor; se conecta al conector U.FL de 2.4 GHz del ESP32-S3, no al SMA `LR-2.4G` |
| Cable USB-C | 2 | Compatible con datos, no solo de carga |
| Fuente de alimentación USB | 2 | 5 V; basta con un puerto de ordenador |
| Teléfono o portátil | 1 | Wi-Fi de 2.4 GHz |

### Paso 1 — Instala las antenas

Enrosca la antena sub-GHz en el conector `SUB-1G` de cada placa. Aprieta solo con la mano. En el receptor, conecta la antena de 2.4 GHz al conector U.FL del ESP32-S3 marcado como `2.4G`. Deja libre el SMA `LR-2.4G`.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/install_antenna.jpg" style={{width:200, height:'auto'}}/>
</div>

:::caution
Transmitir con un puerto de antena sin conectar puede dañar el amplificador de potencia. Instala la antena antes de encender cualquiera de las placas.
:::

### Paso 2 — Instala el HAT de cámara en el transmisor

Alinea los dos conectores hembra de 16 pines del Media HAT con los conectores del transmisor, haciendo coincidir el pin 1 con el pin 1. Presiona uniformemente en ambos extremos. La cámara forma parte del HAT, por lo que no se necesita un cable FPC independiente.

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/connect_media_hat.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::caution
No conectes ni retires el HAT de cámara mientras la placa esté encendida. Primero apaga la placa y desconecta el USB-C.
:::

Deja el receptor sin HAT de cámara. Utiliza la antena sub-GHz, la antena de 2.4 GHz y alimentación, pero no necesita cámara.

### Paso 3 — Identifica las funciones

Etiqueta las placas antes de flashearlas:

- **Transmisor:** HAT de cámara, antena sub-GHz y USB-C para alimentación y flasheo.
- **Receptor:** antena sub-GHz, antena de 2.4 GHz en el conector U.FL del ESP32-S3 y USB-C conectado a un ordenador o cargador.

Ambas placas tienen el mismo aspecto, pero el firmware es diferente. Una etiqueta en la parte posterior evita tener que volver a flashearlas más adelante.

### Paso 4 — Alimenta ambas placas

Conecta el USB-C a ambas placas. El receptor necesita alimentación para el punto de acceso y el servidor web; el transmisor la necesita para la cámara y la radio. La demostración grabada utiliza alimentación USB.

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/power_dev_kit.jpg" style={{width:600, height:'auto'}}/>
</div>

## Preparación del software

Descarga el firmware para el **receptor**: 
 - [Firmware del receptor](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-rx-260914-1522.bin)

Descarga el firmware para el **transmisor**:
  - [Firmware de detección facial](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-face-detection-260914-1520.bin)
  - [Firmware de detección de gestos](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-gesture-detection-260914-1525.bin)
  - [Firmware de lectura de contadores](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-digital-meter-water-260914-1523.bin)

### Flashea el receptor

<Tabs groupId="flash-tool">
<TabItem value="esptool" label="esptool">

Cierra cualquier terminal serie que esté utilizando el puerto y ejecuta:

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-rx-260914-1522.bin
```

Sustituye `<PORT>` por el puerto de la placa:

| Sistema | Puerto |
| --- | --- |
| Windows | `COM5` o el número indicado en el Administrador de dispositivos |
| macOS | `/dev/cu.usbmodem*` |
| Linux | `/dev/ttyACM0` |

</TabItem>
<TabItem value="gui" label="ESP Flash Download Tool">

1. Abre **ESP Flash Download Tool** y selecciona **ESP32-S3**.
2. Añade `flrc-rx-260914-1522.bin`.
3. Establece la dirección de descarga en `0x0`.
4. Selecciona el puerto e inicia la descarga.
5. Pulsa **RESET** en la placa cuando termine la herramienta.

</TabItem>
</Tabs>

### Flashea el transmisor

Repite el mismo procedimiento con una versión del transmisor. Empieza con la versión facial:

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-tx-face-detection-260914-1520.bin
```

Para cambiar de modo, flashea una versión diferente del transmisor. El receptor permanece como está.

:::caution
Escribe la imagen combinada en `0x0`. No utilices los desplazamientos del gestor de arranque ni de la aplicación de una versión dividida. No desconectes la placa mientras se esté escribiendo. El flasheo sustituye el firmware de fábrica.
:::

### Abre el registro serie

Ambas versiones muestran mensajes de arranque y estado a una velocidad de `115200` baudios, con `8 data bits`, `no parity` y `1 stop bit`. El puerto es USB CDC, por lo que la velocidad en baudios es nominal.

- Los transmisores con IA muestran el nombre del modelo, el modo de cámara y la configuración de FLRC.
- El receptor muestra el punto de acceso, el contador de imágenes y las imágenes descartadas.

## Ejecuta la demostración

### Paso 1 — Inicia el receptor

Conecta el receptor mediante USB-C y pulsa **RESET** una vez. Espera a que aparezca el punto de acceso. El SSID comienza con `Wio-LR2021-FLRC-RX-` y termina con cuatro caracteres hexadecimales derivados de la dirección MAC Wi-Fi del receptor. La contraseña es `12345678`.

Si la red no aparece, abre el registro serie y busca el mensaje del punto de acceso. Comprueba que la versión del receptor esté flasheada y que la antena de 2.4 GHz esté conectada al conector U.FL del ESP32-S3. Confirma que la placa tenga una alimentación estable de 5 V.

### Paso 2 — Conecta el dispositivo desde el que usarás el navegador

Conecta un teléfono o portátil a la red `Wio-LR2021-FLRC-RX-xxxx`. Mantén el dispositivo conectado a esta red; no necesita acceso a Internet.

En algunos teléfonos, los datos móviles toman el control cuando el punto de acceso no tiene Internet. Desactiva los datos móviles durante la prueba o elige la opción que mantiene la conexión Wi-Fi.

### Paso 3 — Abre la página

Abre un navegador y accede a:

```
http://192.168.4.1
```

La página muestra un fondo negro, dos líneas de texto blanco y la imagen más reciente. No hay inicio de sesión ni panel de control.

### Paso 4 — Orienta el transmisor

Enciende el transmisor y apunta la cámara hacia el sujeto. La primera imagen puede tardar unos segundos. Para obtener el mejor resultado:

- Mantén al sujeto dentro del encuadre y a una distancia adecuada.
- Usa una iluminación uniforme. Un contraluz intenso o los reflejos ocultan al sujeto.

## Qué verás

### El encabezado de la página

La página muestra dos contadores y una tasa encima de la imagen:

```
Received frames: 174 (image 23)
FPS: 2.22
```

- **Received frames** cuenta las imágenes JPEG que el receptor ha completado.
- **image** es el identificador de imagen asignado por el transmisor.
- **FPS** es la tasa de extremo a extremo medida por el receptor.

El recuento de fotogramas y el identificador de imagen son independientes y no tienen por qué coincidir. Pueden diferir después de un reinicio.

### Detección de rostros

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/face_detect.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

La versión de detección de rostros dibuja un recuadro magenta alrededor del rostro detectado y una barra de etiqueta con `face` y un porcentaje de confianza. La barra se sitúa en la esquina superior izquierda del recuadro. La página no gira los fotogramas; monta la cámara con la orientación en la que quieras ver la imagen.

El detector no identifica a la persona. Dos personas diferentes reciben la misma etiqueta `face`.

### Reconocimiento de gestos

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/gesture_meter_recognition.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

La versión de reconocimiento de gestos dibuja un recuadro alrededor de la mano y la etiqueta como `paper`, `rock` o `scissors`. En este fotograma, el modelo devolvió dos candidatos superpuestos para el mismo puño, por lo que el transmisor dibujó dos recuadros y dos etiquetas. El firmware no combina los candidatos duplicados. La puntuación más alta indica el mejor candidato.

Muestra una mano a la vez y mantén los dedos dentro del encuadre. Evita los fondos recargados. El modelo está entrenado para los tres gestos, no para posiciones arbitrarias de la mano.

### Lectura del contador de agua

La versión de lectura del contador de agua dibuja un recuadro alrededor de cada dígito y muestra una puntuación encima. Añade una línea amarilla `READING:` en la parte inferior de la imagen. La lectura se compone a partir de los dígitos detectados. Puede cambiar de un fotograma a otro cuando el contador está inclinado o los dígitos están parcialmente ocultos.

Esta es una ayuda para la lectura, no un lector de contadores certificado. Comprueba la lectura con el contador antes de usarla en cualquier proceso de facturación o elaboración de informes.

### Referencia de cámara sin procesar

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/raw_camera.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

La versión sin procesar envía la imagen de la cámara sin inferencia. Es el modo más rápido de la demostración y la mejor forma de comprobar el enlace antes de añadir un modelo. El vídeo muestra una imagen invertida; el receptor muestra el JPEG tal como llega y no lo gira. Monta la cámara en posición vertical para obtener una imagen derecha.

## Rendimiento

Estas tasas se obtuvieron de la página del receptor en los vídeos de demostración. Son tasas de extremo a extremo: incluyen la captura, la inferencia, el dibujo, la codificación JPEG, la transmisión FLRC y el reensamblado.

| Versión del transmisor | Trabajo en el dispositivo | Tasa observada |
| --- | --- | --- |
| Cámara sin procesar | Captura, JPEG, FLRC | 7.6–9.9 fps, máximo de `11.27` fps |
| Detección de rostros | Modelo de 96 × 96, dibujo, JPEG, FLRC | aproximadamente `2.2` fps |
| Reconocimiento de gestos | Modelo de 192 × 192, dibujo, JPEG, FLRC | aproximadamente `0.9` fps |
| Lectura del contador de agua | Modelo de 192 × 192, dibujo, JPEG, FLRC | aproximadamente `0.8` fps |

En esta demostración, la versión sin procesar representa el límite máximo del proceso, no una tasa garantizada. Las versiones con IA son más lentas porque el modelo se ejecuta en cada fotograma. Los modelos de 192 × 192 también tardan más que el modelo de rostros de 96 × 96. La tasa FLRC de 2.6 Mbps no es la tasa de fotogramas; el tamaño de la imagen y el procesamiento de cada fotograma son los factores determinantes.

## Recursos

### Firmware

- 🗃️ [**Conjunto de firmware de demostración de imágenes FLRC para Wio-LR2021 Dev Kit**](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/FLRC_Image_Demo_Firmware_Set.zip)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
