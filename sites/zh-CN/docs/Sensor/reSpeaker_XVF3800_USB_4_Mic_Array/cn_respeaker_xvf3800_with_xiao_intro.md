---
description: reSpeaker XVF3800 USB 四麦克风阵列是一款专业的环形麦克风阵列，支持 AEC、波束成形、噪声抑制和 360° 语音采集。搭配 XIAO ESP32S3，可为智能设备、机器人和物联网应用提供先进的语音控制功能。探索无缝集成与双模式的灵活性。
title: reSpeaker XVF3800 USB 麦克风阵列搭配 XIAO ESP32S3 入门指南
keywords:
  - reSpeaker
  - XIAO
  - ESP32S3
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_xiao_getting_started
sku: 114993700
last_update:
  date: 8/20/2025
  author: Kasun Thushara
createdAt: '2025-07-16'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/cn/respeaker_xvf3800_xiao_getting_started/
---

# reSpeaker XVF3800 USB 四麦克风阵列搭配 XIAO ESP32S3

## 概述

**reSpeaker XVF3800 USB 四麦克风阵列**是一款基于 XMOS XVF3800 的专业环形四麦克风阵列。它支持 AEC、AGC、DoA、波束成形、VAD、噪声抑制、去混响和 360° 语音采集（最远 5 米）。它还支持双工作模式，非常适合高级语音应用。搭配 XIAO ESP32S3 使用时，reSpeaker XVF3800 USB 的控制功能更加强大，带来无限可能。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-banner.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
      <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

## 特性

- **芯片升级**：从 XVF3000 升级至 XVF3800

- **四麦克风阵列**：4 个高性能麦克风呈环形排列，支持最远 5 米的 360° 远场语音采集

- **先进的音频处理**：由 XVF3800 提供支持，具备 AEC、多波束成形、去混响、DoA 检测、动态噪声抑制和 60dB AGC 范围

- **唯一设备序列号**：内置 SN，支持多设备部署和高级设备管理

- **双工作模式**：USB 即插即用模式可快速连接电脑，INT-Device（I2S）模式可集成到嵌入式系统中；切换相应固件后，可通过 USB 或 I2C 命令进行配置

- **兼容开源平台**：支持 USB 主机（Windows、macOS、Raspberry Pi OS）和 I2S 主机（XIAO 系列、ESP32、Arduino）。

- **视觉反馈**：可编程 RGB LED 和状态指示灯显示设备状态及语音活动

- **音质相当或更佳**：与上一代型号相比

## 入门指南（I2S 与 USB 固件）

默认情况下，搭配 XIAO ESP32S3 的 reSpeaker XVF3800 USB 四麦克风阵列使用 **I2S 固件**。在 I2S 模式下，设备**不会**被识别为 **USB 设备**。

您可以通过安装相应固件在 I2S 和 USB 模式之间切换。使用安全模式将设备作为 USB 设备连接并烧录固件，以更新固件或切换模式。

:::note

为确保最佳拾音性能和音频算法正常运行，请确保设备背面的麦克风端口（麦克风入口 / 声孔）朝向声源。麦克风端口位于印有 Seeed Studio 标志的一侧。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

### 烧录 I2S 固件

要将 reSpeaker XVF3800 与 XIAO ESP32S3 配合使用，请确保 reSpeaker XVF3800 使用 I2S 版本固件，并更新至最新版本。
请参阅此[章节](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_introduction/#更新固件)。

:::note
要与 XIAO ESP32S3 配合使用，您需要烧录 I2S 固件。但是，I2S 固件不支持 USB DFU（设备不会被识别为 USB 设备）。请切换到安全模式，该模式同时支持 USB DFU 和 I2C DFU。要了解更多信息，请参阅此[章节](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_introduction/#安全模式)。
:::

## 硬件概述

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### 主要组件

| **组件 / 功能**       | **说明**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **主音频处理器**      | **XMOS XVF3800**，负责音频处理，包括 AEC、波束成形、噪声抑制等。       |
| **麦克风阵列**          | **四个 PDM MEMS 麦克风**呈环形排列，支持 **360° 远场语音采集（5 米）**。 |
| **音频编解码器**               | **TLV320AIC3104**，负责音频转换和输出。                                              |
| **RGB LED**                  | **12 个 WS2812** 独立寻址 RGB LED，用于视觉反馈（如状态、语音活动）。 |
| **静音按钮**               | 按下可**静音 / 取消静音**麦克风输入。                                                       |
| **静音指示灯**        | 亮起时（通常为红色）表示音频已静音。                                               |
| **复位按钮**              | 对电路板 / 系统进行硬件复位。                                                                 |
| **USB Type-C 端口**           | 同时用于**供电和数据传输**（符合 USB Audio Class 2.0 标准）。                                    |
| **3.5mm AUX 耳机插孔**  | 为耳机或有源扬声器提供音频输出。                                                      |
| **扬声器连接器**         | **JST 扬声器接口**，支持 **5W 有源扬声器**。                                       |
| **调试焊盘**                | 为 **XTAG4** 或其他编程器提供调试接口。                                                     |
| **I2C 和 I2S 排针**         | 引出的排针用于与外部设备进行 **I2C 和 I2S 通信**。                             |
| **未使用的 IO 焊盘（XIAO）**     | 连接至 XIAO 模块的额外 I/O 焊盘。                                                 |
| **I2S 和 I2C 通信**   | 支持使用这些协议连接树莓派、电脑等外部主机。             |
| **USB 和 INT-Device 模式**    | 双模式运行：即插即用 USB 模式或通过 I2S 使用内部 INT 设备模式。                          |
| **唯一序列号**      | 内置**设备 SN**，用于识别和多设备管理。                               |
| **开源兼容性** | 支持 **Arduino、树莓派、PC/Mac**，并兼容 **XIAO 系列**。                   |
| **高级音频功能**   | AEC、波束成形、去混响、**DoA 检测**、基于 DNN 的噪声抑制、60dB AGC。         |
| **视觉反馈**           | 通过 **RGB LED 灯效**和**状态指示灯**显示设备状态及音频活动。            |
| **音质**             | 与**先前基于 XVF3000 的设计**相当或更佳。                                         |

### XIAO ESP32S3 支持

- 立体声 I2S 输入 / 输出，提供多种输出选项；I2C 接口用于配置和管理 XVF3800 参数。
- 通过 IO 引脚复位 XIAO
- 接口和焊盘

### USB Type-C 端口

搭配 XIAO ESP32S3 的 reSpeaker XVF3800 配备两个 USB Type-C 端口，各有不同用途。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_usb_c_ports.png" alt="reSpeaker XVF3800 USB Type-C Ports" width={600} height="auto" /></p>

| USB Type-C 端口 | 说明 |
| --- | --- |
| **XVF3800 USB-C 端口** | 用于 USB 音频流传输、XVF3800 固件更新和音频参数配置。 |
| **ESP32 USB-C 端口** | 用于向 XIAO ESP32S3 上传程序和进行串口调试。 |

:::note

要将 reSpeaker XVF3800 用作 USB 音频设备，请连接至 **XVF3800 USB-C 端口**，并确保 XVF3800 正在运行 [USB 固件](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_introduction/#更新固件)。

:::

### 引脚分布

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

### 板载 Wi-Fi 天线

使用 XIAO ESP32S3 时，无需外接天线，只需连接天线插槽即可使用内置 PCB 天线。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="pir" width={600} height="auto" /></p>

### GPIO 概述

reSpeaker XVF3800 引出 3 个输入引脚（GPI）和 5 个输出引脚（GPO），用于外部控制。您可以使用它们读取按钮状态，或控制静音指示灯、放大器及 LED 等硬件。

| **引脚名称** | **方向** | **功能**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | 输入（只读）    | 静音按钮状态（松开时为高电平）              |
| X1D13        | 输入（只读）    | 悬空                                             |
| X1D34        | 输入（只读）    | 悬空                                             |
| X0D11        | 输出（读写）   | 悬空                                             |
| X0D30        | 输出（读写）   | 静音指示灯 + 麦克风静音控制（高电平 = 静音）            |
| X0D31        | 输出（读写）   | 放大器使能（低电平 = 启用）                     |
| X0D33        | 输出（读写）   | WS2812 LED 电源控制（高电平 = 开启）                 |
| X0D39        | 输出（读写）   | 悬空                                             |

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

- 安装当前上游版本的 Arduino IDE，版本须为 1.8 或更高。可从 [arduino.cc](https://www.arduino.cc/en/Main/Software) 网站获取当前版本。

- 启动 Arduino 并打开 `Settings` 窗口。

- 将上述其中一个发布链接输入 Additional Board Manager URLs 字段。可以添加多个 URL，并用逗号分隔。

```
https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/preference.png" alt="pir" width={800} height="auto" /></p>

- 从侧边栏打开 `Boards Manager`，搜索 `ESP32` 并点击 `INSTALL`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/respeaker/install-board.png" alt="pir" width={800} height="auto" /></p>

- 重启 Arduino IDE。

### 支持库 

:::note
请安装 [Arduino 音频工具库](https://github.com/pschatzmann/arduino-audio-tools)，以便运行提供的示例。
:::

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
