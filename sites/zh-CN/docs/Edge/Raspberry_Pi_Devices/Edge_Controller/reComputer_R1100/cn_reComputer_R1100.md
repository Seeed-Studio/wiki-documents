---
description: reComputer R1100 是一款搭载 Raspberry Pi CM4、具备 AI 功能的物联网网关和控制器。它配备 2GB 内存、8GB eMMC、双以太网接口、USB、RS485、RS232、DI/DO 以及无线连接功能（4G、LoRa®、Wi-Fi/BLE），非常适合工业自动化和边缘计算。
title: reComputer R1100 入门指南
keywords:
  - Raspberry pi
  - 边缘控制器
  - reComputer R1100
image: https://files.seeedstudio.com/wiki/R1100/recomputer2.jpg
slug: /recomputer_r1100_intro
sku: 113991334,113991374,113991375
last_update:
  date: 2/25/2024
  author: Kasun Thushara
createdAt: '2025-02-27'
updatedAt: '2026-05-21'
url: https://wiki.seeedstudio.com/cn/recomputer_r1100_intro/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

## 概述

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reComputer-R1125-1.jpg" style={{width:800, height:'auto'}}/></div>

reComputer R1100 搭载 Raspberry Pi CM4，是一款具备 AI 功能的多用途边缘物联网网关。它配备丰富的工业接口，包括 **2 个以太网接口、2 个 USB 接口、2 个 RS485 接口、2 个 RS232 接口、2 个 DI 接口和 2 个 DO 接口**，并提供 **4G、LoRa® 和 Wi-Fi/BLE** 等灵活的无线连接选项。这些特性使其成为各种工业应用的理想选择。
reComputer R1100 系列广泛应用于物联网场景，包括**数据采集与过程监控、自动化与机器人控制、智能制造以及工业通信与联网**。其紧凑的尺寸、灵活性、低成本和可编程性为**自动化、物联网系统及其他应用**提供了有力支持。

:::note
可定制选项：Logo 品牌定制、包装和固件烧录。
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-R1124-10-p-6257.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>立即定制 ➜</font></span></strong></a>
</div>

## 特性

**专为自动化和物联网系统设计**  

- 支持 **BACnet、Modbus RTU、Modbus TCP/IP 和 KNX** 协议  
- 兼容 **Node-RED、CODESYS、Balena 等**  
- **双面 LED 指示灯**，便于快速查看状态  
- **坚固耐用的金属外壳**，支持 **DIN 导轨安装和壁挂安装**  
- 支持使用 **Yocto 和 Buildroot** 定制操作系统  

**强劲性能**  

- 搭载 **Raspberry Pi CM4**  
- **Broadcom BCM2711** 四核 **Cortex-A72（ARM v8）64 位 SoC，主频 1.5GHz**  
- 最高支持 **8GB 内存**和 **32GB eMMC 存储**  

**丰富的无线功能**  

- **板载 Wi-Fi 和 BLE**  
- **Mini-PCIe 1**：支持 **LTE、USB LoRa® 
- **Mini-PCIe 2**：支持 **SPI LoRa®、USB LoRa®

**全面的接口**  

- **2 个 RS485 接口（隔离）、2 个 RS232 接口（隔离）、2 个隔离 DI 接口、2 个隔离 DO 接口**  
- **1 个 10M/100M/1000M 以太网接口**（支持 **PoE**）  
- **1 个 10M/100M 以太网接口**  
- **1 个 HDMI 2.0 接口**  
- **2 个 Type-A USB 2.0 接口**  
- **1 个 Type-C USB 2.0 接口**（用于更新操作系统的 USB 控制台）  
- **1 个 MicroSD 卡槽**  
- **1 个 Nano SIM 卡槽（内部）**  

**安全可靠**  

- **硬件看门狗**  
- **可选 UPS 超级电容**  
- **金属外壳，配备 PC 侧板**  
- **电磁兼容性（EMC）标准**：  
  - **ESD**：EN61000-4-2，3 级  
  - **EFT**：EN61000-4-4，2 级  
  - **浪涌防护**：EN61000-4-5，2 级  
- **生产期限**：**reComputer R1100** 将**至少持续生产至 2030 年 12 月**  

## 规格

| **参数**          | **描述** |
|------------------------|----------------|
| **硬件规格** | |
| **产品系列** | R11xx-10, R11xx-00 |
| **CPU** | Raspberry Pi CM4，四核 Cortex-A72，主频 1.5GHz |
| **操作系统** | Raspbian, Debian, Yocto, Buildroot |
| **内存** | 1GB / 2GB / 4GB / 8GB |
| **eMMC 存储** | 8GB / 16GB / 32GB |
| **系统规格** | |
| **电源输入** | 直流 9V~36V，2 针接线端子 |
| **PoE（作为受电设备）** | IEEE 802.3af 标准 12.95W PoE* |
| **过压保护** | 40V |
| **功耗** | 空闲：2.88W；满载：5.52W |
| **电源开关** | 无 |
| **重启开关** | 有 |
| **接口** | |
| **以太网** | 1 个 10/100/1000Mbps 接口（支持 PoE*），1 个 10/100Mbps IEEE 802.3/802.3u 接口 |
| **USB** | 2 个 USB-A 2.0 主机接口，1 个 USB-C 2.0 接口（用于烧录操作系统） |
| **RS485** | 2 个 RS485 接口（隔离） |
| **RS232** | 2 个 RS232 接口（隔离） |
| **DI（数字输入）** | 2 个隔离 DI 接口，输入电压：直流 5~24V |
| **DO（数字输出）** | 2 个隔离 DO 接口，输出电压：直流 &lt;60V |
| **SIM 卡** | 1 个 Nano SIM 卡槽（内部） |
| **SD 卡** | 1 个 MicroSD 卡槽 |
| **SSD** | 1 个 M.2 NVMe SSD 插槽（2280-M Key） |
| **LED 指示灯** | 12 个 LED 指示灯 |
| **蜂鸣器** | 1 |
| **复位按钮** | 1 |
| **HDMI** | 1 个 HDMI 2.0 接口 |
| **无线通信** | |
| **Wi-Fi 2.4/5.0GHz** | 板载 Wi-Fi* |
| **BLE 5.0** | 板载 BLE* |
| **LoRa®** | USB LoRa®*/ SPI LoRa®* |
| **4G 蜂窝网络** | 4G LTE* |
| **标准** | |
| **EMC 合规性** | ESD：EN61000-4-2，3 级；EFT：EN61000-4-4，2 级；浪涌：EN61000-4-5，2 级 |
| **认证** | CE, FCC, TELEC, RoHS, REACH |
| **环境条件** | |
| **防护等级** | IP40 |
| **工作温度** | -30 ~ 70°C |
| **工作湿度** | 10 ~ 95% RH |
| **存储温度** | -40 ~ 80°C |
| **其他特性** | |
| **超级电容 UPS** | SuperCAP UPS LTC3350 模块* |
| **硬件看门狗** | 1 ~ 255s |
| **RTC** | 高精度 RTC |
| **安全性** | |
| **加密芯片** | TPM 2.0*, ATECC608A |
| **散热系统** | 无风扇 |
| **保修期** | 2 年 |
| **生产期限** | 至 2030 年 12 月 |
| **说明** | 标有 * 的选项需要根据配件清单另行购买。 |
| **组件和接口状态** | |
| **预留** | 指定用于未来使用或扩展。 |
| **可选** | 非必需组件；用户可选择是否配置。 |
| **已占用** | 当前正在使用，是产品功能不可或缺的一部分。 |
| **已包含** | 标准包装中提供的必需组件。 |

**说明**：标有 `*` 的选项需要根据配件清单另行购买。

## 机械尺寸  

| **参数** | **描述** |
|--------------|----------------|
| **尺寸（宽 x 高 x 深）** | 130 mm x 93 mm x 49.6 mm |
| **外壳** | 6061 铝合金外壳，配备透明 PC 侧板 |
| **安装方式** | DIN 导轨 / 壁挂 |
| **重量（净重）** | 560g |

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/dimensions.PNG" style={{width:800, height:'auto'}}/></div>

## 硬件概述

### 系统概述

#### 接口概述

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/interface.PNG" style={{width:800, height:'auto'}}/></div>

#### 主板概述

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/mainboard.PNG" style={{width:800, height:'auto'}}/></div>

#### 电源示意图

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power.PNG" style={{width:800, height:'auto'}}/></div>

reComputer R1100 提供两种供电方式：直流电源端子和 PoE 接口。默认情况下，设备通过直流电源端子使用适用于当地的官方电源适配器（SKU：110061505/110061506）供电。此外，还可选用 PoE 供电方式（PoE 模块，SKU：110991925）。这种灵活性使设备能够无缝接入不同电源，满足各种应用需求。

**2 针电源端子**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

reComputer R1100 使用 9 至 36V 的直流电源供电，通过 2 针电源接线端子连接。接地时，可将接地线牢固连接到电源端子左上角的螺钉上。

**PoE**

安装 PoE 模块后，reComputer R1100 的 ETH0 接口支持 PoE 供电，可通过以太网为设备提供便捷高效的电源。这种方式简化了安装并减少了布线，非常适合电源受限或附近没有电源插座的应用场景。

- **PoE 输入**：44~57V（典型值：48V）
- **PoE 输出**：12V，最大 1.1A

:::note
随附的 PoE 模块符合 IEEE 802.3af 标准，最大输出功率为 12.95W。但对于 SSD 或 4G 模块等高功耗外设，PoE 供电可能不足。在这种情况下，建议使用直流电源端子供电，以确保设备稳定可靠地运行。
:::

**功耗**

下表列出了 Seeed Studio 实验室测试得到的 reComputer R1100 功耗值。请注意，这些数值仅供参考，因为测试方法和环境条件的差异可能会影响结果。  

| **状态**   | **电压** | **电流** | **功耗** | **描述** |
|-------------|------------|------------|----------------------|----------------|
| **关机** | 24V | 51mA | 1.224W | 在关机和断电状态下进行静态功耗测试。 |
| **空闲** | 24V | 120mA | 2.88W | 在不运行任何测试程序的情况下，测量使用 24V 电源供电时的输入电流。 |
| **满载** | 24V | 230mA | 5.52W | 使用 `"stress -c 4"` 命令使 CPU 满载运行，未连接外部设备。 |

 **开机和关机**  
reComputer R1100 默认不配备电源按钮。连接电源后，系统会自动开机。  

- 要关机，请使用操作系统中的关机选项，等待关机过程完成后再断开电源。  
- 要重启系统，只需重新连接电源。  

这样可以确保安全操作，防止潜在的数据丢失或系统问题。

#### 框图

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

#### IIC 示意图

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/IIC.PNG" style={{width:600, height:'auto'}}/></div>

## 接口说明

| **接口** | **说明** |
|--------------|----------------|
| **以太网** | 1 × 10/100/1000 Mbps（支持 PoE*），1 × 10/100 Mbps（IEEE 802.3/802.3u） |
| **USB** | 2 × USB-A 2.0（主机），1 × USB-C 2.0（用于烧录操作系统） |
| **RS485** | 2 × RS485（隔离） |
| **RS232** | 2 × RS232（隔离） |
| **DI（数字输入）** | 2 × 隔离 DI 端口，输入电压：5~24V DC |
| **DO（数字输出）** | 2 × 隔离 DO 端口，输出电压：< 60V DC |
| **HDMI** | 1 × HDMI 2.0 |
| **SD 卡槽** | 支持 MicroSD 卡 |
| **SIM 卡槽** | 支持 Nano SIM 卡 |
| **M.2 插槽** | 支持 M.2 NVMe SSD |
| **LED 指示灯** | 12 × LED 指示灯 |
| **蜂鸣器** | 1 |
| **复位按钮** | 1 |  

### LED 指示灯状态

R1100 计算机配备 12 个 LED 指示灯，用于指示系统状态。其具体功能如下表所示。

以下是结构化的 **LED 指示灯状态**表：  

| **LED 指示灯** | **颜色** | **状态** | **说明** |
|------------------|---------|-----------|----------------|
| **PWR** | 绿色 | 亮起 | 设备已连接电源。 |
| | | 熄灭 | 设备未连接电源。 |
| **ACT** | 绿色 | 闪烁 | 指示 Linux 下的 eMMC 访问活动。如果启动过程中发生错误，指示灯会以特定模式闪烁以指示错误（请参阅 Raspberry Pi 文档）。 |
| **USER** | 绿色/红色/蓝色 | 用户自定义 | 用户可自行编程。 |
| **4G** | 绿色 | 亮起 | 拨号成功，连接正常。 |
| | | 熄灭 | 4G 信号未连接，或设备未通电。 |
| **DI1** | 绿色 | 亮起/闪烁 | 检测到输入信号。 |
| | | 熄灭 | 未通电或无数据传输。 |
| **DI2** | 绿色 | 亮起/闪烁 | 检测到输入信号。 |
| | | 熄灭 | 未通电或无数据传输。 |
| **DO1** | 绿色 | 亮起/闪烁 | 检测到输出信号。 |
| | | 熄灭 | 未通电或无数据传输。 |
| **DO2** | 绿色 | 亮起/闪烁 | 检测到输出信号。 |
| | | 熄灭 | 未通电或无数据传输。 |
| **COM1（RS485 通道 1）** | 绿色 | 亮起/闪烁 | 正在接收或发送数据。 |
| | | 熄灭 | RS485 通道 1 无数据传输。 |
| **COM2（RS485 通道 2）** | 绿色 | 亮起/闪烁 | 正在接收或发送数据。 |
| | | 熄灭 | RS485 通道 2 无数据传输。 |
| **COM3（RS232 通道 1）** | 绿色 | 亮起/闪烁 | 正在接收或发送数据。 |
| | | 熄灭 | RS232 通道 1 无数据传输。 |
| **COM4（RS232 通道 2）** | 绿色 | 亮起/闪烁 | 正在接收或发送数据。 |
| | | 熄灭 | RS232 通道 2 无数据传输。 |

### ACT 状态代码

以下是结构化的 **ACT 状态代码**表：  

| 长闪次数 | 短闪次数 | 状态说明 |
|-------------|--------------|--------------------|
| 0 | 3 | 一般启动故障 |
| 0 | 4 | 未找到 `start*.elf` |
| 0 | 7 | 未找到内核镜像 |
| 0 | 8 | SDRAM 故障 |
| 0 | 9 | SDRAM 不足 |
| 0 | 10 | 处于停机状态 |
| 2 | 1 | 分区不是 FAT 格式 |
| 2 | 2 | 无法读取分区 |
| 2 | 3 | 扩展分区不是 FAT 格式 |
| 2 | 4 | 文件签名/哈希不匹配（Pi 4） |
| 4 | 4 | 不支持的开发板类型 |
| 4 | 5 | 严重固件错误 |
| 4 | 6 | A 类电源故障 |
| 4 | 7 | B 类电源故障 |

**补充说明：**  

- 如果 **ACT LED 以规律的四次闪烁模式闪烁**，则表示缺少启动代码（`start.elf`）。  
- 如果 **ACT LED 以不规律的模式闪烁**，则表示启动过程已经开始。  
- 如果 **ACT LED 完全不闪烁**，则 EEPROM 代码可能已损坏。请尝试断开所有外设后启动。  
- 更多详情，请参阅 **Raspberry Pi 论坛**：[您的 Pi 无法启动？（启动问题置顶帖）](https://forums.raspberrypi.com//viewtopic.php?f=28&t=58151)。

**USER 指示灯**

reComputer R1100 配备一个 **USER** 指示灯，可根据用户需求进行自定义。  

**注意：**  
有关 **USER LED** 测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_configure_system/#控制 LED 指示灯)。

### 蜂鸣器

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/buzzer.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 配备一个有源蜂鸣器，可用于报警和事件通知。  

要查看 **Buzzer_EN** 对应的 GPIO，请在终端中输入以下命令：  

```
cat /sys/kernel/debug/gpio
```

该命令将输出 **gpio587**，即分配给蜂鸣器的 GPIO。  

**注意：**  
有关**蜂鸣器测试**的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_configure_system/#通过-GPIO-控制蜂鸣器)。

### RS485

reComputer R1100 系列配备**两个 RS485 端口**，采用**6 针、间距 3.5mm 的菲尼克斯端子**。每个 RS485 端口均标有丝印 **"A/B/GND"**，便于识别。  

**引脚定义**  
端子引脚分配如下：  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485.PNG" style={{width:600, height:'auto'}}/></div>

| **引脚编号** | **引脚名称**  |  
|-----------|-------------|  
| 1         | RS485-1_A   |  
| 2         | RS485-2_A   |  
| 3         | RS485-1_B   |  
| 4         | RS485-2_B   |  
| 5         | GND         |  
| 6         | GND         |  

连接线缆
RS485 接线示意图如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
产品包装内附有 120 欧姆终端电阻，可根据 RS485 通信需要使用。
:::

有关 RS485 测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_configure_system/#RS485-测试)。

### RS232

reComputer R1100 系列配备 2 个 RS232 端口，采用 6 针、间距 3.5mm 的菲尼克斯端子。
单个 RS232 端口的丝印标识为 **TX/RX/GND**。

**引脚定义**

端子引脚定义如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285.PNG" style={{width:600, height:'auto'}}/></div>

以下是 RS232 引脚定义表：

| **引脚编号** | **引脚名称**  |
|-----------|--------------|
| 13        | R232-3_RX    |
| 14        | R232-4_RX    |
| 15        | R232-3_TX    |
| 16        | R232-4_TX    |
| 17        | GND          |
| 18        | GND          |

**连接线缆**

RS232 接线示意图如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
有关 RS232 测试的详细说明，请参阅有关 RS485 测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_configure_system/#RS232-测试)。

:::

### DI（数字输入）

reComputer R1100 系列配备 2 个 DI 端口，采用 3 针、间距 3.5mm 的菲尼克斯端子。  
单个 DI 端口的丝印标识为 **"DI/G_DI"**。  

**引脚定义**

端子引脚定义如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI.PNG" style={{width:600, height:'auto'}}/></div>

以下是 **DI（数字输入）引脚定义**表：  

| **引脚编号** | **引脚名称** |
|-----------|------------|
| 7         | DI1        |
| 9         | DI2        |
| 11        | G_DI       |

**连接线缆**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI_connect.PNG" style={{width:600, height:'auto'}}/></div>

以下是 **DI（数字输入）参数**表：  

| **参数**           | **说明**    |
|------------------------|-------------------|
| 输入类型            | PNP               |
| 隔离保护  | 5 kV              |
| DI 至 G_DI（导通状态） | 5~30 VDC          |

:::note
有关 DI 测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_configure_system/#DI-数字输入测试)。
:::

### DO（数字输出）

reComputer R1100 系列设备配备 2 个 DO 端口，采用 3 针、间距 3.5mm 的菲尼克斯端子。单个 DO 端口的丝印为 **"DO/G_DO"。**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO.PNG" style={{width:600, height:'auto'}}/></div>

**引脚定义表**

| 引脚编号 | 引脚名称 |  
|--------|------------|  
| 8      | DO1       |  
| 10     | DO2       |  
| 12     | G_DO      |

 **连接线缆**

 单个 DO 端口的接线示意图如下：

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO_connect.PNG" style={{width:600, height:'auto'}}/></div>

**DO 端口参数**

| 参数            | 说明     |  
|----------------------|----------------|  
| 输出类型         | 晶体管      |  
| 隔离保护 | 5 kV           |  
| 输出说明        | &lt; 60VDC         |

:::note
有关 DO 测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_configure_system/#DO-数字输出)。
:::

### 启动开关

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/Boot.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 上的启动开关连接至 CM4 模块的 nRPI_BOOT 引脚。该开关允许用户在 eMMC 和 USB 之间选择启动源。  

- **正常模式：**将开关拨向**远离** "BOOT" 标识的方向，从 eMMC 启动。  
- **烧录模式：**将开关拨向**靠近** "BOOT" 标识的方向，从 Type-C USB 接口启动以烧录系统镜像。

以下是启动开关位置及其对应模式的表格：  

| **开关位置** | **模式**       | **说明**      | **nRPI-BOOT** |
|---------------------|---------------|----------------------|---------------|
| 远离 "BOOT"   | 正常模式    | 从 eMMC 启动       | 低电平           |
| 靠近 "BOOT"     | 烧录模式     | 从 USB 启动        | 高电平          |

### USB

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/usb.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 配备一个 USB Type-C 接口和两个 USB Type-A 接口。下表概述了它们的功能和说明。

下表列出了 USB 接口及其功能：  

| **类型**   | **数量** | **协议** | **功能**   | **说明** |
|-----------|------------|------------|--------------|---------------|
| Type-C   | 1          | USB 2.0    | USB 设备   | 用于串口调试、烧录镜像等。 |
| Type-A   | 2          | USB 2.0    | USB 主机     | 连接闪存盘、USB 键盘或鼠标等不同的 USB 设备。 |

### SD 卡槽

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SD.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 系列设备配备一个 micro SD 卡槽，用于安装 micro SD 卡以存储用户数据。

### SIM 卡槽（内部）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/simslot.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 系列配备一个内部 Nano SIM 卡槽，用于安装 Nano SIM 卡以实现 4G 连接。下表展示了标准 SIM 卡、Micro SIM 卡和 Nano SIM 卡之间的尺寸差异。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SIMsizes.PNG" style={{width:400, height:'auto'}}/></div>

:::note
标准版 reComputer R1100 不包含内置 4G 模块。如需使用 4G 功能，必须另行购买 4G 模块。更多详情请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_intro/#可选接口和模块)。
:::

### SSD 插槽

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SSD.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 配备一个 **NVMe M.2 2280 SSD 插槽**，支持 **128GB、256GB、512GB 和 1TB** 的存储容量。该插槽支持高速存储扩展，让用户能够提升系统的**性能**和**容量**。  

**注意：**  
SSD 主要有两种用途：  

1. **大容量存储**——SSD 可用于满足大容量存储需求。  
2. **带系统镜像的启动盘**——部分 SSD 既可用作大容量存储设备，也可用作系统启动盘。  

但并非所有 SSD 都支持启动功能。如果您计划将 SSD 用作启动盘，但不确定应购买哪种型号，我们推荐 **1TB SSD（SKU112990267）**，因为其启动功能已经过测试和验证。这可以减少兼容性问题并降低试错成本。

### reComputer R1100 上的 Mini-PCIe 插槽

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/pci.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 配备**两个 Mini-PCIe 插槽**，支持多种通信协议。下表概述了每个插槽支持的协议：  

| **插槽**       | **支持的协议**   |  
|---------------|--------------------------|  
| **Mini-PCIe 1** | 4G LTE、USB LoRa® |  
| **Mini-PCIe 2** | SPI LoRa®、USB LoRa® |  

这些插槽可扩展连接选项，支持用户根据需要集成 **4G LTE 和 LoRa® 模块。

该设备包含两个 **Mini-PCIe 接口**：**插槽 1** 和**插槽 2**。  

- **Mini-PCIe 插槽 1** 与 **SIM 卡槽**相连，支持 **USB 协议**，适合连接 **4G LTE 和 USB LoRa® 模块。  
- **Mini-PCIe 插槽 2** 同时支持 **USB 和 SPI 协议**，但**未连接** SIM 卡槽。它可容纳 **SPI LoRa® 和 USB LoRa® 设备。  

这些插槽为各种无线通信模块提供了灵活的扩展选项。

### 复位孔  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reset.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 的复位孔内设有一个**微型按键开关**。用户可使用细长物体按下该按钮，以**复位 CM4**。  

- 当此引脚为**高电平**时，表示 **CM4 已启动**。  
- 当此引脚被**拉低**时，会**复位模块**。

### RJ45 以太网接口  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/eth.PNG" style={{width:200, height:'auto'}}/></div>

**reComputer R1100** 配备两个以太网接口：  

| 名称  | 类型                         | 速率              | PoE 支持                |
|-------|------------------------------|---------------------|----------------------------|
| ETH0  | CM4 原生千兆以太网  | 10/100/1000 Mbit/s  | 支持（需额外模块） |
| ETH1  | 由 USB 转换           | 10/100 Mbit/s       | 不支持             |

**reComputer R1100** 配备两个 RJ45 以太网接口：  

- **ETH0**：**CM4 原生千兆以太网**接口，支持 **10/100/1000 Mbit/s** 速率。可通过加装 **PoE 模块**启用**以太网供电（PoE）**，为设备供电。  
- **ETH1**：**由 USB 转换的以太网**接口，支持 **10/100 Mbit/s** 速率，但**不支持 PoE**。

**注意**  
有关 PoE 的更多详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_intro/#PoE-以太网供电)。

### HDMI

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/display.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 配备 CM4 原生 HDMI 接口，支持最高 **4K@60fps** 的视频输出。它非常适合需要多个显示器的应用，用户可将内容输出到外部大屏幕。

### RTC  

reComputer R1100 配备 **RTC（实时时钟）电路**，并预装 **CR2032 电池**，即使断电也能确保准确计时。  

:::note
有关 RTC 测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r1100_intro/#RTC-实时时钟测试)。
:::  

### 看门狗  

reComputer R1100 配备**独立的硬件看门狗电路**，可在系统崩溃时自动重启系统。该看门狗通过 **RTC** 实现，支持**在 1 至 255 秒范围内灵活设置喂狗时间**。  

:::note
有关看门狗测试的详情，请参阅[本节](https://wiki.seeedstudio.com/cn/recomputer_r/#看门狗)。
:::

## 可选接口和模块  

reComputer R1100 支持**多种扩展模块和配件**，能够适应各种使用场景。如果您有意定制 reComputer R1100，请联系 **odm@seeed.cc** 了解更多信息。  

#### 配件和可选模块列表

以下是经过格式化的表格，便于阅读：  

| **备注**                                     | **项目**               | **产品名称**                                      | **SKU**         |
|------------------------------------------------|------------------------|------------------------------------------------------|----------------|
| **实现 LoRa® WAN 功能时必须配合使用** | LoRa® 模块           | 可选区域的 LoRaWAN 网关模块（SPI）- US915 | 114992969      |
|                                                |                        | 可选区域的 LoRaWAN 网关模块（SPI）- EU868 | 114993268      |
|                                                |                        | 可选区域的 LoRaWAN 网关模块（USB）- US915 | 114992991      |
|                                                |                        | 可选区域的 LoRaWAN 网关模块（USB）- EU868 | 114992628      |
| **LoRa® 天线**                              | LoRa® 天线          | LoRa 天线套件 - 868-915MHz                        | 110061501      |
| **Wi-Fi 功能需要此配件** | Wi-Fi/BLE 天线     | Raspberry Pi Compute Module 4 天线套件           | 114992364      |
| **4G 天线配合 4G 模块实现 4G 功能，GPS 天线配合 4G 模块实现 GPS 功能** | 4G 模块 | LTE Cat 4 EC25-AFXGA Mini-PCIe 模块 - 北美 | 113991134      |
|                                                |                        | LTE Cat 4 EC25-EUXGR Mini-PCIe 模块 - 欧洲、中东、非洲及泰国  | 113991135      |
|                                                |                        | LTE Cat 4 EC25-AUXGR Mini-PCIe 模块 - 澳大利亚    | 113991174      |
|                                                |                        | LTE Cat 4 EC25-EFA Mini-PCIe 模块 - 泰国       | 113991214      |
|                                                |                        | LTE Cat 4 EC25-EMGA Mini-PCIe 模块 - 马来西亚      | 113991234      |
|                                                |                        | LTE Cat 4 EC25-JFA Mini-PCIe 模块 - 日本          | 113991296      |
| **4G 天线**                                 | 4G 天线            | 适用于 4G 模块的 4G 天线套件                        | 110061502      |
| **GPS 天线**                                | GPS 天线           | 适用于 EC25 4G 模块的 GPS 天线套件                  | 110061521      |
| **加密芯片**                            | TPM 2.0               | 搭载 Infineon SLB9670 的 TPM 2.0 模块                | 114993114      |
| **SSD 存储**                                | SSD 卡              | NVMe M.2 2280 SSD 1TB                               | 112990267      |
|                                                |                        | 512GB NVMe M.2 PCIe Gen3x4 2280 内置 SSD        | 112990247      |
|                                                |                        | 256GB NVMe M.2 PCIe Gen3x4 2280 内置 SSD        | 112990246      |
|                                                |                        | 128GB NVMe M.2 PCIe Gen3x4 2280 内置 SSD        | 112990226      |
| **此模块需要焊接到 reComputer R1100 的载板上** | PoE | 适用于 reTerminal DM 的 MQ7813T120 PoE 模块套件 | 110991925 |
| **UPS**                                        | UPS                   | SuperCAP UPS LTC3350 模块                         | 110992004      |

**reComputer R1100** 主板配备**两个 Mini-PCIe 插槽**，兼容性如下：  

- **Mini-PCIe 插槽 1** 支持：  
  - **4G 模块**（USB 协议）  
  - **LoRa® 模块**（USB 协议）  

- **Mini-PCIe 插槽 2** 支持：  
  - **LoRa® 模块**（USB 和 SPI 协议）  

:::note

**两个 Mini-PCIe 插槽均支持使用 USB 协议的 LoRa® 模块。此外，Mini-PCIe 插槽 2 还支持使用 SPI 协议的 LoRa® 模块。Seeed Studio 的 WM1302 模块经过充分测试，与 reComputer R1000 完全兼容。但是，USB 版本需要使用为 4G 模块设计的 Mini PCIe 插槽，因此如果您希望同时使用 4G 模块和 LoraWAN® 模块，请选择 SPI 版本的 WM1302 LoraWAN® 模块。**

:::

### Wi-Fi/BLE  

**reComputer R1100-10** 采用板载 **Wi-Fi/BLE 版本的 CM4**，其 Wi-Fi/BLE 参数与 CM4 相同。详细规格请参阅 **Raspberry Pi 官方网站**。  

### 4G 模块

**reComputer R1100** 主板配备**两个 Mini-PCIe 插槽**，其中 **Mini-PCIe 插槽 1** 支持**通过 USB 协议连接 4G 模块**。**Quectel EC25 4G 模块**已通过与 reComputer R1100 的兼容性测试。  

:::note
如果需要 **4G 功能**，您必须**购买相应的 4G 模块和外置天线**，并按照[安装 4G/LoRa® 模块和天线](https://wiki.seeedstudio.com/cn/recomputer_r1100_assembly_guide/)中的说明操作。
:::

### LoRa® 模块  

两个 **Mini-PCIe 插槽**均支持**通过 USB 协议连接 LoRa® 模块**。此外，**Mini-PCIe 插槽 2** 还支持**使用 SPI 协议的 LoRa® 模块**。**Seeed Studio 的 WM1302 模块**已通过与 reComputer R1100 的兼容性测试。

:::note
如果需要 **LoRa® 功能**，您必须**购买相应的 LoRa® 模块和外置天线**，并按照[安装 4G/LoRa® 模块和天线](https://wiki.seeedstudio.com/cn/recomputer_r1100_assembly_guide/)中的说明操作。
:::

### PoE（以太网供电）

通过添加 **PoE 供电模块**，**reComputer R1100 支持 IEEE 802.3af PD（受电设备）标准**。**PoE 底座已预先焊接在主板上**，但用户必须**拆卸设备并安装 PoE 模块**才能使用以太网 PoE 功能。  

有关拆卸说明，请参阅[拆卸指南](https://wiki.seeedstudio.com/cn/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#安装-UPS-和-PoE-模块)  

:::note  

- **reComputer R1100 支持 PoE 供电，但标准产品默认不包含 PoE 模块。**  
- **Seeed 为批量定制订单提供 PoE 焊接和组装服务。**  
- 对于样品测试，客户必须**自行焊接和组装 PoE 模块**。相关说明请参阅**“安装 PoE 模块”**。  

:::

### SSD（存储扩展）

**reComputer R1100 支持 2280 NVMe SSD**，可通过**主板上两个 Mini-PCIe 插槽下方的 PCIe 插槽（J62）**连接。  

:::note

- **CM4 的 PCIe 接口为 Gen 2.0**，**理论最高速度为 5Gbps**。  
- 如果使用 **Gen 3.0 或更高版本的 SSD**，可能无法达到其最高速度。  
- **reTerminal DM 的测试结果显示：**  
  - **最高写入速度：**230MB/s  
  - **最高读取速度：**370MB/s  
- SSD 的兼容性可能有所不同，因此**建议从已批准的配件列表中购买 SSD**。  

:::

**SSD 使用场景：**  

- **大容量存储**——SSD 可用于扩展存储空间。  
- **存有系统镜像的启动盘**——部分 SSD 可以存储系统镜像并**直接从 SSD 启动**。  

:::note
**并非所有 SSD 都支持启动功能！**  
如果您需要使用 SSD 启动，但不确定购买哪一款，Seeed **推荐 1TB SSD（SKU：112990267）**，该产品的**启动功能已经过测试和验证**，可最大限度降低兼容性风险和故障排查成本。  
:::

### 加密芯片 - TPM 2.0  

reComputer R1100 支持 **Infineon 的 OPTIGA™ TPM SLB9670**，该芯片符合**可信计算组织（TCG）TPM 2.0** 规范。  

**主要特性：**  

- **用于安全防护的加密芯片**  
- **SPI 接口**（连接至主板上的 **J13 端口**）  
- 为以下功能**提供信任根**：
  - **平台完整性**
  - **远程证明**
  - **密码服务**  

:::note  
有关安装说明，请参阅[安装 TPM 2.0 模块](https://wiki.seeedstudio.com/cn/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#安装-TPM-20-模块)  

:::

### UPS（不间断电源）模块

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/UPS.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 中的 **UPS 模块**是一个基于 **7F 超级电容器**的备用电源系统，采用**串联**方式工作。  

**工作原理：**  

1. 安装在 **DC 5V 电源**和 **CM4** 之间。  
2. 当 **5V 电源发生故障**时，通过 **GPIO 信号**通知 **CPU**。  
3. CPU 在电量耗尽前运行**应急脚本**。  
4. 脚本执行 **"$ shutdown"** 命令，安全关闭系统。  

**备用供电时长：**  
**UPS 运行时间**取决于**系统负载**。以下是使用以下配置的测试结果：  

- **CM4（4GB RAM、32GB eMMC、Wi-Fi 模块）。**  

## 其他资源

- [reComputer R1100 3D 文件](https://files.seeedstudio.com/R11/reComputer%20R1100_3D.stp)
- [reComputer R1100 原理图设计、PCB 设计](https://files.seeedstudio.com/R11/reComputer%20R1100_schematic_design_files.zip)
- [reComputer R1100 宣传页](https://files.seeedstudio.com/wiki/reComputer-R1000/reComputer-R1100/reComputer-R1100-flyer.pdf)
- [用户手册](https://files.seeedstudio.com/R11/reComputer%20R1100%20User%20Manual-V1.0.pdf)



## 资源

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时获得尽可能顺畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
