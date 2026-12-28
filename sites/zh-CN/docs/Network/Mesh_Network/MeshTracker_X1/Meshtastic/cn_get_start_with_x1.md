---
description: 开始使用适用于 Meshtastic 的 SenseCAP MeshTracker X1。本教程将介绍该设备的设置指南和常见问题指南
title: 开始使用 Meshtastic
keywords:
  - 追踪器
  - Meshtastic
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /x1_get_started_for_meshtastic
sku: 100087698
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-07-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/
---
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

:::danger note
当设备处于以下状态时，请不要手动重启或关闭电源。否则设备可能会损坏。
1. 尚未完成消息传输过程
2. 正在被配置
:::


## 入门指南

### 快速预览

<div className="table-center">
  <video width="730" height="500" autoPlay muted playsInline controls>
    <source
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/x1-open-box.mp4"
      type="video/mp4"
    />
    您的浏览器不支持 video 标签。
  </video>
</div>


### 打开设备电源

短按一次按键即可打开设备电源。此时会有一个上升的提示音，并且绿色 🟢 指示灯会常亮约 1 秒。

:::tip
如果按下按键后设备没有响应，请先为其充电。请不要使用快充充电器。
::: 

### 关闭设备电源

长按按键超过 5 秒。蜂鸣器发出三声提示音后，设备将关机。

### 通过 App 连接

下载 `Meshtastic` App：

- [IOS App](https://apps.apple.com/us/app/meshtastic/id1586432531)
- [Android App](https://play.google.com/store/apps/details?id=com.geeksville.mesh&referrer=utm_source=downloads-page)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="IOS App">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `Pair` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1PinCodee.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### 配置 LoRa

为了开始在 Mesh 网络中通信，您必须先设置所在区域。该设置会控制设备使用的频率范围，应根据您所在的地区进行设置。

<Tabs>
<TabItem value="ios" label="IOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**区域列表**

|**区域代码**|**描述**|**频率范围 (MHz)**|**占空比 (%)**|**功率限制 (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|N/A|N/A|N/A|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

更多完整列表请参考 [LoRa Region by Country](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，以滚动 1 小时为周期、每分钟计算一次。当达到限制时，您的设备将停止发射，直到再次被允许。
:::

现在您已经在设备上设置好了 LoRa 区域，可以继续配置任意适合您需求的 [LoRa Configs](https://meshtastic.org/docs/configuration/radio/lora/)。

### 设备状态

<table>
  <tr>
    <th colspan="2">指示灯状态</th>
    <th colspan="1">设备状态</th>
  </tr>
  <tr>
    <td rowspan="4">🟢green</td>
    <td>常亮</td>
    <td>设备开机中</td>
  </tr>
  <tr>
    <td>快速闪烁 </td>
    <td>正常运行</td>
  </tr>
  <tr>
    <td>慢速闪烁 </td>
    <td>充电中</td>
  </tr>
 <tr>
    <td>常亮</td>
    <td>已充满</td>
  </tr>
  <tr>
    <td>🔴Red</td>
    <td>闪烁</td>
    <td>电量低</td>
  </tr>
    <tr>
    <td>⚪️white</td>
    <td>常亮</td>
    <td>DFU 模式/Bootloader 模式</td>
  </tr>
</table>

### 按键控制

<table>
  <tr>
    <th colspan="1">按键操作</th>
    <th colspan="1">设备响应</th>
  </tr>
  <tr>
   <td>单击一次（关机状态）</td>
    <td>设备开机</td>
  </tr>
  <tr>
   <td>长按 5 秒</td>
    <td>设备关机</td>
  </tr>
  <tr>
    <td>双击</td>
    <td>广播节点 ID 和位置信息</td>
  </tr>
  <tr>
    <td>三击</td>
    <td>打开/关闭 GPS</td>
  </tr>
  <tr>
    <td>四击</td>
    <td>临时打开/关闭蜂鸣器</td>
  </tr>
</table>

## 刷写固件

:::caution note
请 `不要使用 OTA` 更新固件，这可能会导致设备完全损坏。详细信息请[点击这里](https://meshtastic.org/docs/getting-started/flashing-firmware/nrf52/ota/)
:::

**出厂固件**

X1 出厂时已预装 Meshtastic 固件 **v2.7.23**（[`firmware-mesh-tracker-x1-2.7.23.2546839.uf2`](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/firmware-mesh-tracker-x1-2.7.23.2546839.uf2)）。如果您想恢复出厂固件，可以下载此版本并通过 Web Flasher 或 DFU 模式进行刷写。

:::note
**为什么 X1 没有 v2.7.26 版本的固件？**

Meshtastic 团队在 X1 发布之前就将 v2.7.26 发布为稳定版本，因此没有为该设备制作专门的 v2.7.26 构建。官方团队也决定不再将 v2.8 的错误修复回移到 v2.7 分支，因此之后也不会新增该版本。如果您需要最新的修复，请通过 Web Flasher 刷写最新的稳定版本。
:::

#### 步骤 1：进入 DFU 模式

通过 Web Flasher 进入 DFU 模式。如果多次失败，请手动进入 DFU 模式。

<Tabs>
<TabItem value="method1" label="通过 Web Flasher">

访问 [Meshtastic Web Flasher](https://flasher.meshtastic.org/)。

将设备连接到电脑，在设备列表中选择 `SenseCAP Mesh Tracker X1` 并选择最新固件，然后点击 `Flash`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SelectX1111.png" alt="pir" width={800} height="auto" /></p>

点击 `Enter DFU Mode`，此时会出现一个名为 `X1 xxx` 的串口。点击并连接它。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SerialSelectionX111.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="method2" label="手动进入">

尝试手动进入 DFU 模式：按住设备按键不放，然后**迅速**通过 USB 线将设备连接到电脑，保持按键按下，直到白色 ⚪️ 指示灯亮起。

:::warning
要成功进入 DFU 模式，需要快速完成上述操作。您可能需要多次尝试。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

当 X1 处于 DFU 模式时，白色 ⚪️ 指示灯会常亮。同时，您的电脑上应出现一个名为 `X1` 的驱动器。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

#### 步骤 2：擦除 Flash

在刷写固件之前，请先进行擦除操作！

点击 `trash` 图标。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EraseX11.png" alt="pir" width={800} height="auto" /></p>

下载擦除固件，并将其复制到该驱动器中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashFirmwareX11.png" alt="pir" width={800} height="auto" /></p>

此过程可能需要一些时间；请等待该驱动器消失。

#### 步骤 3：刷写固件

选择最新固件，并下载 `UF2` 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashClick.png" alt="pir" width={800} height="auto" /></p>

将 UF2 文件复制到 DFU 驱动器中。文件复制完成并且设备重启后，固件就会被刷写。

## 进阶教程

### 配置 GPS

请将 GPS 设置为启用状态。您可以调整更新间隔和广播间隔，以获取更加实时的位置数据。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

对于 IOS，请打开 `Accurate Location`。否则定位可能会出现偏差。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### 通过网页连接

如果您想在网页端发送文本消息并与其他节点通信，现在可以将设备连接到 [Meshtastic 网站](https://client.meshtastic.org/messages/broadcast/0)。 

  步骤 1：打开网页

    [点击这里](https://client.meshtastic.org/messages/broadcast/0) 进入网页。

  步骤 2：添加新设备 

    点击 “+ New Connection”。 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    有两种连接方式，您可以选择自己喜欢的方式。

<Tabs>

<TabItem value="11" label="Bluetooth">


    选择 Bluetooth。在弹出的窗口中选择设备 ID。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="12" label="Serial">

    选择串口方式。打开设备管理器查看设备连接到哪个端口。在弹出窗口中选择该端口。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>
</Tabs>

  你的设备会显示在列表中。点击进行连接。如果连接成功，你可以直接在网页上看到设备状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Websitestatus.png" alt="pir" width={300} height="auto" /></p>

### 配置传感器

|传感器|说明|
|-|-|
|气压|✅|
|6 轴传感器（后续版本）|✅|
|3 轴传感器（后续版本）|✅|

**蜂鸣器和 LED 配置**

||类型|输出引脚|
|-|-|-|
|蜂鸣器|PWM 蜂鸣器|25|
|LED|RGB|R:03<br/>G:24<br/>B:28|
|振动|-|05|

<Tabs>
<TabItem value="ios" label="IOS App">

进入 `Settings` -> `External Notification` -> 启用 `GPIO` -> 设置 `Output Pin GPIO`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-en.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

进入 `Settings` -> `External Notification` -> 启用 `GPIO` -> 设置 `Output Pin GPIO`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-an.png" alt="pir" width={500} height="auto" /></p>

</TabItem>
</Tabs>

更多详情请查看 [External Notification Config](https://meshtastic.org/docs/configuration/module/external-notification/)。

:::tip
在你更新设备配置后，设备会重启，这可能需要一些时间。
:::

### 配置铃声

进入 `Settings` -> `Ringtone Config`，然后输入你想用于外部通知的 RTTTL 铃声字符串。

<Tabs>
<TabItem value="ios" label="IOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: Item Get">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="Super Mario Theme (Short)">

```plain
24:d=4,o=5,b=100:16e6,16e6,32p,8e6,16c6,8e6,8g6,8p,8g
```
</TabItem>

<TabItem value="15" label="Mario Coin">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="Nokia Ringtone">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="Mario Power-Up">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="Morse Code CQ">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

### 配置蜂鸣器

蜂鸣器默认启用。如果你想禁用蜂鸣器，请将 `Alert Message buzzer`、`Alert bell buzzer` 和 `Use PWM buzzer` 设置为如下截图所示。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/buzzer.png" alt="pir" width={200} height="auto" /></p>

### 配置消息提醒

消息提醒可以在 `External Notification` 中进行配置。

<Tabs>

<TabItem value="aaa" label="IOS">

进入 `Setting` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ExternalNotificationIOS.png" alt="pir" width={300} height="auto" /></p>

你可以配置为 `buzzer off + vibra off`。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IONotificationOff.png" alt="pir" width={600} height="auto" /></p>

或者 `buzzer on + vibra on`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IOSNotificationOn.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="bbb" label="Android">

进入 `Setting` -> `Module Configuration` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Module_Notification_Android.png" alt="pir" width={600} height="auto" /></p>

启用 `External notification enabled`，然后你可以配置为 `buzzer only`、`vibra only` 或 `buzzer on + vibra on`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/NotificationSettingConfig.png" alt="pir" width={900} height="auto" /></p>

禁用 `External notification enabled`，然后你可以配置为 `buzzer off + vibra off`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Notificationoff.jpg" alt="pir" width={300} height="auto" /></p>


</TabItem>

</Tabs>

## 常见问题


### 如何查看设备 ID

<Tabs>
<TabItem value="23" label="Check the device back">
MAC 地址的 `后四位` 即为设备 ID

例如，下方设备的设备 ID 为 `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="22" label="Via Serial Tool">
访问 [Meshtastic Web Flasher](https://flasher.meshtastic.org/).<br/>

 点击 `Open Serial Monitor`，将设备连接到电脑，查看串口日志，关键字 `using nodenum`。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/monitor2.png" alt="pir" width={800} height="auto" /></p>

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/UsingNodeName.png" alt="pir" width={800} height="auto" /></p>


</TabItem>
</Tabs>

### 如何重启设备

按住按键，然后连接充电线，并立即松开按键。

### 温度读数精度

温度数据是从气压计中读取的，而不是来自独立的温度传感器。设备在运行时会产生热量，因此测得的温度会高于实际温度。

### 功耗

你可以通过 [Power Consumption Table](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ffiles.seeedstudio.com%2Fwiki%2FSenseCAP%2FMeshTrackerX1%2FX1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx&wdOrigin=BROWSELINK) 来计算功耗。该设备配备了高压电池。当电池电量较低时，会加速放电过程。该设备配备了高压电池。当电池电量较低时，会加速放电过程。因此你会注意到，当电池电量较低时，设备的耗电速度会非常快。

### 为什么消息只能单向送达？

如果你经常能收到另一个节点的消息，但你的回复很少能到达对方，可能存在**非对称链路**。例如，高功率节点即使在你的回复过弱、对方无法接收时，仍可能把消息送到你这里。该节点附近的干扰也可能掩盖你的回复。仅一次消息丢失并不能说明存在硬件故障。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 为什么其他节点上显示的位置有偏移？

这是预期行为，而不是 GPS 或硬件故障。每个信道都有一个**位置精度（Position precision）**设置，默认是 **13 bits**。这会将你广播的每个位置四舍五入到约 ±2.9 km 的网格（共享信道的隐私默认设置），而你自己的设备通过蓝牙显示的是全精度定位——因此你在本机上看到的位置是准确的，但其他节点看到的会有偏移。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

如需发送全精度位置，请在**每一台**设备上启用：

1. 在 Meshtastic 应用中打开 **Channels** 并点击你的信道。
2. 打开 **Precise location**（将精度设置为 32 = 全精度）。
3. 在每台设备上重复上述操作——该设置在发送端生效。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

CLI 备用方式：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注意（固件 2.8+）：** 公共信道（无密钥、默认密钥或单字节密钥）被限制为 15 bits（约 729 m）。如需全精度，请使用**带随机密钥的私有信道**。

## 故障排查

### 固件更新失败 / OTA 恢复

如果你的 SenseCAP MeshTracker X1 无法启动、无响应，或者在固件更新后白色 ⚪️ LED 一直常亮，设备可能卡在 DFU 模式。请尝试以下操作：

1. 强制重启以退出 DFU 模式：拔下 USB 充电线，按住设备按键，连接 USB 充电线，并立即松开按键。不要一直按住按键——在连接线缆后继续按住超过 3 秒会使设备再次进入 DFU 模式。
2. 检查设备是否能正常启动。如果仍然不能，使用 USB 数据线将设备连接到电脑，并按照 [Step 1: Enter DFU mode](#step-1-enter-dfu-mode) 操作，然后执行 [Step 2: Flash Erase](#step-2-flash-erase) 和 [Step 3: Flash Firmware](#step-3-flash-firmware) 重新安装 Meshtastic 固件。
3. 如果设备仍然无法恢复，请按照 [Bootloader Installation](#bootloader-installation) 重新烧录 bootloader，然后重新安装应用固件。

在固件擦除或烧录过程中，请不要强制重启或拔掉 USB 线。如果设备无法进入 DFU 模式或无法被电脑识别，请联系技术支持。

### 设备始终无法开机

- 当 LED 指示灯和蜂鸣器未激活时，设备可能看起来像是关机状态。在执行上述步骤之前，建议先 `check the following parameters`：

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/LEDLightEnable.png" alt="pir" width={600} height="auto" /></p>

- 使用一根已知正常工作的 USB 线连续为设备 `charge the device` 充电 1–2 小时，以确保电池有足够电量唤醒系统。

- 如果设备在充电后仍然没有响应，请按如下方式 `perform a hard reset`：拔下 USB 线。按住按键不放，然后插入 USB 线，随后立即松开按键。 

 - 如果仍然无效，将 USB 线连接到电脑。按住设备按键，然后将设备连接到电脑，再松开按键，查看电脑中是否弹出一个磁盘。如果有，请重新安装 bootloader。

### 设备卡在启动循环中

**描述：**

设备会反复重启，串口会反复连接和断开。

**解决方案：**

- 步骤 1：尝试手动进入 DFU 模式：按住设备按键，然后**快速**通过 USB 线将设备连接到电脑，持续按住按键，直到白色 ⚪️ LED 亮起。

:::warning
要成功进入 DFU 模式，需要快速完成此操作。你可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

如果白灯常亮，则表示设备处于 DFU 模式。

- 步骤 2：[擦除 Flash](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#step-2-flash-erase)

- 步骤 3：[烧录固件](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#step-3-flash-firmware)

### Bootloader 安装


- [Bootloader 下载](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Bootloader.zip)

:::danger note
在烧录 bootloader 时，请确保线缆连接稳定，并且在烧录过程中**不要**断开连接。
:::

**步骤 1：安装 Adafruit-nrfutil**

对于 Windows 用户，同时按下 "Win" 键和 "r" 键，然后在弹出的窗口中输入 "cmd"，再按 "Enter"。这样可以打开命令行。 

对于 Mac 用户，同时按下 "Command" 键和 "Space" 键，以打开 Spotlight。然后输入 "termial"，按 "Return"。这样可以打开命令行。 

**前置条件**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

在命令行中检查 Python 和 pip 是否已成功安装。

```
python --version
```

```
python -m pip --version
```

然后应该会出现 "Python xxx" 和 "pip xxx"。如果没有，请尝试重新安装 Python。

这是安装最新版本的推荐方法：

```
pip3 install --user adafruit-nrfutil
```

检查安装路径：

```
python -m pip show adafruit-nrfutil
```

这是安装位置：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

对于 Windows 用户，可能需要手动添加路径。复制上一步显示的安装位置，然后按如下方式添加：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**步骤 2：检查端口号**

将设备连接到电脑，并检查端口号。

对于 Windows 用户，打开设备管理器，进入 `port`，设备连接后新出现的端口号就是设备的端口号。

对于 Mac 用户，例如：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

对于 Windows 用户，例如：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**步骤 3：烧录 bootloader**

在终端或命令提示符中，进入你下载 bootloader 压缩包的目录，并执行以下命令，将端口替换为你设备的正确端口：

- **Windows 平台**：

```
adafruit-nrfutil --verbose dfu serial --package mesh_tracker_x1_bootloader-0.10.0-13.zip -p COMxx -b 115200 --singlebank --touch 1200
```

请将 COMXX 改为你的 COM 号。例如，如果你的设备在 com6 上，请将命令改为：

`adafruit-nrfutil --verbose dfu serial --package mesh_tracker_x1_bootloader-0.10.0-13.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 部分设备在你输入此命令后会改变端口号。因此如果安装失败，请再次检查端口号。

- **其他平台**：

```
adafruit-nrfutil --verbose dfu serial --package mesh_tracker_x1_bootloader-0.10.0-13.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

完成以上步骤后，你可以按照此[步骤](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#flash-firmware)烧录应用固件。



**2) 设备无法进入 DFU 模式，但可以检测到串口**

- 打开串口工具

- 将波特率设置为 `1200`。

- 连接设备。
   连接时指示灯会短暂闪烁。持续尝试，直到指示灯保持常亮，这意味着设备可以回到 DFU 模式，然后依次进行 [flash bootloader](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#bootloader-installation) -> [erase flash](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#step-2-flash-erase) -> [flash the firmware](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#step-3-flash-firmware)。

**3) 设备无法进入 DFU 模式，且没有串口显示**

- 按住设备按键，然后连接充电线，随后立即松开按键。当电脑上弹出一个磁盘后，你可能就能看到串口。

- 如果仍然无效，请断开充电线，将设备放置几天直至电池完全耗尽，然后重新连接充电线并再次尝试配对。

**4) 如果以上步骤都无效，请联系技术支持：support@sensecapmx.com**

 ### 设备自动关机

- **现象描述**

 - 设备开机后，过一段时间会自动关机或重启。 
 - 串口日志运行一段时间后停止。

 这可能是由于在以下状态下手动强制重启或关闭设备导致的：尚未完成消息发送过程、正在配置中……

- **故障排查**

 [点击此处](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#step-2-flash-erase) 执行 flash-erase。 

 ### 恢复出厂设置
如果你想恢复默认设置，可以执行恢复出厂设置。你可以通过两种方式进行恢复出厂设置。

- [点击此处](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#step-2-flash-erase) 擦除设备的 flash，然后重新烧录最新固件。

- 在应用中点击 `Factory Reset` 按钮。设备将自动以出厂配置重启。 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### 私信发送失败

#### NodeDB 重置

NodeDB 是本地数据库，用于存储当前 Mesh 网络中已发现节点的信息。如果你遇到无法与某个节点通信的情况，可能是因为你的 nodeDB 中保存了该节点的过期信息，你需要对其进行更新。

打开应用并连接到目标设备。进入 **Settings**->**Device**->**Device Config**->**Reset NodeDB**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

#### 交换用户信息

每个节点会周期性发送自己的节点信息，使 Mesh 中的其他节点能够“看到”和“识别”它。两个节点需要彼此交换节点信息，才能相互通信。如果你无法与列表中的某个节点收发私信，可以在应用中手动触发它们交换信息。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 重新生成私钥

每个节点都会保留自己的私钥且从不共享。要进行私密通信，两个节点会在 Mesh 网络中互相交换公钥。如果某个节点在私信传输中总是失败，尝试为其重新生成私钥——这会轮换其密钥对，因此其他节点需要重新与它的新公钥同步。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

重启故障设备以使配置生效。

:::note
在重新生成密钥后，其他设备需要重新连接该节点。因此最好先从其他设备的节点列表中删除该节点。
:::

### 信号质量

  - **SNR** 反映通信链路的质量。正常设备通常在 -7 dB 以上工作。SNR 低于 -10 dB 的设备表示性能较差。

  - **RSSI** 由设备及其周围环境共同决定。正常设备通常在 -110 dBm 以上工作。RSSI 低于 -115 dBm 的设备被认为性能较差。

      为获得最佳信号效果，请在开阔、无遮挡且干扰最小的环境中使用本设备。

### 电池映射

```bash
#define OCV_ARRAY 4290, 4118, 4002, 3889, 3798, 3728, 3677, 3643, 3594, 3500, 3100
```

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
