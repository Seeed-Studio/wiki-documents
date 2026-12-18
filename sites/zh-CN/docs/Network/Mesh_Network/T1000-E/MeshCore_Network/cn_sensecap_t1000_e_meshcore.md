---
description: 开始使用适用于 MeshCore 的 SenseCAP 卡片追踪器 T1000-E。提供设备安装、固件烧录和设备连接指南。
title: 开始使用 MeshCore
keywords:
  - 追踪器
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.webp
slug: /sensecap_t1000_e_meshcore
sku: 114993369
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/
---

## 固件烧录

### 方法一：通过网页烧录工具

使用 USB 线缆将设备连接到电脑。

:::warning
数据传输期间请保持 USB 线缆连接，否则可能损坏设备。
:::

前往 [MeshCore 网页烧录工具](https://meshcore.io/flasher)。

在 `Community Firmware` 分组中选择 `Seeed Studio SenseCAP T1000-E`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

选择 `Companion Bluetooth`。烧录蓝牙配套固件的设备可以连接到应用。如果要烧录其他固件，请[点击此处](https://docs.meshcore.io/)查看教程。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### 擦除闪存

点击 `Enter DFU Mode`，选择名为 "nRF xxx" 或 "TinyUSB" 的串口。然后点击 `Erase Flash` 并选择串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

如果点击 `Erase Flash` 后没有响应，请再次点击 `Enter DFU`，然后点击 `Erase Flash`，确保已成功进入 DFU 模式。

如果看到 "Flashing erase firmware:100%"，则表示设备已成功擦除。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

#### 烧录固件

点击 `Enter DFU Mode`，选择名为 "nRF xxx" 或 "TinyUSB" 的串口。然后点击 `Flash` 并选择串口。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/SerialSelection.png" alt="pir" width={800} height="auto" /></p>

如果点击 `Flash` 后没有响应，请再次点击 `Enter DFU`，然后点击 `Flash`，确保已成功进入 DFU 模式。

进度条完全填满时，表示烧录已完成。随后设备将自动重启。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

### 方法二：拖放文件

使用 USB 线缆将设备连接到电脑。

:::warning
数据传输期间请保持 USB 线缆连接，否则可能损坏设备。
:::

前往 [MeshCore 网页烧录工具](https://meshcore.io/flasher)。

在 `Community Firmware` 分组中选择 `Seeed Studio SenseCAP T1000-E`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/DeviceSelection.png" alt="pir" width={800} height="auto" /></p>

选择 `Companion Bluetooth`。烧录蓝牙配套固件的设备可以连接到应用。如果要烧录其他固件，请[点击此处](https://docs.meshcore.io/)查看教程。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

#### 擦除闪存

下载 UF2 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

手动进入 DFU 模式：按住设备按钮，然后**快速**连接充电线两次，绿色 LED 将保持常亮。

:::warning
要成功进入 DFU 模式，需要快速执行此操作。您可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

10~15 秒后，您会看到一个名为 `T1000-E` 的磁盘弹出。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

将下载的 UF2 文件拖到弹出的磁盘中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/EraseDrag.png" alt="pir" width={800} height="auto" /></p>

固件成功烧录后，磁盘将消失。此时设备中没有固件，因此设备`NOT`会自动重启。

#### 烧录固件

选择最新的固件版本。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/VersionSelection.png" alt="pir" width={800} height="auto" /></p>

下载 UF2 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareUF2.png" alt="pir" width={800} height="auto" /></p>

尝试手动进入 DFU 模式：按住设备按钮，然后**快速**连接充电线两次，绿色 LED 将保持常亮。

:::warning
要成功进入 DFU 模式，需要快速执行此操作。您可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

10~15 秒后，您会看到一个名为 `T1000-E` 的磁盘弹出。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/T1000-EDriver.png" alt="pir" width={800} height="auto" /></p>

将下载的 UF2 文件拖到弹出的磁盘中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FirmwareDr.png" alt="pir" width={800} height="auto" /></p>

固件成功烧录后，磁盘将消失。设备将自动重启。

## 配置

### 开启设备

按下按钮开机。LED 将亮起，并播放上升音调。

### 关闭设备

按住按钮 3 秒关机。LED 将熄灭，并播放下降音调。

:::tip
如果按下按钮后设备没有响应，请先为其充电。请勿使用快充充电器。
:::

### 获取应用

从 Google Store 或 Apple Store 下载。也可以[点击此处](https://meshcore.io/#download)获取 MeshCore 应用。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

### 通过应用连接

点击 `Connect` 并选择目标设备。默认设备 ID 为 `Meshcore-MAC Address`。MAC 地址可在设备背面查看。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

输入默认 PIN 码 `123456`，然后点击 `Pair` 连接设备。

:::tip
如果连接失败，请打开手机的蓝牙列表，对设备执行 `forget` 或 `Unpair` 操作。然后尝试重新连接。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### 通过网页界面连接（BLE）

1. 打开 [MeshCore 网页应用](https://app.meshcore.nz/)并点击 **Settings** 图标。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={600} height="auto" /></p>

2. 选择 **BLE** 选项卡，然后点击 **Scan Now**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={600} height="auto" /></p>

3. 在系统蓝牙弹窗中，选择您的设备（例如 Meshcore-xxxxxx），然后点击 **Pair**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={600} height="auto" /></p>

4. 出现提示时，输入默认蓝牙配对码 `123456`，然后点击 **OK**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={600} height="auto" /></p>

5. 等待状态变为已连接，且您的节点出现在 MeshCore 界面中。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={600} height="auto" /></p>

### 配置 LoRa

要开始通过网状网络通信，必须设置所在区域。此设置控制设备使用的频率范围，应根据您的地理位置进行设置。


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

然后重启设备，否则配置不会生效。

**区域列表**

|**区域代码**|**描述**|**频率范围 (MHz)**|**占空比 (%)**|**功率限制 (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868 MHz|869.4 - 869.65|10|27|

现在您已在设备上设置 LoRa 区域，可以继续根据需要配置任何 [LoRa 参数](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general)。

### 配置 GPS

如果要使用 GPS，请将其启用。

您可以前往应用中的 `Position Settings` 启用 GPS。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>

### 按钮

|按钮操作|描述|
|--|--|
|按住 3 秒|开机/关机|
|双击|广播通告|
|三击|切换蜂鸣器|
|四击|切换 GPS|

## 消息传输

如果您有两台受支持的设备，且附近的 MeshCore 用户不多，请将两台设备都刷入 BLE Companion 固件，以便使用设备与附近的亲友通信。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/MeshcoreFramework.png" alt="pir" width={900} height="auto" /></p>

### 广播

MeshCore 允许您手动广播姓名、位置和加密公钥，这些数据还会经过签名以防止伪造。点击广播按钮时，设备会通过 LoRa 广播这些数据。MeshCore 将其称为广播。广播有两种方式：“零跳”和“泛洪”。

- **零跳**表示您的广播会发送给所有能够接收到它的人，仅此而已。
- **泛洪**表示广播发出后，所有接收到它的中继器都会转发该广播。

您可以在应用中发送广播，也可以直接在设备的广播页面发送。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### 公开消息

配置 LoRa 后，您可以在主频道中发送消息。附近使用相同频段的所有人都能收到。


### 私信

只有当两台设备都收到对方的广播后，才会建立连接。

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## 常见问题

### 如何重启设备

 按住按钮，然后连接充电线。

## 故障排除

### 固件更新失败 / OTA 恢复

如果您的 SenseCAP Card Tracker T1000-E 在固件更新后无响应，且绿色 LED 持续亮起，则设备卡在了 DFU 模式。请尝试以下操作：

1. 强制重启以退出 DFU 模式：按住按钮，然后连接充电线。
2. 重启后，检查设备是否正常启动。如果没有，请手动进入 DFU 模式：按住设备按钮，然后**快速**连接充电线两次；可能需要尝试多次。当出现名为 `T1000-E` 的磁盘时，请按照[固件烧录](#固件烧录)指南重新安装相应的应用固件。
3. 如果设备仍无法恢复，但可以检测到 DFU 串口，请按照[设备变砖](#设备变砖)中的说明重新烧录引导程序，然后重新安装应用固件。

如果设备无法进入 DFU 模式或无法被计算机检测到，请联系技术支持。

### 设备始终无法开机

- 为设备充电 1~2 小时

- 更换充电线

 - 如果仍然无法解决，请按住设备按钮，然后连接充电线，查看电脑上是否出现磁盘。如果出现，请[点击此处](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#烧录引导程序)重新安装引导程序。

### 设备陷入启动循环

**描述：**

设备会反复重启，串口也会反复连接和断开。

**解决方法：**

- 步骤 1：尝试手动进入 DFU 模式：按住设备按钮，然后**快速**连接充电线两次，绿色 LED 将持续亮起。

:::note
要成功进入 DFU 模式，您需要快速完成此操作。可能需要尝试多次。
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/dfu-mode2.gif" alt="pir" width={600} height="auto" /></p>

- 步骤 2：擦除闪存

- 步骤 3：烧录固件

### 设备变砖

#### 描述

设备无响应，LED 不亮，无法与应用配对。

**1）设备仍可进入 DFU 模式，请尝试烧录引导程序**。

#### 烧录引导程序

- [下载引导程序](https://files.seeedstudio.com/wiki/SenseCAP/lorahub/t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip)

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash%20bootloader.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::danger note
烧录引导程序时，请确保线缆连接稳定，烧录过程中**切勿**断开连接。
:::

**步骤 1：安装 Adafruit-nrfutil**

对于 Windows 用户，按下 "Win" 键和 "r" 键，然后在弹出窗口中输入 "cmd"，按下 "Enter"。这样即可打开命令行。 

对于 Mac 用户，按下 "Command" 键和 "Space" 键，打开 Spotlight。然后输入 "termial"，按下 "Return"。这样即可打开命令行。 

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

<Tabs>
<TabItem value="pypi" label="从 PyPI 安装">

推荐使用此方法。

<Tabs>
<TabItem value="windows" label="Windows">

```
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

如果无法识别 `adafruit-nrfutil`，请检查安装路径：

```
python -m pip show adafruit-nrfutil
```

这是安装位置：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

您可能需要手动添加路径。复制上一步显示的安装位置，然后按如下方式添加：

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

</TabItem>

<TabItem value="macos" label="macOS">

```
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

如果无法识别 `adafruit-nrfutil`，请将 Python 用户脚本目录（主目录下的 `bin`）添加到 PATH 中。

</TabItem>

<TabItem value="linux" label="Linux">

使用 pipx 安装 `adafruit-nrfutil`：

```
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

</TabItem>

<TabItem value="sou" label="从源代码安装">

如果使用 PyPI 安装时遇到问题，或者想要修改该工具，请使用此方法。首先克隆此仓库并进入其文件夹。

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

注意：以下命令使用 `python3`，但如果您使用 Windows，可能需要将其改为 `python`，因为 Windows 安装的 Python 3.x 仍使用 python.exe 这个名称。

要安装到主目录中的用户空间：

```
pip3 install -r requirements.txt
python3 setup.py install
```

如果运行 `pip3 install` 时出现权限错误，说明您的 `pip3` 版本较旧，或者被设置为尝试安装到系统目录。在这种情况下，请使用 `--user` 标志：

```
pip3 install --user -r requirements.txt
python3 setup.py install
```

如果要安装到系统目录（通常不推荐）：

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

要生成此工具的独立可执行二进制文件（Windows 和 macOS），请运行以下命令：

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

您可以在 `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` 中找到可执行文件（如果使用 Windows，文件带有 `.exe` 扩展名）。
为方便使用，请将其复制或移动到其他位置，例如 %PATH% 中的目录。

</TabItem>
</Tabs>

**步骤 2：检查端口号**

将设备连接到电脑，并检查端口号。

Windows 用户示例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Mac 用户示例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**步骤 3：烧录引导程序**

在终端或命令提示符中，进入下载引导程序 ZIP 压缩包的目录并执行以下命令，将端口替换为设备的正确端口：

- **适用于 Windows**：

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p COMxx -b 115200 --singlebank --touch 1200
```
请将 COMXX 替换为您的串口号。例如，如果设备使用 com6，请将命令改为：

`adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 输入此命令后，部分设备的端口号会发生变化。因此，如果安装失败，请再次检查端口号。

- **适用于其他系统**：

```
adafruit-nrfutil --verbose dfu serial --package t1000_e_bootloader-0.9.1-5-g488711a_s140_7.3.0.zip -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

完成上述步骤后，请[点击此处](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#固件烧录)烧录应用固件。

**2）设备无法进入 DFU 模式，但可以检测到串口**。

- 打开串口工具

- 将波特率设置为 `1200`。

- 连接设备。
   连接时指示灯会短暂闪烁。请反复尝试，直到指示灯常亮，这表示设备已恢复到 DFU 模式，然后依次[烧录引导程序](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#烧录引导程序)-> [擦除闪存](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#闪存擦除) -> [烧录固件](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#烧录固件)

**3) 设备无法进入 DFU 模式且未显示串口**

- 按住设备按钮，然后连接充电线。电脑上弹出磁盘后，可能会显示串口。

- 如果仍然无法解决，请断开充电线，将设备放置几天，直到电池电量完全耗尽，然后连接充电线并再次尝试配对。

**4) 如果上述步骤均无效，请联系技术支持：support@sensecapmx.com**

### 固件烧录失败

- **串口未收到数据**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/no-dfu-device.png" alt="pir" width={500} height="auto" /></p>

 检查设备是否处于 DFU 模式，设备处于 DFU 模式时绿灯会常亮。

- **无法打开串口**

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/wrong-port.png" alt="pir" width={500} height="auto" /></p>

 检查端口是否正确，或尝试其他端口。

 ### 设备自动关机

 #### 问题描述

 - 设备开机后，过一段时间会自动关机或重启。
 - 串口日志运行一段时间后停止。

 这可能是由于在设备处于以下状态时手动强制重启或关机导致的：消息传输过程尚未完成、正在配置……

 #### 故障排查

执行[闪存擦除](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#闪存擦除)。

 ### 恢复出厂设置
如果想要恢复默认设置，可以执行恢复出厂设置操作。有两种方法可以恢复出厂设置。

- [擦除设备闪存](https://wiki.seeedstudio.com/cn/sensecap_t1000_e_meshcore/#闪存擦除)，然后重新烧录最新固件。

- 点击应用中的 `Factory Reset` 按钮。设备将自动重启并恢复出厂配置。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Reset.png" alt="pir" width={400} height="auto" /></p>

### 信号质量

  - **信噪比（SNR）**反映通信链路的质量。正常设备的信噪比通常高于 -7 dB。设备的信噪比低于 -10 dB 表示性能较差。

  - **接收信号强度指示（RSSI）**由设备及其周围环境共同决定。正常设备的接收信号强度通常高于 -110 dBm。设备的接收信号强度低于 -115 dBm 则被认为性能较差。

      为获得最佳信号效果，请在开阔、无遮挡且干扰较少的区域使用设备。

### 为什么节点无法接收我的消息？

仅凭单向通信结果无法证明硬件存在故障。请检查以下事项：

- **相同设置**：两台设备使用相同的 LoRa 区域和无线电设置。
- **双向通信**：私信要求每台设备都能接收到对方的广播。请从每台设备发送一次广播。
- **Ping**：如果可以使用 **Ping**，成功的 Ping 可确认双向通信正常。

### 弹簧针引脚定义

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/PogoPin4.png" alt="pir" width={900} height="auto" /></p>

## 资源

- [SenseCAP T1000 追踪器数据手册](https://files.seeedstudio.com/products/SenseCAP/SenseCAP_Tracker_T1000_Datasheet.pdf)
- [适用于 Meshtastic 的 T1000-E 功耗测试和电池续航计算](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000-E%20for%20Meshtastic%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)
- [UN38.3](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/UN38.3.zip)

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