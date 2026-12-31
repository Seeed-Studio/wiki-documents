---
description: 开始使用 reSpeaker XVF3800 USB 四麦克风阵列——这是一款高性能语音接口模块，支持语音采集，并可通过 USB 或 I2C 跨平台使用。
title: reSpeaker XVF3800 USB 麦克风阵列入门指南
keywords:
  - reSpeaker
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array.webp
slug: /respeaker_xvf3800_introduction
sku: 101991441,114993701
last_update:
  date: 11/16/2026
  author: Kasun Thushara
createdAt: '2025-08-20'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/respeaker_xvf3800_introduction/
---

# reSpeaker XVF3800 入门指南

## 概述

reSpeaker XVF3800 USB 四麦克风阵列是一款搭载 XMOS XVF3800 的专业四麦克风环形阵列，具备 AEC、AGC、DoA、波束成形、VAD、噪声抑制、去混响、360° 语音采集（最远 5 米）和双工作模式，适用于高级语音应用。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/banner-new.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-USB-Mic-Array-p-6488.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

## 特性

- **芯片升级**：从 XVF3000 升级至 XVF3800

- **四麦克风阵列**：4 个高性能麦克风呈环形排列，支持最远 5 米的 360° 远场语音采集

- **高级音频处理**：由 XVF3800 提供支持，具备 AEC、多波束成形、去混响、DoA 检测、动态噪声抑制和 60dB AGC 范围

- **唯一设备序列号**：内置序列号，支持多设备部署和高级设备管理

- **双工作模式**：USB 即插即用模式可快速连接电脑，INT-Device（I2S）模式可集成到嵌入式系统中——切换相应固件后，可通过 USB 或 I2C 命令进行配置

- **开源兼容**：支持 USB 主机（Windows、macOS、Raspberry Pi OS）和 I2S 主机（XIAO 系列、ESP32、Arduino）。

- **视觉反馈**：可编程 RGB LED 和状态指示灯显示设备状态和语音活动

- **音质相当或更佳**：与上一代型号相比

- **板载扬声器功放**：支持通过 JST 接口驱动 5W 4Ω 扬声器，并提供 3.5mm AUX 耳机输出。

:::note
当 3.5mm 音频插孔和 JST 扬声器同时连接时，音频仅通过 3.5mm 音频插孔播放，JST 扬声器会自动静音。
:::

## 硬件概述

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/no-xiao-xvf.jpg" alt="pir" width={900} height="auto" /></p>

### 主要组件

| **组件 / 特性**       | **说明**                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| **主音频处理器**      | **XMOS XVF3800**，负责音频处理，包括 AEC、波束成形、噪声抑制等。       |
| **麦克风阵列**          | **四个 PDM MEMS 麦克风**呈环形排列，支持 **360° 远场语音采集（5 米）**。 |
| **音频编解码器**               | **TLV320AIC3104**，负责音频转换和输出。                                              |
| **功放**               | **LM48511**，D 类功放                                              |
| **RGB LED**                  | **12 个 WS2812** 独立寻址 RGB LED，用于提供视觉反馈（如状态、语音活动）。 |
| **静音按钮**               | 按下可**静音/取消静音**麦克风输入。                                                       |
| **静音指示灯**        | 亮起（通常为红色）表示音频已静音。                                               |
| **复位按钮**              | 对开发板/系统执行硬件复位。                                                                 |
| **USB Type-C 接口**           | 同时用于**供电和数据传输**（符合 USB Audio Class 2.0 标准）。                                    |
| **3.5mm AUX 耳机插孔**  | 用于连接耳机或有源扬声器的音频输出。                                                      |
| **扬声器接口**         | **JST 扬声器接口**，支持 **5W 功放扬声器**。                                       |
| **调试焊盘**                | 为 **XTAG4** 或其他编程器提供调试接口。                                                     |
| **I2C 和 I2S 排针**         | 引出的排针用于与外部设备进行 **I2C 和 I2S 通信**。                             |
| **未使用的 IO 焊盘（XIAO）**     | 连接至 XIAO 模块的额外 I/O 焊盘。                                                 |
| **I2S 和 I2C 通信**   | 支持使用这些协议连接 Raspberry Pi、电脑等外部主机。             |
| **USB 和 INT-Device 模式**    | 双模式运行：即插即用 USB 模式或通过 I2S 连接的内部 INT 设备模式。                          |
| **唯一序列号**      | 内置**设备序列号**，用于识别和多设备管理。                               |
| **开源兼容性** | 支持 **Arduino、Raspberry Pi、PC/Mac**，并兼容 **XIAO 系列**。                   |
| **高级音频功能**   | AEC、波束成形、去混响、**DoA 检测**、基于 DNN 的噪声抑制、60dB AGC。         |
| **视觉反馈**           | 通过 **RGB LED 灯效**和**状态指示灯**显示设备状态和音频活动。            |
| **音质**             | 与**此前基于 XVF3000 的设计**相当或更佳。                                         |

:::note
reSpeaker XVF3800 提供两种版本：一种不带 XIAO，另一种板载 XIAO ESP32S3。不带 XIAO 的版本使用默认 USB 固件运行。要使用集成 XIAO 的版本，必须烧录为 **INT-Device（I2S）模式**构建的固件。有关详细设置说明，请参阅[官方 Wiki 指南](/cn/respeaker_xvf3800_xiao_getting_started)。
:::

### XIAO ESP32S3 支持

- 立体声 I2S 输入/输出，提供多种输出选项；I2C 接口用于配置和管理 XVF3800 参数。
- 通过 IO 引脚复位 XIAO
- 接口和焊盘

### 引脚定义

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/gpio_sk.png" alt="pir" width={600} height="auto" /></p>

### GPIO 概述

reSpeaker XVF3800 引出了 3 个输入引脚（GPI）和 5 个输出引脚（GPO），用于外部控制。您可以使用它们读取按钮状态，或控制静音指示灯、功放或 LED 等硬件。

| **引脚名称** | **方向** | **功能**                                         |
|--------------|---------------|------------------------------------------------------|
| X1D09        | 输入（只读）    | 静音按钮状态（松开时为高电平）              |
| X1D13        | 输入（只读）    | 悬空                                             |
| X1D34        | 输入（只读）    | 悬空                                             |
| X0D11        | 输出（读写）   | 悬空                                             |
| X0D30        | 输出（读写）   | 静音指示灯和麦克风静音控制（高电平 = 静音）            |
| X0D31        | 输出（读写）   | 功放使能（低电平 = 启用）                     |
| X0D33        | 输出（读写）   | WS2812 LED 电源控制（高电平 = 开启）                 |
| X0D39        | 输出（读写）   | 悬空                                             |

## 入门指南

### 硬件准备

- USB Type-C 数据线  
- 主机或 Raspberry Pi

### 软件准备

### 开箱使用

:::note

为确保最佳拾音性能和音频算法正常运行，请确保设备背面的麦克风开孔（拾音孔）朝向声源。麦克风开孔位于印有 Seeed Studio 标志的一侧。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="pir" width={800} height="auto"/></p>
:::

#### DOA（声源到达方向）

您可以体验 LED 阵列跟随传入语音方向的效果。

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/nYxsTq_2bw4"
          title="reSpeaker XVF3800 Plug & Play: Boot Light Show and DOA Demo"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

#### 静音按钮

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.jpg" alt="pir" width={600} height="auto"/></p>

reSpeaker 上的**静音按钮**用于暂时**禁用麦克风阵列的语音采集**。
按下静音按钮后会发生什么？

- **麦克风静音**——不再采集或处理外部语音。
- **红色 LED 亮起**，表示**静音模式已启用**。
- 这意味着 reSpeaker **不会向电脑或主机设备发送任何音频输入**。

**使用 Audacity 亲自尝试**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mute.gif" alt="pir" width={600} height="auto"/></p>

#### 复位按钮

复位（RST）按钮用于对 XVF3800 执行硬件复位——按下后，芯片会重新启动，系统会从头开始重新初始化，就像完全断电重启一样。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/reset.gif" alt="pir" width={600} height="auto"/></p>

#### 扬声器连接

reSpeaker XVF3800 提供两个音频输出接口：

- **JST 扬声器接口：**用于连接无源扬声器。
- **3.5mm 音频输出：**用于连接耳机或有源扬声器。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/audio.gif" alt="pir" width={600} height="auto"/></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/speaker.jpg" alt="pir" width={600} height="auto"/></p>

**带外壳时连接扬声器**

对于带外壳的 reSpeaker XVF3800，我们建议使用 3.5mm 音频输出连接有源扬声器或有线耳机，无需打开外壳。

要连接无源扬声器，请[打开外壳](#如何在不损坏外壳的情况下打开它)，然后将扬声器插入板载 JST 扬声器接口。扬声器线缆可以穿过底盖上的安装孔，如下所示。

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_speaker_connection.jpg" alt="Passive speaker connection and cable routing with the XVF3800 enclosure" width={600} />
</p>

以这种方式布线可能导致设备无法平放在表面上。

:::note

**如何使用声学回声消除（AEC）**

要使用 AEC，我们建议将扬声器连接到板载 JST 扬声器接口或 3.5mm 音频输出。根据所使用的固件，通过 USB 或 I2S 将播放音频发送到 XVF3800。

采用此设置时，XVF3800 会将播放音频用作 AEC 参考信号，以减少麦克风拾取的声学回声。**无需额外连接参考信号。**

:::

#### 安全模式

安全模式是 reSpeaker XVF3800 上的一种特殊恢复模式，可通过 USB DFU 或 I2C 烧录固件，适用于 Raspberry Pi 和 ESP32 等设备。如果之前烧录了 I2S 固件并希望切换回 USB 固件，可以进入安全模式并使用 USB DFU 重新烧录 USB 固件。

:::note
reSpeaker XVF3800 上的各类固件支持不同的更新方式：

- **USB 固件**仅支持 **USB DFU**，这意味着可以通过 USB 连接更新设备。但它**不支持 I2C DFU**。

- **I2S 固件**则相反：它支持 **I2C DFU**，允许通过 I2C 接口更新固件，但**不支持 USB DFU**。

- 存储在出厂分区中的**安全模式固件**最为灵活，**同时支持 USB DFU 和 I2C DFU**。

:::

**何时使用安全模式**

- 固件无法正常工作（例如，无法检测到 USB，LED 未按预期亮起）。
- 需要重新烧录新固件，但当前固件没有响应。
- 意外烧录了错误的固件，希望进行恢复。

**如何进入安全模式**

- 完全关闭设备电源。
- 按住静音按钮。
- 按住静音按钮的同时，重新接通电源。
- 红色 LED 将开始闪烁，表示设备已进入安全模式。
- 此时设备运行的是存储在出厂分区中的安全模式固件。

### 更新固件

官方 GitHub 仓库提供 USB 和 I2S 固件镜像。您可以根据应用需求选择并烧录合适的固件。有关更多详情和下载，请参阅 [GitHub 链接](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

:::note
**不要**使用“另存为”从 GitHub 下载固件文件，否则文件会损坏。请克隆仓库，或使用 "Download as ZIP" 将整个仓库（及其中包含的所有文件）下载为 ZIP 文件。
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

### USB 固件

USB 固件适用于 Windows、Linux 和 macOS 等主机系统。官方 USB 固件更新日志将 v2.1.0 标记为当前版本，当前固件目录包含以下 v2.1.0 镜像：

| 固件镜像 | 仓库标注的 USB 配置 |
| --- | --- |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0.bin` | 标准 v2.1.0 USB 镜像。其文件名未注明采样率或通道数。 |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_16k6ch.bin` | 16 kHz、6 通道 USB 镜像。 |
| `respeaker_xvf3800_usb_dfu_firmware_v2.1.0_48k2ch.bin` | 48 kHz、2 通道 USB 镜像。 |

请选择标注配置与应用需求相匹配的镜像。对于 48 kHz 双通道 USB 采集，请使用明确标注为 `_48k2ch` 的镜像；不要根据通用 v2.1.0 文件名推断其支持 48 kHz。

固件目录和更新日志未公布这些二进制文件的 USB 音频类描述符转储。烧录后，请先验证主机报告的格式，再配置录音应用。在没有设备描述符证据的情况下，不要声称支持某种 USB 采样位宽或其他采样率与通道数组合。
</TabItem>

 <TabItem value="I2S" label="I2S / HA">

### I2S 固件与 Home Assistant 集成

I2S 固件适用于设备连接到 **XIAO ESP32S3** 等微控制器主机的场景。请选择采样率和 I2S 时钟角色与 ESP32 或其他所连接设备相匹配的 XMOS 固件。

| 固件 | 采样率 | XVF3800 角色 | 所连接设备所需的角色 |
| --- | --- | --- | --- |
| [`respeaker_xvf3800_i2s_master_v1.0.9_48k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_master_v1.0.9_48k.bin) | 48 kHz | 主设备 | 从设备 |
| [`respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin) | 16 kHz | 从设备 | 主设备 |

对于要求 XVF3800 提供 48 kHz I2S 时钟的 Home Assistant / ESPHome 配置，请使用 **respeaker_xvf3800_i2s_master_v1.0.9_48k.bin**，并将 ESP32 配置为 I2S 从设备。

“主设备”和“从设备”描述的是由谁提供 BCLK 和 WS/LRCLK，与音频发送或接收方向无关。

这些镜像运行在 XMOS XVF3800 上。ESP32 需要使用其自身匹配的应用固件。

有关当前文件和特定版本的变更，请参阅 [I2S 固件目录和更新日志](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/xmos_firmwares/i2s)。历史镜像存储在 `old_firmwares` 中。

</TabItem>
</Tabs>

通过 USB 线缆将 reSpeaker XVF3800 连接到电脑。请注意，烧录 XMOS 固件时需要使用 XMOS USB-C 端口（靠近 3.5mm 插孔）。

#### 安装 DFU Util

[`dfu-util`](http://dfu-util.sourceforge.net/) 是一个通过 USB 升级设备固件的命令行工具。

<Tabs>
<TabItem value="windows" label="Windows">

- 下载 `dfu-util-0.11-binaries.tar.xz` 并解压，例如解压到 `D:\dfu-util-0.11-binaries\win64\`  
  [下载链接](http://dfu-util.sourceforge.net/)

- 将 `dfu-util.exe` 的路径添加到系统 `Path` 变量中：  
  `My Computer > Properties > Advanced > Environment Variables > Path`

- 打开**命令提示符**（`cmd`）并验证安装：

```bash
dfu-util -V
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image.png" alt="pir" width={600} height="auto"/></p>

- 连接 reSpeaker XVF3800 并检查设备是否被检测到：

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> 如果出现：  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> 请继续执行下方的驱动程序安装步骤。

- 安装 [Zadig](https://zadig.akeo.ie/)  
  - 打开 Zadig → `Options > List All Devices`  
  - 选择 `reSpeaker 3800` 或 `reSpeaker XVF3800 4-Mic Array`  
  - 安装 **WinUSB** 驱动程序  
  - 关闭设备电源后重新接通  
  - 再次运行 `dfu-util -l`，确认设备已被检测到。

</TabItem>

 <TabItem value="macos" label="macOS">

- 使用 Homebrew 安装 dfu-util：

```bash
brew install dfu-util
```

- 检查设备是否被检测到：

```bash
dfu-util -l
```

**预期输出：**

```
dfu-util -l
dfu-util 0.11

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2021 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=3, cfg=1, intf=4, path="2-1.1.4", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

</TabItem>

<TabItem value="linux" label="Linux">

- 安装 dfu-util：

```bash
sudo apt install dfu-util
```

- 连接 XVF3800 并检查是否被检测到：

```bash
sudo dfu-util -l
```

**预期输出：**

```bash
pi@raspberrypi:~ $ sudo dfu-util -l
dfu-util 0.9

Copyright 2005-2009 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2016 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to http://sourceforge.net/p/dfu-util/tickets/

Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=1, name="reSpeaker DFU Upgrade", serial="101991441000000001"
Found DFU: [2886:001a] ver=0202, devnum=5, cfg=1, intf=3, path="1-1.1", alt=0, name="reSpeaker DFU Factory", serial="101991441000000001"

```

  </TabItem>
</Tabs>

#### 烧录固件

从 GitHub 下载完整的固件仓库：[`XMOS XVF 3800`](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)

- 运行以下命令烧录固件

```bash

dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- 在 Linux 上，使用 sudo 运行该命令

```bash
sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin
```

- `-R` 选项会在烧录后自动重启开发板。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image3.png" alt="pir" width={600} height="auto"/></p>

- 再次使用 `dfu-util -l` 命令检查固件版本，确保新固件已烧录

## 录音与播放

<Tabs>
<TabItem value="windows" label="Windows">

### 设置 Audacity（Windows）

1. 打开 **Audacity**
2. 前往 **Audio Setup > Audio Settings**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw1.png" alt="pir" width={600} height="auto"/></p>

3. 设置：
   - **Host**：`Windows WASAPI`
   - **Recording Device**：`reSpeaker 3800`
   - **Channels**：`2 (Stereo)`
   - **Sample Rate**：`16000 Hz`（**Project** 和 **Default Sample Rate** 均设置为此值）
   - **Sample Format**：`24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw2.png" alt="pir" width={600} height="auto"/></p>

1. 点击 **OK**
2. 准备就绪，开始录音！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### 设置 Audacity（macOS）

1. 打开 **Audacity**
2. 前往 **Audio Setup**，将 **Recording Device** 选择为 **reSpeaker 3800**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. 前往 **Audio Setting**，进行以下设置：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**：`reSpeaker 3800`
- **Channels**：`2 (Stereo)`
- **Sample Rate**：`16000 Hz`（**Project** 和 **Default Sample Rate** 均设置为此值）
- **Sample Format**：`24-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac4.png" alt="pir" width={600} height="auto"/></p>

4. 点击 **OK**
5. 准备就绪，可以开始录音！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac5.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="linux" label="Raspberry Pi / Linux">

### 在 Raspberry Pi 上录音（命令行）

1. **查找声卡编号**：

```bash
arecord -l
```

输出示例：

```
**** List of CAPTURE Hardware Devices ****
card 4: Array [reSpeaker XVF3800 4-Mic Array], device 0: USB Audio [USB Audio]
  Subdevices: 1/1
  Subdevice #0: subdevice #0
```

 在此示例中，**声卡编号为 4**

---

2. **录制音频（5 秒）**：

```bash
arecord -D plughw:4,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 将 `4` 替换为实际的声卡编号

---

3. **在 ALSA 中调整 reSpeaker XVF3800 的音量**

```bash
alsamixer
```

在 alsamixer 中，使用左右方向键切换到正确的音频设备。使用向上方向键增大音量。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **播放**：

```bash
aplay -D plughw:4,0 output.wav
```

### 在 Raspberry Pi 上录音（Audacity）

1. **安装 Pi-Apps（如果尚未安装）**

在 Raspberry Pi 上打开终端。运行以下命令安装 Pi-Apps

```bash
wget -qO- https://raw.githubusercontent.com/Botspot/pi-apps/master/install | bash
```

等待安装完成。菜单中将出现一个新的 Pi-Apps 图标。

2. **通过 Pi-Apps 安装 Audacity**

3. **设置音频输入和输出**

- 点击工具栏中的 "Audio Setup"。
- 从下拉菜单中选择 "Audio Settings"。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-1.PNG" alt="pir" width={600} height="auto"/></p>

- 在 Audio Settings 窗口中：
  - 选择正确的 Recording Device（例如 reSpeaker XVF3800）。
  - 选择合适的 Playback Device（例如 reSpeaker XVF3800）。
  - 确保将 Host 设置为 ALSA，以获得与 Raspberry Pi 的最佳兼容性。
- 点击 OK 应用设置。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **录制和播放音频**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## 如何调节参数？

参数调节允许用户配置内置音频算法的参数，并直接与 XMOS 芯片通信。

系统提供了专用的 Python 控制接口，用于参数配置和设备交互。

[**Python 控制目录**](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/python_control)

使用提供的 Python 脚本，您可以：

- 配置内置音频算法参数
- 获取 DoA（声源到达方向）数据
- 获取 VAD（语音活动检测）数据
- 控制板载 LED
- 控制语音处理流程
- 直接与 XMOS 设备通信

**系统要求**

使用 Python 控制接口需要以下依赖项：

- Python 3.6 或更高版本
- `pyusb` Python 库
- `libusb` 系统库

### 安装与依赖项

使用以下命令安装所需的 Python 依赖项：

```bash
pip install pyusb
```

根据操作系统的不同，您可能还需要单独安装 `libusb` 软件包。

### 使用方法

**基本语法**

```bash
python xvf_host.py [options] command [value(s)...]
```

**命令选项**

| 选项         | 说明                                           |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | 列出所有支持的命令及其详细信息 |
| `--vid`        | 设置 USB 厂商 ID（默认值：`0x2886`）                 |
| `--pid`        | 设置 USB 产品 ID（默认值：`0x001A`）                |
| `--values`     | 为写入命令提供值（可选）          |

### 使用示例

**列出可用命令**

显示所有支持的固件命令。

```bash
python xvf_host.py --list
```

**读取固件版本**

获取设备当前运行的固件版本。

```bash
python xvf_host.py VERSION
```

**输出示例**

```text
VERSION: [2, 0, 7]
```

**读取声源到达方向（DOA）**

获取检测到的声源方向。

```bash
python xvf_host.py DOA_VALUE
```

**输出示例**

```text
DOA_VALUE: [135]
```

**设置 LED 颜色**

使用十六进制 RGB 值配置 LED 颜色。

```bash
python xvf_host.py LED_COLOR --values 0xFF0000
```

**设置 LED 亮度**

调整 LED 亮度百分比。

```bash
python xvf_host.py LED_BRIGHTNESS --values 50
```

**读取麦克风阵列几何布局**

获取声学处理算法使用的麦克风坐标。

```bash
python xvf_host.py AEC_MIC_ARRAY_GEO
```

**输出示例**

```text
AEC_MIC_ARRAY_GEO:
[0.033, -0.033, 0.000,
 0.033,  0.033, 0.000,
-0.033,  0.033, 0.000,
-0.033, -0.033, 0.000]
```

## reSpeaker XVF_HOST 应用程序

`xvf_host` 应用程序是一款主机端工具，用于通过 USB 与 reSpeaker XVF3800 通信。它可用于读取或修改 XVF3800 控制参数、检查固件版本、读取 GPIO 值，以及访问声源到达方向（DoA）等功能。


可在[此处](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)找到主机控制器应用程序

### 主机应用程序文件

主机应用程序位于代码仓库的 `host_control` 目录下。

常见的平台目录包括：

```text
host_control/
├── linux_x86_64/
├── mac_arm64/
├── win32/
└── ...
```

每个平台目录都包含主机应用程序及其所需的库。

例如：

**Windows**

```text
host_control/win32/
├── command_map.dll
├── device_usb.dll
└── xvf_host.exe
```

**Linux**

```text
host_control/linux_x86_64/
├── libcommand_map.so
├── libdevice_usb.so
└── xvf_host
```

**macOS**

```text
host_control/mac_arm64/
├── libcommand_map.dylib
├── libdevice_usb.dylib
├── libusb-1.0.0.dylib
└── xvf_host
```

> **重要：** 将主机应用程序复制到另一台计算机时，请保持整个平台目录完整。可执行文件依赖于同一目录中的库。

<Tabs>
<TabItem value="windows" label="Windows">

**1. 连接 XVF3800**

使用 USB 将 reSpeaker XVF3800 连接到 Windows 电脑。

**2. 打开命令提示符或 PowerShell**

进入 Windows 主机应用程序目录：

```powershell
cd C:\path\to\reSpeaker_XVF3800_USB_4MIC_ARRAY\host_control\win32
```

**3. 检查主机应用程序**

运行：

```powershell
xvf_host.exe --help
```

如果应用程序运行正常，将显示帮助信息。

要显示所有可用的控制命令：

```powershell
xvf_host.exe --list-commands
```

`--list-commands` 选项显示主机应用程序支持的命令。

**4. 检查 XVF3800 连接**

运行：

```powershell
xvf_host.exe VERSION
```

连接成功后，应显示类似以下内容的输出：

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

固件版本取决于 XVF3800 上安装的固件。

`VERSION` 命令是验证 `xvf_host.exe` 能否与 XVF3800 通信的简便方法。

**5. 读取 GPI 值**

```powershell
xvf_host.exe GPI_READ_VALUES
```

**6. 读取 GPO 值**

```powershell
xvf_host.exe GPO_READ_VALUES
```

**7. 读取声源到达方向（DoA）**

```powershell
xvf_host.exe AEC_AZIMUTH_VALUES
```

返回的方位角值可用于确定检测到的声源方向。

**8. 列出可用命令**

要查看所有可用的 XVF3800 主机命令：

```powershell
xvf_host.exe --list-commands
```

然后可以使用以下方式执行任何受支持的命令：

```powershell
xvf_host.exe <COMMAND>
```

例如：

```powershell
xvf_host.exe VERSION
```

</TabItem>

<TabItem value="linux" label="Linux">

**1. 连接 XVF3800**

使用 USB 将 reSpeaker XVF3800 连接到 Linux 计算机。

**2. 进入 Linux 主机应用程序目录**

对于 x86-64 Linux 系统：

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/linux_x86_64
```

**3. 授予应用程序执行权限**

运行：

```bash
chmod +x xvf_host
```

**4. 检查主机应用程序**

运行：

```bash
./xvf_host --help
```

要显示所有可用的控制命令：

```bash
./xvf_host --list-commands
```

**5. 检查 XVF3800 连接**

运行：

```bash
./xvf_host VERSION
```

连接成功后，输出应类似于：

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

固件版本取决于 XVF3800 上安装的固件。

使用 `VERSION` 命令可以轻松验证 `xvf_host` 是否能够与 XVF3800 通信。

**6. 如果 USB 权限被拒绝**

如果应用程序因 Linux USB 权限问题无法访问 USB 设备，可以使用以下命令测试应用程序：

```bash
sudo ./xvf_host VERSION
```

如果命令使用 `sudo` 时可以运行，不使用时则无法运行，问题很可能与 Linux USB 设备权限或 udev 规则有关。

**7. 读取 GPI 值**

```bash
./xvf_host GPI_READ_VALUES
```

**8. 读取 GPO 值**

```bash
./xvf_host GPO_READ_VALUES
```

**9. 读取声源到达方向（DoA）**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**10. 列出可用命令**

```bash
./xvf_host --list-commands
```

然后可以使用以下方式执行受支持的命令：

```bash
./xvf_host <COMMAND>
```

例如：

```bash
./xvf_host VERSION
```

</TabItem>

<TabItem value="macos" label="macOS">

**1. 连接 XVF3800**

使用 USB 将 reSpeaker XVF3800 连接到 Mac。

**2. 进入 macOS 主机应用程序目录**

对于搭载 Apple Silicon 的 Mac：

```bash
cd ~/reSpeaker_XVF3800_USB_4MIC_ARRAY/host_control/mac_arm64
```

**3. 授予应用程序执行权限**

运行：

```bash
chmod +x xvf_host
```

**4. 检查主机应用程序**

运行：

```bash
./xvf_host --help
```

要显示所有可用的控制命令：

```bash
./xvf_host --list-commands
```

**5. 检查 XVF3800 连接**

运行：

```bash
./xvf_host VERSION
```

连接成功后，输出应类似于：

```text
Device (USB)::device_init() -- Found device VID: 10374 PID: 26 interface: 3
VERSION 2 0 10
```

固件版本取决于 XVF3800 上安装的固件。

**6. 读取 GPI 值**

```bash
./xvf_host GPI_READ_VALUES
```

**7. 读取 GPO 值**

```bash
./xvf_host GPO_READ_VALUES
```

**8. 读取声源到达方向（DoA）**

```bash
./xvf_host AEC_AZIMUTH_VALUES
```

**9. 列出可用命令**

```bash
./xvf_host --list-commands
```

</TabItem>
</Tabs>

### 常用命令

以下命令可用于 XVF3800 的基本测试：

| 命令              | 说明                        |
| -------------------- | ---------------------------------- |
| `--help`             | 显示主机应用程序帮助      |
| `--list-commands`    | 显示可用的 XVF3800 命令 |
| `VERSION`            | 读取 XVF3800 固件版本  |
| `GPI_READ_VALUES`    | 读取 GPI 值                    |
| `GPO_READ_VALUES`    | 读取 GPO 值                    |
| `AEC_AZIMUTH_VALUES` | 读取当前 DoA/方位角值 |


更多命令请参见[此处](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/tree/master/host_control)


## reSpeaker Console 应用程序

我们准备了一款桌面应用程序，用于控制和配置您的 reSpeaker 设备。

使用此应用程序，您可以：

- 连接 reSpeaker 设备
- 配置音频设置（噪声抑制、增益、AEC 和通道配置）
- 监测声源到达方向（DoA）和语音活动检测（VAD）
- 控制 LED 效果
- 调整设备参数

### 安装应用程序

从以下地址下载最新版本：

https://github.com/respeaker/respeaker-console/releases

| 平台 | 架构  | 软件包类型         |
| -------- | ------------- | -------------------- |
| Windows  | x64           | `.msi` / `.exe`      |
| macOS    | Apple Silicon | `.dmg` (aarch64)     |
| macOS    | Intel         | `.dmg` (x86_64)      |
| Linux    | x64           | `.deb` / `.AppImage` |

### Windows：设置 USB 驱动程序

首次使用应用程序之前，请使用 **Zadig** 安装 **WinUSB** 驱动程序。

**步骤 1：**下载并运行 **Zadig**。

**步骤 2：**选择 **Options → List All Devices**。

**步骤 3：**从设备列表中选择 **reSpeaker 3800** 或 **reSpeaker XVF3800 4-Mic Array**。

**步骤 4：**选择 **WinUSB** 作为驱动程序。

**步骤 5：**点击 **Install Driver**。

**步骤 6：**拔下设备并重新连接。

**步骤 7：**运行以下命令，验证是否检测到设备：

```bash
dfu-util -l
```

:::note
`dfu-util.exe` 已随应用程序附带，无需单独安装。
:::

### Linux：安装 dfu-util 并配置 USB 权限

安装 **dfu-util**：

```bash
sudo apt install dfu-util
```

访问 USB 还需要配置 **udev** 规则。

创建以下文件：

```text
/etc/udev/rules.d/99-respeaker.rules
```

添加以下行：

```text
SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
```

重新加载 udev 规则：

```bash
sudo udevadm control --reload-rules && sudo udevadm trigger
```

最后，断开设备并重新连接。

### macOS：安装 dfu-util

使用固件更新功能之前，请安装 **dfu-util**。

```bash
brew install dfu-util
```

### 使用应用程序

安装应用程序后，启动它以访问 **reSpeaker Console**。

下面依次介绍侧边栏的各个部分。

#### 设备连接

首先，连接您的 reSpeaker 设备。

1. 点击 **Scan Devices**。
2. 应用程序将列出所有检测到的设备。
3. 选择您的设备。
4. 点击 **Connect** 建立连接。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/scan.jpg" alt="Device Connection" width={800} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/connect.jpg" alt="Device Connection" width={800} height="auto"/></p>

#### 音频

**Audio** 选项卡可用于配置和优化音频处理流程。

您可以在此配置：

- 非平稳噪声抑制
- 平稳噪声抑制
- 自动增益控制（AGC）
- 声学回声消除（AEC）
- 输出通道配置
- 左右通道映射

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/audio.jpg" alt="Audio Tab" width={800} height="auto"/></p>

#### 监测

**Monitor** 选项卡可实时可视化麦克风处理情况。

您可以监测：

- 声源到达方向（DoA）
- 语音活动检测（VAD）
- 波束能量水平

这些指标可帮助您验证设备是否正确检测到语音。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/monitor.jpg" alt="Monitor Tab" width={800} height="auto"/></p>

#### LED 灯

**LEDs** 选项卡可用于自定义 LED 灯环。

可用功能包括：

- 呼吸灯效果
- 彩虹效果
- 环形效果
- 亮度调节
- 动画速度控制
- RGB 颜色选择

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/led.jpg" alt="LEDs Tab" width={800} height="auto"/></p>

#### 参数

**Parameters** 选项卡可用于访问所有可配置的设备参数。

设置按以下类别组织：

- 音频
- 声学回声消除（AEC）
- 后处理
- LED 灯 / GPIO
- 系统

您可以在此界面直接更新参数值。

每个参数都附有说明，帮助您了解其用途和建议的取值范围。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/app/parameters.jpg" alt="Parameters Tab" width={800} height="auto"/></p>

## 故障排除

### 扬声器输出的播放声音不够大？

如果 **reSpeaker XVF3800** 在 Linux 上的扬声器输出音量过低，您可能需要调整 XVF3800 声卡的 **ALSA 混音器音量**。请按照以下步骤提高输出音量。

**步骤 1：打开 ALSA 混音器**

1. 打开终端。
2. 输入以下命令并按 **Enter**：

   ```bash
   alsamixer
   ```

**步骤 2：选择 XVF3800 声卡**

1. 按 **F6** 打开声卡选择菜单。
2. 使用**上/下方向键**选中 **XVF3800** 声卡。
3. 按 **Enter** 确认选择。

**步骤 3：调整 PCM-1 音量**

1. 使用**左/右方向键**切换到 **PCM-1**。
2. 使用**上方向键**将音量提高至 **100%**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**步骤 4：保存 ALSA 设置**

1. 按 **ESC** 退出 `alsamixer`。
2. 拔下 XVF3800 之前，运行以下命令保存设置：

```bash
   sudo alsactl store
   ```

**步骤 5：其他选项（使用 PulseAudio）**

如果调整 ALSA 音量后仍无法清晰听到声音，请尝试安装 **PulseAudio Volume Control**，以进行更精细的音量调整：

```bash
sudo apt install pavucontrol -y
```

然后可以打开 **pavucontrol**，并根据需要将输出音量调至 100% 以上。

### 重新安装 USB 驱动程序后，我的 reSpeaker 无法录音和播放

在设备管理器中卸载与 reSpeaker 关联的所有驱动程序。这解决了该问题。

### 烧录固件后无法在 Windows 中用作音频设备？

打开开始菜单并输入 Device manager。找到相关的 reSpeaker XVF 3800 设备，右键单击并选择 Uninstall devices。之后，重新启动设备（拔下并重新插入 USB），Windows 将为其重新安装正确的声卡驱动程序。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### 如何在不损坏外壳的情况下将其打开？

可以用指甲轻轻撬起外壳边缘。盖子由三个卡扣固定。松开其中一个卡扣后，就可以比较容易地打开外壳。请小心操作，避免损坏卡扣或外壳。

### 为什么我的 reSpeaker XVF3800 未被识别为音频设备？

reSpeaker XVF3800 ESP32 版本出厂时默认烧录了 I2S 固件，因此连接到电脑时不会显示为 USB 音频设备。我们的 Bazaar 产品页面和官方文档中均提到了这一信息。

如果要将设备用作 **USB 音频设备**，需要重新烧录 USB 固件。请按照以下步骤操作：

1. **首先进入安全模式：**
   [安全模式说明](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_introduction/#安全模式)

2. **烧录 USB 固件：**
   [固件更新说明](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_introduction/#更新固件)

### 使用 XVF3800 六通道固件时，为什么某些通道没有声音？

烧录六通道固件后，可能需要通过系统的音频混音器控件启用原始麦克风通道。

在 Linux 上，首先检查声卡 ID：

```bash
arecord -l
```

例如，如果 XVF3800 显示为**声卡 1**，请启用采集通道并设置其音量：

```bash
amixer -c 1 cset numid=8 on,on,on,on,on,on
amixer -c 1 cset numid=10 60,60,60,60,60,60
```

根据需要调整音量值，然后保存设置：

```bash
sudo alsactl store 1
```

应用这些设置后，所有六个通道都应能采集到非零音频信号。

**Windows：**如果某些通道仍然没有声音，请尝试从**设备管理器**中卸载 XVF3800 设备驱动程序，然后拔下并重新连接设备。这样 Windows 就可以重新配置设备和驱动程序。

## 如何使用 I2C 命令通过 XIAO ESP32S3 控制 reSpeaker XVF3800 USB 麦克风阵列？

我们提供了详细的 I2C 命令列表和代码示例。请参阅[使用 I2C 命令通过 XIAO ESP32S3 控制 reSpeaker XVF3800 USB 麦克风阵列](/cn/respeaker_xvf_3800_i2c_list)一节。

## 资源

- [reSpeaker XVF3800 二维文件](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf3800_2d_mechanical_drawing.pdf)
- [reSpeaker XVF3800 三维文件](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/respeaker_mic_array_xvf3800_1_with-xiao-0820.stp)
- [reSpeaker XVF3800 外壳上盖三维文件](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-up.stp)
- [reSpeaker XVF3800 外壳下盖三维文件](https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/3d/1-down.stp)

## 参考资料

- [XMOS XVF3800 芯片数据手册](https://www.xmos.com/documentation/XM-014888-PC/html/)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时拥有尽可能顺畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
