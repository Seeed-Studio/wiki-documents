---
description: reSpeaker Flex 是一款功能强大的模块化语音系统，搭载 XMOS XVF3800，配备可互换的环形和线性四麦克风阵列，可实现精准的 360° 或定向音频采集，非常适合机器人和智能设备。
title: reSpeaker Flex 入门指南
keywords:
  - reSpeaker flex
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg
slug: /respeaker_flex_introduction
sku: 100005504,100099135,100070894,100026178
last_update:
  date: 03/26/2026
  author: Kasun Thushara
createdAt: '2026-03-26'
updatedAt: '2026-11-03'
url: https://wiki.seeedstudio.com/cn/respeaker_flex_introduction/
---
# reSpeaker Flex 入门指南

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex-banner.jpg" alt="pir" width={800} height="auto" /></p>

reSpeaker Flex 是一款基于 XMOS XVF3800 处理器的模块化分体式语音处理系统，专为机器人和智能交互终端设计。与传统的一体式麦克风阵列不同，Flex 将核心处理板与麦克风阵列板分离，两者通过柔性 FPC 排线连接，使阵列能够嵌入产品外壳内的任意位置，而处理电路则可放置在其他位置。
该系统支持两种可互换的麦克风阵列配置：用于 360° 全向采集的**环形四麦克风阵列**，以及用于前方定向拾音并抑制后方声音的**线性四麦克风阵列**。两种阵列板均通过标准化的 24 针 FPC 接口连接至同一块核心板，系统可在 USB（UAC 2.0 即插即用）或 I2S 模式下运行，以便嵌入式集成。还可在核心板上焊接可选的 XIAO ESP32S3 模块，以实现无线连接和扩展控制。

### 环形麦克风系列

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 环形版 </th>
    <th>reSpeaker Flex XVF3800 环形版，搭载 XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Circular-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Circular-4-p-6737.html" target="_blank">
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

### 线性麦克风系列

<table align="center">
  <tr>
    <th>reSpeaker Flex XVF3800 线性版</th>
    <th>reSpeaker Flex XVF3800 线性版，搭载 XIAO ESP32S3</th>

  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4.jpg" style={{width:500, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeakerFlexXVF3800Linear-4withXIAOESP32S3.jpg" style={{width:500, height:'auto'}}/></div></td>

  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-p-6738.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
      </a>
    </div></td>
    <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
      <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-Flex-XVF3800-Linear-4-with-XIAO-ESP32S3-p-6736.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
      </a>
    </div></td>
        <td><div class="get_one_now_container" style={{textAlign: 'center'}}>

    </div></td>
  </tr>
</table>

## 特性

- **分体式模块化设计**：核心板与麦克风阵列板在物理上分离，通过 FPC 排线连接，可灵活放置在任何产品机壳内

- **多种麦克风配置可选**：使用同一块核心板，即可在环形四麦克风阵列（360° 拾音，间距 44 mm）和线性四麦克风阵列（180° 前向指向性，间距 33 mm）之间切换

- **XMOS XVF3800 音频处理**：提供完整的 AEC、AGC、DoA、多通道波束成形、VAD、噪声抑制和去混响功能

- **双运行模式**：USB UAC 2.0 支持与电脑和单板计算机即插即用；I2S 模式支持直接嵌入式集成

- **双 USB 连接**：USB-C 端口和 PH2.0 锁扣端口均支持 UAC 2.0 音频和 DFU 固件升级

- **支持 XIAO ESP32S3（可选）**：焊接模块可增加 Wi-Fi/蓝牙功能，I2S 和 I2C 总线直接连接至 XVF3800，实现无线控制和音频转发

- **灵活的固件选择**：提供两种 USB 固件版本（2 通道和 6 通道）及 I2S 固件，支持通过 dfu-util 进行 DFU 升级，并在断电重启后保留配置

- **Python SDK**：可通过 Python 调整录音格式、音量、算法参数和通道路由

- **板载扬声器功放**：支持通过 JST 连接器驱动 10W、4 欧姆扬声器，并提供 3.5mm AUX 耳机输出

:::note
当 3.5mm 音频插孔和扬声器同时连接时，声音仅通过 3.5mm 音频插孔播放
:::

## 主要组件

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/main_noxiao.jpg" alt="pir" width={800} height="auto" /></p>

### 核心板

| 组件 / 功能 | 描述 |
|--------------------|------------|
| **主音频处理器** | XMOS XVF3800（固件 v3.2.1），处理所有音频 DSP 功能，包括 AEC、波束成形、DoA 和噪声抑制 |
| **音频编解码器** | TLV320AIC3104，负责音频转换和 DAC 输出 |
| **功放** |TPA3139D2  ，D 类功放 |
| **FPC 麦克风阵列接口** | 带锁扣的 24 针 FPC 连接器，支持最多 8 个麦克风的阵列，并提供 2 条 GPIO 线路 |
| **USB-C 端口** | 提供 UAC 2.0 音频、DFU 固件升级和供电 |
| **PH2.0 端口** | 带锁扣的连接器；提供与 USB-C 端口相同的 UAC 2.0 音频和 DFU 支持 |
| **3.5 mm AUX 插孔** | 由板载 DAC 驱动的侧向耳机输出 |
| **扬声器 JST 连接器** | 直立式连接器，可驱动最大 10W、4Ω 的扬声器；预留焊盘用于扬声器硬接线 |
| **外部电源端子** | 为整个系统提供 12V 电源，并支持 10W 扬声器负载（P1 优先） |
| **RST 按钮** | 对 XVF3800 执行硬件复位 |
| **SafeMode（启动）按钮** | 上电时按住可进入安全模式，以恢复固件 |
| **PWR LED** | 绿色电源指示灯 |
| **调试焊盘** | 为 XMOS XTAG4 预留的焊盘（出厂时未焊接） |
| **XMOS 3800 IO 排针** | 引出的排针/焊盘，包括 I2C、I2S、5V/GND、扬声器引脚及 XVF3800 的其余 IO |
| **安装孔** | 4 × M3 安装孔 |
| **XIAO ESP32S3** | 使用 XIAO ESP32S3 作为主设备时，支持将其焊接在板上 |
| **XIAO ESP32S3 GPIO** | 剩余 GPIO 可用于 IO 和外设扩展 |

### 环形阵列板

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_doa.jpg" alt="pir" width={800} height="auto" /></p>

| 组件 / 功能 | 描述 |
|--------------------|------------|
| **麦克风** | 4 个 PDM MEMS 麦克风呈环形排列，间距为 44 mm |
| **拾音模式** | 360° 全向音频采集 |
| **接口** | 用于连接核心板的 FPC 连接器 |
| **安装** | 3 × M3 安装孔，用于固定至外壳或机壳 |

### 线性阵列板

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/flex_linear.jpg" alt="pir" width={800} height="auto" /></p>

| 组件 / 功能 | 描述 |
|--------------------|------------|
| **麦克风** | 4 个 PDM MEMS 麦克风呈线性排列，间距为 33 mm |
| **接口** | FPC 连接器；排线可从侧面或背面走线 |
| **安装** | 2 × M3 安装孔 |




### XIAO ESP32S3 支持

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/xiao_esp32s3.png" alt="pir" width={700} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/header_pinout.jpg" alt="pir" width={800} height="auto" /></p>

reSpeaker Flex 核心板包含专用焊盘，可焊接 Seeed Studio XIAO ESP32S3 模块，在 XVF3800 音频处理功能的基础上增加 Wi-Fi 和蓝牙连接。包含 XIAO 的 SKU（-C4-1 和 -L4-1）出厂时已预装该模块；基础 SKU（-C4-0 和 -L4-0）则未安装该模块。
安装 XIAO 后，它与 XVF3800 之间具有以下连接：

- **I2S 总线** — 双总线（播放和录音）共享 BCLK、MCLK 和 LRCLK，用于双向音频流传输
- **I2C 总线** — 用于从 XIAO 读取和写入 XVF3800 配置参数
- **RST 线路** — XIAO 可通过专用 IO 引脚对 XVF3800 执行硬件复位
- **剩余 XIAO IO** — 引出至带标签的排针/焊盘，供用户扩展

### 排针

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_2.jpg" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/pinheader_1.png" alt="pir" width={600} height="auto" /></p>

### 24 针 FPC 排线

FPC 麦克风阵列接口是一个带锁扣的 24 针、0.5mm 间距连接器，包装盒内附带的 20cm FPC 排线与该连接器匹配。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/24_fpc_cable.png" alt="pir" width={600} height="auto" /></p>

| 引脚 | 信号名称 | 类型 | 功能描述 | 备注 |
|-----|------------|------|----------------------|-------|
| 1 | MIC_VDD | 电源 | 麦克风电源 | 3.3V 供电 |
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

### 硬件准备

- USB Type-C 数据线
- 主机或 Raspberry Pi

### 软件准备

### 开箱使用

:::note
为确保最佳拾音性能和音频算法正常运行，请确保设备背面的麦克风端口（麦克风入口 / 拾音孔）朝向声源。麦克风端口位于印有 Seeed Studio 标志的一侧。 
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/array_mic_inlet.jpg" alt="pir" width={800} height="auto" /></p>
:::

#### 复位

按下复位（RST）按钮可对 reSpeaker Flex 执行硬件复位，重启芯片并从头重新初始化系统，效果与完全断电重启相同。

#### 扬声器连接

reSpeaker Flex 提供两个音频输出接口：

- **JST 扬声器接口：**用于连接无源扬声器。
- **3.5mm 音频输出：**用于连接耳机或有源扬声器。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/speaker-connection .jpg" alt="pir" width={600} height="auto" /></p>

:::note

**如何使用声学回声消除（AEC）**

要使用 AEC，建议将扬声器连接到板载 JST 扬声器接口或 3.5mm 音频输出接口。根据所用固件，通过 USB 或 I2S 将播放音频发送至 reSpeaker Flex。

在此配置下，reSpeaker Flex 将播放音频用作 AEC 参考信号，以减少麦克风拾取的声学回声。**无需额外连接参考信号。**

:::

#### FPC 连接

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-orientation.png" alt="pir" width={600} height="auto" /></p>

连接 FPC 排线前，请先辨认触点面和补强板面。将排线插入麦克风接口时，确保裸露的触点朝向接口内部的金属触点，补强板面朝外。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/fpc-cable-connection.png" alt="pir" width={600} height="auto" /></p>

连接 FPC 排线时，请先断开电源。轻轻抬起麦克风接口上的锁扣，按正确方向插入排线，确保完全插入后再合上锁扣。

断开 FPC 排线时，请先断开电源。轻轻抬起麦克风接口上的锁扣。锁扣完全打开后，小心地将排线笔直拔出，切勿用力过猛。

:::note

为防止损坏 FPC 排线或接口，请遵守以下注意事项：
- **避免过度弯折**：避免急弯、反复折叠或过度拉扯 FPC 排线，尤其是在接口附近。
- **小心操作锁扣**：插入或拔出排线前，务必先打开锁扣。锁扣关闭时，切勿强行插入或拔出排线。

:::

#### 安全模式

**安全模式**是 **reSpeaker Flex** 上的一种特殊恢复模式，可通过 **USB DFU** 或 I2C 为 **ESP32** 等设备烧录固件。

如果之前烧录了 **I2S 固件**并希望切换回 **USB 固件**，可以进入**安全模式**，使用 **USB DFU** 重新烧录 USB 固件。

:::note

- USB 固件
  - 仅支持 USB DFU。
  - 可以通过 USB 连接更新设备。
  - 不支持 I2C DFU。
- I2S 固件
  - 支持 I2C DFU。
  - 允许通过 I2C 接口更新固件。
  - 不支持 USB DFU。
- 安全模式固件
  - 存储在出厂分区中。
  - 同时支持 USB DFU 和 I2C DFU。
  - 这是最灵活的恢复固件。

:::

**在以下情况下使用安全模式**

- 固件**无法正常工作**（例如，**无法检测到 USB**）。
- 需要**重新烧录新固件**，但当前固件**没有响应**。
- **意外烧录了错误的固件**，希望恢复设备。

 **如何进入安全模式**

- **完全关闭**设备电源。
- **按住启动按钮**。
- 按住**启动按钮的同时，重新接通电源。**
使用 DFU util 命令行工具检查 DFU 分区；有关详细信息，请参阅下方的**安装 DFU Util** 部分。

### 更新固件

官方 GitHub 仓库提供三个固件版本。您可以根据应用需求选择并烧录合适的固件。有关更多详情和下载，请访问 GitHub [链接](https://github.com/respeaker/reSpeaker_Flex)

:::note
请注意，您需要下载整个仓库。
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="USB" label="USB">

USB 固件适用于通过 USB 硬件接口通信的主机操作系统，例如 **Windows、Linux 和 macOS**。
您可以通过此链接查看这些固件文件

| 固件                         | 声道数 | 备注                                                   |
|----------------------------------|----------|---------------------------------------------------------|
| respeaker_flex_ua-io16-6ch-cir.bin | 6 声道 | 16 kHz，使用环形麦克风阵列的 6 声道             |
| respeaker_flex_ua-io16-6ch-lin.bin | 6 声道 | 16 kHz，使用线性麦克风阵列的 6 声道               |
| respeaker_flex_ua-io16-cir.bin     | 2 声道 | 16 kHz，使用环形麦克风阵列的 2 声道输出          |
| respeaker_flex_ua-io16-lin.bin     | 2 声道 | 16 kHz，使用线性麦克风阵列的 2 声道输出            |
| respeaker_flex_ua-io48-cir.bin     | 2 声道 | 48 kHz，使用环形麦克风阵列的 2 声道输出          |
| respeaker_flex_ua-io48-lin.bin     | 2 声道 | 48 kHz，使用线性麦克风阵列的 2 声道输出            |

通过 USB 数据线将 reSpeaker Flex 连接到电脑。请注意，烧录 XMOS 固件时需要使用 XMOS USB-C 接口（靠近 RST 按钮）。

</TabItem>

 <TabItem value="I2S" label="I2S">

I2S 固件适用于设备连接到 XIAO ESP32S3 等微控制器主机的场景。在此配置下，语音数据通过 I2S 协议传输。固件文件 **respeaker_xvf3800_i2s_dfu_firmware_v1.0.x.bin** 可在此处获取。该固件支持 2 声道音频，位深为 32 位，采样率为 16 kHz。

| 固件                                      | 声道数 | 备注                                                     |
|-----------------------------------------------|----------|-----------------------------------------------------------|
| respeaker_flex_inthost-lr16-cir-i2c.bin      | 2 声道 | 16 kHz，立体声输出，环形麦克风阵列   |
| respeaker_flex_inthost-lr16-lin-i2c.bin      | 2 声道 | 16 kHz，立体声输出，线性麦克风阵列|
| respeaker_flex_inthost-lr48-cir-i2c.bin      | 2 声道 | 48 kHz，立体声输出，环形麦克风阵列|
| respeaker_flex_inthost-lr48-lin-i2c.bin      | 2 声道 | 48 kHz，立体声输出，线性麦克风阵列|

通过 USB 数据线将 reSpeaker Flex 连接到电脑。请注意，烧录 XMOS 固件时需要使用 XMOS USB-C 接口（靠近 RST 按钮）。

</TabItem>
</Tabs>

### 安装 DFU Util

`dfu-util` 是一个通过 USB 升级设备固件的命令行工具。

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

- 连接 reSpeaker Flex 并检查设备是否被检测到：

```bash
dfu-util -l
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/image2.png" alt="pir" width={600} height="auto"/></p>

> 如果出现：  
> `Cannot open DFU device 2886:001a ... (LIBUSB_ERROR_NOT_SUPPORTED)`  
> 请继续执行下方的驱动程序安装步骤。

- 安装 [Zadig](https://zadig.akeo.ie/)  
  - 打开 Zadig → `Options > List All Devices`  
  - 选择 `reSpeaker XVF3800 Flex`  
  - 安装 **WinUSB** 驱动程序  
  - 断电后重新启动设备  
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

### 烧录固件

从 GitHub 下载完整的固件仓库：reSpeaker Flex XVF 3800

- 运行以下命令烧录固件

  - dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

- 在 Linux 上，使用 sudo 运行

  - sudo dfu-util -R -e -a 1 -D /path/to/dfu_firmware.bin

## 使用 USB 固件录音和播放

<Tabs>
<TabItem value="windows" label="Windows">

### 设置 Audacity（Windows）

1. 打开 **Audacity**
2. 前往 **Audio Setup > Audio Settings**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting.png" alt="pir" width={600} height="auto" /></p>

3. 设置：
   - **Host**：`Windows WASAPI`
   - **Recording Device**：`reSpeaker XVF3800 Flex`
   - **Channels**：`2 (Stereo)`
   - **Sample Rate**：`16000 Hz`（**Project** 和 **Default Sample Rate** 均设置为此值）
   - **Sample Format**：`16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/audacity_setting_2.png" alt="pir" width={600} height="auto" /></p>

1. 点击 **OK**
2. 准备就绪，开始录音！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/windw3.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="macos" label="macOS">

### 设置 Audacity（macOS）

1. 打开 **Audacity**
2. 前往 **Audio Setup**，将 **Recording Device** 选择为 **reSpeaker 3800 Flex**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac1.png" alt="pir" width={600} height="auto"/></p>
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac2.png" alt="pir" width={600} height="auto"/></p>

3. 前往 **Audio Setting**，进行以下设置：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac3.png" alt="pir" width={600} height="auto"/></p>

- **Recording Device**：`reSpeaker 3800 Flex`
- **Channels**：`2 (Stereo)`
- **Sample Rate**：`16000 Hz`（**Project** 和 **Default Sample Rate** 均设置为此值）
- **Sample Format**：`16-bit`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac4.png" alt="pir" width={600} height="auto"/></p>

4. 点击 **OK**
5. 准备就绪，可以录音！

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mac5.png" alt="pir" width={600} height="auto"/></p>

</TabItem>

<TabItem value="linux" label="Raspberry Pi / Linux">

### 在 Raspberry Pi 上录音（命令行）

1. **查找声卡编号**：

```bash
arecord -l
```

输出示例：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/arecord.png" alt="pir" width={600} height="auto"/></p>

 在此示例中，**声卡编号为 3**

---

2. **录制音频（5 秒）**：

```bash
arecord -D plughw:3,0 -c 2 -r 16000 -f S16_LE -d 5 output.wav
```

 将 `3` 替换为实际的声卡编号

---

3. **在 ALSA 中调整 reSpeaker XVF3800 的音量**

```bash
alsamixer
```

在 alsamixer 中，使用左右方向键导航到正确的声音设备。使用向上方向键增大音量。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_flex/alsa.png" alt="pir" width={600} height="auto"/></p>

4. **播放**：

```bash
aplay -D plughw:3,0 output.wav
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
  - 选择正确的 Recording Device（例如 reSpeaker XVF3800 Flex）。
  - 选择合适的 Playback Device（例如 reSpeaker XVF3800 Flex）。
  - 确保将 Host 设置为 ALSA，以获得与 Raspberry Pi 的最佳兼容性。
- 点击 OK 应用设置。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy.PNG" alt="pir" width={600} height="auto"/></p>

4. **录制和播放音频**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/raspberry-audiopy-3.PNG" alt="pir" width={600} height="auto"/></p>

</TabItem>
</Tabs>

## 如何调节参数？

通过调节参数，用户可以配置内置音频算法的参数，并直接与 XMOS 芯片通信。

系统提供了专用的 Python 控制接口，用于参数配置和设备交互。


[**Python 控制目录**](https://github.com/respeaker/reSpeaker_Flex/tree/main/python_control)

使用提供的 Python 脚本，您可以：

* 配置内置音频算法参数
* 获取 DoA（声源到达方向）数据
* 获取 VAD（语音活动检测）数据
* 控制板载 LED
* 控制语音处理流程
* 直接与 XMOS 设备通信

**系统要求**

使用 Python 控制接口需要以下依赖项：

* Python 3.6 或更高版本
* `pyusb` Python 库
* `libusb` 系统库


### 安装与依赖项

使用以下命令安装所需的 Python 依赖项：

```bash
pip install pyusb
```

根据操作系统的不同，您可能还需要单独安装 `libusb` 软件包。

---

### 使用方法

**基本语法**

```bash
python xvf_host.py [options] command [value(s)...]
```

---

**命令选项**

| 选项         | 说明                                           |
| -------------- | ----------------------------------------------------- |
| `-l`, `--list` | 列出所有支持的命令及其详细信息 |
| `--vid`        | 设置 USB 厂商 ID（默认值：`0x2886`）                 |
| `--pid`        | 设置 USB 产品 ID（默认值：`0x001A`）                |
| `--values`     | 为写入命令提供值（可选）          |

---

### 使用示例

**1. 列出所有可用命令**

```bash
python xvf_host.py --list
```

显示所有支持的命令及其说明。

---

**2. 读取固件版本信息**

```bash
python xvf_host.py VERSION
```

从设备读取并显示当前固件版本信息。

---

**3. 读取 DOA（声源到达方向）值**

```bash
python xvf_host.py DOA_VALUE
```

获取麦克风阵列检测到的当前声源到达方向（DOA）值。

## 故障排除

### 扬声器输出的播放声音不够大？

如果 **reSpeaker Flex** 在 Linux 上的扬声器输出音量过低，您可能需要调整 XVF3800 声卡的 **ALSA 混音器音量**。请按照以下步骤增大输出音量。

**步骤 1：打开 ALSA 混音器**

1. 打开终端。
2. 输入以下命令并按 **Enter**：

   ```bash
   alsamixer
   ```

**步骤 2：选择 XVF3800 Flex 声卡**

1. 按 **F6** 打开声卡选择菜单。
2. 使用**上下方向键**选中 **XVF3800 Flex** 声卡。
3. 按 **Enter** 确认选择。

**步骤 3：调整 PCM-1 音量**

1. 使用**左右方向键**导航到 **PCM-1**。
2. 使用**向上方向键**将音量增大至 **100%**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/alexa.png" alt="pir" width={600} height="auto"/></p>

**步骤 4：保存 ALSA 设置**

1. 按 **ESC** 退出 `alsamixer`。
2. 拔下 reSpeaker Flex 之前，运行以下命令保存设置：

```bash
   sudo alsactl store
   ```

**步骤 5：其他选项（使用 PulseAudio）**

如果调整 ALSA 音量后仍然听不清声音，请尝试安装 **PulseAudio 音量控制**，以进行更精细的音量调整：

```bash
sudo apt install pavucontrol -y
```

然后可以打开 **pavucontrol**，并在需要时将输出音量提高到 100% 以上。

### 烧录固件后无法在 Windows 中用作声音设备？

打开开始菜单并输入 Device manager。找到相关的 reSpeaker Flex 设备，右键点击并选择 Uninstall devices。之后，重新连接设备（拔下并重新插入 USB），Windows 将为其重新安装正确的声卡驱动程序。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker_xvf_3800_dfu.png" alt="pir" width={600} height="auto"/></p>

### reSpeaker Flex 通过 USB 连接到电脑时，可以使用 12V 供电吗？

可以。reSpeaker Flex 支持同时使用 12V 直流电源输入和 USB-C 连接电脑。12V 输入为设备供电，而 USB-C 提供 USB 音频（UAC）和控制接口。

我们使用连接到 12V 输入端子的 12V/2A 电源和连接到电脑的 USB-C 线缆测试了此配置。我们成功通过连接到 reSpeaker Flex 的单声道封闭式扬声器（4Ω，5W）播放了音乐。

### 如果通过端子提供 12V 电源，并且仅使用 USB 传输数据（UAC + 控制），USB 枚举时仍需要 VBUS（5V）吗？

 不需要。当 reSpeaker Flex 通过 12V 输入端子供电时，USB 枚举不需要 VBUS（5V）。您可以在使用 12V 为设备供电的同时，通过 USB 将其连接到电脑，以使用 UAC 音频和控制功能。

## 资源

- [reSpeaker Flex XVF3800 圆形二维文件](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_2d.dxf)
- [reSpeaker Flex XVF3800 线性二维文件](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear_2d.dxf)
- [reSpeaker Flex XVF3800 核心板二维文件](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate_2d.dxf)
- [reSpeaker Flex XVF3800 圆形三维文件](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_circular_260210.step)
- [reSpeaker Flex XVF3800 线性三维文件](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_linear.step)
- [reSpeaker Flex XVF3800 核心板三维文件](https://files.seeedstudio.com/wiki/reSpeaker_flex/reSpeaker_xvf3800_flex_Separate.step)



## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
