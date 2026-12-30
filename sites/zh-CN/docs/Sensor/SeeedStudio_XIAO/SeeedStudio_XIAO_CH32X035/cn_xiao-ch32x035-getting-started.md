---
description: "搭载 WCH CH32X035G8U6 QingKe V4C RISC-V（48 MHz、62 KB Flash、20 KB SRAM）的开发板，具有 18 个 GPIO、10 个 ADC 输入、17 个 PWM 通道、原生 USB Type-C、TinyUF2 和 RGB LED。"
title: Seeed Studio XIAO CH32X035 入门指南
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
url: https://wiki.seeedstudio.com/cn/xiao-ch32x035-getting-started/
updatedAt: '2026-12-16'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Seeed Studio XIAO CH32X035 入门指南

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product-hero.jpg" alt="Seeed Studio XIAO CH32X035" style={{width:600, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-CH32X035-p-7083.html" target="_blank">
  <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
  </a>
</div><br></br>

## 简介

Seeed Studio XIAO CH32X035 是一款紧凑型 RISC-V 开发板，采用经典的 XIAO 外形设计，搭载 WCH CH32X035G8U6 微控制器。该微控制器配备最高运行频率为 48 MHz 的 32 位 QingKe V4C 内核、原生全速 USB、12 位 ADC 以及支持 PWM 输出的硬件定时器。开发板还配备可寻址 RGB LED 和电池电压检测电路，适用于空间受限的传感器、USB 外设和电池供电应用。

### 特性

- **紧凑的 XIAO 外形设计。** 经典的 XIAO 布局将常用接口引出至开发板边缘，方便连接传感器和扩展板。
- **支持原生 USB 的 RISC-V。** CH32X035G8U6 集成 QingKe V4C RISC-V 内核，并支持原生全速 USB 设备功能。
- **板载外设。** 可寻址 RGB LED 和电池电压检测电路支持状态指示和电池监测。

### 规格

<div class="xiao-specifications">

| 产品 | XIAO CH32X035 |
|---------|-----------|
| **处理器** | WCH CH32X035G8U6<br/>QingKe V4C RISC-V 内核，最高 48 MHz |
| **内存** | 20 KB SRAM |
| **闪存** | 62 KB 片上闪存（采用默认 TinyUF2 布局时，应用程序可用 46 KB） |
| **LED** | 绿色用户 LED x 1<br/>可寻址 RGB LED x 1 |
| **接口** | GPIO x 18<br/>ADC 输入 x 10<br/>PWM x 17<br/>UART x 1（默认）<br/>I²C x 1<br/>SPI x 1<br/>USB Type-C x 1 |
| **按键** | RESET 按键 x 1<br/>BOOT 按键 x 1 |
| **软件兼容性** | Arduino IDE、PlatformIO（Arduino 框架） |

</div>

## 硬件概览

### 正面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-front.png" alt="XIAO CH32X035 front pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

### 背面

<div style={{textAlign:'center'}}><a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-00-pinout-back.png" alt="XIAO CH32X035 back pinout" loading="lazy" style={{width:1000,maxWidth:'100%',height:'auto'}}/></a></div>

## 引脚映射


<div class="xiao-pin-map">
  <table>
    <tr><th align="center">XIAO 引脚</th><th align="center">功能</th><th align="center">芯片引脚</th><th align="center">复用功能</th><th align="center">说明</th><th align="center">Arduino 名称</th></tr>
    <tr><td align="center">5V</td><td align="center">VBUS</td><td align="center"></td><td align="center"></td><td align="center">USB VBUS 电源</td><td align="center"></td></tr>
    <tr><td align="center">GND</td><td align="center">GND</td><td align="center"></td><td align="center"></td><td align="center">电源地</td><td align="center"></td></tr>
    <tr><td align="center">3V3</td><td align="center">3V3_OUT</td><td align="center"></td><td align="center"></td><td align="center">板载稳压器的 3.3 V 输出</td><td align="center"></td></tr>
    <tr><td align="center">D0</td><td align="center">A0</td><td align="center">PA0</td><td align="center">TIM2_CH1</td><td align="center">GPIO、ADC AIN0、PWM</td><td align="center">0</td></tr>
    <tr><td align="center">D1</td><td align="center">A1</td><td align="center">PA1</td><td align="center">TIM2_CH2</td><td align="center">GPIO、ADC AIN1、PWM</td><td align="center">1</td></tr>
    <tr><td align="center">D2</td><td align="center">A2</td><td align="center">PA2</td><td align="center">TIM2_CH3, USART2_TX</td><td align="center">GPIO、ADC AIN2、PWM、UART TX</td><td align="center">2</td></tr>
    <tr><td align="center">D3</td><td align="center">A3</td><td align="center">PA3</td><td align="center">TIM2_CH4, TIM3_CH1, USART2_RX</td><td align="center">GPIO、ADC AIN3、PWM、UART RX</td><td align="center">3</td></tr>
    <tr><td align="center">D4</td><td align="center">SDA</td><td align="center">PC19</td><td align="center">I²C1 SDA, SWCLK, TIM2_CH1, TIM3_CH1</td><td align="center">GPIO、I²C 数据、SWD 时钟、PWM</td><td align="center">4</td></tr>
    <tr><td align="center">D5</td><td align="center">SCL</td><td align="center">PC18</td><td align="center">I²C1 SCL, SWDIO, TIM3_CH2</td><td align="center">GPIO、I²C 时钟、SWD 数据、PWM</td><td align="center">5</td></tr>
    <tr><td align="center">D6</td><td align="center">TX</td><td align="center">PB10</td><td align="center">USART1_TX, TIM1_CH2</td><td align="center">GPIO、UART TX、PWM</td><td align="center">6</td></tr>
    <tr><td align="center">D7</td><td align="center">RX</td><td align="center">PB11</td><td align="center">USART1_RX, TIM1_CH3</td><td align="center">GPIO、UART RX、PWM</td><td align="center">7</td></tr>
    <tr><td align="center">D8</td><td align="center">SCK</td><td align="center">PA5</td><td align="center">SPI1_SCK</td><td align="center">GPIO、ADC AIN5、SPI 时钟</td><td align="center">8</td></tr>
    <tr><td align="center">D9</td><td align="center">MISO</td><td align="center">PA6</td><td align="center">SPI1_MISO, TIM3_CH1</td><td align="center">GPIO、ADC AIN6、SPI MISO、PWM</td><td align="center">9</td></tr>
    <tr><td align="center">D10</td><td align="center">MOSI</td><td align="center">PA7</td><td align="center">SPI1_MOSI, TIM3_CH2</td><td align="center">GPIO、ADC AIN7、SPI MOSI、PWM</td><td align="center">10</td></tr>
    <tr><td align="center">D11</td><td align="center">A4</td><td align="center">PC3</td><td align="center">TIM1_CH4</td><td align="center">GPIO、ADC AIN13、PWM</td><td align="center">11</td></tr>
    <tr><td align="center">D12</td><td align="center">A5</td><td align="center">PB0</td><td align="center">TIM1_CH2N, USART4_TX</td><td align="center">GPIO、ADC AIN8、PWM、UART TX</td><td align="center">12</td></tr>
    <tr><td align="center">D13</td><td align="center">SS</td><td align="center">PB3</td><td align="center">TIM2_CH3/CH3N, USART3_TX</td><td align="center">GPIO、SPI 软件片选、PWM、UART TX</td><td align="center">13</td></tr>
    <tr><td align="center">D14</td><td align="center">TP4</td><td align="center">PB4</td><td align="center">TIM2_CH4, TIM3_CH1, USART3_RX</td><td align="center">GPIO、PWM、UART RX</td><td align="center">14</td></tr>
    <tr><td align="center">D15</td><td align="center">TP11</td><td align="center">PB1</td><td align="center">TIM1_CH3N, USART4_RX</td><td align="center">GPIO、ADC AIN9、PWM、UART RX</td><td align="center">15</td></tr>
    <tr><td align="center">D16</td><td align="center">TP10</td><td align="center">PB6</td><td align="center">TIM1_CH1N</td><td align="center">GPIO、PWM</td><td align="center">16</td></tr>
    <tr><td align="center">D17</td><td align="center">TP9</td><td align="center">PB7</td><td align="center">TIM1_CH2N</td><td align="center">GPIO、PWM</td><td align="center">17</td></tr>
    <tr><td align="center">用户 LED</td><td align="center">LED_BUILTIN</td><td align="center">PA4</td><td align="center"></td><td align="center">GPIO，低电平有效的绿色用户 LED</td><td align="center">LED_BUILTIN</td></tr>
    <tr><td align="center">RGB LED</td><td align="center">PIN_NEOPIXEL</td><td align="center">PB8</td><td align="center"></td><td align="center">GPIO，板载 RGB LED 数据</td><td align="center">PIN_NEOPIXEL</td></tr>
    <tr><td align="center">RESET</td><td align="center">K1</td><td align="center">PB12</td><td align="center"></td><td align="center">GPIO，低电平有效的按键输入</td><td align="center">USER_BTN</td></tr>
    <tr><td align="center">电池检测</td><td align="center">A6</td><td align="center">PC0</td><td align="center"></td><td align="center">ADC AIN10，电池电压检测</td><td align="center">A6</td></tr>
    <tr><td align="center">电池检测使能</td><td align="center">BAT_EN</td><td align="center">PB9</td><td align="center"></td><td align="center">GPIO，高电平有效的电池检测使能</td><td align="center">PB9</td></tr>
  </table>
</div>

## 入门指南

### 硬件准备

您需要准备：

- 1 × Seeed Studio XIAO CH32X035
- 1 × 电脑
- 1 × USB Type-C 数据线

<br></br>

:::tip
请使用支持数据传输的 USB Type-C 数据线。
:::

### 软件准备

推荐使用 Arduino IDE 为 XIAO CH32X035 编程，因此您需要在软件准备阶段完成 Arduino 的安装。

:::tip
如果您是第一次使用 Arduino，强烈建议您参考 [Arduino 入门指南](https://wiki.seeedstudio.com/cn/Getting_Started_with_Arduino/)。
:::

- **步骤 1.** 根据您的操作系统下载并安装稳定版 Arduino IDE。

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>下载 Arduino IDE</font></span></strong></a>
</div>

- **步骤 2.** 启动 Arduino 应用程序。

- **步骤 3.** 添加 WCH 开发板软件包索引。

    在 **File > Preferences > Additional boards manager URLs** 中添加以下 URL，然后点击 **OK**：

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **步骤 4.** 安装 WCH 核心并添加 XIAO 开发板支持。

    打开 **Tools > Board > Boards Manager...**，搜索 **CH32**，然后安装 WCH 的 **CH32 MCU EVT Boards**。


:::note

XIAO CH32X035 支持正在接受审核，以便纳入 WCH Arduino 核心；在此期间，您可以使用此软件包添加开发板支持。

运行脚本前，请在 Arduino IDE 的 **Boards Manager** 中安装 `1.0.8-dev.4` 版本的 WCH **CH32 MCU EVT Boards** 软件包。安装核心后，请按照下方适用于您操作系统的步骤操作。

<Tabs>
<TabItem value="windows" label="Windows" default>

1. 关闭 Arduino IDE。下载并解压 [XIAO CH32X035 Arduino 支持包](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-arduino-support-v1.1.zip)。
2. 在包含 `install.ps1` 的文件夹中打开 PowerShell 并运行：

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```

</TabItem>
<TabItem value="macos" label="macOS">

这些步骤需要配备 Apple 芯片的 Mac。此版本的 WCH 工具链不支持基于 Intel 的 Mac。

1. 关闭 Arduino IDE。
2. 打开终端并运行下方的整个代码块。它会将支持包下载到 `~/Downloads/XIAO-CH32X035`，解压并运行安装程序。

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

脚本运行完成后，重新打开 Arduino IDE，然后从 **Tools > Board** 中选择 **Seeed Studio XIAO CH32X035**。

:::

## 使用 Arduino IDE 上传第一个程序 {#run-your-first-blink-program}

此示例会使板载绿色 LED 闪烁。

### 步骤 1. 打开 Blink 示例

添加 XIAO CH32X035 开发板支持后，打开 Arduino IDE 并选择 **File > Examples > 01.Basics > Blink**，以打开内置的 Blink 示例。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

选择 **Seeed Studio XIAO CH32X035**，然后在 **Tools** 菜单中检查以下设置：

- **Flash 布局：** `16K Bootloader (app at 0x4000)`
- **上传方式：** `UF2`
- **USB 支持（如有）：** 选择 `USB CDC Serial (default)`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="XIAO CH32X035 selected in Arduino IDE with the 16K bootloader layout, UF2 upload method, and USB CDC Serial" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### 步骤 2. 使用 R 按钮进入上传模式 {#upload-with-r-button}

1. 从开发板上拔下 USB-C 线缆。
2. 按住 **R（RESET）**，同时重新连接 USB-C 数据线。当计算机显示 `XIAO035BOOT` 驱动器时，松开 **R**。
3. 文件管理器中出现 `XIAO035BOOT` 后，点击 Arduino IDE 中的 **Upload**。**上传前，请确保计算机已安装 Python 3。**

   <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-05-arduino-click-upload.png" alt="Upload button in the Arduino IDE toolbar" style={{width:850, maxWidth:'100%', height:'auto'}}/></div>

:::tip

**R** 按钮有两个功能：进入上传模式和重启当前程序。

1. **进入上传模式**
   - **USB-C 未连接时：** 按住 **R** 并插入 USB-C 线缆。出现 `XIAO035BOOT` 时松开 **R**。

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-connect-usb-uf2-drive.gif" alt="Hold R while connecting USB-C to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   - **程序运行时：** 按住 **R** 约 2 秒，出现 `XIAO035BOOT` 时松开。正在运行的程序必须支持通过长按 R 进入上传模式。

     <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-06-hold-r-2s-uf2-drive.gif" alt="Hold R for about 2 seconds to open the XIAO035BOOT drive" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

   没有看到驱动器？请参阅[找不到 XIAO035BOOT 怎么办？](#未找到XIAO035BOOT)。

2. **重启当前程序**
   - 短按并松开 **R**，即可重启程序。

:::

### 步骤 3. 检查 Blink 是否正在运行

上传后，绿色用户 LED 应反复亮起一秒、熄灭一秒。该 LED 连接到 `PA4`，低电平有效。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-07-blink-green-led.gif" alt="The onboard green user LED blinking while the Blink sketch runs" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## 手动上传 UF2 文件 {#upload-uf2-manually}

您也可以使用 TinyUF2 手动上传程序，而无需点击 Arduino IDE 中的 Upload。请使用针对 XIAO CH32X035 构建、采用 **16K Bootloader (app at 0x4000)** Flash 布局的 `.uf2` 文件。

1. 按照[使用 R 按钮进入上传模式](#使用R按钮上传)中的步骤打开 `XIAO035BOOT` 驱动器。
2. 将 `.uf2` 文件拖到 `XIAO035BOOT` 驱动器中。

上传成功后，开发板会退出上传模式并运行新程序。例如，上传 Blink 后，绿色用户 LED 会反复亮起一秒、熄灭一秒。

## 使用 RGB LED

XIAO CH32X035 板载一个 **WS2812B** 可寻址 RGB LED。以下示例展示如何使用 Arduino IDE 控制它。

下载下方的 ZIP 文件。

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>板载 RGB 示例</a>

<details>
<summary>查看 OnboardRGB.ino</summary>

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

**步骤 1.** 解压 ZIP 文件，然后在 Arduino IDE 中打开 `OnboardRGB/OnboardRGB.ino`。将随附的 `WS2812_CH32.cpp` 和 `WS2812_CH32.h` 文件与草图保存在同一文件夹中。

**步骤 2.** 按照<a href="#upload-with-r-button">使用 R 按钮进入上传模式</a>中的步骤上传草图。

板载绿色用户 LED 和 RGB LED 交替亮起，每次持续一秒。RGB LED 每次亮起时都会切换到下一种颜色：红色、绿色，然后是蓝色。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-08-onboard-rgb-demo.gif" alt="The onboard green user LED and RGB LED taking turns lighting up" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

## 电池与电源管理

此 Arduino 示例使用板载 ADC 测量电池电压，并每秒在 Arduino IDE 串口监视器中显示一次读数。

- **步骤 1.** 准备一块 XIAO CH32X035、一根 USB-C 数据线和一块电池。

- **步骤 2.** 下载并解压 <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">Arduino 电池电压示例 ZIP 文件</a>，然后在 Arduino IDE 中打开 `XiaoCh32x035_BatteryVoltage.ino`。保留解压后的文件夹结构，使 `.ino` 和 `.h` 文件位于同一个草图文件夹中。

  在 Arduino IDE 中，选择 **Tools > USB support (if available) > USB CDC Serial (default)**，然后按照[使用 R 按钮进入上传模式](#使用-R-按钮上传)中的步骤操作。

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

- **步骤 3.** 断开 USB-C 数据线。将电池正极连接到 VBAT，负极连接到 GND。

- **步骤 4.** 重新连接 USB-C 数据线。在 Arduino IDE 中，通过 **Tools > Port** 选择开发板的串口，然后打开 **Tools > Serial Monitor** 并选择 **115200 baud**。草图每秒按以下格式输出一行。

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` 是电池电压，单位为毫伏。
- `raw` 是 ADC 原始计数值。
- `div` 是电压转换倍数。分压器将电池电压减半，因此草图将读数乘以 2。
- `VDD` 是 ADC 参考电压，单位为毫伏，根据内部基准电压估算得出。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-09-battery-voltage-serial-monitor.png" alt="Battery voltage readings in the Arduino IDE Serial Monitor" style={{width:740, maxWidth:'100%', height:'auto'}}/></div>

:::warning

此处选择的 USB CDC 串口仅用于查看串口输出，不能用于上传 UF2 文件。要上传草图，请按照[使用 R 按钮进入上传模式](#使用-R-按钮上传)中的步骤操作。

:::

{/*
## R 按钮软件复位 {#arduino-software-reset}

添加以下代码后，在开发板通电时短按 **R**，即可重新启动正在运行的草图。

### 为草图添加软件复位功能

**步骤 1.** 在 `setup()` 上方添加以下代码：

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

**步骤 2.** 在 `setup()` 内添加以下代码行：

```cpp
pinMode(resetButton, INPUT_PULLUP);
```

**步骤 3.** 在 `loop()` 内添加以下代码行：

```cpp
checkResetButton();
```

**如果您的程序中有较长的延时：** 在 `setup()` 上方添加下面的辅助函数，然后将 `delay(500);` 等调用替换为 `waitWithReset(500);`，以免漏掉短按操作。

```cpp
void waitWithReset(unsigned long durationMs) {
  const unsigned long start = millis();
  while (millis() - start < durationMs) {
    checkResetButton();
    delay(5);
  }
}
```

### 使用 Blink 测试

此示例将上述步骤添加到 Blink 中。快速闪烁三次可让您观察到程序何时重启。

<details>
<summary>显示完整的 Blink 程序</summary>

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

按照[使用 R 按钮进入上传模式](#使用-R-按钮上传)中的步骤操作。绿色 LED 开始缓慢闪烁后，保持 USB 连接并短按 **R**。如果 LED 快速闪烁三次，然后恢复缓慢闪烁，则表示程序已重启。
*/}


## 恢复板载 TinyUF2 引导加载程序 {#restore-tinyuf2}

如果出现以下任一情况，请尝试恢复 TinyUF2 引导加载程序：

- 开发板无法进入 UF2 上传模式。
- 短按 R 无法重置程序。
- 程序运行时，长按 R 无法打开 UF2 驱动器。
- TinyUF2 引导加载程序已被覆盖。

:::caution
恢复操作可能会覆盖当前应用程序。请先备份，并断开电池、外部电源和其他 WCH 开发板。
:::

### 步骤 1. 烧录引导加载程序

<Tabs>
<TabItem value="windows" label="Windows" default>

1. 下载并解压 [XIAO CH32X035 引导加载程序恢复工具包](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip)。
2. 使用 Zadig 安装 WinUSB 驱动程序。

<details>
<summary>Zadig 驱动程序安装步骤</summary>

1. 打开 [Zadig](https://zadig.akeo.ie/) 并选择 **Options > List All Devices**。
2. 按住 **B (BOOT)** 的同时重新连接 USB-C。仅选择 **USB Module**（`1A86:55E0`）。
3. 如果当前驱动程序已经是 **WinUSB**，请跳过安装。否则，在右侧选择 **WinUSB**，然后点击 **Install Driver** 或 **Replace Driver**。

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-install-winusb.png" alt="Select USB Module (1A86:55E0) and replace the driver with WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>
4. 再次按住 **B** 的同时重新连接 USB-C。确认左侧显示 **WinUSB**，然后关闭 Zadig。

   <div style={{textAlign:'center'}}><img loading="lazy" src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-zadig-confirm-winusb.png" alt="Confirm the current driver is WinUSB" style={{width:480, maxWidth:'100%', height:'auto'}}/></div>

如果 USB Module 消失，请使用 B 重新进入 USB ISP 模式。

</details>

3. 双击 `flash.bat` 并批准管理员权限提示。
4. 出现提示时，按住 **B (BOOT)** 的同时重新连接 USB-C。一到两秒后松开 B。如果已检测到 USB ISP，烧录将自动开始。

</TabItem>
<TabItem value="macos" label="macOS">

无需额外的 USB 驱动程序。在终端中运行以下命令，下载、解压并启动恢复工具。

```bash
dir="$HOME/Downloads/XIAO-CH32X035"
zip="$dir/xiao-ch32x035-bootloader-recovery.zip"
mkdir -p "$dir" &&
  curl -fLsS 'https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip' -o "$zip" &&
  unzip -oq "$zip" -d "$dir" &&
  bash "$dir/xiao-ch32x035-bootloader-kit-1.0.2/flash.sh"
```

出现提示时，按住 **B (BOOT)** 的同时重新连接 USB-C。一到两秒后松开 B。

</TabItem>
</Tabs>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-bootloader-flashed-successfully.png" alt="Terminal log showing the bootloader flash verification and success message" style={{width:1000, maxWidth:'100%', aspectRatio:'1680 / 480', objectFit:'cover', objectPosition:'bottom'}}/></div>

出现 `Bootloader flashed successfully.` 后，继续执行步骤 2。

### 步骤 2. 上传 Blink UF2

1. 断开 USB-C。
2. 按住 **R (RESET)** 的同时重新连接 USB-C。出现 `XIAO035BOOT` 后松开 R。
3. 将随附的 <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO-CH32X035-Blink-v2.uf2" download="XIAO-CH32X035-Blink-v2.uf2">XIAO-CH32X035-Blink-v2.uf2</a> 文件拖到该驱动器中。

开发板重启，板载绿色用户 LED 开始闪烁。

## 故障排除

### 问题 1：找不到 XIAO035BOOT 怎么办？ {#xiao035boot-not-found}

如果文件管理器中未出现 `XIAO035BOOT`，请检查 USB 线缆是否支持数据传输，然后按住 R，同时将 USB 重新连接到计算机的另一个端口（参见[使用 R 按钮进入上传模式](#使用-R-按钮上传)）。如果驱动器仍未出现，请参见[恢复板载 TinyUF2 引导加载程序](#恢复-TinyUF2)。

## 资源

**硬件设计**

- **📄[数据手册]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[原理图]** [XIAO CH32X035 原理图](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[PCB 设计文件]**
  - [XIAO CH32X035 KiCad 项目](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)
- **🗃️[PCB 设计库]**
  - [XIAO 系列 KiCad 封装](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip)
  - [XIAO 系列 KiCad 原理图符号](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip)
- **🗃️[3D 模型]** [XIAO CH32X035 3D 模型](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_3D.zip)

<!-- - **[GitHub]** [WCH CH32X035 SDK 和参考示例](https://github.com/openwch/ch32x035)
- **[GitHub]** [WCH Arduino 核心库](https://github.com/openwch/arduino_core_ch32) -->

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
