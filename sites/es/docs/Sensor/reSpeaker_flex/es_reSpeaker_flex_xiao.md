---
description: reSpeaker Flex es un potente sistema de voz modular con XMOS XVF3800 y matrices intercambiables de 4 micrófonos, circulares y lineales, para una captura de audio precisa de 360° o direccional, ideal para robótica y dispositivos inteligentes.
title: Primeros pasos con reSpeaker Flex y XIAO ESP32S3
keywords:
  - reSpeaker flex
  - xvf3800
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg
slug: /respeaker_flex_xiao_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 04/8/2026
  author: Kasun Thushara
createdAt: '2026-04-08'
updatedAt: '2026-07-23'
url: https://wiki.seeedstudio.com/es/respeaker_flex_xiao_introduction/
---

# reSpeaker Flex con XIAO ESP32S3

## Descripción general

La versión ESP32 de reSpeaker Flex integra un módulo XIAO ESP32S3 presoldado en la placa principal, que proporciona conectividad Wi-Fi y Bluetooth integrada para el control inalámbrico y el procesamiento en el borde. Gracias al procesador de voz XMOS XVF3800, el sistema mantiene la misma arquitectura modular, en la que la placa de la matriz de micrófonos se conecta a la placa principal mediante un cable FPC flexible de 24 pines, lo que permite colocarla con flexibilidad dentro de las carcasas de los dispositivos. Admite matrices circulares y lineales de 4 micrófonos, que permiten la captura omnidireccional de 360° o la captación direccional frontal. El sistema puede funcionar mediante USB (UAC 2.0) o I2S, mientras que el ESP32S3 integrado permite la conectividad IoT, el control local y una integración más sencilla con aplicaciones embebidas.


<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 lineal con XIAO ESP32S3 </th>
    <th>reSpeaker Flex XVF3800 circular con XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-with-XIAO-ESP32S3-p-6739.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## Características 

- **Diseño modular dividido**: La placa principal y la placa de la matriz de micrófonos están separadas físicamente y conectadas mediante un cable plano FPC para colocarlas con flexibilidad en el chasis de cualquier producto

- **Opciones de configuración de micrófonos**: Cambia entre una matriz circular de 4 micrófonos (captación de 360°, separación de 44 mm) o una matriz lineal de 4 micrófonos (directividad frontal de 180°, separación de 33 mm) utilizando la misma placa principal

- **Procesamiento de audio XMOS XVF3800**: Conjunto completo de AEC, AGC, DoA, formación de haces multicanal, VAD, supresión de ruido y eliminación de reverberación

- **Dos modos de funcionamiento**: USB UAC 2.0 para conexión inmediata con PC y SBC; modo I2S para integración directa en sistemas embebidos

- **Conectividad USB dual**: Tanto el puerto USB-C como el puerto PH2.0 con bloqueo admiten audio UAC 2.0 y actualización de firmware mediante DFU

- **Amplificador de altavoz integrado**: Permite alimentar altavoces de 10 W y 4 ohmios mediante un conector JST, con salida de auriculares AUX de 3,5 mm

- **Compatibilidad con XIAO ESP32S3**: El módulo presoldado añade Wi-Fi/Bluetooth, con buses I2S e I2C conectados directamente al XVF3800 para el control inalámbrico y la transmisión de audio

- **Flexibilidad del firmware**: Dos variantes de firmware USB (2 y 6 canales), firmware I2S, actualización DFU mediante dfu-util y persistencia de la configuración entre ciclos de alimentación

- **SDK de Python**: Formato de grabación, volumen, parámetros de algoritmos y enrutamiento de canales ajustables mediante Python


## Componentes principales 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main.jpg" alt="pir" width={800} height="auto" /></p>


### Placa principal

| Componente / Característica | Descripción |
|--------------------|------------|
| **Procesador de audio principal** | XMOS XVF3800 (firmware v3.2.1), gestiona todo el procesamiento digital de audio, incluidos AEC, formación de haces, DoA y supresión de ruido |
| **Códec de audio** | TLV320AIC3104, gestiona la conversión de audio y la salida DAC |
| **Interfaz FPC de la matriz de micrófonos** | Conector FPC de 24 pines con pestaña de bloqueo, compatible con matrices de hasta 8 micrófonos y 2 líneas GPIO |
| **Puerto USB-C** | Audio UAC 2.0, actualización de firmware mediante DFU y alimentación |
| **Puerto PH2.0** | Conector con pestaña de bloqueo; ofrece la misma compatibilidad con audio UAC 2.0 y DFU que el puerto USB-C |
| **Conector AUX de 3,5 mm** | Salida lateral de auriculares alimentada por el DAC integrado |
| **Conector JST para altavoz** | Conector de montaje vertical que alimenta altavoces de hasta 10 W a 4 Ω; se conserva una almohadilla de soldadura para la conexión directa del altavoz |
| **Terminal de alimentación externa** | Suministra 12 V a todo el sistema y admite cargas de altavoz de 10 W (prioridad P1) |
| **Botón RST** | Reinicio por hardware del XVF3800 |
| **Botón SafeMode (arranque)** | Mantenlo pulsado durante el encendido para entrar en modo seguro y recuperar el firmware |
| **LED PWR** | Indicador verde de encendido |
| **Almohadilla de depuración** | Almohadilla reservada para XMOS XTAG4 (no soldada de fábrica) |
| **Conectores de pines de E/S del XMOS 3800** | Conectores de pines y almohadillas accesibles para I2C, I2S, 5V/GND, pines de altavoz y las E/S restantes del XVF3800 |
| **Orificios de montaje** | 4 orificios de montaje M3 |
| **XIAO ESP32S3** | Permite soldar un XIAO ESP32S3 cuando se utiliza como dispositivo anfitrión |
| **GPIO del XIAO ESP32S3** | Los GPIO restantes pueden utilizarse para ampliar las E/S y los periféricos |

### Placa de matriz circular 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Característica | Descripción |
|--------------------|------------|
| **Micrófonos** | 4 micrófonos PDM MEMS con una separación de 44 mm dispuestos en círculo |
| **Patrón de captación** | Captura de audio omnidireccional de 360° |
| **Interfaz** | Conector FPC a la placa principal |
| **Montaje** | 3 orificios de montaje M3 para fijación a una carcasa o cubierta |




### Placa de matriz lineal

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Característica | Descripción |
|--------------------|------------|
| **Micrófonos** | 4 micrófonos PDM MEMS con una separación de 33 mm dispuestos en línea |
| **Patrón de captación** | Patrón de captación frontal de aproximadamente 180°, con supresión del sonido posterior |
| **Interfaz** | Conector FPC; el cable puede dirigirse por el lateral o la parte posterior |
| **Montaje** | 2 orificios de montaje M3 |


### Compatibilidad con XIAO ESP32S3 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>


La placa principal de reSpeaker Flex incluye una huella dedicada para soldar un módulo Seeed Studio XIAO ESP32S3, lo que añade conectividad Wi-Fi y Bluetooth a la cadena de procesamiento de audio del XVF3800. Los SKU que incluyen XIAO (-C4-1 y -L4-1) se suministran con este módulo preinstalado; los SKU básicos (-C4-0 y -L4-0) dejan la huella sin ocupar.
Cuando el XIAO está instalado, se establecen las siguientes conexiones entre este y el XVF3800:

- **Bus I2S** — bus dual (reproducción y grabación) con BCLK, MCLK y LRCLK compartidos para la transmisión de audio en ambas direcciones
- **Bus I2C** — para leer y escribir los parámetros de configuración del XVF3800 desde el XIAO
- **Línea RST** — el XIAO puede activar un reinicio por hardware del XVF3800 mediante un pin de E/S dedicado
- **E/S restantes del XIAO** — accesibles mediante conectores de pines y almohadillas etiquetados para ampliaciones del usuario

### Puertos USB tipo C

El reSpeaker Flex con XIAO ESP32S3 cuenta con dos puertos USB tipo C, cada uno con una función diferente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/respeaker_flex_usb_c_ports.png" alt="reSpeaker Flex USB Type-C Ports" width={600} height="auto" /></p>

| Puerto USB tipo C | Descripción |
| --- | --- |
| **Puerto USB-C Flex** | Se utiliza para la transmisión de audio USB, las actualizaciones de firmware de reSpeaker Flex y la configuración de parámetros de audio. |
| **Puerto USB-C ESP32** | Se utiliza para cargar programas en el XIAO ESP32S3 y para la depuración serie. |

:::note

Para utilizar el reSpeaker Flex como dispositivo de audio USB, conéctalo al **puerto USB-C Flex** y asegúrate de que el reSpeaker Flex esté ejecutando el [firmware USB](https://wiki.seeedstudio.com/es/respeaker_flex_introduction/#actualizar-firmware).

:::

### Conector de pines 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>


### Cable FPC de 24 pines 

La interfaz FPC de la matriz de micrófonos es un conector de 24 pines con paso de 0,5 mm y pestaña de bloqueo, y el cable plano FPC de 20 cm incluido en la caja está diseñado para este conector.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| Pin | Nombre de la señal | Tipo | Descripción de la función | Notas |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | Alimentación | Alimentación de los micrófonos | Alimentación de 3,3 V |
| 2 | MIC_VDD | Alimentación | Alimentación de los micrófonos | Pin doble para mejorar la estabilidad de la alimentación |
| 3 | GND | GND | Tierra de retorno de alimentación | GND de alimentación |
| 4 | MIC_CLK | Salida | Señal de reloj global | Señal principal, 2–4 MHz |
| 5 | GND | GND | Tierra de blindaje del reloj | Tierra dedicada para el reloj |
| 6 | MIC_D1 | Entrada | Línea de datos 1 | Micrófono CH1 |
| 7 | GND | GND | Tierra de aislamiento de D1 | |
| 8 | MIC_D2 | Entrada | Línea de datos 2 | Micrófono CH2 |
| 9 | GND | GND | Tierra de aislamiento de D2 | |
| 10 | MIC_D3 | Entrada | Línea de datos 3 | Micrófono CH3 |
| 11 | GND | GND | Tierra de aislamiento de D3 | |
| 12 | MIC_D4 | Entrada | Línea de datos 4 | Micrófono CH4 |
| 13 | GND | GND | Tierra de aislamiento de D4 | |
| 14 | MIC_D5 | Entrada | Línea de datos 5 | Micrófono CH5 |
| 15 | GND | GND | Tierra de aislamiento de D5 | |
| 16 | MIC_D6 | Entrada | Línea de datos 6 | Micrófono CH6 |
| 17 | GND | GND | Tierra de aislamiento de D6 | |
| 18 | MIC_D7 | Entrada | Línea de datos 7 | Micrófono CH7 |
| 19 | GND | GND | Tierra de aislamiento de D7 | |
| 20 | MIC_D8 | Entrada | Línea de datos 8 | Micrófono CH8 |
| 21 | GND | GND | Tierra de aislamiento de D8 | |
| 22 | GPIO_1 | E/S | Entrada/salida de propósito general | Función de expansión |
| 23 | GPIO_2 | E/S | Entrada/salida de propósito general | Función de expansión |
| 24 | GND | GND | Tierra de blindaje de GPIO | Absorbe el ruido de GPIO |

## Introducción

:::note
Para garantizar una captación de voz óptima y el correcto funcionamiento de los algoritmos de audio, asegúrate de que el puerto del micrófono (entrada de micrófono / orificio de sonido) situado en la parte posterior del dispositivo esté orientado hacia la fuente de sonido. El puerto del micrófono se encuentra en el lado donde está impreso el logotipo de Seeed Studio. 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

### Preparación del hardware 

- Cable USB tipo C 
- Ordenador anfitrión o Raspberry Pi 


### Flashear el firmware I2S 

Para usar reSpeaker Flex con XIAO ESP32S3, asegúrate de que el firmware de reSpeaker Flex sea la versión `I2S`. Consulta la sección de flasheo de firmware para instalar la versión más reciente del firmware `I2S`. Visita la [sección](https://wiki.seeedstudio.com/es/respeaker_flex_introduction/#actualizar-firmware)


:::note
Normalmente, reSpeaker Flex con XIAO ESP32S3 viene de fábrica con el firmware configurado para la versión I2S.
:::

## Preparación del software

### Instalar Arduino IDE

Descarga e instala la versión estable de Arduino IDE correspondiente a tu sistema operativo

 <div className="download_arduino_container" style={{ textAlign: 'center' }}>
  <a
    className="download_arduino_item"
    href="https://www.arduino.cc/en/software"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: 'none', color: '#FFFFFF', fontSize: '1.25rem' }}
  >
    <strong>Descargar Arduino IDE</strong>
  </a>
</div>

<br />

#### Instalar Arduino-ESP32

Para iniciar el proceso de instalación mediante el gestor de placas, sigue estos pasos:

- Instala la versión oficial actual de Arduino IDE, 1.8 o posterior. La versión actual está disponible en el sitio web de [arduino.cc](https://www.arduino.cc/en/Main/Software).

- Inicia Arduino y abre la ventana `Settings`.

- Introduce uno de los enlaces de versiones anteriores en el campo Additional Board Manager URLs. Puedes añadir varias URL separándolas con comas.

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- Abre `Boards Manager` desde la barra lateral, busca `ESP32` y haz clic en `INSTALL`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- Reinicia Arduino IDE.

### Biblioteca de apoyo 

:::note
Instala la [biblioteca Arduino Audio Tools](https://github.com/pschatzmann/arduino-audio-tools) para ejecutar los ejemplos proporcionados.
:::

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


