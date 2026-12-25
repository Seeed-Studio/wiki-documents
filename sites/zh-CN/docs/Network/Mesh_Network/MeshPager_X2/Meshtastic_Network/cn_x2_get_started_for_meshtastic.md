---
description: 了解如何使用物理按键、MUI 和 Base UI、蓝牙配对、消息、GNSS 和 microSD 地图，开始使用 SenseCAP MeshPager X2 系列。
title: Meshtastic 入门指南
keywords:
  - MeshPager X2 系列
  - Meshtastic
slug: /x2_get_started_for_meshtastic
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2026-08-28'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/cn/x2_get_started_for_meshtastic/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

SenseCAP MeshPager X2 系列使用物理按键操作两种 Meshtastic 界面：提供图形页面和地图的 **MUI**，以及提供信息屏幕和菜单的 **Base UI**。

有关规格、连接器和引脚分配，请参阅 [SenseCAP MeshPager X2 系列介绍](/cn/meshpager_x2_intro/)。

:::caution 开机前
连接与工作频段匹配的 LoRa 天线。请使用指定的 X2 电池，其额定充电电压为 **4.4 V**；最大充电电压为 4.2 V 的电芯不适用。
:::

## 烧录固件

如果已安装固件，请继续阅读[入门指南](/cn/x2_get_started_for_meshtastic/#入门指南)。如果找不到 X2 的串口或烧录工具无法连接，请[手动进入下载模式](/cn/x2_get_started_for_meshtastic/#手动进入下载模式)。

1. 使用 USB 数据线将 X2 连接到计算机。在桌面版 Chrome 或 Edge 中打开 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。
2. 点击 **Select Target Device**，搜索 `MeshPager`，然后在 **Supported Devices** 下选择 **Seeed MeshPager X2**。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher1.png" alt="Supported Devices list with the Seeed MeshPager X2 card outlined in red" width={2578} height={1552} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. 在 **Firmware** 下，选择包含 X2 的发行版本。点击 **Flash**，查看发行说明，并在出现提示时点击 **Continue**。截图以每夜构建版本为例。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher2.png" alt="Web Flasher with Seeed MeshPager X2 selected and the firmware version selector visible" width={3488} height={1614} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. 对于常规固件更新，请勿勾选 **Full Erase and Install**，然后点击 **Update**。完全擦除会删除设置和频道。如果需要全新安装，请先备份。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-web-flasher-update.png" alt="MeshPager X2 flash dialog with Full Erase and Install unchecked and the Update button below it" width={1036} height={883} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. 在浏览器的端口选择窗口中，选择连接 X2 时出现的端口，然后点击 **Connect**。在下方的 macOS 示例中，该端口标记为 **USB JTAG/serial debug unit**。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher3.png" alt="Browser serial port chooser with the USB JTAG/serial debug unit outlined in red" width={3520} height={1624} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

6. 保持数据线连接，直到烧录工具报告完成，然后等待 Meshtastic 启动。截图显示了完全擦除并安装期间的文件系统写入过程。

   <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/X2_flasher4.png" alt="Web Flasher showing the filesystem write at 100% during a full erase and install" width={3614} height={1788} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

对于已下载的发行版本，可以[使用 Espressif 的浏览器工具烧录 X2 镜像](/cn/x2_get_started_for_meshtastic/#使用-esptool-js-烧录发行版本)。有关命令行操作说明，请参阅[使用 esptool 手动安装固件](/cn/x2_get_started_for_meshtastic/#手动安装固件)。

:::caution 仅使用 X2 固件
请使用适用于 **Seeed MeshPager X2**（`seeed_meshpager_x2`）的固件，并遵循镜像附带的说明。仅在必要时启用完全擦除，并先备份设置。
:::

### 手动进入下载模式

1. 断开 USB 连接，同时按住**电源键**（位于 X2 右侧）和**返回键**（位于方向键右侧）。
2. 持续按住两个按键，同时使用 USB-C 数据线将 X2 连接到计算机。
3. 继续按住两个按键 **1 秒钟**。
4. 松开两个按键。保持数据线连接。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/meshpager-x2-download-mode.webp" alt="Holding the side Power button and front Return button while connecting USB-C, then releasing both buttons after one second" width={800} height={520} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

重新打开烧录工具的端口列表，选择 X2 的串口。端口名称可能已发生变化。

## 入门指南

### 开机与导航

1. 将稳定的 **5 V USB 电源**连接到 USB-C 端口，为电池充电。
2. 使用**电源键**启动 X2。要退出仅充电屏幕，请松开电源键，然后按住约 **5 秒钟**。
3. 等待 Base UI 或 MUI 加载。

连接 USB 时，关机可能会使 X2 返回仅充电屏幕。

#### 强制重启

要强制重启 X2，请**同时按下电源键并插入已通电的 USB-C（Type-C）数据线**。

### 按键操作

| 按键 | Base UI | MUI |
| --- | --- | --- |
| 上 / 下 | 浏览菜单项、节点或消息会话。在主屏幕中打开消息编辑器。 | 高亮导航图标或控件。 |
| 左 / 右 | 切换信息屏幕或在键盘按键之间移动。 | 按右键进入高亮的页面。在页面内切换选项卡、调整滑块或在键盘按键之间移动。 |
| 确认键（左侧橙色按键） | 打开屏幕菜单或选择项目。 | 激活高亮的项目。 |
| 长按确认键 | 在支持的情况下，执行所选控件的长按操作。 | 在支持的情况下，执行所选控件的长按操作。 |
| 返回键 | 取消输入或关闭菜单。 | 关闭键盘、列表或对话框，或返回上一级。 |
| 电源键 | 短按：关闭屏幕/唤醒。长按约 4 秒：关机。 | 短按：关闭屏幕/唤醒。长按约 4 秒：关机。 |

在本指南中，**选择**是指使用方向键高亮某个项目，然后按下**确认键**。**确认键**是屏幕下方左侧带有横线标记的橙色按键。**左/右**指方向键。

### 界面切换

在下方选择切换方向。无需重新烧录固件。

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142916.png" alt="Close-up of MeshPager X2 Base UI showing battery, node, satellite, and channel-utilization information" width={1276} height={1010} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>Base UI</strong> — 信息屏幕和菜单。</figcaption>
  </figure>
  <figure style={{textAlign: 'center', margin: 0, width: '280px', maxWidth: '100%'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142835.png" alt="Close-up of MeshPager X2 MUI showing the Home page and navigation icons along the left edge" width={1546} height={1172} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>MUI</strong> — 图形页面和地图。</figcaption>
  </figure>
</div>

<Tabs groupId="x2-ui-switch">
<TabItem value="base-to-mui" label="从 Base UI 切换到 MUI">

1. 使用左/右方向键切换到 **System**，然后按确认键。
2. 选择 **Reboot/Shutdown → Switch to MUI → Yes**。
3. 等待 X2 重启并进入 MUI。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: select Switch to MUI in Base UI and confirm the restart">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-to-mui.mp4">下载从 Base UI 切换到 MUI 的演示视频。</a>
  </video>
  <figcaption>从 Base UI 切换到 MUI。视频在重启过程中结束。</figcaption>
</figure>

</TabItem>
<TabItem value="mui-to-base" label="从 MUI 切换到 Base UI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. 打开菜单。</strong>在导航栏上高亮 Settings，然后按右键进入。选择 Reboot / Shutdown 并按确认键。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key used to switch to Base UI" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. 长按确认键切换界面。</strong>使用左/右方向键高亮蓝牙图标。<strong>按住确认键（左侧橙色按键）</strong>，直到出现 <strong>Reboot into BaseUI?</strong> 对话框，然后松开按键。</figcaption>
  </figure>
</div>

**3. 确认重启。**选择 **OK**，等待 X2 重启并进入 Base UI。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <video controls playsInline muted preload="none" poster="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base-poster.jpg" width={360} height={640} style={{maxWidth: '100%', height: 'auto'}} aria-label="MeshPager X2 demonstration: hold Confirm on the MUI Bluetooth icon and confirm the switch to Base UI">
    <source src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4" type="video/mp4" />
    <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-to-base.mp4">下载从 MUI 切换到 Base UI 的演示视频。</a>
  </video>
  <figcaption>从 MUI 切换到 Base UI。视频在重启过程中结束。</figcaption>
</figure>

</TabItem>
</Tabs>

### 手机连接

**步骤 1. 在 X2 上启用蓝牙。**

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="基础界面">

从 MUI 切换后，蓝牙会自动启用。如需手动启用，请打开 **System**，按确认键，然后选择 **Bluetooth Toggle**。如果出现提示，请重启。如果 Wi-Fi 阻止蓝牙配对，请先禁用 Wi-Fi。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-home.png" alt="X2 Base UI Home screen with BT off and the example node name outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. 检查蓝牙状态。</strong> <code>BT off</code> 表示蓝牙已禁用。此处显示的节点名称仅为示例；请在应用中查找您自己的 X2。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-bluetooth-toggle.png" alt="X2 Base UI System Action menu with Bluetooth Toggle and the left orange Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. 启用蓝牙。</strong> 在 System 屏幕上，按确认键，选择 Bluetooth Toggle，并按照重启提示操作。</figcaption>
  </figure>
</div>

</TabItem>
<TabItem value="mui" label="MUI">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-menu-portrait.jpg" alt="X2 MUI Settings and Tools screen with red outlines around the Settings icon and Reboot / Shutdown menu entry" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. 打开菜单。</strong> 进入 Settings，选择 Reboot / Shutdown，然后按确认键。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-bluetooth-select-portrait.jpg" alt="X2 reboot menu with red outlines around the Bluetooth icon and left orange Confirm key" width={900} height={1100} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. 进入蓝牙连接模式。</strong> 使用左/右键选中蓝牙图标，然后短按确认键（左侧橙色按键）。</figcaption>
  </figure>
</div>

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-145102.png" alt="MeshPager X2 MUI Bluetooth connection screen showing the Bluetooth icon, Programming mode label, and a six-digit pairing PIN" width={480} height={341} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption><strong>3. 等待配对 PIN 码。</strong> 蓝牙连接屏幕会显示 Programming mode 和一个六位数 PIN 码。</figcaption>
</figure>

:::caution 返回 MUI
配置完成后，按**确认键**返回 MUI。
:::

</TabItem>
</Tabs>

**步骤 2. 下载 Meshtastic 应用**

[点击此处](https://meshtastic.org/downloads/)下载适用于 **iOS** 或 **Android** 的 Meshtastic 应用。

**步骤 3. 与设备配对**

在手机上启用蓝牙，打开 Meshtastic 应用，并授予所请求的蓝牙或附近设备权限。以下截图展示了应用操作流程；请从列表中选择您的 X2 设备名称。

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. 在 Meshtastic 应用中打开 **Bluetooth** 面板，然后在 **Available Radios** 下选择您的 X2。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="Meshtastic iOS app Bluetooth panel with an example radio highlighted under Available Radios" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. 输入 X2 屏幕上显示的代码，然后点击 **Pair** 进行连接。如果您配置了固定 PIN 码，请使用该 PIN 码。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="iOS Bluetooth pairing request showing the PIN entry field and Pair button" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. 在 Meshtastic 应用中打开 **Connection** 面板，选择 **BLE**，然后从设备列表中选择您的 X2。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="Meshtastic Android app Connection panel with BLE selected and nearby radios listed" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

2. 输入 X2 屏幕上显示的代码，然后点击 **OK** 进行连接。如果您配置了固定 PIN 码，请使用该 PIN 码。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="Android Bluetooth pairing request with a PIN entry field and the OK button highlighted" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

更改设置前，请等待设备配置加载完成。

### 配置 LoRa

通过网状网络通信之前，请设置您的**区域**。此设置控制设备使用的频率范围，应与您所在的位置、X2 的 **863–928 MHz** 无线电硬件及其天线相匹配。

**区域列表**

| **区域代码** | **说明** | **频率范围（MHz）** | **占空比（%）** | **功率限制（dBm）** |
| :---: | :---: | :---: | :---: | :---: |
| UNSET | 未设置 | 不适用 | 不适用 | 不适用 |
| US | 美国 | 902.0 - 928.0 | 100 | 30 |
| EU_868 | 欧盟 868MHz | 869.4 - 869.65 | 10 | 27 |

有关更完整的列表，请参阅[各国家和地区的 LoRa 区域](https://meshtastic.org/docs/configuration/region-by-country/)。上述功率限制是 Meshtastic 的区域限制；X2 的实际发射功率还取决于其硬件和固件。

:::info EU_868 占空比
EU_868 的**占空比限制为 10%**，以滚动一小时为周期，每分钟计算一次。如果设备达到此限制，将停止发射，直到再次允许发射。
:::

<Tabs groupId="x2-lora-method">
<TabItem value="base" label="基础界面">

1. 使用左/右键切换到 **LoRa**，然后按确认键。
2. 选择 **LoRa Region**，选择您的区域，并确认所有提示。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-region.png" alt="X2 Base UI LoRa Actions menu with LoRa Region and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>打开区域设置。</strong> 选择 LoRa Region，然后在下一个屏幕上选择您所在位置对应的区域。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-lora-info.png" alt="X2 Base UI LoRa Info screen showing the example US region, LongTurbo preset, frequency, and a BLE identifier" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>检查当前配置。</strong> LoRa Info 显示区域、调制解调器预设和频率。此示例使用 US / LongTurbo；请使用适合您所在位置和群组的设置。</figcaption>
  </figure>
</div>

LoRa Info 上的四字符 **BLE** 标签是设备标识符，而不是蓝牙配对 PIN 码。配对时，请使用 X2 配对提示中显示的 PIN 码或您配置的固定 PIN 码。

</TabItem>
<TabItem value="mui" label="MUI">

1. 进入 **Settings → Region**。
2. 选择您的区域，然后选择 **OK**。如果出现提示，请重启。

</TabItem>
<TabItem value="phone" label="在手机上配置">

将 Meshtastic 应用连接到 X2，并等待其配置加载完成。请选择适用于您手机的说明：

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. 如果应用在连接页面显示 **Set LoRa Region**，请点击该选项。否则，请从 **Settings** 中的设备配置打开 **LoRa**。
2. 根据您所在的位置设置 **Region**，然后保存配置。
3. 如果 X2 重启，请重新连接并检查区域是否不再显示为 **UNSET**。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="Meshtastic iOS app LoRa configuration and region selection" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. 从应用菜单中打开 **Radio Configuration → LoRa**。
2. 选择您的 **Region** 并保存配置。
3. 如果 X2 重启，请重新连接并检查所选区域。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="Meshtastic Android app LoRa settings with the region selector" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

这些截图展示了手机应用的操作流程。请选择已连接的 X2；菜单名称可能因应用版本而异。

</TabItem>
</Tabs>

要与其他节点通信，请确保**调制解调器预设、频率时隙、信道名称和预共享密钥**与其他节点一致。您可以在手机应用中配置这些设置，或导入群组的信道配置。

发射功率和占空比设置必须符合当地法规。详情请参阅 [Meshtastic LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

### 地图使用

<span id="microsd-and-offline-maps"></span>
<span id="wi-fi"></span>

使用 MUI 查看地图。要查看当前位置，请启用 GPS 并在室外等待定位；请参阅[配置 GPS](/cn/x2_get_started_for_meshtastic/#配置-GPS)。

<Tabs groupId="x2-map-mode">
<TabItem value="offline" label="离线地图">

离线地图需要 **MUI** 和一张 microSD 卡。

**步骤 1. 准备存储卡。**

1. 格式化前请备份存储卡；格式化会清除卡上的内容。请使用 **MBR 分区和 FAT32** 格式准备存储卡。
2. 从 [Meshtastic UI 地图入门套件](https://github.com/meshtastic/device-ui/tree/master/maps)下载地图样式 ZIP 文件，例如 `osm.zip` 或 `atlas.zip`。
3. 将压缩包解压到存储卡根目录，保留其中的文件夹。检查解压后的路径，不要在解压出的文件外再添加一层 `maps` 文件夹：

```text
microSD root/
└── maps/
    └── <style>/
        └── <zoom>/
            └── <x>/
                └── <y>.png
```

例如，名为 `osm` 的样式应位于 `/maps/osm/` 下。避免出现 `/maps/maps/osm/` 这样的额外文件夹层级。

4. 复制完成后，安全弹出存储卡。

:::tip 从概览地图开始
官方入门套件压缩包包含**缩放级别 1–6** 的全球地图瓦片。将地图缩小至级别 6 或更低，以检查地图是否加载。要查看街道级细节，请下载覆盖您所在区域的更高缩放级别瓦片；入门套件本身不包含这些细节。请参阅[地图下载说明](https://github.com/meshtastic/device-ui/tree/master/maps#downloading-tiles)。
:::

**步骤 2. 插入存储卡并打开地图。**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-142948.png" alt="MeshPager X2 microSD card slot with the outer cover removed" width={600} height={242} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>X2 microSD 卡槽。</figcaption>
</figure>

1. 插入或取出存储卡前，请关闭 X2 并断开 USB 连接。
2. 将 microSD 卡完全插入，然后启动 X2 并进入 MUI。
3. 要查看当前位置，请启用 GNSS 并在室外等待定位。
4. 进入 **Map** 并选择与地图瓦片匹配的样式。

下载的地图瓦片无需 Wi-Fi 或蜂窝网络即可使用。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151638.png" alt="MeshPager X2 MUI Locations Map showing street tiles, location markers, zoom buttons, and navigation controls" width={600} height={455} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>带有位置标记、缩放和导航控件的 MUI 地图。</figcaption>
</figure>

**步骤 3. 使用按键导航。**

| 地图状态 | 操作 |
| --- | --- |
| 浏览 | 使用方向键平移地图。 |
| 打开控件 | 按确认键。 |
| 缩放或定位 | 使用上/下方向键高亮显示控件，然后按确认键。 |
| 返回地图 | 按返回键。 |
| 返回导航栏 | 再次按返回键。 |

</TabItem>
<TabItem value="online" label="在线地图">

**步骤 1. 启用 GPS。**

打开 **Home**，高亮显示**位置/GPS 控件**，如果 GNSS 已禁用，请长按确认键将其启用。如果系统提示重启，请重启设备，然后在室外等待定位。

**步骤 2. 设置并启用 Wi-Fi。**

在 MUI 中，打开 **Settings → Wi-Fi**，输入 Wi-Fi 网络名称（**WiFi SSID**）和密码（**WiFi pre-shared Key**），然后选择 **OK**。您可以直接在设备上配置这两项。

:::tip
请连接 **2.4 GHz** Wi-Fi 网络。不支持 **5 GHz** Wi-Fi。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="MUI Wi-Fi settings with the network name, password, and OK button highlighted" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

在 **Home** 上，灰色 Wi-Fi 图标和 **0.0.0.0** 表示 Wi-Fi 已禁用。白色 Wi-Fi 图标和已分配的 IP 地址表示 Wi-Fi 已连接。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home screen comparing disabled Wi-Fi with 0.0.0.0 and connected Wi-Fi with an assigned IP address" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

长按 **Wi-Fi 图标**可开启或关闭 Wi-Fi。在 X2 上，使用方向键高亮显示该图标，然后**长按确认键（左侧橙色按键）**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="MUI Home screen with the Wi-Fi icon highlighted for a long press to change its state" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

蓝牙连接模式会禁用 Wi-Fi。如有需要，请在返回 MUI 后重新启用。在线地图要求 Wi-Fi 网络能够访问互联网。

**步骤 3. 查看地图。**

打开 **Map** 并等待地图瓦片加载。加载新区域时，请保持 Wi-Fi 连接到互联网。

</TabItem>
</Tabs>

### 发送和阅读消息

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="基础界面">

**撰写消息**

1. 使用左/右方向键进入 **Home** 信息屏幕。
2. 按上或下方向键打开消息编辑界面。
3. 选择 **[Select Destination]**，然后选择一个信道或节点。
4. 选择一条预设消息将其发送，或选择 **[-- Free Text --]** 打开键盘。
5. 使用方向键和确认键输入字符。使用键盘上的退格键删除字符。
6. 选择键盘上的 **Enter** 键发送消息。**Return** 可取消输入。

您也可以从 **Messages** 屏幕打开消息编辑界面：按确认键，然后在 **Message Action** 菜单中选择 **New Preset Msg**。选择预设消息或输入自由文本前，请检查目标。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', maxWidth: 640, margin: '1.5rem auto'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-new-preset-message.png" alt="X2 Base UI Message Action menu with New Preset Msg and the Confirm key outlined in red" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>打开消息编辑界面。</strong> 在 Messages 中，按确认键并选择 New Preset Msg。选择目标和预设消息，或选择 Free Text 打开键盘。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-base-ui-keyboard.png" alt="X2 Base UI free-text keyboard with the character keys and ENTER outlined in red, addressed to the example LongTurbo channel" width={900} height={1200} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>输入并发送。</strong> 检查 <code>收件人：</code>旁边的收件人，使用方向键和确认键输入，然后选择 ENTER 发送。LongTurbo 是示例目标。</figcaption>
  </figure>
</div>

如果消息编辑界面不可用，请在手机应用中启用 **Canned Message** 模块，并使用支持屏幕键盘的固件。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151656.png" alt="MeshPager X2 Base UI showing the Message sent to LongFast confirmation" width={480} height={390} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>基础界面：消息已发送至 LongFast 信道。</figcaption>
</figure>

**阅读消息**

使用左/右方向键进入消息屏幕，使用上/下方向键浏览消息会话，按确认键打开会话操作。

</TabItem>
<TabItem value="mui" label="MUI">

**从节点列表发起私信**

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-node-select.png" alt="X2 node list with red outlines around the Nodes icon, selected node 9028, direction Right, and the left orange Confirm key" width={940} height={1270} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. 选择节点。</strong> 在导航栏上高亮显示 Nodes，然后按右方向键进入列表。使用上/下方向键选择节点，然后长按确认键（左侧橙色按键），直到打开该节点的会话。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-open-keyboard.png" alt="X2 conversation with red outlines around recipient Meshtastic 9028, the keyboard icon, and the orange Confirm key" width={925} height={1215} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. 打开键盘。</strong> 检查顶部的收件人名称。将焦点移至文本输入框，按右方向键高亮显示键盘图标，然后按确认键打开键盘。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-type-send.png" alt="X2 on-screen keyboard with red outlines around the typed letter w, the keyboard, and the lower-right submit checkmark" width={825} height={1085} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. 输入并发送。</strong> 使用方向键选择字符，然后按确认键输入。选择右下角的勾选标记，然后按确认键发送。</figcaption>
  </figure>
</div>

<figure style={{maxWidth: 320, margin: '1.5rem auto', textAlign: 'center'}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-message-sent.png" alt="X2 conversation after submission, with red outlines around recipient Meshtastic 9028 and the outgoing message w" width={770} height={1065} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>4. 查看已发送的消息。</strong> 键盘关闭后，已发送的消息会显示在对话中。此示例向 Meshtastic 9028 发送了 <code>w</code>。</figcaption>
</figure>

要进行频道对话，请打开 **Channels** 并选择一个频道。要返回现有对话，请打开 **Messages** 并选择相应聊天。

按**返回键**可关闭键盘而不发送消息；再次按下可返回聊天列表。

<h4 id="mute-and-unmute-a-channel">将频道静音和取消静音</h4>

1. 在导航栏上选中 **Channels**，然后按**右方向键**进入频道列表。使用上/下方向键选中已配置的频道，例如本例中的 **LongTurbo**。
2. **长按确认键**（左侧橙色按键），直到铃铛图标变为**带斜杠的橙色铃铛**，然后松开按键。此时频道通知已静音。
3. 要取消同一频道的静音，**再次长按确认键**，直到**白色铃铛**重新出现，然后松开按键。

<div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', margin: '1.5rem 0'}}>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-select.png" alt="X2 Group Channels page with red outlines around the Channels icon, selected LongTurbo channel, and left orange Confirm key" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>1. 选择频道。</strong> 长按左侧橙色确认键可更改其静音状态。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-muted.png" alt="Selected LongTurbo channel with an orange crossed-out bell outlined in red after holding Confirm" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>2. 已静音。</strong> 带斜杠的橙色铃铛表示频道通知已静音。</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/x2-mui-channel-unmuted.png" alt="Selected LongTurbo channel with a white bell outlined in red after holding Confirm again" width={1080} height={1680} style={{width: '100%', height: 'auto'}} loading="lazy" />
    <figcaption><strong>3. 已取消静音。</strong> 再次长按确认键可恢复白色铃铛并启用频道通知。</figcaption>
  </figure>
</div>

</TabItem>
</Tabs>

直接消息传递要求设备先交换节点信息和公钥。

## 高级用法

<span id="advanced-tutorial"></span>

### 使用 esptool-js 烧录发布版本

Espressif 的浏览器工具允许您从 Meshtastic 发布版本中选择各个镜像并指定其烧录地址。以下示例使用 **Seeed MeshPager X2** 和 **Meshtastic 2.8.3.65961e2 Alpha**。

1. 下载并解压[此发布版本的 ESP32-S3 固件 ZIP 文件](https://github.com/meshtastic/firmware/releases/download/v2.8.3.65961e2/firmware-esp32s3-2.8.3.65961e2.zip)。三个镜像文件必须来自同一个 ZIP 文件。
2. 关闭所有正在使用 X2 的烧录工具或串口监视器。拔下 USB 连接，同时按住**电源键**和**返回键**，然后插入 USB 数据线。一秒后松开两个按键。[查看按键操作演示](/cn/x2_get_started_for_meshtastic/#手动进入下载模式)。
3. 在桌面版 Chrome 或 Edge 中打开 [Espressif 的 esptool-js](https://espressif.github.io/esptool-js/)。点击 **Connect**，选择 X2 的串口，并确认页面识别出 **ESP32-S3**。
4. 在第一行选择 `.factory.bin` 文件。点击两次 **Add File**，然后按所示内容填写三行。

   | 烧录地址 | 文件 |
   | --- | --- |
   | `0x0000` | `firmware-seeed_meshpager_x2-2.8.3.65961e2.factory.bin` |
   | `0x650000` | `mt-esp32s3-ota.bin` |
   | `0xC90000` | `littlefs-seeed_meshpager_x2-2.8.3.65961e2.bin` |

   对于其他发布版本，请查看该 ZIP 文件中的 X2 `.mt.json` 文件和安装脚本。脚本中给出了出厂镜像地址。清单文件在 `part` 下列出 OTA 和文件系统地址，在 `files` 下列出对应的文件名。

5. 将 **Flash Mode**、**Flash Frequency** 和 **Flash Size** 保持为 **keep**。如下图所示，不要勾选 **Erase all**。写入 LittleFS 镜像会替换设备文件系统，因此请备份所需的设置或频道。仅当您打算在烧录前擦除整个闪存时，才选择 **Erase all**。

   <figure style={{textAlign: 'center', margin: '1rem 0'}}>
     <a href="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" target="_blank" rel="noopener noreferrer">
       <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/20261207-153606.jpg" alt="ESP Tool connected to an ESP32-S3 with the factory, OTA, and LittleFS images at 0x0000, 0x650000, and 0xC90000. Erase all is unchecked." width={2542} height={1690} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
     </a>
     <figcaption>浏览器在此视图中缩短了出厂镜像和 LittleFS 镜像的文件名。选择这些文件时，请使用上表中的完整名称。</figcaption>
   </figure>

6. 点击 **Program**，并保持 USB 连接，直到三个文件均成功写入。点击 **Disconnect**。Meshtastic 启动后，在设备信息或启动日志中检查固件版本。本例中应显示 `2.8.3.65961e2`。

**如果烧录后屏幕仍然黑屏**，请检查串口日志。`waiting for download` 表示 ESP32-S3 仍处于 ROM 下载模式。要启动已安装的固件，请断开串口监视器，拔下 USB，并确保**返回键**未被按下。按住**电源键**的同时重新插入 USB，然后松开电源键。如果出现充电界面，请再次长按**电源键**约五秒。如果设备仍无法启动，请在尝试再次写入前保存烧录日志和启动日志的前几行。

### 通过网站连接

<span id="connect-via-web-client"></span>

使用 [Meshtastic 网页客户端](https://client.meshtastic.org/)可在浏览器中读取消息、发送文本和配置节点。请使用桌面版 **Chrome 或 Edge**，并确保固件支持所选的连接方式。不同浏览器的支持情况有所差异；请参阅[网页客户端兼容性指南](https://meshtastic.org/docs/software/web-client/)。

**步骤 1. 打开网页客户端。**

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="Meshtastic Web Client landing page" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**步骤 2. 添加连接。** 选择 **New Connection**。截图展示了客户端的操作流程；设备名称和端口号仅为示例。连接时请选择您自己的 X2。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="New Connection button in the Meshtastic Web Client" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

**步骤 3. 选择连接方式。**

<Tabs groupId="x2-web-connection">
<TabItem value="bluetooth" label="蓝牙">

1. 在 X2 上启用蓝牙。在 MUI 中，进入[手机连接](/cn/x2_get_started_for_meshtastic/#手机连接)中介绍的蓝牙连接模式。
2. 断开手机应用与 X2 的连接，以便浏览器连接。
3. 在网页客户端中选择 **Bluetooth**，然后在浏览器的设备选择器中选择 X2。如果出现提示，请完成配对。
4. 等待节点配置加载完成，然后打开一个频道或对话。

</TabItem>
<TabItem value="serial" label="USB 串口">

1. 启动 X2 并运行 Meshtastic，然后使用 USB **数据线**连接。固件下载模式用于烧录，而非使用网页客户端。
2. 关闭网页烧录工具、串口监视器以及其他正在使用 X2 串口的应用程序。
3. 在网页客户端中选择 **Serial**，如果出现提示则选择 **New device**，然后在浏览器的设备选择器中选择 X2 的 USB 端口。
4. 等待节点配置加载完成，然后打开一个频道或对话。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="Meshtastic Web Client serial connection and browser serial-port picker" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

USB 设备可能显示为 **USB JTAG/serial debug unit**。如果重新连接 X2 或更换 USB 接口，请重新选择其当前端口。

</TabItem>
</Tabs>

**步骤 4. 检查连接。** 如果尚未连接，请选择已添加的设备进行连接。随后客户端会显示节点状态并加载其配置。打开消息视图，选择一个频道或节点对话。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="Example node shown as connected in the Meshtastic Web Client" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### 配置 GPS

<span id="gnss-positioning"></span>

在户外天空无遮挡的地方使用 X2，等待卫星定位成功。

<Tabs groupId="x2-ui-mode">
<TabItem value="base" label="基础界面">

使用左右方向键切换到 **Position**，按确认键，然后选择 **On/Off Toggle → Enabled**。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151648.png" alt="MeshPager X2 Base UI Position screen showing satellite count, latitude, longitude, and altitude" width={480} height={407} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>基础界面的位置页面。</figcaption>
</figure>

</TabItem>
<TabItem value="mui" label="MUI">

进入 **Home** 并选中**位置/GPS 控件**。如果 GNSS 已禁用，长按确认键将其启用。如果出现提示，请重启设备。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/MeshPagerX2/QQ20261010-151629.png" alt="MeshPager X2 MUI Home page with the location control selected and coordinates, satellite count, and altitude displayed" width={480} height={385} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  <figcaption>MUI 主页上的位置状态。</figcaption>
</figure>

</TabItem>
</Tabs>

**在手机上配置**

将 Meshtastic 应用连接到 X2，在设备的无线电配置中打开 **Position**，然后调整以下设置。保存更改，如果设备重启，请重新连接。

| 设置 | 控制内容 |
| --- | --- |
| GPS Mode | 启用或禁用 X2 的 GNSS 接收器。 |
| GPS Update Interval | 设备请求更新 GNSS 位置的频率。 |
| Position Broadcast Interval | 设备通过网状网络广播位置的频率。 |
| Smart Position | 根据移动情况广播位置，受配置的阈值限制。 |
| Fixed Position | 使用固定位置。如果希望设备位置随其移动而变化，请禁用此选项。 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="Meshtastic phone app Position settings for GPS updates and position broadcasts" width={500} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

较短的间隔可以提供更频繁的更新，但会增加功耗或网状网络流量。请根据设备移动的频率选择合适的间隔。参见 [Meshtastic 位置配置](https://meshtastic.org/docs/configuration/radio/position/)。

**iOS 位置权限**

如果在 Meshtastic 应用中使用**手机的位置**或将其共享给节点，请在 iOS 设置中允许 Meshtastic 访问位置并启用 **Precise Location**。此权限控制手机提供的位置信息；X2 的内置 GNSS 接收器会独立获取定位。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="iOS location permission settings with Precise Location enabled for Meshtastic" width={250} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

### 传感器连接

X2 内置传感器，可用于读取环境数据、获取指南针方向和检测运动。请根据所需功能进行配置：

| 传感器 | 功能 | 配置 |
| --- | --- | --- |
| SPA06-003 气压计 | 读取气压和传感器温度。 | 手机应用中的 **Telemetry → Environment**。 |
| BMM350 磁力计 | 指南针方向。 | 基础界面中的 **Position → Compass** 和 **Compass Calibrate**。 |
| 六轴 IMU | 测量加速度和角速度。 | 由受支持的固件功能使用；环境遥测页面不显示原始六轴读数。 |

**启用环境遥测**

<Tabs groupId="x2-phone-os">
<TabItem value="ios" label="iOS">

1. 连接到 X2 并打开 **Settings → Module Configuration → Telemetry**。
2. 启用 **Environment Metrics Enabled** 并设置 **Environment Metrics** 间隔。
3. 如果希望在基础界面上显示受支持的环境读数，请启用 **Show on device screen**，然后保存设置。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="Meshtastic iOS app Telemetry settings for environmental measurements and on-screen display" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="android" label="Android">

1. 连接到 X2 并打开 **Module Configuration → Telemetry**。
2. 启用 **Environment metrics module enabled** 并设置其更新间隔。
3. 启用 **Environment metrics on-screen enabled**，以便在基础界面上显示受支持的环境读数，然后保存设置。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="Meshtastic Android app Telemetry settings with environment metrics and on-screen display options" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

截图中的节点和读数仅供示例。X2 的环境遥测功能显示其检测到的传感器和已安装固件所支持的读数。该功能不会启用指南针校准，也不会传输原始加速度计和陀螺仪读数。有关指南针操作，请参阅[其他功能](/cn/x2_get_started_for_meshtastic/#其他功能)下的 **Position** 选项卡。

### 其他功能

<span id="sensors-display-and-audio"></span>

使用方向键选中控件。**按确认键**进行选择，或**长按确认键**执行长按操作。按**返回键**关闭对话框或返回上一级。可用菜单取决于已安装的固件和已启用的模块。

<Tabs groupId="x2-other-ui">
<TabItem value="mui" label="MUI">

<Tabs groupId="x2-mui-function-page">
<TabItem value="menu" label="菜单栏">

| X2 操作 | 效果 |
| --- | --- |
| 在 **Home** 上长按确认键 | 将 MUI 与节点的配置和数据重新同步。 |
| 在 **Nodes** 上长按确认键 | 打开节点筛选器。 |
| 在 **Settings** 上长按确认键 | 锁定显示屏。使用电源键唤醒，如果已设置屏幕 PIN 码，请输入该码。 |

</TabItem>
<TabItem value="home" label="主页">

| 选中的控件 | X2 操作 | 效果 |
| --- | --- | --- |
| 消息图标 | 按确认键 | 打开消息列表。 |
| 节点图标 | 按确认键 | 打开在线节点列表。 |
| 时钟 | 按确认键 | 在日期/时间和运行时间之间切换。 |
| LoRa 图标 | 长按确认键 | 启用或禁用 LoRa 传输。 |
| 通知图标 | 长按确认键 | 启用或禁用通知。 |
| 通知图标 | 按确认键 | 在声音、横幅以及声音加横幅之间循环切换。 |
| GPS 图标 | 长按确认键 | 启用或禁用 GNSS。如果出现提示，请重启设备。 |
| Wi-Fi 图标 | 长按确认键 | 启用或禁用 Wi-Fi；如果缺少凭据，则打开 Wi-Fi 设置。 |
| MQTT 图标 | 长按确认键 | 启用或禁用 MQTT 模块。如果出现提示，请重启设备。 |
| 二维码图标 | 按确认键 | 显示设备的二维码。 |

使用 MQTT 前，请在手机应用中配置 MQTT 服务器和相关信道的上行/下行设置。主页快捷方式用于启用或禁用该模块；有关设置方法，请参阅 [Meshtastic MQTT 配置](https://meshtastic.org/docs/configuration/module/mqtt/)。

</TabItem>
<TabItem value="node" label="节点页面">

| X2 操作 | 效果 |
| --- | --- |
| 选中节点并按确认键 | 打开其详细信息。 |
| 选中节点并长按确认键 | 打开与该节点的私信会话。 |
| 选择节点的位置控件 | 如果有位置数据，在地图上显示其上报的位置。 |

有关带图示的 X2 键盘操作流程，请参阅[发送和阅读消息](/cn/x2_get_started_for_meshtastic/#发送和阅读消息)。

</TabItem>
<TabItem value="channel" label="信道页面">

选择一个信道并按确认键，打开其会话。在信道上长按确认键，可将其通知静音或取消静音。铃铛会在**白色铃铛**和**带斜杠的橙色铃铛**之间切换；参见[将信道静音和取消静音](/cn/x2_get_started_for_meshtastic/#将信道静音和取消静音)。

</TabItem>
<TabItem value="message" label="消息页面">

选择一个会话并按确认键将其打开。要移除会话，请在该会话上**长按确认键**以显示**删除**按钮，然后选择该按钮。这会移除本地会话历史记录。

</TabItem>
<TabItem value="settings" label="设置页面">

从导航栏打开 **Settings**，选中要修改的设置并按确认键。离开对话框前，请保存或确认更改。

| 设置 | 效果 |
| --- | --- |
| User Short Name / User Long Name | 更改节点显示的名称。 |
| Lock: Screen / Settings | 配置屏幕和设置的 PIN 码锁。 |
| Region | 选择 LoRa 区域。 |
| Modem Preset | 选择无线电调制解调器预设。 |
| Channel | 编辑信道设置。 |
| Device Role | 选择节点的角色。 |
| Wi-Fi | 设置网络名称和密码。 |
| Screen Timeout | 设置显示屏保持亮起的时长。 |
| Screen Brightness | 调整背光。 |
| Theme | 在浅色和深色外观之间切换。 |
| Language | 更改显示语言。 |
| Configuration Reset → Factory Reset | 恢复默认配置。 |
| Configuration Reset → NodeDB Reset | 清除存储的节点信息。 |
| Configuration Reset → Clear Chat History | 清除本地聊天记录。 |
| Reboot / Shutdown → 绿色重启图标 | 重启 X2。 |
| Reboot / Shutdown → 红色电源图标 | 关闭 X2。连接 USB 时，设备可能会返回充电界面。 |

有关重置说明和截图，请参阅[恢复出厂设置](/cn/x2_get_started_for_meshtastic/#恢复出厂设置)和 [NodeDB 重置](/cn/x2_get_started_for_meshtastic/#NodeDB-重置)。

</TabItem>
<TabItem value="tools" label="工具">

打开 **Settings & Tools**，然后切换到 **Tools**。高亮选中一个工具并按确认键。当工具要求选择目标时，选择一个节点。

| 工具 | 功能 |
| --- | --- |
| Mesh Detector | 查看最近检测到的节点。 |
| Signal Scanner | 查看接收信号的信息，包括 RSSI 和 SNR。 |
| Trace Route | 请求到所选节点的路由并查看响应。 |
| Statistic | 查看数据包和解码统计信息。 |
| Packet Log | 查看网状网络数据包活动。 |

获取路由或信号结果需要相关节点产生通信流量。请留出时间等待回复，并在评估链路时查看[信号质量](/cn/x2_get_started_for_meshtastic/#信号质量)。

</TabItem>
</Tabs>

</TabItem>
<TabItem value="base" label="基础界面">

使用左右方向键进入信息屏幕，按确认键打开操作菜单，然后使用上下方向键和确认键选择项目。

<Tabs groupId="x2-base-function-page">
<TabItem value="home" label="主页">

| 操作 | 效果 |
| --- | --- |
| Sleep Screen / Toggle Backlight | 根据固件版本关闭显示屏或切换背光状态。使用电源键唤醒 X2。 |
| Send Position | 启用 GNSS 且有有效位置时广播当前位置。 |
| Send Node Info | 广播节点信息；禁用 GNSS 时显示此选项。 |

</TabItem>
<TabItem value="node" label="节点">

打开所选节点的 **Node Action** 菜单。

| 操作 | 效果 |
| --- | --- |
| Favorite / Unfavorite | 将节点添加到收藏夹或从中移除。 |
| Trace Route | 请求到所选节点的路由。 |
| Mute Notifications / Unmute Notifications | 更改该节点的通知设置。 |

</TabItem>
<TabItem value="position" label="位置">

| 操作 | 效果 |
| --- | --- |
| On/Off Toggle | 启用或禁用 GNSS。 |
| Format | 选择坐标显示格式。 |
| Smart Position | 配置基于移动情况的广播。 |
| Update Interval | 设置 GNSS 更新间隔。 |
| Broadcast Interval | 设置位置广播间隔。 |
| Compass | 选择 **Dynamic**、**Fixed Ring** 或 **Freeze Heading**。 |
| Compass Calibrate | 开始**30 秒**的指南针校准。 |

校准时，选择 **Compass Calibrate**，按照屏幕提示将 X2 旋转至不同方向。使其远离磁铁和大型金属物体，并等待倒计时结束。固件检测到受支持的传感器后才会提供校准选项。

</TabItem>
<TabItem value="lora" label="LoRa">

| 操作 | 效果 |
| --- | --- |
| LoRa Region | 选择工作区域。 |
| Device Role | 选择节点角色。 |
| Radio Preset | 选择调制解调器预设。 |
| Frequency Slot | 为所选区域和预设选择频率槽。 |
| Transmit Enabled | 启用或禁用无线电发射。 |

更改预设和频率槽时，请确保与要通信的节点保持一致。

</TabItem>
<TabItem value="system" label="系统">

| 操作 | 效果 |
| --- | --- |
| Notifications | 配置通知和系统声音。 |
| Display Options | 调整固件中可用的显示设置。 |
| Bluetooth Toggle | 启用或禁用蓝牙。 |
| WiFi Toggle | 启用或禁用 Wi-Fi。请先配置网络凭据。 |
| Reboot/Shutdown | 重启、关机或切换界面。 |

</TabItem>
</Tabs>

</TabItem>
</Tabs>

麦克风和扬声器为未来的语音消息更新提供硬件支持。可以使用上述控件配置通知声音。

## 常见问题

### 设备无法通过 BLE 与手机配对

<span id="x2-is-not-listed-in-the-phone-app"></span>

- **在 MUI 中**，请先进入蓝牙配对模式，再在手机应用中搜索 X2。打开 **Settings → Reboot / Shutdown**，高亮选中**蓝牙图标**，然后**短按确认键**。等待配对界面出现，并使用 X2 上显示的 PIN 码。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="MUI Settings, Reboot / Shutdown menu, and Bluetooth pairing mode" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

在 X2 上，使用方向键高亮选中控件，然后按**确认键**进行选择。有关 X2 按键示意图，请参阅[手机连接](/cn/x2_get_started_for_meshtastic/#手机连接)。

- **在基础界面中**，启用 Wi-Fi 会禁用蓝牙。要继续使用 Wi-Fi，请将手机连接到同一网络，在 Meshtastic 应用中选择 **Network**，并使用 X2 的 IP 地址。如果要通过 BLE 配对，请在 X2 上禁用 Wi-Fi 并启用 **System → Bluetooth Toggle**。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" alt="Meshtastic phone app Network connection settings" width={350} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

- 在手机上启用蓝牙，并授予应用**蓝牙 / 附近设备**权限。断开已连接到 X2 的其他手机或浏览器，然后重新扫描。
- 如果仍然无法配对，请在手机的蓝牙设置中忽略旧的 X2 配对记录，然后从 Meshtastic 应用重新连接。输入当前屏幕上显示的 PIN 码或您配置的固定 PIN 码。

### 设备无法连接到我的 Wi-Fi

<span id="wi-fi-does-not-connect-or-turns-off"></span>

1. 使用 **2.4 GHz Wi-Fi** 网络。X2 不支持 5 GHz Wi-Fi。要测试连接，可以尝试使用配置为 2.4 GHz 的手机热点。
2. 检查 Wi-Fi 名称和密码，包括大小写，保存后再启用 Wi-Fi。请参阅[地图使用](/cn/x2_get_started_for_meshtastic/#地图使用)中的**在线地图**选项卡。
3. 检查 MUI 主页上的 Wi-Fi 图标和 IP 地址。灰色图标和空白 IP 地址字段表示 Wi-Fi 已禁用或尚未连接。白色图标和 IP 地址表示已连接。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="MUI Home page showing Wi-Fi icon and IP address before and after connecting" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

进入蓝牙连接模式会禁用 Wi-Fi。返回 MUI 后，需要使用在线地图时请重新启用 Wi-Fi。Wi-Fi 网络还必须能够访问互联网，才能下载地图瓦片。

### 设备自动关机

**问题描述**

- X2 开机后不久便关机或反复重启。
- 串口日志停止输出，设备无响应。

**故障排查**

1. 检查电池电量和 USB 电源连接。如果只是屏幕变暗，请短按**电源键**，检查 X2 是否仍在运行。屏幕超时熄灭与关机不同。
2. 如果 X2 仅显示充电界面，请松开电源键，然后长按约 **5 秒**以启动 Meshtastic。保存设置或写入固件时，请避免断电。
3. 如果设备仍无响应，请按照[强制重启](/cn/x2_get_started_for_meshtastic/#强制重启)操作。如果之后仍反复重启，请采集启动串口日志以帮助确定原因。
4. 如果电源稳定但问题仍然存在，请全新安装兼容的 X2 固件。请参阅[手动安装固件](/cn/x2_get_started_for_meshtastic/#手动固件安装)，了解完全擦除并安装出厂镜像的步骤。

:::caution 全新安装
完全擦除会删除设置、信道、密钥和已保存的数据。继续之前，请保存所需内容。重新安装后，请再次配置 LoRa 区域和信道。
:::

### 恢复出厂设置

恢复出厂设置会还原默认配置。重置前，请保存需要保留的设置和信道信息。

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="在 MUI 上配置">

1. 打开 **Settings → Configuration Reset**。
2. 选择 **Factory Reset**，然后使用方向键和确认键选择 **OK**。
3. 等待 X2 使用默认配置重启。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="MUI Configuration Reset menu with Factory Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="在手机上配置">

在 Meshtastic 应用中连接 X2，打开其设备设置，然后选择 **Factory Reset**。确认重置并等待 X2 重启。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Meshtastic phone app Factory Reset button" width={400} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
</Tabs>

重启后重新连接 X2，并在使用网状网络前设置正确的 **LoRa 区域**和**信道**。

### 私信发送失败

<span id="direct-messages-fail"></span>

首先检查两个节点是否使用兼容的 LoRa 设置，以及是否处于直接通信或通过网状网络通信的范围内。尝试发送共享信道消息。如果信道消息正常但私信发送失败，请检查下文所述的已存储节点信息和密钥。

#### NodeDB 重置

NodeDB 存储网状网络中发现的节点信息。过时的条目（例如在其他节点更改密钥之前保存的条目）可能导致无法发送私信。重置 NodeDB 会清除本地节点数据库，以便设备重新发现节点。

<Tabs groupId="x2-faq-reset-method">
<TabItem value="mui" label="在 MUI 上配置">

打开 **Settings → Configuration Reset**，选择 **NodeDB Reset**，然后选择 **OK**。在 X2 上使用方向键和确认键操作。设备将会重启。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="MUI Configuration Reset menu with NodeDB Reset and its confirmation dialog" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

</TabItem>
<TabItem value="phone" label="在手机上配置">

将 Meshtastic 应用连接到要重置数据库的节点。打开 **Settings → Device → Device Config → Reset NodeDB** 并确认。不同应用版本的菜单名称可能有所不同。

<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Meshtastic app Settings with Device selected" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in the Meshtastic app Device Config page" width={300} style={{maxWidth: '100%', height: 'auto', alignSelf: 'flex-start'}} loading="lazy" />
</div>

</TabItem>
</Tabs>

等待节点列表重新填充，然后交换用户信息，再重试发送私信。

#### 交换用户信息

节点会定期广播其用户信息，包括加密私信所需的**公钥**。如果某个节点的信息缺失或已过期，请在手机应用中打开该节点的条目并选择 **Exchange User Info**。等待交换完成；如有需要，在另一个节点上重复此操作。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Meshtastic app node menu with Exchange User Info" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

重试发送私信并检查其送达状态。消息仅出现在发送方的对话中，并不能确认接收方已收到。

#### 重新生成私钥

如果刷新节点信息后仍无法发送私信，可以在手机应用的 **Security** 设置中重新生成受影响节点的密钥对。使用 **Regenerate Private Key**，保存更改，并按提示重启设备。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Meshtastic phone app Security settings for regenerating the private key" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

:::note 重新生成密钥后
节点的公钥会发生变化，因此其他节点必须获取其新信息。如有必要，请从其他节点的列表中删除过期条目，然后再次交换用户信息。请对**私钥保密**；只有**公钥**会与其他节点共享。请参阅 [Meshtastic 安全配置](https://meshtastic.org/docs/configuration/radio/security/)。
:::

### 信号质量

- **SNR（信噪比）**衡量接收信号相对于背景噪声的强度。数值越高通常表示链路越清晰。LoRa 可以接收信噪比为负值的信号；可用极限取决于调制解调器预设。
- **RSSI（接收信号强度指示）**以 dBm 为单位衡量接收信号功率。负值越接近零，信号越强：例如，**−90 dBm** 比 **−110 dBm** 强。

请结合实际消息送达情况检查这两个数值。单次 SNR 或 RSSI 读数不能证明设备存在故障。要改善链路，请使用与工作频段匹配的天线，检查其连接，并移至较高、开阔且远离障碍物和干扰的位置。

### 为什么消息只能单向送达？

如果你经常能收到另一个节点的消息，但你的回复很少能到达对方，可能存在**非对称链路**。例如，高功率节点即使在你的回复过弱、对方无法接收时，仍可能把消息送到你这里。该节点附近的干扰也可能掩盖你的回复。仅一次消息丢失并不能说明存在硬件故障。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 计算机无法找到 X2 或连接到其串口

1. 使用 USB **数据线**，并在连接 X2 前后检查计算机的端口列表。仅显示充电画面不能确认 USB 数据连接正常。
2. 重新连接 X2、更换 USB 接口或进入下载模式后，再次检查端口。在 macOS 上，`/dev/cu.usbmodem...` 的后缀可能会发生变化。
3. 关闭其他正在使用该端口的烧录工具、串口监视器或浏览器连接。在 Linux 上，还需检查 [USB 访问权限](/cn/x2_get_started_for_meshtastic/#Linux-USB-访问)。
4. 如果设备未出现在端口列表中，请尝试更换数据线或直接连接到计算机，以检查 USB 连接。
5. 安装固件时，请[手动进入下载模式](/cn/x2_get_started_for_meshtastic/#手动进入下载模式)。使用 Web 客户端时，请正常运行 Meshtastic。

如果烧录工具报告 **No serial data received**，则表示它尚未与引导加载程序建立通信。仅凭该消息无法确定是闪存容量问题还是设备故障。

### Linux USB 访问

比较连接 X2 前后的串口：

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

如果访问被拒绝，请检查检测到的端口权限（根据需要替换 `/dev/ttyACM0`）：

```bash
ls -l /dev/ttyACM0
```

在 Ubuntu/Debian 上，如果端口属于 `dialout` 组，请将当前用户添加到该组：

```bash
sudo usermod -aG dialout "$USER"
```

注销并重新登录，然后重试。关闭其他正在使用该端口的应用程序。进入下载模式后再次检查端口名称。

### GNSS 不显示位置

- 按照[配置 GPS](/cn/x2_get_started_for_meshtastic/#配置-GPS)启用 GNSS。
- 移至天空视野开阔的室外，并等待定位完成。长时间未使用后的首次定位可能比后续定位耗时更长。
- 在等待位置显示在地图上之前，请先检查 X2 上的卫星和定位状态。
- 如果移动时位置保持不变，请检查手机应用中的 **Fixed Position** 设置和 GNSS 更新间隔。请参阅 [Meshtastic 位置配置](https://meshtastic.org/docs/configuration/radio/position/)。

### 离线地图为空白

1. 检查存储卡是否采用 **MBR/FAT32** 格式，以及文件夹结构是否为 `/maps/<style>/<zoom>/<x>/<y>.png`。
2. 在 MUI 中选择与复制到存储卡上的样式相同的样式。
3. 检查下载的地图瓦片是否覆盖当前查看的位置和缩放级别。如果仅安装了官方入门套件，请将地图缩小至 **6 级或更低**。
4. 要显示当前位置，请等待 GNSS 定位。如果未检测到存储卡，请关闭 X2 并断开 USB 连接，然后重新插入存储卡。

准备步骤请参阅[地图使用](/cn/x2_get_started_for_meshtastic/#地图使用)。

### 手动安装固件

使用 [esptool](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/) 将 X2 的 **`.factory.bin`** 烧录到 **`0x0`**。此组合镜像包含引导加载程序、分区表和应用程序。仅包含应用程序的 `.bin` 不适用于此过程。

:::caution 完全擦除
下面的烧录命令会擦除所有内部闪存，包括设置、频道和已保存的数据。继续之前，请备份所有需要保留的内容。
:::

1. 下载 [X2 出厂固件 2.8.1.05731bd](https://files.seeedstudio.com/wiki/MeshPagerX2/firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin)。将下载的文件从 **`firmware-seeed_meshpager_x2-2.8.1.05731bd.factory.bin`** 重命名为 **`x2.factory.bin`**，并将其放在计算机上的一个文件夹中。
2. 安装 [Python 3.10 或更高版本](https://www.python.org/downloads/)。
3. 使用 USB 数据线将 X2 连接到计算机。关闭 Web 烧录工具、Web 客户端以及任何可能占用该端口的串口监视器。
4. 在包含 `x2.factory.bin` 的文件夹中打开终端，并按照适用于您系统的命令操作。先发送 **1200 bps 重置信号**，然后使用带有 **`--before usb-reset`** 参数的 esptool。

1200 bps 步骤用于触发重置；esptool 负责写入固件。**1200 bps 不是固件传输速度。**重置后，USB 端口可能会消失并以不同的名称重新出现，因此请在烧录前再次列出端口。

<Tabs groupId="x2-manual-flash-os">
<TabItem value="windows" label="Windows">

在 **PowerShell** 中安装 esptool 并列出串口：

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade "esptool>=5,<6"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

将 `COM5` 替换为 X2 当前使用的端口，并发送 **1200 bps 重置信号**：

```powershell
.\.venv\Scripts\python.exe -c "import serial,time; s=serial.Serial('COM5',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
.\.venv\Scripts\python.exe -m serial.tools.list_ports
```

再次检查端口。将下面的 `COM5` 替换为 X2 现在使用的端口，然后进行烧录：

```powershell
.\.venv\Scripts\python.exe -m esptool --chip esp32s3 --port COM5 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

</TabItem>
<TabItem value="linux-macos" label="Linux / macOS">

安装 esptool 并列出串口：

```bash
python3 -m venv .venv
./.venv/bin/python -m pip install --upgrade "esptool>=5,<6"
./.venv/bin/python -m serial.tools.list_ports
```

在 Ubuntu/Debian 上，如果第一条命令报告缺少 `python3-venv`，请使用 `sudo apt install python3-venv` 安装。

将 `/dev/ttyACM0` 替换为 X2 当前使用的端口。在 macOS 上，请使用对应的 `/dev/cu.usbmodem...` 端口。发送 **1200 bps 重置信号**，然后再次列出端口：

```bash
./.venv/bin/python -c "import serial,time; s=serial.Serial('/dev/ttyACM0',1200,timeout=0.2); s.dtr=True; time.sleep(0.5); s.dtr=False; s.close(); time.sleep(2)"
./.venv/bin/python -m serial.tools.list_ports
```

将下面的 `/dev/ttyACM0` 替换为 X2 现在使用的端口，然后进行烧录：

```bash
./.venv/bin/python -m esptool --chip esp32s3 --port /dev/ttyACM0 --baud 460800 --before usb-reset write-flash --erase-all 0x0 x2.factory.bin
```

如果 Linux 报告权限错误，请按照 [Linux USB 访问](/cn/x2_get_started_for_meshtastic/#Linux-USB-访问)中的说明操作。

</TabItem>
</Tabs>

保持 USB 连接，直到 esptool 显示 **`Hash of data verified`** 并完成操作。松开电源键和返回键后重启 X2，然后重新配置 LoRa 区域和信道。

如果 esptool 显示 **No serial data received**，请检查是否有其他应用程序占用了端口，重新执行 1200 bps 重置，然后选择新枚举出的端口。仅降低传输速度不会使 X2 进入下载模式。

如果无法通过软件重置，请[手动进入下载模式](/cn/x2_get_started_for_meshtastic/#手动进入下载模式)，然后重新检查端口。所需的重置操作可能因已安装的固件和硬件版本而异。

如果已建立连接但写入反复失败，请使用 `--baud 115200` 重试写入命令。

### 为什么其他节点上显示的我的位置有偏移？

这是预期行为，并非 GPS 或硬件故障。每个信道都有一个 **Position precision** 设置，默认为 **13 位**。该设置会将你广播的每个位置取整到约 ±2.9 公里的网格上（这是共享信道的默认隐私设置），而你自己的设备通过蓝牙显示完整精度的定位结果，因此你看到的自身位置准确，但其他节点看到的位置会有偏移。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

要发送完整精度的位置，请在**每台**设备上启用该功能：

1. 在 Meshtastic 应用中打开 **Channels**，然后点击你的信道。
2. 开启 **Precise location**（将精度设为 32，即完整精度）。
3. 在每台设备上重复上述操作——该设置在发送端生效。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
</figure>

命令行替代方法：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注意（固件 2.8 及更高版本）：**公共信道（无密钥、使用默认密钥或单字节密钥）的精度限制为 15 位（约 729 米）。要使用完整精度，请使用**带随机密钥的私有信道**。

## 技术支持与产品讨论

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
      loading="lazy"
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio technical forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki discussion"></a>
</div>
