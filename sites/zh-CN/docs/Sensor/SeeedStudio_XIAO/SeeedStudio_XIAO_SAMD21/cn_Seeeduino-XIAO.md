---
description: "搭载 Microchip ATSAMD21G18A Arm Cortex-M0+（48 MHz、256 KB 闪存、32 KB SRAM）的开发板，具有 11 个模拟/数字引脚和 D0 DAC；Plus 版本具有 30 个 GPIO 和锂离子电池 PMIC。"
title: Seeed Studio XIAO SAMD21 系列入门指南
keywords:
  - xiao
image: https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/get_sarted.webp
slug: /Seeeduino-XIAO
sku: 110010004, 102010388, 102010328
last_update:
  date: 12/30/2026
  author: shuxu hu
createdAt: '2023-01-16'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/cn/Seeeduino-XIAO/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# Seeed Studio XIAO SAMD21 系列入门指南

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO SAMD21</th>
   <th>Seeed Studio XIAO SAMD21 Plus</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-plus-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0-p-4426.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## 概述

Seeed Studio XIAO SAMD21 原名 Seeeduino XIAO，是 [Seeed Studio XIAO 家族](https://www.seeedstudio.com/xiao-series-page)的首款产品。该家族是一系列功能强大、兼容 Arduino 的拇指大小开发板。它搭载了功能强大的低功耗微控制器 ATSAMD21G18A-MU。这块小巧的开发板处理性能出色，同时功耗较低。它体积小巧，可用于可穿戴设备和小型项目。

Seeed Studio XIAO SAMD21 有 14 个引脚，通过引脚复用可提供 11 个数字接口、11 个模拟接口、10 个 PWM 接口（d1-d10）、1 个 DAC 输出引脚 D0、1 个 SWD 焊盘接口、1 个 I2C 接口、1 个 SPI 接口、1 个 UART 接口、串行通信指示灯（T/R）和闪烁指示灯（L）。LED（电源、L、RX、TX）的颜色分别为绿色、黄色、蓝色和蓝色。此外，Seeed Studio XIAO SAMD21 配有 Type-C 接口，可用于供电和下载代码。板上有两个复位触点，将其短接即可复位开发板。

XIAO SAMD21 Plus 搭载 Microchip SAMD21G18A ARM Cortex-M0+ 32 位处理器，为小巧多功能的 XIAO SAMD21 带来了更高的灵活性和扩展性。Plus 版本保留了兼容 Arduino、MicroPython 和 PlatformIO 等所有强大功能，同时重新设计了半孔和背面焊盘布局，提供额外的 16 个 GPIO、集成锂离子电池管理、专用复位和启动按钮，以及板载可编程 WS2812 RGB LED。它非常适合高级物联网项目、电池供电的可穿戴设备、嵌入式应用和可投入生产的 SoM 设计。

## 文档

关于 **Seeed Studio XIAO SAMD21** 的使用有两份侧重点不同的文档，请参考下表：

|[**Seeed 编写的文档**](https://wiki.seeedstudio.com/cn/Seeeduino-XIAO/)|[**Nanase 编写的文档**](https://wiki.seeedstudio.com/cn/Seeeduino-XIAO-by-Nanase/)|
|---|---|
|引脚图|接口|
|Seeed Studio XIAO SAMD21 入门指南|Seeed Studio XIAO SAMD21 搭配 MicroSD 卡（SPI）|
|Seeed Studio XIAO SAMD21 GPIO 使用方法|Seeed Studio XIAO SAMD21 搭配 GPS（UART）|
|Seeed Studio XIAO SAMD21 资源|单周期 IOBUS|

<!-- ### Seeed Studio XIAO SAMD21 上的 CircuitPython

- 通过 [**Seeed Studio XIAO SAMD21 上的 CircuitPython **](https://wiki.seeedstudio.com/cn/Seeeduino-XIAO-CircuitPython)开始使用。 -->

## 特性

- 强大的 MCU：Microchip ATSAMD21G18A Arm® Cortex®-M0+ 处理器，主频 48 MHz，配备 256 KB 闪存、32 KB SRAM，并支持原生 USB。
- 扩展的 I/O：XIAO SAMD21 Plus 保留标准的 14 引脚 XIAO 布局，并通过背面 1.27 mm SMD 半孔增加 16 个 GPIO，支持 PWM、DAC、I2C、UART、SPI、I2S 和 SWD。
- 集成电源管理：支持直接连接锂离子电池、板载充电、防倒灌保护和充电状态指示。
- 灵活开发：兼容 Arduino IDE、PlatformIO、CircuitPython 和 TinyGo。
- 小巧且适配生态系统：保持适合面包板使用的 21 × 17.8 mm XIAO 外形尺寸，同时采用标准化的 XIAO Plus 背面布局，便于设计扩展板和定制载板。

## 规格

<!-- | 产品名称 | Seeed Studio XIAO SAMD21 |
|-------------|-------------------------|
| **芯片组** | [Microchip SAMD21G18](https://www.microchip.com/en-us/product/atsamd21g18 ) |
| **处理器** | ARM Cortex-M0+ 处理器，运行频率最高为 48 MHz |
| **内存** | 32KB SRAM |
| **闪存** | 256KB 闪存 |
| **接口** | GPIO 引脚 x14<br/>数字引脚 x11<br/>模拟引脚 x11<br/>DAC x1<br/>I2C x1<br/>UART x1<br/>SPI x1 |
| **板载** | 用户 LED x1<br/>电源 LED x1<br/>串行通信状态 LED（TX/RX 指示灯）x2 |
| **无线连接** | / |
| **电源** | 输入电压（Type-C）：5V<br/>输入电压（BAT）：5V |
| **最大输出** | 5V@500mA<br/>3.3V@200mA |
| **软件兼容性** | Arduino、PlatformIO、MicroPython、CircuitPython、Zephyr<br/>[XIAO 系列展示 - Seeed Studio Wiki](https://wiki.seeedstudio.com/cn/xiao_topic_page/ ) |
| **工作温度** | -40 至 85°C |
| **尺寸** | 21×17.8mm |
| **产品版本** | [Seeed Studio XIAO SAMD21（预焊接）- Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-Pre-Soldered-p-4747.html  )<br/>[Seeed Studio XIAO SAMD21 - Arduino 微控制器 - SAMD21 Cortex M0+（3 件装）- Seeed Studio](https://www.seeedstudio.com/Seeeduino-XIAO-3Pcs-p-4546.html  ) | -->

<table>
  <tbody>
    <tr>
      <th>产品名称</th>
      <td>Seeed Studio XIAO SAMD21</td>
      <td>Seeed Studio XIAO SAMD21 Plus</td>
    </tr>
    <tr>
      <th>芯片组</th>
      <td colspan="2">
        <a href="https://www.microchip.com/en-us/product/atsamd21g18">
          Microchip SAMD21G18
        </a>
      </td>
    </tr>
    <tr>
      <th>处理器</th>
      <td colspan="2">Arm® Cortex®-M0+ 处理器，运行频率最高为 48 MHz</td>
    </tr>
    <tr>
      <th>内存</th>
      <td colspan="2">32 KB SRAM</td>
    </tr>
    <tr>
      <th>闪存</th>
      <td colspan="2">256 KB 闪存</td>
    </tr>
    <tr>
      <th>接口</th>
      <td>
        GPIO 引脚 ×14<br />
        数字引脚 ×11<br />
        模拟引脚 ×11<br />
        DAC ×1<br />
        I2C ×1<br />
        UART ×1<br />
        SPI ×1
      </td>
      <td>
        GPIO 引脚 ×30<br />
        数字引脚 ×27<br />
        模拟引脚 ×11<br />
        DAC ×1<br />
        I2C ×2<br />
        UART ×1<br />
        SPI ×1<br />
        I2S ×1
      </td>
    </tr>
    <tr>
      <th>板载</th>
      <td>
        用户 LED ×1<br />
        电源 LED ×1<br />
        TX/RX 状态 LED ×2
      </td>
      <td>
        用户 LED ×1<br />
        复位按钮 ×1<br />
        启动按钮 ×1
      </td>
    </tr>
    <tr>
      <th>电池管理</th>
      <td>无</td>
      <td>板载 PMIC</td>
    </tr>
    <tr>
      <th>电源</th>
      <td>
        输入电压（Type-C）：5 V<br />
        BAT 输入：不支持
      </td>
      <td>
        输入电压（Type-C）：5 V<br />
        BAT 输入：3.7 V 单节锂离子/锂聚合物电池
      </td>
    </tr>
    <tr>
      <th>BAT 至 3V3 防倒灌保护</th>
      <td>无</td>
      <td>有</td>
    </tr>
    <tr>
      <th>工作温度</th>
      <td colspan="2">-40°C 至 85°C</td>
    </tr>
    <tr>
      <th>尺寸</th>
      <td colspan="2">21 × 17.8 mm</td>
    </tr>
    <tr>
      <th>软件兼容性</th>
      <td colspan="2">
        Arduino、PlatformIO、MicroPython、CircuitPython、Zephyr 等
      </td>
    </tr>
  </tbody>
</table>

## **硬件概述**

<Tabs>
<TabItem value="XIAO SAMD21" label="XIAO SAMD21" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">探索交互式引脚图</a>
</div>

### XIAO SAMD21 正面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_front_pinout.png" style={{width:1000, height:'auto'}}/></div>

### XIAO SAMD21 背面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_SAMD21_back_pinout.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>

<TabItem value="XIAO SAMD21 Plus" label="XIAO SAMD21 Plus">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">探索交互式引脚图</a>
</div>

### XIAO SAMD21 Plus 正面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Front.png" style={{width:1000, height:'auto'}}/></div>

### XIAO SAMD21 Plus 背面

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-SAMD21-Plus-Back.png" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

:::caution
对于通用 I/O 引脚：
MCU 的工作电压为 3.3V。连接到通用 I/O 引脚的输入电压如果高于 3.3V，可能会损坏芯片。

对于电源引脚：
内置的 DC-DC 转换电路可将 5V 电压转换为 3.3V，因此可以通过 VIN-PIN 和 5V-PIN 使用 5V 电源为设备供电。

务必注意，XIAO SAMD21 背面的 VIN 和 GND 焊盘并非设计用于直接连接电池，尤其是可充电锂电池（LiPo/Li-Ion）。该开发板缺少安全运行所必需的电池管理电路。这些焊盘只是绕过开发板内置保护二极管的另一组电源输入点。如果希望使用电池为项目供电，必须使用提供充电和保护功能的专用外部电池管理模块，然后将该模块的稳压输出连接到 XIAO 的 5V 引脚。

使用时请注意，不要掀起屏蔽罩。
:::

## 引脚映射

<!-- | XIAO 引脚        | 功能      | 芯片引脚  |   描述      |
| :-------:      | :-----:        | :----------:         |       :---:     |
|5V              |VBUS             |                                      | 电源输入/输出     |
| GND           |                 |                                      |                          |
| 3V3           |   3V3_OUT              |                                |    电源输出           |
|D0             |  模拟         |   PA02                                |     GPIO, ADC            |
| D1            |   模拟        |   PA04                                |        GPIO, ADC         |
| D2            |     模拟      | PA10                                  |    GPIO, ADC             |
| D3            |    模拟       |  PA11                                 |     GPIO, ADC            |
| D4            |  模拟,SDA   	| PA08		                              | GPIO, I2C 数据, ADC        |
| D5            |  模拟,SCL     |	PA09	                                |	GPIO, I2C 时钟, ADC       |
| D6            | 模拟,TX       |  	PB08	                               |	GPIO, UART 发送, ADC |  
| D7            |模拟,RX	      |  PB09	                                |   	GPIO, UART 接收, ADC |
|D8             | 模拟,SPI_SCK  | 	PA07	                              |	GPIO, SPI 时钟, ADC   |
|D9             | 模拟,SPI_MISO |  	PA05                                |		GPIO, SPI 数据, ADC  |
|D10            | 模拟,SPI_MOSI |  PA06	                                | 	GPIO, SPI 数据         |
|复位          |                 |  RES	                                |	复位                  |
|TX_LED         |                 |   PA19	                              |	TX_LED                 |
|RX_LED         |                 | PA18	                                |	RX_LED                 |
|Power_LED     |          |        VBUS	                                |       	CHG-LED_红色      |
|USER_LED       |                 |   PA17	                              |	用户指示灯_黄色      | -->

| XIAO 引脚    | 功能           | XIAO SAMD21   | XIAO SAMD21 Plus | 描述                                                |
| :---------- | :----------------- | :------------ | :---------------- | :--------------------------------------------------------- |
| 5V          | VBUS               | VBUS          | VBUS              | USB 5 V 电源输入/输出                                 |
| GND         | GND                | GND           | GND               | 接地                                                     |
| 3V3         | 3V3_OUT            | 3V3_OUT       | 3V3_OUT           | 3.3 V 电源输出                                         |
| D0          | A0 / DAC           | PA02          | PA02              | GPIO、ADC AIN0、DAC 输出；无硬件 PWM                |
| D1          | A1                 | PA04          | PA04              | GPIO、ADC AIN4                                             |
| D2          | A2                 | PA10          | PA10              | GPIO、ADC AIN18                                            |
| D3          | A3                 | PA11          | PA11              | GPIO、ADC AIN19                                            |
| D4          | SDA0               | PA08          | PA08              | GPIO、ADC AIN16、I2C 数据                                  |
| D5          | SCL0               | PA09          | PA09              | GPIO、ADC AIN17、I2C 时钟                                 |
| D6          | TX                 | PB08          | PB08              | GPIO、ADC AIN2、UART 发送                              |
| D7          | RX                 | PB09          | PB09              | GPIO、ADC AIN3、UART 接收                               |
| D8          | SCK                | PA07          | PA07              | GPIO、ADC AIN7、SPI 时钟                                  |
| D9          | MISO               | PA05          | PA05              | GPIO、ADC AIN5、SPI 数据输入                             |
| D10         | MOSI               | PA06          | PA06              | GPIO、ADC AIN6、SPI 数据输出                            |
| D11         | TX_LED             | PA19          | -                 | XIAO SAMD21 内部 TX LED；Plus 上未定义        |
| D12         | GPIO               | PA18 (RX_LED) | PA28              | Plus 扩展 GPIO                                        |
| D13         | SCL1               | PA17 (USER_LED) | PA17            | Plus 扩展 GPIO 和 I2C1 时钟                         |
| D14         | SDA1               | -             | PA16              | Plus 扩展 GPIO 和 I2C1 数据                          |
| D15         | GPIO               | -             | PA15              | Plus 扩展 GPIO                                        |
| D16         | GPIO               | -             | PA14              | Plus 扩展 GPIO                                        |
| D17         | GPIO               | -             | PA13              | Plus 扩展 GPIO                                        |
| D18         | GPIO               | -             | PA12              | Plus 扩展 GPIO                                        |
| D19         | I2S_SD             | -             | PA19              | Plus 扩展 GPIO 和 I2S 数据                           |
| D20         | I2S_SCK            | -             | PA20              | Plus 扩展 GPIO 和 I2S 时钟                          |
| D21         | I2S_WS             | -             | PA21              | Plus 扩展 GPIO 和 I2S 字选择                    |
| D22         | GPIO               | -             | PB10              | Plus 扩展 GPIO                                        |
| D23         | GPIO               | -             | PB11              | Plus 扩展 GPIO                                        |
| D24         | GPIO               | -             | PB23              | Plus 扩展 GPIO                                        |
| D25         | GPIO               | -             | PA23              | Plus 扩展 GPIO                                        |
| D26         | GPIO               | -             | PB2               | Plus 扩展 GPIO                                        |
| D27         | GPIO               | -             | PA18              | Plus 扩展 GPIO                                        |
| VBAT_EN     | 电池使能     | -             | PB2               | Plus 电池电源控制                              |
| AIN11_VBAT  | 电压读取       | -             | PB3               | 读取 Plus 上的电池电压                           |
| 复位       | RESETN             | RESETN        | RESETN            | 低电平有效的复位输入，封装引脚 40                     |
| TX_LED      | LED                | PA19          | -                 | 原版开发板 TX 指示灯，低电平有效                    |
| RX_LED      | LED                | PA18          | -                 | 原版开发板 RX 指示灯，低电平有效                    |
| USER_LED    | LED                | PA17          | -                 | 原版开发板用户 LED，低电平有效                        |
| POWER_LED   | 电源指示灯    | 3V3           | -                 | 原版开发板绿色电源 LED；不是 MCU GPIO            |
| RGB_LED     | WS2812B 数据       | -             | PA27              | Plus 可寻址 RGB LED 数据                              |
| USER_BUTTON | 按钮             | -             | PB22              | Plus 用户按钮，低电平有效                               |
| VBAT_EN     | 电池 ADC 使能 | -             | PB02              | 启用电池电压测量                        |
| AIN11_VBAT  | 电池 ADC        | -             | PB03 / AIN11      | 通过 1/2 分压器读取电池电压                      |
| CHARGE_LED  | 充电指示灯 | -             | -                 | Plus 硬件控制的充电 LED；不是 MCU GPIO     |
| SWDIO       | SWD 调试          | PA31          | PA31              | 串行线调试数据                                     |
| SWCLK       | SWD 调试          | PA30          | PA30              | 串行线调试时钟                                    |

## 进入引导加载程序模式

### 适用于 XIAO SAMD21

有时用户编程过程失败后，Seeed Studio XIAO SAMD21 的端口可能会消失。我们可以通过以下操作解决此问题：

- 将 Seeed Studio XIAO SAMD21 连接到计算机。
- 使用镊子或短导线将图中的 RST 引脚短接两次。
- 橙色 LED 闪烁后亮起。

此时，芯片进入引导加载程序模式，烧录端口会再次出现。SAMD21 芯片有两个分区，一个用于引导加载程序，另一个用于用户程序。产品出厂时会在系统存储器中烧录引导加载程序代码。我们可以通过上述步骤切换模式。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-reset.gif" alt="pir" width={600} height="auto" /></p>

### 适用于 XIAO SAMD21 Plus

将 XIAO SAMD21 Plus 连接到计算机。连续按两次复位按钮，即可进入引导加载程序模式。

### 复位

如果要复位 Seeed Studio XIAO SAMD21，请执行以下步骤：

- 将 Seeed Studio XIAO SAMD21 连接到计算机。
- 使用镊子或短导线将 RST 引脚短接**一次**
- 橙色 LED 闪烁后亮起。

请注意：板载 LED 的工作方式与 Arduino 上的相反。在 Seeed Studio XIAO SAMD21 上，需要将引脚拉低，而在其他微控制器上则需要将其拉高。  

### 中断

Seeed Studio XIAO SAMD21 上的所有引脚都支持中断，但 5 号引脚和 7 号引脚不能同时使用。有关中断的更多详情，请查看[此处](https://github.com/Seeed-Studio/ArduinoCore-samd/blob/master/variants/XIAO_m0/variant.cpp)。

## 入门指南

### 硬件

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO SAMD21</th>
   <th>Seeed Studio XIAO SAMD21 Plus</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/xiao-samd21-plus-pre.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeeduino-XIAO-Arduino-Microcontroller-SAMD21-Cortex-M0-p-4426.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-SAMD21-Plus-p-6933.html" target="_blank">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

**所需材料**

- Seeed Studio XIAO SAMD21 x1
- 计算机 x1
- USB Type-C 数据线 x1

:::tip

有些 USB 线只能供电，无法传输数据。如果您没有 USB 线，或者不确定您的 USB 线是否支持数据传输，可以查看[支持 USB 3.1 的 Seeed USB Type-C 数据线](https://www.seeedstudio.com/USB-Type-C-to-A-Cable-1Meter-p-4085.html)。
:::

- 步骤 1. 准备一块 Seeed Studio XIAO SAMD21 和一根 Type-C 数据线。

- 步骤 2. 将 Seeed Studio XIAO SAMD21 连接到计算机。此时黄色电源 LED 应该亮起。

### 软件

:::note

如果这是您第一次使用 Arduino，我们强烈建议您参考 [Arduino 入门指南](https://wiki.seeedstudio.com/cn/Getting_Started_with_Arduino)
:::

- **步骤 1. 安装 Arduino 软件。**

<div class="download_arduino_container" style={{textAlign: 'center'}}>
    <a class="download_arduino_item" href="https://www.arduino.cc/en/software"><strong><span><font color={'FFFFFF'} size={"4"}>下载 Arduino IDE</font></span></strong></a>
</div>

**启动 Arduino 应用程序**

双击之前下载的 Arduino 应用程序（arduino.exe）。

:::note

如果 Arduino 软件以其他语言显示，您可以在首选项对话框中更改语言。详情请参阅 [Arduino 软件（IDE）页面](https://www.arduino.cc/en/Guide/Environment#languages)。
:::

- **步骤 2. 打开 Blink 示例**  

打开 LED 闪烁示例程序：**File > Examples >01.Basics > Blink**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/select_blink.png" alt="pir" width={600} height="auto" /></p>

- **步骤 3. 将 Seeeduino 添加到 Arduino IDE**

点击 **File > Preference**，然后在 Additional Boards Manager URLs 中填入以下网址：

```url
https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Wio-Terminal/img/Boardurl.png" alt="pir" width={600} height="auto" /></p>

点击 **Tools-> Board-> Boards Manager...**，在搜索框中输入关键词 "**Seeed Studio XIAO SAMD21**"。找到 **Seeed SAMD Boards** 后将其安装。

<!-- ![](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png) -->
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO-board.png" alt="pir" width={600} height="auto" /></p>

#### XIAO SAMD21 闪烁示例

- **步骤 4. 选择开发板和端口**

安装开发板支持包后，点击 **Tools-> Board**，找到并选择 **Seeed Studio XIAO**。现在您已在 Arduino IDE 中完成 Seeed Studio XIAO SAMD21 开发板的设置。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/1.jpg" alt="pir" width={600} height="auto" /></p>

从 Tools | Serial Port 菜单中选择 Arduino 开发板的串口设备。它通常是 COM3 或更高编号的端口（**COM1** 和 **COM2** 通常保留给硬件串口）。要确定端口，可以断开 Arduino 开发板并重新打开菜单；消失的条目就是 Arduino 开发板对应的端口。重新连接开发板并选择该串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/2.jpg" alt="pir" width={600} height="auto" /></p>

- **步骤 5. 上传程序**  

现在，只需点击开发环境中的 **Upload** 按钮。等待几秒钟，如果上传成功，状态栏中会显示 "Done uploading." 消息。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino_GPRS/img/upload_image.png" alt="pir" width={800} height="auto" /></p>

 上传完成几秒钟后，您应该会看到开发板上 13 号引脚对应的 LED（L）开始闪烁橙光。如果是这样，恭喜您！您已经成功运行 Arduino。如果遇到问题，请参阅故障排除建议。

:::note
最大闪存大小为 8 KB。有关更多信息，请参阅资源部分的 ATSAMD21G18A-MU 数据手册。
:::

#### XIAO SAMD21 Plus 闪烁示例

在 XIAO SAMD21 Plus 上，L（LED）引脚已被移除，取而代之的是通过 PA27 引脚控制的 RGB_LED。

‑ 将目标开发板更改为 XIAO M0 Plus。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_1.png" alt="pir" width={800} height="auto" /></p>

- 安装 Adafruit_NeoPixel 库并将其更新到最新版本。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_2.png" alt="pir" width={800} height="auto" /></p>

‑ 将代码替换为以下代码片段。RGB_LED 的数据引脚为 PA27（PIN_NEOPIXEL）。电源控制引脚为 D11——请在程序中添加 '#define NEOPIXEL_POWER 11'。

:::caution

RGB LED 亮度过高可能导致眼睛疲劳或受伤；建议采取适当的眼部防护措施。

:::

```cpp
#include <Adafruit_NeoPixel.h>
#define NEOPIXEL_POWER 11

#define NUMPIXELS 1

Adafruit_NeoPixel pixels(NUMPIXELS, PIN_NEOPIXEL, NEO_GRB + NEO_KHZ800);

void setup() {
  pixels.begin();

  pinMode(NEOPIXEL_POWER, OUTPUT);
  digitalWrite(NEOPIXEL_POWER, HIGH);

// Set overall brightness (0~255)
// Recommended eye-friendly range: 10~50
  pixels.setBrightness(50);
}


void loop() {

  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(15, 25, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(103, 25, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(233, 242, 205));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(233, 23, 23));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.setPixelColor(0, pixels.Color(12, 66, 101));
  pixels.show();
  delay(400);


  pixels.clear();
  pixels.show();
  delay(500);
}
```

‑ 点击 Upload 烧录程序。完成后，RGB LED 将亮起。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/gst_3.gif" alt="pir" width={600} height="auto" /></p>

:::note
最大闪存大小为 8 KB。有关更多信息，请参阅资源部分的 ATSAMD21G18A-MU 数据手册。
:::

## 引脚复用

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21" target="_blank" rel="noopener noreferrer">探索 XIAO SAMD21 交互式引脚图</a>
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=samd21plus" target="_blank" rel="noopener noreferrer">探索 XIAO SAMD21 Plus 交互式引脚图</a>
</div>

我们无需自行配置引脚，使用引脚时可以直接调用函数。

### 数字输入和输出

- 将 6 号引脚用作数字引脚：

```c
const int buttonPin = 6;     // the number of the pushbutton pin
const int ledPin =  13;      // the number of the LED pin

int buttonState = 0;         // variable for reading the pushbutton status

void setup() {
  // initialize the LED pin as an output:
  pinMode(ledPin, OUTPUT);
  // initialize the pushbutton pin as an input:
  pinMode(buttonPin, INPUT);
}

void loop() {
  // read the state of the pushbutton value:
  buttonState = digitalRead(buttonPin);

  // check if the pushbutton is pressed. If it is, the buttonState is HIGH:
  if (buttonState == HIGH) {
    // turn LED on:
    digitalWrite(ledPin, HIGH);
  } else {
    // turn LED off:
    digitalWrite(ledPin, LOW);
  }
}
```

### 模拟读取

- 将 6 号引脚用作模拟引脚：

```c


void setup() {
  // declare the ledPin as an OUTPUT:
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // read the value from the sensor:
  sensorValue = analogRead(sensorPin);
  // turn the ledPin on
  digitalWrite(ledPin, HIGH);
  // stop the program for <sensorValue> milliseconds:
  delay(sensorValue);
  // turn the ledPin off:
  digitalWrite(ledPin, LOW);
  // stop the program for for <sensorValue> milliseconds:
  delay(sensorValue);
}
```

### 串口

- 使用引脚 6 作为 UART 的 TX 引脚（UART 的 RX 引脚为引脚 7）：

```c

void setup() {
    Serial1.begin(115200);
    while (!Serial);
}

void loop() {
    Serial1.println("Hello,World");
    delay(1000);
}
```

### I2C

- 使用引脚 5 作为 IIC 的 SCL 引脚（IIC 的 SDA 引脚为引脚 4）：

```c
// Wire Master Writer
// by Nicholas Zambetti <http://www.zambetti.com>

// Demonstrates use of the Wire library
// Writes data to an I2C/TWI slave device
// Refer to the "Wire Slave Receiver" example for use with this

// Created 29 March 2006

// This example code is in the public domain.


#include <Wire.h>

void setup()
{
  Wire.begin(); // join i2c bus (address optional for master)
}

byte x = 0;

void loop()
{
  Wire.beginTransmission(4); // transmit to device #4
  Wire.write("x is ");        // sends five bytes
  Wire.write(x);              // sends one byte  
  Wire.endTransmission();    // stop transmitting
  x++;
  delay(500);
}
```

### SPI

- 使用引脚 8 作为 SPI 的 SCK 引脚（SPI 的 MISO 引脚为引脚 9，MOSI 引脚为引脚 10）：

```c
#include <SPI.h>
const int CS = 7;
void setup (void) {
   digitalWrite(CS, HIGH); // disable Slave Select
   SPI.begin ();
   SPI.setClockDivider(SPI_CLOCK_DIV8);//divide the clock by 8
}

void loop (void) {
   char c;
   digitalWrite(CS, LOW); // enable Slave Select
   // send test string
   for (const char * p = "Hello, world!\r" ; c = *p; p++) {
      SPI.transfer (c);
   }
   digitalWrite(CS, HIGH); // disable Slave Select
   delay(2000);
}
```

### QTouch

关于如何使用 QTouch，我们提供了一个示例项目：[如何利用 Seeed Studio XIAO SAMD21 的 Q-Touch 功能制作水果钢琴](https://www.seeedstudio.com/blog/2020/07/20/how-to-make-a-fruit-piano-on-seeeduino-xiaos-q-touch-function-m/)。

### 模拟输入和输出

虽然 SAMD21 仍具有基于 PWM 的“模拟输出”，但它还通过数模转换器（DAC）提供真正的模拟输出。该模块可以产生 0 至 3.3V 之间的模拟电压。它可用于生成声音更自然的音频，也可作为一种“数字电位器”来控制模拟设备。

DAC 仅在 Arduino 引脚 A0 上可用，通过 analogWrite(A0, `<value>`) 控制。DAC 的分辨率最高可设置为 10 位（请确保在初始化代码中调用 [**analogWriteResolution(10)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogwriteresolution/)），这意味着 0 至 1023 之间的值会将电压设置在 0 至 3.3V 之间。

除了 DAC，SAMD21 的 ADC 通道也与 ATmega328 不同：它们具有最高 12 位的分辨率。这意味着模拟输入值的范围为 0-4095，对应 0 至 3.3V 之间的电压。要以 12 位模式使用 ADC，请确保在初始化代码中调用 [**analogReadResolution(12)**](https://www.arduino.cc/reference/en/language/functions/zero-due-mkr-family/analogreadresolution/)。

**通过串口绘制 DAC 输出**

下面的示例同时演示了 DAC 和 ADC。要搭建实验，请将 A0 连接到 A1——我们将在 A0 上输出模拟电压，然后通过 A1 读取。这是我们在教程中使用过的最简单的电路：

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/AO_A1.jpg" /></div>

:::note
Seeed Studio XIAO SAMD21 使用 [**Seeed Studio XIAO SAMD21 扩展板**](https://www.seeedstudio.com/Seeeduino-XIAO-Expansion-board-p-4746.html)
:::

此程序在 A0 上产生正弦波输出，电压范围为 0 至 3.3V。然后通过 A1 的 ADC 读取该输出，并将其转换为 0 至 3.3V 之间的电压值。

当然，你可以打开串口监视器查看连续输出的电压值。但如果难以通过文本直观地观察正弦波，可以通过 Tools > Serial Plotter 打开 Arduino 的新串口绘图器。  

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/Serial%20poltting.png" /></div>

<div align="center"><img width="{600}" src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/XIAO_DAC_wave.gif" /></div>

感谢 [Aleksei Tertychnyi](https://github.com/WeSpeakEnglish) 提交代码，所有相关功能均由他开发并贡献。

```cpp
#define DAC_PIN A0 // Make code a bit more legible
float x = 0; // Value to take the sin of
float increment = 0.02;  // Value to increment x by each time
// Frequency of sine wave is about 1.37 Hz

void setup() 
{
  analogWriteResolution(10); // Set analog out resolution to max, 10-bits
  analogReadResolution(12); // Set analog input resolution to max, 12-bits

  Serial.begin(9600);
}

void loop() 
{
  // Generate a voltage value between 0 and 1023. 
  // Let's scale a sin wave between those values:
  // Offset by 511.5, then multiply sin by 511.5.
  int dacVoltage = (int)(511.5 + 511.5 * sin(x));
  x += increment; // Increase value of x

  // Generate a voltage between 0 and 3.3V.
  // 0= 0V, 1023=3.3V, 512=1.65V, etc.
  analogWrite(DAC_PIN, dacVoltage);

  // Now read A1 (connected to A0), and convert that
  // 12-bit ADC value to a voltage between 0 and 3.3.
  float voltage = analogRead(A1) * 3.3 / 4096.0;
  Serial.println(voltage); // Print the voltage.
  delay(1); // Delay 1ms
}
```

**结果**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/THonny_DAC.jpg" alt="pir" width={600} height="auto" /></p>

## 电池使用

:::note

请注意，只有 XIAO SAMD21 Plus 的背面配有 BAT 电池接口。

:::

XIAO SAMD21 Plus 可以使用 3.7V 锂电池作为电源输入。接线方法可参考下图。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery.png" style={{width:800, height:'auto'}}/></div>
<br/>

:::caution

焊接时请注意不要使正负极短路，以免烧毁电池和设备。如果电池有电，切勿将其焊接到开发板上，否则可能烧毁电路板。通电时发生短路存在重大风险，建议使用转接器。

:::

### 电池电压读取示例

根据原理图，**SGM40567-4.2XG/TR** 为单节锂电池充电，充电电流约为 **200 mA**。充电期间 **Charge_LED** 闪烁。<br/>

电池电压测量通过 **PB2/VBAT_EN** 控制 **TPS22916CNYFPR** 负载开关，以降低待机功耗。电池电压经二分压后，通过 **PB3/AIN11_VBAT** ADC 引脚测量。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read.png" style={{width:800, height:'auto'}}/></div>
<br/>

电池电压通过电阻分压电路测量。ADC 读取的电压是实际电池电压的一半，因此软件必须将 ADC 测量值乘以 2，才能得到实际电池电压。

在 Arduino 核心中，PB02 和 PB03 分别映射到引脚编号 31 和 32。定义如下：

```cpp
// VBAT_EN on PB02
#define PIN_VBAT_EN  (31u)

// AIN11_VBAT on PB03
#define PIN_VBAT_ADC (32u)
```

<details>

<summary>电池读取示例</summary>

```c
constexpr float ADC_VREF = 3.3f;
constexpr float ADC_MAX = 4095.0f;
constexpr float DIVIDER_RATIO = 2.0f;  // R5 = R6 = 10 kΩ

float readBatteryVoltage() {
  digitalWrite(PIN_VBAT_EN, HIGH);
  delay(10);

  analogRead(PIN_VBAT_ADC);  // Discard a stale reading

  uint32_t sum = 0;
  constexpr int samples = 16;

  for (int i = 0; i < samples; i++) {
    sum += analogRead(PIN_VBAT_ADC);
    delay(2);
  }

  digitalWrite(PIN_VBAT_EN, LOW);

  float adcRaw = sum / static_cast<float>(samples);
  float adcVoltage = adcRaw * ADC_VREF / ADC_MAX;

  return adcVoltage * DIVIDER_RATIO;
}

void setup() {
  Serial.begin(115200);

  pinMode(PIN_VBAT_EN, OUTPUT);
  digitalWrite(PIN_VBAT_EN, LOW);

  analogReadResolution(12);  // SAMD21 ADC: 0–4095
}

void loop() {
  float batteryVoltage = readBatteryVoltage();

  Serial.print("Battery: ");
  Serial.print(batteryVoltage, 3);
  Serial.println(" V");

  delay(1000);
}
```

</details>
<br/>
:::note

对于低功耗应用，请在电池电压测量完成后禁用 **BAT_EN**，以降低分压电阻造成的静态功耗。

:::

- 电池充电时，**Charge_LED** 闪烁。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO-RP2040/res/rp2040_plus_detection.gif" style={{width:400, height:'auto'}}/></div>
<br/>

- 电池电压测量结果：锂离子电池的实测电压可能与电池上标注的标称值不同。请始终以实际测量值为准。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Seeeduino-XIAO/img/battery_read_1.png" style={{width:800, height:'auto'}}/></div>
<br/>

## 应用示例

- [如何使用 Seeed Studio XIAO SAMD21 登录 Raspberry Pi](https://wiki.seeedstudio.com/cn/How-to-use-Seeeduino-XIAO-to-log-in-to-your-Raspberry-PI)

- [SPI 通信接口](https://wiki.seeedstudio.com/cn/XIAO-SPI-Communication-Interface)

- [如何使用 Raspberry Pi 修复无法工作的 XIAO](https://forum.seeedstudio.com/t/how-to-unbrick-a-dead-xiao-using-raspberry-pi-guide-openocd/253990)。感谢 John_Doe 的分享。

## 资源

### XIAO SAMD21

**硬件设计**
- **📄[数据手册]** [Atmel SAMD21G18 数据手册](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[原理图]** [XIAO SAMD21 原理图](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0-SCH-191112.pdf)
- **🗃️[PCB 设计文件]** 
  - [XIAO SAMD21 KiCad 项目](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO_SAMD21_v2.1_SCH&PCB_20260304.zip)  
  - [XIAO SAMD21 Eagle 项目](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[PCB 设计库]** 
  - [XIAO 系列封装](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO 系列原理图符号](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[引脚定义表]** [XIAO SAMD21 引脚定义表](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-pinout_sheet.xlsx )

**机械设计**
- **📄[二维尺寸]** [XIAO 尺寸 DXF 文件](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )
- **📄[三维模型]** [XIAO SAMD21 三维模型](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/seeeduino-xiao-samd21-3d-model.zip )

**软件与工具**
- **📄[出厂固件]** [XIAO SAMD21 出厂固件](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_final_firmware.zip )

### XIAO SAMD21 Plus

**硬件设计**
- **📄[数据手册]** [Atmel SAMD21G18 数据手册](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/ATSAMD21G18A-MU-Datasheet.pdf)
- **📄[原理图]** [XIAO SAMD21 Plus 原理图](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21Plus_260422.pdf)
- **🗃️[PCB 设计文件]** 
  - [XIAO SAMD21 Plus KiCad 项目](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/202004620_XIAO-SAMD21-Plus_V1.0_SCH&PCB_20260422.zip)  
  - [XIAO SAMD21 Plus Eagle 项目](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/Seeeduino-XIAO-v1.0.zip)
- **🗃️[PCB 设计库]** 
  - [XIAO 系列封装](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO 系列原理图符号](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[引脚定义表]** [XIAO SAMD21 Plus 引脚定义表](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/XIAO-SAMD21-PLUS-pinout_sheet.xlsx )

**机械设计**
- **📄[二维尺寸]** [XIAO 尺寸 DXF 文件](https://files.seeedstudio.com/wiki/Seeeduino-XIAO/res/102010328_Seeeduino_XIAO_Dimension.rar )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## 课程资源

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[电子书]** [XIAO：小开发板，大能量——掌握 Arduino 和 TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时获得尽可能顺畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
