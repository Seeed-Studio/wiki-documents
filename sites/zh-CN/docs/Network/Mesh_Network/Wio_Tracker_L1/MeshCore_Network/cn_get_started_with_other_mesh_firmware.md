---
description: 介绍如何通过 Web USB 或拖放方式在 Wio Tracker L1 Pro 上烧录 MeshCore 固件，以及如何在应用中配置 LoRa 区域、GPS 和发送消息。
title: MeshCore 入门指南
keywords:
  - Meshcore
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wio-tracker-l1.webp
slug: /get_started_with_other_mesh_firmware
sku: 114993648,114993649,114993653,114993654
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/cn/get_started_with_other_mesh_firmware/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/1-100030144-wio-tracekr-l1-pro-meshcore.jpg" alt="pir" width={800} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Wio-Tracker-L1-Pro-for-Meshcore-p-6717.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## 固件烧录

### 方法一：通过网页烧录工具

使用 USB 线缆将设备连接到计算机。请确保线缆支持数据传输。

:::warning
数据传输期间请保持 USB 线缆连接，否则可能损坏设备。
:::

前往 [Meshcore 网页烧录工具](https://meshcore.io/flasher)。

在 `Community Firmware` 分组中选择 `Seeed Studio Wio Tracker L1 Pro`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

选择 `Companion Bluetooth`。烧录蓝牙配套固件的设备可以连接到应用。如果要烧录其他固件，请[点击此处](https://docs.meshcore.io/)查看教程。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### 擦除闪存

点击 `Enter DFU Mode`，选择名为 "L1 Pro" 或 "TinyUSB serial" 的串口。然后点击 `Erase Flash` 并选择串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

如果点击 `Erase Flash` 后没有响应，请再次点击 `Enter DFU`，然后点击 `Erase Flash`，确保已成功进入 DFU 模式。

如果看到 "Flashing erase firmware:100%"，则表示设备已成功擦除。

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### 烧录固件

点击 `Enter DFU Mode`，选择名为 "L1 Pro" 或 "TinyUSB" 的串口。然后点击 `Flash` 并选择串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSe.png" alt="pir" width={800} height="auto" /></p>

如果点击 `Flash` 后没有响应，请再次点击 `Enter DFU`，然后点击 `Flash`，确保已成功进入 DFU 模式。

进度条完全填满时，表示烧录已完成。随后设备将自动重启。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### 方法二：拖放

使用 USB 线缆将设备连接到计算机。请确保线缆支持数据传输。

:::warning
数据传输期间请保持 USB 线缆连接，否则可能损坏设备。
:::

前往 [Meshcore 网页烧录工具](https://meshcore.io/flasher)。

在 `Community Firmware` 分组中选择 `Seeed Studio Wio Tracker L1 Pro`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1ProMeshcoreSelection.png" alt="pir" width={800} height="auto" /></p>

选择 `Companion Bluetooth`。烧录蓝牙配套固件的设备可以连接到应用。如果要烧录其他固件，请[点击此处](https://docs.meshcore.io/)查看教程。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### 擦除闪存

下载 UF2 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

双击 RST 按钮，手动进入 DFU 模式。约 10~15 秒后，会弹出一个名为 `TRACKER L1` 的磁盘。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

将下载的 UF2 文件拖放到弹出的磁盘中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DragDrop.png" alt="pir" width={800} height="auto" /></p>

固件成功烧录后，磁盘将消失。此时设备中没有固件，因此设备`NOT`会自动重启。

#### 烧录固件

选择最新的固件版本。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

下载 UF2 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/CompanionUF2Download.png" alt="pir" width={800} height="auto" /></p>

双击 RST 按钮，手动进入 DFU 模式。约 10~15 秒后，会弹出一个名为 `TRACKER L1` 的磁盘。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/ManualDFU.png" alt="pir" width={800} height="auto" /></p>

将下载的 UF2 文件拖放到弹出的磁盘中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/L1FlashDragDrop.png" alt="pir" width={800} height="auto" /></p>

固件成功烧录后，磁盘将消失。此时设备中没有固件，因此设备不会自动重启。

## 配置

### 开启设备

向上拨动电源开关以开启设备。

:::tip
如果按下按钮后设备没有响应，请先为其充电。请勿使用快充充电器。
:::

### 获取应用

从 Google Store 或 Apple Store 下载。也可以[点击此处](https://meshcore.io/#download)获取 Meshcore 应用。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### 通过应用连接

点击 `Connect` 并选择目标设备。默认设备 ID 为 `Meshcore-MAC Address`。MAC 地址可在设备底部的标签上查看。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

输入设备屏幕上显示的 PIN 码，然后点击 `Pair` 连接设备。

:::tip
如果连接失败，请打开手机的蓝牙设备列表，对该设备执行 `forget` 或 `Unpair` 操作，然后尝试重新连接。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### 通过网页界面连接（BLE）

1. 打开 [MeshCore 网页应用](https://app.meshcore.nz/)，然后点击 **Settings** 图标。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. 选择 **BLE** 选项卡，然后点击 **Scan Now**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. 在系统蓝牙弹窗中选择您的设备（例如 MeshCore-xxxxxx），然后点击 **Pair**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. 出现提示时，输入设备屏幕上显示的蓝牙配对码，然后点击 **OK**。此配对码不是 `123456`。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. 等待状态变为已连接，且您的节点出现在 MeshCore 界面中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### 配置 LoRa

要开始通过网状网络通信，必须设置所在区域。此设置决定设备使用的频率范围，应根据您的地理位置进行设置。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

然后重启设备，否则配置不会生效。

**区域列表**

|**区域代码**|**说明**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868 MHz|869.4 - 869.65|10|27|

现在您已在设备上设置 LoRa 区域，可以继续根据需要配置其他 [LoRa 参数](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)。

### 配置 GPS

如果要使用 GPS，请将其启用。

您可以前往应用中的 `Position Settings` 启用 GPS，也可以前往设备的 GPS 页面，按下四向摇杆以开启或关闭 GPS。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/GPSSetting.png" alt="pir" width={500} height="auto" /></p>

### 配置蜂鸣器

按下 User 按钮三次，即可控制蜂鸣器开启或关闭。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/User.png" alt="pir" width={500} height="auto" /></p>

### 配置传感器

Wio Tracker L1 出厂时预装了 MeshCore 固件 `1.12`。固件 `1.13` 新增了通过内置 Grove 接口支持 Grove 传感器的功能；最新版本为 `1.16`。

:::note
Grove 传感器需要固件 `1.13` 或更高版本。如果设备仍运行出厂固件 `1.12`，请按照[方法 1：通过 Web 烧录工具](#方法1通过-Web-烧录工具)操作，并选择最新版本。
:::

从 `1.13` 版本开始，您可以通过 L1 的内置 Grove 接口轻松接入温度、湿度、空气质量等环境传感器，无需焊接或额外硬件。将兼容的 Grove 传感器插入接口后，设备会自动识别。

## 消息传输

如果您有两台受支持的设备，且附近的 MeshCore 用户不多，可以将两台设备都刷入 BLE 伴侣固件，以便使用设备与附近的亲友通信。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Frame.png" alt="pir" width={900} height="auto" /></p>

### 广播

MeshCore 允许您手动广播姓名、位置和加密公钥，这些数据还会经过签名以防止伪造。点击广播按钮时，设备会通过 LoRa 广播这些数据。MeshCore 将其称为广播。广播有两种方式：“零跳”和“泛洪”。

- **零跳**表示您的广播会发送给所有能够接收到它的人，仅此而已。
- **泛洪**表示广播发出后，所有接收到它的中继器都会转发。

您可以在应用中发送广播，也可以直接在设备的广播页面发送。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Advert.png" alt="pir" width={500} height="auto" /></p>

### 公开消息

配置 LoRa 后，您可以在主频道中发送消息。附近使用相同频段的所有人都能收到。

### 私信

只有当两台设备都收到对方的广播后，才会建立连接。

## 常见问题

### 卡在加载界面

如果设备重启后停留在 `Loading...` 界面且无法连接应用，原因可能是 MeshCore v1.18.0 中的一个已知问题。当联系人列表超出容量且启用了 `Overwrite Oldest` 时，设备会无法启动。此问题已在 [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782) 中修复。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/l1_meshcore_stuck_loading.jpg" alt="Wio Tracker L1 Pro stuck on the Loading screen" width={300} height="auto" /></p>

**方法 1：更新固件**

使用 USB 数据线将设备连接到计算机，双击 `RST` 按钮进入 DFU 模式。在 [MeshCore Web 烧录工具](https://flasher.meshcore.io/)中，选择 `Seeed Studio Wio Tracker L1 Pro`，并将 `Companion Bluetooth` 固件更新至 v1.19.0 或更高版本。跳过 `Erase Flash`，以尽可能保留现有数据。

**方法 2：擦除并重新烧录**

如果设备仍卡在 `Loading...` 界面，请再次进入 DFU 模式，然后在 Web 烧录工具中点击 `Erase Flash`。擦除完成后，再次进入 DFU 模式并安装 `Companion Bluetooth` 固件（v1.19.0 或更高版本）。

:::warning
擦除闪存可能会删除设备身份、联系人和设置。
:::

如果设备仍无法恢复，请联系[技术支持](#技术支持产品讨论)。

### 固件更新失败 / OTA 恢复

如果 Wio Tracker L1 在固件更新后无响应，请尝试以下操作：

1. 使用 USB 数据线将设备连接到计算机，双击 Reset 按钮以[手动进入 DFU 模式](#无法进入-DFU-手动进入-DFU-模式)。
2. 如果出现 UF2 驱动器，请按照[固件烧录](#固件烧录)指南重新安装相应的应用固件。
3. 如果设备仍无法恢复且有可用的 DFU 串口，请按照[设备变砖与引导加载程序恢复](#设备变砖引导加载程序安装)操作，然后重新安装应用固件。

如果设备无法进入 DFU 模式或无法被计算机检测到，请联系技术支持。

### 设备变砖与引导加载程序恢复 {#device-bricked--bootloader-installation}

**说明：**

设备无响应、LED 不亮，且无法与应用配对。如果您发现设备在烧录自己的固件后完全无法工作，也可以尝试重新安装引导加载程序。

引导加载程序通过 USB 串口（串口 DFU）使用 `adafruit-nrfutil` 恢复。

:::danger note
烧录期间，请保持线缆连接稳定，**切勿**断开连接，即使串口号发生变化也不要断开。
:::

**步骤 1：准备**

- 一台 Wio Tracker L1 系列设备（L1 / L1 Pro）
- 一根确认可用的 USB 数据线（不是仅支持充电的线缆）
- 一台安装了 Python 3 和 pip 的 Windows、macOS 或 Linux 电脑
- 引导加载程序包：[点击此处下载引导加载程序](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)——请勿解压 ZIP 文件；`adafruit-nrfutil` 直接使用该文件

**步骤 2：安装 adafruit-nrfutil**

<Tabs>
<TabItem value="windows" label="Windows">

检查 Python 3 和 pip 是否可用（如果缺少 pip，请先运行 `python -m ensurepip --upgrade`）：

```
python --version
python -m pip --version
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/00_python_pip_check.png" alt="Check Python and pip on Windows" width={600} height="auto" /></p>

然后安装并验证（本指南测试的版本为 `0.5.3.post16`）：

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

使用 pipx 安装 `adafruit-nrfutil`：

```
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

在 Fedora 上，使用 `sudo dnf install pipx` 代替 apt。重新打开终端，然后验证：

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

设备通常显示为 `/dev/ttyACM0`；如果没有列出任何设备，也可以尝试 `ls /dev/ttyUSB*`。

</TabItem>
</Tabs>

**步骤 4：烧录引导加载程序**

将端口替换为您在步骤 3 中找到的端口：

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

`--touch 1200` 会将设备重启至 DFU 模式，因此串口通常会发生变化，第一条命令可能会停止并显示如下错误追踪信息：

```
Touched serial port COM43
...
FileNotFoundError: could not open port 'COM43'
```

这并非失败——设备已经通过新端口进入 DFU 模式。例如，在测试用的 Windows 电脑上，端口从 `COM43` 变成了 `COM45`：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/03_dfu_com_port.png" alt="DFU serial port after re-enumeration in Windows Device Manager" width={600} height="auto" /></p>

**保持 USB 线缆连接。**找到新端口（刷新 **Device Manager → Ports (COM & LPT)**，或重新运行 `ls /dev/cu.*` / `ls /dev/ttyACM*`），然后在新端口上再次烧录，且不要使用 `--touch 1200`：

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

```
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p /dev/ttyACM0 -b 115200 --singlebank
```

</TabItem>
</Tabs>

**步骤 6：确认结果**

当输出以 `Device programmed.` 结尾时，表示烧录成功：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/04_flash_success.png" alt="adafruit-nrfutil output ending with Device programmed" width={600} height="auto" /></p>

之后，电脑上会出现一个 UF2 驱动器（截图来自测试所用的 Windows 电脑）。其卷标因引导加载程序构建版本而异——测试设备显示为 `XIAO-BOOT`——卷标并非判断成功与否的标准；请勿根据驱动器名称或 `INFO_UF2.TXT` 判断结果：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/05_uf2_drive.png" alt="UF2 drive appears after bootloader flashing" width={600} height="auto" /></p>

**步骤 7：重新安装应用固件**

:::warning
恢复引导加载程序不会重新安装应用固件——在重新烧录固件之前，设备仍无法正常运行。
:::

完成上述步骤后，请按照[固件烧录](https://wiki.seeedstudio.com/cn/get_started_with_other_mesh_firmware/#固件烧录)中的说明烧录应用固件。

**故障排除**

- 安装后无法识别 `adafruit-nrfutil`：将 Python 用户脚本目录添加到 PATH（Windows 上为 `Scripts`，macOS 上为主目录下的 `bin`）；在 Linux 上，运行 `pipx ensurepath` 后重新打开终端。
- 端口被占用或访问被拒绝：关闭串口监视器、网页烧录工具标签页、Arduino IDE 或其他占用该端口的程序。
- 出现 `Touched serial port ...` 后又出现 `FileNotFoundError: could not open port ...`：设备已通过新端口进入 DFU 模式，请按照步骤 5 操作。
- 无法进入 DFU 模式：请参阅[无法进入 DFU 模式及手动进入 DFU 模式](https://wiki.seeedstudio.com/cn/get_started_with_other_mesh_firmware/#无法进入-DFU-及手动进入-DFU-模式)。

**手动 DFU 恢复**

如果 `--touch 1200` 无法使设备进入 DFU 模式（例如固件完全无响应），请手动进入：连接设备，双击 `Reset`（黄色 LED 保持常亮），按照步骤 3 找到 DFU 串口，然后在该端口上运行步骤 5 中的命令，但不要使用 `--touch 1200`。成功时的结果与步骤 6 相同。

### 无法进入 DFU 模式及手动进入 DFU 模式

将设备连接到电脑并双击 `Reset` 按钮——黄色 LED 保持常亮，电脑上会出现一个 DFU 串口。

要在此模式下烧录引导加载程序，请按照[设备变砖及引导加载程序恢复](https://wiki.seeedstudio.com/cn/get_started_with_other_mesh_firmware/#设备变砖及引导加载程序安装)中的说明操作，但跳过 `--touch 1200`——设备已处于 DFU 模式。

### 退出 DFU 模式

按一次 `Reset` 按钮即可退出 DFU 模式。

### 设备自动关机

#### 问题描述

- 设备开机后，运行一段时间便自动关机或重启。
- 串口日志运行一段时间后停止输出。

 这可能是由于设备处于以下状态时，手动强制重启或关闭设备所致：消息传输过程尚未完成、正在进行配置……

#### 故障排除

对固件执行[闪存擦除](https://wiki.seeedstudio.com/cn/get_started_with_other_mesh_firmware/#闪存擦除-1)

### 恢复出厂设置

如果想要恢复默认设置，可以执行恢复出厂设置操作。有两种方法可以恢复出厂设置。

- 对固件执行[闪存擦除](https://wiki.seeedstudio.com/cn/get_started_with_other_mesh_firmware/#闪存擦除-1)

- 点击应用中的 `Factory Reset` 按钮。设备将自动重启并恢复出厂配置。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FactoryReset.jpg" alt="pir" width={400} height="auto" /></p>

### 信号质量

- **信噪比（SNR）**反映通信链路的质量。正常设备的信噪比通常高于 -7 dB。信噪比低于 -10 dB 表示设备性能较差。

- **接收信号强度指示（RSSI）**由设备及其周围环境共同决定。正常设备的 RSSI 通常高于 -110 dBm。RSSI 低于 -115 dBm 的设备被认为性能较差。

    为获得最佳信号效果，请在开阔、无遮挡且干扰较少的区域使用设备。

### 为什么节点无法接收我的消息？

如果你经常能收到另一个节点的 Advert，但对方很少能收到你的，可能存在**非对称链路**。发射功率差异，或某一接收端附近的干扰，都可能使其中一个方向更不可靠。仅一次 Advert 丢失并不能说明存在硬件故障。

1. 使两台无线电的频率、带宽、扩频因子和编码率保持一致。
2. 在开阔区域的短距离内，轮流发送 **zero-hop advert**。检查两端是否出现新的 Advert。flood advert 可能经由中继器传播，因此无法确认直连链路。
3. 在原来的距离重复测试。如果只有一台无线电收不到 Advert，请升高天线，或将该无线电远离干扰源后重试。
4. 在尝试发送私信之前，请确认两台无线电都已收到对方的 Advert。如果可以使用 **Ping**，收到回复即表示完成了一次往返通信。

### 兼容天线

如果需要为 L1 Pro 更换天线，请[点击此处](https://www.seeedstudio.com/LoRa-Antenna-Kit-for-reTerminal-DM-p-5714.html)获取。

## 资源

- [引导加载程序（串口 DFU 包）](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip)
- [(V1) 3D 打印参考文件](https://www.printables.com/model/1355571-wio-tracker-l1-pro-for-meshtastic-enclosure-casing)
- [(V2 新款四向摇杆) 3D 打印参考文件](https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1pro%203D%20Enclosure.zip)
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