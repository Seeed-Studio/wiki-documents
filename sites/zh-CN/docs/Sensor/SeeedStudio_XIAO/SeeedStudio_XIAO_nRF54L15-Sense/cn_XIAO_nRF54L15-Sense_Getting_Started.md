---
title: Seeed Studio XIAO nRF54L15(Sense)
description: "搭载 Nordic nRF54L15（128 MHz Arm Cortex-M33 + RISC-V 协处理器、1.5 MB NVM、256 KB RAM）的开发板，支持 BLE 6.0、Matter、Thread、Zigbee 和 NFC；Sense 版本还配备六轴 IMU 和 PDM 麦克风。"
image: https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.webp
slug: /xiao_nrf54l15_sense_getting_started
sku: 101991421, 101991422, 114993696, 114993697, 100039813
keywords:
  - XIAO
  - nRF54L15
last_update:
  date: 11/13/2026
  author: Jason
sidebar_position: 0
createdAt: '2025-07-28'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/cn/xiao_nrf54l15_sense_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:600, height:'auto'}}/></div>

# Seeed Studio XIAO nRF54L15(Sense) 入门指南

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO nRF54L15</th>
   <th>Seeed Studio XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991421-XIAO-nRF54L14.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-p-6493.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-Sense-p-6494.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## 简介

**Seeed Studio XIAO nRF54L15** 是一款紧凑型高性能开发板，搭载先进的 Nordic nRF54L15 芯片。这款新一代 SoC 集成了超低功耗多协议 2.4 GHz 无线电和 MCU，后者包含 **128 MHz Arm® Cortex®-M33 处理器**和 **128 MHz RISC-V 协处理器**。它提供最高 **1.5 MB NVM 和 256 KB RAM** 的可扩展存储空间，其内部超低功耗设计可显著延长电池续航时间。强大的无线电支持 **Bluetooth® 6.0（包括信道探测）、Matter、Thread、Zigbee**，以及速率高达 **4 Mbps** 的高吞吐量 2.4 GHz 专有模式。开发板配备丰富的外设、集成的 **128 MHz RISC-V 协处理器**，以及 **TrustZone®** 隔离和加密引擎保护等高级安全功能。凭借**内置锂离子电池管理功能**，XIAO nRF54L15 非常适合智能穿戴设备、工业传感器和先进人机界面等紧凑、安全且节能的物联网解决方案。


### 规格

<table align="center">
  <tr>
      <th>项目</th>
      <th>XIAO nRF54L15</th>
      <th>XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
      <th>MCU</th>
      <td align="center">Arm Cortex-M33 128 MHz<br/>RISC-V 协处理器 128 MHz FLPR</td>
      <td align="center">Arm Cortex-M33 128 MHz<br/>RISC-V 协处理器 128 MHz FLPR</td>
  </tr>
  <tr>
      <th>无线连接</th>
      <td align="center">
        Bluetooth LE 6.0（包括信道探测）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        专有 2.4 GHz 协议<br/>
      </td>
      <td align="center">
        Bluetooth LE 6.0（包括信道探测）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        专有 2.4 GHz 协议<br/>
      </td>
  </tr>
  <tr>
      <th>存储器</th>
      <td align="center">NVM 1.5 MB + RAM256 KB</td>
      <td align="center">NVM 1.5 MB + RAM256 KB</td>
  </tr>
  <tr>
      <th>内置传感器</th>
      <td align="center">无</td>
      <td align="center">六自由度 IMU（LSM6DS3TR-C）<br/>麦克风（MSM261DGT006）</td>
  </tr>
  <tr>
      <th>发射功率</th>
      <td align="center">+8 dBm</td>
      <td align="center">+8 dBm</td>
  </tr>
  <tr>
      <th>接收灵敏度</th>
      <td align="center">-96 dBm</td>
      <td align="center">-96 dBm</td>
  </tr>
  <tr>
      <th>特色外设</th>
      <td align="center">14 位 ADC、全局 RTC</td>
      <td align="center">14 位 ADC、全局 RTC</td>
  </tr>
  <tr>
      <th>供电</th>
      <td align="center">
        USB Type-C 接口供电<br/>
        内部 PMIC 支持锂电池供电<br/>
        支持锂电池电量采集
      </td>
      <td align="center">
        USB Type-C 接口供电<br/>
        内部 PMIC 支持锂电池供电<br/>
        支持锂电池电量采集
      </td>
  </tr>
  <tr>
      <th>工作温度</th>
      <td align="center">-40 至 105°C</td>
      <td align="center">-40 至 105°C</td>
  </tr>
  <tr>
      <th>供电电压范围</th>
      <td align="center">3.7 至 5 V</td>
      <td align="center">3.7 至 5 V</td>
  </tr>
  <tr>
      <th>ESB 和 2.4 GHz 专有协议</th>
      <td align="center">最高 4 Mbps</td>
      <td align="center">最高 4 Mbps</td>
  </tr>
  <tr>
      <th>防篡改检测器</th>
      <td align="center">支持</td>
      <td align="center">支持</td>
  </tr>
  <tr>
      <th>蓝牙信道探测</th>
      <td align="center">支持</td>
      <td align="center">支持</td>
  </tr>
</table>

### 特性

- **强大的 CPU**：128 MHz Arm® Cortex®-M33 处理器，支持 DSP 指令和 FPU 浮点运算，采用 32 位 RISC 架构，并集成 128 MHz RISC-V 协处理器。
- **超低功耗**：采用出色的超低功耗设计，显著延长电池续航时间，并具备先进的电源管理功能。
- **多模式无线传输**：集成的 2.4 GHz 多协议无线收发器支持低功耗蓝牙（包括信道探测）、802.15.4-2020、Matter、Thread、Zigbee 和 2.4 GHz 专有模式（最高 4 Mbps）。
- **强大的安全性**：具备 TrustZone® 隔离、防篡改检测和加密引擎侧信道泄漏防护等高级安全功能。
- **丰富的片上资源**：可扩展的存储配置最高可达 1.5 MB NVM 和 256 KB RAM，提供充足的存储空间。
- **丰富的接口**：配备全面的外设，包括全新全局 RTC（在系统关闭模式下可用）、14 位 ADC 和高速串行接口。内置锂电池管理功能。

## 硬件概览

<Tabs>
<TabItem  value="XIAO nRF54L15" label="XIAO nRF54L15" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15" target="_blank" rel="noopener noreferrer">探索交互式引脚图</a>
</div>

### XIAO nRF54L15 V1.2（当前版本）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

通过 PCB 背面印刷的 <code>v1.2</code> 丝印识别 V1.2，切勿依赖购买日期。不同版本的侧边排针保持不变。背面的 <strong>3V3</strong>、<strong>RST2</strong>、<strong>SWCLK2</strong> 和 <strong>SWDIO2</strong> 焊盘位置有所变动，因此必须根据对应版本的图片检查夹具、弹簧探针和背面焊盘供电设计。专用的 V1.2 正面引脚图尚待批准；下方的侧边排针标注适用于两个版本。

### XIAO nRF54L15 早期硬件版本

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_front_pinout.png" alt="XIAO nRF54L15 earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_back_pinout.png" alt="XIAO nRF54L15 earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54L15 Sense" label="XIAO nRF54L15 Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15sense" target="_blank" rel="noopener noreferrer">探索交互式引脚图</a>
</div>

### XIAO nRF54L15 Sense V1.2（当前版本）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 Sense V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

通过 PCB 背面印刷的 <code>v1.2</code> 丝印识别 V1.2，切勿依赖购买日期。不同版本的侧边排针保持不变。背面的 <strong>3V3</strong>、<strong>RST2</strong>、<strong>SWCLK2</strong> 和 <strong>SWDIO2</strong> 焊盘位置有所变动，因此必须根据对应版本的图片检查夹具、弹簧探针和背面焊盘供电设计。专用的 V1.2 正面引脚图尚待批准；下方的侧边排针标注适用于两个版本。

### XIAO nRF54L15 Sense 早期硬件版本

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_front_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_back_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

## 引脚映射

| XIAO 引脚                | 功能   | 芯片引脚   | 描述                  |
| :--------------------: | :-------: | :-------:| :-------------------------- |
| 5V                     | VBUS       |                               | 电源输入/输出           |
| GND                    |            |                               |                              |
| 3V3                    | 3V3_OUT    |                              | 电源输出                 |
| D0                     | 模拟     | P1.04                        | GPIO, ADC                    |
| D1                     | 模拟     | P1.05                        | GPIO, ADC                    |
| D2                     | 模拟     | P1.06                         | GPIO, ADC                    |
| D3                     | 模拟     | P1.07                         | GPIO, ADC                    |
| D4                     | SDA-0      | P1.10                         | GPIO、I2C 数据               |
| D5                     | SCL-0      | P1.11                         | GPIO、I2C 时钟              |
| D6                     | TX         | P2.08                         | GPIO、UART 发送          |
| D7                     | RX         | P2.07                         | GPIO、UART 接收           |
| D8                     | SPI_SCK    | P2.01                         | GPIO、SPI 时钟              |
| D9                     | SPI_MISO   | P2.04                         | GPIO、SPI 数据               |
| D10                    | SPI_MOSI   | P2.02                         | GPIO、SPI 数据               |
| D11                    | SCL-1      | P0.03                         | GPIO, I2C                    |
| D12                    | SDA-1      | P0.04                         | GPIO,I2C                     |
| D13                    | GPIO       | P2.10                         | GPIO                         |
| D14                    | GPIO       | P2.09                         | GPIO                         |
| D15                    | GPIO       | P2.06                         | GPIO                         |
| nRF54L15_SWCLK         |            | SWDCLK                        | JTAG                         |
| nRF54L15_SWD-IO        |            | SWDIO                         | JTAG                         |
| nRF54L15_RST           |            | RST                           | JTAG                         |
| SAMD11_SWCLK           |            | PA30                          | JTAG                         |
| SAMD11_SWDIO           |            | PA31                          | JTAG                         |
| SAMD11_RST             |            | RST2                          | JTAG                         |
| NFC1                   |            | P1.02                         | NRF                          |
| NFC2                   |            | P1.03                         | NRF                          |
| 复位                  |            | nRF54_RESET                    | EN                           |
| 用户按键               |            | P0.00                         | 用户按键                     |
| 射频开关端口选择  |            | P2.05                         | 切换板载天线       |
| 射频开关电源        |            | P2.03                         | 电源                        |
| AIN7_VBAT              |            | P1.14                         | 读取电池电压值   |
| CHARGE_LED             |            | charge_LED                    | 充电指示灯（红色）                  |
| USER_LED               |            | P2.00                         | 用户指示灯                   |


## nRFConnect SDK 使用方法

nRF Connect SDK（NCS）是 Nordic Semiconductor 推出的一款可扩展的统一软件开发工具包，专为基于 Nordic nRF52、nRF53、nRF54、nRF70 和 nRF91 系列的无线设备构建低功耗无线应用而设计。

NCS 提供丰富的现成示例应用、协议栈、库和硬件驱动程序，旨在简化开发流程并缩短产品上市时间。其模块化和可配置的特性使开发者能够灵活地为内存受限的设备构建经过大小优化的软件，也能为更高级、更复杂的应用提供强大功能。NCS 是托管在 GitHub 上的开源项目，并为 Visual Studio Code 等集成开发环境提供出色的支持。

### 在 VSCode 中使用 nRF Connect SDK

<details>

<summary>预先了解 nRF Connect SDK 的安装知识</summary>

本文档详细介绍如何在 Windows 11 计算机上安装 nRF Connect SDK 开发环境。以下是需要安装的工具概览

- 安装 VS Studio Code

  [Visual Studio Code - 重新定义代码编辑](https://code.visualstudio.com/ )

- nRF Command Line Tools
- nRF Connect for Desktop
- Git

- Ninja

```cpp
ninja --version
```

- CMake

```cpp
cmake --version
```

- Zephyr SDK

```cpp
west --version
```

- nRF Connect SDK
- VSCode nRF Connect 插件

***如果已在计算机上预先安装这些工具，可以通过以下命令检查工具的版本号***

</details>

<Steppers>

<!-- #### 安装 SEGGER J-Link v8.18
从 https://www.segger.com/downloads/jlink/#J-LinkSoftwareAndDocumentationPack 下载适用于您平台的安装程序。运行安装程序；安装过程中出现“Select Optional Components”窗口时，务必勾选“Install legacy USB driver for J-Link”，这是某些受支持开发套件所需的组件。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/jlink2.png" style={{width:600, height:'auto'}}/></div>
#### 安装 nrfutil 和 nrfutil device 命令。

- 2.1. 从 https://www.nordicsemi.com/Products/Development-tools/nRF-Util/Download?lang=en#infotabs 下载与您的操作系统（例如 Windows）兼容的二进制文件，并将其保存到磁盘驱动器。对于 Windows，请将其保存为 C:\nordic_tools\nrfutil.exe。
如果使用 macOS 或 Linux，请将其保存到已添加到系统 PATH 的目录中（例如 /usr/bin/），然后可以跳过步骤 2.2。

- 2.2.（Windows）更新系统 PATH，将 nrfutil 的存储位置添加进去。打开“Edit account environment variables”，然后添加 nrfutil 二进制文件的存储路径（C:\nordic_tools\）。

- 2.3. 刚下载的 nrfutil 二进制文件不包含任何预装命令。在此步骤中，我们将升级 nrfutil 核心并下载 device 命令。

- 2.3.1 为确保使用最新版本的 nrfutil，请在终端（命令提示符或 PowerShell）中运行以下命令。由于已在步骤 2.2 中全局设置 nrfutil，因此使用哪个终端都可以。
```cpp
nrfutil self-upgrade
```

- 2.3.2 安装 nrfutil device 命令
我们需要使用 device 命令将二进制文件烧录到开发套件中。
在当前活动的终端中输入：nrfutil install device
您应该会看到以下输出：
```cpp
[00:00:02] ###### 100% [Install packages] Install packages
```
-->

#### 使用 VScode 配置开发板并构建烧录文件

打开 VS Code，在插件中心搜索 nRF Connect for VS Code Extension Pack。此插件包将自动安装 nRF Connect 所需的其他 VS Code 插件。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Learn8.png" style={{width:600, height:'auto'}}/></div>
<br />
nRF Connect for VS Code 扩展使开发者能够使用广受欢迎的 Visual Studio Code 集成开发环境（VS Code IDE），开发、构建、调试和部署基于 Nordic nRF Connect SDK（软件开发工具包）的嵌入式应用。该扩展包含实用的开发工具，例如编译器接口、链接器、完整的构建系统、支持 RTOS 的调试器、与 nRF Connect SDK 的无缝对接、设备树可视化编辑器以及集成串口终端。

适用于 VS Code 的 nRF Connect 扩展包包含以下组件：

- nRF Connect for VS Code：主扩展包含构建系统与 nRF Connect SDK 之间的接口，以及用于管理 nRF Connect SDK 版本和工具链的界面。
- nRF DeviceTree：提供设备树语言支持和设备树可视化编辑器。
- nRF Kconfig：提供 Kconfig 语言支持。
- nRF Terminal：串口和 RTT 终端。
- Microsoft C/C++：添加对 C/C++ 的语言支持，包括 IntelliSense 功能。
- CMake：提供 CMake 语言支持。
- GNU Linker Mapping Files：提供对链接器映射文件的支持。
我们可以通过该扩展下载任意所需版本的 nRF Connect SDK 及其工具链。完整的 nRF Connect for VS Code 文档请参阅 https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html。

#### 安装工具链

工具链是一组协同工作的工具，用于构建 nRF Connect SDK 应用，包括汇编器、编译器、链接器和 CMake 组件。
首次打开 nRF Connect for VS Code 时，系统会提示您安装工具链。这通常发生在扩展未检测到计算机上已安装的工具链时。
点击 Install Toolchain，系统将列出可下载并安装到计算机上的工具链版本。选择与您计划使用的 nRF Connect SDK 版本相匹配的工具链版本。我们始终建议使用带有最新版本标签的 nRF Connect SDK。

默认情况下，nRF Connect for VS Code 仅显示工具链的 Released 选项卡（即稳定版本）。如果您正在评估新功能，并希望使用 Preview 选项卡或其他类型的选项卡（例如 Customer Sampling -cs），请点击“Show all toolchain versions”，如下所示：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/toolchain2.png" style={{width:800, height:'auto'}}/></div>

:::note
**此处的工具链版本为 3.0.1 或更高版本**
:::

#### 安装 nRF Connect SDK

在 VS Code 的 nRF Connect 扩展中，点击 Manage SDK。通过 Manage SDK 菜单，我们可以安装或卸载 nRF Connect SDK 版本。由于这是首次使用该扩展，界面只会显示两个选项。

点击 Install SDK 将列出所有可下载并安装到本地的 nRF Connect SDK 版本。选择项目开发所需的 nRF Connect SDK 版本。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/install_sdk.png" style={{width:800, height:'auto'}}/></div>

如果您已在 VS Code 中打开 SDK 文件夹，将看到 Manage west workspace，而不是 Manage SDK 菜单选项。要解决此问题，请在 VS Code 中打开另一个窗口或文件夹。

:::note
**此处的 nRF Connect SDK 版本为 3.0.1 或更高版本**
:::

:::tip
如果没有看到这两个选项，请确保已安装最新版本的 nRF Connect for VS Code 扩展包。
需要注意的是，nRF Connect SDK 不依赖于特定的 IDE，这意味着您可以选择使用任何 IDE，也可以不使用 IDE。nRF Connect SDK 可通过 https://www.nordicsemi.com/Products/Development-tools/nRF-Util（nrfutil）命令行获取，nrfutil 命令行界面（CLI）将下载并安装 nRF Connect。不过，我们强烈建议在 VS Code 中使用 nRF Connect for VS Code 扩展，因为它不仅集成了便捷的图形用户界面（GUI）和高效的命令行界面（CLI），还包含许多能够大幅简化固件开发的功能。配置其他 IDE 以配合 nRF Connect SDK 使用需要额外的手动步骤，超出了本课程的范围。
:::

#### 创建用户程序

在本练习中，我们将基于 blinky 示例编写一个简单的应用程序，以控制开发板上的 LED 闪烁。同样的方法适用于所有受支持的 Nordic Semiconductor 开发板（nRF54、nRF53、nRF52、nRF70 或 nRF91 系列）。目标是确保构建和烧录示例所需的所有工具均已正确设置。重点是学习如何使用“Copy Example”模板创建应用程序、构建应用程序并将其烧录到 Nordic 芯片开发板！

- 在 VS Code 中，点击 nRF Connect 扩展图标。在 Welcome 视图中，点击 Create New Application。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project1.png" style={{width:800, height:'auto'}}/></div>

- 在搜索栏中输入 blinky，然后选择第二个 Blinky 示例（路径为 zephyr/samples/basic/blinky），如下所示。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project2.png" style={{width:800, height:'auto'}}/></div>

Blinky 示例将使开发板上的 LED1 持续闪烁。
我们的第一个应用程序将基于 Blinky 示例。Blinky 示例源自 nRF Connect SDK 中的 Zephyr 模块，因此您会在示例路径中看到 zephyr 名称：zephyr\samples\basic\blinky。

#### 添加 XIAO nRF54L15 开发板

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/zephyr/nrf" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> 下载库文件</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

首先，**通过 GitHub 链接克隆仓库**`git clone https://github.com/Seeed-Studio/platform-seeedboards.git` 到你选择的本地文件夹。克隆完成后，进入 `platform-seeedboards/zephyr/` 目录。**记住此 `zephyr` 文件夹的路径**；

要在 VS Code 中为 nRF Connect 配置开发板，可以按照以下步骤操作：

- 打开 VS Code 并进入 Settings。

- 在搜索框中输入 nRF Connect。

- 找到 Board Roots 设置项，然后点击 Edit in settings.json。

- 将下载的 XIAO nRF54L15 开发板文件的 `zephyr` 路径添加到 boardRoots 数组中。

<!-- <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/config1.jpg" style={{width:600, height:'auto'}}/></div> -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board1.png" style={{width:800, height:'auto'}}/></div>

- 在应用程序视图中，点击应用程序名称下方的 Add Build Configuration。

- 在 Board target 中选择 XIAO nRF54L15 型号，在 Base configuration files 中选择默认的 prj.config 文件，最后点击 `Generate and Build` 构建文件。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board2.png" style={{width:800, height:'auto'}}/></div>

#### 下载烧录插件

<Tabs>
<TabItem  value="window" label="Windows" default>

**其他插件：**

在 Windows 上，我们将使用 Chocolatey 包管理器安装 OpenOCD。

**1.打开 PowerShell（以管理员身份运行）：**

- 在 Windows 搜索栏中输入 "PowerShell"。
- 右键点击 "Windows PowerShell" 并选择 "Run as administrator"。

**2.检查 PowerShell 执行策略：**

- 输入 `Get-ExecutionPolicy` 并按回车键。
- 输入 `Get-ExecutionPolicy -List` 并按回车键。

**3.安装 Chocolatey：**

- 粘贴并运行以下命令：

```cpp
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

此命令会绕过当前 PowerShell 会话的执行策略并安装 Chocolatey。安装完成后，关闭并重新打开 PowerShell 窗口（仍以管理员身份运行）。

**4.安装 OpenOCD：**

- 在新的 PowerShell 窗口中（以管理员身份运行）输入：

```cpp
choco install openocd
```

**5.验证 OpenOCD 安装：**

- 输入 `Get-Command openocd` 并按回车键。

- 如果安装成功，此命令将显示 openocd.exe 的路径。

</TabItem>

<TabItem value="mac" label="Mac OS" default>

**其他插件：**

在 macOS 上，我们将使用 Homebrew 包管理器安装必要的工具。

**1.安装 Homebrew（如果尚未安装）：**

- 打开 Terminal.app。

- 运行以下命令：

```cpp
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

- 按照屏幕提示操作；你可能需要输入 macOS 用户密码。安装完成后，运行终端提示的命令，将 Homebrew 添加到 PATH 环境变量中 `(e.g., eval "$(/opt/homebrew/bin/brew shellenv)")`。然后关闭并重新打开终端。

**2.安装 Ccache：**

在终端中输入：

```cpp
brew install ccache
```

**3.安装 OpenOCD：**

在终端中输入：

```cpp
brew install openocd
```

**4.验证 OpenOCD 安装：：**

- 输入 `which openocd` 并按回车键。

- 如果安装成功，此命令将显示 `openocd` 可执行文件的路径。

</TabItem>

</Tabs>

#### 使用 West Flash 烧录程序

- 打开 nRF 终端

- 只需输入 `west flash` 命令即可烧录设备。红色高亮的路径表示编译后的 .elf 文件所在位置。你可以使用相同的路径找到对应的 .hex 文件，该文件适合使用 J-Link 调试器进行烧录。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/west_flash_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
如果出现 west flash 错误，说明与 VS Code 中的 CMake 插件存在冲突，需要移除 CMake 插件。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/error.jpg" style={{width:800, height:'auto'}}/></div>
:::

成功将程序烧录到 Seeed Studio XIAO nRF54L15 Sense 后，可以看到开发板上的用户指示灯持续闪烁绿光。如果你的开发板也呈现相同效果，就说明你已经成功了！🎊

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/light3.gif" style={{width:400, height:'auto'}}/></div>

#### 闪烁程序说明

```cpp
/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <stdio.h>
#include <zephyr/kernel.h>
#include <zephyr/drivers/gpio.h>

/* 1000 msec = 1 sec */
#define SLEEP_TIME_MS   1000

/* The devicetree node identifier for the "led0" alias. */
#define LED0_NODE DT_ALIAS(led0)

/*
 * A build error on this line means your board is unsupported.
 * See the sample documentation for information on how to fix this.
 */
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

int main(void)
{
int ret;
bool led_state = true;

if (!gpio_is_ready_dt(&led)) {
  return 0;
}

ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
if (ret < 0) {
  return 0;
}

while (1) {
  ret = gpio_pin_toggle_dt(&led);
  if (ret < 0) {
    return 0;
  }

  led_state = !led_state;
  printf("LED state: %s\n", led_state ? "ON" : "OFF");
  k_msleep(SLEEP_TIME_MS);
}
return 0;
}
```

**LED 设备定义**：

- `#define LED0_NODE DT_ALIAS(led0)`：获取 "led0" 别名对应的设备树节点标识符，从而以与硬件无关的方式引用 LED。
- `static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios)`：使用设备树节点创建 GPIO 规格结构体（`led`），其中包含 LED 的硬件信息（引脚、端口）。此处出现构建错误表示硬件不受支持。

**main() 函数初始化**：

- **变量设置**：
  - `int ret`：存储函数返回值，以检查操作是否成功。
  - `bool led_state = true`：跟踪 LED 状态（初始化为“开启”）。

- **GPIO 就绪检查**：
  - `if (!gpio_is_ready_dt(&led)) { return 0; }`：检查 LED 的 GPIO 硬件是否就绪（例如驱动程序是否已加载）。如果未就绪则退出。

- **GPIO 配置**：
  - `ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE)`：将 LED 的 GPIO 引脚配置为高电平有效输出。
  - 失败时退出（`ret < 0`），以防止无效操作。

**主循环**：
在无限 `while (1)` 循环中运行，定期切换 LED 状态：

- **切换 LED 状态**：
  - `ret = gpio_pin_toggle_dt(&led)`：翻转 LED 的 GPIO 输出（开启 ↔ 关闭）。失败时退出。

- **更新状态跟踪**：
  - `led_state = !led_state`：将软件状态标志与硬件状态同步。

- **日志和延时**：
  - `printf("LED state: %s\n", led_state ? "ON" : "OFF")`：通过串口输出打印当前 LED 状态。
  - `k_msleep(SLEEP_TIME_MS)`：使用 Zephyr 的 RTOS 延时函数暂停 1000 毫秒（1 秒），以控制闪烁频率。

#### 深入了解 nRF Connect SDK 内部机制

如果你想更深入地了解 nRF Connect SDK 的内部原理，可以参考以下课程：

- [**nRF Connect SDK 基础**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-fundamentals/)

- [**nRF Connect SDK 进阶**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-intermediate/)

- [**nRF Connect Vscode**](https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html)

</Steppers>

## 恢复出厂设置

XIAO nRF54L15 开发板提供了恢复出厂设置脚本，用于从异常状态中恢复开发板（例如因内部 NVM 写保护而无法上传时）。该脚本会对闪存执行全片擦除并烧录出厂固件。
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/scripts/factory_reset" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> 恢复出厂设置</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

**位置**
脚本位于 scripts/factory_reset/ 目录中。
**用法**
该脚本会自动创建和管理本地 Python 虚拟环境，以安装必要的工具，因此可以开箱即用。

### Windows

- 对于 Windows：进入 scripts/factory_reset 目录并运行：

```cpp
.\factory_reset.bat
```

### Linux-MacOS
- 对于 Linux 和 macOS：进入 scripts/factory_reset 目录并运行：

```cpp
bash factory_reset.sh
```

## 无线切换模式

本示例演示如何控制 Seeed Studio XIAO nRF54L15 上的射频开关，以便在板载

:::
以下示例适用于 PlatformIO 和 nRF Connect SDK。它可以在 PlatformIO 中直接使用，而在 SDK 中需要手动添加文件。请参阅此[链接](https://wiki.seeedstudio.com/cn/xiao_nrf54l15_sense_getting_started/#电池供电开发板)
:::

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/IN_antenna.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:400, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>外置天线</em></p>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-rfsw" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> 下载库文件</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

- 陶瓷天线和外置天线之间切换。

- 按下用户按钮（SW0）可在陶瓷天线和外置天线之间切换。

- 用户 LED 指示当前选择的天线（LED 亮起表示外置天线，LED 熄灭表示陶瓷天线）。

- 可以通过 prj.conf 配置启动时的默认天线。

```cpp
/*
 * Copyright (c) 2024 Seeed Technology Co.,Ltd
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/drivers/gpio.h>
#include <zephyr/logging/log.h>
#include <zephyr/devicetree.h>

LOG_MODULE_REGISTER(app, CONFIG_LOG_DEFAULT_LEVEL);

/* Devicetree node identifiers */
#define RFSW_REGULATOR_NODE DT_NODELABEL(rfsw_ctl)
#define SW0_NODE            DT_ALIAS(sw0)
#define LED0_NODE           DT_ALIAS(led0)

/* State variables */
static uint8_t onoff_flag = 0;
#ifdef CONFIG_DEFAULT_ANTENNA_EXTERNAL
static bool is_external_antenna = true;
#else
static bool is_external_antenna = false;
#endif

/* GPIO device specs */
/* Manually build gpio_dt_spec for rfsw_ctl */
static const struct gpio_dt_spec rfsw_gpio = {
	.port = DEVICE_DT_GET(DT_GPIO_CTLR(RFSW_REGULATOR_NODE, enable_gpios)),
	.pin = DT_GPIO_PIN(RFSW_REGULATOR_NODE, enable_gpios),
	.dt_flags = DT_GPIO_FLAGS(RFSW_REGULATOR_NODE, enable_gpios),
};
static const struct gpio_dt_spec button = GPIO_DT_SPEC_GET(SW0_NODE, gpios);
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

/* Button callback data */
static struct gpio_callback button_cb_data;

/* Forward declarations */
void button_pressed(const struct device *dev, struct gpio_callback *cb, uint32_t pins);
void update_antenna_switch(void);

/* Function to update antenna switch and LED */
void update_antenna_switch(void)
{
    int ret;
    is_external_antenna = !is_external_antenna;

    if (is_external_antenna) {
        /* Switch to external antenna */
        LOG_INF("Switching to External Antenna");

        // To get a physical high level (Inactive state), we need to set the logic to '0'
        ret = gpio_pin_set_dt(&rfsw_gpio, 0); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }

        // Turn on the LED (set 0 for on)
        ret = gpio_pin_set_dt(&led, 0); 
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }

    } else {
        /* Switch back to ceramic antenna */
        LOG_INF("Switching to Ceramic Antenna");

        // To get a physical low level (Active state), we need to set the logic to '1'
        ret = gpio_pin_set_dt(&rfsw_gpio, 1); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }

        // Turn off the LED (set 1 for off)
        ret = gpio_pin_set_dt(&led, 1);
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }
}

/* Button pressed callback function */
void button_pressed(const struct device *dev, struct gpio_callback *cb,
                    uint32_t pins)
{
    update_antenna_switch();
}

int main(void)
{
    int ret;

    /* Check if GPIO devices are ready */
    if (!gpio_is_ready_dt(&rfsw_gpio)) {
        LOG_ERR("RF switch control GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&button)) {
        LOG_ERR("Button GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&led)) {
        LOG_ERR("LED GPIO not ready\n");
        return -1;
    }

    /* Configure GPIO pins */
    ret = gpio_pin_configure_dt(&rfsw_gpio, GPIO_OUTPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring rfsw-ctl: %d\n", ret);
        return ret;
    }

    /* Configure LED as output, default off */
    ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring LED: %d\n", ret);
        return ret;
    }

    /* Set initial LED state based on antenna selection */
    if (is_external_antenna) {
        // External antenna
        LOG_INF("Initial state: External Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 0);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 0);  // Turn on LED
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }
    } else {
        // Ceramic antenna
        LOG_INF("Initial state: Ceramic Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 1);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 1);  // Turn off LED
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }

    /* Configure button as input */
    ret = gpio_pin_configure_dt(&button, GPIO_INPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring button: %d\n", ret);
        return ret;
    }

    /* Configure button interrupt */
    ret = gpio_pin_interrupt_configure_dt(&button, GPIO_INT_EDGE_TO_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring button interrupt: %d\n", ret);
        return ret;
    }

    /* Initialize button callback */
    gpio_init_callback(&button_cb_data, button_pressed, BIT(button.pin));
    gpio_add_callback(button.port, &button_cb_data);

    LOG_INF("Antenna switch example started. Press SW0 to switch.\n");
    return 0;
}
```

:::tip
如果要在外置天线和内置天线之间切换，需要修改 zephyr/prj.conf 文件。
取消注释 # CONFIG_DEFAULT_ANTENNA_EXTERNAL=y 以启用外置天线。如果使用内置天线，请注释掉该行。
:::

```cpp
CONFIG_GPIO=y
CONFIG_SERIAL=y
CONFIG_LOG=y
CONFIG_CONSOLE=y
CONFIG_UART_CONSOLE=y
CONFIG_SHELL_BACKEND_SERIAL=y
CONFIG_SHELL_BACKEND_DUMMY=n
CONFIG_PM_DEVICE=y
CONFIG_NRFX_POWER=y
CONFIG_POWEROFF=y

CONFIG_BT=y
CONFIG_BT_PERIPHERAL=y
CONFIG_BT_DEVICE_NAME="zephyr-ble"

# Enable this option to default to external antenna
# CONFIG_DEFAULT_ANTENNA_EXTERNAL=y
```



## 使用 J-Link 引脚烧录程序

如果想使用 JLink 进行编程，可以按照以下步骤操作。不过，我们建议使用 Seeed Studio XIAO nRF54L15 开发板内置的串口进行编程，这样会方便得多。

**所需硬件**

- [Seeed Studio XIAO nRF54L15](https://www.seeedstudio.com/Seeed-XIAO-BLE-Sense-nRF52840-p-5253.html)
- [Jlink](https://www.segger.com/downloads/jlink/)

:::tip
需要下载最新版本的 J-Link，才能获得对 nRF54L15 型号开发板的支持。
:::

**所需软件**

需要从网站下载 [Segger](https://www.segger.com/downloads/jlink/) 软件。

- **步骤 1.** 使用 Jlink 连接以下引脚：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link.png" alt="pir" width={250} height="auto" /></p>

- **步骤 2.** 启动 J-Flash，搜索 nRF54L15_M33 并创建新项目：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link4.jpg" alt="pir" width={700} height="auto" /></p>

- **步骤 3.** 点击 "Target"，然后选择 "Connect"。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link3.jpg" alt="pir" width={700} height="auto" /></p>

- **步骤 4.** 将 bin 或 [hex 文件](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/zephyr.hex)拖入软件。然后依次按下 F4 和 F5，即可完成重新烧录。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link2.jpg" alt="pir" width={700} height="auto" /></p>

## 电池供电开发板

XIAO nRF54L15 内置电源管理芯片，可以使用电池为 XIAO nRF54L15 独立供电，也可以通过 XIAO nRF54L15 的 USB 端口为电池充电。

如果想为 XIAO 连接电池，我们建议购买合格的 3.7V 可充电锂电池。焊接电池时，请注意区分正负极。

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_connect.jpg" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:500, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>电池连接示意图</em></p>
</div>

**电池使用说明：**

1. 请使用符合规格的合格电池。
2. 使用电池时，XIAO 可以通过数据线连接到计算机设备。XIAO 内置电路保护芯片，请放心使用。
3. 使用电池供电时，XIAO nRF54L15 的 LED 均不会亮起（除非您编写了特定程序）。请勿通过 LED 的状态判断 XIAO nRF54L15 是否工作，而应根据您的程序合理判断。

同时，我们设计了一个红色电池充电指示灯，通过指示灯的显示状态告知用户当前的电池充电状态。

<!-- 1. 当 XIAO nRF54L15 未连接电池时，连接 Type-C 线缆后红灯亮起，30 秒后熄灭。
2. 连接电池并接入 Type-C 线缆充电时，红灯闪烁。
3. 通过 Type-C 将电池充满后，红灯熄灭。 -->

:::caution
焊接时请注意不要使正负极短路，以免烧坏电池和设备。
:::

### 供电指南

下表总结了在早期硬件版本和 V1.2 上，哪些电源输入可使板载 SAMD11 调试/UART 协处理器保持工作。

| 电源 | 早期版本 SAMD11 | V1.2 SAMD11 | 使用说明 |
| --- | --- | --- | --- |
| USB-C 5 V | 已供电 | 已供电 | 用于编程、USB 串口通信以及为连接的电池充电。 |
| 侧面 <code>5V</code> / <code>VBUS</code> 引脚 | 未主动供电 | 已供电 | 接受稳压的 5 V 输入。在 V1.2 上，此路径也为充电器供电，因此可以为连接的电池充电。 |
| 背面 <code>BAT</code> 焊盘 | 未主动供电 | 未主动供电 | 连接极性正确的单节 3.7 V 可充电锂离子/锂聚合物电池。使用此输入进行独立电池供电和低功耗测量。 |

- 在 V1.2 上，当开发板仅通过 BAT 焊盘供电时，侧面的 <code>5V</code> / <code>VBUS</code> 引脚不提供可用的 5 V 输出。
- 在早期硬件版本上，当开发板仅由电池供电时，侧面 5 V 引脚的读数可能接近电池电压，但它不是稳定的 5 V 输出。
- 对 V1.2 进行低功耗测量时，请通过背面 BAT 焊盘使用标称 3.7 V 电源为开发板供电，并断开 USB-C、侧面 5V/VBUS 引脚以及电池充电路径上的所有其他外部连接。

V1.2 原理图中的充电电流设置为 200 mA；实际充电电流取决于充电状态。

### 电池电压检测
:::tip

在 V1.2 上，板载 UM3204H 隔离了 nRF54L15 和 SAMD11 之间的信号，消除了下方变通方案所针对的 UART 反向供电路径。部署在电池供电设备上的 V1.2 固件无需仅为解决这一历史冷启动问题而禁用 UART。当开发板仅通过 BAT 供电时，板载 SAMD11 未主动供电；如需日志，请使用支持 RTT 的外部 SWD 调试器。

:::

<strong>早期硬件版本——历史 UART 变通方案</strong>

如果早期版本的开发板可以通过 USB-C 启动，但在完全断电后仅重新连接电池时无法启动，请检查固件是否启用了板载 USB 转串口 UART。在早期硬件上，nRF54L15 和 SAMD11 的 UART 信号直接相连。仅通过 BAT 供电时，未供电的 SAMD11 可能通过这些信号被反向供电，从而干扰冷启动。这仅影响板载 USB 转串口/调试 UART，不影响侧面的 <code>D6/TX</code> 和 <code>D7/RX</code> 用户 UART 引脚。

为了在 USB 台架调试期间保留日志，同时为早期硬件生成电池供电构建版本，请管理两套构建配置：

<strong>场景 A：USB 台架调试（早期硬件版本）</strong>

在项目目录中创建一个名为 <code>prj_uart.conf</code> 的文件，以临时启用 UART 进行调试。

```ini
# Enable UART for USB debugging (earlier hardware revision)
CONFIG_SERIAL=y
CONFIG_UART_CONSOLE=y
```

使用覆盖配置进行构建：

```bash
west build -p always -d build_uart -b xiao_nrf54l15/nrf54l15/cpuapp . -DOVERLAY_CONFIG="prj_uart.conf"
```

<strong>场景 B：电池供电部署（早期硬件版本）</strong>

修改主配置文件 <code>prj.conf</code>，为电池供电构建版本禁用 UART。

```ini
CONFIG_SERIAL=n
CONFIG_UART_CONSOLE=n

# Optional: view logs through an SWD debugger with RTT support
CONFIG_USE_SEGGER_RTT=y
CONFIG_RTT_CONSOLE=y
CONFIG_LOG=y
CONFIG_LOG_BACKEND_RTT=y
```

不使用覆盖配置，正常构建：

```bash
west build -p always -d build_batt -b xiao_nrf54l15/nrf54l15/cpuapp .
```

:::caution
<code>CONFIG_SERIAL=n</code> 也会禁用应用程序使用的其他 UART 外设。请仅将此配置应用于早期硬件版本的电池供电部署构建。在 V1.2 上，无需仅为解决历史 SAMD11 反向供电问题而使用此配置。
:::

XIAO nRF54L15 集成了电池电压检测功能，其核心是使用 TPS22916CYFPR 负载开关高效管理电池电压测量。本指南将重点分析电池检测的软件实现**（尤其是 main.c 代码）**，并指导您如何在 PlatformIO 环境中轻松部署和使用此功能，避免 Zephyr NCS SDK 的复杂性。

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_A.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:600, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>电池检测示意图</em></p>
</div>

TPS22916CYFPR 芯片的作用：

- 它是一款智能电源开关，可按需控制电池电压的通断。需要测量电池电压时，它会导通，将电池连接到分压电路；不需要测量时，它会关闭，断开连接。

- 此功能有什么作用？
通过这种按需切换机制，该芯片大幅减少了不必要的电流消耗，有效延长了电池寿命。结合后续的分压电路和 nRF54L15 的 ADC（模数转换器），XIAO nRF54L15 能够准确监测电池剩余电量，为物联网设备等电池供电的低功耗应用提供重要的续航优化。

:::note
以下示例代码专为 PlatformIO 设计，但也兼容 nRF Connect SDK。

在 PlatformIO 中使用 XIAO nRF54L15
如果您想在 PlatformIO 中使用 XIAO nRF54L15，请参考本教程进行配置：[XIAO nRF54L15 PlatformIO 配置](https://wiki.seeedstudio.com/cn/xiao_nrf54l15_with_platform_io/)。

:::
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> 下载库</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

### 添加覆盖配置并修改配置文件

如果您想在 nRF Connect SDK 中使用此电池例程，需要添加 app.overlay 并修改 prj.conf 文件。

- 在项目目录下新建一个名为 `app.overlay` 的文件。然后将以下代码粘贴到文件中，最后按 Ctrl + S 保存。

  - 覆盖配置文件扩展了硬件描述层，并通过设备树自定义物理硬件连接。它不修改代码逻辑，而是声明实际硬件的详细信息，以确保驱动程序能够正确初始化物理设备。
<br />
  <details>

  <summary>app.overlay 代码</summary>

  ```cpp
  / {
  /*
    * @brief Device Tree Overlay for XIAO nRF54L15
    *
    * This file customizes the base board device tree to configure
    * peripherals for a specific application, including:
    * - User-defined ADC channels
    * - PWM-controlled LED
    * - Buttons and a relay
    * - E-paper display (UC8179) via SPI
    * - OLED display (SSD1306) via I2C
    *
    * To switch between the two displays, simply uncomment one and comment
    * out the other in the "chosen" node below.
    */

  /************************************************************
    * Aliases for easy access to devices in application code
    ************************************************************/
  aliases {
    pwm-led = &pwm0_led0;
    sw1 = &xiao_button0;
    relay0 = &xiao_relay0;
  };

  /************************************************************
    * Display selection (choose one if multiple)
    ************************************************************/
  chosen {
    zephyr,display = &uc8179_7inch5_epaper_gdew075t7;
    zephyr,display = &ssd1306_128x64;
  };

  /************************************************************
    * PWM LED, Button, and Relay configuration
    ************************************************************/
  pwm_leds {
    compatible = "pwm-leds";
    pwm0_led0: my_pwm_led {
      // PWM channel 0 on PWM instance 20
      // PWM_MSEC(20) sets a period of 20ms
      pwms = <&pwm20 0 PWM_MSEC(20) PWM_POLARITY_NORMAL>;
      status = "okay";
    };
  };

  buttons {
    compatible = "gpio-keys";
    xiao_button0: button_0 {
      // Connect to the XIAO nRF54L15 pin D1
      // GPIO_PULL_UP ensures the pin is high when the button is not pressed
      // GPIO_ACTIVE_LOW means the button press drives the pin low
      gpios = <&xiao_d 1 (GPIO_PULL_UP | GPIO_ACTIVE_LOW)>;
      zephyr,code = <INPUT_KEY_0>;
    };
  };

  relay {
    compatible = "gpio-leds";
    xiao_relay0: relay_0 {
      // Connect to the XIAO nRF54L15 pin D0
      gpios = <&xiao_d 0 GPIO_ACTIVE_HIGH>;
    };
  };

  /************************************************************
    * Local nodes that don't modify existing ones
    ************************************************************/
  zephyr,user {
    io-channels = <&adc 0>, <&adc 1>, <&adc 2>, <&adc 3>,
            <&adc 4>, <&adc 5>, <&adc 6>, <&adc 7>;
  };

  // MIPI-DBI SPI interface for the E-paper display
  mipi_dbi_xiao_epaper {
    compatible = "zephyr,mipi-dbi-spi";
    spi-dev = <&xiao_spi>;
    // D3 pin for Data/Command control
    dc-gpios = <&xiao_d 3 GPIO_ACTIVE_HIGH>;
    // D0 pin for Reset
    reset-gpios = <&xiao_d 0 GPIO_ACTIVE_LOW>;
    write-only;
    #address-cells = <1>;
    #size-cells = <0>;

    uc8179_7inch5_epaper_gdew075t7: uc8179@0 {
      compatible = "gooddisplay,gdew075t7", "ultrachip,uc8179";
      // Max SPI frequency for the display
      mipi-max-frequency = <4000000>;
      reg = <0>;
      width = <800>;
      height = <480>;
      // D2 pin for Busy signal from the display
      busy-gpios = <&xiao_d 2 GPIO_ACTIVE_LOW>;
      softstart = [17 17 17 17];
      full {
        pwr = [07 07 3f 3f];
        cdi = <07>;
        tcon = <0x22>;
      };
    };
  };
  };

  /************************************************************
  * Device fragments (modifying nodes from the base board DTS)
  ************************************************************/
  // PWM instance 20
  &pwm20 {
  status = "okay";
  pinctrl-0 = <&pwm20_default>;
  pinctrl-1 = <&pwm20_sleep>;
  pinctrl-names = "default", "sleep";
  };

  // GPIO pin control
  &pinctrl {
  pwm20_default: pwm20_default {
    group1 {
      // Configure PWM channel 0 on P1.04 pin (Pin D0)
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
    };
  };

  pwm20_sleep: pwm20_sleep {
    group1 {
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
      low-power-enable;
    };
  };
  };

  // PDM instance 20 for DMIC
  dmic_dev: &pdm20 {
  status = "okay";
  };

  // Power configuration
  &pdm_imu_pwr {
  /delete-property/ regulator-boot-on;
  };

  // UART instance 20
  &uart20 {
  current-speed = <921600>;
  };

  // SPI peripheral
  &xiao_spi {
  status = "okay";
  // D1 pin for Chip Select
  cs-gpios = <&xiao_d 1 GPIO_ACTIVE_LOW>;
  };

  // I2C peripheral
  &xiao_i2c {
  status = "okay";
  zephyr,concat-buf-size = <2048>;

  ssd1306_128x64: ssd1306@3c {
    compatible = "solomon,ssd1306fb";
    reg = <0x3c>;
    width = <128>;
    height = <64>;
    segment-offset = <0>;
    page-offset = <0>;
    display-offset = <0>;
    multiplex-ratio = <63>;
    segment-remap;
    com-invdir;
    prechargep = <0x22>;
  };
  };
  ```

  </details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_overlay1.png" style={{width:800, height:'auto'}}/></div>

- 在 prj.conf 文件中添加以下内容

  - prj.conf 是 Zephyr 项目的核心配置文件。它由 Kconfig 系统管理，用于在编译期间选择软件功能。它决定固件中包含哪些驱动程序（如 ADC、显示屏、蓝牙）、中间件（如 LVGL）和系统服务（如日志记录、内存管理），并设置其行为参数（如日志级别、堆大小），最后按 Ctrl + S 保存。
<br />
  <details>

  <summary>prj.conf 代码</summary>

    ```python
    # =========================================================
    # Basic system configuration
    # =========================================================
    CONFIG_GPIO=y
    CONFIG_I2C=y
    CONFIG_ADC=y
    CONFIG_ADC_ASYNC=y
    CONFIG_PWM=y
    CONFIG_SENSOR=y
    CONFIG_INPUT=y

    # =========================================================
    # Power management
    # =========================================================
    CONFIG_PM_DEVICE=y
    CONFIG_NRFX_POWER=y
    CONFIG_POWEROFF=y
    CONFIG_HWINFO=y
    CONFIG_CRC=y

    # =========================================================
    # Serial port and console configuration
    # =========================================================
    CONFIG_SERIAL=y
    CONFIG_CONSOLE=y
    CONFIG_STDOUT_CONSOLE=y
    CONFIG_UART_CONSOLE=y
    CONFIG_UART_ASYNC_API=y
    CONFIG_UART_INTERRUPT_DRIVEN=y
    CONFIG_UART_NRFX_UARTE_ENHANCED_RX=y
    CONFIG_CBPRINTF_FP_SUPPORT=y

    # =========================================================
    # Log and Debugging
    # =========================================================
    CONFIG_LOG=y
    CONFIG_LOG_PRINTK=y
    CONFIG_LOG_MODE_IMMEDIATE=y
    CONFIG_LOG_DEFAULT_LEVEL=3
    CONFIG_PWM_LOG_LEVEL_DBG=y
    CONFIG_PRINTK=y

    # =========================================================
    #  Memory and Stack
    # =========================================================
    CONFIG_MAIN_STACK_SIZE=4096
    CONFIG_HEAP_MEM_POOL_SIZE=16384
    CONFIG_NEWLIB_LIBC=y
    CONFIG_NEWLIB_LIBC_FLOAT_PRINTF=y

    # =========================================================
    # Bluetooth configuration
    # =========================================================
    CONFIG_BT=y
    CONFIG_BT_PERIPHERAL=y
    CONFIG_BT_DEVICE_NAME="zephyr-ble"

    # =========================================================
    # Audio configuration
    # =========================================================
    CONFIG_AUDIO=y
    CONFIG_AUDIO_DMIC=y

    # =========================================================
    # Display and Graphics
    # =========================================================
    CONFIG_DISPLAY=y
    CONFIG_MIPI_DBI_SPI=y
    CONFIG_SSD1306=y
    CONFIG_CHARACTER_FRAMEBUFFER=y

    # LVGL Graphics Library
    CONFIG_LVGL=y
    CONFIG_LV_Z_MEM_POOL_SIZE=49152
    CONFIG_LV_Z_SHELL=y
    CONFIG_LV_USE_MONKEY=y
    CONFIG_LV_USE_LABEL=y
    CONFIG_LV_COLOR_DEPTH_1=y
    CONFIG_LV_FONT_MONTSERRAT_12=y
    CONFIG_LV_FONT_MONTSERRAT_14=y
    CONFIG_LV_FONT_MONTSERRAT_16=y
    CONFIG_LV_FONT_MONTSERRAT_18=y
    CONFIG_LV_FONT_MONTSERRAT_24=y
    CONFIG_LV_USE_FONT_COMPRESSED=y

    # =========================================================
    # Shell configuration
    # =========================================================
    CONFIG_SHELL=y
    CONFIG_SHELL_BACKEND_DUMMY=y
    ```

  </details>

  <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_prj1.png" style={{width:800, height:'auto'}}/></div>

### 核心代码

```cpp
#include <inttypes.h>
#include <stddef.h>
#include <stdint.h>
#include <zephyr/device.h>
#include <zephyr/devicetree.h>
#include <zephyr/drivers/regulator.h>
#include <zephyr/drivers/adc.h>
#include <zephyr/kernel.h>


#if !DT_NODE_EXISTS(DT_PATH(zephyr_user)) || \
 !DT_NODE_HAS_PROP(DT_PATH(zephyr_user), io_channels)
#error "No suitable devicetree overlay specified"
#endif

#define DT_SPEC_AND_COMMA(node_id, prop, idx) \
 ADC_DT_SPEC_GET_BY_IDX(node_id, idx),

/* Data of ADC io-channels specified in devicetree. */
static const struct adc_dt_spec adc_channels[] = {
 DT_FOREACH_PROP_ELEM(DT_PATH(zephyr_user), io_channels,
       DT_SPEC_AND_COMMA)};

static const struct device *const vbat_reg = DEVICE_DT_GET(DT_NODELABEL(vbat_pwr));

int main(void)
{
 int err;
 uint16_t buf;
 int32_t val_mv;
 struct adc_sequence sequence = {
  .buffer = &buf,
  /* buffer size in bytes, not number of samples */
  .buffer_size = sizeof(buf),
 };

 regulator_enable(vbat_reg);
 k_sleep(K_MSEC(100));

 /* Configure channels individually prior to sampling. */
 if (!adc_is_ready_dt(&adc_channels[7]))
 {
  printf("ADC controller device %s not ready\n", adc_channels[7].dev->name);
  return 0;
 }

 err = adc_channel_setup_dt(&adc_channels[7]);
 if (err < 0)
 {
  printf("Could not setup channel #7 (%d)\n", err);
  return 0;
 }

 (void)adc_sequence_init_dt(&adc_channels[7], &sequence);

 err = adc_read_dt(&adc_channels[7], &sequence);
 if (err < 0)
 {
  printf("Could not read (%d)\n", err);
  return 0;
 }

 /*
  * If using differential mode, the 16 bit value
  * in the ADC sample buffer should be a signed 2's
  * complement value.
  */
 if (adc_channels[7].channel_cfg.differential)
 {
  val_mv = (int32_t)((int16_t)buf);
 }
 else
 {
  val_mv = (int32_t)buf;
 }
 err = adc_raw_to_millivolts_dt(&adc_channels[7],
           &val_mv);
 /* conversion to mV may not be supported, skip if not */
 if (err < 0)
 {
  printf(" value in mV not available\n");
 }
 else
 {
  printf("bat vol = %" PRId32 " mV\n", val_mv * 2);
 }

 regulator_disable(vbat_reg);
 return 0;
}
```

## 硬件版本常见问题

<p><strong>问题 1：如何识别 V1.2？</strong></p>
<p>查看 PCB 背面印有的 <code>v1.2</code> 丝印。不要根据购买日期判断版本。</p>



<p><strong>问题 2：V1.2 有哪些变化？</strong></p>
<p>V1.2 为 nRF54L15 ↔ SAMD11 UART 信号增加了隔离，重新设计了 USB/VBUS/BAT 电源切换，增加了 NFC 匹配电容 C21/C26，调整了充电指示和电池采样电路，并移动了背面的 <code>3V3</code>、<code>RST2</code>、<code>SWCLK2</code> 和 <code>SWDIO2</code> 焊盘。</p>



<p><strong>问题 3：为什么早期版本的开发板在启用 UART 时可能无法通过电池冷启动？</strong></p>
<p>在早期硬件上，板载 USB 转串口 UART 信号直接相连，仅使用 BAT 冷启动时，未供电的 SAMD11 可能通过这些信号被反向供电。请参阅上文针对早期硬件版本的解决方法。这仅影响板载 USB 转串口/调试 UART，不影响侧面的 <code>D6/TX</code> 和 <code>D7/RX</code> 用户 UART 引脚。</p>



<p><strong>问题 4：进行低功耗测量时，应如何为 V1.2 供电？</strong></p>
<p>通过背面的 BAT 焊盘使用标称 3.7 V 电源为开发板供电，并断开 USB-C 和侧面的 5V/VBUS 引脚。对于 Sense 版本，请记录 IMU 和麦克风是否已启用。</p>



<p><strong>问题 5：能否继续使用早期版本的引脚定义或应用程序？</strong></p>
<p>侧面排针的信号定义没有变化，因此早期使用侧面排针的应用通常可以继续使用。背面探针、夹具、调试焊盘和电源路径必须对照相应版本的图纸进行检查。</p>



<p><strong>问题 6：侧面的 5V/VBUS 引脚能否为 V1.2 开发板供电并充电？</strong></p>
<p>可以，该引脚接受稳压的 5 V 输入。在 V1.2 上，充电器也由 VBUS 供电，因此可以为连接的电池充电。在仅使用电池供电的模式下，该引脚不提供 5 V 输出。</p>

## 资源

### Seeed Studio XIAO nRF54L15

**硬件设计**
- **📄[数据手册]** [Nordic nRF54L15 数据手册](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[原理图]** [XIAO nRF54L15 原理图（V1.2）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_260605.pdf.pdf )
- 📄 [原理图] [XIAO nRF54L15 原理图（V0.9，旧版）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Schematic.pdf)
- **🗃️[PCB 设计文件]** [XIAO nRF54L15 KiCad 项目](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_&PCB_260605.zip )
- **🗃️[PCB 设计库]** 
  - [XIAO 系列 KiCad 封装](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO 系列 KiCad 原理图符号](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[引脚图]** [XIAO nRF54L15 引脚表](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**机械设计**
- **🗃️[二维尺寸]** [XIAO nRF54L15 DXF 尺寸图](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )

### Seeed Studio XIAO nRF54L15 Sense

**硬件设计**
- **📄[数据手册]** [Nordic nRF54L15 数据手册](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[原理图]** [XIAO nRF54L15 Sense 原理图（V1.2）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO_nRF54L15_Sense_V1.2_SCH_260605.pdf.pdf )
- 📄 [原理图] [XIAO nRF54L15 Sense 原理图（V0.9，旧版）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Sense_Schematic.pdf)
- **🗃️[PCB 设计文件]** 
  - [XIAO nRF54L15 Sense KiCad 项目](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO%20nRF54L15_Sense_V1.2_SCH_&_PCB_260605.zip )
  - [XIAO nRF54L15 Sense Flux.ai 项目](https://www.flux.ai/seeedstudio/seeed-studio-xiao-nrf54l15-sense )
- **🗃️[PCB 设计库]** 
  - [XIAO 系列 KiCad 封装](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO 系列 KiCad 原理图符号](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **🗃️[引脚图]** [XIAO nRF54L15 Sense 引脚表](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**机械结构**
- **📄[二维尺寸]** [XIAO nRF54L15 Sense DXF 尺寸图](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )
- **🗃️[三维尺寸]** [XIAO nRF54L15 Sense 三维尺寸图](https://grabcad.com/library/seeed-studio-xiao-nrf54l15-sense-1 )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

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
