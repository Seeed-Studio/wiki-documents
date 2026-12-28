---
description: reComputer Industrial R20xx 是一款由 Raspberry Pi CM5 驱动、具备 AI 能力的物联网网关和控制器。它配备 2GB RAM、8GB eMMC、双以太网、USB、RS485、RS232、DI/DO 和无线连接功能（4G、5G、LoRa®、Wi-Fi/BLE），非常适合工业自动化和边缘计算。
title: reComputer Industrial R20xx 入门指南
keywords:
  - 边缘控制器
  - Raspberry pi
  - 边缘控制器
  - reComputer Industrial R20xx
image: https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/recomputer-industrail-r2000.webp
slug: /recomputer_industrial_r20xx_getting_start
sku: 100020831,100045506,100080766,100026042,E2025091901
last_update:
  date: 09/28/2025
  author: Nolan Chen
createdAt: '2025-09-28'
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/cn/recomputer_industrial_r20xx_getting_start/
---

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-recomputer-industrail-r2000_1.jpg" style={{width:800, height:'auto'}}/></div>

reComputer Industrial R20xx 由 Raspberry Pi CM5 驱动，是一款适应性强且具备 AI 能力的边缘 AI/物联网控制器。它配备丰富的工业接口 **（2 个以太网接口、4 个 USB 接口、3 个 RS485 接口、1 个 RS232 接口、8 个 DI 接口和 8 个 DO 接口）**以及灵活的无线连接选项 **（4G/5G、LoRa®、Wi-Fi/BLE）**，非常适合各种工业应用。
reComputer Industrial R20xx 系列非常适合工业 AI 应用。它可用于数据采集与过程监控、自动化与机器人控制、智能制造以及工业通信与联网等领域。凭借体积小、灵活、成本低和可编程等特点，它为自动化和物联网系统等提供了有力支持。

:::note
可定制选项：Logo 品牌定制、包装和固件烧录。
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-R2045-12-p-6544.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>立即定制 ➜</font></span></strong></a>
</div>

## 特性

**工业级可靠性**

- 无风扇紧凑型电脑，支持 -20°C 至 60°C 的宽温范围
- 硬件看门狗
- UPS 超级电容（可选）
- 高品质金属外壳，支持 DIN 导轨和壁挂安装
- 生产周期：reComputer Industrial R2000 将至少持续生产至 2030 年 12 月

**高效 AI 计算**

- 由 Raspberry Pi CM5 驱动
- Broadcom BCM2711 四核 Cortex-A72（ARM v8）64 位 SoC，主频 1.5GHz
- 最高 16GB RAM 和 64GB eMMC
- 搭载 Hailo-8 AI 加速器，算力高达 26 TOPS（可选）

**丰富的无线功能**

- 片上 Wi-Fi
- 片上 BLE
- Mini-PCIe：LTE、USB LoRa®
- M.2 KEY-B：4G/5G

**丰富的接口**

- 3 个 RS485（隔离）、1 个 RS232（隔离）、8 个隔离 DI 端口、8 个隔离 DO 端口
- 1 个 10M/100M/1000M 以太网接口（支持 PoE 受电设备）
- 1 个 10M/100M 以太网接口
- 2 个 HDMI 2.0 接口
- 3 个 Type-A USB3.0 接口
- 1 个 Type-A USB2.0 接口
- 1 个 Type-C USB2.0 接口（用于操作系统更新的 USB 控制台）
- 1 个 Nano SIM 卡槽

## 规格
<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>参数 </th>
        <th colspan="2">描述</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="3">硬件规格</td>
      </tr>
      <tr>
        <td>**产品系列**</td>
        <td>R20xx-12</td>
        <td>R20xx-10</td>
      </tr>
      <tr>
        <td> **CPU** </td>
        <td colspan="2">Raspberry Pi Compute Module 5，2.4GHz 四核 64 位 Arm Cortex-A76</td>
      </tr>
      <tr>
        <td> **AI 处理器** </td>
        <td>预装 1 个 Hailo-8 M.2 AI 加速器，算力 26TOPS</td>
        <td>*</td>
      </tr>
      <tr>
        <td> **操作系统** </td>
        <td colspan="2">Raspbian、Debian </td>
      </tr>
      <tr>
        <td> **RAM** </td>
        <td colspan="2">2GB/4GB/8GB/16GB</td>
      </tr>
      <tr>
        <td> **eMMC** </td>
        <td colspan="2">16GB/32GB/64GB</td>
      </tr>
      <tr>
        <td colspan="3"> **系统规格** </td>
      </tr>
      <tr>
        <td> 电源输入 </td>
        <td colspan="2">直流 9V~36V，2 针接线端子</td>
      </tr>
      <tr>
        <td>PoE（作为受电设备）</td>
        <td colspan="2">IEEE 802.3at 标准 25.5W PoE</td>
      </tr>
      <tr>
        <td>电源开关</td>
        <td colspan="2">无</td>
      </tr>
      <tr>
        <td>重启开关</td>
        <td colspan="2">有</td>
      </tr>
      <tr>
        <td colspan="3"> **接口** </td>
      </tr>
      <tr>
        <td rowspan="2"> 以太网 </td>
        <td colspan="3"> 1 个 10/100/1000 Mbps 接口（支持 PoE 受电设备） </td>
      </tr>
      <tr>
        <td colspan="3"> 1 个 10/100 Mbps 接口，符合 IEEE 802.3/802.3u 标准 </td>
      </tr>
      <tr>
        <td rowspan="2"> USB </td>
        <td colspan="3"> 3 个 USB-A 3.0 主机接口；1 个 USB-A 2.0 主机接口 </td>
      </tr>
      <tr>
        <td colspan="3"> 1 个 USB-C 2.0 接口（用于烧录操作系统和调试） </td>
      </tr>
      <tr>
        <td> RS485 </td>
        <td colspan="3"> 3 个 RS485 接口（隔离） </td>
      </tr>
      <tr>
        <td> RS232 </td>
        <td colspan="3"> 1 个 RS232 接口（隔离） </td>
      </tr>
      <tr>
        <td rowspan="2"> DI </td>
        <td colspan="3"> 8 个隔离 DI 端口 </td>
      </tr>
      <tr>
        <td colspan="3"> 输入电压：直流 5~24V </td>
      </tr>
      <tr>
        <td rowspan="2"> DO </td>
        <td colspan="3"> 8 个隔离 DO 端口 </td>
      </tr>
      <tr>
        <td colspan="3"> 输出电压：低于直流 60V </td>
      </tr>
      <tr>
        <td>SIM 卡</td>
        <td colspan="3">1 个 Nano SIM 卡槽</td>
      </tr>
      <tr>
        <td>M.2 插槽</td>
        <td>1 个用于 NVMe SSD 的 M.2 M-KEY 2280 插槽；
1 个用于 AI 加速器的 M.2 M-KEY 2280 插槽
1 个 M.2 NVMe 插槽，t，M.2 M-KEY 2280
（预装 1 个 Hailo-8 M.2 AI 加速器，算力 26TOPS）；
1 个用于 5G/4G LTE 的 M.2 B-KEY 3042/3052 插槽；</td>
        <td>1 个用于 NVMe SSD 的 M.2 M-KEY 2280 插槽；
1 个用于 AI 加速器的 M.2 M-KEY 2280 插槽；
1 个用于 5G/4G LTE 的 M.2 B-KEY 3042/3052 插槽
2 个 M.2 NVMe 插槽，t，M.2 M-KEY 2280；
1 个 M.2 NVMe 插槽，t，M.2 B-KEY </td>
      </tr>
      <tr>
        <td>Mini-PCIe</td>
        <td colspan="2">1 个用于 LoRa 模块的 Mini-PCIe 插槽</td>
      </tr>
      <tr>
        <td>LED</td>
        <td colspan="2">4 个 LED 指示灯</td>
      </tr>
      <tr>
        <td>蜂鸣器</td>
        <td colspan="2">1</td>
      </tr>
      <tr>
        <td>复位按钮</td>
        <td colspan="2">1</td>
      </tr>
      <tr>
        <td>HDMI</td>
        <td colspan="2">2 个 HDMI 2.0 接口</td>
      </tr>
      <tr>
        <td colspan="3">无线通信</td>
      </tr>
      <tr>
        <td>Wi-Fi 2.4/5.0 GHz</td>
        <td colspan="2">片上 Wi-Fi</td>
      </tr>
      <tr>
        <td>BLE 5.0</td>
        <td colspan="2">片上 BLE</td>
      </tr>
      <tr>
        <td>LoRa®</td>
        <td colspan="2">USB LoRa®*/SPI LoRa®*</td>
      </tr>
      <tr>
        <td>4G/5G 蜂窝网络</td>
        <td colspan="2">4G LTE/5G*</td>
      </tr>
      <tr>
        <td colspan="3">**标准**</td>
      </tr>
      <tr>
        <td rowspan="3">EMC</td>
        <td colspan="2">ESD：EN61000-4-2，3 级</td>
      </tr>
      <tr>
        <td colspan="2">EFT：EN61000-4-4，2 级</td>
      </tr>
      <tr>
        <td colspan="2">浪涌：EN61000-4-5，2 级</td>
      </tr>
      <tr>
        <td rowspan="3">认证</td>
        <td colspan="2">CE、FCC</td>
      </tr>
      <tr>
        <td colspan="2">TELEC</td>
      </tr>
      <tr>
        <td colspan="2">RoHS</td>
      </tr>
      <tr>
        <td colspan="3">REACH</td>
      </tr>
      <tr>
        <td colspan="3">**环境条件**</td>
      </tr>
      <tr>
        <td>防护等级</td>
        <td colspan="2">IP40</td>
      </tr>
      <tr>
        <td>工作温度</td>
        <td colspan="2">-20~65 °C</td>
      </tr>
      <tr>
        <td>工作湿度</td>
        <td colspan="2">10~95% RH</td>
      </tr>
      <tr>
        <td>存储温度</td>
        <td colspan="2">-40~85 °C</td>
      </tr>
      <tr>
        <td colspan="3">其他</td>
      </tr>
      <tr>
        <td>超级电容 UPS</td>
        <td colspan="2">SuperCAP UPS LTC3350 模块*</td>
      </tr>
      <tr>
        <td>硬件看门狗</td>
        <td colspan="2">1~255 秒</td>
      </tr>
      <tr>
        <td>RTC</td>
        <td colspan="2">高精度 RTC</td>
      </tr>
      <tr>
        <td rowspan="2">安全性</td>
        <td colspan="2">TPM 2.0 加密芯片*</td>
      </tr>
      <tr>
        <td colspan="2">ATECC608A</td>
      </tr>
      <tr>
        <td>散热</td>
        <td colspan="2">无风扇</td>
      </tr>
      <tr>
        <td>保修</td>
        <td colspan="2">2 年</td>
      </tr>
      <tr>
        <td>生产周期</td>
        <td colspan="2">至 2036 年 12 月</td>
      </tr>
      <tr>
        <td>**说明**</td>
        <td colspan="2">标有 * 的选项需要根据配件清单另行购买。</td>
      </tr>
    </tbody>
  </table>
</div>


<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th colspan="2">组件和接口状态说明</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>预留</td>
        <td>供将来使用或扩展。</td>
      </tr>
      <tr>
        <td> 可选 </td>
        <td colspan="2">供将来使用或扩展。</td>
      </tr>
      <tr>
        <td> **AI 处理器** </td>
        <td>非必需组件，用户可选择是否配备。</td>
      </tr>
      <tr>
        <td> 已占用 </td>
        <td>当前正在使用，是产品功能不可或缺的一部分。</td>
      </tr>
      <tr>
        <td>已包含</td>
        <td colspan="2">标准包装中提供的必需组件。</td>
      </tr>
    </tbody>
  </table>
</div>


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/1.4_dimension_1.png" style={{width:800, height:'auto'}}/></div>

## Hailo 简介

### 硬件介绍

[Hailo](https://hailo.ai/) 提供专为边缘设备上的高性能深度学习应用量身打造的前沿 AI 处理器。该公司的解决方案依托先进的 AI 加速器和视觉处理器，致力于推动新一代边缘生成式 AI、感知和视频增强技术的发展。reComputer_R2000 配备 Hailo-8 NPU 加速器，可提供 26 TOPS 的 AI 算力，运行 YOLOv8s 时可达到 200 FPS 以上。

### 软件介绍

![](https://seeed-projects.github.io/Tutorial-of-AI-Kit-with-Raspberry-Pi-From-Zero-to-Hero/assets/images/architecture-2bfc6ed440e1add56388738e87558050.png)

Hailo AI 软件套件提供了强大的工具，可在硬件加速器上高效运行 AI 模型。它旨在与现有深度学习框架无缝集成，为开发者提供流畅的工作流程。该过程包括在模型构建环境中从 ONNX 文件生成 HEF（Hailo 可执行二进制文件）。生成后，HEF 文件会被传输到推理机器（运行时环境），并通过 HailoRT API 执行推理。提供的脚本可在模型构建环境中将 ONNX 文件转换为 HEF 文件。

> **注意：**
> **如果您想了解更多使用 Hailo NPU 的示例，请点击此[链接](https://github.com/Seeed-Projects/Tutorial-of-AI-Kit-with-Raspberry-Pi-From-Zero-to-Hero)。**

## 硬件概述

### 系统概述

#### 接口概述

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-Industrial/2.1.1-1.png" style={{width:800, height:'auto'}}/></div>

<!-- #### 主板概述

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.2_mainboard_overview_1.png" style={{width:800, height:'auto'}}/></div> -->

#### 电源示意图

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.3_power_diagram_1.png" style={{width:800, height:'auto'}}/></div>

reComputer Industrial R20xx 支持两种供电方式：直流电源端子和 PoE 端口。这使供电方式的选择更加灵活，并便于接入各种电源。

**2 针电源端子**

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:100, height:'auto'}}/></div>

reComputer Industrial R2000 的端子供电电压为 9~36V 直流电。电源通过 2 针电源接线端子连接。
<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2-pin_power_terminal_2.png" style={{width:100, height:'auto'}}/></div>

要为 reComputer Industrial R2000 接地，可将接地线固定在电源端子右侧的螺钉上。

**PoE**

reComputer Industrial R2000 的 ETH0（PoE PD）端口支持 PoE 供电，可通过以太网为设备提供便捷高效的电源。这种方式简化了安装过程并减少了所需布线，非常适合电源有限或不易获取电源插座的应用场景。

- PoE PD：IEEE 802.3at，最大 25.5W

> 注意：
> 值得注意的是，reComputer Industrial R2000 随附的 PoE 模块符合 IEEE 802.3at 标准，最大供电功率为 25W。因此，如果需要连接 5G 或 4G 模块等高功耗外设，PoE 供电可能不足。在这种情况下，建议改用直流电源端子供电，以确保设备稳定可靠地运行。

**开机与关机**

reComputer Industrial R2000 默认不配备电源按钮，接通电源后系统将自动启动。关机时，请在操作系统中选择关机选项，等待系统完全关闭后再断开电源。要重新启动系统，只需重新接通电源。

#### 框图

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.4_block_diagram_1.png" style={{width:800, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.4_block_diagram_2.png" style={{width:800, height:'auto'}}/></div>

#### IIC 示意图

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.5_iic_diagram_1.png" style={{width:800, height:'auto'}}/></div>

## 接口说明

| 类型            | 说明                                                                           |
|-----------------|---------------------------------------------------------------------------------------|
| **以太网**    | 1 x 10/100/1000 Mbps（支持 POE PD）；1 x 10/100 Mbps IEEE802.3/802.3u             |
| **USB**         | 3 x USB-A 3.0 主机接口；1 x USB-C 2.0（用于烧录操作系统和调试）                        |
| **RS485**       | 3x RS485（隔离）                                                                   |
| **RS232**       | 1x RS232（隔离）                                                                   |
| **DI**          | 8 x 隔离 DI 端口（输入电压：5-24V 直流）                                      |
| **DO**          | 8 x 隔离 DO 端口（输出电压：60V 直流）                                       |
| **HDMI**        | 2 x HDMI 2.0                                                                          |
| **LED**        | 4 x LED 指示灯                                                                     |
| **SIM 卡槽** | 支持 Nano SIM 卡                                                              |
| **M.2 M-KEY 插槽**  | 1x 2280 插槽用于 M.2 NVMe SSD；1x 2280 插槽用于 AI 加速器                             |
| **M.2 B-KEY 插槽**  | 1x 插槽用于 5G/4G LTE                                                                  |
| **蜂鸣器**          | 1                                                                                 |
| **复位按钮**    | 1                                                                                 |

### LED 指示灯状态

reComputer Industrial R2000 配备 4 个 LED 指示灯，用于指示设备的运行状态。各 LED 的具体功能和状态请参阅下表：
<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>名称 </th>
        <th>颜色</th>
        <th>状态</th>
        <th>说明</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="2"> **PWR** </td>
        <td rowspan="2">绿色 </td>
        <td>亮</td>
        <td>设备已连接电源。</td>
      </tr>
      <tr>
        <td>灭</td>
        <td>设备未连接电源。</td>
      </tr>
      <tr>
        <td> **ACT** </td>
        <td>绿色</td>
        <td>亮</td>
        <td>在 Linux 下，该引脚会闪烁以指示 eMMC 访问。如果启动过程中发生任何错误，此 LED 将以特定模式闪烁，可使用 Raspberry Pi 网站上的查询表（[Raspberry Pi 文档 - 配置](https://www.raspberrypi.com/documentation/computers/configuration.html)）进行解读。</td>
      </tr>
      <tr>
        <td> **USER** </td>
        <td>绿色/红色/蓝色</td>
        <td></td>
        <td>需要由用户定义。</td>
      </tr>
      <tr>
        <td rowspan="2"> **4G/5G** </td>
        <td rowspan="2">绿色 </td>
        <td>亮</td>
        <td>拨号成功，连接正常。</td>
      </tr>
      <tr>
        <td>灭</td>
        <td>4G/5G 信号未连接或设备未通电。</td>
      </tr>
    </tbody>
  </table>
</div>

#### ACT 状态表

| 长闪次数 | 短闪次数 | 状态                               |
|--------------|---------------|-------------------------------------|
| 0            | 3             | 一般启动故障              |
| 0            | 4             | 未找到 start*.elf                 |
| 0            | 7             | 未找到内核映像               |
| 0            | 8             | SDRAM 故障                        |
| 0            | 9             | SDRAM 不足                   |
| 0            | 10            | 处于停机状态                        |
| 2            | 1             | 分区不是 FAT 格式                    |
| 2            | 2             | 无法读取分区        |
| 2            | 3             | 扩展分区不是 FAT 格式           |
| 2            | 4             | 文件签名/哈希不匹配 - Pi 4  |
| 4            | 4             | 不支持的主板类型               |
| 4            | 5             | 致命固件错误                 |
| 4            | 6             | A 类电源故障                 |
| 4            | 7             | B 类电源故障                 |

如果 ACT LED 以规律的四次闪烁模式闪烁，表示无法找到启动代码（start.elf）。
如果 ACT LED 以不规律的模式闪烁，则表示启动过程已经开始。
如果 ACT LED 不闪烁，则 EEPROM 代码可能已损坏，请断开所有连接后重试以确认。有关更多详情，请查看 Raspberry Pi 论坛：
置顶：您的 Pi 无法启动？（启动问题置顶帖）- Raspberry Pi 论坛。
有关更多详情，请查看 [Raspberry Pi 论坛](https://forums.raspberrypi.com//viewtopic.php?f=28&t=58151)

#### USER 指示灯

reComputer Industrial R2000 配备一个 USER 指示灯，用户可以根据实际需要自定义其状态。

### 蜂鸣器

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.2_buzzer_1.png" style={{width:800, height:'auto'}}/></div>

reComputer Industrial R2000 配备一个有源蜂鸣器，可用于报警和事件通知等多种用途。在 reComputer Industrial R2000 的终端中输入：

```bash
cat /sys/kernel/debug/gpio
```

此命令将输出蜂鸣器使能信号 Buzzer_EN 对应的 GPIO 为 gpio627。

### RS485

reComputer Industrial R20xx 系列设备配备 3 个 RS485 端口，采用 6 针、间距为 3.5mm 的凤凰端子。
每个 RS485 接口的丝印为“A/B/GND”。

**引脚定义**  
端子引脚分配如下：  

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>示意图</th>
        <th>引脚编号</th>
        <th>引脚名称</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="9"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/discord_2.png" style={{width:500, height:'auto'}}/></td>
        <td>1</td>
        <td>RS485-2_A </td>
      </tr>
      <tr>
        <td>3</td>
        <td>RS485-2_B</td>
      </tr>
      <tr>
        <td>5</td>
        <td>RS485-2_GND </td>
      </tr>
      <tr>
        <td>7</td>
        <td>RS485-3_A </td>
      </tr>
      <tr>
        <td>9</td>
        <td>RS485-3_B</td>
      </tr>
      <tr>
        <td>11</td>
        <td>RS485-3_GND </td>
      </tr>
      <tr>
        <td>8</td>
        <td>RS485-4_A </td>
      </tr>
      <tr>
        <td>10</td>
        <td>RS485-4_B</td>
      </tr>
      <tr>
        <td>12</td>
        <td>RS485-4_GND </td>
      </tr>
    </tbody>
  </table>
</div>

**连接线缆**
RS485 接线示意图如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.3_rs485_1.png" style={{width:800, height:'auto'}}/></div>

注意：产品包装内含一些 120 欧姆终端电阻。通过 RS485 通信时，可根据需要使用。

### RS232

reComputer Industrial R2000 系列设备配备 1 个 RS232 端口，采用 6 针、间距 3.5 毫米的凤凰端子。
单个 RS232 的丝印为 "TX/RX/GND"。

**引脚定义**

端子引脚定义如下：

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>示意图</th>
        <th>引脚编号</th>
        <th>引脚名称</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="3"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/232_introduction_1.png" style={{width:300, height:'auto'}}/></td>
        <td>2</td>
        <td>RS232-1_TX </td>
      </tr>
      <tr>
        <td>4</td>
        <td>RS232-1_RX</td>
      </tr>
      <tr>
        <td>6</td>
        <td>RS232-1_GND </td>
      </tr>
    </tbody>
  </table>
</div>

**连接线缆**
RS232 接线示意图如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.4_rs232_1.png" style={{width:800, height:'auto'}}/></div>

### DI（数字输入）

reComputer Industrial R2000 系列设备配备 8 个 DI 端口，采用 3 针、间距 3.5 毫米的凤凰端子。
 单个 DI 的丝印为 "DI/G_DI"。

**引脚定义**

端子引脚定义如下：

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>示意图</th>
        <th>引脚编号</th>
        <th>引脚名称</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="9"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/DI_DO_1.png" style={{width:300, height:'auto'}}/></td>
        <td>13</td>
        <td>DI1</td>
      </tr>
      <tr>
        <td>15</td>
        <td>DI2</td>
      </tr>
      <tr>
        <td>17</td>
        <td>DI3</td>
      </tr>
      <tr>
        <td>19</td>
        <td>DI4</td>
      </tr>
      <tr>
        <td>21</td>
        <td>DI5</td>
      </tr>
      <tr>
        <td>23</td>
        <td>DI6</td>
      </tr>
      <tr>
        <td>25</td>
        <td>DI7</td>
      </tr>
      <tr>
        <td>27</td>
        <td>DI8</td>
      </tr>
      <tr>
        <td>29</td>
        <td>G_DI</td>
      </tr>
    </tbody>
  </table>
</div>

**连接线缆**
单个 DI 的接线示意图如下：

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>**示意图**</th>
        <th>**参数**</th>
        <th>**说明**</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="3"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.5_di_1.png" style={{width:900, height:'auto'}}/></td>
        <td>输入类型</td>
        <td>PNP</td>
      </tr>
      <tr>
        <td>隔离保护</td>
        <td>5kV</td>
      </tr>
      <tr>
        <td>DI 至 G_DI</td>
        <td>导通状态：5~30 VDC</td>
      </tr>
    </tbody>
  </table>
</div>

> 注意
> 有关 DI 测试的详细信息，请参阅[链接](https://wiki.seeedstudio.com/cn/recomputer_industrial_r20xx_configure_system/di-(digital-input)-testing)。

### DO（数字输出）

reComputer Industrial R2000 系列设备配备 8 个 DO 端口，采用 3 针、间距 3.5 毫米的凤凰端子。
单个 DO 的丝印为 "DO/G_DO"。
**引脚定义**
端子引脚定义如下：
<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>**示意图**</th>
        <th>**引脚编号**</th>
        <th>**引脚名称**</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="9"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/DO_INTRODUCION_20.png" style={{width:500, height:'auto'}}/></td>
        <td>14</td>
        <td>DO1</td>
      </tr>
      <tr>
        <td>16</td>
        <td>DO2</td>
      </tr>
      <tr>
        <td>18</td>
        <td>DO3</td>
      </tr>
      <tr>
        <td>20</td>
        <td>DO4</td>
      </tr>
      <tr>
        <td>22</td>
        <td>DO5</td>
      </tr>
      <tr>
        <td>24</td>
        <td>DO6</td>
      </tr>
      <tr>
        <td>26</td>
        <td>DO7</td>
      </tr>
      <tr>
        <td>28</td>
        <td>DO8</td>
      </tr>
      <tr>
        <td>30</td>
        <td>G_DO</td>
      </tr>
    </tbody>
  </table>
</div>

**连接线缆**

单个 DO 的接线示意图如下：

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>**示意图**</th>
        <th>**参数**</th>
        <th>**说明**</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="3"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.6_do_1.png" style={{width:900, height:'auto'}}/></td>
        <td>输出类型</td>
        <td>晶体管</td>
      </tr>
      <tr>
        <td>隔离保护</td>
        <td>5kV</td>
      </tr>
      <tr>
        <td>输出</td>
        <td> < 60V DC </td>
      </tr>
    </tbody>
  </table>
</div>

### 启动开关

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.7_boot_switch_1.png" style={{width:100, height:'auto'}}/></div>

reComputer Industrial R20xx 的启动开关连接到 CM5 的 nRPI_BOOT 引脚。该开关允许用户在 eMMC 和 USB 之间选择启动源。在正常模式下，应将开关拨向远离 "BOOT" 标签的一侧，使系统从 eMMC 启动。反之，当用户需要烧录系统镜像时，应将开关拨向 "BOOT" 标签一侧，使系统从 Type-C USB 接口启动。

| 开关位置 | 模式         | 说明      | nRPI-BOOT |
|----------------|--------------|-----------------|-----------|
|      <img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/HIGH.png" alt="image" width="80"/>            | 正常模式  | 从 eMMC 启动   | 低电平       |
|     <img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/LOW.png" alt="image" width="80"/>             | 烧录模式   | 从 USB 启动    | 高电平      |

### USB

<div align="left">
  <img width={205} src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.8_usb_1.png" />
  <img width={250} src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.8_usb_2.png" />
  </div>

reComputer Industrial R20xx 配备 1 个 USB Type-C 端口和 4 个 USB Type-A 端口。其功能和说明请参阅下表。

| **类型区分**   | **数量** | **协议** | **功能**   | **说明** |
|-----------|------------|------------|--------------|---------------|
| Type-C   | *1       | USB 2.0    | USB 设备   | 用于串口调试、烧录镜像等。 |
| Type-A   | *1       | USB 2.0    | USB 主机     | 连接闪存盘、USB 键盘或鼠标等不同的 USB 设备。 |
| Type-A   | *3       | USB 3.0    | USB 主机     | 连接闪存盘、USB 键盘或鼠标等不同的 USB 设备。 |

### SIM 卡槽（内部）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.9_sim_slot(internal)_1.png" style={{width:900, height:'auto'}}/></div>

reComputer Industrial R2000 系列设备配备一个内部 Nano SIM 卡槽，用于安装 Nano SIM 卡以获取 5G/4G 信号。
标准 SIM 卡、Micro SIM 卡和 Nano SIM 卡的尺寸差异如下：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.9_sim_slot(internal)_2.png" style={{width:900, height:'auto'}}/></div>

> **注意**  
> 请注意，reComputer Industrial R2000 标准版不附带 5G/4G 模块。
> 如需使用 5G/4G 功能，必须另行购买 5G/4G 模块。

### M.2 M-KEY 插槽

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/M.2_1.png" style={{width:400, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/M.2_2.png" style={{width:400, height:'auto'}}/></div>

| **插槽**       | **支持的协议**   |  
|---------------|--------------------------|  
| **M.2 M-KEY 2280** | M.2 NVMe SSD        |  
| **M.2 M-KEY 2280** | M.2 AI 加速器 |  

reComputer Industrial R2000 上的 M.2 M-KEY 2280 插槽支持容量为 128GB、256GB、512GB、1TB 和 2TB 的 NVMe M.2 2280 SSD。该插槽支持高速存储扩展，使用户能够提升系统的性能和容量。

> **注意**  
> SSD 卡有两种主要用途：
>
> 1. **大容量存储：** SSD 卡可用于满足大容量存储需求。
> 2. **带镜像的启动盘：** SSD 还可同时用于大容量存储和存放系统镜像，从而直接从 SSD 卡启动。
>  
> 请注意，市面上并非所有 SSD 卡都支持第二种用途。因此，如果您打算将其用作启动盘，但不确定购买哪种型号，我们建议选择推荐的 2TB SSD（SKU 114993467）。该型号已经过启动功能测试和验证，可降低兼容性问题的风险并减少试错成本。

reComputer Industrial R2000 上的 M.2 M-KEY 2280 插槽支持 PCIE M.2 AI 加速器。R20xx-12 系列预装了 Hailo-8 M.2 AI 加速器，算力高达 26TOPS。

### Mini-PCIe 插槽

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.11_mini-pcie__slot_1.png" style={{width:800, height:'auto'}}/></div>
reComputer Industrial R2000 上的 MiniPCIe 插槽支持 4G LTE、USB LoRaWAN® 等设备。


### M.2 B-KEY 插槽

reComputer Industrial R2000 上的 M.2 B-KEY 插槽支持 5G/4G LTE。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.12_m.2_b-key__slot_1.png" style={{width:800, height:'auto'}}/></div>

### 复位孔

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.13_reset_hole_1.png" style={{width:200, height:'auto'}}/></div>
reComputer Industrial R2000 的复位孔内有一个微型按键开关。使用细物按下此按钮即可复位 CM5。该引脚为高电平时表示 CM5 已启动，将该引脚拉低则会复位模块。

### 以太网 RJ45  

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.14_ethernet_rj45_1.png" style={{width:200, height:'auto'}}/></div>

**reComputer R1100** 配备两个以太网端口：  

| **名称**  | **类型**                     | **速率**          | **PoE 受电设备**
|-------|------------------------------|---------------------|----------------------------|
| ETH0  | CM5 原生千兆以太网  | 10/100/1000 Mbit/s  | 支持       |
| ETH1  | 由 USB 转换           | 10/100 Mbit/s       | 不支持   |

reComputer Industrial R2000 配备两个以太网 RJ45 端口。ETH0 是 CM5 原生千兆以太网接口，支持 10/100/1000 Mbit/s 三种速率。该接口支持以太网供电（PoE），可为 reComputer Industrial R2000 供电。另一个端口 ETH1 由 USB 转换而来，支持 10/100 Mbit/s。

### HDMI

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.15_hdmi_1.png" style={{width:200, height:'auto'}}/></div>

reComputer Industrial R2000 配备 2 个 CM5 原生 HDMI 接口，支持最高 4K @ 60 fps 视频输出。它非常适合需要多个显示器的应用，用户可以将内容输出到外接大屏幕。

### RTC

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.16_rtc_1.png" style={{width:200, height:'auto'}}/></div>
reComputer Industrial R2000 配备由电容供电的 RTC 电路，即使断电也能保持计时功能。

### 看门狗

reComputer Industrial R2000 配备独立的硬件看门狗电路，可确保系统异常崩溃时自动重启。看门狗电路通过 RTC 实现，喂狗时间可在 1 至 255 秒之间灵活设置。

## 可选接口和模块  

reComputer Industrial R2000 支持丰富的扩展模块和配件，适用于各种场景和需求。如果您有意定制 reComputer Industrial R2000，请联系 contactodm@seeed.cc 了解更多信息。
以下是配件和可选模块列表：

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>备注</th>
        <th>项目</th>
        <th>产品名称</th>
        <th>SKU</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="7">实现 LoRa®WAN 功能时必须配合使用</td>
        <td rowspan="6">LoRa® 模块</td>
        <td>可选区域的 LoRaWAN 网关模块（USB）- US915</td>
        <td>114992969</td>
      </tr>
      <tr>
        <td>可选区域的 LoRaWAN 网关模块（USB）-US915</td>
        <td>114992629</td>
      </tr>
      <tr>
        <td>可选区域的 LoRaWAN 网关模块（USB）-US915</td>
        <td>114992991</td>
      </tr>
      <tr>
        <td>可选区域的 LoRaWAN 网关模块（SPI）-EU868</td>
        <td>114993268</td>
      </tr>
      <tr>
        <td>可选区域的 LoRaWAN 网关模块（SPI）-EU868</td>
        <td>114992549</td>
      </tr>
      <tr>
        <td>可选区域的 LoRaWAN 网关模块（USB）-EU868</td>
        <td>114992628</td>
      </tr>
      <tr>
        <td>LoRa® 天线</td>
        <td>LoRa 天线套件 - 868-915 MHz</td>
        <td>110061501</td>
      </tr>
      <tr>
        <td rowspan="8">4G 天线与 4G 模块配合实现 4G 功能，GPS 天线与 4G 模块配合实现 GPS 功能</td>
        <td rowspan="6">4G 模块</td>
        <td>LTE Cat 4 EC25-AFXGA-Mini-PCIe 模块 - 适用于北美</td>
        <td>113991134</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-EUXGR-Mini-PCIe 模块 - 适用于欧洲、中东、非洲及泰国</td>
        <td>113991135</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-AUXGR-Mini-PCIe 模块 - 适用于澳大利亚</td>
        <td>113991174</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-EFA-Mini-PCIe 模块 - 适用于泰国</td>
        <td>113991214</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-EMGA-Mini-PCIe 模块 - 适用于马来西亚</td>
        <td>113991234</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-JFA-mini-PCIe</td>
        <td>113991296</td>
      </tr>
      <tr>
        <td>4G 天线</td>
        <td>适用于 4G 模块的 4G 天线套件</td>
        <td>110061502</td>
      </tr>
      <tr>
        <td>GPS 天线</td>
        <td>适用于 EC25 4G 模块的 GPS 天线套件</td>
        <td>110061521</td>
      </tr>
      <tr>
        <td></td>
        <td>TPM 2.0 加密芯片</td>
        <td>搭载 infineon SLB9670 的 TPM 2.0 模块</td>
        <td>114993114</td>
      </tr>
      <tr>
        <td rowspan="5"></td>
        <td rowspan="5">SSD 卡</td>
        <td>NVMe M.2 2280 SSD 2TB</td>
        <td>114993467</td>
      </tr>
      <tr>
        <td>NVMe M.2 2280 SSD 1TB</td>
        <td>114993467</td>
      </tr>
      <tr>
        <td>512GB NVMe M.2 PCle Gen3x4 2280 内置 SSD</td>
        <td>112990247</td>
      </tr>
      <tr>
        <td>256GB NVMe M.2 PCle Gen3x4 2280 内置 SSD</td>
        <td>112990246</td>
      </tr>
      <tr>
        <td>128GB NVMe M.2 PCle Gen3x4 2280 内置 SSD</td>
        <td>112990226</td>
      </tr>
      <tr>
        <td>此模块需要焊接到 reComputer Industrial R20xx 的载板上</td>
        <td>PoE</td>
        <td>适用于 reTerminal DM 的 MQ7813T120 PoE 模块套件</td>
        <td>110991925</td>
      </tr>
      <tr>
        <td></td>
        <td>UPS</td>
        <td>SuperCAP UPS LTC3350 模块</td>
        <td>110992004</td>
      </tr>
    </tbody>
  </table>
</div>

reComputer Industrial R20xx 主板配备两个 Mini-PCIe 插槽。Mini-PCIe 插槽 1 支持使用 USB 协议的 4G 模块和 LoRa® 模块；Mini-PCIe 插槽 2 支持使用 USB 和 SPI 协议的 LoRa® 模块。此外，4G 模块和 LoRa® 模块不应同时使用，主板上也不能插入两个 LoRa® 模块。

> 注意
> 主板上不能插入 2 个 LoRa® 模块。

### Wi-Fi/BLE  

reComputer Industrial R20xx 采用板载 Wi-Fi/BLE 版本的 CM5，其 Wi-Fi/BLE 参数与 CM5 相同。有关详细参数信息，请参阅 Raspberry Pi 官方网站。  

### 4G 模块

reComputer Industrial R20xx 主板配备一个 M.2 B-KEY 插槽和一个 Mini-PCIe 插槽，两个插槽均支持 4G 模块。Quectel 的 EC25 4G 模块已通过全面测试，确认与 reComputer Industrial R20xx 兼容。

### 5G 模块

reComputer Industrial R20xx 主板配备一个 M.2 B-KEY 插槽，支持使用 USB 协议的 4G/5G 模块。Quectel 的 EC25 4G 模块已通过全面测试，确认与 reComputer Industrial R20xx 兼容。

> 注意
> 如果需要 4G/5G 功能，必须购买相应的 4G 模块和外置天线，并按照第 4.5 节“组装 4G/LoRa® 模块和天线”中的说明操作。

### LoRa® 模块  

Mini-PCIe 插槽支持使用 USB 和 SPI 协议的 LoRa® 模块。Seeed Studio 的 WM1302 模块已通过全面测试，确认与 reComputer Industrial R2000 兼容。

> 注意
> 如果需要 LoRa® 功能，必须购买相应的 LoRa® 模块和外置天线，并按照第 4.5 节“组装 4G/LoRa® 模块和天线”中的说明操作。

### SSD

reComputer Industrial R2000 通过 PCIe 插槽（J7）支持 2280 NVMe SSD。需要注意的是，CM5 的 PCIe 为 Gen2.0，理论最高速度为 5Gbps。如果使用 Gen3.0 或更高版本的 SSD，可能无法达到该 SSD 的最高速度。经测试，安装 SSD 的 reTerminal DM 最高写入速度可达 230MB/s，最高读取速度可达 370MB/s。如果您不确定哪些 SSD 兼容，可以参考下方配件列表购买。

> 注意
> 请注意：
> 速度测试结果可能因 SSD 型号、测试方法和测试环境而异。此处提供的数值是在 Seeed 实验室中测得的，仅供参考。

> 注意
> SSD 卡主要有两种用途：
>
> 1. **大容量存储：** SSD 卡可用于满足大容量存储需求。
> 2. **存储镜像的启动盘：** SSD 还可同时用于大容量存储和存放系统镜像，从而直接从 SSD 卡启动。
> 需要注意的是，市场上并非所有 SSD 卡都支持第二种用途。因此，如果您打算将其用作启动盘，但不确定应购买哪种型号，我们建议选择推荐的 1TB SSD（SKU 112990267）。该型号的启动功能已经过测试和验证，可降低兼容性问题的风险并减少试错成本。

### TPM 2.0 加密芯片

建议为 reComputer Industrial R2000 使用 Infineon 的 OPTIGA™ TPM SLB9670 作为加密芯片，该芯片符合可信计算组织（TCG）的 TPM 2.0 规范。芯片通过 SPI 接口连接至板载 J26 端口，为平台完整性、远程证明和加密服务提供信任根。

### UPS（不间断电源）模块

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2100/UPS_2.png" style={{width:900, height:'auto'}}/></div>

UPS 的电容为 7F，采用串联方式工作。UPS 模块位于 DC5V 电源和 CM5 组件之间，当 5V 电源断电时，通过 GPIO 信号通知 CPU。收到该信号后，CPU 会在超级电容的能量耗尽之前执行紧急脚本，发出 "$ shutdown" 命令。
UPS 提供的备用供电时长在很大程度上取决于系统负载。以下是使用配备 4GB RAM、32GB eMMC 存储和 Wi-Fi 模块的 CM5 模块测试的一些典型场景。

有关 UPS 功能的更多信息，请联系我们；报警信号为低电平有效。

| **运行模式** | **时间（秒）**  | **备注**          |
|-----------------------|------------------------------|---------------------|
| 空闲                  | 15           | 加载官方驱动程序后在空闲状态下测试  |
| CPU 满载      | 6            | stress -c 4 -t 10m -v &       |

:::note
使用 UPS 时，如果设备突然断电，需要等待 UPS 完全放电，或在 UPS 发出关机命令之前重新接通电源。否则，设备可能无法重新启动。大致原因如下：

当 UPS 发出关机信号且设备正在关机时，如果在 UPS 完全放电之前重新接通电源，设备可能因尚未完全关机（电压尚未降至足够低的水平）而无法重置开机命令，导致设备无法开机。此时，必须再次断开电源，等待设备完全关机后再重新启动。

这是设备自身的安全使用逻辑设置，并非设备损坏或缺陷导致的问题。如果您安装了 UPS 模块，请注意按照正确的操作说明使用设备。
:::

## 其他资源

- [reComputer Industrial R20xx 宣传册](https://files.seeedstudio.com/wiki/raspberry-pi/Seeed_Raspberry_Pi_Flyer.pdf)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您能够顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
