---
description: El reSpeaker XVF3800 USB 4-Mic Array es una matriz circular profesional de micrófonos con AEC, formación de haces, supresión de ruido y captura de voz de 360°. Combinado con el XIAO ESP32S3, permite un control por voz avanzado para dispositivos inteligentes, robótica y aplicaciones IoT. Descubre una integración fluida y la flexibilidad de sus dos modos.
title: Primeros pasos con reSpeaker XVF3800 USB Mic Array con XIAO ESP32S3
keywords:
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_xiao_getting_started
sku: 114993700
last_update:
  date: 8/20/2025
  author: Kasun Thushara
createdAt: '2025-07-16'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/es/respeaker_xvf3800_xiao_getting_started/
---

# Matriz USB de 4 micrófonos reSpeaker XVF3800 con XIAO ESP32S3

## Descripción general

**El reSpeaker XVF3800 USB 4-Mic Array** es una matriz circular profesional de 4 micrófonos basada en el XMOS XVF3800. Cuenta con AEC, AGC, DoA, formación de haces, VAD, supresión de ruido, eliminación de reverberación y captura de voz de 360° (hasta 5 metros). También admite dos modos de funcionamiento, lo que lo hace ideal para aplicaciones de voz avanzadas. Al combinarlo con el XIAO ESP32S3, el control del reSpeaker XVF3800 USB se vuelve aún más potente y abre un sinfín de posibilidades.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
      <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
    </a>
</div>

## Características

- **Actualización del chip** :De XVF3000 a XVF3800

- **Matriz de cuatro micrófonos** :4 micrófonos de alto rendimiento dispuestos en círculo para capturar voz de campo lejano en 360° hasta 5 metros

- **Procesamiento de audio avanzado** :Impulsado por XVF3800 con AEC, formación de múltiples haces, eliminación de reverberación, detección de DoA, supresión dinámica de ruido y rango de AGC de 60 dB

- **Número de serie único del dispositivo** :El SN integrado permite implementaciones con varios dispositivos y una gestión avanzada de estos

- **Dos modos de funcionamiento** :Modo USB de conexión inmediata para conectarse al instante a un PC y modo INT-Device (I2S) para integrarse con sistemas embebidos; configurables mediante comandos USB o I2C al cambiar el firmware correspondiente

- **Compatible con código abierto** :Funciona con anfitriones USB (Windows, macOS, Raspberry Pi OS) y anfitriones I2S (XIAO Serie, ESP32, Arduino).

- **Indicadores visuales** :Los LED RGB programables y los indicadores de estado muestran el estado del dispositivo y la actividad de voz

- **Calidad de audio igual o superior** :en comparación con el modelo anterior

## Primeros pasos (firmware I2S frente a USB)

De forma predeterminada, la matriz USB de 4 micrófonos reSpeaker XVF3800 con XIAO ESP32S3 utiliza el **firmware I2S**. En el modo I2S **NO** se detecta como **dispositivo USB**.

Puedes cambiar entre los modos I2S y USB instalando el firmware correspondiente. Utiliza el modo seguro para conectar el dispositivo como dispositivo USB y flashear el firmware, ya sea para actualizarlo o para cambiar de modo.

:::note

Para garantizar una captación de voz óptima y el correcto funcionamiento de los algoritmos de audio, asegúrate de que el puerto del micrófono (entrada del micrófono / orificio de sonido) situado en la parte posterior del dispositivo esté orientado hacia la fuente de sonido. El puerto del micrófono se encuentra en el lado que lleva impreso el logotipo de Seeed Studio. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

### Flashear el firmware I2S

Para utilizar el reSpeaker XVF3800 con XIAO ESP32S3, asegúrate de que el firmware del reSpeaker XVF3800 sea la versión I2S y actualízalo a la versión más reciente.
Consulta esta [sección](https://wiki.seeedstudio.com/es/respeaker_xvf3800_introduction/#actualizar-firmware).

:::note
Para trabajar con el XIAO ESP32S3, debes flashear el firmware I2S. Sin embargo, el firmware I2S no admite USB DFU (el dispositivo no se detecta como dispositivo USB). Cambia al modo seguro, ya que admite tanto USB DFU como I2C DFU. Para obtener más información, consulta esta [sección](https://wiki.seeedstudio.com/es/respeaker_xvf3800_introduction/#modo-seguro).
:::

## Descripción general del hardware

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### Componentes principales

| **Componente / Característica**       | **Descripción**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Procesador de audio principal**      | **XMOS XVF3800**, se encarga del procesamiento de audio, incluidos AEC, formación de haces, supresión de ruido, etc.       |
| **Matriz de micrófonos**          | **Cuatro micrófonos PDM MEMS** dispuestos en círculo, compatibles con **captura de voz de campo lejano en 360° (5 m)**. |
| **Códec de audio**               | **TLV320AIC3104**, se encarga de la conversión y salida de audio.                                              |
| **LED RGB**                  | **12 LED RGB WS2812** direccionables individualmente para proporcionar indicaciones visuales (p. ej., estado, actividad de voz). |
| **Botón de silencio**               | Púlsalo para **silenciar o activar** la entrada del micrófono.                                                       |
| **LED indicador de silencio**        | Se ilumina (normalmente en rojo) para indicar que el audio está silenciado.                                               |
| **Botón de reinicio**              | Reinicio por hardware de la placa o del sistema.                                                                 |
| **Puerto USB tipo C**           | Se utiliza tanto para **alimentación como para datos** (compatible con USB Audio Class 2.0).                                    |
| **Conector AUX de 3,5 mm para auriculares**  | Salida de audio para auriculares o altavoces activos.                                                      |
| **Conector de altavoz**         | **Interfaz JST para altavoces**, compatible con **altavoces amplificados de 5 W**.                                       |
| **Contactos de depuración**                | Acceso de depuración para **XTAG4** u otros programadores.                                                     |
| **Conectores I2C e I2S**         | Conectores accesibles para la **comunicación I2C e I2S** con dispositivos externos.                             |
| **Contactos de E/S sin usar (XIAO)**     | Contactos de soldadura de E/S adicionales conectados al módulo XIAO.                                                 |
| **Comunicación I2S e I2C**   | Permite la conexión a anfitriones externos como Raspberry Pi, PC, etc., mediante estos protocolos.             |
| **Modos USB e INT-Device**    | Funcionamiento de doble modo: USB de conexión inmediata o modo de dispositivo interno INT mediante I2S.                          |
| **Número de serie único**      | **SN del dispositivo** integrado para identificación y gestión de varios dispositivos.                               |
| **Compatibilidad con código abierto** | Funciona con **Arduino, Raspberry Pi, PC/Mac** y es compatible con **XIAO Serie**.                   |
| **Funciones de audio avanzadas**   | AEC, formación de haces, eliminación de reverberación, **detección de DoA**, supresión de ruido basada en DNN y AGC de 60 dB.         |
| **Indicadores visuales**           | El estado del dispositivo y la actividad de audio se muestran mediante **patrones de LED RGB** e **indicadores de estado**.            |
| **Calidad de audio**             | Igual o superior a la de los **diseños anteriores basados en XVF3000**.                                         |

### Compatibilidad con XIAO ESP32S3

- Entrada/salida I2S estéreo con múltiples opciones de salida; interfaz I2C para configurar y gestionar los parámetros del XVF3800.
- Reinicio del XIAO mediante un pin de E/S
- Interfaz y contactos de soldadura

### Puertos USB tipo C

El reSpeaker XVF3800 con XIAO ESP32S3 cuenta con dos puertos USB tipo C, cada uno con una función diferente.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_usb_c_ports.png" alt="reSpeaker XVF3800 USB Type-C Ports" width={600} height="auto" /></p>

| Puerto USB tipo C | Descripción |
| --- | --- |
| **Puerto USB-C del XVF3800** | Se utiliza para la transmisión de audio USB, las actualizaciones del firmware del XVF3800 y la configuración de parámetros de audio. |
| **Puerto USB-C del ESP32** | Se utiliza para cargar programas en el XIAO ESP32S3 y para la depuración serie. |

:::note

Para utilizar el reSpeaker XVF3800 como dispositivo de audio USB, conéctalo al **puerto USB-C del XVF3800** y asegúrate de que el XVF3800 esté ejecutando el [firmware USB](https://wiki.seeedstudio.com/es/respeaker_xvf3800_introduction/#actualizar-firmware).

:::

### Distribución de pines

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

### Antena Wi-Fi integrada

Al utilizar el XIAO ESP32S3, no se necesita una antena externa: basta con conectar las ranuras de antena para utilizar la antena integrada en la PCB.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="pir" width={600} height="auto" /></p>

### Descripción general de GPIO

El reSpeaker XVF3800 ofrece 3 pines de entrada (GPI) y 5 pines de salida (GPO) para control externo. Puedes utilizarlos para leer el estado de los botones o controlar componentes de hardware como el LED de silencio, el amplificador o los LED.

| **Nombre del pin** | **Dirección** | **Función**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | Entrada (RO)    | Estado del botón de silencio (alto cuando está suelto)              |
| X1D13        | Entrada (RO)    | Flotante                                             |
| X1D34        | Entrada (RO)    | Flotante                                             |
| X0D11        | Salida (RW)   | Flotante                                             |
| X0D30        | Salida (RW)   | Control del LED de silencio y del silenciamiento del micrófono (alto = silencio)            |
| X0D31        | Salida (RW)   | Activación del amplificador (bajo = activado)                     |
| X0D33        | Salida (RW)   | Control de alimentación de los LED WS2812 (alto = encendido)                 |
| X0D39        | Salida (RW)   | Flotante                                             |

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
