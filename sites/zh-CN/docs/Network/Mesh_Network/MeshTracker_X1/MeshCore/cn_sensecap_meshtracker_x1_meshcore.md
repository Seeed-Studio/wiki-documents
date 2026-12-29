---
description: 开始使用适用于 Meshcore 的 SenseCAP MeshTracker X1。提供设备安装、固件烧录和设备连接指南。
title: 开始使用 MeshCore
keywords:
  - 追踪器
  - Meshtastic
  - 双频 GNSS
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /sensecap_meshtracker_x1_meshcore
sku: 100087698
sidebar_position: 3
last_update:
  date: 10/30/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/cn/sensecap_meshtracker_x1_meshcore/
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=640%2Cquality=75/media/catalog/product/1/-/1-1100019795-sensecap-meshtracker-x1-for-meshcore.jpeg" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html?qid=fxlglhxr_1797387019462&c_event_medium=search%3A%3Aquick_search" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 </font></span></strong>
    </a>
</div>

## 固件烧录

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

<Tabs>
<TabItem value="111" label="通过网页烧录工具">

使用 USB 数据线将设备连接到电脑。

:::warning
数据传输期间请保持 USB 数据线连接，否则可能损坏设备。
:::

访问 [Meshcore 网页烧录工具](https://meshcore.io/flasher)。

在 `Community Firmware` 分组中选择 `Seeed Studio SenseCAP MeshTracker X1`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

选择 `Companion Bluetooth`。烧录蓝牙伴侣固件的设备可以连接到应用。如果要烧录其他固件，请[点击此处](https://docs.meshcore.io/)查看教程。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

**步骤 1：擦除闪存**

点击 `Enter DFU Mode`，选择名为 "nRF xxx" 或 "TinyUSB" 的串口。然后点击 `Erase Flash` 并选择串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

如果点击 `Erase Flash` 后没有响应，请再次点击 `Enter DFU`，然后点击 `Erase Flash`，确保已成功进入 DFU 模式。

如果看到 "Flashing erase firmware:100%"，则表示设备已成功擦除。

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

**步骤 2：烧录固件**

点击 `Enter DFU Mode`，选择名为 "nRF xxx" 或 "TinyUSB" 的串口。然后点击 `Flash` 并选择串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

如果点击 `Flash` 后没有响应，请再次点击 `Enter DFU`，然后点击 `Flash`，确保已成功进入 DFU 模式。

当进度条完全填满时，表示烧录已完成。随后设备将自动重启。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="222" label="拖放">
使用 USB 数据线将设备连接到电脑。

:::warning
数据传输期间请保持 USB 数据线连接，否则可能损坏设备。
:::

访问 [Meshcore 网页烧录工具](https://meshcore.io/flasher)。

在 `Community Firmware` 分组中选择 `Seeed Studio SenseCAP MeshTracker X1`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

选择 `Companion Bluetooth`。烧录蓝牙伴侣固件的设备可以连接到应用。如果要烧录其他固件，请[点击此处](https://docs.meshcore.io/)查看教程。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

**步骤 1：擦除闪存**

下载 UF2 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseFirmware.png" alt="pir" width={800} height="auto" /></p>

尝试手动进入 DFU 模式：按住设备按钮，然后**快速**通过 USB 数据线将设备连接到电脑，持续按住按钮，直到白色 ⚪️ LED 亮起。

:::warning
要成功进入 DFU 模式，需要快速完成此操作。您可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

10～15 秒后，您会看到一个名为 `X1` 的磁盘弹出。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

将下载的 UF2 文件拖入弹出的磁盘。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

固件成功烧录后，磁盘将消失。此时设备中没有固件，因此设备`NOT`自动重启。

**步骤 2：烧录固件**

选择最新的固件版本。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/VersionSelection.png" alt="pir" width={500} height="auto" /></p>

下载 UF2 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Firmwareuf2.png" alt="pir" width={500} height="auto" /></p>

尝试手动进入 DFU 模式：按住设备按钮，然后**快速**通过 USB 数据线将设备连接到电脑，持续按住按钮，直到白色 ⚪️ LED 亮起。

:::warning
要成功进入 DFU 模式，需要快速完成此操作。您可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

10～15 秒后，您会看到一个名为 `X1` 的磁盘弹出。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

将下载的 UF2 文件拖入弹出的磁盘。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

固件成功烧录后，磁盘将消失。此时设备中没有固件，因此设备将自动重启。

</TabItem>
</Tabs>

</TabItem>

<TabItem value="ota" label="OTA">

使用 **nRF Device Firmware Update** 通过无线方式安装 MeshCore **Companion Bluetooth** 固件。开始前，请确保 X1 已充电且可通过蓝牙发现。

1. 打开 [MeshCore 发布页面](https://github.com/meshcore-dev/MeshCore/releases)，选择一个 **Companion** 版本。展开 **Assets**，必要时选择 **Show all assets**。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

2. 将 X1 蓝牙软件包保存到手机。查找以 `MeshTracker_X1_companion_radio_ble-` 开头、后接构建编号和 `.zip` 的文件，例如 `MeshTracker_X1_companion_radio_ble-v1.17.1-d929643.zip`。**保持 ZIP 文件完整，不要解压。**跳过 USB、中继器和房间服务器构建版本。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

3. 记下 X1 的蓝牙名称，然后断开它与伴侣应用的连接。按照下方适用于您手机的步骤操作。

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

从 [Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu) 安装 Nordic Semiconductor 的 **nRF Device Firmware Update**。开启蓝牙并允许应用扫描附近的设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. 打开 **nRF Device Firmware Update**。点击 **File** 旁边的 **Select**，然后选择 MeshCore 蓝牙 ZIP 文件。
2. 点击 **Device** 旁边的 **Select**，根据当前蓝牙名称选择您的 X1。
3. 点击 **Upload**。X1 进入 DFU 模式并开始上传时，请保持应用打开。将手机放在附近，直到出现 **Completed**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_MeshCore.jpg" alt="Android showing Completed for the MeshCore Bluetooth ZIP" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

从 [App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660) 安装 Nordic Semiconductor 的 **nRF Device Firmware Update**。开启蓝牙并允许应用扫描附近的设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

在 iPhone 上，**在 X1 进入 DFU 模式之后、固件开始上传之前**重新配对蓝牙。

1. 打开 **nRF Device Firmware Update**。点击 **File → Select** 并选择 MeshCore 蓝牙 ZIP 文件。点击 **Device → Select**，根据当前名称选择你的 X1，例如 `MeshCore-2`。
2. 点击 **Upload**。等待 **Bootloader enabled** 旁边出现绿色勾选标记以及 **Initializing DFU…** 消息。此时，打开 iOS 应用切换器，向上滑动 **nRF Device Firmware Update** 卡片以强制退出应用。保持 X1 开机。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_IOS_Enter_DFU_then_clear_the_app.png" alt="Bootloader enabled and Initializing DFU before closing the iOS app" width={320} height="auto" /></p>

:::warning
如果已经显示 **Uploading firmware…** 或传输百分比，请等待传输完成。传输过程中不要强制退出应用、忽略设备或关闭 X1。
:::

3. 打开 **Settings → Bluetooth**。点击 X1 旁边的信息按钮 **ⓘ**，选择 **Forget This Device**，然后点击 **Forget Device** 确认。这会清除已保存的配对信息，以便 iOS 连接到引导加载程序。

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Forget_Device.png" alt="Forget This Device and confirm Forget Device for MTX1_DFU" width={320} height="auto" /></p>

4. 重新打开 **nRF Device Firmware Update**。如有需要，再次选择相同的 ZIP 文件。点击 **Device → Select** 并选择 **`X1DFU`**。示例中的 X1 显示为 **`MTX1_DFU`**。请选择你的追踪器对应的 DFU 条目。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_ING.png" alt="Firmware uploading to MTX1_DFU on iPhone" width={320} height="auto" /></p>

5. 再次点击 **Upload**。等待显示 **DFU initialized**，然后显示 **Uploading firmware…**。保持手机屏幕常亮且应用处于打开状态，直到出现 **Completed**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Succeed.png" alt="All four progress indicators checked on iPhone" width={320} height="auto" /></p>

</TabItem>
</Tabs>

**验证更新**

出现 **Completed** 后，等待 X1 重启。打开 MeshCore，重新连接追踪器，按提示重新配对并检查固件版本。如果 X1 无法重启，请参阅[固件更新失败 / OTA 恢复](#故障排除)。

</TabItem>
</Tabs>

## 配置

### 开启设备

按下按钮开机。LED 将亮起，并播放一段上升的旋律。

### 关闭设备

长按按钮 3 秒关机。LED 将熄灭，并播放一段下降的旋律。

:::tip
如果按下按钮后设备没有响应，请先为其充电。请勿使用快充充电器。
:::

### 应用连接

从 Google Store 或 Apple Store 下载。也可以[点击此处](https://meshcore.io/#download)获取 Meshcore 应用。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
点击 `Connect` 并选择目标设备。默认设备 ID 为 `Meshcore-MAC Address`。MAC 地址可在设备背面查看。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

输入默认 PIN 码 `123456`，然后点击 `Pair` 连接设备。

:::tip
如果连接失败，请打开手机的蓝牙设备列表，对该设备执行 `forget` 或 `Unpair` 操作，然后尝试重新连接。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### 配置 LoRa

要开始通过网状网络通信，必须设置所在地区。此设置决定设备使用的频率范围，应根据你所在的地区进行设置。


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

然后重启设备，否则配置不会生效。

**地区列表**

|**地区代码**|**说明**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868 MHz|869.4 - 869.65|10|27|

现在你已在设备上设置 LoRa 地区，可以继续根据需要配置任意 [LoRa 参数](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)。


## 高级配置

### 通过网页界面连接（BLE）

1. 打开 [MeshCore 网页应用](https://app.meshcore.nz/)，然后点击 **Settings** 图标。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={800} height="auto" /></p>

2. 选择 **BLE** 选项卡，然后点击 **Scan Now**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={800} height="auto" /></p>

3. 在系统蓝牙弹窗中，选择你的设备（例如 Meshcore-xxxxxx），然后点击 **Pair**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={800} height="auto" /></p>

4. 出现提示时，输入默认蓝牙配对码 `123456`，然后点击 **OK**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={800} height="auto" /></p>

5. 等待状态变为已连接，且你的节点出现在 MeshCore 界面中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={800} height="auto" /></p>

### 配置 GPS

如果要使用 GPS，请将其启用。 

你可以前往应用中的 `Position Settings` 启用 GPS。 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>


## 消息传输

如果你有两台受支持的设备，且附近的 MeshCore 用户不多，可以将两台设备都刷入 BLE Companion 固件，以便使用设备与附近的亲友通信。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### 广播

MeshCore 允许你手动广播姓名、位置和加密公钥，这些数据还会经过签名以防止伪造。点击广播按钮时，这些数据会通过 LoRa 广播出去。MeshCore 将其称为广播。广播有两种方式：“零跳”和“泛洪”。

- **零跳**表示广播会发送给所有能够接收到它的人，仅此而已。
- **泛洪**表示广播发出后，所有接收到它的中继器都会再次转发。

你可以在应用中发送广播，也可以直接在设备的广播页面发送。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### 公开消息

配置 LoRa 后，你可以在主频道中发送消息。附近使用相同频段的所有人都能收到。


### 私信

只有当两台设备都收到对方的广播后，才会建立连接。

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## 常见问题

### 按钮快捷操作

X1 Companion 固件（v1.18.0 及以上版本）支持通过多次按下按钮执行快捷操作。每次按下与上一次的间隔不得超过 0.5 秒。

| 按钮操作 | 功能 |
| --- | --- |
| 按两次 | 发送广播 |
| 按三次 | 循环切换提醒模式：蜂鸣+振动 → 仅蜂鸣 → 仅振动 → 静音 |
| 按四次 | 开启 / 关闭 GPS |
| 长按 3 秒（连接充电线时） | 强制重置 / 进入 DFU 模式 |

:::note
- 按三次后，设备会通过蜂鸣和/或振动确认新的提醒模式，因此无需打开应用即可切换模式。
- 按下按钮 4 次或更多次始终视为按四次。
- 有关长按操作（重启和 DFU 模式）的详细信息，请参阅[如何重启设备](#如何重启设备)。
:::

### 提醒与通知行为

收到消息时，**无论应用是否已连接**，设备都会振动。只有在**应用未连接**时才会播放消息提示音，因此应用和设备不会重复通知。

- 提醒模式的更改会自动保存，重启后仍然有效。
- 切换到 `Alerts: Silent` 后（按三次），不会有蜂鸣或振动确认。再次按三次可切换回 `Alerts: Buzz+Vibe`，此时会再次听到蜂鸣并感受到振动。

### 状态 LED 指示灯

RGB 状态 LED 使用不同颜色指示设备状态：

| LED 效果 | 含义 |
| --- | --- |
| 彩虹渐变（约 1.2 秒） | 正在开机 |
| 彩虹渐变（约 0.8 秒） | 收到新消息 |
| 绿色短闪（每 4 秒一次） | 正常心跳——一切正常，无未读消息 |
| 蓝色短闪 | 应用已连接 |
| 琥珀色闪烁（每 4 秒一次） | 有未读消息 |
| 红色短闪 | 电量低（低于 3.5 V） |
| 琥珀色呼吸灯 | 正在充电（无未读消息时） |
| 暗绿色常亮 | 充电完成 |

当多个条件同时满足时，优先级为：**红色（电量低）> 琥珀色（未读消息）> 蓝色（已连接）> 绿色（心跳）**。充电指示灯（呼吸灯 / 绿色常亮）仅在没有未读消息时显示，因此不会掩盖未读提醒。

### 电池与充电

- 应用中显示的电池百分比根据 3.0 V（0%）至 4.2 V（100%）进行线性映射。
  - 这适用于 MeshCore Companion 固件。Meshtastic 固件则使用[电池映射](#电池映射)中所示的 OCV 查找表。
- 当电池电压降至 **3.5 V** 以下时，状态 LED 开始闪烁红色。看到红灯闪烁时，请为设备充电。
- 充电时，LED 呈琥珀色呼吸灯效果；充满电后，LED 保持暗绿色常亮（前提是没有未读消息）。

### 如何查看设备 ID

MAC 地址的`last four digits`是设备 ID

例如，下方设备的设备 ID 为 `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### 如何重启设备

 按住按钮，然后连接充电线，立即松开按钮。

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  按住按钮，然后连接充电线，继续按住超过 3 秒将强制设备进入 DFU 模式。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   如果要退出 DFU 模式，只需按住按钮，然后连接充电线，立即松开按钮。

 :::

### 设备似乎已变砖

如果设备重启后停止响应，LED 没有任何指示，且计算机未检测到串口，原因可能是 MeshCore v1.18.0 中的一个已知问题。当联系人列表超出容量且启用了 `Overwrite Oldest` 时，设备将无法启动。此问题已在 [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782) 中修复。要恢复设备，请先手动进入 DFU 模式：按住按钮，使用 USB 线将设备连接到计算机，并继续按住按钮，直到白色 LED 常亮。

**方法一：更新固件**

在 [MeshCore 网页烧录工具](https://flasher.meshcore.io/)中，选择 `Seeed Studio SenseCAP MeshTracker X1`，并将 `Companion Bluetooth` 固件更新至 v1.19.0 或更高版本。跳过 `Erase Flash`，以尽可能保留现有数据。

**方法二：擦除并重新烧录**

如果设备仍无法启动，请再次手动进入 DFU 模式，然后在网页烧录工具中点击 `Erase Flash`。擦除完成后，再次进入 DFU 模式并安装 `Companion Bluetooth` 固件（v1.19.0 或更高版本）。

:::warning
擦除闪存可能会删除设备身份信息、联系人和设置。
:::

如果设备仍无法恢复，请联系[技术支持](#技术支持与产品讨论)。

### 为什么我收不到消息？

如果设备似乎已连接，但收不到消息，请按顺序检查以下事项：

1. **相同信道**：确保两台设备选择了相同的信道（对于群组信道，信道名称和预共享密钥必须完全一致）。
2. **相同 LoRa 区域 / 频率**：两台设备必须设置为相同的区域，从而使用相同的频率。请参阅[配置 LoRa](#配置-LoRa)。
3. **处于通信范围内**：MeshCore 使用适合视距通信的 LoRa 传输。室外开阔区域的通信距离远大于室内；墙壁、建筑物和地形会显著缩短通信距离。请将两台设备移至开阔位置后重试。
4. **无线电状况**：检查两台设备上的信号质量报告，请参阅[信号质量](#信号质量)。如果信号较弱，请将节点移近，或在两者之间添加中继器。

### 为什么我能收到另一个节点的广播，而它收不到我的广播？

如果您经常收到另一个节点的广播，但它很少收到您的广播，则可能存在**非对称链路**。发射功率的差异或某个接收器附近的干扰可能导致一个方向的通信可靠性较低。仅漏收一次广播并不表示硬件存在故障。

1. 确保两台无线电设备的频率、带宽、扩频因子和编码率一致。
2. 在开阔区域的短距离内，轮流发送**零跳广播**。检查两端是否收到新的广播。泛洪广播可以通过中继器传播，因此无法确认直连链路。
3. 在原来的距离下重复测试。如果只有一台无线电设备漏收广播，请抬高天线或将该设备移离干扰源后重试。

## 故障排除

### 固件更新失败 / OTA 恢复

如果您的 SenseCAP MeshTracker X1 在固件更新后无法启动、无响应，或白色 ⚪️ LED 持续常亮，设备可能卡在 DFU 模式。请尝试以下操作：

1. 强制重启以退出 DFU 模式：断开 USB 充电线，按住设备按钮，连接 USB 充电线，然后立即松开按钮。不要继续按住按钮——连接线缆后按住超过 3 秒会强制设备重新进入 DFU 模式。
2. 检查设备是否正常启动。如果没有，请使用 USB 数据线将设备连接到计算机，并按照[固件烧录](#固件烧录)指南进入 DFU 模式、擦除闪存并重新安装 MeshCore 固件。
3. 如果设备仍无法恢复，请按照[引导加载程序安装](#引导加载程序安装)重新烧录引导加载程序，然后重新安装应用固件。

在擦除或烧录固件期间，请勿强制重启或拔下 USB 线。如果设备无法进入 DFU 模式或无法被计算机检测到，请联系技术支持。

### 设备始终无法开机

- 使用确认可正常工作的 USB 线为设备`charge the device`，持续充电 1–2 小时，确保电池有足够电量唤醒系统。

- 如果设备充电后仍无响应，请按以下步骤`perform a hard reset`：拔下 USB 线。按住按钮，然后插入 USB 线并立即松开按钮。这将强制重置系统。

 - 如果仍然无效，请将 USB 线连接到计算机。按住设备按钮，然后将设备连接到计算机，查看电脑上是否弹出磁盘。如果出现磁盘，请重新安装引导加载程序

### 设备陷入启动循环

**描述：**

设备会反复重启，串口也会反复连接和断开。

**解决方法：**

- 步骤 1：尝试手动进入 DFU 模式：按住设备按钮，然后**快速**通过 USB 线将设备连接到计算机，继续按住按钮，直到白色 ⚪️ LED 亮起。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

如果白色 LED 常亮，则设备已进入 DFU 模式。

:::note
要成功进入 DFU 模式，您需要快速执行此操作。可能需要尝试多次。
:::

- 步骤 2：擦除闪存

- 步骤 3：烧录固件

### 引导加载程序安装


- [下载引导加载程序](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
烧录引导加载程序时，请确保线缆连接稳定，烧录过程中**切勿**断开连接。
:::

**步骤 1：安装 Adafruit-nrfutil**

Windows 用户请按下 "Win" 键和 "r" 键，然后在弹出窗口中输入 "cmd"，并按下 "Enter"。这样即可打开命令行。 

Mac 用户请按下 "Command" 键和 "Space" 键，打开 Spotlight。然后输入 "termial"，按下 "Return"。这样即可打开命令行。 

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

以下是安装位置：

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

**步骤 3：烧录引导加载程序**

在终端或命令提示符中，进入下载引导加载程序 ZIP 压缩包的目录并执行以下命令，将端口替换为设备的正确端口：

- **适用于 Windows**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

请将 COMXX 替换为您的 COM 端口号。例如，如果您的设备位于 com6，请将命令改为：

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 输入此命令后，某些设备的端口号会发生变化。因此，如果安装失败，请再次检查端口号。

- **对于其他设备**：

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

完成上述步骤后，您可以按照此[步骤](https://wiki.seeedstudio.com/cn/sensecap_meshtracker_x1_meshcore/#固件烧录)烧录应用程序固件。


**2）设备无法进入 DFU 模式，但可以检测到串口**。

- 打开串口工具

- 将波特率设置为 `1200`。

- 连接设备。
   连接时指示灯会短暂闪烁。请反复尝试，直到指示灯保持常亮，这表示设备可以重新进入 DFU 模式，然后依次[烧录引导程序](https://wiki.seeedstudio.com/cn/sensecap_meshtracker_x1_meshcore/#引导程序安装) -> [擦除闪存](https://wiki.seeedstudio.com/cn/sensecap_meshtracker_x1_meshcore/#固件烧录) -> [烧录固件](https://wiki.seeedstudio.com/cn/sensecap_meshtracker_x1_meshcore/#固件烧录)。

**3）设备无法进入 DFU 模式，且没有显示串口**

- 按住设备按钮，然后连接充电线，接着立即松开按钮。电脑上弹出磁盘后，您可能会看到串口。

- 如果仍然无法解决，请断开充电线，将设备放置几天，直到电池电量完全耗尽，然后连接充电线并再次尝试配对。

**4）如果上述步骤均无效，请联系技术支持：support@sensecapmx.com**

 ### 设备自动关机

- **现象描述**

 - 设备开机后，过一段时间会自动关机或重启。
 - 串口日志运行一段时间后停止。

 这可能是由于设备处于以下状态时，手动强制重启或关闭设备所致：消息传输过程尚未完成、正在配置……

- **故障排查**

 [点击此处](https://wiki.seeedstudio.com/cn/sensecap_meshtracker_x1_meshcore/#固件烧录)执行闪存擦除。


### 信号质量

  - **SNR** 反映通信链路的质量。正常设备的信噪比通常高于 -7 dB。设备的信噪比低于 -10 dB 表示性能较差。

  - **RSSI** 由设备及其周围环境共同决定。正常设备的接收信号强度通常高于 -110 dBm。设备的 RSSI 低于 -115 dBm 则被认为性能较差。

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
