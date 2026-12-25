---
description: "以 reTerminal D1001 为代表的 reTerminal D 系列多媒体 HMI 终端概述（ESP32-P4 + ESP32-C6、8 英寸 800x1280 MIPI-DSI 触摸显示屏、摄像头和双麦克风音频）。"
title: reTerminal D 系列
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.webp
slug: /reterminal_d10xx_main_page
sidebar_position: 1
last_update:
  date: 03/06/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/reterminal_d10xx_main_page/
---

# reTerminal D 系列概述

## 简介

reTerminal D 系列是 Seeed Studio 最新推出的智能终端产品系列。在 E 系列成功的基础上，D 系列为专业和工业应用提供了更强的性能和全新的显示技术。这些设备搭载高性能 ESP32-P4 芯片，专为需要丰富图形、视频处理和多维交互的 AIoT 场景而设计。

## reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_d1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>reTerminal D1001 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

reTerminal D1001 配备 8 英寸高分辨率电容式触摸显示屏，由 ESP32-P4 双核 RISC-V 处理器驱动。它集成了 200 万像素摄像头、双麦克风和 Wi-Fi 6 连接功能，是适用于智能家居控制、工业 HMI 和边缘 AI 应用的高性能、低功耗终端。

:::note 硬件版本 V2.0
新出货的 reTerminal D1001 采用 **V2.0 硬件版本**，将主处理器升级为 **ESP32-P4NRW32X（芯片版本 v3.2）**，并新增了配备 10 mΩ 分流电阻和电池 NTC 的 **BQ27220 电池电量计**。ESP32-C6 无线平台、8 英寸触摸显示屏、摄像头和音频架构保持不变。V1.0 和 V2.0 固件**不可互换**——请参阅入门指南中的[识别您的硬件版本](https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_d1001/#识别您的硬件版本-v10-与-v20)和[硬件版本 V2.0](https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_d1001/#硬件版本-v20)。
:::

### 主要特性

- **强大的处理能力**：ESP32-P4 双核 RISC-V 处理器（400MHz）；ESP32-P4NRW32X（V2.0，芯片版本 v3.2）/ ESP32-P4NRW32（V1.0），两者均配备 32 MB PSRAM。
- **8 英寸触摸显示屏**：800×1280 分辨率，采用 MIPI-DSI 接口，支持纵向和横向显示。
- **集成视觉与音频**：200 万像素 MIPI-CSI 摄像头、双麦克风和内置扬声器。
- **无线连接**：通过 ESP32-C6 提供板载 Wi-Fi 6（2.4GHz）和蓝牙 5（LE）。
- **工业设计**：坚固的外壳，配备灵活的扩展接口（GPIO、I2C、UART）。
- **硬件版本 V2.0**：ESP32-P4NRW32X（芯片版本 v3.2）配备 BQ27220 电池电量计；需要单独构建 V2.0 固件。

## 应用

reTerminal D 系列支持多种开发平台和框架，为您的项目提供多功能的开发环境。

- [reTerminal D1001 入门指南](https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_d1001)

  全面介绍如何搭建 ESP-IDF 开发环境并运行出厂演示固件。

## 资源

- [reTerminal D1001 主板 V1.0 原理图和 PCB](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH_&_PCB_251128.zip)
- [ESP32-P4 数据手册](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ESP32P4-Datasheet-V0.4.pdf)
- [摄像头模块数据手册（SC2356）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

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
