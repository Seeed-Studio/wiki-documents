---
description: Wio Tracker L2 系列入门指南，介绍设备安装、固件烧录和设备连接。
title: Meshtastic 入门指南
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /get_started_with_meshtastic_wio_tracker_l2
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l2/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


:::danger 注意
当设备处于以下状态时，请勿手动重启或关闭设备，否则设备可能无法使用。

1. 消息传输过程尚未完成
2. 正在进行配置
:::

## 烧录固件


访问 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。

为 Wio Tracker `Wio Tracker L2 Pro` 和 `Wio Tracker L2` 烧录固件时，将目标设备选择为 `Seeed Wio Tracker L2`，选择最新固件，然后点击 `Flash`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Flash.png" alt="pir" width={800} height="auto" /></p>

打开设备，点击 `Enter DFU Mode`，此时会出现一个名为 `Tracker L2` 的串口，点击并连接该串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/StartFlash.png" alt="pir" width={800} height="auto" /></p>

点击 **Flash** 开始烧录。选择 **Full Erase and Install** 还会清除设备上保存的设置和频道。

如果更新失败且 L2 停止响应，请按照 [USB 恢复步骤](#烧录固件后屏幕保持黑屏)操作。

## 入门指南


### 界面切换


<Tabs>

<TabItem value="1" label="从 MUI 切换到 BaseUI">
进入设置页面 **->** 选择 `Reboot/Shutdown` **->** 长按蓝牙图标 **->** 点击 `OK`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MUIToBaseUI.png" alt="pir" width={900} height="auto" /></p>

:::tip
`long-press` 蓝牙图标时，会出现 BaseUI 切换弹窗。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LongPress.gif" alt="pir" width={250} height="auto" /></p>

如果只是点击蓝牙图标，则会进入蓝牙模式。此时，长按屏幕上显示的蓝牙图标，设备将自动重启并进入 MUI。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GoBackMUI.gif" alt="pir" width={250} height="auto" /></p>

:::

</TabItem>

<TabItem value="2" label="从 BaseUI 切换到 MUI">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BasetoMui.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

### 手机连接

**步骤 1. 查找节点 ID**

在设备贴纸上找到 MAC 地址。节点 ID 基于 MAC 地址的后四位，最后一位应 `-2`。例如，如果设备的后四位是 29CA，则实际节点 ID 应为 29c8。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MACAddress.png" alt="pir" width={300} height="auto" /></p>

**步骤 2. 进入蓝牙连接模式**

<Tabs>

<TabItem value="3" label="MUI">

进入 `Setting` 页面，点击 `Reboot/Shutdown`，然后点击 `Bluetooth icon`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

:::tip

使用 MUI 时，请先切换到蓝牙配对模式，再与手机配对，否则手机无法识别设备。
:::

设备随后将重启并进入蓝牙模式，屏幕上会显示蓝牙配对码。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothParingMode1.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="4" label="BaseUI">

设备始终处于蓝牙配对模式，无需特殊操作。

</TabItem>
</Tabs>

**步骤 2. 下载 Meshtastic 应用**

[点击此处](https://meshtastic.org/downloads/)下载 Meshtastic 应用。

**步骤 3. 与设备配对**

<Tabs>

<TabItem value="5" label="IOS">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- 输入屏幕上显示的配对码，然后点击 `Pair` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="6" label="Android">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- 输入屏幕上显示的配对码，然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="pir" width={300} height="auto" /></p>


</TabItem>
</Tabs>

### 配置 LoRa

要开始通过网状网络通信，必须设置所在地区。此设置决定设备使用的频率范围，应根据您所在的地区进行设置。

**地区列表**

|**地区代码**|**描述**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

有关更全面的列表，请参阅[各国家和地区的 LoRa 区域](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，该限制每分钟按滚动的 1 小时窗口计算。如果达到限制，设备将停止传输，直到再次允许传输。
:::

<Tabs>

<TabItem value="7" label="在 MUI 上配置">

进入 `Setting` 页面，点击 `LeoR Region`，设备将自动重启。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LoRaSetting.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="8" label="在 BaseUI 上配置">

进入 `LoRa Info` 页面，点击 `Region`，选择地区，然后点击 `OK`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BaseUILoRa.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="9" label="在手机上配置">

<Tabs>
<TabItem value="ios" label="IOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

</TabItem>

</Tabs>

现在您已在设备上设置了 LoRa 地区，可以继续根据需要调整其他 [LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

### 地图使用

<Tabs>

<TabItem value="10" label="离线地图">

**步骤 1. 启用 GPS**

您需要启用 GPS 才能获取位置。可以通过 `long pressing the position icon` 直接在设备上进行配置。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

您也可以在手机应用上进行配置。

**步骤 2. 准备 SD 卡**

您需要格式化 SD 卡并在其中安装地图。有关 SD 卡的详细使用教程，请[点击此处](/cn/l2_sd_card)查看。

**步骤 3. 安装 SD 卡**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardPlugin.gif" alt="pir" width={450} height="auto" /></p>

**步骤 4. 查看地图**

等待地图加载。成功连接 Wi-Fi 并获取位置后，设备将显示离线地图。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={450} height="auto" /></p>

</TabItem>

<TabItem value="11" label="在线地图">

**步骤 1. 启用 GPS**

您需要启用 GPS 才能获取位置。可以通过 `long pressing the position icon` 直接在设备上进行配置。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

您也可以在手机应用上进行配置。

**步骤 2. 设置并启用 Wi-Fi**

设置 Wi-Fi 名称和密码。此操作可以直接在设备上进行。 

:::tip

连接的 Wi-Fi 应为 2.4G，设备无法使用 5G Wi-Fi。

:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="pir" width={450} height="auto" /></p>

当 Wi-Fi IP 地址为空且 Wi-Fi 图标为灰色时，Wi-Fi 处于禁用状态。当显示 Wi-Fi IP 地址且 Wi-Fi 图标为白色时，Wi-Fi 处于启用状态。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

长按 `Wifi` 图标可切换状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="pir" width={450} height="auto" /></p>



**步骤 3. 查看地图**

等待地图加载。成功连接 Wi-Fi 并获取位置后，设备将显示在线地图。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


## 高级用法

### 通过网站连接

如果您想在网站上发送文本消息并与其他节点通信，现在可以将设备连接到 [Meshtastic 网站](https://client.meshtastic.org/messages/broadcast/0)。

  **步骤 1**：切换到 BaseUI

  **步骤 2**：打开网站

[点击此处](https://client.meshtastic.org/messages/broadcast/0)访问网站。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  **步骤 3**：添加新设备

    点击 "+ New Connection"。

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    选择串口连接方式。打开设备管理器，查看设备连接的端口。在弹出窗口中选择该端口。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    设备将显示在列表中。点击以连接。连接成功后，您可以直接在网站上查看设备状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### 配置 GPS

您可以调整更新间隔和广播间隔，以获取更及时的位置信息。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

对于 iOS，请开启 `Accurate Location`。否则，定位可能出现偏差。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### 传感器连接

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SensorConnection.png" alt="pir" width={500} height="auto" /></p>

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

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

- 启用遥测功能以获取传感器数据。如果要在 OLED 屏幕上显示传感器数据，请启用 `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

例如，将 Grove BME280 环境传感器（温度、湿度和气压）插入 Grove 接口后，读数可以直接显示在设备的触摸屏上：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BME280.png" alt="BME280 display effect" width={600} height="auto" /></p>

### 其他功能

<Tabs>

<TabItem value="12" label="MUI">

<Tabs>

<TabItem value="13" label="菜单栏">
| 操作方式 | 效果 |
|---|---|
| 长按主页图标 | 重新同步 |
| 长按节点列表图标 | 进入节点筛选页面 |
| 长按设置图标 | 关闭屏幕 |

</TabItem>


<TabItem value="15" label="主页">

| 操作方式 | 效果 |
|---|---|
| 点击消息图标| 跳转到消息页面 |
| 点击节点图标 | 跳转到节点页面 |
| 点击时钟图标| 切换实时时间和运行时间 |
| 长按 LoRa 图标| 关闭或开启 LoRa 发送|
| 长按通知图标| 启用或禁用通知|
| 点击通知图标| 切换声音、横幅或声音和横幅|
| 长按 GPS 图标| 开启或关闭 GPS|
| 长按 WiFi 图标| 开启或关闭 WiFi|
| 长按 MQTT 图标| 开启或关闭 MQTT|
| 点击二维码图标| 显示设备二维码 |

</TabItem>

<TabItem value="16" label="节点页面">
| 操作方式 | 效果 |
|---|---|
| 点击节点| 显示详细信息|
| 长按节点| 进入私聊|
| 查看节点位置| 在地图上显示节点位置|

</TabItem>

<TabItem value="17" label="频道页面">
长按频道可禁用或启用通知。选择并点击频道可进入聊天窗口。

</TabItem>

<TabItem value="18" label="消息页面">
长按聊天可将其删除。选择并点击聊天可进入聊天窗口。

</TabItem>

<TabItem value="19" label="设置页面">

| 操作方式 | 效果 |
|---|---|
| 用户短名称 | 更改设备短名称|
| 用户长名称 | 更改设备长名称|
| 屏幕密码 | 设置设备启动密码 |
| 配置密码 | 设置更改配置时使用的密码 |
| 区域 | 配置 LoRa 区域|
| 调制解调器预设| 配置 LoRa 预设 |
| 频道 | 编辑频道|
| 设备角色 | 配置角色 |
| WiFi | 设置 WiFi SSID 和密码 |
| 屏幕超时| 设置屏幕超时时间|
| 屏幕亮度| 设置屏幕亮度|
| 主题| 在深色和浅色背景之间切换主题 |
| 屏幕校准 | 校准屏幕|
| 语言| 切换显示语言|
| 恢复出厂设置 | 将配置恢复为默认值 |
| 重置节点数据库 | 清除节点数据 |
| 清除聊天记录 | 清除聊天记录 |
| 重启（绿色图标） | 重启设备 |
| 关机（红色图标） | 关闭设备 |

</TabItem>

<TabItem value="20" label="工具">
| 操作方式 | 效果 |
|---|---|
| 网状网络检测器| 显示检测到的活跃节点 |
| 信号扫描器| 显示所选节点的 RSSI 和 SNR |
| 路由追踪| 显示所选节点的路由路径 |
| 统计 | 显示数据包解码信息 |
| 数据包日志 | 显示设备日志|

</TabItem>
</Tabs>

</TabItem>

<TabItem value="13" label="BaseUI">

<Tabs>

<TabItem value="21" label="主页">
| 操作方式 | 效果 |
|---|---|
| 选择 "Sleep Screen" | 暂时关闭显示屏；按下用户按钮可唤醒 |
| 选择 "Send Position" | 手动向网状网络中的节点广播设备位置（加快发现速度） |

</TabItem>

<TabItem value="23" label="节点">

进入 "Node Action"

| 操作方式 | 效果 |
|---|---|
| 选择 "Favorite" | 将所选节点标记为收藏|
| 选择 "Trace Route" | 对所选节点执行路由追踪 |

</TabItem>

<TabItem value="24" label="位置">
| 操作方式 | 效果 |
|---|---|
| 选择 "GPS Toggle" | 开启或关闭 GPS|
| 选择 "GPS Format" | 切换 GPS 格式|
| 选择 "Compass Headings" | 在动态、固定和冻结航向之间切换 "N" 的显示方式 |
| 选择 "Compass Calibrate" | 启动 30 秒的指南针校准程序 |
</TabItem>

<TabItem value="25" label="LoRa">
| 操作方式 | 效果 |
|---|---|
| 选择 "LoRa Region" | 选择 LoRa 区域 |
| 选择 "Device Role" | 切换设备角色 |
| 选择 "Radio Preset" | 从可用预设中选择|

</TabItem>

<TabItem value="26" label="系统">
| 操作方式 | 效果 |
|---|---|
| 选择 "Notifications" | 启用或禁用提示音|
| 选择 "Bluetooth Toggle" | 启用或禁用蓝牙|
| 选择 "Reboot/Shutdown" | 手动重启或关闭设备|

</TabItem>

</Tabs>

</TabItem>
</Tabs>

## 常见问题

### 设备无法通过 BLE 与手机配对

- 使用 MUI 时，请先切换到蓝牙配对模式，再与手机配对。否则，手机无法识别设备。进入 `Setting` 页面，点击 `Reboot/Shutdown`，然后点击 `Bluetooth icon`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

- 使用 BaseUI 时，设置并启用 WiFi 后，只能通过网络将设备连接到手机应用。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" style={{width:350, height:'auto'}}/></div> 

### 设备无法连接到我的 WiFi

- 请确保连接的是 `2.4g Wifi`。设备无法连接 5G WiFi。通常可以在手机设置中将手机热点调整为 2.4 GHz，因此您可以先测试手机热点。

- 请在设置 WiFi 名称和密码后启用 WiFi。

当 WiFi IP 地址为空且 WiFi 图标为灰色时，WiFi 处于禁用状态。当显示 WiFi IP 地址且 WiFi 图标为白色时，WiFi 处于启用状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

### 设备自动关机

**描述**

- 设备开机后，运行一段时间便自动关机或重启。
- 串口日志运行一段时间后停止。

 这可能是由于在设备处于以下状态时手动强制重启或关机导致的：消息传输尚未完成、正在配置等……

**故障排除**

您需要擦除闪存，然后重新烧录最新固件。

### 烧录固件后屏幕仍然黑屏

如果烧录工具已完成操作或报告错误，而屏幕仍然黑屏，请按一次 **RST**（位于右侧 microSD 卡槽下方）。如果 Meshtastic 启动，则恢复完成。

如果 L2 仍无法启动，请使用 USB 下载模式重新安装固件。

1. 将电源开关拨至**关闭**位置。使用 USB-C 数据线将 L2 直接连接到计算机。
2. 按住 **U/B**（电源开关正下方的按钮）。保持按住的同时，将开关拨至**开启**位置。等待约两秒钟，然后松开 **U/B**。

   <p style={{textAlign: 'center'}}>
     <a href="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif">
       <img src="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif" alt="Holding the U/B button while sliding the Wio Tracker L2 power switch to ON, then releasing U/B." width={270} height={480} loading="lazy" />
     </a>
   </p>

3. 下载模式下屏幕会保持黑屏。在桌面版 Chrome 或 Edge 中打开 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)，选择 **Seeed Wio Tracker L2**，选择固件版本，然后点击 **Flash**。出现提示时选择 L2 的 USB 串口。如果没有出现端口，请尝试更换 USB 数据线或 USB 端口，然后重复步骤 1 和 2。
4. 保持 USB 数据线连接，直到烧录工具报告安装完成。松开 **U/B** 后，按一次 **RST** 启动 Meshtastic。

如果成功烧录后 L2 仍然黑屏，请先尝试 L2 出厂固件或 Meshtastic `2.8.2 beta`，然后再烧录所需版本。

### 恢复出厂设置

如果您想恢复默认设置，可以执行恢复出厂设置。有两种方法可以恢复出厂设置。

<Tabs>

<TabItem value="7" label="在 MUI 上配置">

进入 `Setting` 页面，点击 `Configure Reset`，选择 `Factory Reset`，然后点击 `OK`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="pir" width={900} height="auto" /></p>

设备将以默认配置重新启动。

</TabItem>

<TabItem value="9" label="在手机上配置">

点击应用中的 `Factory Reset` 按钮。设备将自动以出厂配置重新启动。 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

</TabItem>

</Tabs>

### 私信发送失败

#### 重置 NodeDB

NodeDB 是存储当前网状网络中发现的节点信息的本地数据库。如果您无法与某个节点通信，可能是因为您的 NodeDB 中存储了该节点的过时信息。您需要更新这些信息。

<Tabs>

<TabItem value="7" label="在 MUI 上配置">

进入 `Setting` 页面，点击 `Configure Reset`，选择 `NodedB Reset`，然后点击 `OK`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="pir" width={900} height="auto" /></p>

设备将重新启动。

</TabItem>

<TabItem value="9" label="在手机上配置">

打开应用并连接到目标设备。依次进入 **Settings**->**Device**->**Device Config**->**Reset NodeDB**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

</TabItem>
</Tabs>


#### 交换用户信息

每个节点都会定期发送自己的节点信息，使网状网络中的其他节点能够“看到”并“识别”它。两个节点需要相互交换节点信息才能进行通信。如果您无法与列表中的另一个节点收发私信，可以在应用中手动触发它们交换信息。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 重新生成私钥

每个节点都拥有一对公钥和私钥。交换加密私信时，发送方使用接收方的公钥加密消息，只有接收方的私钥才能解密。因此，两个节点在获知彼此的公钥后即可进行私密通信。如果某个节点持续无法发送私信，请尝试重新生成其私钥。重新生成后，请从其他设备的节点列表中删除该节点，以便它们重新连接并获取其新公钥。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

重新启动故障设备，使配置生效。

:::note
重新生成密钥后，其他设备需要重新连接该节点。因此，最好从其他设备的节点列表中删除该节点。
:::

### 信号质量

- **SNR** 反映通信链路的质量。正常设备的信噪比通常高于 -7 dB。信噪比低于 -10 dB 表示设备性能较差。

- **RSSI** 由设备及其周围环境共同决定。正常设备的接收信号强度通常高于 -110 dBm。接收信号强度低于 -115 dBm 的设备被认为性能较差。

      为获得最佳信号效果，请在开阔、无遮挡且干扰较少的区域使用设备。

### 为什么消息只能单向送达？

如果你经常能收到另一个节点的消息，但你的回复很少能到达对方，可能存在**非对称链路**。例如，高功率节点即使在你的回复过弱、对方无法接收时，仍可能把消息送到你这里。该节点附近的干扰也可能掩盖你的回复。仅一次消息丢失并不能说明存在硬件故障。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 电池电量映射

```bash
#define OCV_ARRAY 4180, 4040, 3864, 3800, 3745, 3710, 3687, 3663, 3623, 3482, 3300 
```

### 为什么我的位置在其他节点上显示有偏移？

这是预期行为，并非 GPS 或硬件故障。每个频道都有 **Position precision** 设置，默认为 **13 位**。该设置会将您广播的每个位置取整到约 ±2.9 km 的网格上（这是共享频道的默认隐私设置），而您自己的设备通过蓝牙显示完整精度的定位结果，因此您看到的位置准确，但其他节点看到的位置会有偏移。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

要发送完整精度的位置，请在**每台**设备上启用该功能：

1. 在 Meshtastic 应用中打开 **Channels**，然后点击您的频道。
2. 开启 **Precise location**（将精度设为 32，即完整精度）。
3. 在每台设备上重复操作——该设置在发送方生效。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

命令行替代方法：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注意（固件 2.8 及更高版本）：**公共频道（无密钥、使用默认密钥或单字节密钥）的精度限制为 15 位（约 729 m）。要获得完整精度，请使用**带随机密钥的私有频道**。

## 资源

- [功耗计算](https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/wio-tracker-l2%20power%20consumption%20.xlsx)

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
