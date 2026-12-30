---
description: Wio Tracker L1 系列入门指南
title: Meshtastic 入门指南
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_meshtastic_wio_tracker_l1
sku: 114993648,114993649,114993653,114993654
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::tip
Wio Tracker L1 系列采用相同的硬件架构。虽然视频指南针对 L1 Pro，但也适用于 L1 系列的所有其他产品。
:::

## 视频教程

### 第 1 部分：开箱

首次使用 L1、L1 Lite 或 L1 E-Ink 型号时，连接 USB 电源后，向上拨动电源开关以开机。

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 第 2 部分：固件烧录

:::caution 注意
请`don't use NRF-OTA`更新固件，否则可能导致设备完全无法使用。
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 第 3 部分：设备使用

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### 四向摇杆

L1 E-Ink 的`latest Alpha firmware`目前支持四向摇杆。如果您想使用摇杆，请[点击此处](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#第 2 部分固件烧录)升级固件。 

#### 菜单栏

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="pir" width={600} height="auto" /></p>
只有 2.7 版本固件支持菜单栏。如果您想使用菜单栏，请按照[固件烧录教程](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#第 2 部分固件烧录)更新固件。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

#### 蜂鸣器

如果您想开启或关闭蜂鸣器，请先将固件`update the firmware`至`2.7`版本。因为只有 2.7 版本固件具有菜单栏。

- 开启蜂鸣器
Setting（齿轮形图标） -> Notification -> Buzzer Action -> Disable
- 关闭蜂鸣器
Setting（齿轮形图标） -> Notification -> Buzzer Action -> All enabled

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### 第 4 部分：手机连接

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 第 5 部分：不同状态

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## 入门指南

:::danger 注意
当设备处于以下状态时，请勿手动重启或关闭设备，否则设备可能无法使用。

1. 消息传输过程尚未完成
2. 正在配置
:::

### 烧录固件

:::caution 注意
请`don't use NRF-OTA`更新固件，否则可能导致设备完全无法使用。
:::

对于 **1W** 型号，请按照 [Wio Tracker L1 1W 烧录说明](/cn/get_started_with_wio_tracker_l1_1w/#烧录固件)选择其专用固件。

访问 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。

对于 L1、L1 Lite 和 L1 Pro，将目标设备选择为 `Seeed Wio Tracker L1`，选择最新固件，然后点击 `Flash`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-wio-tracker.png" alt="pir" width={800} height="auto" /></p>

对于 L1 E-Ink，将目标设备选择为 `Seeed Wio Tracker L1 E-Ink`，选择最新固件，然后点击 `Flash`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%201.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/img/E-Ink%20Flash%202.png" alt="pir" width={800} height="auto" /></p>

打开设备，点击 `Enter DFU Mode`，此时会出现一个名为 `Tracker L1` 的串口，点击并连接该串口，随后应会显示一个名为 `Tracker L1` 的驱动器。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

将 UF2 文件拖入 DFU 驱动器。文件下载完成且设备重启后，固件应已烧录完成。

### 打开设备电源

连接 USB 线缆以激活设备。向上拨动电源开关以开机。

:::tip
如果按下按钮后设备没有响应，请先为其充电。请勿使用快充充电器。
:::

### 通过应用连接

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS 应用">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- 输入显示屏上的代码，然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

- 点击 `+` 并选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="pir" width={600} height="auto" /></p>

- 输入代码（默认代码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### 配置 LoRa

要开始通过网状网络通信，您必须设置所在地区。此设置决定设备使用的频率范围，应根据您的地理位置进行设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**地区列表**

|**地区代码**|**说明**|**频率范围 (MHz)**|**占空比 (%)**|**功率限制 (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

有关更全面的列表，请参阅[各国家和地区的 LoRa 区域设置](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，该限制以滚动的 1 小时为周期，每分钟计算一次。达到限制后，设备将停止传输，直到再次允许传输为止。
:::

现在您已在设备上设置 LoRa 区域，可以继续根据需要调整其他 [LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

## 高级配置

### 通过网站连接

如果您想在网站上发送文本消息并与其他节点通信，现在可以将设备连接到 [Meshtastic 网站](https://client.meshtastic.org/messages/broadcast/0)。

  步骤 1：打开网站

[点击此处](https://client.meshtastic.org/messages/broadcast/0)访问网站。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  步骤 2：添加新设备

    点击 "+ New Connection"。 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    有两种连接方式，您可以选择自己喜欢的方式。

 方法 1：通过蓝牙

    选择蓝牙方式。在弹出窗口中选择设备 ID。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 方法 2：通过串口

    选择串口连接方式。打开设备管理器，查看设备连接到哪个端口。在弹出窗口中选择该端口。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    您的设备将显示在列表中。点击以连接。如果连接成功，您可以直接在网站上查看设备状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### 配置 GPS

请启用 GPS。您可以调整更新间隔和广播间隔，以获取更新的位置数据。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

对于 iOS，请开启 `Accurate Location`。否则，定位可能会出现偏差。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### 传感器连接

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/SensorConnection.jpg" alt="pir" width={700} height="auto" /></p>

您可以通过 Grove 接口为设备添加传感器。以下传感器已验证与设备上的 Grove 接口兼容。

<table>
  <tr>
    <th colspan="2">传感器类型</th>
    <th colspan="1">传感器型号</th>
  </tr>
  <tr>
    <td rowspan="4">环境传感器</td>
    <td>气压</td>
    <td>BMP085</td>
  </tr>
  <tr>
    <td>温度</td>
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html) 、PCT2075</td>
  </tr>
  <tr>
    <td>温度和湿度</td>
    <td>[SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)/SHTC3/[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10</td>
  </tr>
  <tr>
    <td>温度、湿度和气压</td>
    <td>[BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)</td>
  </tr>
  <tr>
    <td rowspan="2">其他</td>
    <td>心率和血氧饱和度</td>
    <td>[MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html)</td>
  </tr>
  <tr>
    <td>I2C 键盘</td>
    <td>CardKB</td>
  </tr>
</table>

<Tabs>

<TabItem value="ios" label="iOS">

- 启用遥测功能以获取传感器数据。如果要在 OLED 屏幕上显示传感器数据，请启用 `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/temp_sensor123.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- 启用遥测功能以获取传感器数据。如果要在 OLED 屏幕上显示传感器数据，请启用 `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

启用 `on screen` 后，OLED 将显示传感器数据。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="pir" width={800} height="auto" /></p>

### 屏幕连接

- 电子墨水屏
  [点击此处](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)获取兼容的电子墨水屏。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/E-Ink_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

- OLED 屏幕
[点击此处](https://www.seeedstudio.com/1-3inch-OLED-128-64-White-FPC-p-6614.html)获取兼容的 OLED 屏幕。当前的 OLED 驱动芯片为 SSD1306。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/OLED_Screen_Connection.jpg" alt="pir" width={300} height="auto" /></p>

### 虚拟键盘

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/virtual_keyboard.png" alt="pir" width={600} height="auto" /></p>
2.7 版本固件现已支持虚拟键盘！您可以直接在设备上输入消息，与其他设备通信。请按照[固件烧录教程](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#第 2 部分固件烧录)更新固件。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/version.png" alt="pir" width={600} height="auto" /></p>

### 配置铃声

依次进入 `Settings` -> `Ringtone Config`，然后输入要用于外部通知的 RTTTL 铃声字符串。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_ringtone123.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="塞尔达传说：获得物品">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="超级马里奥主题曲（短版）">

```plain
24:d=4,o=5,b=100:16e6,16e6,32p,8e6,16c6,8e6,8g6,8p,8g
```
</TabItem>

<TabItem value="15" label="马里奥金币">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="诺基亚铃声">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="马里奥强化">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="摩尔斯电码 CQ">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

## 常见问题

### 固件更新失败 / OTA 恢复

如果您的 Wio Tracker L1 在 NRF-OTA 固件更新后无响应，请尝试以下操作：

1. 使用 USB 数据线将设备连接到计算机，然后双击 Reset 按钮以[手动进入 DFU 模式](#无法进入-DFU-手动进入-DFU-模式)。
2. 如果出现 UF2 驱动器，请按照[烧录固件](#烧录固件)指南重新安装相应的应用固件。
3. 如果设备仍无法恢复，且有可用的 DFU 串口，请按照[设备变砖与引导加载程序恢复](#设备变砖与引导加载程序安装)操作，然后重新安装应用固件。

如果设备无法进入 DFU 模式或无法被计算机检测到，请联系技术支持。

### 设备变砖与引导加载程序恢复 {#device-bricked--bootloader-installation}

**说明：**

设备无响应、LED 不亮，且无法与应用配对。如果您发现设备在烧录自行编写的固件后完全无法工作，也可以尝试重新安装引导加载程序。

引导加载程序通过 USB 串口（串口 DFU）使用 `adafruit-nrfutil` 恢复。

:::danger 注意
烧录期间，请保持线缆连接稳定，**切勿**断开连接，即使串口号发生变化也不例外。
:::

**步骤 1：准备**

- 一台 Wio Tracker L1 系列设备（L1 / L1 Pro）
- 一根确认完好的 USB 数据线（不能是仅支持充电的线缆）
- 一台安装了 Python 3 和 pip 的 Windows、macOS 或 Linux 电脑
- 引导加载程序包：[点击此处下载引导加载程序](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip) — 请勿解压 ZIP 文件；`adafruit-nrfutil` 直接使用该文件

**步骤 2：安装 adafruit-nrfutil**

<Tabs>
<TabItem value="windows" label="Windows">

检查 Python 3 和 pip 是否可用（如果缺少 pip，请先运行 `python -m ensurepip --upgrade`）：

```
python --version
python -m pip --version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/00_python_pip_check.png" alt="Check Python and pip on Windows" width={600} height="auto" /></p>

然后安装并验证（本指南测试使用的版本为 `0.5.3.post16`）：

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/01_nrfutil_version.png" alt="adafruit-nrfutil version output on Windows" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

如果缺少 pip，请先运行 `python3 -m ensurepip --upgrade`。

</TabItem>

<TabItem value="linux" label="Linux">

在 Ubuntu/Debian 上，使用 pipx 安装 `adafruit-nrfutil`。它会将该工具与系统 Python 环境隔离，避免出现 `externally-managed-environment` 错误：

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

在 Fedora 上，使用 `sudo dnf install pipx` 代替 apt。重新打开终端，然后进行验证：

```
adafruit-nrfutil version
```

</TabItem>
</Tabs>

:::note
请始终使用 `adafruit-nrfutil version` 检查版本。请勿使用 `adafruit-nrfutil --version`。
:::

**步骤 3：检查串口**

记下设备的串口号——以下示例因电脑而异：

<Tabs>
<TabItem value="windows" label="Windows">

打开 **Device Manager → Ports (COM & LPT)**，例如：

```
USB Serial Device (COM43)
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/02_normal_com_port.png" alt="Wio Tracker L1 serial port in Windows Device Manager" width={600} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
ls /dev/cu.*
```

设备显示为 `/dev/cu.usbmodemXXXX`。

</TabItem>

<TabItem value="linux" label="Linux">

```
ls /dev/ttyACM*
```

设备通常显示为 `/dev/ttyACM0`；如果没有列出任何设备，也可以尝试 `ls /dev/ttyUSB*`。比较连接设备前后的结果，以确定其端口。进入 DFU 模式后请再次检查，因为端口号可能会改变。

检查端口权限，将 `/dev/ttyACM0` 替换为实际端口：

```bash
ls -l /dev/ttyACM0
```

在 Ubuntu/Debian 上，串口通常属于 `dialout` 组。如果出现 `Permission denied` 且端口属于 `dialout`，请将用户添加到该组：

```bash
sudo usermod -aG dialout "$USER"
```

注销并重新登录，使更改生效。在其他发行版上，请使用 `ls -l` 显示的串口访问组，并按照相应发行版的说明操作。

</TabItem>
</Tabs>

**步骤 4：烧录引导程序**

将端口替换为步骤 3 中找到的端口：

关闭所有连接到设备的串口监视器或浏览器烧录工具。如果已经通过双击 `Reset` 进入 DFU 模式，请使用当前的 DFU 端口，并从以下命令中省略 `--touch 1200`。

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

如果 ZIP 文件不在终端的当前文件夹中，请向 `--package` 传入其完整路径，例如 `"C:\path\to\wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip"`。

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**步骤 5：处理串口变化**

`--touch 1200` 通过以 1200 波特率打开并关闭串口来请求进入 DFU 模式。随后操作系统可能会分配不同的端口，第一条命令可能会停止并显示如下回溯信息：

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

重试前，请检查是否出现了新的 DFU 端口。仅凭此错误无法确认设备已进入 DFU 模式或引导程序已成功烧录。在测试使用的 Windows 电脑上，端口从 `COM43` 变为 `COM45`：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/03_dfu_com_port.png" alt="DFU serial port after re-enumeration in Windows Device Manager" width={600} height="auto" /></p>

**保持 USB 线缆连接。** 找到新端口（刷新 **Device Manager → Ports (COM & LPT)**，或重新运行 `ls /dev/cu.*` / `ls /dev/ttyACM*`），然后在新端口上再次烧录，且不要使用 `--touch 1200`：

<Tabs>
<TabItem value="windows" label="Windows">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

例如，如果新的 DFU 端口是 `/dev/ttyACM1`，请使用以下命令。请将其替换为实际端口：

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM1 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**步骤 6：确认结果**

当输出以 `Device programmed.` 结尾时，表示烧录成功：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

之后，电脑上会出现一个 UF2 驱动器（截图来自测试使用的 Windows 电脑）。其卷标因引导程序构建版本而异——测试设备显示为 `XIAO-BOOT`——不能作为判断成功或失败的标准；请勿根据驱动器名称或 `INFO_UF2.TXT` 判断结果：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**步骤 7：重新安装应用固件**

:::warning
恢复引导程序不会重新安装应用固件——在重新烧录之前，设备仍没有可运行的固件。
:::

完成上述步骤后，请按照[烧录固件](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#烧录固件)中的说明烧录应用固件。

**故障排除**

- 安装后无法识别 `adafruit-nrfutil`：将 Python 用户脚本目录添加到 PATH（Windows 上为 `Scripts`，macOS 上为主目录下的 `bin`）；在 Linux 上，运行 `pipx ensurepath` 后重新打开终端。
- 端口繁忙 / 访问被拒绝：关闭串口监视器、网页烧录工具标签页、Arduino IDE 或其他占用端口的程序。在 Linux 上，还需按照步骤 3 中的说明检查串口权限和用户组成员身份。
- 出现 `Touched serial port ...` 后显示 `FileNotFoundError: could not open port ...`：检查是否出现了新的 DFU 端口，并按照步骤 5 操作。如果没有出现 DFU 端口，请尝试下方的手动 DFU 恢复方法。
- 无法进入 DFU 模式：请参阅[无法进入 DFU 模式及手动进入 DFU 模式](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#无法进入-DFU-及手动进入-DFU-模式)。

**手动 DFU 恢复**

如果 `--touch 1200` 无法使设备进入 DFU 模式（例如固件完全无响应），请手动进入：连接设备，双击 `Reset`（黄色 LED 保持常亮），按照步骤 3 找到 DFU 串口，然后在该端口上运行步骤 5 中的命令，且不要使用 `--touch 1200`。成功时的结果与步骤 6 相同。

### 无法进入 DFU 模式及手动进入 DFU 模式

将设备连接到电脑并双击 `Reset` 按钮——黄色 LED 保持常亮，电脑上会出现一个 DFU 串口。

要在此模式下烧录引导程序，请按照[设备变砖及引导程序恢复](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#设备变砖及引导程序安装)中的说明操作，但跳过 `--touch 1200`——设备已经处于 DFU 模式。

### 退出 DFU 模式

按一次 `Reset` 按钮即可退出 DFU 模式。

### 无法在主信道上通信

如果设备无法与附近节点通信或发送消息，请先检查 LoRa 区域和调制解调器预设是否与周围节点一致。还应检查默认 **PSK** 是否已更改。主信道上的 PSK 不同会导致设备无法与该信道上的其他节点通信。

排查此问题最简单的方法是使用移动应用。打开应用并连接目标设备，然后依次进入 `Settings` -> `Channels`。选择主信道并检查 **PSK** 值。如果它与周围节点不同，请将其更新为相同的 PSK 并保存信道设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**解决方案**

如果不确定哪些设置被更改，请按照[恢复出厂设置](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#恢复出厂设置)指南将设备恢复为默认设置。如果仅更改了 PSK，请将其改回 `AQ==`。

### 设备自动关机

#### 描述

- 设备开机后，运行一段时间便自动关机或重启。
- 串口日志运行一段时间后停止。

 这可能是由于设备处于以下状态时被手动强制重启或关机所致：消息传输过程尚未完成、正在进行配置等。

#### 故障排除

[点击此处](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#第-2-部分固件烧录)观看视频。您需要擦除闪存，然后重新烧录最新固件。

### 恢复出厂设置

如果想要恢复默认设置，可以执行恢复出厂设置。有两种方法可以恢复出厂设置。

- [点击此处](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#第-2-部分固件烧录)观看视频。您需要擦除闪存，然后重新烧录最新固件。

- 点击应用中的 `Factory Reset` 按钮。设备将自动重启并恢复出厂配置。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### 私信发送失败

#### 重置 NodeDB

NodeDB 是本地数据库，用于存储当前 Mesh 网络中发现的节点信息。如果无法与某个节点通信，可能是因为 NodeDB 中存储了该节点的过时信息。您需要更新这些信息。

打开应用并连接目标设备。依次进入 **Settings**->**Device**->**Device Config**->**Reset NodeDB**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### 交换用户信息

每个节点都会定期发送自身的节点信息，使网状网络中的其他节点能够“看到”并“识别”它。两个节点需要相互交换节点信息才能进行通信。如果您无法与列表中的另一个节点收发私信，可以在应用中手动触发信息交换。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 重新生成私钥

每个节点都拥有一对公钥和私钥。发送加密私信时，发送方使用接收方的公钥加密消息，只有接收方的私钥才能解密。因此，两个节点在获知彼此的公钥后即可进行私密通信。如果某个节点的私信发送持续失败，请尝试重新生成其私钥。重新生成后，请从其他设备的节点列表中删除该节点，以便它们重新连接并获取其新公钥。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

重启故障设备，使配置生效。

:::note
重新生成密钥后，其他设备需要重新连接该节点。因此，最好从其他设备的节点列表中删除该节点。
:::

### 信号质量

- **SNR** 反映通信链路的质量。正常设备的 SNR 通常高于 -7 dB。设备的 SNR 低于 -10 dB 表示性能较差。

- **RSSI** 由设备及其周围环境共同决定。正常设备的 RSSI 通常高于 -110 dBm。设备的 RSSI 低于 -115 dBm 则被认为性能较差。

      为获得最佳信号效果，请在开阔、无遮挡且干扰较少的区域使用设备。

### 为什么消息只能单向传输？

如果您经常收到另一个节点的消息，但您的回复很少能送达该节点，则可能存在**非对称链路**。例如，高功率节点的信号可能到达您的设备，但您的回复信号太弱，无法被该节点接收。该节点附近的干扰也可能掩盖您的回复。仅凭一次消息丢失不能判定硬件存在故障。

1. 检查两个无线电设备是否使用相同的区域、调制解调器预设和频率时隙。测试信道时，请确保信道名称和密钥一致。
2. 在开阔区域的短距离范围内，轮流在该信道上发送几条带编号的消息。检查两端实际收到的消息编号。收到广播确认可能仅表示另一个节点转发了该消息。
3. 在原来的距离下重复测试。如果只有一个方向的通信变得不可靠，请抬高天线或将接收节点移离附近的发射设备，然后重试。

### 兼容天线

如果您需要为 L1 Pro 更换天线，请[点击此处](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html)购买。

### 为什么其他节点上显示的我的位置有偏移？

这是预期行为，并非 GPS 或硬件故障。每个信道都有 **Position precision** 设置，默认为 **13 位**。该设置会将您广播的每个位置取整到约 ±2.9 km 的网格上（这是共享信道的默认隐私设置），而您自己的设备通过蓝牙显示完整精度的定位结果，因此您看到的自身位置准确，但其他节点看到的位置会有偏移。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

要发送完整精度的位置，请在**每台**设备上启用该功能：

1. 在 Meshtastic 应用中打开 **Channels**，然后点击您的信道。
2. 开启 **Precise location**（将精度设为 32，即完整精度）。
3. 在每台设备上重复操作——该设置在发送方生效。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

命令行替代方法：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注意（固件 2.8 及更高版本）：**公共信道（无密钥、使用默认密钥或单字节密钥）的精度限制为 15 位（约 729 m）。要使用完整精度，请使用**带随机密钥的私有信道**。

### 烧录固件后屏幕持续黑屏

如果您的 L1 或 L1 Pro 发出提示音或连接到手机，但 OLED 屏幕仍无显示，请先检查是否烧录了正确的型号。对于 Meshtastic，请选择 `Seeed Wio Tracker L1`。如果屏幕仍无显示，可以单独测试屏幕。

:::caution
实验性 OLED 测试程序会**替换当前应用程序**。请准备好常用固件以便重新安装。仅按下 **Reset** 会再次运行测试。

此测试仅适用于配备 128 × 64 OLED 屏幕以及带 S140 v7 的原厂 UF2 引导加载程序的标准 Wio Tracker L1 或 L1 Pro。请勿用于 1W、E-Ink 或无屏幕型号。
:::

1. 下载 [L1-OLED-Recovery-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-v1.0.zip) 并在计算机上解压。关闭所有烧录工具和串口监视器。
2. 打开追踪器，使用 USB 数据线连接，然后快速按两次 **Reset**。如果未出现 UF2 驱动器，请尝试更换数据线或 USB 端口。如果驱动器仍未出现，请停止操作并按照 [DFU 故障排除步骤](#无法进入-DFU--手动进入-DFU-模式)操作。
3. 仅将 `L1-OLED-Recovery-v1.0.uf2` 复制到驱动器。追踪器重启期间请保持数据线连接。

**OLED 屏幕应显示什么？**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L1-OLED-Recovery-Guide.png" alt="L1 OLED test. The screen lights up, shows two opposite checkerboards and ends with a framed L1 OLED label. A dark, frozen or cropped image is abnormal." width={920} height="auto" /></a></p>

- **正常。**屏幕会短暂变白。随后出现棋盘格，接着明暗方格互换位置。测试结束时，完整边框内会显示 **L1 OLED**。约 90 秒后图像会变暗。
- **异常。**屏幕持续黑屏、卡在白屏或棋盘格画面，或者只显示部分文字或边框。

**检查状态 LED**

15 秒后，数一数两次长时间停顿之间的短闪次数。请忽略充电指示灯。

| 每组闪烁次数 | 含义 |
| --- | --- |
| 1 | 控制器已接受数据。如果屏幕持续黑屏，即使只闪烁一次也请报告此情况。 |
| 2 | 两个 OLED 地址（`0x3D` 和 `0x3C`）均未响应。 |
| 3 | 一条 I²C 线路持续处于低电平。 |
| 4 | 控制器最初有响应，随后停止确认写入操作。 |
| 无重复闪烁模式 | 测试可能尚未启动。仅凭此情况无法确认屏幕故障。 |

**即使屏幕持续无显示，也请重新安装常用固件。**再次双击 **Reset**。对于 [Meshtastic](https://flasher.meshtastic.org/)，请选择 `Seeed Wio Tracker L1`。对于 [MeshCore](https://flasher.meshcore.io/)，请选择 `Seeed Studio Wio Tracker L1 Pro` 和之前使用的角色。跳过 **Erase Flash**。安装完成后，关闭追踪器并重新打开。

重启后，您应该能看到常用的启动画面和菜单。如果屏幕再次黑屏，请告知 [Seeed 技术支持](mailto:techsupport@seeed.io)您是否看到了完整的 `L1 OLED` 图像，以及状态 LED 闪烁了多少次。

## 资源

- [引导加载程序（串口 DFU 软件包）](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [（V1）3D 打印参考文件](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [（V2 新款四向摇杆）3D 打印参考文件](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
- [L1 外壳设计挑战赛](https://www.hackster.io/contests/SeeedMeshtasticDeviceDesign2025/hardware_applications#challengeNav)
- [外形图文件](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Wio%20Tracker%20L1%20outline.dxf)
- [TELEC 认证](https://files.seeedstudio.com/Seeed_Certificate/documents_certificate/WioL1series-TELEC.pdf)
- [FCC 认证](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20FCC%20Certification.pdf)
- [CE 认证](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20CE%20Certification.pdf)
- [功耗测试与电池续航计算](http://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Wio%20Tracker%20L1%20Power%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)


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