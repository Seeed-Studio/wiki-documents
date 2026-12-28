---
description: "Seeed Studio XIAO 电子纸驱动板概述，对比 ESP32-S3（EE02、EE03、EE04、EE05）、nRF52840 BLE（EN04、EN05）以及 24 针/50 针 FPC 电子纸转接板。"
title: 电子纸驱动板概述
image: https://files.seeedstudio.com/wiki/Epaper/EE02/ee02head.webp
slug: /xiao_epaper_display_board_overview
sidebar_position: 1
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-12-19'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/cn/xiao_epaper_display_board_overview/
---

# ePaper 驱动板总览

## 介绍

ePaper 驱动板系列专为多用途、低功耗的 ePaper 应用而设计。这些板卡支持多种 ePaper 显示屏——从通用的 24-pin 和 50-pin 屏幕，到诸如 10.3 英寸（高速刷新）和 13.3 英寸（Spectra™ 6）等专用大尺寸显示屏。每块板卡都具备共同的核心功能，包括带电源开关的 JST 2.0mm 电池连接器、集成充电 IC、复位按键以及三个用户可配置按键。板载多种微控制器（例如 XIAO ESP32-S3 Plus、XIAO nRF52840 Plus），部分型号还具备 NFC 功能，非常适合用于数字标牌、电子货架标签、便携式仪表盘以及其他节能显示项目。

## XIAO ePaper Display Board EE02

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/getting_started_with_ee02/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE02 驱动板 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

**EE02** 是一款高性能的电子墨水屏驱动板，专为 **13.3 英寸**电子纸显示屏设计。其搭载 ESP32-S3 芯片，支持 Wi-Fi 和 Bluetooth 连接，是无线显示应用的理想解决方案。

### 特性

- **强大的控制器**：基于 ESP32-S3 构建，提供强劲的处理能力和无线功能。
- **专为大屏设计**：专门针对 13.3 英寸电子墨水屏进行优化，具备高稳定性和高显示清晰度。
- **无线连接**：支持 Wi-Fi 和 Bluetooth 5.0（LE），可实现远程数据更新和云端集成。
- **低功耗**：以节能为设计目标，适用于电池供电应用。
- **易于集成**：兼容 SenseCraft Seeedash，可进行拖拽式界面设计和远程管理。
- **多样化接口**：包括用于供电/烧录的 Type-C 接口以及标准电子墨水屏连接器。

## XIAO ePaper Display Board EE03

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE03/1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/getting_started_with_ee03/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE03 驱动板 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=EE03" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

由 **XIAO ESP32-S3 Plus** 提供算力，ePaper 驱动板 EE03 支持 **10.3 英寸黑白电子纸显示屏**。其配备带电源开关的 JST 2.0 mm 电池连接器、内置充电 IC，并带有一个复位按键和三个用户按键。非常适合用于低功耗 ePaper 项目，如电子相框和信息公告板。

### 特性

- **内置 XIAO ESP32-S3 Plus：** 连接兼容的 ePaper 显示屏即可立即工作。
- **专为 10.3 英寸黑白电子纸显示屏设计：** 专门针对 10.3 英寸高速刷新电子纸显示屏设计，确保快速上手和稳定运行。
- **支持高速刷新：** 集成 T-CON 时序控制，确保精确的高速驱动，同时板载 SHT40 提供实时温度感应以进行波形补偿。
- **带开关的 BAT 连接器：** 提供简便的电池连接并集成开关，实现高效电源管理和节能。
- **用户友好按键：** 配备 1 个复位按键和 3 个用户可编程按键，为项目加速和自定义功能提供灵活性。

## XIAO ePaper Display Board EE04

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/epaper_ee04/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE04 驱动板 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

由 **XIAO ESP32-S3 Plus** 提供算力，显示板 EE04 同时支持 **24-pin** 和 **50-pin** ePaper 显示屏。其配备带电源开关的 JST 2.0 mm 电池连接器、内置充电 IC，并带有一个复位按键和三个用户按键。非常适合用于低功耗 ePaper 项目，如数字标牌、电子标签和便携式信息看板。

### 特性

- **由 XIAO ESP32-S3 Plus 驱动：** 连接兼容的 ePaper 显示屏即可立即工作。
- **多种显示屏支持：** 兼容多种 ePaper 屏幕，同时支持 24-Pin 和 50-Pin 接口，并可通过跳帽轻松切换。
- **带开关的 BAT 连接器：** 提供简便的电池连接并集成开关，实现高效电源管理和节能。
- **用户友好按键：** 包含 1 个复位按键和 3 个用户可编程按键，为项目加速和自定义功能提供灵活性。

## XIAO ePaper Display Board EE05

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE05/4.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/epaper_ee05/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE05 驱动板 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE05-p-6755.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

由 **XIAO ESP32-S3 Plus** 提供算力，显示板 EE05 支持多种 **24-pin** ePaper 显示屏。其配备用于连接额外传感器的扩展 IO 端口、带硬件电源拨动开关的 JST 2.0 mm 电池连接器、内置充电 IC，并带有一个复位按键和三个侧边安装的用户按键。通过 SenseCraft Seeedash 实现零代码 UI 设计与部署，非常适合用于低功耗智能显示应用，如数字标牌、电子标签和便携式信息看板。

### 特性

- **由 XIAO ESP32-S3 Plus 驱动：** 连接兼容的 ePaper 显示屏即可立即工作。
- **多种显示屏支持：** 兼容多种 24-pin ePaper 显示屏，以满足不同项目需求。
- **扩展 IO 端口：** 支持连接额外传感器，如温湿度传感器，以增强功能。
- **带开关的 BAT 连接器：** 提供简便的电池连接并集成硬件拨动开关，实现高效电源管理和节能。
- **基于 SenseCraft Seeedash 的零代码 UI 设计与部署：** 借助我们的 AI 驱动零代码平台 SenseCraft Seeedash，轻松设计并部署个性化仪表盘。通过简单的拖拽组件创建 UI，从丰富模板中进行选择，或让 AI 提供帮助。连接来自 Web API 的实时数据，仅需几次点击即可部署到你的 ePaper 显示屏。

## XIAO ePaper Display Board EN04

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EN04/EN04_1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/epaper_EN04/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EN04 驱动板 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-nRF52840-EN04-p-6589.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

由 **XIAO nRF52840 Plus** 提供算力，显示板 EN04 同时支持 **24-pin** 和 **50-pin** ePaper 显示屏。其配备带电源开关的 JST 2.0 mm 电池连接器、内置充电 IC、NFC 功能，并带有一个复位按键和三个用户按键。非常适合用于低功耗 ePaper 项目，如数字标牌、电子标签和便携式信息看板。

### 特性

- **由 XIAO nRF52840 Plus 驱动：** 连接兼容的 ePaper 显示屏即可立即工作。
- **多种显示屏支持：** 兼容多种 ePaper 屏幕，同时支持 24-Pin 和 50-Pin 接口，并可通过跳帽轻松切换。
- **带开关的 BAT 连接器：** 提供简便的电池连接并集成开关，实现高效电源管理和节能。
- **用户友好按键：** 包含 1 个复位按键和 3 个用户可编程按键，为项目加速和自定义功能提供灵活性。

## XIAO ePaper Display Board EN05

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EN05/3.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/cn/epaper_en05/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EN05 驱动板 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-nRF52840-EN05-p-6756.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>立即获取</font></span></strong>
  </a>
</div><br />

由 **XIAO nRF52840 Plus** 提供算力支持，EN05 显示板支持多种 **24-pin ePaper** 显示屏。它配备用于连接额外传感器的扩展 IO 端口、带硬件电源拨动开关的 JST 2.0 mm 电池连接器、内置充电 IC、NFC 接口，并带有一个复位按键和三个用户按键（侧边安装）。非常适合用于超低功耗 ePaper 项目，例如智能姓名牌、电子价签、会议室标牌和便携式信息看板。

### 特性

- **由 XIAO nRF52840 Plus 供电：** 连接兼容的 ePaper 显示屏即可立即工作，板载 NFC 接口可用于轻触配置、配对或触发内容更新。
- **多样化显示支持：** 兼容多种 24-pin ePaper 显示屏，以满足不同项目需求。
- **扩展 IO 端口：** 可连接额外传感器，例如温湿度传感器，以增强功能。
- **带开关的电池连接器：** 提供简单的电池连接，并集成硬件拨动开关，实现高效电源管理和节能。
- **兼容多种软件平台：** 无论你偏好使用 Arduino、PlatformIO、ESPHome 等进行编程，此驱动板都能支持，为你的项目提供最大灵活性。

## 应用

reTerminal E 系列 ePaper 显示屏支持多种开发平台和框架：

- [EE04 Driver Board works with platformio](https://wiki.seeedstudio.com/cn/ee04_with_platformio/)

  说明如何插接 EN04 并使用 PlatformIO 开始上手。

- [EE04 Driver Board works with ESPHome in Home Assistant](https://wiki.seeedstudio.com/cn/EE04_with_esphome_advanced/)

  说明如何将 EN04 接入 Home Assistant，并在 ESPHome 中通过 YAML 编写简单程序来绘制简单图形。

- [EE04 Driver Board works with TRMNL](https://wiki.seeedstudio.com/cn/reterminal_e10xx_trmnl/)

  利用专用的 TRMNL 框架实现简化开发和快速部署。（TRMNL 主要面向 reTerminal E 系列和 XIAO 7.5" 面板，而非直接面向 EE04——请参阅统一指南以了解兼容硬件。）
