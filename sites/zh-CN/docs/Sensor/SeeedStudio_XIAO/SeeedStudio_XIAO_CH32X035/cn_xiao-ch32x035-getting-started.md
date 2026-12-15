---
description: Seeed Studio XIAO CH32X035 入门指南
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
---

# Seeed Studio XIAO CH32X035 入门指南

<div style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/xiao-ch32x035-product.png" alt="Seeed Studio XIAO CH32X035" style={{width:280, maxWidth:'100%', height:'auto'}}/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" aria-disabled="true" target="_blank">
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
| **处理器** | WCH CH32X035G8U6<br/>48 MHz QingKe V4C RISC-V 内核 |
| **RAM** | 20 KB SRAM |
| **闪存** | 62 KB |
| **LED** | 绿色用户 LED x 1<br/>可寻址 RGB LED x 1 |
| **接口** | GPIO x 18<br/>ADC 输入 x 10<br/>PWM x 17<br/>UART x 1（默认）<br/>I²C x 1<br/>SPI x 1<br/>USB Type-C x 1 |
| **按键** | RESET 按键 x 1<br/>BOOT 按键 x 1 |
| **软件兼容性** | Arduino IDE、PlatformIO（Arduino 框架） |

</div>

## 硬件概览

### 正面

<div style={{textAlign:'center'}}>{/* Front board overview */}</div>

### 背面

<div style={{textAlign:'center'}}>{/* Back board overview */}</div>

## 引脚映射

<div style={{textAlign:'center'}}>{/* Pinout diagram */}</div>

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

推荐使用 Arduino IDE 为 XIAO CH32X035 编程，因此在软件准备阶段，您需要完成 Arduino 的安装。

:::tip
如果这是您第一次使用 Arduino，强烈建议您参考 [Arduino 入门指南](https://wiki.seeedstudio.com/cn/Getting_Started_with_Arduino/)。
:::

- **步骤 1.** 根据您的操作系统下载并安装稳定版 Arduino IDE。

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>下载 Arduino IDE</font></span></strong></a>
</div>

- **步骤 2.** 启动 Arduino 应用程序。

- **步骤 3.** 添加 WCH 开发板包索引。

    在 **File > Preferences > Additional boards manager URLs** 中添加以下 URL，然后点击 **OK**：

    ```text
    https://raw.githubusercontent.com/openwch/arduino_core_ch32/dev-index/package_ch32v_dev_index.json
    ```

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-01-arduino-board-index.png" alt="WCH development index in Additional Boards Manager URLs" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

- **步骤 4.** 安装 WCH 核心并添加 XIAO 开发板支持。

    打开 **Tools > Board > Boards Manager...**，搜索 **CH32**，然后安装 WCH 的 **CH32 MCU EVT Boards** 的 **1.0.8-dev.1** 版本。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-02-arduino-wch-board-package.png" alt="CH32 MCU EVT Boards version 1.0.8-dev.1 installed in Arduino IDE" style={{width:560, maxWidth:'100%', height:'auto'}}/></div>

:::note

由于官方开发板支持目前仍在审核中，安装 WCH 核心后，必须在 Windows 上解压 XIAO Arduino 支持包并运行其中的 `install.ps1`，然后才能选择开发板。该脚本会向 WCH 核心添加 XIAO CH32X035 开发板配置和 UF2 上传支持。

{/* XIAO Arduino 支持包下载 */}

:::

## 使用 Arduino IDE 上传第一个程序 {#run-your-first-blink-program}

此示例使板载绿色 LED 闪烁。

### 步骤 1. 打开 Blink 示例

添加 XIAO CH32X035 开发板支持后，打开 Arduino IDE 并选择 **File > Examples > 01.Basics > Blink**，打开内置的 Blink 示例。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-04-arduino-open-blink-example.png" alt="Opening Blink from File > Examples > 01.Basics in Arduino IDE" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

选择 **Seeed Studio XIAO CH32X035**，然后在 **Tools** 菜单中检查以下设置：

- **闪存布局：** `16K Bootloader (app at 0x4000)`
- **上传方式：** `UF2`

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-CH32X035/getting-started/gs-03-arduino-xiao-tools-settings.png" alt="Seeed Studio XIAO CH32X035 selected with the 16K Bootloader flash layout and UF2 upload method" style={{width:1000, maxWidth:'100%', height:'auto'}}/></div>

### 步骤 2. 使用 R 按钮进入上传模式 {#upload-with-r-button}

1. 从开发板上拔下 USB-C 线缆。
2. 按住 **R（RESET）**，同时重新连接 USB-C 数据线。当计算机显示 `XIAO035BOOT` 驱动器时，松开 **R**。
3. 文件管理器中出现 `XIAO035BOOT` 后，在 Arduino IDE 中点击 **Upload**。

:::tip[使用 R 按钮]

**上传程序**

1. **上电时进入上传模式。** 拔下 USB-C 线缆，然后按住 **R** 并重新连接 USB-C 线缆。出现 `XIAO035BOOT` 时松开 **R**。

   {/* 图片：连接 USB-C 时按住 R，并在文件管理器中显示 XIAO035BOOT。 */}

2. **在 Blink 运行时进入上传模式。** 使用 XIAO Arduino 支持包上传并运行本节的 Blink 示例后，按住 **R** 约 2 秒。出现 `XIAO035BOOT` 时松开 **R**。

   {/* 图片：在 Blink 运行时按住 R 约 2 秒，并在文件管理器中显示 XIAO035BOOT。 */}

驱动器出现后，在 Arduino IDE 中点击 **Upload**。

**重启当前程序。** 如果正在运行的程序支持软件复位，短按并松开 **R** 即可重启。

没有看到驱动器？请参阅[找不到 XIAO035BOOT 怎么办？](#xiao035boot-not-found)。

:::

### 步骤 3. 检查 Blink 是否正在运行

上传后，绿色用户 LED 应反复亮起一秒、熄灭一秒。该 LED 连接到 `PA4`，低电平有效。

{/* 图片或 GIF：上传后板载绿色用户 LED 闪烁。 */}

## 手动上传 UF2 文件 {#upload-uf2-manually}

如果已有使用 **16K Bootloader (app at 0x4000)** 布局为 XIAO CH32X035 构建的应用程序 `.uf2` 文件，请按住 **R** 并重新连接 USB，以打开 `XIAO035BOOT` 驱动器。将文件复制到该驱动器并等待复制完成。如果开发板没有自动重启，请**不要按住 R**，拔下并重新连接 USB。检查应用程序是否运行。

## 体验 RGB LED

- 下载下方的 ZIP 文件

📄 **[ZIP]** <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-onboard-rgb.zip" download>板载 RGB 示例</a>

**步骤 1.** 解压 ZIP 文件，并在 Arduino IDE 中打开 `OnboardRGB.ino`。该示例包含其 WS2812 驱动程序，并使用上面安装的开发板支持包。

**步骤 2.** 按照<a href="#upload-with-r-button">使用 R 按钮进入上传模式</a>中的步骤上传程序。

RGB LED 在红色、绿色、蓝色和白色之间渐变。独立的绿色用户 LED 继续闪烁。

<div style={{textAlign:'center'}}>{/* RGB 示例运行结果 */}</div>

## 电池与电源管理

此 Arduino 示例使用板载 ADC 测量电池电压，并每秒在 Arduino IDE 的串口监视器中显示一次读数。

- **步骤 1.** 准备一块 XIAO CH32X035、一根 USB-C 数据线和一块电池。

- **步骤 2.** 下载并解压 <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XiaoCh32x035_BatteryVoltage.zip" download="XiaoCh32x035_BatteryVoltage.zip">Arduino 电池电压示例 ZIP 文件</a>，然后在 Arduino IDE 中打开 `XiaoCh32x035_BatteryVoltage.ino`。保留解压后的文件夹结构，使 `.ino` 和 `.h` 文件位于同一个程序文件夹中。

  在 Arduino IDE 中，选择 **Tools > USB support (if available) > USB CDC Serial (default)**，然后按照[使用 R 按钮进入上传模式](#upload-with-r-button)中的步骤操作。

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

- **步骤 3.** 断开 USB-C 数据线。将电池正极连接到 VBAT，负极连接到 GND。

- **步骤 4.** 重新连接 USB-C 数据线。在 Arduino IDE 中，通过 **Tools > Port** 选择开发板的串口，然后打开 **Tools > Serial Monitor** 并选择 **115200 波特率**。程序每秒按以下格式输出一行。

```text
BAT: <mV>mV(raw=<count>,div=2,VDD=<mV>mV)
```

- `BAT` 是以毫伏为单位的电池电压。
- `raw` 是原始 ADC 计数值。
- `div` 是电压转换倍数。分压器将电池电压减半，因此程序将读数乘以 2。
- `VDD` 是以毫伏为单位的 ADC 参考电压，根据内部电压基准估算得出。

{/* 图片：电池接线以及通过 USB-C 在 Arduino IDE 串口监视器中显示的电压读数。 */}

{/*
## R 按钮软件复位 {#arduino-software-reset}

添加以下代码后，在开发板通电时短按 **R**，即可重新启动正在运行的程序。

### 为程序添加软件复位功能

**步骤 1.** 在 `setup()` 之前添加以下代码：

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

**步骤 2.** 在 `setup()` 内添加以下代码：

```cpp
pinMode(resetButton, INPUT_PULLUP);
```

**步骤 3.** 在 `loop()` 内添加以下代码：

```cpp
checkResetButton();
```

**如果程序中有较长的延时：**在 `setup()` 之前添加以下辅助函数，然后将 `delay(500);` 等调用替换为 `waitWithReset(500);`，以免漏掉短按操作。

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

此示例将上述步骤添加到 Blink 中。三次快速闪烁可帮助你观察程序何时重新启动。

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

按照[使用 R 按钮进入上传模式](#upload-with-r-button)中的步骤操作。绿色 LED 开始缓慢闪烁后，保持 USB 连接并短按 **R**。如果 LED 快速闪烁三次后恢复缓慢闪烁，则表示程序已重新启动。
*/}

{/* 图片或动图：绿色 LED 缓慢闪烁 → 短按 R → 快速闪烁三次 → 恢复缓慢闪烁。 */}

## 恢复板载 TinyUF2 引导程序 {#restore-tinyuf2}

<div style={{textAlign:'center'}}>{/* BOOT 按钮和 ISP 恢复工具 */}</div>

当 TinyUF2 缺失或需要恢复时，请使用此恢复流程。恢复工具包可能会覆盖现有应用程序。

**步骤 1.** 下载并解压 <a href="https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/xiao-ch32x035-bootloader-recovery.zip" download="xiao-ch32x035-bootloader-recovery.zip">XIAO CH32X035 引导程序恢复工具包</a>，然后在 Windows 上运行 `flash.bat`。按照工具提示连接 USB。

**步骤 2.** 断开 USB，按住 **B (BOOT)**，然后重新连接 USB。一到两秒后松开 **B (BOOT)**。开发板进入 WCH USB ISP 模式，恢复工具将写入 `tinyuf2.bin`。

**步骤 3.** 工具报告写入和验证成功后，断开 USB，并按照<a href="#upload-with-r-button">使用 R 按钮进入上传模式</a>中的步骤检查是否出现 `XIAO035BOOT`。

## 故障排除

### 问题 1：找不到 XIAO035BOOT 怎么办？ {#xiao035boot-not-found}

如果文件管理器中未出现 `XIAO035BOOT`，请检查 USB 线是否支持数据传输，然后按住 R 并将 USB 重新连接到计算机的另一个端口（参见[使用 R 按钮进入上传模式](#upload-with-r-button)）。如果驱动器仍未出现，请参见[恢复板载 TinyUF2 引导程序](#restore-tinyuf2)。

### 问题 2：TinyUF2 恢复工具无法在 Windows 上打开设备怎么办？

如果 Windows 检测到 WCH USB ISP 设备，但 `flash.bat` 无法打开该设备，请使用 [Zadig](https://zadig.akeo.ie/) 为该设备安装 WinUSB 驱动程序。

1. 按照[恢复板载 TinyUF2 引导程序](#restore-tinyuf2)中的说明，在连接 USB 时按住 **B (BOOT)**，进入 WCH USB ISP 模式。
2. 在 Zadig 中，选择 **Options > List All Devices**。选择 USB ID 为 `1A86:55E0` 的 WCH USB ISP 设备。如果没有该 ID，请检查开发板是否已进入 ISP 模式。
3. 选择 **WinUSB** 作为目标驱动程序，然后点击 **Install Driver** 或 **Replace Driver**。
4. 再次运行 `flash.bat`。写入和验证成功后，按照[使用 R 按钮进入上传模式](#upload-with-r-button)中的步骤操作，并检查文件管理器中是否出现 `XIAO035BOOT`。

## 资源

**硬件设计**

- **📄[数据手册]** [CH32X035DS0](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/CH32X035DS0.PDF)
- **📄[原理图]** [XIAO CH32X035 原理图](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH_261202.pdf)
- **🗃️[PCB 设计文件]**
  - [XIAO CH32X035 KiCad 项目](https://files.seeedstudio.com/wiki/XIAO-CH32X035/downloads/getting-started/XIAO_CH32X035_V1.00_SCH%26PCB_261202.zip)

<!-- - **[GitHub]** [WCH CH32X035 SDK 和参考示例](https://github.com/openwch/ch32x035)
- **[GitHub]** [WCH Arduino 核心库](https://github.com/openwch/arduino_core_ch32) -->

## 技术支持与产品讨论

感谢你选择我们的产品！我们致力于为你提供多种支持，确保你使用我们的产品时获得尽可能顺畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
