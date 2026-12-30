---
description: "XIAO 电子纸显示板 EE04 由 XIAO ESP32-S3 Plus 驱动，支持 24 针和 50 针 FPC 电子纸屏幕，具备锂聚合物电池充电功能和 3 个用户按键。"
title: EE04 入门指南
keywords:
  - 电子纸
image: https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.webp
slug: /epaper_ee04
sidebar_position: 3
sku: 104990861,100075670,100064541,E25102101
type: gettingstarted
last_update:
  date: 12/30/2026
  author: Nemo
createdAt: '2025-09-25'
updatedAt: '2026-12-30'
url: https://wiki.seeedstudio.com/cn/epaper_ee04/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';

# XIAO 电子纸显示板 EE04 入门指南

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO 电子纸显示板 EE04</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.jpg" alt="XIAO ePaper Display Board EE04"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## 简介

显示板 EE04 由 **XIAO ESP32-S3** Plus 驱动，支持 **24 针**和 **50 针**电子纸显示屏。它配备带电源开关的 JST 2.0 mm 电池接口、内置充电芯片，以及一个复位按键和三个用户按键。非常适合数字标牌、电子标签和便携式信息显示板等低功耗电子纸项目。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" alt="XIAO ePaper Display Board EE04 with 24-pin and 50-pin ePaper connectors" style={{width:800, height:'auto'}}/></div>

### 特性

- **由 XIAO ESP32-S3 Plus 驱动：**连接兼容的电子纸显示屏后即可使用。
- **多种显示屏支持：**兼容多种电子纸屏幕，支持 24 针和 50 针接口，可通过跳线帽轻松切换。
- **带开关的电池接口：**方便连接电池，并集成开关，实现高效电源管理和节能。
- **易用的按键：**配备 1 个复位按键和 3 个用户可编程按键，便于加快项目开发并自定义功能。
- **低功耗设计**：适用于电池供电的电子纸应用，在默认设置下充满电通常可使用 3 个月。

### XIAO 电子纸显示板 EE04 规格

<div class="table-center">

| 参数 | 说明 |
|-----------|-------------|
| 处理器 | XIAO ESP32-S3 Plus |
| 电子纸接口 | FPC 24 针 0.5mm<br />FPC 50 针 0.5mm |
| 电池接口 | JST 2.0mm |
| 开关 | 电池电源开/关 |
| 电源 | - 3.7V 锂电池<br />- USB Type-C |
| 按键 | - 1 个复位按键<br />- 3 个用户按键 |

</div>

### EE04 电子纸板选型指南

<div class="table-center">

| 产品 | 电子纸显示板 EE04 | [电子纸扩展板](https://wiki.seeedstudio.com/cn/XIAO-eInk-Expansion-Board/) | [电子纸驱动板](https://wiki.seeedstudio.com/cn/xiao_eink_expansion_board_v2/) |
|---------|---------------------------|---------------|-----------------|
| 处理器 | XIAO ESP32-S3 Plus | XIAO 系列 | XIAO 系列 |
| 兼容的电子纸显示屏 | 24 针电子纸<br />50 针电子纸 | 24 针电子纸 | 24 针电子纸 |
| 电子纸接口 | FPC 24 针，0.5mm<br />FPC 50 针，0.5mm | FPC 24 针 0.5mm | FPC 24 针 0.5mm |
| 电池接口 | JST 2.0mm | / | JST 2.0mm |
| 开关 | 电池电源开/关 | / | 电池电源开/关 |
| 按键 | 1 个复位按键<br />3 个用户按键 | / | / |
| 扩展 IO 端口 | / | 连接其他控制器 | 连接额外的传感器 |

</div>

### 应用

- **智能家居仪表盘**：显示天气更新、日历事件以及各种智能家居设备通知等实时信息。
- **能源监测**：显示智能电表的能耗数据，帮助住户更高效地跟踪和管理能源使用情况。
- **安全警报**：显示有关安全事件的警报和通知，例如检测到移动或门窗传感器触发。
- **智能恒温器显示屏**：显示温度和湿度，以及智能恒温器的控制设置。
- **数字相框**：制作支持 WiFi 的数字相框，显示智能家居网络中的图像。

## 硬件注意事项

:::danger 编写固件或连接 XIAO 电子纸显示板 EE04 前请先阅读
1. **逻辑电平和屏幕电源**：XIAO ESP32-S3 Plus 的 GPIO 使用 3.3 V 逻辑电平。屏幕的 3.3 V 电源轨由 `PWR_EN`（**GPIO43**，高电平有效，100K 下拉）控制。Seeed_GFX2 在 `display.begin()` 中将 GPIO43 置为高电平；直接使用 SPI 的程序必须在与屏幕通信前自行将 GPIO43 置为高电平。
2. **必需的 Arduino 开发板选项**：选择 **Tools > Board > XIAO ESP32S3 Plus** 和 **Tools > PSRAM > OPI PSRAM**（FQBN 选项 `PSRAM=opi`）。未启用 OPI PSRAM 进行构建会导致屏幕空白。
3. **用户按键**：KEY0 = GPIO2，KEY1 = GPIO3，KEY2 = GPIO5。所有按键均为低电平有效，配有外部 10K 上拉电阻和 100 nF 消抖电容；将其配置为 `INPUT_PULLUP`，并在屏幕刷新期间将按键事件加入队列。
4. **电池 ADC**：仅在 `ADC_EN`（**A5 / GPIO6**）为高电平时读取 `A0`（**GPIO1**）；GPIO6 驱动 TPS22916 负载开关，连接至 10K/10K 分压器（比例为 2.0）。对于 12 位 ADC，使用 `(adcValue / 4095.0) * 3.3 * 2.0`。
5. **跳线帽**：将跳线帽放在与屏幕接口（24 针或 50 针）对应的一侧。跳线设置错误可能导致屏幕空白或损坏屏幕。
6. **预留的板载 SPI1 总线**：板载 SPI 闪存 U5（ZB25VQ32DSJG）和字库芯片 U6（GT30L32S4W）共用 SPI1 总线，使用 GPIO11（`SPI1_CLK`）、GPIO12（`SPI1_MISO`）、GPIO13（`SPI1_MOSI`）、GPIO39（`SPI1_CS0`，字库芯片）和 GPIO40（`SPI1_CS1`，闪存）。请勿将这些引脚用于其他用途。请勿将 GPIO40/GPIO41 分配给 I2C——在原理图（V1.2 和 V1.4）中，SY6974B 控制引脚（SY_SCL/SY_SDA/SY_INT）未连接到任何 XIAO GPIO。
7. **彩色刷新时间**：7.3 英寸 Spectra 6 屏幕每次刷新约需 30–40 秒（实测约 36.5 秒）。这是正常现象，并非死机。
:::

```text title="AI Prompt: Board context for XIAO ePaper Display Board EE04"
You are helping me develop firmware for Seeed Studio XIAO ePaper Display Board EE04.
Key hardware facts:
- MCU / FQBN: XIAO ESP32-S3 Plus; esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Logic level: 3.3 V; panel power enable GPIO43 (PWR_EN) is active high
- Battery ADC: drive GPIO6 (ADC_EN) HIGH, read GPIO1 (A0); formula (adcValue / 4095.0) * 3.3 * 2.0
- User buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP)
- Jumper cap must match the 24-pin or 50-pin panel; required library: Seeed_GFX2 1.0.0
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
Follow these constraints in all wiring advice and code.
Compile with arduino-cli before giving me the final code.
```

## 硬件概述

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/hardwareoview.png" alt="XIAO ePaper Display Board EE04 hardware overview and pinout" style={{width:900, height:'auto'}}/></div>

<div class="table-center">

| 引脚标签 | GPIO | 功能 | 备注 |
| :--- | :--- | :--- | :--- |
| A0 / D0 | GPIO1 | 电池 ADC（BAT_ADC） | 仅在 ADC_EN（GPIO6）为高电平时读取；分压器为 10K/10K，比例为 2.0 |
| D1 / A1 | GPIO2 | 用户按键 KEY0 | 低电平有效，10K 上拉 |
| D2 / A2 | GPIO3 | 用户按键 KEY1 | 低电平有效，10K 上拉 |
| D3 | GPIO4 | 屏幕忙碌（EDP_BUSY） | 屏幕忙碌信号 |
| D4 / A4 | GPIO5 | 用户按键 KEY2 | 低电平有效，10K 上拉 |
| D5 / A5 | GPIO6 | 电池 ADC 使能（ADC_EN） | 高电平有效；驱动 U17 TPS22916 负载开关 |
| D6 | GPIO43 | 屏幕电源使能（PWR_EN） | 高电平有效，100K 下拉；驱动屏幕的 3.3 V 电源轨 |
| D7 | GPIO44 | 屏幕 SPI 片选（SPI0_CS） | |
| D8 | GPIO7 | 屏幕 SPI 时钟（SPI0_CLK） | |
| D9 | GPIO8 | 未连接到屏幕 | EE04 上没有 MISO |
| D10 | GPIO9 | 屏幕 SPI 数据输出（SPI0_MOSI） | |
| D11 | GPIO38 | 屏幕复位（EDP_RES） | |
| D12 | GPIO39 | 板载字库芯片片选（SPI1_CS0） | 板载 SPI1 预留引脚；请勿用于其他用途 |
| D13 | GPIO40 | 板载 SPI 闪存片选（SPI1_CS1） | 板载 SPI1 预留引脚；请勿用于其他用途 |
| D16 | GPIO10 | 屏幕数据/命令（EDP_DC） | |
| D17 | GPIO13 | 板载 SPI1 MOSI（SPI1_MOSI） | 由 U5 闪存和 U6 字库芯片共用；请勿用于其他用途 |
| D18 | GPIO12 | 板载 SPI1 MISO（SPI1_MISO） | 由 U5 闪存和 U6 字库芯片共用；请勿用于其他用途 |
| D19 | GPIO11 | 板载 SPI1 时钟（SPI1_CLK） | 由 U5 闪存和 U6 字库芯片共用；请勿用于其他用途 |
| EN | EN | 复位按键（SW2） | 连接至 XIAO EN 引脚 |

</div>

:::tip

此版本的 XIAO 电子纸显示板（ESP32-S3）- EE04 不支持 NFC 功能。

:::

### EE04 支持的电子纸显示屏

#### EE04 的 24 针接口

- [1.54 英寸电子纸 - 单色 200x200](https://www.seeedstudio.com/1-54-Monochrome-ePaper-Display-with-200x200-Pixels-p-5776.html)
- [2.13 英寸电子纸 - 单色 122x250](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)
- [2.13 英寸电子纸 - 四色 122x250](https://www.seeedstudio.com/2-13-Quadruple-Color-ePaper-Display-with-122x250-Pixels-p-5779.html)
- [2.9 英寸电子纸 - 单色 296x128](https://www.seeedstudio.com/2-9-Monochrome-ePaper-Display-with-296x128-Pixels-p-5782.html)
- [2.9 英寸电子纸 - 柔性单色 296x128](https://www.seeedstudio.com/2-9-Flexible-Monochrome-ePaper-Display-with-296x128-Pixels-p-5780.html)
- [2.9 英寸电子纸 - 四色 128x296](https://www.seeedstudio.com/2-9-Quadruple-Color-ePaper-Display-with-128x296-Pixels-p-5783.html)
- [4.2 英寸电子纸 - 单色 400x300](https://www.seeedstudio.com/4-2-Monochrome-ePaper-Display-with-400x300-Pixels-p-5784.html)
- [4.26 英寸电子纸 - 单色 800x480](https://www.seeedstudio.com/4-26-Monochrome-SPI-ePaper-Display-p-6398.html)
- [5.83 英寸电子纸 - 单色 648x480](https://www.seeedstudio.com/5-83-Monochrome-ePaper-Display-with-648x480-Pixels-p-5785.html)
- [7.5 英寸电子纸屏幕 - 单色 800x480](https://www.seeedstudio.com/7-5-Monochrome-ePaper-Display-with-800x480-Pixels-p-5788.html)
- [7.5 英寸电子纸屏幕 - 三色 800x480](https://www.seeedstudio.com/7-5-3-Color-SPI-ePaper-Display-p-6399.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/37.png" alt="XIAO ePaper Display Board EE04 24-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>

:::tip
使用 XIAO 电子纸显示驱动板时，请务必根据电子纸屏幕类型设置跳线：

- 对于 24 引脚电子纸屏幕 → 将跳线设置为 24 引脚

⚠️ 跳线设置错误可能导致电子纸屏幕无法显示或显示异常内容。通电前务必再次检查跳线位置。

:::

#### EE04 的 50 引脚连接器

- [7.3 英寸 Spectra6 电子纸屏幕](https://www.seeedstudio.com/7-3inch-Six-Color-eInk-ePaper-Display-with-800x480-Pixels-p-6567.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/36.png" alt="XIAO ePaper Display Board EE04 50-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>
:::tip
使用 XIAO 电子纸显示驱动板时，请务必根据电子纸屏幕类型设置跳线：
- 对于 50 引脚电子纸屏幕 → 将跳线设置为 50 引脚

⚠️ 跳线设置错误可能导致电子纸屏幕无法显示或显示异常内容。通电前务必再次检查跳线位置。

:::

### XIAO 电子纸显示驱动板 EE04 上的按键

EE04 配备 1 个复位按键和 3 个用户可编程按键，可灵活用于用户交互和项目定制。

<div class="table-center">

| 按键 | 引脚标识 | GPIO | 功能 | 备注 |
| :--- | :--- | :--- | :--- | :--- |
| KEY0 | D1 / A1 | GPIO2 | 用户按键（可编程） | 低电平有效，10K 上拉，100 nF 消抖 |
| KEY1 | D2 / A2 | GPIO3 | 用户按键（可编程） | 低电平有效，10K 上拉，100 nF 消抖 |
| KEY2 | D4 / A4 | GPIO5 | 用户按键（可编程） | 低电平有效，10K 上拉，100 nF 消抖 |
| RESET | EN | EN | 复位按键（SW2） | 连接至 XIAO 的 EN 引脚 |

</div>

:::note
用户按键可编程，可在电子纸项目中配置为页面切换、模式选择或触发特定操作等多种功能。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/39.jpg" alt="XIAO ePaper Display Board EE04 user buttons and reset button" style={{width:700, height:'auto'}}/></div>

### EE04 跳线帽选择

EE04 同时支持 24 引脚和 50 引脚电子纸屏幕。请使用跳线帽为屏幕选择正确的引脚配置：

- **24 引脚模式**：将跳线帽放在 24 引脚一侧
- **50 引脚模式**：将跳线帽放在 50 引脚一侧

:::caution
请确保根据电子纸屏幕的引脚数量正确放置跳线帽。跳线帽位置错误可能导致显示问题或损坏屏幕。
:::

### EE04 上的电池连接器

该驱动板配备带电源开关的 JST 2.0mm 电池连接器，可使用 3.7V 锂电池为设备供电，适用于便携式应用。内置充电芯片支持通过 USB Type-C 为电池充电。

:::note
板载充电芯片为 SY6974B（U12）。在 V1.2 和 V1.4 原理图中，其控制信号（SY_SCL/SY_SDA/SY_INT，通过 R113/R137/R61 上拉至 +3.3 V）均未连接至任何 XIAO GPIO，且 GPIO40 连接至板载 SPI 闪存（SPI1_CS1），因此请勿将 GPIO40 或 GPIO41 复用于 I2C。
:::

设备由电池供电时，以下现象是 SenseCraft Seeedash 固件本身固有的正常行为。

- 设备会在两次刷新之间自动进入低功耗模式
- 电池续航时间取决于刷新频率（默认设置下充满电通常可使用 3 个月）
- 当电池电量低于 20% 时，设备会在右上角显示低电量图标

## SenseCraft Seeedash 入门指南

本节将指导您把 EE04 连接到 SenseCraft Seeedash 平台，以便轻松无线更新屏幕内容。

:::note
**本指南使用哪款屏幕？** 与仅支持单一屏幕的驱动板不同，EE04 支持多种电子纸屏幕（请参阅上方的**支持的电子纸屏幕**部分）。本指南始终以 **7.5 英寸单色电子纸屏幕（800 x 480）**为例，以下所有截图均使用该屏幕拍摄。如果您使用其他屏幕，只需在步骤 2 烧录固件时选择自己的屏幕型号，其余步骤完全相同。
:::

:::caution
**首次通电时没有欢迎画面？这是正常现象。** 由于 EE04 支持多种电子纸屏幕，出厂时未预先烧录适用于任何特定屏幕的固件。连接屏幕并为全新的驱动板通电时，屏幕很可能保持空白，这**并不**意味着驱动板或屏幕损坏。您需要先烧录与屏幕型号匹配的 SenseCraft Seeedash 固件（参见下方步骤 2）；烧录完成后，欢迎界面和网络配置界面才会出现。
:::
### EE04 设备安装

**步骤 1. 连接屏幕和驱动板**
将电子纸屏幕的 FPC 排线小心地连接到 EE04 驱动板上的连接器。确保锁扣已牢固锁定。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/Connect.gif" alt="Connecting the ePaper FPC cable to the XIAO ePaper Display Board EE04" style={{width:800, height:'auto'}}/></div>

**步骤 2. 烧录适用于屏幕的 HMI 固件**

使用 USB Type-C **数据线**将 EE04 驱动板保持连接到计算机（同一根线缆用于供电和烧录），然后：

1. 访问 [SenseCraft Seeedash 平台](https://sensecraft.seeed.cc/hmi)并登录您的账户。
2. 在左侧菜单中打开 **Tools** → **Firmware Flasher**。
3. 在设备列表中选择 **XIAO EE04 DIY Kit**。
4. 选择与驱动板所连接屏幕型号匹配的固件条目。**本指南使用 7.5 英寸单色显示屏 800 x 480**——如果您的屏幕不同，请在此处选择自己的屏幕型号。
5. 点击 **Flash**，在弹出窗口中选择驱动板的串口，然后等待烧录完成。

:::tip
如果没有出现串口，请按下驱动板上的 **RESET** 按键并重试。同时请确保 USB-C 线缆支持数据传输，而非仅支持充电。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_7.png" alt="Selecting XIAO EE04 DIY Kit in the SenseCraft Seeedash Firmware Flasher" style={{width:800,height:'auto'}}/></div>

**步骤 3. 进入网络配置模式**
固件烧录完成后，驱动板会自动重启。屏幕首先显示欢迎画面，然后刷新至网络配置界面。这表示设备已准备好连接 Wi-Fi。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_1.png" alt="EE04 network configuration screen" style={{width:300,height:'auto'}}/></div>


### EE04 网络配置

**步骤 4. 通过手机配置 Wi-Fi**
使用手机扫描屏幕上显示的二维码。按照手机上的提示输入本地 Wi-Fi 的 SSID 和密码，将 EE04 连接到互联网。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" alt="Scanning the QR code to configure Wi-Fi" style={{width:600,height:'auto'}}/></div>

**步骤 5. 获取配对码**
网络配置成功后，屏幕将再次刷新并显示唯一的**配对码**。下一步需要使用此配对码。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_2.png" alt="EE04 pair code screen" style={{width:300,height:'auto'}}/></div>

### EE04 平台绑定与更新

**步骤 6. 在 SenseCraft Seeedash 上绑定设备**
前往 [SenseCraft Seeedash 平台](https://sensecraft.seeed.cc/hmi/device)。登录您的账户。进入设备管理部分并选择 "New Device"。输入电子墨水屏上显示的配对码。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" alt="Adding a new device on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" alt="Entering the pair code on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**步骤 7. 创建并推送新界面**     
在 SenseCraft Seeedash 平台上，选择适用于 7.5 英寸屏幕的模板，创建新界面或上传图片。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" alt="Creating a new UI on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_5.png" alt="Selecting the 7.5-inch screen template on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**步骤 8. 应用图片**
完成后，点击 "Apply" 按钮并选择您的 EE04 设备。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_6.png" alt="Applying the image to the EE04 device" style={{width:800, height:'auto'}}/></div>

**步骤 9. 在屏幕上显示**
最后，EE04 将接收数据并刷新 7.5 英寸屏幕，显示您的新内容。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_4.png" alt="EE04 displaying the new image" style={{width:300, height:'auto'}}/></div>


## Arduino 入门指南

### 为 EE04 安装 Seeed_GFX2 库

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

:::tip
此库与 TFT 库功能相同，且与其**不**兼容。如果您已安装 TFT 库或其他类似的显示库，请先将其卸载。
:::

**步骤 1.** 从 GitHub 下载 Seeed_GFX2 库。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" alt="Downloading Seeed_GFX2 from GitHub" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>点击此处下载</button></p>
</a>
</div>

**步骤 2.** 前往 **Sketch > Include Library > Add .ZIP Library**，然后选择下载的库。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" alt="Arduino IDE Add .ZIP Library dialog" style={{width:500, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="命令行">

**步骤 1.** 安装 ESP32 开发板包（已使用 `esp32:esp32` 3.3.10 验证编译）：

```bash
arduino-cli config init
arduino-cli config add board_manager.additional_urls https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
arduino-cli core update-index
arduino-cli core install esp32:esp32
```

**步骤 2.** 从 GitHub 安装 Seeed_GFX2。它不在 Arduino 库管理器索引中；该仓库的发布标签为 `v1.0.0`。`arduino-cli` 默认禁用通过 `--git-url` 安装，因此请先启用：

```bash
arduino-cli config set library.enable_unsafe_install true
arduino-cli lib install --git-url https://github.com/Seeed-Studio/Seeed_GFX2.git#v1.0.0
```

</TabItem>
</Tabs>

### 配置并上传 EE04 HelloWorld 示例

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

**步骤 1.** 通过以下菜单打开示例：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE04 → 7.5-inch ePaper - Monochrome 800x480 → 7_5_inch_Monochrome_HelloWorld

:::note
本指南以 **7.5 英寸单色电子纸屏幕（800 x 480）**为例。如果您使用的是其他屏幕，请打开 `EE04` 下与您的屏幕型号相匹配的示例文件夹。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo_1.png" alt="Seeed_GFX2 EE04 examples in the Arduino IDE Examples menu" style={{width:800, height:'auto'}}/></div>

**步骤 2.** 在 **Tools > Board > XIAO ESP32S3 Plus** 下选择开发板，并在 **Tools > Port** 下选择串口。

**步骤 3.** 在 **Tools > PSRAM > OPI PSRAM** 下启用 PSRAM。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" alt="Selecting OPI PSRAM in the Arduino IDE Tools menu" style={{width:400, height:'auto'}}/></div>

**步骤 4.** 点击 **Upload**。

</TabItem>
<TabItem value="cli" label="命令行">

**步骤 1.** 在 Seeed_GFX2 库中的示例文件夹内打开终端并编译程序：

```bash
arduino-cli compile --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**步骤 2.** 将程序上传到开发板：

```bash
arduino-cli upload -p <PORT> --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**步骤 3.** 以 115200 波特率打开串口监视器：

```bash
arduino-cli monitor -p <PORT> -c baudrate=115200
```

:::note
FQBN 中的 `PSRAM=opi` 等同于在 Arduino IDE 中选择 **Tools > PSRAM > OPI PSRAM**。
:::

</TabItem>
</Tabs>

现在您将在电子纸屏幕上看到显示结果。以下是 HelloWorld 示例的运行结果。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo.png" alt="HelloWorld example output on the 7.5-inch ePaper display" style={{width:300, height:'auto'}}/></div>

## 软件概述

### XIAO ePaper Display Board（ESP32-S3）- EE04 上的用户按键

本节演示如何使用 Arduino 读取按键状态并响应按键操作。
所有按键均为低电平有效，即按下时读取为低电平，松开时读取为高电平。
基本按键读取示例
此示例演示如何检测按键操作并向串口监视器打印消息。

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
// reTerminal E Series - Button Test
// Based on hardware schematic

// Define button pins according to schematic
const int BUTTON_KEY0 = 2;   // KEY0 - GPIO2
const int BUTTON_KEY1 = 3;   // KEY1 - GPIO3
const int BUTTON_KEY2 = 5;   // KEY2 - GPIO5

// Button state variables
bool lastKey0State = HIGH;
bool lastKey1State = HIGH;
bool lastKey2State = HIGH;

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  while (!Serial) {
    delay(10); // Wait for serial port to connect
  }

  Serial.println("=================================");
  Serial.println("Press any button to see output");
  Serial.println();

  // Configure button pins as inputs
  // Hardware already has pull-up resistors, so use INPUT mode
  pinMode(BUTTON_KEY0, INPUT_PULLUP);
  pinMode(BUTTON_KEY1, INPUT_PULLUP);
  pinMode(BUTTON_KEY2, INPUT_PULLUP);

  // Read initial states
  lastKey0State = digitalRead(BUTTON_KEY0);
  lastKey1State = digitalRead(BUTTON_KEY1);
  lastKey2State = digitalRead(BUTTON_KEY2);

  Serial.println("Setup complete. Ready to detect button presses...");
}

void loop() {
  // Read current button states
  bool key0State = digitalRead(BUTTON_KEY0);
  bool key1State = digitalRead(BUTTON_KEY1);
  bool key2State = digitalRead(BUTTON_KEY2);

  // Check KEY1
  if (key0State != lastKey0State) {
    if (key0State == LOW) {
      Serial.println("KEY0 (GPIO2) pressed!");
    } else {
      Serial.println("KEY0 (GPIO2) released!");
    }
    lastKey0State = key0State;
    delay(50); // Debounce delay
  }

  // Check KEY2
  if (key1State != lastKey1State) {
    if (key1State == LOW) {
      Serial.println("KEY1 (GPIO3) pressed!");
    } else {
      Serial.println("KEY1 (GPIO3) released!");
    }
    lastKey1State = key1State;
    delay(50); // Debounce delay
  }

  // Check KEY3
  if (key2State != lastKey2State) {
    if (key2State == LOW) {
      Serial.println("KEY2 (GPIO5) pressed!");
    } else {
      Serial.println("KEY2 (GPIO5) released!");
    }
    lastKey2State = key2State;
    delay(50); // Debounce delay
  }

  delay(10); // Small delay to prevent excessive CPU usage
}
```

#### 预期输出

```text title="Expected serial output"
=================================
Press any button to see output

Setup complete. Ready to detect button presses...
KEY0 (GPIO2) pressed!
KEY0 (GPIO2) released!
KEY1 (GPIO3) pressed!
KEY1 (GPIO3) released!
KEY2 (GPIO5) pressed!
KEY2 (GPIO5) released!
```

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: user buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP); panel power enable GPIO43 is active high
- Serial baud rate: 115200
Start from "### User Buttons on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

### XIAO ePaper Display Board（ESP32-S3）- EE04 的电池使用

使用电池供电时：

- 设备将在两次刷新之间自动进入低功耗模式

- 电池续航时间取决于刷新频率（默认设置下充满电通常可使用 3 个月）

- 当电池电量低于 20% 时，设备将在右上角显示低电量图标

:::tip
如果您想自行编写代码读取电池电压，在调用 analogRead() 函数之前增加 10 毫秒延迟可以提高精度。
:::


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/ee04battery.jpg" alt="XIAO ePaper Display Board EE04 battery connector and power switch" style={{width:700, height:'auto'}}/></div>

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
#define VOLTAGE_PIN A0 //GPIO1
#define ADC_ENABLE_PIN A5 //GPIO6

void setup() {
  Serial.begin(115200);
  delay(10);

  pinMode(VOLTAGE_PIN, INPUT);
  pinMode(ADC_ENABLE_PIN, OUTPUT);
  digitalWrite(ADC_ENABLE_PIN , HIGH);
}


void loop() {
  analogReadResolution(12); 
  int adcValue = analogRead(VOLTAGE_PIN);
  // A0/GPIO1 sees VBAT through a 10K/10K divider (ratio 2.0);
  // 12-bit ADC full scale is 3.3 V: (adcValue / 4095.0) * 3.3 * 2.0
  float voltage = (adcValue / 4095.0) * 3.3 * 2.0;
  Serial.print("ADC Value: ");
  Serial.print(adcValue);
  Serial.print(" Voltage: ");
  Serial.print(voltage, 3);
  Serial.println(" V");
  delay(10);
}
```

#### 预期输出

```text title="Expected serial output"
ADC Value: 2048 Voltage: 3.301 V
ADC Value: 2050 Voltage: 3.304 V
```

打印的数值按照 `(adcValue / 4095.0) * 3.3 * 2.0` 计算，并随电池电压变化。

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: battery ADC on A0/GPIO1 with enable A5/GPIO6 HIGH while sampling; formula (adcValue / 4095.0) * 3.3 * 2.0
- Serial baud rate: 115200
Start from "### User Battery on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

## 故障排除

### 问题 1：为什么全新的 XIAO ePaper Display Board EE04 显示屏是空白的？

EE04 支持多种屏幕，因此出厂固件未针对特定屏幕预先烧录。连接屏幕并为全新开发板通电后，显示屏很可能保持空白——这并不意味着开发板或屏幕已损坏。

- 首先烧录与屏幕型号匹配的 SenseCraft Seeedash 固件：在 SenseCraft Seeedash 平台上打开 **Tools > Firmware Flasher**，选择 **XIAO EE04 DIY Kit**，然后选择对应屏幕的选项。
- 检查跳线帽是否与屏幕连接器（24 针或 50 针）匹配。

### 问题 2：为什么在 Arduino IDE 中上传程序失败？

最常见的原因是开发板、端口或线缆选择不正确。

- 选择 **Tools > Board > XIAO ESP32S3 Plus**，并在 **Tools > Port** 下选择正确的端口。
- 使用支持数据传输的 USB-C 线缆，而不是仅支持充电的线缆。
- 按下开发板上的 **RESET** 按钮，然后重试。
- 上传前启用 **Tools > PSRAM > OPI PSRAM**。

### 问题 3：为什么上传 Seeed_GFX2 示例后屏幕仍然空白？

- 检查 FPC 排线是否以正确方向插入并锁定在连接器中。
- 确认跳线帽与屏幕连接器（24 针或 50 针）匹配；跳线设置错误可能导致显示空白或损坏屏幕。
- 在 `XIAO ePaper Display Board - EE04` 下打开与屏幕具体型号匹配的 Seeed_GFX2 示例。
- 启用 **Tools > PSRAM > OPI PSRAM**。
- 对于不使用 Seeed_GFX2 的自定义原始 SPI 程序，在与屏幕通信前将 GPIO43（PWR_EN）置为高电平；Seeed_GFX2 会自动完成此操作。

### 问题 4：为什么电池电压读数看起来不正确？

- 使用 12 位公式 `(adcValue / 4095.0) * 3.3 * 2.0`；A0/GPIO1 通过 10K/10K 分压器读取电池电压（分压比为 2.0）。
- 采样时将 A5/GPIO6（ADC_EN）置为高电平；它会启用为分压器供电的 TPS22916 负载开关。

### 问题 5：为什么 7.3 英寸 Spectra 6 屏幕需要 30–40 秒才能刷新？

这对于 Spectra 6 彩色屏幕是正常现象（实测每次刷新约需 36.5 秒），并非死机。设置超时时间和设计用户界面时应考虑这段时间。

```text title="AI Prompt: Debug XIAO ePaper Display Board EE04 issues"
You are helping me troubleshoot Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: OPI PSRAM must be enabled; jumper cap must match the 24-pin or 50-pin panel; panel power enable GPIO43 is active high
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
What I ran: [command or sketch name]
What happened: [paste the full serial log here]
Identify the likely cause and give a minimal fix to test.
```

## 资源

- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 原理图](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_SCH_V1.2.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 Grabcad 3D 文件](https://grabcad.com/library/xiao-epaper-display-board-esp32-s3-ee04-1)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE04 原理图和 PCB](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_V1.2_SCH&PCB.zip)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 原理图 V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.pdf)（EE04/EN04 共用的 V1.4 载板；原理图标题为 EN04）
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE04 原理图和 PCB V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.zip)（EE04/EN04 共用的 V1.4 载板）
- **[GitHub]** [Seeed_GFX2 库](https://github.com/Seeed-Studio/Seeed_GFX2)



## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
