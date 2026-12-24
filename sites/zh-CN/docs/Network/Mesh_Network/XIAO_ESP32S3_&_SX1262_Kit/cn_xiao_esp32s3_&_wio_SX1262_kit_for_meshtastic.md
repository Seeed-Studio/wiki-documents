---
description: 基于 XIAO ESP32S3 和 Wio-SX1262 套件的 Meshtastic
title: XIAO ESP32-S3 和 Wio-SX1262 套件入门指南
image: https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/2.png
slug: /xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic
sidebar_position: 1
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2024-10-09'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/cn/xiao_esp32s3_&_wio_SX1262_kit_for_meshtastic/
---


[Meshtastic®](https://meshtastic.org/) 是一个开源、离网、去中心化的网状网络，专为在价格实惠的低功耗设备上运行而构建。Seeed Studio 为爱好者和工业用户提供种类丰富、开箱即用的 Meshtastic 设备。XIAO ESP32S3 和 Wio-SX1262 套件是面向 Meshtastic 开发者和创客的灵活解决方案。
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-SX1262-with-XIAO-ESP32S3-p-5982.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 </font></span></strong>
    </a>
</div>

## 概述

![主图](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_kit_hero.jpg)

### 特性

- 多功能微控制器：ESP32-S3R8 双核 Xtensa LX7，主频高达 240 MHz，8 MB 闪存 + 8 MB PSRAM；支持 2.4 GHz Wi-Fi + BLE 5.0；支持 Arduino / MicroPython。
- 强大的 LoRa 功能：Semtech SX1262，862–930 MHz，通过 B2B（SPI）连接。
- 双无线连接：Wi-Fi + BLE + LoRa。
- 小巧紧凑：XIAO 外形尺寸，占板面积为 21 × 17.8 mm。
- 电源：USB-C 5 V；板载 3.7 V 锂离子电池充电管理。

### 规格

| 项目 | 参数 |
| ---- | ---- |
| MCU | ESP32-S3R8，双核 Xtensa LX7，主频高达 240 MHz |
| LoRa | Semtech SX1262，862–930 MHz |
| 无线连接 | 2.4 GHz Wi-Fi + 蓝牙 5.0 |
| 接口 | ESP32-S3：UART/I2C/SPI/GPIO + B2B；Wio-SX1262：SPI |
| 电源 | Type-C 5 V；BAT 标称 3.7 V 锂离子电池（满电 4.2 V）；充电电流请参阅 [XIAO ESP32-S3 Wiki](https://wiki.seeedstudio.com/cn/xiao_esp32s3_getting_started/) |
| 工作温度 | -20 °C ~ 65 °C |
| 尺寸 | 21 × 17.8 mm（XIAO 占板面积） |

### 引脚定义

请参阅[交互式引脚图](https://www.seeedstudio.com/xiao-series-page/playground/pinout/)、“连接 SX-1262”中的 B2B 引脚映射图，以及资源中的引脚定义表。

## 烧录固件

:::note
如果您在 **2024 年 10 月 24 日**之前购买了 XIAO ESP32S3 和 Wio-SX1262 套件，请按照本分步教程将固件烧录到设备上。2024 年 10 月 24 日及之后购买的套件出厂时已预烧录 Meshtastic 固件，开箱即可使用。此套件不支持 OTA（无线）更新。请通过 Meshtastic 网页烧录工具或串口烧录更新固件。
:::

**步骤 1**：首先，打开浏览器并访问 https://flasher.meshtastic.org/#，需要使用 Chrome 或 Edge 浏览器。

**步骤 2**：然后，使用合适的 USB 线缆将设备连接到电脑。如果未检测到设备，请拔下 USB 线缆，**按住 BOOT 按钮**，然后在按住 BOOT 的同时重新插入 USB 线缆。

**步骤 3**：按照以下说明执行后续烧录操作。将设备选择为 "**Seeed Xiao ESP32-S3**"，固件选择为**最新版本**，然后点击 "**Flash**"。如果要覆盖之前的固件，请记得勾选 "**Full Erase and Install**"。

:::caution
"Full Erase and Install" 会清除所有节点设置（信道、密钥、区域）。如果要保留配置，请先将其导出；仅在全新安装或排查故障时使用完全擦除。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/flashfirmware1.gif" style={{width:700, height:'auto'}}/></div>

## 软件概述

Meshtastic 提供多个平台的软件供用户选择，包括 Android 应用、Apple 应用和网页客户端。它还为开发者提供 Python CLI、Linux 原生软件和集成方法。

具体信息请参阅 [Meshtastic 官方网站](https://meshtastic.org/docs/software/)。

- [Android 应用](https://meshtastic.org/docs/category/android-app/)：Android 应用可从 F-Droid 软件仓库和 Google Play 商店获取。您可以通过蓝牙、Wi-Fi（处于同一网络时）或 USB On-The-Go（OTG）从 Android 手机连接到 Meshtastic 设备。
- [Apple 应用](https://meshtastic.org/docs/category/apple-apps/)：可从应用商店获取。默认情况下，适用于 iOS 的 Meshtastic 应用支持使用原生离线 Apple 地图。
- [网页客户端](https://meshtastic.org/docs/software/web-client/)：Meshtastic Web 是一个直接在浏览器中运行的 Meshtastic 客户端。
- [Python CLI](https://meshtastic.org/docs/software/python/cli/)：Python pip 软件包会安装一个名为 "meshtastic" 的命令行可执行程序，它以 JSON 格式显示通过网络发送的数据包，并让您查看 Meshtastic 设备的串口调试信息。
- [Linux 原生软件](https://meshtastic.org/docs/software/linux-native/)：借助 Portduino 框架，设备软件也可以在原生 Linux 机器上运行。
- [Meshtastic 集成](https://meshtastic.org/docs/software/integrations/)：Meshtastic 生态系统具有高度可扩展性，可以轻松与多种现有软件产品和项目集成。

## 设备连接

使用 Meshtastic 之前，需要先连接设备。有两种连接方法。第一种是使用扩展板，相关信息会显示在屏幕上，然后可以根据显示的信息在相应平台上进行配置。第二种是连接 XIAO 和 Wio-SX1262 模块，并使用串口工具获取节点 ID 和密码。

### 通过蓝牙连接（不使用扩展板）

**步骤 1**：通过 USB 或电池为设备供电。

**步骤 2**：打开 Meshtastic 应用，点击 "+" 扫描附近的设备。

**步骤 3**：选择名为 Meshtastic_xxxx 的设备（xxxx 为节点编号的后 4 位）。

**步骤 4**：输入蓝牙配对 PIN 码（默认为 123456）。

**步骤 5**：设置 LoRa 区域；设备将重启并加入网状网络。

### 设置 LoRa 区域

|**区域代码**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: |
|US|902.0–928.0|100|30|
|EU_868|869.4–869.65|10|27|

有关更全面的列表，请参阅[各国家和地区的 LoRa 区域](https://meshtastic.org/docs/configuration/region-by-country/)。

:::note
EU_868 遵循每小时 10% 的占空比限制（滚动 1 小时）；达到限制后，设备将停止发送。
:::

### 连接电池

XIAO ESP32S3 内置电源管理芯片，可以使用电池为 XIAO ESP32S3 独立供电，也可以通过 XIAO ESP32S3 的 USB 端口为电池充电。

如果要为 XIAO 连接电池，我们建议您购买带有 `protection circuit` 的合格可充电 `3.7V lithium` 电池。焊接电池时，请注意区分正负极。电源负极应位于靠近 USB 端口的一侧，电源正极应位于远离 USB 端口的一侧。

:::note
XIAO ESP32-S3 的电池检测线路上没有 GPIO，因此 Meshtastic 无法在此套件上测量电池电压或电量。使用 USB 供电时会显示 "Plugged in"；使用电池供电时，电量可能未知或不准确。（nRF52840 套件可以读取电池电压。）
:::



<div class="table-center">
<iframe width="730" height="420" src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/Xiao%20Esp32S3%20Battery%20Connection.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>


### 连接扩展板

烧录固件并下载 Meshtastic 应用后，扩展板是连接设备和实现其他应用的好工具，例如可以轻松添加 Grove 传感器和模块。

**步骤 1**：确保要连接的设备已开启并处于可被发现的状态，然后在手机上打开 Meshtastic 应用。

**步骤 2**：Meshtastic 应用右下角有一个 "+" 图标。点击该图标，让应用开始扫描附近可连接的设备。然后选择 OLED 显示屏上显示的对应设备 ID。

**步骤 3**：正确选择设备后，输入 OLED 显示屏上显示的代码。按下按钮可切换显示内容。

**按钮功能：**

- 按一次切换屏幕。
- 按两次进行广播。
- 按三次切换 GPS 模式。

**步骤 4**：设置 LoRa 区域，随后设备将重启。

**步骤 5**：重启完成后，可以在 Meshtastic 应用和 OLED 显示屏上查看设备状态。

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/dzqx32lBJso" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 串口工具

选择您喜欢的串口调试工具。以下示例在 macOS 上使用 Comtool；任何串口终端均可使用。选择**串口**连接，选择**对应的端口**，将波特率配置为 **115200**，并开启 **RTS 和 DTR**。打开连接后即可查看连接数据。
搜索 "**nodenum**" 以查找对应的节点 ID。默认**蓝牙配对 PIN 码为 123456**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/11.png" style={{width:700, height:'auto'}}/></div>

:::tip
节点编号的后四位是 Meshtastic 应用发现的设备编号。例如，"nodenum 0x9e20d02c" 在 Meshtastic 中显示为 "Meshtastic_d02c"。
:::


### 连接 SX-1262

SX-1262 可以通过 B2B 接口连接到 Xiao ESP32-S3。SX-1262 使用 SPI 与 Xiao ESP32-S3 通信。

下图显示了 XIAO ESP32S3 和 Wio-SX1262 之间的 B2B 引脚映射。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/ESP32-S3B2B%E5%BA%A7%E5%AD%90%E5%BC%95%E8%84%9A%E5%9B%BE.png" style={{width:700, height:'auto'}} alt="B2B pin mapping between XIAO ESP32S3 and Wio-SX1262"/>
</div>

首次使用前，请将随附的 IPEX FPC LoRa 天线连接到 Wio-SX1262 的 IPEX 接口。未连接天线时请勿发射信号。

:::warning
兼容 ESP32-S3 的 Wio-SX1262 仅随本套件销售。单独销售的 [Wio-SX1262 for XIAO](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) 使用 nRF52840 引脚配置，不兼容 ESP32-S3 Meshtastic/MeshCore 固件。
:::
## 与 Wio Tracker T1000-E 通信

**步骤 1**. 按照 [Wiki](https://wiki.seeedstudio.com/cn/sensecap_t1000_e/#入门指南-1) 连接 Wio Tracker T1000-E。

**步骤 2**. 确保以下设置与 XIAO ESP32S3 for Meshtastic 上的配置相同。

1. 设备激活和设置

- 确保两台设备均已开启且工作正常。
- 应启用设备的无线通信功能（如蓝牙、LoRa 等）。检查相关设置，确保其未被意外关闭或限制。

2. 距离和信号强度

- 两台设备之间的距离不能过远。使用随附的 2 dBi IPEX 天线时，在开阔、视距无遮挡的条件下，LoRa 的典型通信距离为 2–5 km。实际距离因环境、天线放置位置和无线电设置而异。

3. 网络设置

- 确保设备使用相同的网络模式或信道设置。可使用 Meshtastic 应用轻松将 'lora region' 和 'Modem preset' 设置为相同值。
- 相同信道：两台设备必须使用相同的信道（默认的 LongFast，或相同的信道名称和 PSK）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/12.png" style={{width:350, height:'auto'}}/></div>

**步骤 3**. 与 Wio Tracker T1000-E 通信

连接后，即可通过 Meshtastic 网络开始收发消息。消息可以是文本，也可能支持其他功能，具体取决于设备和应用的能力。您还可以监控网络活动，查看当前已连接且活跃的设备。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/3.gif" style={{width:350, height:'auto'}}/></div>

<div class="video-container">
<iframe class="youtube-video-r" src="https://www.youtube.com/embed/vJN_4A8s4z0" title="Configuring Wio-SX1262 with XIAO ESP32S3 kit as Meshtastic device" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## 传感器连接

在 Meshtastic 应用中，Wio-SX1262 与 XIAO ESP32S3 套件可支持多种传感器。与 XIAO 扩展板配合使用时，它可以支持众多 Grove 传感器，详情请查看[此处](https://github.com/meshtastic/firmware/blob/3f1c86f9535279fd17eaaab6e10a06f09915b7e4/src/detect/ScanI2C.h#L10)。此外，与 GNSS 扩展模块组合后，它可构成最小的具备 GPS 功能的 Meshtastic 模块之一。

### 温湿度传感器

<div class="table-center">
  <table align="center">
    <tr>
      <th>DHT20 温湿度传感器</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-Temperature-Humidity-Sensor/Tem-humidity-sensor1.jpg" style={{width:250, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-V2-0-DHT20-p-4967.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

**步骤 1**：连接 XIAO 扩展板的 Grove DHT20 传感器

**步骤 2**：在 Meshtastic 应用中，打开 Module Configuration → Telemetry 并启用 Environment Metrics。Grove DHT20（兼容 AHT20，I²C 地址为 0x38）会在启动时自动检测到。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/13.PNG" style={{width:350, height:'auto'}}/></div>

### GNSS 传感器（L76K）

[L76K GNSS Module for XIAO](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html) 可增加 GPS / 北斗 / GLONASS / QZSS 定位功能。

![堆叠](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/xiao_esp32s3_sx1262_l76k_stack.jpg)

**硬件准备**

1. 将母排针插座焊接到 L76K 模块上（如果尚未焊接）。
2. 将随附的有源 GNSS 天线连接到 L76K 的 U.FL 接口。
3. 将 L76K 与 XIAO ESP32-S3 + Wio-SX1262 套件堆叠连接，对齐引脚 1 / USB 的方向。

:::caution
请特别注意安装方向。切勿将 L76K 反向插入，否则可能烧毁模块或 XIAO。
:::

**启用 GPS**

4. 在 Meshtastic 应用 / 网页客户端中：Device configuration → Position → 将 GPS Mode 设置为 ENABLED（可选择设置 Update Interval）。

![位置](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_position_gps_enabled.jpg)

**验证位置**

5. 将设备放在室外或靠近窗户、能够清晰看到天空的位置；冷启动约需 30 秒；保持陶瓷天线朝上。
6. 在应用或网页客户端中查看上报的位置（Nodes → 节点 → Position，或 Map 视图）。

![节点](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_node_details.jpg)

![节点列表](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_nodes_list.jpg)

![地图](https://files.seeedstudio.com/wiki/XIAO_ESP32S3_for_Meshtastic_LoRa/meshtastic_webclient_map_position.jpg)

:::note
在 ESP32-S3 套件上，L76K 使用 UART（RX GPIO44 / TX GPIO43）。
:::

## 初始配置

:::note
有关更多详情，请参阅 [Meshtastic](https://meshtastic.org/docs)。
:::

### 无线电配置

Meshtastic 固件中有多个配置部分，这些部分被拆分开来，以便通过网状网络作为小型管理消息发送。

| 名称 | 描述 |
| ---- | ---- |
| [蓝牙](https://meshtastic.org/docs/configuration/radio/bluetooth/) | 蓝牙配置选项包括：启用、配对模式和固定 PIN。 |
| [信道](https://meshtastic.org/docs/configuration/radio/channels/) | 信道配置选项包括：索引、角色和设置。 |
| [设备](https://meshtastic.org/docs/configuration/radio/device/) | 设备配置选项包括：设备角色、串行输出、调试日志和恢复出厂设置。 |
| [显示](https://meshtastic.org/docs/configuration/radio/display/) | 显示配置选项包括：屏幕开启时长、自动轮播间隔、始终指向北方和 GPS 格式。 |
| [LoRa](https://meshtastic.org/docs/configuration/radio/lora/) | LoRa 配置选项包括：区域、调制解调器预设、最大跳数、发射功率、带宽、扩频因子、编码率、频率偏移、禁用发射和忽略传入数组。 |
| [网络](https://meshtastic.org/docs/configuration/radio/network/) | 网络配置选项包括：启用 WiFi、WiFi SSID、WiFi PSK、WiFi 模式和 NTP 服务器。 |
| [位置](https://meshtastic.org/docs/configuration/radio/position/) | 位置配置选项包括：启用 GPS、GPS 更新间隔、GPS 尝试时间、固定位置、智能广播、广播间隔和位置数据包标志。 |
| [电源](https://meshtastic.org/docs/configuration/radio/power/) | 电源配置选项包括：充电电流、省电、断电后关机、覆盖 ADC 倍率、蓝牙等待间隔、浅睡眠间隔和最短唤醒间隔。 |
| [用户](https://meshtastic.org/docs/configuration/radio/user/) | 用户配置选项包括：长名称、短名称和是否持有许可证。 |

### 模块配置

固件中包含多个模块，用户可以通过它们扩展网状网络或设备的功能。

| 名称 | 描述 |
| ---- | ---- |
| [环境照明](https://meshtastic.org/docs/configuration/module/ambient-lighting/) | 调整 NCP5623 I2C RGB LED 的亮度。 |
| [音频](https://meshtastic.org/docs/configuration/module/audio/) | 在特定设备上启用对 Codec2 语音通信的支持。 |
| [预设消息](https://meshtastic.org/docs/configuration/module/canned-message/) | 设置多条预定义消息，通过旋转编码器等输入设备直接从设备发送。 |
| [检测传感器](https://meshtastic.org/docs/configuration/module/detection-sensor/) | 配置 GPIO 引脚以监测指定的高电平或低电平状态，并发送文本警报。 |
| [外部通知](https://meshtastic.org/docs/configuration/module/external-notification/) | 收到消息时，可通过连接到设备的电路（LED、蜂鸣器等）提醒您。 |
| [MQTT](https://meshtastic.org/docs/configuration/module/mqtt/) | 将数据包转发到 MQTT 服务器。这使本地网状网络中的用户能够通过互联网与另一个网状网络中的用户通信。 |
| [邻居信息](https://meshtastic.org/docs/configuration/module/neighbor-info/)| 向网状网络发送零跳邻居的信息。 |
| [人数统计](https://meshtastic.org/docs/configuration/module/paxcounter/) | 统计经过节点的 BLE 和 WiFi 设备数量。 |
| [距离测试](https://meshtastic.org/docs/configuration/module/range-test/) | 定期发送包含 GPS 位置的消息，以测试设备的通信距离。至少需要将一台设备设置为发送端，另一台设置为接收端。接收端会将所有收到的消息记录到 CSV 文件中。 |
| [远程硬件](https://meshtastic.org/docs/configuration/module/remote-hardware/) | 通过网状网络远程设置和读取 GPIO 状态。 |
| [串口模块](https://meshtastic.org/docs/configuration/module/serial/) | 通过串口发送字符串，在网状网络中传递消息。 |
| [存储与转发](https://meshtastic.org/docs/configuration/module/store-and-forward-module/) | 将消息存储在设备上，待断开连接的客户端重新加入网状网络后再发送。 |
| [遥测](https://meshtastic.org/docs/configuration/module/telemetry/) | 将传感器连接到设备，并定期向网状网络传输读数。 |
| [路由追踪](https://meshtastic.org/docs/configuration/module/traceroute/) | 追踪消息跳转至特定目的地时经过的节点。 |
## 常见问题与故障排除

### 未检测到设备或无法进入烧录模式？

ESP32-S3：拔下 USB，按住 BOOT，然后重新插入。nRF52840：双击 RST 以挂载 XIAO-xxx UF2 驱动器。

### 蓝牙无法配对或要求输入 PIN 码？

默认配对 PIN 码为 123456；请确保 BLE 已开启，忽略该设备后重新配对。

### 无法获取 GPS 定位或缺少位置信息？

确认 GNSS 天线已连接且模块未插反；将 GPS Mode 设为 ENABLED；前往天空无遮挡的室外；等待约 30 秒完成冷启动。

### 电池显示“已插入电源”或电量不正确？

连接 USB 时，应用会显示“已插入电源”。ESP32-S3 没有电池 ADC，因此使用电池供电时电量未知或不准确；nRF52840 套件可以读取电池电压。

### 设备无法发送或无法连接其他节点？

首先设置 LoRa 区域；使用与其他节点相同的信道和调制解调器预设；保持 LoRa 天线连接。

### 为什么消息只能单向送达？

如果你经常能收到另一个节点的消息，但你的回复很少能到达对方，可能存在**非对称链路**。例如，高功率节点即使在你的回复过弱、对方无法接收时，仍可能把消息送到你这里。该节点附近的干扰也可能掩盖你的回复。仅一次消息丢失并不能说明存在硬件故障。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 烧录后设置或信道丢失？

"Full Erase and Install" 会清除所有节点配置；请在烧录前导出，烧录后重新导入。

### 如何更新固件？

ESP32-S3：通过网页烧录工具或串口更新（不支持 OTA）。nRF52840：通过拖放 UF2 文件或网页烧录工具更新；对于无法启动的设备，双击 RST 并拖入新的 .uf2 文件即可恢复。

## 资源
- **[PDF]**[兼容 XIAO ESP32-S3 的 SX1262 原理图](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Schematic_Diagram_Wio-SX1262_for_XIAO.pdf)
- **[PDF]**[Wio-SX1262 模块数据手册](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf)
- **[RAR]**[适用于 XIAO 的 Wio-SX1262 3D 文件](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_for_XIAO_3D_file.rar)
- **[PDF]** [Seeed Studio XIAO ESP32S3 原理图](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_SCH_v1.2.pdf)
- [XIAO ESP32S3 套件 KiCad 库](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20Wio%20SX1262%20for%20XIAO%20ESP32S3)
- **[STEP]** [Seeed Studio XIAO ESP32S3 3D 模型](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/seeed-studio-xiao-esp32s3-3d_model.zip)
- **[ZIP]** [Seeed Studio XIAO ESP32S3 Eagle 库](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_SCH&PCB_230327.zip)
- **[DXF]** [Seeed Studio XIAO ESP32S3 DXF 尺寸图](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_v1.1_Dimensioning.dxf)
- **[LBR]** [Seeed Studio XIAO ESP32S3 Eagle 封装](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/Seeed-Studio-XIAO-ESP32S3-footprint-eagle.lbr)
- **[ZIP]** [Seeed Studio XIAO ESP32S3 出厂固件](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO-ESP32S3-firmware-20240814.zip)
- **[XLSX]** [Seeed Studio XIAO ESP32S3 引脚表](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/XIAO_ESP32S3_Sense_Pinout.xlsx)
- 🔗 **[KiCad]** [Seeed Studio XIAO ESP32S3 封装](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- [外壳 3D 文件](https://www.thingiverse.com/thing:6888371)
## 课程资源

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[电子书]** [XIAO：小板大能量，掌握 Arduino 和 TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## 技术支持与产品讨论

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
