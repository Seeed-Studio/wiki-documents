---
description: Meshtastic basado en el kit XIAO nRF52840 y Wio-SX1262
title: Primeros pasos con el kit XIAO nRF52840 y Wio-SX1262
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-kit.webp
slug: /xiao_nrf52840&_wio_SX1262_kit_for_meshtastic
sidebar_position: 2
sku: 102010710
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2025-03-13'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/es/xiao_nrf52840&_wio_SX1262_kit_for_meshtastic/
---


<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/3/-/3-102010710-nrf52840_wio-sx1262-kit_1.jpg" alt="pir" width={800} height="auto" /></p>

Este kit combina el XIAO nRF52840 y el Wio-SX1262, admite BLE5.0, Thread, Zigbee y LoRa (862-930 MHz), y funciona con un bajo consumo de energía. Puede aplicarse en diversos campos, como [Meshtastic®](https://meshtastic.org/), redes de sensores, monitorización ambiental, seguimiento de activos, educación e innovación.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## Descripción general

### Características

- **Microcontrolador versátil**: Incorpora el chip Nordic nRF52840 con FPU, que funciona hasta a 64 MHz, cuenta con múltiples puertos de desarrollo y es compatible con Arduino / CircuitPython / Micropython
- **Potente rendimiento LoRa**: LoRa de largo alcance basado en Semtech SX1262, compatible con las bandas de 868/915 MHz.
- **Conexión inalámbrica de modo dual (BLE + LoRa)**: Admite los modos Bluetooth y LoRa, lo que permite la interconexión entre distintos dominios.
- Con unas dimensiones de montaje de solo **21 mm × 17 mm × 22 mm**, combina una antena BLE integrada con una antena LoRa IPEX externa (antena FPC incluida en el kit).

### Especificaciones

| **Producto** | **Especificaciones** |  
| :- | :- |  
| [XIAO nRF52840](https://www.seeedstudio.com/Seeed-XIAO-BLE-nRF52840-p-5201.html) | **MCU:** Nordic nRF52840  <br /> **Núcleo:** ARM® Cortex®-M4 con FPU, hasta 64 MHz |  
| [Wio-SX1262](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) | **Módulo LoRa:** Semtech SX1262  <br /> **Frecuencia:** 862&#126;930 MHz |  
| **Conexión inalámbrica** | Bluetooth 5.0 / NFC |  
| **Interfaz** | **XIAO nRF52840:**  <br /> - 1x UART, 1x I²C, 1x SPI (se conecta al SX1262)  <br /> - 1x NFC, 1x SWD, 11x GPIO (PWM)  <br /> - 6x ADC  <br /> **Wio-SX1262:**  <br />  - 1x SPI (se conecta al XIAO nRF52840) |  
| **Alimentación** | **Tensión de entrada:**  <br /> - Tipo C: 5 V  <br /> - Batería (BAT): iones de litio de 3,7 V nominales (4,2 V con carga completa)  <br /> **Corriente de carga de la batería:** 50 mA / 100 mA  <br /> **Consumo de energía en espera:** &lt;5 µA (placa XIAO nRF52840 en suspensión profunda; el consumo de todo el kit con Meshtastic es diferente; consulta la hoja de cálculo de consumo en la [página del producto](https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html)). |  
| **Temperatura de funcionamiento** | -40 °C &#126; 65 °C |  
| **Dimensiones** | 21 x 17,8 mm (huella de la PCB XIAO); conjunto montado: 21 x 17 x 22 mm |  

### Distribución de pines

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf52" target="_blank" rel="noopener noreferrer">Explora la distribución interactiva de pines</a>
</div>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/imageXIAO_nRF52840-2.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_Wio-SX1262_-1.png" alt="pir" width={800} height="auto" /></p>

## Primeros pasos

El kit XIAO nRF52840 y Wio-SX1262 viene con el firmware de Meshtastic preinstalado, lo que te permite empezar rápidamente.

Conecta la antena LoRa IPEX FPC incluida al conector IPEX del Wio-SX1262 antes del primer uso. No transmitas sin una antena conectada.

### Flashear el firmware

:::caution nota
Este kit no admite actualizaciones OTA (inalámbricas). Actualiza el firmware arrastrando y soltando el archivo UF2 o mediante Meshtastic Web Flasher.
:::

**Instrucciones en vídeo:**

<div class="video-container">
<iframe width="100%" height="500" src="https://www.youtube.com/embed/li6DTOeXK3M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Vídeo de referencia: proceso de flasheo DFU de nRF52 (demostrado en SenseCAP T1000-E); los mismos pasos para entrar en DFU y arrastrar el archivo UF2 se aplican a este kit.

Visita [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Conecta el kit a tu PC, selecciona el dispositivo `Seeed` → `Seeed XIAO nRF52840 Kit` y elige el firmware más reciente; después, haz clic en `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-device.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/filw-flash.png" alt="pir" width={800} height="auto" /></p>

Haz clic en `Enter DFU Mode` y selecciona el puerto serie llamado `XIAO-xxx`; aparecerá una unidad USB llamada `XIAO-xxx` (cargador de arranque UF2). Haz clic en `Download UF2` en la herramienta de flasheo para guardar el archivo de firmware y, después, arrastra el archivo .uf2 a la unidad `XIAO-xxx`; el dispositivo se reiniciará tras la copia. Si la unidad no aparece, pulsa dos veces el botón RST para entrar en modo DFU (necesario en cargadores de arranque antiguos).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

Si el dispositivo no arranca, pulsa dos veces RST para montar la unidad UF2 `XIAO-xxx` y arrastra un archivo .uf2 nuevo para recuperarlo.

### Comprobar el nombre del nodo

Visita [Meshtastic Flasher](https://flasher.meshtastic.org/), abre el `Serial Monitor` y busca `nodenum` para encontrar el ID del nodo correspondiente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/device-name3.png" alt="pir" width={800} height="auto" /></p>

:::tip
Los últimos cuatro dígitos de nodenum son el sufijo del nombre del dispositivo en la aplicación (por ejemplo, nodenum 0x9e20d02c → Meshtastic_d02c).
:::

### Conexión a la batería

Utiliza una batería de iones de litio de 3,7 V adecuada con circuito de protección. Al soldar, la almohadilla negativa es la más cercana al puerto USB; la positiva está más alejada del USB. La corriente de carga se puede seleccionar entre 50 mA y 100 mA mediante P0.13 (consulta la [wiki de XIAO nRF52840](https://wiki.seeedstudio.com/es/XIAO_BLE/)).

### Conectar mediante la aplicación

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="Aplicación para iOS">

- Selecciona el dispositivo deseado en el panel de Bluetooth.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y haz clic en `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">

- Haz clic en `+` y elige el dispositivo deseado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- Introduce el código (el código predeterminado es `123456`) y haz clic en `OK` para conectar el dispositivo.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configurar los parámetros

Para empezar a comunicarte a través de la red de malla, debes establecer tu región. Este ajuste controla el rango de frecuencias que utiliza tu dispositivo y debe configurarse según tu ubicación.

<Tabs>
<TabItem value="ios" label="Aplicación para iOS">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Aplicación para Android">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Lista de regiones**

|**Código de región**|**Descripción**|**Rango de frecuencias (MHz)**|**Ciclo de trabajo (%)**|**Límite de potencia (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Sin establecer|No aplicable|No aplicable|No aplicable|
|US|Estados Unidos|902.0 - 928.0|100|30|
|EU_868|Unión Europea 868 MHz|869.4 - 869.65|10|27|

Consulta [Región LoRa por país](https://meshtastic.org/docs/configuration/region-by-country/) para obtener una lista más completa.

:::info
**EU_868** debe cumplir un límite de ciclo de trabajo horario del 10 %, calculado cada minuto sobre una ventana móvil de una hora. Si alcanzas ese límite, tu dispositivo dejará de transmitir hasta que se permita de nuevo.
:::

Ahora que has establecido la región LoRa en tu dispositivo, puedes continuar ajustando las [configuraciones de LoRa](https://meshtastic.org/docs/configuration/radio/lora/) según tus necesidades.

#### Configuración del sensor GNSS

Conecta un [módulo GNSS L76K](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html) para crear un rastreador.

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_102010710.gif" alt="pir" width={600} height="auto" /></p>


### El SX-1262 compatible
[Haz clic aquí](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) para adquirir el SX1262 que se vende por separado.

Nota: el Wio-SX1262 suministrado con el kit XIAO ESP32-S3 utiliza una configuración de pines diferente y no es compatible con este kit.

## Preguntas frecuentes y solución de problemas

### ¿No se detecta el dispositivo o no se puede entrar en modo de flasheo?

ESP32-S3: desconecta el USB, mantén pulsado BOOT y vuelve a conectarlo. nRF52840: pulsa dos veces RST para montar la unidad UF2 XIAO-xxx.

### ¿Bluetooth no se empareja o solicita un PIN?

El PIN de emparejamiento predeterminado es 123456; asegúrate de que BLE esté activado, olvida el dispositivo y vuelve a emparejarlo.

### ¿No se obtiene una posición GPS o falta la ubicación?

Comprueba que la antena GNSS esté conectada y que el módulo no esté conectado al revés; establece GPS Mode = ENABLED; sal al exterior con vista al cielo y espera unos 30 s para el arranque en frío.

### ¿La batería muestra "Plugged in" o un nivel incorrecto?

Cuando está conectado por USB, la aplicación muestra "Plugged in". El ESP32-S3 no tiene un ADC para la batería, por lo que el nivel de carga es desconocido o impreciso; el kit nRF52840 puede leer la tensión de la batería.

### ¿El dispositivo no transmite o no puede comunicarse con otros dispositivos?

Configura primero la región LoRa; usa el mismo canal y la misma configuración predefinida del módem que los demás dispositivos; mantén conectada la antena LoRa.

### ¿Por qué los mensajes llegan solo en una dirección?

Si recibes con regularidad mensajes de otro nodo, pero tus respuestas rara vez le llegan, es posible que tengas un **enlace asimétrico**. Por ejemplo, un nodo de alta potencia puede alcanzarte aunque tu respuesta sea demasiado débil para que él la reciba. La interferencia cerca de ese nodo también puede enmascarar tu respuesta. Un solo mensaje perdido no indica por sí solo un fallo de hardware.

1. Comprueba que ambas radios usen la misma región, la misma configuración predefinida del módem y la misma ranura de frecuencia. Para una prueba de canal, haz coincidir el nombre y la clave del canal.
2. En un área abierta y a corta distancia, envía por turnos unos cuantos mensajes numerados por ese canal. Comprueba qué números llegaron realmente a cada extremo. Un acuse de recibo de difusión puede significar simplemente que otro nodo retransmitió el mensaje.
3. Repite la prueba a la distancia original. Si solo una dirección se vuelve poco fiable, eleva las antenas o aleja el nodo receptor de los transmisores cercanos e inténtalo de nuevo.

### ¿Desaparecieron los ajustes o canales después del flasheo?

"Full Erase and Install" borra toda la configuración del nodo; expórtala antes del flasheo y vuelve a importarla después.

### ¿Cómo actualizar el firmware?

ESP32-S3: Web Flasher / conexión serie (sin OTA). nRF52840: arrastrar y soltar UF2 / Web Flasher; recupera un dispositivo que no arranca haciendo doble clic en RST y arrastrando un archivo .uf2 nuevo.

## Recursos
### Archivos de recursos

- **[PDF]** [Diseño de referencia de Xiao](https://files.seeedstudio.com/wiki/XIAO/XIAO-Reference-Design.pdf)
- **[PDF]** [Informe de prueba de distancia de comunicación BLE de Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed_XIAO_BLE_nRF52840_BLE_Communication_Distance_Test_Report.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 CE |FCC|MIC](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-CE-FCC-MIC.zip)
- **[PDF]** [Hoja de datos de nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/nRF52840_PS_v1.5.pdf)
- **[PDF]** [Esquema de Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-Sense-v1.1.pdf)
- **[ZIP]** [Archivo KiCAD de Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_SCH&PCB.zip)
- **[ZIP]** [Archivo Eagle de Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_KiCAD.zip)
- **[DXF]** [Dimensiones de Seeed Studio XIAO nRF52840 en DXF](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-DXF.zip)
- **[LBR]** [Huella de Eagle de Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-footprint-eagle.lbr)
- **[XLSX]** [Hoja de distribución de pines de Seeed Studio XIAO nRF52840](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-pinout_sheet.xlsx)
- 🔗 **[Kicad]** [Huella de Seeed Studio XIAO nRF52840](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- **[PDF]** [Diagrama esquemático del SX1262 compatible con Xiao nRF52840](https://files.seeedstudio.com/products/113010003/Wio-SX1262%20for%20XIAO%20V1.0.pdf)
- **[PDF]** [Hoja de datos del módulo Wio SX-1262](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf
)

### Recursos del curso

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Libro electrónico]** [XIAO: Gran potencia, placa pequeña: domina Arduino y TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## Soporte técnico y debate sobre productos

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>