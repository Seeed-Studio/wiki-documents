---
description: "Placa WCH CH32X035G8U6 QingKe V4C RISC-V (48 MHz, 62 KB de Flash, 20 KB de SRAM) con 18 GPIO, 10 entradas ADC, 17 canales PWM, USB tipo C nativo, TinyUF2 y LED RGB."
title: Primeros pasos con Seeed Studio XIAO CH32X035
keywords:
  - XIAO CH32X035
  - CH32X035G8U6
  - Arduino IDE
  - TinyUF2
  - USB ISP
image: https://files.seeedstudio.com/wiki/seeed_logo/logo_2023.png
slug: /xiao-ch32x035-getting-started
last_update:
  date: 12/02/2026
  author: Seraphina
createdAt: '2026-12-10'
url: https://wiki.seeedstudio.com/es/xiao-ch32x035-getting-started/
updatedAt: '2026-12-16'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Primeros pasos con Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
  </a>
</div><br></br>

## Introducción

Seeed Studio XIAO CH32X035 es una placa de desarrollo RISC-V compacta que incorpora el microcontrolador WCH CH32X035G8U6 al clásico formato XIAO. El microcontrolador cuenta con un núcleo QingKe V4C de 32 bits que funciona hasta a 48 MHz, USB nativo de velocidad completa, un ADC de 12 bits y temporizadores de hardware con salida PWM. La placa también incluye un LED RGB direccionable y un circuito de medición de voltaje de batería para aplicaciones con espacio limitado, como sensores, periféricos USB y dispositivos alimentados por batería.

### Características

- **Formato XIAO compacto.** La disposición clásica de XIAO lleva las interfaces habituales a los bordes de la placa para conectar sensores y placas de expansión.
- **RISC-V con USB nativo.** El CH32X035G8U6 combina un núcleo QingKe V4C RISC-V con compatibilidad nativa con dispositivos USB de velocidad completa.
- **Periféricos integrados.** Un LED RGB direccionable y un circuito de medición de voltaje de batería permiten indicar el estado y supervisar la batería.

### Especificaciones

<div class="xiao-specifications">

| Producto | XIAO CH32X035 |
|---------|-----------|
| **Procesador** | WCH CH32X035G8U6<br/>Núcleo QingKe V4C RISC-V, hasta 48 MHz |
| **RAM** | 20 KB de SRAM |
| **Flash** | 62 KB de Flash integrada en el chip (46 KB disponibles para aplicaciones con la distribución predeterminada de TinyUF2) |
| **LED** | 1 LED verde de usuario<br/>1 LED RGB direccionable |
| **Interfaces** | 18 GPIO<br/>10 entradas ADC<br/>17 PWM<br/>1 UART (predeterminado)<br/>1 I²C<br/>1 SPI<br/>1 USB tipo C |
| **Botones** | 1 botón RESET<br/>1 botón BOOT |
| **Compatibilidad de software** | Arduino IDE, PlatformIO (entorno de desarrollo Arduino) |

</div>

## Descripción general del hardware

### Parte frontal

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### Parte posterior

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## Mapa de pines


<div class="xiao-pin-map">
  <table>
    <tr><th align="center">Pin XIAO</th><th align="center">Función</th><th align="center">Pin del chip</th><th align="center">Funciones alternativas</th><th align="center">Descripción</th><th align="center">Nombre en Arduino</th></tr>
    <tr><td align="center">5V</td><td align="center">VBUS</td><td align="center"></td><td align="center"></td><td align="center">Alimentación VBUS USB</td><td align="center"></td></tr>
    <tr><td align="center">GND</td><td align="center">GND</td><td align="center"></td><td align="center"></td><td align="center">Tierra de alimentación</td><td align="center"></td></tr>
    <tr><td align="center">3V3</td><td align="center">3V3_OUT</td><td align="center"></td><td align="center"></td><td align="center">Salida de 3,3 V del regulador integrado</td><td align="center"></td></tr>
    <tr><td align="center">D0</td><td align="center">A0</td><td align="center">PA0</td><td align="center">TIM2_CH1</td><td align="center">GPIO, ADC AIN0, PWM</td><td align="center">0</td></tr>
    <tr><td align="center">D1</td><td align="center">A1</td><td align="center">PA1</td><td align="center">TIM2_CH2</td><td align="center">GPIO, ADC AIN1, PWM</td><td align="center">1</td></tr>
    <tr><td align="center">D2</td><td align="center">A2</td><td align="center">PA2</td><td align="center">TIM2_CH3, USART2_TX</td><td align="center">GPIO, ADC AIN2, PWM, UART TX</td><td align="center">2</td></tr>
    <tr><td align="center">D3</td><td align="center">A3</td><td align="center">PA3</td><td align="center">TIM2_CH4, TIM3_CH1, USART2_RX</td><td align="center">GPIO, ADC AIN3, PWM, UART RX</td><td align="center">3</td></tr>
    <tr><td align="center">D4</td><td align="center">SDA</td><td align="center">PC19</td><td align="center">I²C1 SDA, SWCLK, TIM2_CH1, TIM3_CH1</td><td align="center">GPIO, datos I²C, reloj SWD, PWM</td><td align="center">4</td></tr>
    <tr><td align="center">D5</td><td align="center">SCL</td><td align="center">PC18</td><td align="center">I²C1 SCL, SWDIO, TIM3_CH2</td><td align="center">GPIO, reloj I²C, datos SWD, PWM</td><td align="center">5</td></tr>
    <tr><td align="center">D6</td><td align="center">TX</td><td align="center">PB10</td><td align="center">USART1_TX, TIM1_CH2</td><td align="center">GPIO, UART TX, PWM</td><td align="center">6</td></tr>
    <tr><td align="center">D7</td><td align="center">RX</td><td align="center">PB11</td><td align="center">USART1_RX, TIM1_CH3</td><td align="center">GPIO, UART RX, PWM</td><td align="center">7</td></tr>
    <tr><td align="center">D8</td><td align="center">SCK</td><td align="center">PA5</td><td align="center">SPI1_SCK</td><td align="center">GPIO, ADC AIN5, reloj SPI</td><td align="center">8</td></tr>
    <tr><td align="center">D9</td><td align="center">MISO</td><td align="center">PA6</td><td align="center">SPI1_MISO, TIM3_CH1</td><td align="center">GPIO, ADC AIN6, SPI MISO, PWM</td><td align="center">9</td></tr>
    <tr><td align="center">D10</td><td align="center">MOSI</td><td align="center">PA7</td><td align="center">SPI1_MOSI, TIM3_CH2</td><td align="center">GPIO, ADC AIN7, SPI MOSI, PWM</td><td align="center">10</td></tr>
    <tr><td align="center">D11</td><td align="center">A4</td><td align="center">PC3</td><td align="center">TIM1_CH4</td><td align="center">GPIO, ADC AIN13, PWM</td><td align="center">11</td></tr>
    <tr><td align="center">D12</td><td align="center">A5</td><td align="center">PB0</td><td align="center">TIM1_CH2N, USART4_TX</td><td align="center">GPIO, ADC AIN8, PWM, UART TX</td><td align="center">12</td></tr>
    <tr><td align="center">D13</td><td align="center">SS</td><td align="center">PB3</td><td align="center">TIM2_CH3/CH3N, USART3_TX</td><td align="center">GPIO, selección de chip SPI por software, PWM, UART TX</td><td align="center">13</td></tr>
    <tr><td align="center">D14</td><td align="center">TP4</td><td align="center">PB4</td><td align="center">TIM2_CH4, TIM3_CH1, USART3_RX</td><td align="center">GPIO, PWM, UART RX</td><td align="center">14</td></tr>
    <tr><td align="center">D15</td><td align="center">TP11</td><td align="center">PB1</td><td align="center">TIM1_CH3N, USART4_RX</td><td align="center">GPIO, ADC AIN9, PWM, UART RX</td><td align="center">15</td></tr>
    <tr><td align="center">D16</td><td align="center">TP10</td><td align="center">PB6</td><td align="center">TIM1_CH1N</td><td align="center">GPIO, PWM</td><td align="center">16</td></tr>
    <tr><td align="center">D17</td><td align="center">TP9</td><td align="center">PB7</td><td align="center">TIM1_CH2N</td><td align="center">GPIO, PWM</td><td align="center">17</td></tr>
    <tr><td align="center">LED de usuario</td><td align="center">LED_BUILTIN</td><td align="center">PA4</td><td align="center"></td><td align="center">GPIO, LED verde de usuario activo en nivel bajo</td><td align="center">LED_BUILTIN</td></tr>
    <tr><td align="center">LED RGB</td><td align="center">PIN_NEOPIXEL</td><td align="center">PB8</td><td align="center"></td><td align="center">GPIO, datos del LED RGB integrado</td><td align="center">PIN_NEOPIXEL</td></tr>
    <tr><td align="center">RESET</td><td align="center">K1</td><td align="center">PB12</td><td align="center"></td><td align="center">GPIO, entrada de botón activa en nivel bajo</td><td align="center">USER_BTN</td></tr>
    <tr><td align="center">Medición de batería</td><td align="center">A6</td><td align="center">PC0</td><td align="center"></td><td align="center">ADC AIN10, medición de voltaje de batería</td><td align="center">A6</td></tr>
    <tr><td align="center">Habilitación de medición de batería</td><td align="center">BAT_EN</td><td align="center">PB9</td><td align="center"></td><td align="center">GPIO, habilitación de medición de batería activa en nivel alto</td><td align="center">PB9</td></tr>
  </table>
</div>

## Primeros pasos

### Preparación del hardware

Necesitarás:

- 1 × Seeed Studio XIAO CH32X035
- 1 × ordenador
- 1 × cable USB tipo C

<br></br>

:::tip
Utiliza un cable USB tipo C compatible con la transferencia de datos.
:::

### Preparación del software

La herramienta de programación recomendada para XIAO CH32X035 es Arduino IDE, por lo que, como parte de la preparación del software, deberás completar la instalación de Arduino.

:::tip
Si es la primera vez que utilizas Arduino, te recomendamos consultar [Primeros pasos con Arduino](https://wiki.seeedstudio.com/es/Getting_Started_with_Arduino/).
:::

- **Paso 1.** Descarga e instala la versión estable de Arduino IDE correspondiente a tu sistema operativo.

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>Descargar Arduino IDE</font></span></strong></a>
</div>

- **Paso 2.** Inicia la aplicación Arduino.

- **Paso 3.** Añade el índice del paquete de placas de desarrollo WCH.

    En **File > Preferences > Additional boards manager URLs**, añade esta URL y haz clic en **OK**:

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **Paso 4.** Instala el núcleo de WCH y añade compatibilidad con la placa XIAO.

    Abre **Tools > Board > Boards Manager...**, busca **CH32** e instala **CH32 MCU EVT Boards** de WCH.


:::note

Mientras se revisa la inclusión de la compatibilidad con XIAO CH32X035 en el núcleo Arduino de WCH, puedes usar este paquete para añadir compatibilidad con la placa.

Antes de ejecutar el script, instala la versión `1.0.8-dev.4` del paquete **CH32 MCU EVT Boards** de WCH desde **Boards Manager** en Arduino IDE. Una vez instalado el núcleo, sigue los pasos correspondientes a tu sistema operativo.

<Tabs>
<TabItem value="windows" label="Windows" default>

1. Cierra Arduino IDE. Descarga y extrae el [paquete de compatibilidad de Arduino para XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip).
2. Abre PowerShell en la carpeta que contiene `install.ps1` y ejecuta:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```

</TabItem>
<TabItem value="macos" label="macOS">

Estos pasos requieren un Mac con Apple silicon. Esta versión de la cadena de herramientas de WCH no es compatible con los Mac basados en Intel.

1. Cierra Arduino IDE.
2. Abre Terminal y ejecuta todo el bloque siguiente. Descarga el paquete de compatibilidad en `~/Downloads/XIAO-CH32X035`, lo extrae y ejecuta el instalador.

   ```bash
   dir="$HOME/Downloads/XIAO-CH32X035"
   zip="$dir/xiao-ch32x035-arduino-support-v1.1.zip"
   mkdir -p "$dir" &&
     curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip' -o "$zip" &&
     unzip -oq "$zip" -d "$dir" &&
     bash "$dir/xiao-ch32x035-arduino-kit/install.sh"
   ```

</TabItem>
</Tabs>

Cuando termine el script, vuelve a abrir Arduino IDE y selecciona **Seeed Studio XIAO CH32X035** en **Tools > Board**.

:::

## Carga tu primer programa con Arduino IDE {#run-your-first-blink-program}

Este ejemplo hace parpadear el LED verde integrado.

### Paso 1. Abre el ejemplo Blink

Después de añadir compatibilidad con la placa XIAO CH32X035, abre Arduino IDE y selecciona **File > Examples > 01.Basics > Blink** para abrir el ejemplo Blink integrado.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

Selecciona **Seeed Studio XIAO CH32X035** y comprueba estos ajustes en el menú **Tools**:

- **Distribución de la memoria flash:** `16K Bootloader (app at 0x4000)`
- **Método de carga:** `UF2`
- **Compatibilidad USB (si está disponible):** Selecciona `USB CDC Serial (default)`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="XIAO CH32X035 selected in Arduino IDE with the 16K bootloader layout, UF2 upload method, and USB CDC Serial" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### Paso 2. Entra en el modo de carga con R {#upload-with-r-button}

1. Desconecta el cable USB-C de la placa.
2. Mantén pulsado **R (RESET)** mientras vuelves a conectar el cable de datos USB-C. Suelta **R** cuando el ordenador muestre la unidad `XIAO035BOOT`.
3. Cuando `XIAO035BOOT` aparezca en el gestor de archivos, haz clic en **Upload** en Arduino IDE. **Antes de cargar el programa, asegúrate de que Python 3 esté instalado en tu ordenador.**

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-05-arduino-click-upload.png" alt="Upload button in the Arduino IDE toolbar" style={{width:850, maxWidth:'100%', height:'auto'}}/></div>

:::tip

El botón **R** tiene dos funciones: entrar en el modo de carga y reiniciar el sketch actual.

1. **Entrar en el modo de carga**
   - **Cuando el USB-C está desconectado:** Mantén pulsado **R** y conecta el cable USB-C. Suelta **R** cuando aparezca `XIAO035BOOT`.

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-connect-usb-uf2-drive.gif" alt="Hold R while connecting USB-C to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   - **Mientras se ejecuta un sketch:** Mantén pulsado **R** durante unos 2 segundos y suéltalo cuando aparezca `XIAO035BOOT`. El sketch en ejecución debe permitir entrar en el modo de carga mediante una pulsación prolongada de R.

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-2s-uf2-drive.gif" alt="Hold R for about 2 seconds to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   ¿No ves la unidad? Consulta [¿Qué hago si no encuentro XIAO035BOOT?](#XIAO035BOOT-no-encontrado).

2. **Reiniciar el sketch actual**
   - Pulsa y suelta brevemente **R** para reiniciar el sketch.

:::

### Paso 3. Comprueba que Blink se está ejecutando

Después de la carga, el LED verde de usuario debería encenderse durante un segundo y apagarse durante otro, repetidamente. El LED está conectado a `PA4` y se activa con nivel bajo.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-07-blink-green-led.gif" alt="The onboard green user LED blinking while the Blink sketch runs" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## Carga manualmente un archivo UF2 {#upload-uf2-manually}

También puedes cargar un sketch manualmente con TinyUF2 en lugar de hacer clic en Upload en Arduino IDE. Usa un archivo `.uf2` compilado para XIAO CH32X035 con la distribución de memoria flash **16K Bootloader (app at 0x4000)**.

1. Sigue las instrucciones de [Entrar en el modo de carga con R](#carga-con-botón-R) para abrir la unidad `XIAO035BOOT`.
2. Arrastra el archivo `.uf2` a la unidad `XIAO035BOOT`.

Tras una carga correcta, la placa sale del modo de carga y ejecuta el nuevo sketch. Por ejemplo, después de cargar Blink, el LED verde de usuario se enciende durante un segundo y se apaga durante otro, repetidamente.

## Experimenta con los LED RGB

La XIAO CH32X035 tiene un LED RGB direccionable **WS2812B** integrado. El siguiente ejemplo muestra cómo controlarlo con Arduino IDE.

Descarga el siguiente archivo ZIP.

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>Ejemplo de RGB integrado</a>

<details>
<summary>Ver OnboardRGB.ino</summary>

```cpp
/*
 * rgb-blink - user LED / WS2812 RGB alternating blink
 *
 *  - User LED (green, PA4, active LOW) and the WS2812B-2020 on PB8 take
 *    turns, one second each: green LED on + RGB off  ->  green LED off +
 *    RGB on, the RGB stepping dim red -> green -> blue. Forever, visible
 *    by just plugging USB.
 *
 *  Console is the core USB CDC (115200): the WS2812 timing line at boot,
 *  then one line per step.
 *
 *  The RGB goes through WS2812_CH32 (src/, timer-triggered DMA into GPIO
 *  BSHR): pulse widths are hardware-exact, nothing is masked while the
 *  frame goes out, so the USB CDC and SysTick keep running. No bit-banging
 *  and no calibration here.
 */
#include <Arduino.h>
#include "WS2812_CH32.h"

#define PHASE_MS       1000     /* each half of the alternation     */
#define RGB_MAX          40     /* dim: 255 on a 2020 is blinding   */

/* RGB on-steps: dim red -> green -> blue, one per RGB half-phase */
static const uint8_t rgb_wheel[3][3] = {
    { RGB_MAX, 0, 0 }, { 0, RGB_MAX, 0 }, { 0, 0, RGB_MAX },
};
static const char *const rgb_names[3] = { "RED", "GREEN", "BLUE" };

static WS2812_CH32 g_strip(PIN_NEOPIXEL, 1);   /* PB8, one WS2812B-2020 */

static uint8_t g_rgb_on;       /* which of the two LEDs is lit now  */
static uint8_t g_rgb_idx;
static uint32_t g_phase_tick;  /* anchored in setup(), after millis() is live */

/* One step: swap which LED is lit, the RGB side advances through the wheel. */
static void led_phase_tick(void)
{
    g_rgb_on ^= 1;
    if (g_rgb_on) {
        digitalWrite(LED_BUILTIN, HIGH);
        g_strip.setPixel(0, rgb_wheel[g_rgb_idx][0], rgb_wheel[g_rgb_idx][1],
                         rgb_wheel[g_rgb_idx][2]);
        Serial.print("RGB: ");
        Serial.println(rgb_names[g_rgb_idx]);
        g_rgb_idx = (uint8_t)((g_rgb_idx + 1) % 3);
    } else {
        digitalWrite(LED_BUILTIN, LOW);
        g_strip.clear();
        Serial.println("RGB: off (user LED)");
    }
    if (!g_strip.show()) {
        Serial.println("WS2812: frame did not complete");
    }
}

void setup()
{
    digitalWrite(LED_BUILTIN, HIGH);  // The green LED is active low.
    pinMode(LED_BUILTIN, OUTPUT);
    bool rgb_ok = g_strip.begin();

    Serial.begin(115200);
    /* The core CDC writer drops output until the host opens the port
     * (DTR). Wait bounded so the banner is not lost. */
    uint32_t t_serial = millis();
    while (!Serial && millis() - t_serial < 2500) {
        delay(10);
    }
    Serial.println();
    Serial.println("rgb-blink: user LED / RGB alternating blink");
    /* What the driver measured and what the LED sees (WS2812B-2020-V6 wants
     * T0H 220-380, T1H 580-1000, bit 650-1850 ns): timer-triggered DMA, the
     * tick picked from the measured timer clock and DMA cost. */
    Serial.print("WS2812: TIM1 clk ");
    Serial.print(g_strip.timClkHz());
    Serial.print(" Hz, DMA ");
    Serial.print(g_strip.dmaCyclesPerWord());
    Serial.print(" cyc/word, ");
    Serial.print(g_strip.ticksPerBit());
    Serial.print(" ticks/bit");
    if (rgb_ok) {
        Serial.print(", tick ");
        Serial.print(g_strip.tickHz());
        Serial.print(" Hz, T0H ");
        Serial.print(g_strip.t0hNs());
        Serial.print(" ns, T1H ");
        Serial.print(g_strip.t1hNs());
        Serial.print(" ns, bit ");
        Serial.print(g_strip.bitNs());
        Serial.println(" ns");
    } else {
        Serial.println(" - begin() failed, no RGB");
    }

    g_rgb_on = 0;
    g_rgb_idx = 0;
    digitalWrite(LED_BUILTIN, LOW);
    g_phase_tick = millis();
}

void loop()
{
    uint32_t now = millis();

    if (now - g_phase_tick < PHASE_MS) {
        return;
    }
    g_phase_tick = now;          /* not +=: never catch up with a frame burst */
    led_phase_tick();
}
```

</details>

**Paso 1.** Extrae el archivo ZIP y abre `OnboardRGB/OnboardRGB.ino` en Arduino IDE. Mantén los archivos incluidos `WS2812_CH32.cpp` y `WS2812_CH32.h` en la misma carpeta que el sketch.

**Paso 2.** Sigue los pasos de <a href="#upload-with-r-button">Entrar en modo de carga con R</a> para cargar el sketch.

El LED verde de usuario integrado y el LED RGB se encienden por turnos, durante un segundo cada uno. Cada vez que se enciende el LED RGB, pasa al siguiente color: rojo, verde y luego azul.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-08-onboard-rgb-demo.gif" alt="The onboard green user LED and RGB LED taking turns lighting up" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## Batería y gestión de energía

Este ejemplo de Arduino mide el voltaje de la batería con el ADC integrado y muestra una lectura por segundo en el monitor serie de Arduino IDE.

- **Paso 1.** Prepara un XIAO CH32X035, un cable de datos USB-C y una batería.

- **Paso 2.** Descarga y extrae el <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">archivo ZIP del ejemplo de voltaje de batería para Arduino</a> y, a continuación, abre `XiaoCh32x035_BatteryVoltage.ino` en Arduino IDE. Conserva la estructura de carpetas extraída para que los archivos `.ino` y `.h` permanezcan en la misma carpeta del sketch.

  En Arduino IDE, selecciona **Tools > USB support (if available) > USB CDC Serial (default)** y, a continuación, sigue los pasos de [Entrar en modo de carga con R](#carga-con-botón-R).

<details>
<summary>XiaoCh32x035_BatteryVoltage.ino</summary>

```cpp
#include <Arduino.h>
#include "xiao_ch32x035.h"

#define PERIOD_MS      1000
#define ADC_FULL_SCALE 4095
#define ADC_CHANNEL    10   /* PC0 = ADC1_IN10 */
#define VREFINT_TYP_MV 1200
#define AVG_N          16

static uint32_t g_cycle_deadline;
static uint32_t g_hb_t0;
static bool g_hb_on;

static void adc_single_init(void)
{
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_ADC1, ENABLE);
    ADC_CLKConfig(ADC1, ADC_CLK_Div16);   /* 48MHz/16 = 3MHz fADC - aligns
                                              with the DS Table 3-25 error
                                              spec conditions (fADC=3MHz);
                                              CTLR3 reset value is an illegal
                                              divider encoding and must be
                                              programmed (RM 10.3.15) */

    ADC_InitTypeDef init = { 0 };
    init.ADC_Mode = ADC_Mode_Independent;
    init.ADC_ScanConvMode = DISABLE;
    init.ADC_ContinuousConvMode = DISABLE;
    init.ADC_ExternalTrigConv = ADC_ExternalTrigConv_None;
    init.ADC_DataAlign = ADC_DataAlign_Right;
    init.ADC_NbrOfChannel = 1;
    ADC_Init(ADC1, &init);

    ADC_Cmd(ADC1, ENABLE);                /* single wake-up write: ADON was 0
                                             (writing 1 twice would start a
                                             conversion, RM 10.3.3) */
    delay(2);
}

/* One software-triggered conversion on ch at the maximum sample time.
 * Returns the raw result; the caller decides to use or discard it. */
static uint16_t adc_convert(uint8_t ch)
{
    ADC_RegularChannelConfig(ADC1, ch, 1, ADC_SampleTime_11Cycles);
    ADC1->STATR = 0;
    ADC_SoftwareStartConvCmd(ADC1, ENABLE);
    while (!ADC_GetFlagStatus(ADC1, ADC_FLAG_EOC))
        ;
    return ADC1->RDATAR;
}

/* After a channel switch, run one discarded conversion so Cs precharges to
 * the new pin, then take AVG_N real conversions and average them. */
static uint32_t adc_read_ch(uint8_t ch)
{
    (void)adc_convert(ch);                /* dummy: flush Cs onto this pin */
    uint32_t sum = 0;
    for (uint8_t i = 0; i < AVG_N; i++)
        sum += adc_convert(ch);
    return sum / AVG_N;
}

/* A discarded conversion on the internal ~1.2V reference (channel 15,
 * directly selectable on X035 - no enable bit) parks Cs at mid-scale
 * between measurement windows. */
static void adc_vref_flush(void)
{
    (void)adc_convert(ADC_Channel_Vrefint);
}

/* Self-calibration (v2.1): measure the internal reference with the same
 * dummy + average pattern and derive the actual ADC reference K[mV]. */
static uint32_t adc_vref_cal(void)
{
    (void)adc_convert(ADC_Channel_Vrefint);   /* dummy: mux settle */
    uint32_t sum = 0;
    for (uint8_t i = 0; i < AVG_N; i++)
        sum += adc_convert(ADC_Channel_Vrefint);
    return VREFINT_TYP_MV * ADC_FULL_SCALE / (sum / AVG_N);
}

/*
 * One gated measurement window: enable the divider switch, settle, convert
 * (dummy + 16 averaged inside adc_read_ch), disable the switch again.
 * Returns the averaged raw value.
 */
static uint32_t bat_measure_raw(void)
{
    digitalWrite(BAT_EN, HIGH);
    delay(1);                       /* GLF72101 turn-on + node charge through 5K */
    uint32_t raw = adc_read_ch(ADC_CHANNEL);
    digitalWrite(BAT_EN, LOW);
    return raw;
}

/* Battery-side mV from the divider raw count, using the self-calibrated
 * reference K. Local to this sample: xiao_bat_mv() in the BSP uses the
 * nominal 3300mV. */
static uint32_t bat_raw_to_mv(uint32_t raw, uint32_t k_mv)
{
    return (uint32_t)((uint64_t)raw * k_mv * BAT_DIV_FACTOR / ADC_FULL_SCALE);
}

static void blink_user(uint8_t times, uint16_t on_ms, uint16_t off_ms)
{
    while (times--) {
        digitalWrite(LED_USER, LED_USER_ON);
        delay(on_ms);
        digitalWrite(LED_USER, LED_USER_OFF);
        delay(off_ms);
    }
}

/* 1s heartbeat, 50ms on, non-blocking (app-alive marker; the bootloader
 * DFU pattern is a double blink with a long pause, dev-guide #17). */
static void heartbeat_task(void)
{
    uint32_t now = millis();
    if (g_hb_on) {
        if (now - g_hb_t0 >= 50) {
            digitalWrite(LED_USER, LED_USER_OFF);
            g_hb_on = false;
            g_hb_t0 = now;
        }
    } else if (now - g_hb_t0 >= 950) {
        digitalWrite(LED_USER, LED_USER_ON);
        g_hb_on = true;
        g_hb_t0 = now;
    }
}

void setup()
{
    led_user_init();
    blink_user(3, 60, 120);

    /* BAT_EN idle low (divider off) before anything else touches it */
    pinMode(BAT_EN, OUTPUT);
    digitalWrite(BAT_EN, LOW);

    /* PC0 as analog input */
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOC, ENABLE);
    GPIO_InitTypeDef gpio = { 0 };
    gpio.GPIO_Pin = GPIO_Pin_0;
    gpio.GPIO_Mode = GPIO_Mode_AIN;
    GPIO_Init(GPIOC, &gpio);

    adc_single_init();

    Serial.begin(115200);                 /* USB CDC Serial in Arduino IDE */
    Serial.println();
    Serial.println("14-bat-voltage v2.1: battery voltage via divider (F&P 13)");
    Serial.println("BAT: chain = VBAT -> GLF72101(EN=PB9) -> R9/R10 10K+10K div2 -> PC0 (ADC1_IN10)");
    Serial.println("BAT: no battery connector on board - inject/measure at VBAT vs GND");
    Serial.println("BAT: VREFINT self-cal, K = 1200*4095/raw re-derived each round; mV = raw*K*2/4095");
    Serial.println("BAT: VDD printed per line (DMM cross-check); pass <= +/-50mV vs DMM at VBAT");

    g_cycle_deadline = millis();          /* anchor at end of setup (dev-guide #18) */
    g_hb_t0 = millis();
    g_hb_on = false;
}

void loop()
{
    heartbeat_task();

    if (millis() - g_cycle_deadline < PERIOD_MS)
        return;
    g_cycle_deadline += PERIOD_MS;

    adc_vref_flush();                     /* park Cs at ~1.2V before the window */
    uint32_t k_mv = adc_vref_cal();       /* self-calibrate against VREFINT */
    uint32_t raw = bat_measure_raw();
    uint32_t mv = bat_raw_to_mv(raw, k_mv);

    Serial.print("BAT: ");
    Serial.print(mv);
    Serial.print("mV(raw=");
    Serial.print(raw);
    Serial.print(",div=2,VDD=");
    Serial.print(k_mv);
    Serial.println("mV)");
}
```

</details>

- **Paso 3.** Desconecta el cable de datos USB-C. Conecta el cable positivo de la batería a VBAT y el negativo a GND.

- **Paso 4.** Vuelve a conectar el cable de datos USB-C. En Arduino IDE, selecciona el puerto serie de la placa en **Tools > Port**, abre **Tools > Serial Monitor** y selecciona **115200 baud**. El sketch imprime una línea por segundo con este formato.

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` es el voltaje de la batería en milivoltios.
- `raw` es el valor bruto del ADC.
- `div` es el multiplicador de conversión de voltaje. El divisor reduce a la mitad el voltaje de la batería, por lo que el sketch multiplica la lectura por 2.
- `VDD` es el voltaje de referencia del ADC en milivoltios, estimado a partir de la referencia de voltaje interna.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-09-battery-voltage-serial-monitor.png" alt="Battery voltage readings in the Arduino IDE Serial Monitor" style={{width:740, maxWidth:'100%', height:'auto'}}/></div>

:::warning

El puerto serie USB CDC seleccionado aquí solo sirve para ver la salida serie y no se puede utilizar para cargar archivos UF2. Para cargar un sketch, sigue [Entrar en modo de carga con R](#carga-con-botón-R).

:::

{/*
## Reinicio por software con el botón R {#arduino-software-reset}

Después de añadir el código siguiente, pulsa brevemente **R** mientras la placa está encendida para reiniciar el sketch en ejecución.

### Añadir el reinicio por software a tu sketch

**Paso 1.** Añade este código antes de `setup()`:

```cpp
// The R button is connected to PB12 and reads LOW when pressed.
constexpr int resetButton = PB12;

void checkResetButton() {
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Confirm the press after 20 ms to debounce the button.
  delay(20);
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Wait for release and allow 50 ms for the signal to settle before resetting.
  do {
    while (digitalRead(resetButton) == LOW) {
      delay(5);
    }
    delay(50);
  } while (digitalRead(resetButton) == LOW);

  NVIC_SystemReset();
}
```

**Paso 2.** Añade esta línea dentro de `setup()`:

```cpp
pinMode(resetButton, INPUT_PULLUP);
```

**Paso 3.** Añade esta línea dentro de `loop()`:

```cpp
checkResetButton();
```

**Si tu sketch tiene retardos largos:** Añade la función auxiliar siguiente antes de `setup()` y sustituye llamadas como `delay(500);` por `waitWithReset(500);` para que no se pasen por alto las pulsaciones breves.

```cpp
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}
```

### Prueba con Blink

Este ejemplo añade los pasos anteriores a Blink. Los tres destellos rápidos permiten ver cuándo se reinicia el sketch.

<details>
<summary>Mostrar el sketch completo de Blink</summary>

```cpp
constexpr int userLed = PA4;

// Reuse 1: The R button is connected to PB12 and reads LOW when pressed.
constexpr int resetButton = PB12;

void checkResetButton() {
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Confirm the press after 20 ms to debounce the button.
  delay(20);
  if (digitalRead(resetButton) != LOW) {
    return;
  }

  // Wait for release and allow 50 ms for the signal to settle before resetting.
  do {
    while (digitalRead(resetButton) == LOW) {
      delay(5);
    }
    delay(50);
  } while (digitalRead(resetButton) == LOW);

  NVIC_SystemReset();
}

// Blink uses this instead of delay() to check the button while waiting.
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}

void setup() {
  pinMode(userLed, OUTPUT);
  pinMode(resetButton, INPUT_PULLUP);  // Reuse 2: Initialize the R button.

  // Flash three times at startup so a restart is easy to spot.
  for (int i = 0; i < 3; ++i) {
    digitalWrite(userLed, LOW);
    delay(60);
    digitalWrite(userLed, HIGH);
    delay(120);
  }
}

void loop() {
  digitalWrite(userLed, LOW);
  waitWithReset(500);  // Reuse 3: Keep checking the R button while waiting.
  digitalWrite(userLed, HIGH);
  waitWithReset(500);
}
```

</details>

Sigue los pasos de [Entrar en el modo de carga con R](#carga-con-botón-r). Cuando el LED verde parpadee lentamente, mantén el USB conectado y pulsa brevemente **R**. Si el LED parpadea tres veces rápidamente y luego vuelve a parpadear lentamente, el sketch se ha reiniciado.
*/}


## Restaurar el gestor de arranque TinyUF2 integrado {#restore-tinyuf2}

Si ocurre alguna de las siguientes situaciones, intenta restaurar el gestor de arranque TinyUF2:

- La placa no puede entrar en el modo de carga UF2.
- Una pulsación breve de R no reinicia el sketch.
- Una pulsación prolongada de R no abre la unidad UF2 mientras se ejecuta un sketch.
- El gestor de arranque TinyUF2 se ha sobrescrito.

:::caution
La recuperación puede sobrescribir la aplicación actual. Haz una copia de seguridad y desconecta la batería, la alimentación externa y las demás placas WCH.
:::

### Paso 1. Flashear el gestor de arranque

<Tabs>
<TabItem value="windows" label="Windows" default>

1. Descarga y descomprime el [kit de recuperación del gestor de arranque de XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip).
2. Instala el controlador WinUSB mediante Zadig.

<details>
<summary>Pasos para instalar el controlador con Zadig</summary>

1. Abre [Zadig](https://zadig.akeo.ie/) y selecciona **Options > List All Devices**.
2. Mantén pulsado **B (BOOT)** mientras vuelves a conectar USB-C. Selecciona únicamente **USB Module** (`1A86:55E0`).
3. Si el controlador actual ya es **WinUSB**, omite la instalación. De lo contrario, selecciona **WinUSB** a la derecha y haz clic en **Install Driver** o **Replace Driver**.

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-install-winusb.png" alt="Select USB Module (1A86:55E0) and replace the driver with WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>
4. Mantén pulsado **B** mientras vuelves a conectar USB-C. Comprueba que aparezca **WinUSB** a la izquierda y cierra Zadig.

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-confirm-winusb.png" alt="Confirm the current driver is WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

Si USB Module desaparece, vuelve a entrar en el modo USB ISP con B.

</details>

3. Haz doble clic en `flash.bat` y acepta la solicitud de administrador.
4. Cuando se te indique, mantén pulsado **B (BOOT)** mientras vuelves a conectar USB-C. Suelta B después de uno o dos segundos. Si ya se detecta USB ISP, el flasheo comienza automáticamente.

</TabItem>
<TabItem value="macos" label="macOS">

No se necesita ningún controlador USB adicional. Ejecuta los siguientes comandos en Terminal para descargar, descomprimir e iniciar la herramienta de recuperación.

```bash
dir="$HOME/Downloads/XIAO-CH32X035"
zip="$dir/xiao-ch32x035-bootloader-recovery.zip"
mkdir -p "$dir" &&
  curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip' -o "$zip" &&
  unzip -oq "$zip" -d "$dir" &&
  bash "$dir/xiao-ch32x035-bootloader-kit-1.0.2/flash.sh"
```

Cuando se te indique, mantén pulsado **B (BOOT)** mientras vuelves a conectar USB-C. Suelta B después de uno o dos segundos.

</TabItem>
</Tabs>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-flashed-successfully.png" alt="Terminal log showing the bootloader flash verification and success message" style={{width:1000, maxWidth:'100%', aspectRatio:'1680 / 480', objectFit:'cover', objectPosition:'bottom'}}/></div>

Cuando aparezca `Bootloader flashed successfully.`, continúa con el paso 2.

### Paso 2. Cargar el archivo UF2 de Blink

1. Desconecta USB-C.
2. Mantén pulsado **R (RESET)** mientras vuelves a conectar USB-C. Suelta R cuando aparezca `XIAO035BOOT`.
3. Arrastra el archivo incluido <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO-CH32X035-Blink-v2.uf2" download="XIAO-CH32X035-Blink-v2.uf2">XIAO-CH32X035-Blink-v2.uf2</a> a la unidad.

La placa se reinicia y el LED verde de usuario integrado parpadea.

## Solución de problemas

### P1: ¿Qué hago si no encuentro XIAO035BOOT? {#xiao035boot-not-found}

Si `XIAO035BOOT` no aparece en el administrador de archivos, comprueba que el cable USB admita la transferencia de datos y, a continuación, mantén pulsado R mientras vuelves a conectar el USB a otro puerto del ordenador (consulta [Entrar en el modo de carga con R](#carga-con-botón-r)). Si la unidad sigue sin aparecer, consulta [Restaurar el gestor de arranque TinyUF2 integrado](#restaurar-tinyuf2).

## Recursos

**Diseño de hardware**

- **📄[Hoja de datos]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[Esquema]** [Esquema de XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[Archivos de diseño de PCB]**
  - [Proyecto KiCad de XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)
- **🗃️[Bibliotecas de diseño de PCB]**
  - [Huellas de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [Símbolos SCH de KiCad de XIAO Serie](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **🗃️[Modelo 3D]** [Modelo 3D de XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_3D.zip)

<!-- - **[GitHub]** [SDK y ejemplos de referencia de WCH CH32X035](https://github.com/openwch/ch32x035)
- **[GitHub]** [Núcleo de Arduino de WCH](https://github.com/openwch/arduino_core_ch32) -->

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas opciones de soporte y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
