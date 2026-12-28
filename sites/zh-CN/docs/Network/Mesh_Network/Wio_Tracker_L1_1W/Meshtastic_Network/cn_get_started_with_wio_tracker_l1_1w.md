---
description: 设置 Wio Tracker L1 Pro (1W) 和 Wio Tracker L1 1W Dev Kit，包括供电、蓝牙配对、LoRa 设置和外设连接。
title: Wio Tracker L1 1W 入门指南
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-in-use.jpg
slug: /get_started_with_wio_tracker_l1_1w
sidebar_position: 3
last_update:
  date: 12/05/2026
  author: Seeed Studio
createdAt: '2026-08-03'
updatedAt: '2026-12-05'
url: https://wiki.seeedstudio.com/cn/get_started_with_wio_tracker_l1_1w/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

本指南适用于 **Wio Tracker L1 Pro (1W)**（SKU **100069265**）和 **Wio Tracker L1 1W Dev Kit**（SKU **100098816**）。有关型号差异、规格、供电要求和引脚分配，请参阅 [Wio Tracker L1 1W 简介](/cn/wio_tracker_l1_1w_intro/)。

:::tip
视频和部分截图使用初代 L1 Pro 或其他 Meshtastic 设备作为界面参考。选择固件、充电和连接硬件时，请遵循 1W 版本的文字说明，而非初代 L1 视频中的说明。菜单名称可能因固件和应用版本而异。
:::

:::tip 默认发射功率
两款 1W 型号的默认发射功率均为 `30 dBm`（1 W）。当显示的电池电量约为 30% 时，低电量保护会将输出功率降至 `22 dBm`；请参阅[低电量时自动降低发射功率](#低电量时自动降低发射功率)。
:::

1 W 额定值表示硬件的发射能力，并不要求以全功率发射。请配置正确的地区，并使用符合当地规定及天线安装条件的发射功率设置。

## 硬件概述

1W 硬件采用专用的 Wio-SX1262-1W LoRa 模块。

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back with labels for the display, buttons, switches, LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

有关 Pro 和 Dev Kit 的系统框图，请参阅[硬件概述](/cn/wio_tracker_l1_1w_intro/#硬件概览)。

| 组件 | 规格 |
| --- | --- |
| MCU | Nordic nRF52840 |
| LoRa 模块 | Wio-SX1262-1W |
| GNSS 模块 | Quectel L76KB |
| 外部闪存 | P25Q16SH，16 Mbit（2 MB） |
| 电池 | Pro：内置 2300 mAh 电池；Dev Kit：不含电池 |
| 电池连接器 | 2 针，间距 2.5 mm（J2，XH-2A-WT） |
| 充电控制器 | BQ25616，带硬件充电使能开关（SW3） |
| Grove 连接器 | 4 针，间距 2.0 mm，带可开关的 5 V 电源；升压输出最大 200 mA |
| 显示接口 | 带 I2C 信号的 FPC 连接器 |
| 控件 | 电源开关、充电使能开关、复位按钮、菜单按钮和带按压功能的四向摇杆 |

## 视频教程

### 第 1 部分：开箱

将主电源开关拨至 `ON`，以开启 Pro 或 Dev Kit。如果 Dev Kit 未安装电池，请先连接外部电源。

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 第 2 部分：固件烧录

:::caution 注意
请勿使用 NRF-OTA 更新固件。请使用[烧录固件](#烧录固件)中介绍的设备专用 UF2 流程。
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 第 3 部分：设备使用

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### 菜单栏

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="Menu reference screenshot" width={600} height="auto" /></p>

#### 蜂鸣器

您可以通过菜单栏开启或关闭蜂鸣器。

- 开启蜂鸣器：`Settings` -> `Notification` -> `Buzzer Action` -> `All enabled`。
- 关闭蜂鸣器：`Settings` -> `Notification` -> `Buzzer Action` -> `Disable`。

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### 第 4 部分：连接手机

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 第 5 部分：不同状态

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## 入门指南

:::danger
发射前务必连接与所用频段兼容的 LoRa 天线。天线必须支持至少 1 W 的射频输入功率。
:::

:::danger 注意
烧录固件或引导加载程序时，请勿断开电源。重启设备前，请等待配置更改保存完成。
:::

### 烧录固件

1. 使用 USB 数据线将 L1 1W 连接到电脑。在桌面版 Chrome 或 Edge 中打开 [Meshtastic Web Flasher](https://flasher.meshtastic.org/)。
2. 点击 **Select Target Device** 并搜索 `L1`。选择下图中框出的 **Seeed Wio Tracker L1 Pro 1W** 卡片。标准 L1 和 L1 E-Ink 选项使用不同的固件。

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-target.png" alt="Three L1 search results with the Seeed Wio Tracker L1 Pro 1W card outlined in red" width={1024} height={694} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. 在 **Firmware** 下，选择包含 1W 构建版本的发行版。截图显示的是 **2.8.3.65961e2 Alpha**，其中提供了 1W UF2 文件。点击 **Flash**，查看发行说明，并在出现提示时点击 **Continue**。

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-firmware.png" alt="Web Flasher with Seeed Wio Tracker L1 Pro 1W and an example Alpha release selected beside the Flash button" width={1315} height={446} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. 在 **Flash Seeed Wio Tracker L1 Pro 1W** 中，点击 **Enter DFU Mode**，选择设备的 USB 串口，然后点击 **Connect**。您也可以快速按两次设备的 **Reset** 按钮进入 DFU 模式。电脑上将出现一个可移动驱动器，其名称取决于引导加载程序。

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-dfu.png" alt="L1 Pro 1W flash dialog showing Enter DFU Mode, the removable drive example, and Download UF2" width={1035} height={782} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. 点击 **Download UF2**。固件文件名以 `firmware-seeed_wio_tracker_L1_Pro_1W-` 开头，以 `.uf2` 结尾。将文件复制到可移动驱动器。复制期间请保持 USB 连接。设备重启时，驱动器会消失。Meshtastic 启动后，使用应用重新连接并检查固件版本。

如果点击 **Download UF2** 后返回 404，请返回 **Firmware** 并选择包含 1W 文件的发行版，例如上面的示例。如果驱动器未出现，请参阅[手动进入 DFU 模式](#无法进入-DFU--手动进入-DFU-模式)。

### 开启设备

:::caution Dev Kit 的供电要求
要在不使用电池的情况下以 1 W 运行，请使用能够提供至少 `2 A` 电流的稳定 `5 V` 电源为 Wio Tracker L1 1W Dev Kit 供电。Pro 内置 2300 mAh 电池。使用 USB 为任一型号供电或充电时，请使用稳定的 `5 V` 电源。
:::

向上拨动电源开关以开启设备。

:::tip
如果使用电池供电的设备无法启动，请检查主电源开关，并在启用充电功能后为电池充电。对于未安装电池的 Dev Kit，请检查外部电源和 USB 线缆。请使用稳压的 5 V USB 电源；不要直接向 USB 输入端施加更高电压。
:::

<div id="activate-battery-charging-on-wio-tracker-l1-1w-lite" />

### 在 Wio Tracker L1 1W Dev Kit 上启用电池充电

Dev Kit 默认不含电池。如果安装了兼容电池，必须手动启用电池充电功能。

1. 使用 2 针、间距 2.5 mm 的电池连接器安装兼容的单节可充电锂离子电池。检查连接器极性是否正确。充电电路配置的充电电压为 4.2 V。
2. 如下图所示，将 `CHARGE` 开关拨至 `ON` 位置。
3. 将开发板连接到 USB 电源，为电池充电。

如果 `CHARGE` 开关保持在 `OFF` 位置，USB 和太阳能输入均无法为电池充电。该开关控制 BQ25616 的充电使能引脚，与主电源开关相互独立。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/L1_1W/23431412.png" alt="Set the Wio Tracker L1 1W Dev Kit CHARGE switch to ON" width={400} height="auto" /></p>

### 通过应用连接

<Tabs>

<TabItem value="ios" label="iOS 应用">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="Select the target device in the iOS app" width={300} height="auto" /></p>

- 输入设备上配置的配对 PIN，然后点击 `OK`。如果随附固件使用固定 PIN，则可能为 `123456`；否则，请使用设备屏幕上显示的 PIN。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="Enter the pairing code in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

- 点击 `+` 并选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="Select the target device in the Android app" width={600} height="auto" /></p>

- 输入设备上配置的配对 PIN，然后点击 `OK`。如果随附固件使用固定 PIN，则可能为 `123456`；否则，请使用设备屏幕上显示的 PIN。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="Enter the pairing code in the Android app" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### 配置 LoRa

要开始通过网状网络通信，必须设置所在区域。此设置决定设备使用的频率范围，应根据您所在的地区进行设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="Configure the LoRa region in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="Configure the LoRa region in the Android app" width={600} height="auto" /></p>

</TabItem>
</Tabs>

**区域列表**

|**区域代码**|**说明**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

有关更完整的列表，请参阅[各国家和地区的 LoRa 区域](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，该限制以滚动的 1 小时为周期，每分钟计算一次。达到限制后，设备将停止发送，直到再次允许发送为止。
:::

在设备上设置 LoRa 区域后，您可以继续根据需要调整其他 [LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

## 高级配置

### 通过网站连接

如果您想在网站上发送文本消息并与其他节点通信，现在可以将设备连接到 [Meshtastic 网站](https://client.meshtastic.org/messages/broadcast/0)。

  步骤 1：打开网站

[点击此处](https://client.meshtastic.org/messages/broadcast/0)访问网站。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="MeshtasticWeb reference screenshot" width={1000} height="auto" /></p>

  步骤 2：添加新设备

    点击 "+ New Connection"。

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="WebsiteAddNewConnection reference screenshot" width={600} height="auto" /></p>

    有两种连接方式，您可以选择自己喜欢的方式。

 方法 1：通过蓝牙

    选择蓝牙连接方式。在弹出窗口中选择设备 ID。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="MeshWebBluetooth reference screenshot" width={1000} height="auto" /></p>

 方法 2：通过串口

    选择串口连接方式。打开设备管理器，查看设备连接到哪个端口。在弹出窗口中选择该端口。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="WebsiteSerialConnection reference screenshot" width={1000} height="auto" /></p>

    您的设备将显示在列表中。点击以连接。连接成功后，您可以直接在网站上查看设备状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="WebsiteConnectionSuccess reference screenshot" width={300} height="auto" /></p>

### 配置 GPS

请启用 GPS。您可以调整更新间隔和广播间隔，以获取更新的位置数据。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="MeshGPS reference screenshot" width={500} height="auto" /></p>

对于 iOS，请开启 `Accurate Location`，否则定位可能出现偏差。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="IOSAccurateLocation reference screenshot" width={200} height="auto" /></p>

### 传感器连接

Grove 接口提供可开关的 5 V 电源，升压输出最大为 200 mA。请使用供电电压和信号电平与此接口兼容的模块；仅凭传感器芯片名称无法确定电气兼容性。有关开发板连接，请参阅[硬件接口和引脚列表](/cn/wio_tracker_l1_1w_intro/#引脚列表)。

1. 连接外设前，请关闭设备并断开外部电源。
2. 检查模块的供电电压、信号电平、引脚顺序和电流需求。确保 Grove 总负载不超过 200 mA。
3. 连接模块，然后开启设备。已安装的固件必须启用 Grove 供电并支持所连接的外设。
4. 对于环境传感器，请启用环境遥测并检查应用中是否显示读数。对于 CardKB 键盘，请启用相应的输入配置。

以下外设在 Meshtastic 中已有驱动实现。能否在 1W 设备上运行仍取决于具体模块、接线、Grove 供电和已安装的固件；每种组合都需要进行硬件验证。

| 测量或输入 | 外设 | 设置要求 |
| --- | --- | --- |
| 气压 | BMP085 | 兼容的模块和环境遥测支持 |
| 温度 | [MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html)、PCT2075 | 兼容的模块和环境遥测支持 |
| 温度和湿度 | [SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)、SHTC3、[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10 | 兼容的模块和环境遥测支持 |
| 温度、湿度和气压 | [BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html) | 兼容的模块和环境遥测支持 |
| 心率和血氧饱和度 | [MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html) | 需要启用健康遥测的自定义构建；默认上游构建不包含此功能 |
| 键盘输入 | CardKB | 需要 CardKB 输入支持；请在开机前连接，以便启动时检测 |

<Tabs>

<TabItem value="ios" label="iOS">

- 为受支持的环境传感器启用环境遥测。要在 OLED 上显示其读数，请启用 `On Screen`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="TelemetryIOS reference screenshot" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- 为受支持的环境传感器启用环境遥测。要在 OLED 上显示其读数，请启用 `On Screen`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="TelemetryAndroid reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

当传感器读数有效且已启用 `On Screen` 时，OLED 可以显示环境遥测页面。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="Telemetryscreen reference screenshot" width={800} height="auto" /></p>

### 屏幕连接

请使用设备随附的显示屏。如需更换，请确保 30 触点 FPC 的引脚定义、供电电压和显示控制器与开发板及已安装的固件匹配。订购前请确认替换屏幕的规格；仅凭接口匹配无法确定兼容性。

连接或断开显示屏前，请关闭设备并断开外部电源。检查排线触点方向，插入 FPC 时不要用力过猛，并在开机前固定好连接器。有关 OLED I2C 信号，请参阅[显示接口和引脚列表](/cn/wio_tracker_l1_1w_intro/#引脚列表)。

### 配置铃声

进入 `Settings` -> `Ringtone Config`，然后输入要用于外部通知的 RTTTL 铃声字符串。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="T1000E20260410 reference screenshot" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="ringtonex1 reference screenshot" width={900} height="auto" /></p>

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

<TabItem value="15" label="马里奥金币音效">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="诺基亚铃声">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="马里奥强化音效">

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

### SX1262 发射功率设置限制

:::caution 固件开发要求
为 Wio Tracker L1 1W 开发固件时，**请勿将 SX1262 芯片的发射功率设置为 `14 dBm`**。此设置可能导致内部功率放大器（PA）饱和或供电电压骤降。
:::

此限制适用于 SX1262 芯片的功率设置。请将其与完整 1W 设备的射频输出功率区分开，例如下文所述的 `30 dBm` 和 `22 dBm` 功率级别。

### 电池电量低时自动降低发射功率

当显示的电池电量降至约 **30%**，对应电池电压约为 **3.512 V** 时，设备会自动将射频发射功率从 **30 dBm 降至 22 dBm**。

这是一项低电量保护措施。它通过降低发射时的电流需求，防止 MCU 供电电压下降过多而导致重启。

### 放电期间电池电量百分比跳变

电池放电时，显示的电量百分比可能会暂时跳变。测试中，这仅影响显示值和日志记录；未观察到其他用户可见的异常行为。

电池读数会在 **1–2 分钟**内自行恢复正常。请等待读数稳定后再检查电量。

### 选择 Delete All Chats 时设备卡死

选择 **Delete All Chats** 导致设备卡死是 **Meshtastic 2.7** 中的已知错误，已在 **Meshtastic 2.8** 中修复。

如果在 2.7 版本中遇到此问题，请按照[烧录固件](#烧录固件)说明更新至**兼容 1W 的 Meshtastic 2.8 固件版本**。

<div id="linux-recover-the-bootloader-via-serial-dfu" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}} />

### 设备变砖与引导加载程序恢复 {#device-bricked--bootloader-installation}

如果设备在固件更新后停止响应，[官方 Wio Tracker L1 恢复指南](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l1/#设备变砖引导加载程序安装)介绍了如何使用 `adafruit-nrfutil` 通过 USB 串口（串口 DFU）恢复引导加载程序。请按照以下步骤操作，并在选项卡中选择您的操作系统。继续之前，请查看软件包兼容性说明。

:::danger 保持 USB 连接
烧录期间，请保持 USB 数据线连接，**切勿**中断供电，即使串口号发生变化也不例外。
:::

**步骤 1：准备引导加载程序包**

- 使用安装了 Python 3 的 Windows、macOS 或 Linux 计算机，以及一根确认可用的 USB 数据线，不要使用仅支持充电的线缆。
- 下载[官方 L1 指南中链接的引导加载程序 ZIP 包](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)。
- **不要解压 ZIP 包。** `adafruit-nrfutil` 会直接读取该文件；应用程序 UF2 文件不能替代它。

:::caution 检查软件包是否适用于您的 1W 设备
官方下载包适用于 **Wio Tracker L1 / L1 Pro**；链接页面未明确确认其适用于 **1W** 版本。将其烧录到 1W 设备之前，请先向 [Seeed Studio 支持团队](https://www.seeedstudio.com/contacts)确认兼容性。如果 Seeed 提供了其他 1W 引导加载程序 ZIP 包，请在以下命令中改用该文件名。
:::

**步骤 2：安装 adafruit-nrfutil**

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

检查 Python 3 和 pip 是否可用：

```text
python --version
python -m pip --version
```

如果缺少 pip，请先运行 `python -m ensurepip --upgrade`。然后安装并验证该工具：

```text
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

如果缺少 pip，请先运行 `python3 -m ensurepip --upgrade`。

</TabItem>

<TabItem value="linux" label="Linux">

在 Ubuntu/Debian 上，使用 pipx 避免修改系统 Python 环境：

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

在 Fedora 上，使用 `sudo dnf install pipx` 代替两条 `apt` 命令。重新打开终端，然后验证安装：

```bash
adafruit-nrfutil version
```

</TabItem>
</Tabs>

使用 `adafruit-nrfutil version`，**不要**使用 `adafruit-nrfutil --version`。官方指南称测试使用的版本为 `0.5.3.post16`。

**步骤 3：确定串口**

连接设备，并关闭串口监视器、浏览器烧录工具以及其他使用该端口的程序。比较连接设备前后的可用端口，以确定设备端口；以下名称仅为示例。

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

打开 **Device Manager → Ports (COM & LPT)** 并找到设备，例如：

```text
USB Serial Device (COM43)
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
ls /dev/cu.*
```

设备通常显示为 `/dev/cu.usbmodemXXXX`。请使用计算机上实际显示的端口。

</TabItem>

<TabItem value="linux" label="Linux">

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

比较连接设备前后的列表。设备通常显示为 `/dev/ttyACM0`，但请使用计算机上实际显示的端口。检查其权限：

```bash
ls -l /dev/ttyACM0
```

在 Ubuntu/Debian 上，如果访问被拒绝且端口属于 `dialout` 组，请将您的用户添加到该组：

```bash
sudo usermod -aG dialout "$USER"
```

注销并重新登录，使更改生效。其他发行版可能使用不同的串口访问组；请检查 `ls -l` 的输出并遵循相应发行版的说明。不要以 root 身份运行烧录工具来绕过权限限制。

</TabItem>
</Tabs>

**步骤 4：启动引导加载程序更新**

在包含已下载 ZIP 包的文件夹中打开终端，或通过 `--package` 传入其完整路径。在步骤 1 中确认软件包兼容性后，使用当前串口运行命令：

如果您已通过双击 `Reset` 进入 DFU 模式，请跳过此命令，在当前 DFU 端口上使用步骤 5 的命令，**不要添加 `--touch 1200`**。

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**步骤 5：处理串口变化**

如果步骤 4 已完成并显示 `Device programmed.`，请直接进入步骤 6，无需再次烧录。

`--touch 1200` 通过以 1200 波特率打开并关闭端口来请求进入 DFU 模式。设备可能会在另一个端口重新连接，导致第一条命令停止并显示 `FileNotFoundError: could not open port ...`。仅凭此错误**不能**说明引导加载程序已成功烧录。

保持 USB 连接，并在重试前确定新的 DFU 端口。在该端口上运行更新命令，**不要添加 `--touch 1200`**：

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

刷新 **Device Manager → Ports (COM & LPT)**。例如，如果端口从 `COM43` 变为 `COM45`，请使用以下命令重试：

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

再次列出端口：

```bash
ls /dev/cu.*
```

将下方的 `/dev/cu.usbmodemXXXX` 替换为当前 DFU 端口：

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

再次列出端口：

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

例如，如果当前 DFU 端口为 `/dev/ttyACM1`，请使用该端口重试，并**省略 `--touch 1200`**：

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM1 -b 115200 --singlebank
```

将 `/dev/ttyACM1` 替换为实际的 DFU 端口；该编号仅为示例。

</TabItem>
</Tabs>

如果没有出现 DFU 端口，请尝试[手动进入 DFU 模式](#无法进入-DFU-手动进入-DFU-模式)。

**步骤 6：确认成功**

等待工具成功完成并显示：

```text
Device programmed.
```

随后应出现一个 UF2 驱动器。其名称取决于引导加载程序版本；官方指南中的 Windows 示例显示为 `XIAO-BOOT`。仅凭驱动器名称或 `INFO_UF2.TXT` 的内容都无法证明更新成功。

**步骤 7：重新安装应用程序固件**

恢复引导加载程序**不会**重新安装 Meshtastic。请按照[烧录固件](#烧录固件)的说明安装适用于 **Wio Tracker L1 1W** 的应用程序固件，而不是标准 L1 应用程序镜像。

**故障排除**

- `Command not found`：检查 Python 用户脚本目录是否已添加到 PATH（Windows 上为 `Scripts`，macOS 上为用户 `bin` 目录）。在 Linux 上，运行 `pipx ensurepath` 后重新打开终端。
- `Permission denied` 或 `Port busy`：关闭所有正在使用设备串口的程序。在 Linux 上，还需检查步骤 3 中的端口权限。
- 执行 `--touch 1200` 后端口消失：按照步骤 5 操作；不要反复向旧端口发送命令。
- 使用确认正常的线缆和电源手动复位后，仍未出现 DFU 串口：此方法需要正常工作的串口 DFU 引导加载程序。请联系 Seeed Studio 获取针对该开发板的恢复或 SWD 编程说明；串口 DFU 无法恢复已擦除的引导加载程序。

### 无法进入 DFU 模式及手动进入 DFU 模式

使用 USB 数据线将设备连接到电脑，然后双击 `Reset`。检查是否出现可移动 DFU 驱动器；驱动器名称和 LED 指示取决于已安装的引导加载程序。如果没有出现驱动器，请尝试其他数据线或 USB 端口，并检查电源。仅充电线缆无法传输固件。

要恢复引导加载程序，请识别 DFU 串口，并根据操作系统执行[设备变砖与引导加载程序恢复](#设备变砖--引导加载程序安装)中的步骤 5，**不要使用 `--touch 1200`**，因为设备已处于 DFU 模式。

### 退出 DFU 模式

按一次 `Reset` 按钮即可退出 DFU 模式。

### 无法在主信道上通信

如果设备无法与附近节点通信或发送消息，请先检查 LoRa 区域和调制解调器预设是否与周围节点一致。还应检查默认 **PSK** 是否已更改。主信道上的 PSK 不同会导致设备无法与该信道上的其他节点通信。

最简单的排查方法是使用移动应用。打开应用并连接目标设备，然后依次进入 `Settings` -> `Channels`。选择主信道并检查 **PSK** 值。如果它与周围节点不同，请将其更新为相同的 PSK 并保存信道设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**解决方法**

如果不确定更改了哪些设置，请按照[恢复出厂设置](#恢复出厂设置)指南将设备恢复为默认设置。如果仅更改了 PSK，请将其改回 `AQ==`。

### 意外关机或重启

#### 问题描述

- 设备开机后，运行一段时间便自动关机或重启。
- 串口日志输出一段时间后停止。

可能的原因包括电池电量不足、外部供电不稳定、USB 线缆故障或固件与 1W 硬件不匹配。不要认为正常使用期间发生重启就意味着设备已永久损坏。

#### 故障排查

1. 启用充电功能并为电池充电，或检查开发套件的 5 V 电源。
2. 尝试使用确认正常的 USB 数据线和 USB 端口。
3. 确认已安装的固件适用于 1W 开发板。
4. 如果问题仍然存在，请按照[烧录固件](#烧录固件)重新安装兼容的固件。执行任何擦除或恢复出厂设置操作前，请备份设置。

### 恢复出厂设置

恢复出厂设置会将设备配置还原为默认值。继续操作前，请记录区域、信道设置和其他自定义设置。

- 首先尝试使用已连接应用中的 `Factory Reset` 操作。如果应用无法连接，仅在兼容的 1W 固件文档中提供了擦除或重置流程时才使用该流程，然后按照[烧录固件](#烧录固件)操作。

- 点击应用中的 `Factory Reset` 按钮。设备将自动重启并恢复出厂配置。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Factory reference screenshot" width={400} height="auto" /></p>

### 私信发送失败

#### 重置 NodeDB

NodeDB 是本地数据库，用于存储当前 Mesh 网络中发现的节点信息。如果无法与某个节点通信，可能是因为 NodeDB 中存储了该节点的过时信息。此时需要更新这些信息。

打开应用并连接目标设备。依次进入 **Settings**->**Device**->**Device Config**->**Reset NodeDB**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDBmerge.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### 交换用户信息

每个节点都会定期发送自身的节点信息，使 Mesh 网络中的其他节点能够“看到”并“识别”它。两个节点需要相互交换节点信息才能通信。如果无法与列表中的另一个节点收发私信，可以在应用中手动触发信息交换。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 重新生成私钥

对于加密私信，节点之间交换的是公钥；私钥必须保留在各自的设备上，绝不能共享。请先检查连接并刷新节点信息。仅在怀疑密钥不匹配时才重新生成受影响节点的密钥，因为更改密钥后，其他节点需要获取新的公钥。请参阅 [Meshtastic 安全配置](https://meshtastic.org/docs/configuration/radio/security/)。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

保存更改，并在应用提示时重启设备。

:::note
重新生成密钥后，请刷新其他设备上受影响节点的条目，并再次交换节点信息。如果旧条目仍然存在，请删除该过时条目或重置 NodeDB，然后重试。
:::

### 信号质量

- **SNR** 用于比较接收信号电平与噪声电平。LoRa 可以接收 SNR 为负值的信号；可用范围取决于调制解调器预设和扩频因子。

- **RSSI** 表示接收信号强度。负值越接近零通常表示接收信号越强，但仅凭 RSSI 无法判断链路是否可靠。

请在使用相同调制解调器预设的情况下比较数据包送达情况、SNR 和 RSSI，而不是将单一阈值作为通过或失败的判定标准。为获得更好的接收效果，请在远离障碍物和干扰的开阔位置使用正确匹配的天线。

### 为什么其他节点能听到我的 1 W 无线电，而我却听不到它们？

功率较低的节点即使在其回复过弱、你的无线电无法解码时，仍可能收到你的 1 W 发射。这就是**非对称链路**。更高的发射功率可以扩大你的发出距离，但不会提高接收机灵敏度。接收机附近的干扰也可能掩盖回复。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 兼容天线

请使用与工作频率匹配且支持至少 1 W 射频输入功率的 LoRa 天线。

### 为什么我的位置在其他节点上有偏移？

通过蓝牙连接 Wio Tracker L1 1W 时，Meshtastic 应用会显示设备的全精度 GPS 定位结果。其他节点看到的是设备在信道上广播的位置。默认情况下，信道的 **Position precision** 为 13 位（约 ±2.9 km），因此共享位置可能与实际位置相距一段距离。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location turned off with the precision slider set to ±2.9 km" width={300} height="auto" /></p>

要共享全精度位置：

1. 在 Meshtastic 应用中，打开 **Channels** 并选择用于共享位置的信道。
2. 开启 **Precise location**，将位置精度设置为 **32 位**。
3. 在每台需要共享全精度位置的设备上重复此操作。每个发送设备控制自身广播的位置精度。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location turned on for full-precision position sharing" width={300} height="auto" /></p>

要通过 CLI 应用相同设置，请使用要配置的信道索引。对于信道 0，请运行：

```shell
meshtastic --ch-set module_settings.position_precision 32 --ch-index 0
```

:::note
在固件 2.8 及更高版本中，公共信道（无密钥、使用默认密钥或单字节密钥）的位置精度限制为 15 位（约 729 m）。要共享全精度位置，请使用带随机密钥的私有信道。
:::

## 资源

- [Wio Tracker L1 1W 型号对比与规格](/cn/wio_tracker_l1_1w_intro/)
- [Wio Tracker L1 1W 引脚列表](/cn/wio_tracker_l1_1w_intro/#引脚列表)
- [Meshtastic 环境遥测配置](https://meshtastic.org/docs/configuration/module/telemetry/)
- [Meshtastic LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)
- [Seeed Studio 技术支持](https://www.seeedstudio.com/contacts)

## 技术支持与产品讨论

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
