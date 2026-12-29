---
description: 开始使用适用于 Meshtastic 的 SenseCAP MeshTracker X1。本教程将介绍设备的设置指南和常见问题解答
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

:::danger 注意
当设备处于以下状态时，请勿手动重启或关闭设备，否则设备可能无法使用。
1. 消息传输过程尚未完成
2. 正在配置
:::


## 入门指南

### 快速预览

<div className="table-center">
  <video width="730" height="500" autoPlay muted playsInline controls>
    <source
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/x1-open-box.mp4"
      type="video/mp4"
    />
    您的浏览器不支持视频标签。
  </video>
</div>


### 开启设备

按一下按钮即可开启设备。设备会播放一段上升的提示音，绿色 🟢 LED 指示灯将常亮约 1 秒。

:::tip
如果按下按钮后设备没有响应，请先为其充电。请勿使用快充充电器。
::: 

### 关闭设备

按住按钮超过 5 秒。蜂鸣器发出三声提示音后，设备将关闭。

### 通过应用连接

下载 `Meshtastic` 应用：

- [iOS 应用](https://apps.apple.com/us/app/meshtastic/id1586432531)
- [Android 应用](https://play.google.com/store/apps/details?id=com.geeksville.mesh&referrer=utm_source=downloads-page)

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS 应用">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `Pair` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1PinCodee.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### 配置 LoRa

要开始通过网状网络通信，必须设置所在地区。此设置决定设备使用的频率范围，应根据您所在的地区进行设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**地区列表**

|**地区代码**|**说明**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

有关更完整的列表，请参阅[各国家和地区的 LoRa 区域设置](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，该限制每分钟按滚动的 1 小时窗口计算。如果达到限制，设备将停止传输，直到再次允许传输为止。
:::

现在您已在设备上设置了 LoRa 地区，可以继续根据需要调整各项 [LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

### 设备状态

<table>
  <tr>
    <th colspan="2">指示灯状态</th>
    <th colspan="1">设备状态</th>
  </tr>
  <tr>
    <td rowspan="4">🟢绿色</td>
    <td>常亮</td>
    <td>设备正在开机</td>
  </tr>
  <tr>
    <td>快速闪烁 </td>
    <td>正常运行</td>
  </tr>
  <tr>
    <td>缓慢闪烁 </td>
    <td>正在充电</td>
  </tr>
 <tr>
    <td>常亮</td>
    <td>已充满电</td>
  </tr>
  <tr>
    <td>🔴红色</td>
    <td>闪烁</td>
    <td>电量低</td>
  </tr>
    <tr>
    <td>⚪️白色</td>
    <td>常亮</td>
    <td>DFU 模式/引导加载程序模式</td>
  </tr>
</table>

### 按钮控制

<table>
  <tr>
    <th colspan="1">按钮操作</th>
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
    <td>广播节点 ID 和位置</td>
  </tr>
  <tr>
    <td>三击</td>
    <td>开启/关闭 GPS</td>
  </tr>
  <tr>
    <td>四击</td>
    <td>临时开启/关闭蜂鸣器</td>
  </tr>
</table>

## 烧录固件

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

### 通过 USB 烧录 Meshtastic

**出厂固件**

X1 出厂时预装了 Meshtastic 固件 **v2.7.23**（[`firmware-mesh-tracker-x1-2.7.23.2546839.uf2`](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/firmware-mesh-tracker-x1-2.7.23.2546839.uf2)）。如果要恢复出厂固件，可以下载此版本并通过网页烧录工具或 DFU 模式进行烧录。

:::note
**为什么没有适用于 X1 的 v2.7.26 构建版本？**

Meshtastic 团队在 X1 发布之前发布了稳定版 v2.7.26，因此没有为该设备制作专用的 v2.7.26 构建版本。官方团队也决定不将 v2.8 的错误修复移植到 v2.7 分支，因此后续也不会添加此类构建版本。如果需要最新修复，请通过网页烧录工具烧录最新的稳定版本。
:::

#### 第 1 步：进入 DFU 模式

通过网页烧录工具进入 DFU 模式。如果多次尝试失败，请手动进入 DFU 模式。

<Tabs>
<TabItem value="method1" label="通过网页烧录工具">

访问 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。

将设备连接到电脑，选择设备 `SenseCAP Mesh Tracker X1` 和最新固件，然后点击 `Flash`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SelectX1111.png" alt="pir" width={800} height="auto" /></p>

点击 `Enter DFU Mode`，将显示一个名为 `X1 xxx` 的串口。点击并连接该串口。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/SerialSelectionX111.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="method2" label="手动进入">

尝试手动进入 DFU 模式：按住设备按钮，然后通过 USB 线将设备**快速**连接到电脑，继续按住按钮，直到白色 ⚪️ LED 指示灯亮起。

:::warning
要成功进入 DFU 模式，需要快速完成此操作。您可能需要多次尝试。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

如果 X1 处于 DFU 模式，白色 ⚪️ LED 指示灯将常亮。电脑上还应显示一个名为 `X1` 的驱动器。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

#### 第 2 步：擦除闪存

烧录固件之前，请先擦除闪存！

点击 `trash` 图标。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EraseX11.png" alt="pir" width={800} height="auto" /></p>

下载擦除固件并将其复制到驱动器。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashFirmwareX11.png" alt="pir" width={800} height="auto" /></p>

此过程可能需要一些时间；请等待驱动器消失。

#### 第 3 步：烧录固件

选择最新固件，并下载 `UF2` 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/FlashClick.png" alt="pir" width={800} height="auto" /></p>

将 UF2 文件复制到 DFU 驱动器。文件复制完成且设备重启后，固件即完成烧录。

</TabItem>

<TabItem value="ota" label="OTA">

### 通过蓝牙更新 Meshtastic（OTA）

如果 X1 能够正常启动，且其引导加载程序支持蓝牙设备固件更新（DFU），请使用此方法。若要恢复出厂固件，或设备无法通过蓝牙连接，请选择 **USB** 选项卡。

:::caution
开始前请为 X1 充电。[nRF52 OTA 更新](https://meshtastic.org/docs/getting-started/flashing-firmware/nrf52/ota/)中断后可能需要[通过 USB 恢复](#故障排除)。在整个传输过程中，请保持手机处于唤醒状态并靠近 X1。
:::

#### 从 GitHub 下载 X1 OTA 软件包

1. 打开 [Meshtastic 固件发布页面](https://github.com/meshtastic/firmware/releases)，选择包含 X1 的发布版本。请跳过 v2.7.26，该版本没有适用于 X1 的构建版本。

2. 展开 **Assets**，如有需要，点击 **Show all assets**。下载 `firmware-nrf52840-<version>.zip`。请跳过调试文件和源代码压缩包。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

3. 将下载的压缩包解压一次。在解压后的文件夹中搜索 `seeed_mesh_tracker_X1`，找到以 `-ota.zip` 结尾的文件。例如，构建版本 2.8.4.518d1da 的 X1 软件包为 `firmware-seeed_mesh_tracker_X1-2.8.4.518d1da-ota.zip`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshtastic-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

4. **保持内部 OTA ZIP 文件完整。** 如果是在电脑上下载的，请将该 ZIP 文件复制到手机。如果压缩包中没有匹配的 X1 OTA ZIP 文件，请选择其他版本。外层压缩包和 USB `.uf2` 文件均不能在 nRF 应用中使用。

#### 使用 nRF Device Firmware Update 上传

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

从 [Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu) 安装 Nordic Semiconductor 的 **nRF Device Firmware Update**。打开蓝牙并允许应用扫描附近的设备。

1. 记下 X1 的蓝牙名称，并在 Meshtastic 应用中断开连接。
2. 打开 **nRF Device Firmware Update**。在 **File** 下，点击 **Select** 并选择上面保存的 X1 `-ota.zip` 文件。
3. 在 **Device** 下，点击 **Select**，根据蓝牙名称选择 X1。如果 X1 已处于 DFU 模式，请选择其 DFU 条目。
4. 点击 **Upload**。出现 **Uploading** 后，保持应用打开并让 X1 保持通电，直到出现 **Completed**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_ING_meshtastic.jpg" alt="Meshtastic X1 firmware uploading at 3 percent" width={320} height="auto" /></p>

5. 等待 X1 重启。在 Meshtastic 中重新连接，并检查固件版本是否与下载的版本一致。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_OTA_Finished_meshtastic.jpg" alt="Meshtastic OTA update completed on Android" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

从 [App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660) 安装 Nordic Semiconductor 的 **nRF Device Firmware Update**。打开蓝牙并允许应用扫描附近的设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. 将 X1 `-ota.zip` 文件保存到 iPhone 的 **Files** 中。保持此 ZIP 文件完整。
2. 记下 X1 的蓝牙名称，并在 Meshtastic 应用中断开连接。
3. 打开 **nRF Device Firmware Update**。点击 **File → Select**，然后在 **Files** 中选择 X1 OTA ZIP 文件。
4. 点击 **Device → Select**，根据蓝牙名称选择 X1。如果设备已处于 DFU 模式，请选择其 DFU 条目。
5. 点击 **Upload**。保持应用打开且屏幕常亮，直到出现 **Completed**。
6. 等待 X1 重启，然后在 Meshtastic 中重新连接并验证固件版本。

</TabItem>
</Tabs>

</TabItem>
</Tabs>

## 进阶教程

### 配置 GPS

请启用 GPS。您可以调整更新间隔和广播间隔，以获取更及时的位置信息。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

对于 iOS，请开启 `Accurate Location`。否则，定位可能出现偏差。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### 通过网站连接

如果您想在网站上发送文本消息并与其他节点通信，现在可以将设备连接到 [Meshtastic 网站](https://client.meshtastic.org/messages/broadcast/0)。

  步骤 1：打开网站

    [点击此处](https://client.meshtastic.org/messages/broadcast/0)前往网站。

  步骤 2：添加新设备

    点击 "+ New Connection"。

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    有两种连接方式，您可以选择自己喜欢的方式。

<Tabs>

<TabItem value="11" label="蓝牙">


    选择蓝牙。在弹出窗口中选择设备 ID。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="12" label="串口">

    选择串口连接方式。打开设备管理器，查看设备连接到哪个端口。在弹出窗口中选择该端口。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>
</Tabs>

  您的设备将显示在列表中。点击以连接。如果连接成功，您可以直接在网站上查看设备状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Websitestatus.png" alt="pir" width={300} height="auto" /></p>

### 配置传感器

|传感器|说明|
|-|-|
|气压|✅|
|六轴传感器（未来版本）|✅|
|三轴传感器（未来版本）|✅|

**蜂鸣器和 LED 配置**

||类型|输出引脚|
|-|-|-|
|蜂鸣器|PWM 蜂鸣器|25|
|LED|RGB|R:03<br/>G:24<br/>B:28|
|振动器|-|05|

<Tabs>
<TabItem value="ios" label="iOS 应用">

依次进入 `Settings` -> `External Notification` -> 启用 `GPIO` -> 设置 `Output Pin GPIO`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-en.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

依次进入 `Settings` -> `External Notification` -> 启用 `GPIO` -> 设置 `Output Pin GPIO`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer-an.png" alt="pir" width={500} height="auto" /></p>

</TabItem>
</Tabs>

有关更多详情，请参阅[外部通知配置](https://meshtastic.org/docs/configuration/module/external-notification/)。

:::tip
更新设备配置后，设备将重启，这可能需要一些时间。
:::

### 配置铃声

依次进入 `Settings` -> `Ringtone Config`，然后输入要用于外部通知的 RTTTL 铃声字符串。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="pir" width={500} height="auto" /></p>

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

### 配置蜂鸣器

蜂鸣器默认启用。如果要禁用蜂鸣器，请按照以下截图设置 `Alert Message buzzer`、`Alert bell buzzer` 和 `Use PWM buzzer`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/buzzer.png" alt="pir" width={200} height="auto" /></p>

### 配置消息提醒

可以在 `External Notification` 中配置消息提醒。

<Tabs>

<TabItem value="aaa" label="iOS">

依次进入 `Setting` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ExternalNotificationIOS.png" alt="pir" width={300} height="auto" /></p>

您可以配置为 `buzzer off + vibra off`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IONotificationOff.png" alt="pir" width={600} height="auto" /></p>

或者 `buzzer on + vibra on`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IOSNotificationOn.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="bbb" label="Android">

依次进入 `Setting` -> `Module Configuration` -> `External Notification`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Module_Notification_Android.png" alt="pir" width={600} height="auto" /></p>

启用 `External notification enabled`，然后可以配置为 `buzzer only`、`vibra only` 或 `buzzer on + vibra on`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/NotificationSettingConfig.png" alt="pir" width={900} height="auto" /></p>

禁用 `External notification enabled`，然后可以配置为 `buzzer off + vibra off`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Notificationoff.jpg" alt="pir" width={300} height="auto" /></p>


</TabItem>

</Tabs>

## 常见问题


### 如何查看设备 ID

<Tabs>
<TabItem value="23" label="查看设备背面">
MAC 地址的`last four digits`是设备 ID

例如，下方设备的设备 ID 为 `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="22" label="通过串口工具">
访问 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。<br/>

 点击 `Open Serial Monitor`，将设备连接到电脑，查看串口日志，搜索关键词 `using nodenum`。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/monitor2.png" alt="pir" width={800} height="auto" /></p>

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/UsingNodeName.png" alt="pir" width={800} height="auto" /></p>


</TabItem>
</Tabs>

### 如何重启设备

按住按钮，然后连接充电线，并立即松开按钮。

### 温度读数精度

温度数据读取自气压计，而非独立的温度传感器。设备运行时会产生热量，因此测得的温度会高于实际温度。

### 功耗

您可以通过[功耗表](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ffiles.seeedstudio.com%2Fwiki%2FSenseCAP%2FMeshTrackerX1%2FX1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx&wdOrigin=BROWSELINK)计算功耗。该设备配备高电压电池。当电池电量较低时，放电过程会加快。该设备配备高电压电池。当电池电量较低时，放电过程会加快。因此，您会注意到设备在低电量时耗电非常快。

### 为什么消息只能单向送达？

如果您经常收到另一个节点的消息，但您的回复很少能送达该节点，可能存在**非对称链路**。例如，高功率节点的信号可能能够到达您这里，但您的回复信号太弱，对方无法接收。该节点附近的干扰也可能掩盖您的回复。仅凭一次消息未送达并不能说明硬件存在故障。

1. 检查两个无线电设备是否使用相同的区域、调制解调器预设和频率时隙。进行信道测试时，请确保信道名称和密钥一致。
2. 在开阔区域内近距离轮流通过该信道发送几条带编号的消息。检查两端实际收到的消息编号。广播确认可能仅表示另一个节点转发了该消息。
3. 在原来的距离下重复测试。如果只有一个方向的通信变得不可靠，请抬高天线，或将接收节点移离附近的发射设备，然后重试。

### 为什么其他节点看到的我的位置有偏移？

这是预期行为，并非 GPS 或硬件故障。每个信道都有 **Position precision** 设置，默认为 **13 位**。该设置会将您广播的每个位置取整到约 ±2.9 公里的网格上（这是共享信道的默认隐私设置），而您自己的设备通过蓝牙显示完整精度的定位结果，因此您看到的自身位置准确，但其他节点看到的位置会有偏移。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

要发送完整精度的位置，请在**每台**设备上启用该功能：

1. 在 Meshtastic 应用中打开 **Channels**，然后点击您的信道。
2. 开启 **Precise location**（将精度设为 32，即完整精度）。
3. 在每台设备上重复操作——该设置在发送端生效。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

命令行替代方法：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注意（固件 2.8 及以上版本）：**公共信道（无密钥、使用默认密钥或单字节密钥）的精度限制为 15 位（约 729 米）。要使用完整精度，请使用**带随机密钥的私有信道**。

## 故障排除

### 固件更新失败 / OTA 恢复

如果您的 SenseCAP MeshTracker X1 在固件更新后无法启动、无响应，或白色 ⚪️ LED 持续亮起，设备可能卡在 DFU 模式。请尝试以下操作：

1. 强制重启以退出 DFU 模式：断开 USB 充电线，按住设备按钮，连接 USB 充电线，然后立即松开按钮。不要持续按住按钮——连接充电线后按住按钮超过 3 秒会强制设备重新进入 DFU 模式。
2. 检查设备是否正常启动。如果没有，请使用 USB 数据线将设备连接到电脑，按照[步骤 1：进入 DFU 模式](#步骤-1：进入-DFU-模式)操作，然后执行[步骤 2：擦除闪存](#步骤-2：擦除闪存)和[步骤 3：烧录固件](#步骤-3：烧录固件)，重新安装 Meshtastic 固件。
3. 如果设备仍无法恢复，请按照[引导程序安装](#引导程序安装)重新烧录引导程序，然后重新安装应用固件。

擦除或烧录固件时，请勿强制重启或拔下 USB 线缆。如果设备无法进入 DFU 模式或无法被电脑检测到，请联系技术支持。

### 设备始终无法开机

- 当 LED 指示灯和蜂鸣器未启用时，设备可能看起来处于关机状态。执行上述步骤之前，建议`check the following parameters`：

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/LEDLightEnable.png" alt="pir" width={600} height="auto" /></p>

- 使用确认正常的 USB 线缆为设备`charge the device`，持续充电 1–2 小时，确保电池有足够的电量唤醒系统。

- 如果充电后设备仍无响应，请按以下步骤`perform a hard reset`：拔下 USB 线缆。按住按钮，然后插入 USB 线缆，接着立即松开按钮。 

 - 如果仍然无效，请将 USB 线缆连接到电脑。按住设备按钮，然后将设备连接到电脑，接着松开按钮，查看电脑上是否弹出磁盘。如果有，请重新安装引导程序

### 设备陷入启动循环

**描述：**

设备会反复重启，串口也会反复连接和断开。

**解决方法：**

- 步骤 1：尝试手动进入 DFU 模式：按住设备按钮，然后**快速**通过 USB 线缆将设备连接到电脑，持续按住按钮，直到白色 ⚪️ LED 亮起。

:::warning
要成功进入 DFU 模式，您需要快速完成此操作。可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

如果白色 LED 持续亮起，则设备已进入 DFU 模式。

- 步骤 2：[擦除闪存](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#步骤-2-闪存擦除)

- 步骤 3：[烧录固件](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#步骤-3-烧录固件)

### 引导程序安装


- [下载引导程序](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
烧录引导程序时，请确保线缆连接稳定，烧录过程中**切勿**断开连接。
:::

**步骤 1：安装 Adafruit-nrfutil**

Windows 用户请按 "Win" 键和 "r" 键，然后在弹出窗口中输入 "cmd"，再点击 "Enter"。这样即可打开命令行。 

MAC 用户请按 "Command" 键和 "Space" 键，打开 Spotlight。然后输入 "termial"，点击 "Return"。这样即可打开命令行。 

**前提条件**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

在命令行中检查 Python 和 pip 是否安装成功。

```
python --version
```

```
python -m pip --version
```

随后应显示 "Python xxx" 和 "pip xxx"。如果没有显示，请尝试重新安装 Python。

建议使用以下方法安装最新版本：

```
pip3 install --user adafruit-nrfutil
```

检查安装路径：

```
python -m pip show adafruit-nrfutil
```

这是安装位置：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

Windows 用户可能需要手动添加路径。复制上一步显示的安装位置，然后按如下方式添加：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**步骤 2：检查端口号**

将设备连接到电脑，并检查端口号。

Windows 用户请打开设备管理器，进入 `port`，设备连接后新出现的端口号即为设备端口号。

Mac 用户示例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

Windows 用户示例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**步骤 3：烧录引导程序**

在终端或命令提示符中，进入下载引导程序 zip 压缩包的目录并执行以下命令，将端口替换为设备的正确端口：

- **Windows 用户**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

请将 COMXX 替换为您的 COM 端口号。例如，如果设备位于 com6，请将命令改为：

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 输入此命令后，部分设备的端口号会发生变化。因此，如果安装失败，请再次检查端口号。

- **对于其他设备**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

完成上述步骤后，即可按照此[步骤](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#烧录固件)烧录应用固件。



**2）设备无法进入 DFU 模式，但可以检测到串口**。

- 打开串口工具

- 将波特率设置为 `1200`。

- 连接设备。
   连接时指示灯会短暂闪烁。请反复尝试，直到指示灯保持常亮，这表示设备可以重新进入 DFU 模式，然后依次[烧录引导程序](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#引导程序安装) -> [擦除闪存](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#步骤-2-擦除闪存) -> [烧录固件](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#步骤-3-烧录固件)。

**3）设备无法进入 DFU 模式，且没有显示串口**

- 按住设备按钮，然后连接充电线，随即松开按钮。电脑上弹出磁盘后，可能会显示串口。

- 如果仍然无法解决，请断开充电线，将设备放置几天，直到电池电量完全耗尽，然后连接充电线并再次尝试配对。

**4）如果上述步骤均无效，请联系技术支持：support@sensecapmx.com**

 ### 设备自动关机

- **现象描述**

 - 设备开机后，过一段时间会自动关机或重启。
 - 串口日志运行一段时间后停止。

 这可能是由于设备处于以下状态时，手动强制重启或关闭设备所致：尚未完成消息传输、正在配置等……

- **故障排查**

 [点击此处](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#步骤-2-擦除闪存)执行闪存擦除。

 ### 恢复出厂设置
如果要恢复默认设置，可以执行恢复出厂设置。有两种方法可以恢复出厂设置。

- [点击此处](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/#步骤-2-擦除闪存)擦除设备闪存，然后重新烧录最新固件。

- 点击应用中的 `Factory Reset` 按钮。设备将自动重启并恢复出厂配置。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### 私信发送失败

#### 重置 NodeDB

NodeDB 是存储当前 Mesh 网络中发现的节点信息的本地数据库。如果无法与某个节点通信，可能是因为 NodeDB 中存储了该节点的过时信息。您需要更新这些信息。

打开应用并连接目标设备。依次进入 **Settings**->**Device**->**Device Config**->**Reset NodeDB**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>

#### 交换用户信息

每个节点都会定期发送自身的节点信息，使网状网络中的其他节点能够“看到”并“识别”它。两个节点需要相互交换节点信息才能通信。如果无法与列表中的另一个节点收发私信，可以在应用中手动触发信息交换。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 重新生成私钥

每个节点都会自行保管私钥，绝不共享。为了进行私密通信，两个节点会通过网状网络相互交换公钥。如果某个节点持续无法发送私信，请尝试为其重新生成私钥——这会轮换其密钥对，因此其他节点需要重新同步其新公钥。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

重启故障设备，使配置生效。

:::note
重新生成密钥后，其他设备需要重新连接该节点。因此，最好从其他设备的节点列表中删除该节点。
:::

### 信号质量

  - **SNR** 反映通信链路的质量。正常设备的数值通常高于 -7 dB。设备的 SNR 低于 -10 dB 表示性能较差。

  - **RSSI** 由设备及其周围环境共同决定。正常设备的数值通常高于 -110 dBm。设备的 RSSI 低于 -115 dBm 则被认为性能较差。

      为获得最佳信号效果，请在开阔、无遮挡且干扰较少的区域使用设备。

### 电池电量映射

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
