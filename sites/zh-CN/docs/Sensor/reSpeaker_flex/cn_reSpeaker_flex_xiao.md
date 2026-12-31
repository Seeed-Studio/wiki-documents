---
description: reSpeaker Flex 是一款功能强大的模块化语音系统，搭载 XMOS XVF3800，配备可互换的环形和线性四麦克风阵列，可实现精准的 360° 或定向音频采集，非常适合机器人和智能设备。
title: reSpeaker Flex 搭配 Xiao ESP32S3 入门指南
keywords:
  - reSpeaker flex
  - xvf3800
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg
slug: /respeaker_flex_xiao_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 04/8/2026
  author: Kasun Thushara
createdAt: '2026-04-08'
updatedAt: '2026-07-23'
url: https://wiki.seeedstudio.com/cn/respeaker_flex_xiao_introduction/
---

# reSpeaker Flex 搭配 XIAO ESP32S3

## 概述

reSpeaker Flex ESP32 版本在核心板上集成了预焊接的 XIAO ESP32S3 模块，内置 Wi-Fi 和蓝牙连接功能，支持无线控制和边缘处理。该系统搭载 XMOS XVF3800 语音处理器，沿用相同的模块化架构，麦克风阵列板通过柔性 24 针 FPC 排线连接至核心板，可灵活放置在设备外壳内。它支持环形和线性四麦克风阵列，可实现 360° 全向采集或面向前方的定向拾音。系统可通过 USB（UAC 2.0）或 I2S 运行，集成的 ESP32S3 则支持物联网连接和本地控制，并简化与嵌入式应用的集成。


<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 线性阵列版，搭配 XIAO ESP32S3 </th>
    <th>reSpeaker Flex XVF3800 环形阵列版，搭配 XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-with-XIAO-ESP32S3-p-6739.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## 特性 

- **分体式模块化设计**：核心板和麦克风阵列板在物理上分离，通过 FPC 排线连接，可灵活放置在各种产品机壳内

- **多种麦克风配置可选**：使用同一块核心板，即可在环形四麦克风阵列（360° 拾音，间距 44 mm）和线性四麦克风阵列（前方 180° 指向性，间距 33 mm）之间切换

- **XMOS XVF3800 音频处理**：提供完整的 AEC、AGC、DoA、多通道波束成形、VAD、噪声抑制和去混响功能

- **双工作模式**：USB UAC 2.0 支持与电脑和单板计算机即插即用；I2S 模式支持直接集成到嵌入式系统

- **双 USB 连接**：USB-C 端口和 PH2.0 锁扣端口均支持 UAC 2.0 音频和 DFU 固件升级

- **板载扬声器功放**：支持通过 JST 连接器驱动 10 W、4 Ω 扬声器，并提供 3.5 mm AUX 耳机输出

- **支持 XIAO ESP32S3**：预焊接模块提供 Wi-Fi 和蓝牙功能，I2S 和 I2C 总线直接连接至 XVF3800，支持无线控制和音频转发

- **灵活的固件选择**：提供两种 USB 固件版本（双通道和六通道）及 I2S 固件，支持通过 dfu-util 进行 DFU 升级，并在断电重启后保留配置

- **Python SDK**：可通过 Python 调整录音格式、音量、算法参数和通道路由


## 主要组件 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main.jpg" alt="pir" width={800} height="auto" /></p>


### 核心板

| 组件 / 特性 | 描述 |
|--------------------|------------|
| **主音频处理器** | XMOS XVF3800（固件 v3.2.1），负责所有音频 DSP 处理，包括 AEC、波束成形、DoA 和噪声抑制 |
| **音频编解码器** | TLV320AIC3104，负责音频转换和 DAC 输出 |
| **FPC 麦克风阵列接口** | 带锁扣的 24 针 FPC 连接器，支持最多 8 个麦克风的阵列，并提供 2 条 GPIO 线路 |
| **USB-C 端口** | 提供 UAC 2.0 音频、DFU 固件升级和供电 |
| **PH2.0 端口** | 带锁扣的连接器；提供与 USB-C 端口相同的 UAC 2.0 音频和 DFU 支持 |
| **3.5 mm AUX 插孔** | 由板载 DAC 驱动的侧向耳机输出 |
| **扬声器 JST 连接器** | 直立式连接器，可驱动最大 10 W、4 Ω 的扬声器；预留焊盘用于扬声器硬接线 |
| **外部电源端子** | 为整个系统提供 12 V 电源，并支持 10 W 扬声器负载（P1 优先） |
| **RST 按钮** | 用于对 XVF3800 进行硬件复位 |
| **SafeMode（启动）按钮** | 上电时按住可进入安全模式，以恢复固件 |
| **PWR 指示灯** | 绿色电源指示灯 |
| **调试焊盘** | 为 XMOS XTAG4 预留的焊盘（出厂时未焊接） |
| **XMOS 3800 IO 排针** | 引出的排针和焊盘，提供 I2C、I2S、5V/GND、扬声器引脚及 XVF3800 的其余 IO |
| **安装孔** | 4 个 M3 安装孔 |
| **XIAO ESP32S3** | 用作主机设备时，支持焊接 XIAO ESP32S3 |
| **XIAO ESP32S3 GPIO** | 剩余 GPIO 可用于输入输出和外设扩展 |

### 环形阵列板 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| 组件 / 特性 | 描述 |
|--------------------|------------|
| **麦克风** | 4 个 PDM MEMS 麦克风呈环形排列，间距为 44 mm |
| **拾音模式** | 360° 全向音频采集 |
| **接口** | 连接核心板的 FPC 连接器 |
| **安装** | 3 个 M3 安装孔，用于固定至外壳或机壳 |




### 线性阵列板

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| 组件 / 特性 | 描述 |
|--------------------|------------|
| **麦克风** | 4 个 PDM MEMS 麦克风呈线性排列，间距为 33 mm |
| **拾音模式** | 面向前方约 180° 的拾音范围，并抑制后方声音 |
| **接口** | FPC 连接器；排线可从侧面或背面引出 |
| **安装** | 2 个 M3 安装孔 |


### XIAO ESP32S3 支持 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>


reSpeaker Flex 核心板预留了专用焊盘，可焊接 Seeed Studio XIAO ESP32S3 模块，在 XVF3800 音频处理功能的基础上增加 Wi-Fi 和蓝牙连接。包含 XIAO 的 SKU（-C4-1 和 -L4-1）出厂时已预装该模块；基础 SKU（-C4-0 和 -L4-0）则未安装该模块。
安装 XIAO 后，它与 XVF3800 之间具有以下连接：

- **I2S 总线** — 双总线（播放和录音）共享 BCLK、MCLK 和 LRCLK，用于双向音频流传输
- **I2C 总线** — 用于从 XIAO 读取和写入 XVF3800 配置参数
- **RST 线路** — XIAO 可通过专用 IO 引脚对 XVF3800 执行硬件复位
- **剩余 XIAO IO** — 引出至带标签的排针和焊盘，供用户扩展

### USB Type-C 端口

搭配 XIAO ESP32S3 的 reSpeaker Flex 配备两个 USB Type-C 端口，各有不同用途。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/respeaker_flex_usb_c_ports.png" alt="reSpeaker Flex USB Type-C Ports" width={600} height="auto" /></p>

| USB Type-C 端口 | 描述 |
| --- | --- |
| **Flex USB-C 端口** | 用于 USB 音频流传输、reSpeaker Flex 固件更新和音频参数配置。 |
| **ESP32 USB-C 端口** | 用于向 XIAO ESP32S3 上传程序和进行串口调试。 |

:::note

要将 reSpeaker Flex 用作 USB 音频设备，请连接至 **Flex USB-C 端口**，并确保 reSpeaker Flex 正在运行 [USB 固件](https://wiki.seeedstudio.com/cn/respeaker_flex_introduction/#更新固件)。

:::

### 排针 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>


### 24 针 FPC 排线 

FPC 麦克风阵列接口是一个带锁扣的 24 针连接器，针脚间距为 0.5 mm，包装盒内附带的 20 cm FPC 排线与该连接器配套。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| 引脚 | 信号名称 | 类型 | 功能描述 | 备注 |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | 电源 | 麦克风电源 | 3.3 V 供电 |
| 2 | MIC_VDD | 电源 | 麦克风电源 | 双引脚增强供电稳定性 |
| 3 | GND | 接地 | 电源回流地 | 电源地 |
| 4 | MIC_CLK | 输出 | 全局时钟信号 | 核心信号，2–4 MHz |
| 5 | GND | 接地 | 时钟屏蔽地 | 时钟专用地 |
| 6 | MIC_D1 | 输入 | 数据线 1 | CH1 麦克风 |
| 7 | GND | 接地 | D1 隔离地 | |
| 8 | MIC_D2 | 输入 | 数据线 2 | CH2 麦克风 |
| 9 | GND | 接地 | D2 隔离地 | |
| 10 | MIC_D3 | 输入 | 数据线 3 | CH3 麦克风 |
| 11 | GND | 接地 | D3 隔离地 | |
| 12 | MIC_D4 | 输入 | 数据线 4 | CH4 麦克风 |
| 13 | GND | 接地 | D4 隔离地 | |
| 14 | MIC_D5 | 输入 | 数据线 5 | CH5 麦克风 |
| 15 | GND | 接地 | D5 隔离地 | |
| 16 | MIC_D6 | 输入 | 数据线 6 | CH6 麦克风 |
| 17 | GND | 接地 | D6 隔离地 | |
| 18 | MIC_D7 | 输入 | 数据线 7 | CH7 麦克风 |
| 19 | GND | 接地 | D7 隔离地 | |
| 20 | MIC_D8 | 输入 | 数据线 8 | CH8 麦克风 |
| 21 | GND | 接地 | D8 隔离地 | |
| 22 | GPIO_1 | 输入/输出 | 通用输入/输出 | 扩展功能 |
| 23 | GPIO_2 | 输入/输出 | 通用输入/输出 | 扩展功能 |
| 24 | GND | 接地 | GPIO 屏蔽地 | 吸收 GPIO 噪声 |

## 入门指南

:::note
为确保最佳拾音效果和音频算法正常运行，请确保设备背面的麦克风端口（麦克风入口 / 拾音孔）朝向声源。麦克风端口位于印有 Seeed Studio 标志的一侧。 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

### 硬件准备 

- USB Type-C 数据线 
- 主机或 Raspberry Pi 


### 烧录 I2S 固件 

要将 reSpeaker Flex 与 XIAO ESP32S3 配合使用，请确保 reSpeaker Flex 固件为 `I2S` 版本。请参阅[固件更新章节](https://wiki.seeedstudio.com/cn/respeaker_flex_introduction/#更新固件)，烧录最新的 `I2S` 固件。


:::note
通常，搭配 XIAO ESP32S3 的 reSpeaker Flex 出厂时已配置 I2S 版本固件。
:::

## 软件准备

### 安装 Arduino IDE

根据您的操作系统下载并安装稳定版 Arduino IDE

 <div className="download_arduino_container" style={{ textAlign: 'center' }}>
  <a
    className="download_arduino_item"
    href="https://www.arduino.cc/en/software"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: 'none', color: '#FFFFFF', fontSize: '1.25rem' }}
  >
    <strong>下载 Arduino IDE</strong>
  </a>
</div>

<br />

#### 安装 Arduino-ESP32

要使用开发板管理器开始安装，请按照以下步骤操作：

- 安装当前官方发布的 Arduino IDE 1.8 或更高版本。可从 [arduino.cc](https://www.arduino.cc/en/Main/Software) 网站获取当前版本。

- 启动 Arduino 并打开 `Settings` 窗口。

- 将上方的一个发布链接输入 Additional Board Manager URLs 字段。您可以添加多个 URL，并用逗号分隔。

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- 从侧边栏打开 `Boards Manager`，搜索 `ESP32` 并点击 `INSTALL`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- 重启 Arduino IDE。

### 支持库 

:::note
请安装 [Arduino Audio Tools 库](https://github.com/pschatzmann/arduino-audio-tools)，以便运行提供的示例。
:::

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


