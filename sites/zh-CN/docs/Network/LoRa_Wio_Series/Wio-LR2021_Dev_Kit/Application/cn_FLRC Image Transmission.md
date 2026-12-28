---
description: 在两个 Wio-LR2021 Dev Kit 之间通过 913.76 MHz 的 FLRC 传输摄像头图像，在发送端运行人脸、手势和水表模型，并在浏览器中查看结果。
title: Wio-LR2021 Dev Kit FLRC 图像传输演示
keywords:
  - Wio-LR2021
  - LR2021
  - FLRC
  - 图像传输
  - 摄像头
  - 人脸检测器
  - 手势识别
  - 水表
  - ESP32-S3
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_flrc_image_transmission_demo
sku: 100038329
type: project
sidebar_position: 1
last_update:
  date: 11/19/2026
  author: David Du
createdAt: '2026-11-19'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/cn/wio_lr2021_dev_kit_flrc_image_transmission_demo/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit FLRC 图像传输演示

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

<div className="table-center">
  <table align="center">
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Wio-LR2021-Dev-Kit-p-7040.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  立即获取 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## 简介

只需两个 Wio-LR2021 Dev Kit 即可构建完整的无线摄像头链路。一个开发套件采集 `320 × 240` 图像帧，在 **ESP32-S3** 上运行小型检测模型，绘制检测结果，并将图像帧压缩为 JPEG。它以 2.6 Mbps 的速率通过 **FLRC** 发送 JPEG。第二个开发套件在 PSRAM 中重新组装图像，并通过网页提供图像。手机或笔记本电脑连接接收端的接入点后，即可在浏览器中查看图像，无需安装应用。显示的是一系列静态图像，而不是视频流。

该演示提供四种发送端固件。其中三种运行模型，分别用于**人脸检测**、**手势识别**和**水表读数**。第四种不进行推理，直接发送摄像头图像，作为链路性能的基准。每次烧录一种固件，因此同一套发送端硬件可以展示四种模式中的任意一种。

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/flrc_demo_summary.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
人脸固件是**人脸检测器**，而不是人脸识别系统。它会找到人脸并在其周围绘制边框，但不会识别人物身份，也不适合用于身份验证。
:::

### 你将构建的内容

- 一个**发送端**，用于采集图像、运行 Swift-YOLO 模型、绘制边框和标签，并通过 FLRC 发送标注后的 JPEG。
- 一个**接收端**，用于重新组装和校验图像，并通过 Wi-Fi 发布最新的完整图像帧。
- 一个位于 `192.168.4.1` 的**浏览器页面**，用于显示图像、已完成图像数量和当前帧率。

## 工作原理

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/flrc_demo_architecture.png" style={{width:1000, height:'auto'}} alt="Block diagram of the FLRC camera link: camera, ESP32-S3 inference and JPEG, LR2021 transmitter, FLRC burst, LR2021 receiver, PSRAM reassembly, SoftAP and browser"/>
</div>

### 发送端流程

发送端在一块开发板上运行整个处理流程：

1. Media HAT 上的 **GC2145** 摄像头采集一帧 `320 × 240 RGB565` 图像。
2. **ESP32-S3** 将图像帧调整为模型输入尺寸并运行推理。
3. 固件在图像帧上绘制每个检测结果，包括类别标签和置信度百分比。水表固件还会绘制每个数字的得分和一行 `READING:`。
4. 标注后的图像帧被压缩为 JPEG。
5. LR2021 将 JPEG 拆分为多个片段，添加图像 ID 和 CRC32，然后通过 FLRC 突发传输发送图像。

此固件版本中的摄像头和 JPEG 编码器是固定的。 

### 接收端流程

接收端不运行模型。它在相同的 FLRC 频率上监听，并通过 SPI DMA 将接收到的数据包移入 PSRAM。ESP32-S3 重新组装片段，检查大小和 CRC32，然后发布最新的完整图像。不完整的图像会被丢弃，而不会分部分显示。

ESP32-S3 还运行一个 `SoftAP` 和一个小型 HTTP 服务器。页面大约每 200 毫秒请求一次最新的 JPEG 和计数器数据，因此浏览器始终显示最新的完整图像帧。所有推理和绘制都在传输前完成；浏览器接收到的是处理完成的 JPEG。

### 为什么选择 FLRC

LoRa 以数据速率换取传输距离。FLRC 则相反：它以高速率进行短时突发传输，同时接受较短的传输距离。在 2.6 Mbps 的速率下，传输一张 320 × 240 的 JPEG 图像只需不到一秒的空中传输时间。这使得在 LoRa 级无线电设备上实现摄像头演示成为可能。

2.6 Mbps 指的是 FLRC 空中传输速率，而不是帧率。采集、推理、JPEG 编码、传输和重新组装都会增加耗时。[性能](#性能)部分展示了在视频片段中测得的接收端速率。

## 硬件准备

### 所需物品

| 物品 | 数量 | 备注 |
| --- | --- | --- |
| Wio-LR2021 Dev Kit | 2 | 一个作为发送端，一个作为接收端 |
| 带 GC2145 摄像头的 Media HAT | 1 | 仅安装在发送端 |
| 亚 GHz 天线 | 2 | 每块开发板各一根，连接标有 `SUB-1G` 的接口 |
| 2.4 GHz 天线 | 1 | 仅用于接收端；连接 ESP32-S3 的 2.4 GHz U.FL 接口，而不是 `LR-2.4G` SMA 接口 |
| USB-C 线缆 | 2 | 支持数据传输，不能是仅充电线缆 |
| USB 电源 | 2 | 5 V；使用电脑端口即可 |
| 手机或笔记本电脑 | 1 | 支持 2.4 GHz Wi-Fi |

### 步骤 1 — 安装天线

将亚 GHz 天线拧到每块开发板的 `SUB-1G` 接口上。仅用手拧紧。在接收端，将 2.4 GHz 天线连接到标有 `2.4G` 的 ESP32-S3 U.FL 接口。不要连接 `LR-2.4G` SMA 接口。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/install_antenna.jpg" style={{width:200, height:'auto'}}/>
</div>

:::caution
在天线接口未连接天线时进行发射可能会损坏功率放大器。请在任一开发板通电前安装天线。
:::

### 步骤 2 — 将摄像头 HAT 安装到发送端

将 Media HAT 上的两个 16 针插座与发送端的排针对齐，确保引脚 1 对准引脚 1。均匀按压两端。摄像头是 HAT 的一部分，因此无需单独的 FPC 排线。

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/connect_media_hat.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::caution
请勿在开发板通电时连接或拆卸摄像头 HAT。请先关闭开发板电源并拔下 USB-C 线缆。
:::

接收端无需安装摄像头 HAT。它需要亚 GHz 天线、2.4 GHz 天线和电源，但不需要摄像头。

### 步骤 3 — 标记设备角色

烧录前请为开发板贴上标签：

- **发送端：**摄像头 HAT、亚 GHz 天线，以及用于供电和烧录的 USB-C 线缆。
- **接收端：**亚 GHz 天线、连接到 ESP32-S3 U.FL 接口的 2.4 GHz 天线，以及连接电脑或充电器的 USB-C 线缆。

两块开发板外观相同，但固件不同。在背面贴上标签可以避免日后重新烧录。

### 步骤 4 — 为两块开发板供电

将 USB-C 线缆连接到两块开发板。接收端需要电源来运行接入点和网页服务器；发送端需要电源来运行摄像头和无线电模块。录制的演示使用 USB 供电。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/power_dev_kit.jpg" style={{width:600, height:'auto'}}/>
</div>

## 软件准备

下载**接收端**固件： 
 - [接收端固件](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-rx-260914-1522.bin)

下载**发送端**固件：
  - [人脸检测固件](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-face-detection-260914-1520.bin)
  - [手势检测固件](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-gesture-detection-260914-1525.bin)
  - [水表读数固件](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-digital-meter-water-260914-1523.bin)

### 烧录接收端

<Tabs groupId="flash-tool">
<TabItem value="esptool" label="esptool">

关闭所有正在使用该端口的串口终端，然后运行：

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-rx-260914-1522.bin
```

将 `<PORT>` 替换为开发板的端口：

| 系统 | 端口 |
| --- | --- |
| Windows | `COM5` 或设备管理器中显示的端口号 |
| macOS | `/dev/cu.usbmodem*` |
| Linux | `/dev/ttyACM0` |

</TabItem>
<TabItem value="gui" label="ESP 烧录下载工具">

1. 打开 **ESP Flash Download Tool** 并选择 **ESP32-S3**。
2. 添加 `flrc-rx-260914-1522.bin`。
3. 将下载地址设置为 `0x0`。
4. 选择端口并开始下载。
5. 工具完成后，按下开发板上的 **RESET** 按钮。

</TabItem>
</Tabs>

### 烧录发送端

使用一种发送端固件重复相同的步骤。先从人脸固件开始：

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-tx-face-detection-260914-1520.bin
```

要切换模式，请烧录另一种发送端固件。接收端保持不变。

:::caution
将合并后的镜像写入 `0x0`。不要使用分离构建中的引导加载程序或应用程序偏移地址。写入过程中不要拔下开发板。烧录会替换出厂固件。
:::

### 打开串口日志

两种固件均以 `115200` 波特率、`8 data bits`、`no parity` 和 `1 stop bit` 输出启动和状态消息。该端口使用 USB CDC，因此波特率仅为标称值。

- AI 发送端会输出模型名称、摄像头模式和 FLRC 设置。
- 接收端会输出接入点信息、图像计数器和所有被丢弃的图像信息。

## 运行演示

### 步骤 1 — 启动接收端

通过 USB-C 连接接收端，然后按一次 **RESET** 按钮。等待接入点出现。SSID 以 `Wio-LR2021-FLRC-RX-` 开头，以根据接收端 Wi-Fi MAC 地址生成的四个十六进制字符结尾。密码为 `12345678`。

如果网络未出现，请打开串口日志并查找接入点消息。检查是否已烧录接收端固件，以及 2.4 GHz 天线是否已连接到 ESP32-S3 U.FL 接口。确认开发板具有稳定的 5 V 电源。

### 步骤 2 — 连接浏览器设备

使用手机或笔记本电脑连接 `Wio-LR2021-FLRC-RX-xxxx` 网络。让设备保持连接此网络；该网络无需访问互联网。

在某些手机上，当接入点无法访问互联网时，移动数据会接管连接。测试时请关闭移动数据，或选择保持 Wi-Fi 连接的选项。

### 步骤 3 — 打开页面

打开浏览器并访问：

```
http://192.168.4.1
```

页面以黑色为背景，显示两行白色文字和最新图像。无需登录，也没有控制面板。

### 步骤 4 — 调整发射端朝向

为发射端供电，并将摄像头对准拍摄对象。第一张图像可能需要几秒钟才能显示。为获得最佳效果：

- 将拍摄对象保持在画面内，并保持适当距离。
- 使用均匀的照明。强烈的逆光或眩光会遮蔽拍摄对象。

## 页面显示内容

### 页面顶部信息

页面在图像上方显示两个计数值和一个速率：

```
Received frames: 174 (image 23)
FPS: 2.22
```

- **已接收帧数**统计接收端已完整接收的 JPEG 图像数量。
- **图像**是发射端分配的图像 ID。
- **FPS** 是接收端测得的端到端帧率。

帧数和图像 ID 是两个独立的值，无需一致。重置后它们可能不同。

### 人脸检测

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/face_detect.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

人脸检测固件会在检测到的人脸周围绘制洋红色边框，并显示包含 `face` 和置信度百分比的标签栏。标签栏位于边框的左上角。页面不会旋转图像帧；请按照所需的显示方向安装摄像头。

检测器不会识别人物身份。两个人都会显示相同的 `face` 标签。

### 手势识别

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/gesture_meter_recognition.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

手势识别固件会在手部周围绘制边框，并标记为 `paper`、`rock` 或 `scissors`。在这一帧中，模型针对同一个拳头返回了两个重叠的候选结果，因此发射端绘制了两个边框和两个标签。固件不会合并重复的候选结果。得分较高的候选结果更可靠。

每次只展示一只手，并将手指保持在画面内。避免使用杂乱的背景。该模型针对这三种手势进行训练，而非任意手部姿势。

### 水表读数

水表读数固件会在每个数字周围绘制边框，并在边框上方显示得分。它还会在图像底部添加一行黄色的 `READING:`。读数由检测到的数字组合而成。当水表倾斜或数字被部分遮挡时，读数可能随图像帧变化。

这是一种读数辅助工具，并非经过认证的水表读数设备。在将读数用于任何计费或报告流程之前，请对照水表核实。

### 原始摄像头基准

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/raw_camera.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

原始摄像头固件直接发送摄像头图像，不进行推理。这是演示中速度最快的模式，也是添加模型前检查链路的最佳方式。视频中显示的图像是倒置的；接收端按收到的原样显示 JPEG 图像，不会旋转。将摄像头正向安装即可获得正向画面。

## 性能

这些速率读取自演示视频中的接收端页面。它们是端到端速率，包含采集、推理、绘制、JPEG 编码、FLRC 传输和重组的全部过程。

| 发射端固件 | 设备端处理 | 观测速率 |
| --- | --- | --- |
| 原始摄像头 | 采集、JPEG、FLRC | 7.6–9.9 帧/秒，峰值 `11.27` 帧/秒 |
| 人脸检测 | 96 × 96 模型、绘制、JPEG、FLRC | 约 `2.2` 帧/秒 |
| 手势识别 | 192 × 192 模型、绘制、JPEG、FLRC | 约 `0.9` 帧/秒 |
| 水表读数 | 192 × 192 模型、绘制、JPEG、FLRC | 约 `0.8` 帧/秒 |

在此演示中，原始摄像头固件代表处理流程的速率上限，而非保证速率。AI 固件较慢，因为模型会对每一帧运行推理。192 × 192 模型也比 96 × 96 人脸模型耗时更长。2.6 Mbps 的 FLRC 速率不是帧率；图像大小和每帧处理时间是主要影响因素。

## 资源

### 固件

- 🗃️ [**Wio-LR2021 开发套件 FLRC 图像演示固件包**](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/FLRC_Image_Demo_Firmware_Set.zip)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
