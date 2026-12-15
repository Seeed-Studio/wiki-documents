---
description: Primeros pasos con Seeed Studio XIAO CH32X035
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
---

# Primeros pasos con Seeed Studio XIAO CH32X035

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product.png" alt="Seeed Studio XIAO CH32X035" style={{width:280, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" aria-disabled="true" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> Consigue uno ahora 🖱️</font></span></strong>
  </a>
</div><br></br>

## Introducción

Seeed Studio XIAO CH32X035 es una placa de desarrollo RISC-V compacta que incorpora el microcontrolador WCH CH32X035G8U6 al clásico formato XIAO. El microcontrolador cuenta con un núcleo QingKe V4C de 32 bits que funciona hasta a 48 MHz, USB nativo de velocidad completa, un ADC de 12 bits y temporizadores de hardware con salida PWM. La placa también incluye un LED RGB direccionable y un circuito de medición de voltaje de batería para aplicaciones con espacio limitado, como sensores, periféricos USB y dispositivos alimentados por batería.

### Características

- **Formato XIAO compacto.** La disposición clásica de XIAO sitúa las interfaces habituales en los bordes de la placa para conectar sensores y placas de expansión.
- **RISC-V con USB nativo.** El CH32X035G8U6 combina un núcleo RISC-V QingKe V4C con compatibilidad nativa para dispositivos USB de velocidad completa.
- **Periféricos integrados.** Un LED RGB direccionable y un circuito de medición de voltaje de batería permiten indicar el estado y supervisar la batería.

### Especificaciones

<div class="xiao-specifications">

| Producto | XIAO CH32X035 |
|---------|-----------|
| **Procesador** | WCH CH32X035G8U6<br/>Núcleo RISC-V QingKe V4C de 48 MHz |
| **RAM** | 20 KB de SRAM |
| **Flash** | 62 KB |
| **LED** | LED verde de usuario x 1<br/>LED RGB direccionable x 1 |
| **Interfaces** | GPIO x 18<br/>Entradas ADC x 10<br/>PWM x 17<br/>UART x 1 (predeterminado)<br/>I²C x 1<br/>SPI x 1<br/>USB tipo C x 1 |
| **Botones** | Botón RESET x 1<br/>Botón BOOT x 1 |
| **Compatibilidad de software** | Arduino IDE, PlatformIO (framework de Arduino) |

</div>

## Descripción general del hardware

### Parte frontal

<div style={{textAlign:'center'}}>{/* Front board overview */}</div>

### Parte posterior

<div style={{textAlign:'center'}}>{/* Back board overview */}</div>

## Mapa de pines

<div style={{textAlign:'center'}}>{/* Pinout diagram */}</div>

<div class="xiao-pin-map">
  <table>
    <tr><th align="center">Pin XIAO</th><th align="center">Función</th><th align="center">Pin del chip</th><th align="center">Funciones alternativas</th><th align="center">Descripción</th><th align="center">Nombre en Arduino</th></tr>
    <tr><td align="center">5V</td><td align="center">VBUS</td><td align="center"></td><td align="center"></td><td align="center">Alimentación USB VBUS</td><td align="center"></td></tr>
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
Utiliza un cable USB tipo C que admita transferencia de datos.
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

- **Paso 3.** Añade el índice de paquetes de placas de desarrollo WCH.

    En **File > Preferences > Additional boards manager URLs**, añade esta URL y haz clic en **OK**:

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **Paso 4.** Instala el núcleo WCH y añade compatibilidad con la placa XIAO.

    Abre **Tools > Board > Boards Manager...**, busca **CH32** e instala la versión **1.0.8-dev.1** de **CH32 MCU EVT Boards** de WCH.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-02-arduino-wch-board-package.png" alt="CH32 MCU EVT Boards version 1.0.8-dev.1 installed in Arduino IDE" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

:::note

Como la compatibilidad oficial con la placa está actualmente en revisión, después de instalar el núcleo WCH debes extraer el paquete de compatibilidad de XIAO para Arduino en Windows y ejecutar su archivo `install.ps1` antes de seleccionar la placa. El script añade al núcleo WCH la configuración de la placa XIAO CH32X035 y la compatibilidad con la carga mediante UF2.

{/* XIAO Arduino support package download */}

:::

## Carga tu primer programa con Arduino IDE {#run-your-first-blink-program}

Este ejemplo hace parpadear el LED verde integrado.

### Paso 1. Abre el ejemplo Blink

Después de añadir la compatibilidad con la placa XIAO CH32X035, abre Arduino IDE y selecciona **File > Examples > 01.Basics > Blink** para abrir el ejemplo Blink integrado.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

Selecciona **Seeed Studio XIAO CH32X035** y comprueba estos ajustes en el menú **Tools**:

- **Flash layout:** `16K Bootloader (app at 0x4000)`
- **Upload method:** `UF2`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="Seeed Studio XIAO CH32X035 selected with the 16K Bootloader flash layout and UF2 upload method" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### Paso 2. Entra en el modo de carga con R {#upload-with-r-button}

1. Desconecta el cable USB-C de la placa.
2. Mantén pulsado **R (RESET)** mientras vuelves a conectar el cable de datos USB-C. Suelta **R** cuando el ordenador muestre la unidad `XIAO035BOOT`.
3. Cuando `XIAO035BOOT` aparezca en el gestor de archivos, haz clic en **Upload** en Arduino IDE.

:::tip[Uso del botón R]

**Cargar un sketch**

1. **Entra en el modo de carga al encender.** Desconecta el cable USB-C y mantén pulsado **R** mientras lo vuelves a conectar. Suelta **R** cuando aparezca `XIAO035BOOT`.

   {/* Image: Hold R while connecting USB-C and show XIAO035BOOT in the file manager. */}

2. **Entra en el modo de carga mientras se ejecuta Blink.** Después de cargar y ejecutar el ejemplo Blink de esta sección con el paquete de compatibilidad de XIAO para Arduino, mantén pulsado **R** durante unos 2 segundos. Suelta **R** cuando aparezca `XIAO035BOOT`.

   {/* Image: Hold R for about 2 seconds while Blink is running and show XIAO035BOOT in the file manager. */}

Cuando aparezca la unidad, haz clic en **Upload** en Arduino IDE.

**Reinicia el sketch actual.** Si el sketch en ejecución admite el reinicio por software, pulsa y suelta brevemente **R** para reiniciarlo.

¿No ves la unidad? Consulta [¿Qué hago si no encuentro XIAO035BOOT?](#xiao035boot-not-found).

:::

### Paso 3. Comprueba que Blink se está ejecutando

Después de la carga, el LED verde de usuario debería encenderse durante un segundo y apagarse durante otro, de forma repetida. El LED está conectado a `PA4` y se activa con nivel bajo.

{/* Image or GIF: the onboard green user LED blinking after upload. */}

## Carga manualmente un archivo UF2 {#upload-uf2-manually}

Si ya tienes un archivo de aplicación `.uf2` compilado para XIAO CH32X035 con la distribución **16K Bootloader (app at 0x4000)**, mantén pulsado **R** mientras vuelves a conectar el cable USB para abrir la unidad `XIAO035BOOT`. Copia el archivo en la unidad y espera a que termine la copia. Si la placa no se reinicia automáticamente, desconecta y vuelve a conectar el cable USB **sin mantener pulsado R**. Comprueba que la aplicación se ejecuta.

## Experimenta con los LED RGB

- Descarga el archivo ZIP siguiente

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>Ejemplo del LED RGB integrado</a>

**Paso 1.** Extrae el archivo ZIP y abre `OnboardRGB.ino` en Arduino IDE. El ejemplo incluye su controlador WS2812 y utiliza la compatibilidad con la placa instalada anteriormente.

**Paso 2.** Sigue los pasos de <a href="#upload-with-r-button">Entrar en el modo de carga con R</a> para cargar el sketch.

El LED RGB cambia gradualmente entre rojo, verde, azul y blanco. El LED verde de usuario independiente sigue parpadeando.

<div style={{textAlign:'center'}}>{/* RGB demo result */}</div>

## Gestión de batería y alimentación

Este ejemplo de Arduino mide el voltaje de la batería con el ADC integrado y muestra una lectura por segundo en el monitor serie de Arduino IDE.

- **Paso 1.** Prepara una XIAO CH32X035, un cable de datos USB-C y una batería.

- **Paso 2.** Descarga y extrae el <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">archivo ZIP del ejemplo de voltaje de batería para Arduino</a> y abre `XiaoCh32x035_BatteryVoltage.ino` en Arduino IDE. Conserva la estructura de carpetas extraída para que los archivos `.ino` y `.h` permanezcan en la misma carpeta del sketch.

  En Arduino IDE, selecciona **Tools > USB support (if available) > USB CDC Serial (default)** y sigue los pasos de [Entrar en el modo de carga con R](#upload-with-r-button).

<details>
<summary>XiaoCh32x035_BatteryVoltage.ino</summary>

```cpp
/*
 * 14-bat-voltage v2.1.0: battery voltage readout (F&P item 13)
 *
 * Chain: VBAT -> U6 GLF72101 load switch (EN = PB9, active high)
 *        -> R9/R10 10K+10K divider (1/2) -> PC0 = ADC1_IN10
 *        Battery voltage = PC0 voltage * 2.0  (schematic note, BSP BAT_DIV_FACTOR)
 * Board has NO battery connector: inject/measure the battery source at VBAT
 * against GND; see sample README for the wiring table.
 *
 * v2 adopts the verified 09-adc-scan ADC pattern:
 *  - direct SPL single-shot conversions instead of core analogRead()
 *    (on X035 the core never writes ADC_CTLR3, so the clock divider stays
 *    at its illegal reset encoding and the calibration block is compiled
 *    out - see 09-adc-scan spec appendix)
 *  - fADC = 48MHz/16 = 3MHz, matching the DS Table 3-25 error-spec
 *    conditions (offset/DNL/INL quoted at fADC=3MHz); also raises the RAIN
 *    limit for the divider's 5K source impedance (DS Table 3-24)
 *  - dummy conversion after each channel switch (Cs precharge) + a
 *    discarded VREFINT conversion to park Cs at ~1.2V between windows
 *    (WCH-official crosstalk mitigations)
 *  - v2.0: VREF_MV was the DMM-measured board LDO output (per-board
 *    constant). v2.1 replaces it with VREFINT self-calibration (same
 *    engine as 09-adc-scan v3): each round measures the internal
 *    reference (channel 15, DS Table 3-5: 1.16/1.2/1.24V, +-3.3%;
 *    directly selectable, no enable bit; slow sampling 11 cycles,
 *    dummy first + 16x averaged) and derives the actual ADC reference
 *
 *        K = 1200 * 4095 / raw_vrefint   (REF+ = VDDA, no VREF pin)
 *
 *    The 3V3 rail comes from VBUS via DCDC and drifts with port / load /
 *    temperature - a frozen DMM constant goes stale, K re-derives every
 *    round and tracks the rail. VDD is printed each line for DMM
 *    cross-check. Residual error: VREFINT tolerance (+-3.3% spec, the
 *    two chips measured so far were +0.5% / +3.2%) propagates 1:1 as a
 *    percentage + ADC INL/offset ~0.3% (gain error cancels ratiometric).
 *
 * Gating: the divider is switched by BAT_EN to keep its ~VBAT/20K (~210uA
 * @4.2V) leakage off the battery between measurements. Each 1s cycle opens
 * the switch for ~2ms only (enable -> 1ms settle -> dummy + 16 averaged
 * conversions -> disable).
 *
 * Console: USB CDC Serial at 115200 baud.
 */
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

- **Paso 4.** Vuelve a conectar el cable de datos USB-C. En Arduino IDE, selecciona el puerto serie de la placa en **Tools > Port**, abre **Tools > Serial Monitor** y selecciona **115200 baudios**. El programa imprime una línea por segundo con este formato.

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` es la tensión de la batería en milivoltios.
- `raw` es el valor bruto del ADC.
- `div` es el multiplicador de conversión de tensión. El divisor reduce a la mitad la tensión de la batería, por lo que el programa multiplica la lectura por 2.
- `VDD` es la tensión de referencia del ADC en milivoltios, estimada a partir de la referencia de tensión interna.

{/* Imagen: Cableado de la batería y lecturas de tensión en el monitor serie de Arduino IDE a través de USB-C. */}

{/*
## Reinicio por software con el botón R {#arduino-software-reset}

Después de añadir el código siguiente, pulsa brevemente **R** mientras la placa está encendida para reiniciar el programa en ejecución.

### Añadir el reinicio por software a tu programa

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

**Si tu programa tiene esperas largas:** Añade la función auxiliar siguiente antes de `setup()` y sustituye las llamadas como `delay(500);` por `waitWithReset(500);` para que se detecten las pulsaciones breves.

```cpp
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}
```

### Probar con Blink

Este ejemplo añade los pasos anteriores a Blink. Los tres destellos rápidos permiten ver cuándo se reinicia el programa.

<details>
<summary>Mostrar el programa Blink completo</summary>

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

Sigue los pasos de [Entrar en modo de carga con R](#upload-with-r-button). Una vez que el LED verde parpadee lentamente, mantén el USB conectado y pulsa brevemente **R**. Si el LED destella tres veces rápidamente y luego vuelve a parpadear lentamente, el programa se ha reiniciado.
*/}

{/* Imagen o GIF: parpadeo lento del LED verde → pulsación breve de R → tres destellos rápidos → se reanuda el parpadeo lento. */}

## Restaurar el gestor de arranque TinyUF2 integrado {#restore-tinyuf2}

<div style={{textAlign:'center'}}>{/* Botón BOOT y herramienta de recuperación ISP */}</div>

Utiliza este procedimiento de recuperación cuando TinyUF2 no esté presente o sea necesario restaurarlo. El kit de recuperación puede sobrescribir la aplicación existente.

**Paso 1.** Descarga y extrae el <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip" download="xiao-ch32x035-bootloader-recovery.zip">kit de recuperación del gestor de arranque XIAO CH32X035</a> y ejecuta `flash.bat` en Windows. Sigue las indicaciones de la herramienta para conectar el USB.

**Paso 2.** Desconecta el USB, mantén pulsado **B (BOOT)** y vuelve a conectar el USB. Suelta **B (BOOT)** después de uno o dos segundos. La placa entra en WCH USB ISP y la herramienta de recuperación escribe `tinyuf2.bin`.

**Paso 3.** Cuando la herramienta indique que la escritura y la verificación se han completado correctamente, desconecta el USB y sigue los pasos de <a href="#upload-with-r-button">Entrar en modo de carga con R</a> para comprobar si aparece `XIAO035BOOT`.

## Solución de problemas

### P1: ¿Qué hago si no encuentro XIAO035BOOT? {#xiao035boot-not-found}

Si `XIAO035BOOT` no aparece en tu gestor de archivos, comprueba que el cable USB admita la transferencia de datos y, a continuación, mantén pulsado R mientras vuelves a conectar el USB a otro puerto de tu ordenador (consulta [Entrar en modo de carga con R](#upload-with-r-button)). Si la unidad sigue sin aparecer, consulta [Restaurar el gestor de arranque TinyUF2 integrado](#restore-tinyuf2).

### P2: ¿Qué hago si la herramienta de recuperación de TinyUF2 no puede abrir el dispositivo en Windows?

Si Windows detecta el dispositivo WCH USB ISP pero `flash.bat` no puede abrirlo, utiliza [Zadig](https://zadig.akeo.ie/) para instalar el controlador WinUSB para ese dispositivo.

1. Sigue las instrucciones de [Restaurar el gestor de arranque TinyUF2 integrado](#restore-tinyuf2) para entrar en modo WCH USB ISP manteniendo pulsado **B (BOOT)** mientras conectas el USB.
2. En Zadig, selecciona **Options > List All Devices**. Selecciona el dispositivo WCH USB ISP con el ID USB `1A86:55E0`. Si ese ID no aparece, comprueba que la placa haya entrado en modo ISP.
3. Selecciona **WinUSB** como controlador de destino y haz clic en **Install Driver** o **Replace Driver**.
4. Ejecuta `flash.bat` de nuevo. Cuando la escritura y la verificación se completen correctamente, sigue los pasos de [Entrar en modo de carga con R](#upload-with-r-button) y comprueba que `XIAO035BOOT` aparezca en tu gestor de archivos.

## Recursos

**Diseño de hardware**

- **📄[Hoja de datos]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[Esquema]** [Esquema de XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[Archivos de diseño de PCB]**
  - [Proyecto KiCad de XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)

<!-- - **[GitHub]** [SDK de WCH CH32X035 y ejemplos de referencia](https://github.com/openwch/ch32x035)
- **[GitHub]** [Núcleo de WCH para Arduino](https://github.com/openwch/arduino_core_ch32) -->

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte distintas formas de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
