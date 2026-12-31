# Getting Started with Seeed Studio XIAO CH32X035

URL: https://wiki.seeedstudio.com/xiao-ch32x035-getting-started/

![Seeed Studio XIAO CH32X035](https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html)

## Introduction

Seeed Studio XIAO CH32X035 is a compact RISC-V development board that brings the WCH CH32X035G8U6 microcontroller to the classic XIAO form factor. The microcontroller features a 32-bit QingKe V4C core running at up to 48 MHz, native full-speed USB, a 12-bit ADC, and hardware timers with PWM output. The board also includes an addressable RGB LED and a battery voltage sensing circuit for space-constrained sensor, USB peripheral, and battery-powered applications.

### Features

- **Compact XIAO Form Factor.** The classic XIAO layout brings common interfaces to the board edges for sensors and expansion boards.
- **RISC-V with Native USB.** The CH32X035G8U6 combines a QingKe V4C RISC-V core with native full-speed USB device support.
- **Onboard Peripherals.** An addressable RGB LED and battery voltage sensing circuit support status indication and battery monitoring.

### Specifications

| Product | XIAO CH32X035 |
| --- | --- |
| **Processor** | WCH CH32X035G8U6<br>QingKe V4C RISC-V core, up to 48 MHz |
| **RAM** | 20 KB SRAM |
| **Flash** | 62 KB on-chip Flash (46 KB available for applications with the default TinyUF2 layout) |
| **LEDs** | Green user LED x 1<br>Addressable RGB LED x 1 |
| **Interfaces** | GPIO x 18<br>ADC inputs x 10<br>PWM x 17<br>UART x 1 (default)<br>I²C x 1<br>SPI x 1<br>USB Type-C x 1 |
| **Buttons** | RESET button x 1<br>BOOT button x 1 |
| **Software Compatibility** | Arduino IDE, PlatformIO (Arduino framework) |

## Hardware Overview

### Front

 [![XIAO CH32X035 front pinout](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png)](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png)

### Back

 [![XIAO CH32X035 back pinout](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png)](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png)

## Pin Map

| XIAO Pin | Function | Chip Pin | Alternate Functions | Description | Arduino Name |
| --- | --- | --- | --- | --- | --- |
| 5V | VBUS |  |  | USB VBUS power |  |
| GND | GND |  |  | Power ground |  |
| 3V3 | 3V3_OUT |  |  | 3.3 V output from the onboard regulator |  |
| D0 | A0 | PA0 | TIM2_CH1 | GPIO, ADC AIN0, PWM | 0 |
| D1 | A1 | PA1 | TIM2_CH2 | GPIO, ADC AIN1, PWM | 1 |
| D2 | A2 | PA2 | TIM2_CH3, USART2_TX | GPIO, ADC AIN2, PWM, UART TX | 2 |
| D3 | A3 | PA3 | TIM2_CH4, TIM3_CH1, USART2_RX | GPIO, ADC AIN3, PWM, UART RX | 3 |
| D4 | SDA | PC19 | I²C1 SDA, SWCLK, TIM2_CH1, TIM3_CH1 | GPIO, I²C data, SWD clock, PWM | 4 |
| D5 | SCL | PC18 | I²C1 SCL, SWDIO, TIM3_CH2 | GPIO, I²C clock, SWD data, PWM | 5 |
| D6 | TX | PB10 | USART1_TX, TIM1_CH2 | GPIO, UART TX, PWM | 6 |
| D7 | RX | PB11 | USART1_RX, TIM1_CH3 | GPIO, UART RX, PWM | 7 |
| D8 | SCK | PA5 | SPI1_SCK | GPIO, ADC AIN5, SPI clock | 8 |
| D9 | MISO | PA6 | SPI1_MISO, TIM3_CH1 | GPIO, ADC AIN6, SPI MISO, PWM | 9 |
| D10 | MOSI | PA7 | SPI1_MOSI, TIM3_CH2 | GPIO, ADC AIN7, SPI MOSI, PWM | 10 |
| D11 | A4 | PC3 | TIM1_CH4 | GPIO, ADC AIN13, PWM | 11 |
| D12 | A5 | PB0 | TIM1_CH2N, USART4_TX | GPIO, ADC AIN8, PWM, UART TX | 12 |
| D13 | SS | PB3 | TIM2_CH3/CH3N, USART3_TX | GPIO, SPI software chip select, PWM, UART TX | 13 |
| D14 | TP4 | PB4 | TIM2_CH4, TIM3_CH1, USART3_RX | GPIO, PWM, UART RX | 14 |
| D15 | TP11 | PB1 | TIM1_CH3N, USART4_RX | GPIO, ADC AIN9, PWM, UART RX | 15 |
| D16 | TP10 | PB6 | TIM1_CH1N | GPIO, PWM | 16 |
| D17 | TP9 | PB7 | TIM1_CH2N | GPIO, PWM | 17 |
| User LED | LED_BUILTIN | PA4 |  | GPIO, active-low green user LED | LED_BUILTIN |
| RGB LED | PIN_NEOPIXEL | PB8 |  | GPIO, onboard RGB LED data | PIN_NEOPIXEL |
| RESET | K1 | PB12 |  | GPIO, active-low button input | USER_BTN |
| Battery sense | A6 | PC0 |  | ADC AIN10, battery voltage sensing | A6 |
| Battery sense enable | BAT_EN | PB9 |  | GPIO, active-high battery sensing enable | PB9 |

## Getting Started

### Hardware Preparation

You will need:

- 1 × Seeed Studio XIAO CH32X035
- 1 × computer
- 1 × USB Type-C cable

> **TIP**: Use a USB Type-C cable that supports data transfer.

### Software Preparation

The recommended programming tool for the XIAO CH32X035 is the Arduino IDE, so as part of the software preparation, you will need to complete the Arduino installation.

> **TIP**: If this is your first time using Arduino, we highly recommend you to refer to [Getting Started with Arduino](https://wiki.seeedstudio.com/Getting_Started_with_Arduino/).

- **Step 1.** Download and Install the stable version of Arduino IDE according to your operating system.

 [**Download Arduino IDE**](https://www.arduino.cc/en/software)

- **Step 2.** Launch the Arduino application.
- **Step 3.** Add the WCH development board package index.

  In **File > Preferences > Additional boards manager URLs**, add this URL and click **OK**:

  ```text
  https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
  ```

   ![WCH development index in Additional Boards Manager URLs](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png)
- **Step 4.** Install the WCH core and add XIAO board support.

  Open **Tools > Board > Boards Manager...**, search for **CH32**, and install WCH's **CH32 MCU EVT Boards**.

> **NOTE**:
> While XIAO CH32X035 support is under review for inclusion in the WCH Arduino core, you can use this package to add board support.
>
> Before running the script, install version `1.0.8-dev.4` of WCH’s **CH32 MCU EVT Boards** package from **Boards Manager** in Arduino IDE. Once the core is installed, follow the steps below for your operating system.
>
> **[Tab: Windows]**
>
> 1. Close Arduino IDE. Download and extract the [XIAO CH32X035 Arduino Support Package](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip).
> 2. Open PowerShell in the folder containing `install.ps1` and run:
>
>   ```powershell
>   powershell -ExecutionPolicy Bypass -File .\install.ps1
>   ```
>
> **[Tab: macOS]**
>
> These steps require a Mac with Apple silicon. Intel-based Macs are not supported by this version of the WCH toolchain.
>
> 1. Close Arduino IDE.
> 2. Open Terminal and run the entire block below. It downloads the support package to `~/Downloads/XIAO-CH32X035`, extracts it, and runs the installer.
>
>   ```bash
>   dir="$HOME/Downloads/XIAO-CH32X035"
>   zip="$dir/xiao-ch32x035-arduino-support-v1.1.zip"
>   mkdir -p "$dir" &&
>     curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip' -o "$zip" &&
>     unzip -oq "$zip" -d "$dir" &&
>     bash "$dir/xiao-ch32x035-arduino-kit/install.sh"
>   ```
>
> When the script finishes, reopen Arduino IDE and select **Seeed Studio XIAO CH32X035** from **Tools > Board**.

## Upload your first program with Arduino IDE

This example blinks the onboard green LED.

### Step 1. Open the Blink demo

After adding XIAO CH32X035 board support, open Arduino IDE and choose **File > Examples > 01.Basics > Blink** to open the built-in Blink example.

 ![Opening Blink from File > Examples > 01.Basics in Arduino IDE](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png)

Select **Seeed Studio XIAO CH32X035**, then check these settings in the **Tools** menu:

- **Flash layout:** `16K Bootloader (app at 0x4000)`
- **Upload method:** `UF2`
- **USB support (if available):** Select `USB CDC Serial (default)`

 ![XIAO CH32X035 selected in Arduino IDE with the 16K bootloader layout, UF2 upload method, and USB CDC Serial](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png)

### Step 2. Enter upload mode with R

1. Disconnect the USB-C cable from the board.
2. Hold **R (RESET)** while reconnecting the USB-C data cable. Release **R** when the computer shows the `XIAO035BOOT` drive.
3. Once `XIAO035BOOT` appears in your file manager, click **Upload** in Arduino IDE. **Before uploading, make sure Python 3 is installed on your computer.**

   ![Upload button in the Arduino IDE toolbar](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-05-arduino-click-upload.png)

> **TIP**:
> The **R** button has two functions: entering upload mode and restarting the current sketch.
>
> 1. **Enter upload mode**
>
>     - **When USB-C is disconnected:** Hold **R** and plug in the USB-C cable. Release **R** when `XIAO035BOOT` appears.
>
>        ![Hold R while connecting USB-C to open the XIAO035BOOT drive](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-connect-usb-uf2-drive.gif)
>     - **While a sketch is running:** Hold **R** for about 2 seconds, then release it when `XIAO035BOOT` appears. The running sketch must support entering upload mode with a long press of R.
>
>        ![Hold R for about 2 seconds to open the XIAO035BOOT drive](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-2s-uf2-drive.gif)
>
>   Don't see the drive? See What if I can't find XIAO035BOOT?.
> 2. **Restart the current sketch**
>
>     - Briefly press and release **R** to restart the sketch.

### Step 3. Check that Blink is running

After uploading, the green user LED should repeatedly turn on for one second and off for one second. The LED is connected to `PA4` and is active low.

 ![The onboard green user LED blinking while the Blink sketch runs](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-07-blink-green-led.gif)

## Upload UF2 file manually

You can also upload a sketch manually with TinyUF2 instead of clicking Upload in Arduino IDE. Use a `.uf2` file built for the XIAO CH32X035 with the **16K Bootloader (app at 0x4000)** flash layout.

1. Follow Enter upload mode with R to open the `XIAO035BOOT` drive.
2. Drag the `.uf2` file onto the `XIAO035BOOT` drive.

After a successful upload, the board exits upload mode and runs the new sketch. For example, after uploading Blink, the green user LED turns on for one second and off for one second, repeatedly.

## Play with RGB LEDs

The XIAO CH32X035 has one onboard **WS2812B** addressable RGB LED. The example below shows how to control it with Arduino IDE.

Download the ZIP file below.

📄 **[ZIP]** [Onboard RGB Example](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip)

<details>
<summary>View OnboardRGB.ino</summary>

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

**Step 1.** Extract the ZIP file and open `OnboardRGB/OnboardRGB.ino` in Arduino IDE. Keep the included `WS2812_CH32.cpp` and `WS2812_CH32.h` files in the same folder as the sketch.

**Step 2.** Follow the steps in Enter upload mode with R to upload the sketch.

The onboard green user LED and the RGB LED take turns lighting up, one second at a time. Each time the RGB LED lights up, it advances to the next color: red, green, then blue.

 ![The onboard green user LED and RGB LED taking turns lighting up](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-08-onboard-rgb-demo.gif)

## Battery & Power Management

This Arduino example measures battery voltage with the onboard ADC and displays a reading in the Arduino IDE Serial Monitor once per second.

- **Step 1.** Prepare a XIAO CH32X035, a USB-C data cable, and a battery.
- **Step 2.** Download and extract the [Arduino battery voltage example ZIP](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip), then open `XiaoCh32x035_BatteryVoltage.ino` in Arduino IDE. Keep the extracted folder structure so the `.ino` and `.h` files stay in the same sketch folder.

  In Arduino IDE, select **Tools > USB support (if available) > USB CDC Serial (default)**, then follow the steps in Enter upload mode with R.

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

- **Step 3.** Disconnect the USB-C data cable. Connect the battery positive lead to VBAT and the negative lead to GND.
- **Step 4.** Reconnect the USB-C data cable. In Arduino IDE, select the board's serial port under **Tools > Port**, then open **Tools > Serial Monitor** and select **115200 baud**. The sketch prints one line per second in this format.

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` is the battery voltage in millivolts.
- `raw` is the raw ADC count.
- `div` is the voltage conversion multiplier. The divider halves the battery voltage, so the sketch multiplies the reading by 2.
- `VDD` is the ADC reference voltage in millivolts, estimated from the internal voltage reference.

 ![Battery voltage readings in the Arduino IDE Serial Monitor](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-09-battery-voltage-serial-monitor.png)

> **WARNING**: The USB CDC serial port selected here is for viewing serial output only and cannot be used to upload UF2 files. To upload a sketch, follow Enter upload mode with R.

## Restore the Onboard TinyUF2 Bootloader

If any of the following occurs, try restoring the TinyUF2 bootloader:

- The board cannot enter UF2 upload mode.
- A short press of R cannot reset the sketch.
- A long press of R cannot open the UF2 drive while a sketch is running.
- The TinyUF2 bootloader has been overwritten.

> **CAUTION**: Recovery may overwrite the current application. Back it up and disconnect the battery, external power, and other WCH boards.

### Step 1. Flash the bootloader

**[Tab: Windows]**

1. Download and extract the [XIAO CH32X035 Bootloader Recovery Kit](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip).
2. Install the WinUSB driver using Zadig.

<details>
<summary>Zadig driver installation steps</summary>

1. Open [Zadig](https://zadig.akeo.ie/) and select **Options > List All Devices**.
2. Hold **B (BOOT)** while reconnecting USB-C. Select **USB Module** (`1A86:55E0`) only.
3. If the current driver is already **WinUSB**, skip installation. Otherwise, select **WinUSB** on the right and click **Install Driver** or **Replace Driver**.

   ![Select USB Module (1A86:55E0) and replace the driver with WinUSB](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-install-winusb.png)
4. Hold **B** while reconnecting USB-C again. Confirm **WinUSB** on the left, then close Zadig.

   ![Confirm the current driver is WinUSB](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-confirm-winusb.png)

If USB Module disappears, re-enter USB ISP mode with B.

</details>

1. Double-click `flash.bat` and approve the administrator prompt.
2. When prompted, hold **B (BOOT)** while reconnecting USB-C. Release B after one to two seconds. If USB ISP is already detected, flashing starts automatically.

**[Tab: macOS]**

No additional USB driver is required. Run the following commands in Terminal to download, extract, and launch the recovery tool.

```bash
dir="$HOME/Downloads/XIAO-CH32X035"
zip="$dir/xiao-ch32x035-bootloader-recovery.zip"
mkdir -p "$dir" &&
  curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip' -o "$zip" &&
  unzip -oq "$zip" -d "$dir" &&
  bash "$dir/xiao-ch32x035-bootloader-kit-1.0.2/flash.sh"
```

When prompted, hold **B (BOOT)** while reconnecting USB-C. Release B after one to two seconds.

 ![Terminal log showing the bootloader flash verification and success message](https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-flashed-successfully.png)

When `Bootloader flashed successfully.` appears, continue to Step 2.

### Step 2. Upload the Blink UF2

1. Disconnect USB-C.
2. Hold **R (RESET)** while reconnecting USB-C. Release R when `XIAO035BOOT` appears.
3. Drag the included [XIAO-CH32X035-Blink-v2.uf2](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO-CH32X035-Blink-v2.uf2) file onto the drive.

The board restarts and the onboard green user LED blinks.

## Troubleshooting

### Q1: What if I can't find XIAO035BOOT?

If `XIAO035BOOT` does not appear in your file manager, check that the USB cable supports data transfer, then hold R while reconnecting USB to a different port on your computer (see Enter upload mode with R). If the drive still does not appear, see Restore the onboard TinyUF2 bootloader.

## Resources

**Hardware Design**

- **📄[Datasheet]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[Schematic]** [XIAO CH32X035 Schematic](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[PCB Design Files]**

    - [XIAO CH32X035 KiCad Project](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)
- **🗃️[PCB Design Libraries]**

    - [XIAO Series KiCad Footprints](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
    - [XIAO Series KiCad SCH Symbols](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **🗃️[3D Model]** [XIAO CH32X035 3D Model](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_3D.zip)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
