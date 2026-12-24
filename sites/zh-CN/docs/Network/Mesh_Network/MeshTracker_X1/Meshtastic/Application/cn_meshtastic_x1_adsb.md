---
description: 使用 SenseCAP MeshTracker X1 接收 1090 MHz ADS-B 广播，并通过蓝牙或 USB 串口在浏览器中追踪附近的飞机。
title: ADS-B 飞机追踪
keywords:
  - SenseCAP
  - MeshTracker X1
  - Meshtastic
  - LR2021
  - ADS-B
  - 飞机追踪
  - 1090 MHz
  - Web Bluetooth
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png
slug: /meshtastic_x1_adsb
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/23/2026
  author: Michelle Huang
createdAt: 2026-12-24T00:00:00.000Z
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/cn/meshtastic_x1_adsb/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 使用 SenseCAP MeshTracker X1 追踪飞机

使用 SenseCAP MeshTracker X1 接收附近飞机的广播式自动相关监视（ADS-B）信号，并在浏览器中查看其呼号、高度、速度和位置。

## 工作原理

X1 的 LR2021 无线电在 1090 MHz 频率上接收下行格式 17（DF17）的 ADS-B 消息，并通过 BLE 或 USB 转发。浏览器会解码报告并绘制飞机位置。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/adsb-flow.svg" alt="Aircraft broadcast ADS-B signals at 1090 MHz to the X1, which sends reports to the dashboard over BLE or USB." width={900} height="auto" /></p>

X1 的两种模式共用一个无线电。ADS-B 接收期间，Meshtastic 消息传输会暂停。

:::caution
此显示界面仅供观察使用。报告可能存在延迟或不完整。切勿依赖它进行导航或避撞。
:::

## 烧录固件

[下载 X1 固件和仪表板](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.zip)并解压压缩包。如果已有 v2 固件，请跳至[进入 ADS-B 模式](#进入-ADS-B-模式)。

### 1. 进入 DFU 模式

断开 USB 连接。按住正面按钮，迅速将 USB 数据线连接到计算机，并持续按住按钮，直到 LED **白灯常亮**。松开按钮。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/dfu.webp" alt="Hold the X1 front button while connecting the USB cable" width={340} height="auto" /></p>

### 2. 复制 UF2 文件

查找名为 **X1** 的可移动驱动器。如果未出现，请尝试更换数据线并重复上述按钮操作。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/drive.png" alt="X1 removable drive in the computer's file manager" width={250} height="auto" /></p>

将 **X1-Meshtastic-ADSB-RX-v2.uf2** 复制到驱动器的根目录。复制完成前请保持数据线连接。X1 重启时，驱动器会消失。

## 进入 ADS-B 模式

使用正面按钮切换模式。如果烧录后错过了启动时的蓝灯，请等待 Meshtastic 启动，然后按五次按钮。

| X1 状态 | 按钮操作 | 结果 |
| --- | --- | --- |
| 启动时，蓝灯常亮（3 秒） | 按两次 | 启动 ADS-B |
| 启动时，蓝灯常亮（3 秒） | 等待 3 秒 | 启动 Meshtastic |
| Meshtastic | 快速按 5 次 | 重启并进入 ADS-B |
| ADS-B | 按住 2.2 秒，松开后等待 | 返回 Meshtastic |

在 ADS-B 模式下，蓝色 LED 呼吸闪烁表示 X1 正在监听。绿灯表示已收到有效报告。

## 首次接收飞机信号

### 寻找天空视野开阔的位置

将 X1 带到室外，远离屋顶、金属结构和高层建筑。实时查看时，请保持在 BLE 范围内，或使用 USB 数据线连接笔记本电脑。也可以让 X1 保持通电并持续监听，稍后再重新连接。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/Scanning.gif" alt="X1 scanning for ADS-B broadcasts" width={300} height="auto" /></p>

### 连接仪表板

在桌面版 Chrome 或 Edge 中，于独立的浏览器标签页打开 [v2 仪表板](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.html)，或打开解压后的仪表板文件。如果浏览器阻止访问本地设备，请使用在线仪表板。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/connect.png" alt="Disconnected dashboard with Bluetooth and USB Serial buttons" width={900} height="auto" /></p>

在下方选择连接方式。连接后，检查无线电是否处于接收模式（RX）。

<Tabs defaultValue="ble">
<TabItem value="ble" label="蓝牙">

1. 在计算机上启用蓝牙，然后点击仪表板中的 **Bluetooth**。
2. 在浏览器的设备选择器中选择 **X1-ADSB** 并确认。
3. 确认显示 **BLE A· Receiver online** 和 **RX**。如果只出现常用的网状网络设备，请重复进入 ADS-B 模式的操作。

</TabItem>
<TabItem value="usb" label="USB 串口">

1. 使用 USB 数据线连接 X1。关闭所有正在使用该端口的串口监视器或烧录工具。
2. 点击 **USB Serial**，选择 X1 串口并确认。
3. 确认显示 **USB A· Receiver online** 和 **RX**。如果 X1 显示为可移动驱动器，则它仍处于 DFU 模式。

</TabItem>
</Tabs>

### 检查 X1 的接收状态

无需返回计算机即可查看 LED。ADS-B 运行过程使用视觉反馈，不会触发蜂鸣器。

| LED | 含义 |
| --- | --- |
| 每 1.5 秒短暂闪烁一次蓝灯 | 正在等待本次会话中的第一条有效 DF17 报告。 |
| 绿灯常亮 | 最近 10 秒内收到过有效报告。 |
| 每两秒闪烁两次绿灯 | X1 在本次会话中此前收到过有效报告，但最近 10 秒内没有收到新的有效报告。 |
| 红灯常亮 | 无线电初始化失败。请在仪表板上查看错误代码和出错阶段。 |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/received.gif" alt="X1 after receiving a valid ADS-B report" width={800} height="auto" /></p>

### 验证第一条报告

首先确认显示 **Receiver online** 和 **RX**，它们分别表明数据链路和接收器状态正常。观察 **valid** 的数值是否增加。每架飞机的国际民用航空组织（ICAO）地址会以六位十六进制数字显示在 **Flight / ICAO** 下方。即使圆形显示区域为空，这也足以确认已接收到飞机信号。

选择一行以查看其最新详情。获得位置后，可在雷达上选择飞机以突出显示对应行。

:::tip
如果走出 BLE 范围，请保持 X1 通电，并从同一个浏览器标签页重新连接。X1 最多可重放最近五分钟内的 256 条报告。流量繁忙时，较早的报告可能更快被覆盖。重启会清除此内存。
:::

## 查看仪表板

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png" alt="The radar plots one aircraft while the list shows three aircraft with different fields available." width={900} height="auto" /></p>

### 计数为何不同

每架飞机会发送多条报告。一条报告即可将飞机添加到列表中，但雷达需要获得位置后才能绘制符号。

| 显示项 | 如何理解 |
| --- | --- |
| Valid / rejected | 接收器接受的 DF17 帧总数，以及读取失败或其他格式的总数。多条报告可能来自同一架飞机。 |
| ICAO since boot | 本次接收器会话中记录的不重复地址，最多 256 个。 |
| Decoded frames | 此页面处理的报告。  |
| Plotted | 已解码位置且位置数据不超过五分钟的飞机。位置数据可能早于最新消息。 |

### 设置雷达中心

- **Auto center** 使用第一个可用的飞机位置作为初始参考。显示区域中心的飞机可能距离你很远。要以接收器为中心显示，请选择 

- 如果计算机位于 X1 旁边，请选择 **Use my location**；或者展开 **Set receiver location**，以十进制度数输入 X1 的纬度和经度，然后点击 **Apply**。

绿色符号表示近期位置。灰色符号表示位置数据已超过 45 秒，或数据流已断开或停滞。

## 返回 Meshtastic

点击 **Disconnect**。按住 X1 按钮约 **2.2 秒**，直到设备重启，然后松开。等待三秒的蓝灯启动窗口结束，期间不要按按钮。使用 Meshtastic 应用重新连接。仅关闭浏览器会使接收器继续处于 ADS-B 模式。

要恢复标准固件，请按照 [X1 官方烧录指南](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/)操作。

## 自定义 ADS-B 接收器

下载 [v2 源码包](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2-source.zip)。下方固件路径均相对于其中的 `mesh/` 目录。浏览器代码位于 `X1-ADSB-v2/X1-ADSB-v2.html`。

<details>
<summary>更改 X1 进入接收器模式的方式</summary>

在 `src/input/ButtonThread.cpp` 中，多次按键处理程序使用 `case 5` 设置一次性启动标记并重启。在 `src/main.cpp` 中，启动代码调用 `src/X1Air.cpp` 中的 `x1AirBoot()`。此函数会读取并清除该标记，或检查启动期间是否按了两次按钮。要更改快捷操作，请在分支语句中选择一个未使用的按键次数，并保留标记和重置逻辑。请保留明确的返回网状网络模式的方式。

</details>

<details>
<summary>调整无线电检测和帧处理</summary>

在 `src/X1Air.cpp` 中，`configureAir()` 使用 LR2021 的 1090 MHz 通断键控（OOK）检测器，并通过反相曼彻斯特解码恢复两个半比特脉冲的位置。 

```cpp
float noise = r.getRSSI(false);
float threshold = (noise < -20 && noise > -150) ? noise + 10 : -85;
STEP(setOokDetectionThreshold(threshold));
```

要比较阈值，请以较小步长调整偏移量，并在可比较的时间段内记录有效报告和被拒绝的候选信号。保持循环冗余校验（CRC）和 DF17 过滤器启用。中断处理程序 `airIRQ()` 仅设置一个标志。主循环读取数据包，检查 `(data[0] >> 3) == 17`，并将其保存到环形缓冲区。不要在中断处理程序中执行耗时操作。

</details>

<details>
<summary>在自己的应用中读取 v2 数据流</summary>

`StreamState::service()` 发送以换行符分隔的文本。以 115200 波特率打开 USB 串口。对于 BLE，X1 模拟通用异步收发器（UART）。订阅 Nordic UART 服务的发送（TX）特征。

| BLE 项目 | 通用唯一标识符（UUID） |
| --- | --- |
| 服务 | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| TX 通知 | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` |

重新组装片段，直到收到换行符。BLE 数据块可能只有一条记录的一部分。以下示例展示了一行状态信息，后面跟着一条航空器报告。

```text
#V2,AE123456,98000,4,0,0,4,0,3,RX
!2,6000,8D40621D58C386435CC412
```

状态字段包括启动标识符（ID）、运行时间（毫秒）、复位标志、上次 BLE 断开连接的原因、无线电结果、有效计数、拒绝计数、唯一地址计数和无线电阶段。报告字段包括序列号、数据时长（毫秒）和 22 位十六进制数字。原始的三个校验字节已被移除。

参考仪表板脚本中的 `ingest()`，丢弃同一次启动会话中的重复序列，并从到达时间中减去报告的数据时长。当启动 ID 发生变化时，清除序列跟踪记录。

</details>

## 故障排除

<details>
<summary>接收器已上线，但我看不到任何航空器。</summary>

检查无线电阶段是否为 **RX**，以及运行时间是否持续增加。如果 LED 持续呈蓝色呼吸闪烁，请移至更开阔的位置并观察几分钟。接收效果取决于当地航空器流量、障碍物以及天线在 1090 MHz 频率下的响应。仅凭拒绝计数上升，无法确认收到有效的航空器报告。

</details>

<details>
<summary>浏览器找不到 X1-ADSB。</summary>

检查 LED，确认设备处于 ADS-B 模式。关闭其他客户端，启用蓝牙，然后在受支持的浏览器中直接打开仪表板。如果无法使用蓝牙设备选择器，请尝试使用 USB 串口。如果 LED 呈白色且出现 X1 驱动器，则表示开发板处于 DFU 模式。

</details>

<details>
<summary>LED 持续亮红灯。</summary>

在仪表板上检查无线电错误和阶段。使用确认完好的 USB 数据线重新连接，然后再次尝试进入 ADS-B 模式。这有助于区分连接中断和接收器重启。

</details>

## 资源

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
