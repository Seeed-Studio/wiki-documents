---
description: reSpeaker Flex es un potente sistema de voz modular equipado con XMOS XVF3800, con matrices intercambiables de 4 micrófonos circulares y lineales para una captura de audio precisa de 360° o direccional, ideal para robótica y dispositivos inteligentes.
title: Primeros pasos con reSpeaker Flex
keywords:
  - reSpeaker flex
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg
slug: /respeaker_flex_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 03/26/2026
  author: Kasun Thushara
createdAt: '2026-03-26'
updatedAt: '2026-11-03'
url: https://wiki.seeedstudio.com/es/respeaker_flex_introduction/
---
# Primeros pasos con reSpeaker Flex

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex-banner.jpg" alt="pir" width={800} height="auto" /></p>

reSpeaker Flex es un sistema modular de procesamiento de voz de arquitectura dividida, basado en el procesador XMOS XVF3800 y diseñado específicamente para robots y terminales de interacción inteligente. A diferencia de las matrices de micrófonos convencionales todo en uno, Flex separa la placa de procesamiento principal de la placa de la matriz de micrófonos. Ambas se conectan mediante un cable plano FPC flexible, lo que permite integrar la matriz en cualquier posición física dentro de la carcasa de un producto y mantener los componentes electrónicos de procesamiento en otro lugar.
El sistema admite dos configuraciones intercambiables de matrices de micrófonos: una **matriz circular de 4 micrófonos** para captura omnidireccional de 360° y una **matriz lineal de 4 micrófonos** para captura direccional frontal con supresión posterior. Ambas placas se conectan a la misma placa principal mediante una interfaz FPC estandarizada de 24 pines, y el sistema funciona en modo USB (UAC 2.0 de conexión inmediata) o I2S para su integración en sistemas embebidos. Se puede soldar un módulo XIAO ESP32S3 opcional a la placa principal para añadir conectividad inalámbrica y ampliar las opciones de control.

### Serie de micrófonos circulares

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Circular </th>
    <th>reSpeaker Flex XVF3800 Circular con XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-p-6737.html" target="_blank">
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

### Serie de micrófonos lineales

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 Linear</th>
    <th>reSpeaker Flex XVF3800 Linear con XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-p-6738.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## Características

- **Diseño modular dividido**: la placa principal y la placa de la matriz de micrófonos están separadas físicamente y conectadas mediante un cable plano FPC para facilitar su colocación en el chasis de cualquier producto

- **Opciones de configuración de micrófonos**: permite alternar entre una matriz circular de 4 micrófonos (captura de 360°, separación de 44 mm) y una matriz lineal de 4 micrófonos (directividad frontal de 180°, separación de 33 mm) con la misma placa principal

- **Procesamiento de audio XMOS XVF3800**: conjunto completo de funciones de AEC, AGC, DoA, formación de haces multicanal, VAD, supresión de ruido y eliminación de reverberación

- **Dos modos de funcionamiento**: USB UAC 2.0 para conexión inmediata a PC y SBC; modo I2S para integración directa en sistemas embebidos

- **Conectividad USB dual**: tanto el puerto USB-C como el puerto PH2.0 con bloqueo admiten audio UAC 2.0 y actualización de firmware mediante DFU

- **Compatibilidad con XIAO ESP32S3 (opcional)**: el módulo soldable añade Wi-Fi/Bluetooth, con buses I2S e I2C conectados directamente al XVF3800 para control inalámbrico y transmisión de audio

- **Flexibilidad de firmware**: dos variantes de firmware USB (2 y 6 canales), firmware I2S, actualización DFU mediante dfu-util y conservación de la configuración entre ciclos de alimentación

- **SDK de Python**: formato de grabación, volumen, parámetros de algoritmos y enrutamiento de canales ajustables mediante Python

- **Amplificador de altavoz integrado**: permite conectar altavoces de 10 W y 4 ohmios mediante un conector JST, con salida AUX de 3,5 mm para auriculares

:::note
Cuando la toma de audio de 3,5 mm y el altavoz están conectados al mismo tiempo, el audio solo se reproduce a través de la toma de 3,5 mm
:::

## Componentes principales

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main_noxiao.jpg" alt="pir" width={800} height="auto" /></p>

### Placa principal

| Componente / Característica | Descripción |
|--------------------|------------|
| **Procesador de audio principal** | XMOS XVF3800 (firmware v3.2.1), gestiona todo el procesamiento digital de audio, incluidos AEC, formación de haces, DoA y supresión de ruido |
| **Códec de audio** | TLV320AIC3104, gestiona la conversión de audio y la salida DAC |
| **Amplificador** |TPA3139D2  , amplificador de clase D |
| **Interfaz FPC de la matriz de micrófonos** | Conector FPC de 24 pines con pestaña de bloqueo, compatible con matrices de hasta 8 micrófonos y 2 líneas GPIO |
| **Puerto USB-C** | Audio UAC 2.0, actualización de firmware mediante DFU y alimentación |
| **Puerto PH2.0** | Conector con pestaña de bloqueo; ofrece la misma compatibilidad con audio UAC 2.0 y DFU que el puerto USB-C |
| **Toma AUX de 3,5 mm** | Salida lateral para auriculares alimentada por el DAC integrado |
| **Conector JST para altavoz** | Conector de montaje vertical que alimenta altavoces de hasta 10 W a 4 Ω; incluye una almohadilla de soldadura para la conexión directa de un altavoz |
| **Terminal de alimentación externa** | Suministra 12 V a todo el sistema y admite cargas de altavoz de 10 W (prioridad P1) |
| **Botón RST** | Reinicio por hardware del XVF3800 |
| **Botón SafeMode (arranque)** | Mantener pulsado durante el encendido para entrar en modo seguro y recuperar el firmware |
| **LED PWR** | Indicador verde de encendido |
| **Almohadilla de depuración** | Almohadilla reservada para XMOS XTAG4 (no soldada de fábrica) |
| **Conectores de pines de E/S del XMOS 3800** | Conectores de pines y almohadillas accesibles para I2C, I2S, 5V/GND, pines de altavoz y las E/S restantes del XVF3800 |
| **Orificios de montaje** | 4 orificios de montaje M3 |
| **XIAO ESP32S3** | Permite soldar un XIAO ESP32S3 cuando se utiliza como dispositivo anfitrión |
| **GPIO del XIAO ESP32S3** | Los GPIO restantes se pueden utilizar para ampliar las E/S y conectar periféricos |

### Placa de matriz circular

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Característica | Descripción |
|--------------------|------------|
| **Micrófonos** | 4 micrófonos PDM MEMS con una separación de 44 mm dispuestos en forma circular |
| **Patrón de captación** | Captura de audio omnidireccional de 360° |
| **Interfaz** | Conector FPC a la placa principal |
| **Montaje** | 3 orificios de montaje M3 para fijación a una carcasa o alojamiento |

### Placa de matriz lineal

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| Componente / Característica | Descripción |
|--------------------|------------|
| **Micrófonos** | 4 micrófonos PDM MEMS con una separación de 33 mm dispuestos en línea |
| **Interfaz** | Conector FPC; el cable se puede pasar por el lateral o por la parte posterior |
| **Montaje** | 2 orificios de montaje M3 |




### Compatibilidad con XIAO ESP32S3

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>

La placa principal de reSpeaker Flex incluye una huella dedicada para soldar un módulo Seeed Studio XIAO ESP32S3, lo que permite añadir conectividad Wi-Fi y Bluetooth a la cadena de procesamiento de audio del XVF3800. Los SKU que incluyen XIAO (-C4-1 y -L4-1) se suministran con este módulo preinstalado; los SKU básicos (-C4-0 y -L4-0) dejan la huella sin ocupar.
Cuando el XIAO está instalado, se establecen las siguientes conexiones entre este y el XVF3800:

- **Bus I2S** — bus dual (reproducción y grabación) con BCLK, MCLK y LRCLK compartidos para la transmisión de audio en ambas direcciones
- **Bus I2C** — para leer y escribir los parámetros de configuración del XVF3800 desde el XIAO
- **Línea RST** — el XIAO puede activar un reinicio por hardware del XVF3800 mediante un pin de E/S dedicado
- **E/S restantes del XIAO** — accesibles mediante conectores de pines y almohadillas etiquetados para ampliaciones del usuario

### Conector de pines

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>

### Cable FPC de 24 pines

La interfaz FPC de la matriz de micrófonos es un conector de 24 pines con paso de 0,5 mm y pestaña de bloqueo, y el cable plano FPC de 20 cm incluido en la caja está diseñado para este conector.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| Pin | Nombre de la señal | Tipo | Descripción de la función | Notas |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | Alimentación | Alimentación del micrófono | Alimentación de 3,3 V |
| 2 | MIC_VDD | Alimentación | Alimentación del micrófono | Pin doble para mejorar la estabilidad de la alimentación |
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

## Primeros pasos

### Preparación del hardware

- Cable USB tipo C
- Ordenador anfitrión o Raspberry Pi

### Preparación del software

### Uso inmediato

:::note
Para garantizar una captación de voz óptima y el funcionamiento correcto de los algoritmos de audio, asegúrate de que la abertura del micrófono en la parte posterior del dispositivo esté orientada hacia la fuente de sonido. La abertura del micrófono se encuentra en el lado que lleva impreso el logotipo de Seeed Studio. 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

#### Reinicio

Al pulsar el botón de reinicio (RST) del reSpeaker Flex, se realiza un reinicio por hardware: el chip se reinicia y el sistema vuelve a inicializarse desde el principio, como si se apagara y encendiera por completo.

#### Conexión del altavoz

El reSpeaker Flex dispone de dos interfaces de salida de audio:

- **Conector JST para altavoz:** Para conectar un altavoz pasivo.
- **Salida de audio de 3,5 mm:** Para conectar auriculares o altavoces activos.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/speaker-connection .jpg" alt="pir" width={600} height="auto" /></p>

:::note

**Cómo usar la cancelación de eco acústico (AEC)**

Para usar AEC, recomendamos conectar el altavoz al conector JST integrado o a la salida de audio de 3,5 mm. Envía el audio de reproducción al reSpeaker Flex mediante USB o I2S, según el firmware utilizado.

Con esta configuración, el reSpeaker Flex utiliza el audio de reproducción como señal de referencia de AEC para reducir los ecos acústicos captados por los micrófonos. **No se requiere ninguna conexión adicional para la señal de referencia.**

:::

#### Conexión FPC

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-orientation.png" alt="pir" width={600} height="auto" /></p>

Antes de conectar el cable FPC, identifica el lado de los contactos y el lado del refuerzo. Al insertar el cable en el conector MIC, asegúrate de que los contactos expuestos estén orientados hacia los contactos metálicos del interior del conector y de que el lado del refuerzo quede hacia fuera.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-connection.png" alt="pir" width={600} height="auto" /></p>

Para conectar el cable FPC, desconecta primero la alimentación. Levanta con cuidado la pestaña de bloqueo del conector MIC, inserta el cable con la orientación correcta y asegúrate de que esté completamente insertado antes de cerrar la pestaña.

Para desconectar el cable FPC, desconecta primero la alimentación. Levanta con cuidado la pestaña de bloqueo del conector MIC. Una vez que la pestaña esté completamente abierta, extrae el cable con cuidado y en línea recta, sin aplicar demasiada fuerza.

:::note

Para evitar daños en el cable FPC o en el conector, observa las siguientes precauciones:
- **Evita doblarlo en exceso**: Evita las curvas pronunciadas, los dobleces repetidos y los tirones excesivos del cable FPC, especialmente cerca del conector.
- **Manipula la pestaña de bloqueo con cuidado**: Abre siempre la pestaña de bloqueo antes de insertar o retirar el cable. No fuerces la inserción ni la extracción del cable mientras la pestaña esté cerrada.

:::

#### Modo seguro

El **modo seguro** es un modo especial de recuperación del **reSpeaker Flex** que permite flashear firmware mediante **USB DFU** o I2C para dispositivos como el **ESP32**.

Si has flasheado previamente el **firmware I2S** y quieres volver al **firmware USB**, puedes entrar en **modo seguro** y volver a flashear el firmware USB mediante **USB DFU**.

:::note

- Firmware USB
  - Solo admite USB DFU.
  - Puedes actualizar el dispositivo mediante una conexión USB.
  - No admite I2C DFU.
- Firmware I2S
  - Admite I2C DFU.
  - Permite actualizar el firmware mediante la interfaz I2C.
  - No admite USB DFU.
- Firmware del modo seguro
  - Se almacena en la partición de fábrica.
  - Admite tanto USB DFU como I2C DFU.
  - Es el firmware de recuperación más flexible.

:::

**Usa el modo seguro en las siguientes situaciones**

- El firmware **no funciona correctamente** (por ejemplo, **no se detecta el USB**).
- Necesitas **volver a flashear un firmware nuevo**, pero el firmware actual **no responde**.
- Has **flasheado accidentalmente el firmware incorrecto** y quieres recuperar el dispositivo.

 **Cómo entrar en modo seguro**

- **Apaga** el dispositivo por completo.
- **Mantén pulsado el botón Boot**.
- Mientras mantienes pulsado el **botón Boot, vuelve a conectar la alimentación.**
Usa la herramienta de línea de comandos DFU util para comprobar las particiones DFU; consulta la sección **Instalar DFU Util** a continuación para obtener más información.

### Actualizar el firmware

Hay tres versiones de firmware disponibles en el repositorio oficial de GitHub. Puedes elegir y flashear el firmware adecuado según los requisitos de tu aplicación. Para obtener más información y acceder a las descargas, consulta el [enlace](https://github.com/respeaker/reSpeaker_Flex) de GitHub.

:::note
Ten en cuenta que debes descargar el repositorio completo.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

El firmware USB está diseñado para utilizarse con sistemas operativos anfitriones como **Windows, Linux y macOS** cuando se comunican a través de la interfaz de hardware USB.
Puedes consultar estos archivos de firmware en este enlace

| Firmware                         | Canales | Notas                                                   |
|----------------------------------|----------|---------------------------------------------------------|
| respeaker_flex_ua-io16-6ch-cir.bin | 6 canales | 16 kHz, 6 canales con matriz circular de micrófonos             |
| respeaker_flex_ua-io16-6ch-lin.bin | 6 canales | 16 kHz, 6 canales con matriz lineal de micrófonos               |
| respeaker_flex_ua-io16-cir.bin     | 2 canales | 16 kHz, salida de 2 canales con matriz circular de micrófonos          |
| respeaker_flex_ua-io16-lin.bin     | 2 canales | 16 kHz, salida de 2 canales con matriz lineal de micrófonos            |
| respeaker_flex_ua-io48-cir.bin     | 2 canales | 48 kHz, salida de 2 canales con matriz circular de micrófonos          |
| respeaker_flex_ua-io48-lin.bin     | 2 canales | 48 kHz, salida de 2 canales con matriz lineal de micrófonos            |

Conecta el reSpeaker Flex a tu PC mediante el cable USB. Ten en cuenta que debes usar el puerto USB-C de XMOS (cerca del botón RST) para flashear el firmware de XMOS.

</TabItem>

 <TabItem value="I2S" label="I2S">

El firmware I2S está diseñado para utilizarse cuando el dispositivo está conectado a un microcontrolador anfitrión como el XIAO ESP32S3. En esta configuración, los datos de voz se transmiten mediante el protocolo I2S. El archivo de firmware **respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin** está disponible aquí. Este firmware admite audio de 2 canales con una profundidad de 32 bits y una frecuencia de muestreo de 16 kHz.

| Firmware                                      | Canales | Notas                                                     |
|-----------------------------------------------|----------|-----------------------------------------------------------|
| respeaker_flex_inthost-lr16-cir-i2c.bin      | 2 canales | 16 kHz, salida estéreo, matriz circular de micrófonos   |
| respeaker_flex_inthost-lr16-lin-i2c.bin      | 2 canales | 16 kHz, salida estéreo, matriz lineal de micrófonos|
| respeaker_flex_inthost-lr48-cir-i2c.bin      | 2 canales | 48 kHz, salida estéreo, matriz circular de micrófonos|
| respeaker_flex_inthost-lr48-lin-i2c.bin      | 2 canales | 48 kHz, salida estéreo, matriz lineal de micrófonos|

Conecta el reSpeaker Flex a tu PC mediante el cable USB. Ten en cuenta que debes usar el puerto USB-C de XMOS (cerca del botón RST) para flashear el firmware de XMOS.

</TabItem>
</Tabs>

### Instalar DFU Util

`dfu-util` es una herramienta de línea de comandos para actualizar el firmware de dispositivos mediante USB.

<Tabs>
<TabItem value="windows" label="Windows">

- Descarga `dfu-util-0.11-binaries.tar.xz` y extráelo, por ejemplo, en `D:\dfu-util-0.11-binaries\win64\`  
  [Enlace de descarga](http://dfu-util.sourceforge.net/)

- Añade la ruta de `dfu-util.exe` a la variable `Path` del sistema:  
  `My Computer > Properties > Advanced > Environment Variables > Path`

- Abre **Command Prompt** (`cmd`) y verifica la instalación:

```bash
dfu-util -V
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image.png" alt="pir" width={600} height="auto"/></p>

- Conecta el reSpeaker Flex y comprueba que se detecte el dispositivo:

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> Si aparece:  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> Continúa con el paso de instalación del controlador que se indica a continuación.

- Instala [Zadig](https://zadig.akeo.ie/)  
  - Abre Zadig → `Options > List All Devices`  
  - Selecciona `reSpeaker XVF3800 Flex`  
  - Instala el controlador **WinUSB**  
  - Apaga y vuelve a encender el dispositivo  
  - Ejecuta `dfu-util -l` de nuevo para confirmar que se detecta.

</TabItem>

 <TabItem value="macos" label="macOS">

- Instala dfu-util con Homebrew:

```bash
brew install dfu-util
```

- Comprueba si se detecta el dispositivo:

```bash
dfu-util -l
```

**Salida esperada:**

```
dfu-util -l
dfu-util 0.11

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2021 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

</TabItem>

<TabItem value="linux" label="Linux">

- Instala dfu-util:

```bash
sudo apt install dfu-util
```

- Conecta el XVF3800 y comprueba que se detecta:

```bash
sudo dfu-util -l
```

**Salida esperada:**

```bash
pi@raspberrypi:~ $ sudo dfu-util -l
dfu-util 0.9

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2016 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

  </TabItem>
</Tabs>

### Flashear el firmware

Descarga aquí el repositorio completo del firmware desde GitHub: reSpeaker Flex XVF 3800

- Ejecuta el siguiente comando para flashear el firmware

  - dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

- En Linux, ejecútalo con sudo

  - sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

## Grabar y reproducir con el firmware USB

<Tabs>
<TabItem value="windows" label="Windows">

### Configurar Audacity (Windows)

1. Abre **Audacity**
2. Ve a **Audio Setup > Audio Settings**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting.png" alt="pir" width={600} height="auto" /></p>

3. Configura:
   - **Host**: `Windows WASAPI`
   - **Recording Device**: `reSpeaker XVF3800 Flex`
   - **Channels**: `2 (Stereo)`
   - **Sample Rate**: `16000 Hz` (tanto para **Project** como para **Default Sample Rate**)
   - **Sample Format**: `16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting_2.png" alt="pir" width={600} height="auto" /></p>

1. Haz clic en **OK**
2. ¡Ya puedes empezar a grabar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### Configurar Audacity (macOS)

1. Abre **Audacity**
2. Ve a **Audio Setup** y selecciona **reSpeaker 3800 Flex** como **Recording Device**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. Ve a **Audio Setting** y configura:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**: `reSpeaker 3800 Flex`
- **Channels**: `2 (Stereo)`
- **Sample Rate**: `16000 Hz` (tanto para **Project** como para **Default Sample Rate**)
- **Sample Format**: `16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac4.png" alt="pir" width={600} height="auto"/></p>

4. Haz clic en **OK**
5. ¡Listo para grabar!

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac5.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="linux" label="Raspberry Pi / Linux">

### Grabación en Raspberry Pi (línea de comandos)

1. **Busca el número de la tarjeta de sonido**:

```bash
arecord -l
```

Ejemplo de salida:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/arecord.png" alt="pir" width={600} height="auto"/></p>

 En este caso, **el número de tarjeta es 3**

---

2. **Graba audio (5 segundos)**:

```bash
arecord -D plughw:3,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 Sustituye `3` por el número real de tu tarjeta de sonido

---

3. **Ajustar el volumen de reSpeaker XVF3800 en ALSA**

```bash
alsamixer
```

En alsamixer, usa las teclas de flecha izquierda y derecha para desplazarte hasta el dispositivo de sonido correcto. Usa la tecla de flecha arriba para aumentar el volumen.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **Reproducción**:

```bash
aplay -D plughw:3,0 output.wav
```

### Grabación en Raspberry Pi (Audacity)

1. **Instala Pi-Apps (si aún no está instalado)**

Abre una terminal en tu Raspberry Pi. Ejecuta el siguiente comando para instalar Pi-Apps

```bash
wget -qO- https://raw.githubusercontent.com/Botspot/pi-apps/master/install | bash
```

Espera a que termine la instalación. Aparecerá un nuevo icono de Pi-Apps en el menú.

2. **Instala Audacity mediante Pi-Apps**

3. **Configura la entrada y la salida de audio**

- Haz clic en "Audio Setup" en la barra de herramientas.
- Selecciona "Audio Settings" en el menú desplegable.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-1.PNG" alt="pir" width={600} height="auto"/></p>

- En la ventana Audio Settings:
  - Elige el Recording Device correcto (por ejemplo, reSpeaker XVF3800 Flex).
  - Elige el Playback Device adecuado (por ejemplo, reSpeaker XVF3800 Flex).
  - Asegúrate de que Host esté configurado como ALSA para obtener la mejor compatibilidad con Raspberry Pi.
- Haz clic en OK para aplicar la configuración.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **Graba y reproduce audio**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## ¿Cómo ajustar los parámetros?

El ajuste permite a los usuarios configurar los parámetros de los algoritmos de audio integrados y comunicarse directamente con el chip XMOS.

Se proporciona una interfaz de control específica en Python para configurar los parámetros e interactuar con el dispositivo.


[**Directorio de control de Python**](https://github.com/respeaker/reSpeaker_Flex/tree/main/python_control)

Con los scripts de Python proporcionados, puedes:

* Configurar los parámetros de los algoritmos de audio integrados
* Obtener datos de DoA (dirección de llegada)
* Obtener datos de VAD (detección de actividad de voz)
* Controlar los LED integrados
* Controlar la cadena de procesamiento de voz
* Comunicarte directamente con el dispositivo XMOS

**Requisitos del sistema**

Se requieren las siguientes dependencias para usar la interfaz de control de Python:

* Python 3.6 o posterior
* Biblioteca de Python `pyusb`
* Biblioteca del sistema `libusb`


### Instalación y dependencias

Instala la dependencia de Python necesaria con:

```bash
pip install pyusb
```

Según tu sistema operativo, es posible que también debas instalar el paquete `libusb` por separado.

---

### Uso

**Sintaxis básica**

```bash
python xvf_host.py [options] command [value(s)...]
```

---

**Opciones del comando**

| Opción         | Descripción                                           |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | Enumera todos los comandos compatibles con información detallada |
| `--vid`        | Establece el ID de proveedor USB (predeterminado: `0x2886`) |
| `--pid`        | Establece el ID de producto USB (predeterminado: `0x001A`) |
| `--values`     | Proporciona valores para los comandos de escritura (opcional) |

---

### Ejemplos de uso

**1. Enumerar todos los comandos disponibles**

```bash
python xvf_host.py --list
```

Muestra todos los comandos compatibles y sus descripciones.

---

**2. Leer la información de la versión del firmware**

```bash
python xvf_host.py VERSION
```

Lee y muestra la información de la versión actual del firmware del dispositivo.

---

**3. Leer los valores de DOA (dirección de llegada)**

```bash
python xvf_host.py DOA_VALUE
```

Obtiene el valor actual de dirección de llegada (DOA) detectado por la matriz de micrófonos.

## Solución de problemas

### ¿El volumen de reproducción del altavoz es insuficiente?

Si el volumen de salida del altavoz de **reSpeaker Flex** es demasiado bajo en Linux, es posible que debas ajustar los **niveles del mezclador ALSA** de la tarjeta de sonido XVF3800. Sigue los pasos siguientes para aumentar el volumen de salida.

**Paso 1: Abre el mezclador ALSA**

1. Abre una terminal.
2. Escribe el siguiente comando y pulsa **Enter**:

   ```bash
   alsamixer
   ```

**Paso 2: Selecciona la tarjeta de sonido XVF3800 Flex**

1. Pulsa **F6** para abrir el menú de selección de la tarjeta de sonido.
2. Usa las **teclas de flecha arriba y abajo** para resaltar la tarjeta de sonido **XVF3800 Flex**.
3. Pulsa **Enter** para confirmar la selección.

**Paso 3: Ajusta el volumen de PCM-1**

1. Usa las **teclas de flecha izquierda y derecha** para desplazarte hasta **PCM-1**.
2. Usa la **tecla de flecha arriba** para aumentar el nivel de volumen hasta el **100%**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**Paso 4: Guarda la configuración de ALSA**

1. Pulsa **ESC** para salir de `alsamixer`.
2. Antes de desconectar reSpeaker Flex, ejecuta el siguiente comando para guardar la configuración:

```bash
   sudo alsactl store
   ```

**Paso 5: Opción adicional (mediante PulseAudio)**

Si todavía no puedes escuchar el sonido con claridad después de ajustar los niveles de ALSA, prueba a instalar **PulseAudio Volume Control** para realizar ajustes de volumen más detallados:

```bash
sudo apt install pavucontrol -y
```

Después puedes abrir **pavucontrol** y aumentar el volumen de salida por encima del 100 % si es necesario.

### ¿No se puede usar como dispositivo de sonido en Windows después de flashear el firmware?

Abre el menú de inicio y escribe Device manager. Busca los dispositivos reSpeaker Flex relacionados, haz clic derecho en ellos y selecciona Uninstall devices. Después, reinicia el dispositivo (desconecta y vuelve a conectar el USB) y Windows volverá a instalar el controlador de sonido adecuado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### ¿Se puede alimentar reSpeaker Flex con 12 V mientras está conectado a un PC mediante USB?

Sí. reSpeaker Flex admite la entrada simultánea de alimentación de 12 V CC y la conexión USB-C a un PC. La entrada de 12 V alimenta el dispositivo, mientras que USB-C proporciona la interfaz de audio USB (UAC) y control.

Hemos probado esta configuración con una fuente de alimentación de 12 V/2 A conectada al terminal de entrada de 12 V y un cable USB-C conectado a un PC. Reproducimos música correctamente a través de un altavoz mono con caja (4 Ω, 5 W) conectado a reSpeaker Flex.

### Si suministro 12 V a través del terminal y uso USB solo para datos (UAC + control), ¿sigue siendo necesario VBUS (5 V) de USB para la enumeración?

 No. Cuando reSpeaker Flex se alimenta a través del terminal de entrada de 12 V, no se necesita VBUS (5 V) de USB para la enumeración. Puedes conectar el USB a un PC para audio UAC y control mientras alimentas el dispositivo con 12 V.

## Recursos

- [Archivo 2D circular de reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_2d.dxf)
- [Archivo 2D lineal de reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear_2d.dxf)
- [Archivo 2D de la placa principal de reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate_2d.dxf)
- [Archivo 3D circular de reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_260210.step)
- [Archivo 3D lineal de reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear.step)
- [Archivo 3D de la placa principal de reSpeaker Flex XVF3800](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate.step)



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
