---
description: SenseCAP 太阳能节点 Meshtastic 与 LoRa 入门指南
title: Meshtastic 入门指南
keywords:
  - Meshtastic
  - 太阳能
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar-node.webp
slug: /get_started_with_meshtastic_solar_node
sku: 114993633,114993643
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-05-13'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_solar_node/
---

:::danger note
当设备处于以下任一状态时，请勿手动重启或关闭设备，否则设备可能会变砖。
1. 消息传输过程尚未完成
2. 正在进行配置
:::
## 入门指南

正式部署前，请先测试并配置节点。

### 烧录固件

:::caution note
请勿使用 `NRF-OTA` 更新固件，否则可能导致设备完全无响应。
烧录固件前，请先执行闪存擦除步骤！
:::

访问 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。选择 `Seeed SenseCAP Solar Node` 作为目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-solar.png" alt="pir" width={800} height="auto" /></p>

#### 擦除闪存

点击 `trash` 图标。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/FlashEraseIcon.png" alt="pir" width={800} height="auto" /></p>

下载并复制擦除固件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

点击 `Enter DFU Mode`，选择并连接名为 `XIAO-xxx` 的串口，随后应出现一个名为 `XIAO-xxx` 的驱动器。将擦除固件复制到该驱动器。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

此过程可能需要一些时间。请等待 "XIAO-XXX" 驱动器消失。

#### 烧录应用固件

选择所需的固件版本。点击 `flash`。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/3-steps.png" alt="pir" width={800} height="auto" /></p>

下载 UF2 文件并进入 DFU 模式。将 UF2 文件拖入 DFU 驱动器。文件复制完成且设备重启后，固件即烧录完成。

### 安装电池和 GPS 模块（可选）

:::tip
需要安装或更换电池时，请使用 `button-top` 18650（3.6 V）电池。
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-battery.png" alt="pir" width={500} height="auto" /></p>
P1-Pro 版本内置电池和 GPS 模块。对于 P1 版本，用户需要时须自行安装电池和 GPS 模块。
:::



- 步骤 1：拆下所有螺丝和盖板。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

- 步骤 2：安装电池和 GPS 模块。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/install-bat-gps.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/gps_install.png" alt="pir" width={800} height="auto" /></p>

- 步骤 3：组装外壳。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

:::caution note
确保外壳安装到位且螺丝牢固拧紧，以保持设备的防水性能。
:::

### 开启设备

首次使用前，需要连接 USB 线缆激活设备。如果蓝色 Mesh 指示灯闪烁，则表示设备已成功开启，如下方视频所示：

<div class="table-center">
<iframe width="700" height="250" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solarnodeturnon.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::tip
如果按下按钮后设备没有反应，请先为其充电。请勿使用快充充电器。
:::

### 通过应用连接

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS 应用">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

- 点击 `+` 并选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


### 通过网站连接

如果希望在网页客户端中发送文本消息并与其他节点通信，现在可以将设备连接到 [Meshtastic 网页客户端](https://client.meshtastic.org/messages/broadcast/0)。

  步骤 1：打开网站

[点击此处](https://client.meshtastic.org/messages/broadcast/0)访问网站。
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  步骤 2：添加新设备 

    点击 "+ New Connection"。

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    有两种连接方式，您可以选择自己喜欢的方式。

 方法 1：通过蓝牙

    选择蓝牙连接方式。在弹出窗口中选择设备 ID。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 方法 2：通过串口

    选择串口连接方式。打开设备管理器，查看设备连接到哪个端口。在弹出窗口中选择该端口。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    您的设备将显示在列表中。点击以连接。如果连接成功，您可以直接在网站上查看设备状态。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### 配置 LoRa

要开始通过网状网络通信，必须设置所在区域。此设置决定设备使用的频率范围，应根据您所在的地区进行设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**区域列表**

|**区域代码**|**说明**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

有关更全面的列表，请参阅[各国家和地区的 LoRa 区域](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，该限制以滚动的 1 小时为周期，每分钟计算一次。如果达到限制，设备将停止传输，直到再次允许传输为止。
:::

现在您已在设备上设置 LoRa 区域，可以继续根据需要调整各项 [LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

### 配置 GPS

请启用 GPS。您可以调整更新间隔和广播间隔，以获取更新的位置数据。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

对于 iOS，请开启 `Accurate Location`，否则定位可能不准确。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### 按钮

|按钮操作|说明|
|--|--|
|按住 PWR 3 秒|开机|
|按两次 PWR|更新节点/位置信息|
|按三次 PWR|开启/关闭 GPS|
|按住 PWR 5 秒|关机|
|按两次 RST|手动进入 DFU 模式|

## 安装

:::danger note
由于设备将在户外长期使用，请避免水平安装面板。建议倾斜或斜向安装，以防止积水。此外，请确保所有螺丝均已牢固拧紧，且盖板安装到位。为增强防水保护，您还可以考虑采取额外的密封措施。
:::

- **部件清单**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/part-list.png" alt="pir" width={800} height="auto" /></p>



### 分步安装指南

- 步骤 1：使用垫圈和螺丝将部件 1 连接到设备底部。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Universal-Joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- 步骤 2：使用螺丝连接万向节（部件 2）和支架（部件 3）。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- 步骤 3：连接射频线缆（部件 4）和天线（部件 5）。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- 步骤 4：将抱箍安装在合适的位置。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/hoop-ring.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- 步骤 5：连接万向节支架。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connector.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- 步骤 6：松开螺丝，将万向节调整到合适的位置，然后拧紧螺丝。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- 步骤 7：将天线连接到设备。

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna2.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### 完整安装指南

- 您可以通过视频完成整个安装和初始化过程。

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/smQe7G0Bbsk?si=kcB8BdoxiwpZqB4g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### 为 Solar Node 添加传感器（可选）

- 您可以按照此视频安装传感器。

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/AUFAdRgOCK8?si=9P-X1B7g8unZvVqb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- 以下传感器已验证与设备上的 Grove 接口兼容。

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
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html)、PCT2075</td>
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

### 升级天线（可选）

- 您可以观看此视频，将天线更换为玻璃钢天线。

如果您需要增益更高的天线，我们推荐 [860-930MHz 3dBi 玻璃钢](https://www.seeedstudio.com/LoRa-Fiberglass-Antenna-Kit-with-base-860-930MHz-3dBi-360mm-p-5315.html)天线和 [902-928MHz 5.8dBi 玻璃钢](https://www.seeedstudio.com/RF-Explorer-LoRa-Fiberglass-Antenna-Kit-902-930MHz-5-8dBi-800mm-p-5275.html)天线。

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/uCUq7VrNkzc?si=9uiAAZY45B-Sg-wD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## 常见问题

### 循环启动

- 原因 

这通常是由固件烧录失败引起的。烧录固件时，请保持连接稳定。

- 故障排除

[点击此处](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_solar_node/#烧录固件)重新烧录固件。

### 设备变砖

#### 问题描述

设备没有响应，LED 不亮，且无法与应用配对。

**1）如果设备仍能进入 DFU 模式，请尝试烧录引导程序**。

#### 烧录引导程序

- [下载引导程序](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/xiao_nrf52840_ble_bootloader.zip)

:::danger note
烧录引导程序时，请确保线缆连接稳定，**切勿**在烧录过程中断开连接。
:::

**步骤 1：安装 Adafruit-nrfutil**

Windows 用户请按下 "Win" 键和 "R" 键，然后在弹出窗口中输入 "cmd" 并按下 "Enter"。这将打开命令行。

Mac 用户请按下 "Command" 键和 "Space" 键以打开 Spotlight。然后输入 "terminal" 并按下 "Return"。这将打开命令行。

Linux 用户请打开终端，并使用下方的 **Linux** 选项卡通过 pipx 安装该工具。

**前提条件**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)


在命令行中检查 Python 和 pip 是否安装成功。在 Linux 上，请使用 `python3` 而不是 `python` 进行这些检查。

```
python --version
```

```
python -m pip --version
```

随后应显示 "Python xxx" 和 "pip xxx"。如果没有显示，请尝试重新安装 Python。

<Tabs>
<TabItem value="pypi" label="从 PyPI 安装">

Windows 和 macOS 用户请使用以下命令安装最新版本。Linux 用户应使用 **Linux** 选项卡。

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


</TabItem>

<TabItem value="sou" label="从源代码安装">

如果通过 PyPI 安装时遇到问题，或者想要修改该工具，请使用此方法。首先，克隆此仓库并进入其文件夹。

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

注意：以下命令使用 `python3`；但如果您使用 Windows，可能需要将其改为 `python`，因为 Windows 上安装的 Python 3.x 仍使用 `python.exe` 这一名称。

要安装到主目录中的用户空间：

```
pip3 install -r requirements.txt
python3 setup.py install
```

如果运行 `pip3 install` 时出现权限错误，说明您的 `pip3` 版本较旧，或者被设置为尝试安装到系统目录。在这种情况下，请使用 `--user` 标志：

```
pip3 install -r --user requirements.txt
python3 setup.py install
```

如果您想安装到系统目录（通常不推荐）：

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

要生成该工具的独立可执行二进制文件（Windows 和 macOS），请运行以下命令：

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

您可以在 `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` 中找到可执行文件（如果使用 Windows，文件带有 `.exe` 后缀）。
为方便使用，请将其复制或移动到其他位置，例如 `%PATH%` 中的某个目录。

</TabItem>

<TabItem value="linux" label="Linux">

在 Ubuntu/Debian 上，使用 pipx 安装 `adafruit-nrfutil`。它会将该工具与系统 Python 环境隔离，避免出现 `externally-managed-environment` 错误：

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

在 Fedora 上，请使用 `sudo dnf install pipx` 代替 apt。重新打开终端，然后进行验证：

```bash
adafruit-nrfutil version
```

请使用 `adafruit-nrfutil version`，而不是 `adafruit-nrfutil --version`。如果找不到该命令，请检查 `pipx ensurepath` 是否已完成，然后重新打开终端。

</TabItem>
</Tabs>

**步骤 2：检查端口号**

将设备连接到电脑，并检查端口号。

Windows 用户示例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

Mac 用户示例：
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**Linux 用户：**

使用 USB 数据线连接 Solar Node P1 / P1-Pro。比较连接前后以下命令的输出，以确定其串口：

```bash
ls /dev/ttyACM*
```

设备通常显示为 `/dev/ttyACM0`；如果没有列出任何设备，也可以尝试 `ls /dev/ttyUSB*`。要手动进入 DFU 模式，请双击设备的 `RST` 按钮，然后再次检查端口。使用当前的 DFU 端口进行烧录。

检查端口权限，将 `/dev/ttyACM0` 替换为实际端口：

```bash
ls -l /dev/ttyACM0
```

在 Ubuntu/Debian 上，串口通常属于 `dialout` 组。如果出现 `Permission denied` 且端口属于 `dialout`，请将用户添加到该组：

```bash
sudo usermod -aG dialout "$USER"
```

注销并重新登录，使更改生效。在其他发行版上，请使用 `ls -l` 显示的串口访问组，并按照发行版的说明操作。

**步骤 3：烧录引导程序**

在终端或命令提示符中，进入下载引导程序 ZIP 包的目录并执行以下命令，将端口替换为设备的正确端口：

请保留 `xiao_nrf52840_ble_bootloader.zip` 的 ZIP 文件格式，不要解压。关闭所有连接到设备的串口监视器或浏览器烧录工具。如果双击 `RST` 后设备已进入 DFU 模式，请省略 `--touch 1200` 并使用当前的 DFU 端口。

- **适用于 Windows**：

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COMXX -b 115200 --singlebank --touch 1200
```
请将 COMXX 替换为您的 COM 端口号。例如，如果设备位于 COM6，请将命令改为：

`adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COM6 -b 115200 --singlebank --touch 1200`

如果执行此命令后串口发生变化，请按照下面的步骤 4 操作。


- **适用于 macOS**：

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

- **适用于 Linux**：

如果您在步骤 2 中手动进入了 DFU 模式，请运行以下命令，不要添加 `--touch 1200`。将 `/dev/ttyACM0` 替换为当前的 DFU 端口：

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM0 -b 115200 --singlebank
```

如果设备仍在运行应用固件且具有串口，可以在命令末尾添加 `--touch 1200` 以请求进入 DFU 模式。如果设备没有响应，请双击 `RST`，重新确定 DFU 端口，然后使用不带 `--touch 1200` 的命令。

**步骤 4：处理串口变化**

`--touch 1200` 通过以 1200 波特率打开并关闭串口来请求进入 DFU 模式。随后操作系统可能会分配不同的端口。如果输出显示 `Touched serial port`，随后出现找不到端口的错误，请检查是否出现了新的 DFU 端口。仅凭此错误无法确认烧录成功，也不意味着设备已损坏。

保持 USB 线缆连接。在 Linux 上，再次运行 `ls /dev/ttyACM*`（或在适用时运行 `ls /dev/ttyUSB*`）。在 Windows 上，刷新设备管理器；在 macOS 上，使用 `ls /dev/cu.*` 检查。使用新的 DFU 端口重试，并**省略 `--touch 1200`**。例如，如果新的 Linux 端口是 `/dev/ttyACM1`：

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM1 -b 115200 --singlebank
```

请使用实际的端口名称。如果无法打开端口，请按照步骤 2 中的说明检查端口权限，并确保没有其他应用程序正在使用该端口。如果没有出现 DFU 端口，请双击 `RST` 并再次检查，然后重试。

**步骤 5：确认结果并重新安装应用固件**

等待传输完成，工具将输出：

```text
Device programmed.
```

此消息确认引导程序已成功传输。传输期间请保持线缆连接。仅凭端口变化或出现 USB 驱动器，无法确认烧录成功。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/BootloaderSolar.png" alt="pir" width={800} height="auto" /></p>

烧录引导程序不会重新安装 Meshtastic 应用固件。传输成功后，请按照[烧录固件](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_solar_node/#烧录固件)中的说明安装固件，然后再使用设备。

### 设备无响应或无法通过 USB 检测到

如果您的 Solar Node P1-Pro 突然无响应，只有绿色 LED 亮起，且无法通过 USB 识别设备，请尝试以下操作：

1. 断开 USB 线缆，并将太阳能板移至避光处。
2. 小心拆下后盖并取出电池，避免短路。
3. 取出电池后等待一段时间。
4. 重新安装电池，检查设备是否启动以及能否通过 USB 识别。

如果问题仍然存在，请联系技术支持。

### 无法在主信道上通信

如果设备无法与附近节点通信或发送消息，请先检查 LoRa 区域和调制解调器预设是否与周围节点一致。还应检查默认 **PSK** 是否已更改。主信道上的 PSK 不同会导致设备无法与该信道上的其他节点通信。

最简单的排查方法是使用移动应用。打开应用并连接目标设备，然后依次进入 `Settings` -> `Channels`。选择主信道并检查 **PSK** 值。如果它与周围节点不同，请将其修改为相同的 PSK 并保存信道设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**解决方法**

如果不确定更改了哪些设置，请按照[恢复出厂设置](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_solar_node/#恢复出厂设置)指南将设备恢复为默认设置。如果仅更改了 PSK，请将其改回 `AQ==`。

 ### 设备自动关机

 #### 问题描述

 - 设备开机一段时间后自动关机或重启。
 - 串口日志运行一段时间后停止。

 这可能是由于设备尚未完成消息传输或正在配置时，手动强制重启或关闭设备所致。

 #### 故障排查

[点击此处](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_solar_node/#闪存擦除)执行闪存擦除，然后重新烧录最新固件。


### 恢复出厂设置

如果要恢复默认设置，可以执行恢复出厂设置。有两种方法可以恢复出厂设置。

- [点击此处](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_solar_node/#闪存擦除)执行闪存擦除，然后重新烧录最新固件。

- 点击应用中的 `Factory Reset` 按钮。设备将自动重启并恢复出厂配置。
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### 私信发送失败

#### 重置 NodeDB

NodeDB 是存储当前 Mesh 网络中发现的节点信息的本地数据库。如果无法与某个节点通信，可能是因为 NodeDB 中存储了该节点的过时信息。您需要更新这些信息。

NodeDB 存储的详细信息包括：

- **节点 ID**
- **用户名**
- **位置信息**
- **信号信息（SNR）**
- **最后在线时间**

打开应用并连接目标设备。依次进入 **Settings**->**Device**->**Device Config**->**Reset NodeDB**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### 交换用户信息

每个节点都会定期发送自身的节点信息，使网状网络中的其他节点能够“看到”并“识别”它。两个节点需要相互交换节点信息才能通信。如果无法与列表中的另一个节点收发私信，可以在应用中手动触发信息交换。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### 重新生成私钥

每个节点都拥有一对公钥和私钥。交换加密私信时，发送方使用接收方的公钥加密消息，只有接收方的私钥才能解密。因此，两个节点在获知彼此的公钥后即可进行私密通信。如果某个节点持续无法发送私信，请尝试重新生成其私钥。重新生成后，请从其他设备的节点列表中删除该节点，以便它们重新连接并获取其新公钥。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

重启故障设备，使配置生效。

:::note
重新生成密钥后，其他设备需要与该节点重新连接。因此，建议从其他设备的节点列表中删除该节点。
:::

:::tip
请注意以下选项之间的区别：

- **Reset NodeDB**：仅清除节点数据库。
- **恢复出厂设置**：将设备恢复为出厂设置并删除额外的配置数据。
:::

### 功耗

功耗主要取决于数据传输频率和 GPS 更新频率等因素。
以下数据仅供参考；实际功耗可能因实际使用条件而异。

- **关机休眠模式功耗**

|描述|电流|
|---|---|
|GPS_LED 工作电流|1.02 mA|
|已供电但未激活|56.195 μA|
|已供电且已激活|611 μA|

**示例：**

|电池容量 |电池续航时间|
|---|---|
|3350|136.8|
|12000|490.2|

- **活动模式功耗**

|模式|电流|
|---|---|
|静态电流|10.65 mA|
|EU868 发射电流|157.74 mA|
|US915 发射电流|205.22 mA|
|GPS 工作电流|50 mA|
|GPS_LED 工作电流|1.02 mA|

### 信号质量

- **SNR** 反映通信链路的质量。正常设备的信噪比通常高于 -7 dB。设备的信噪比低于 -10 dB 表示性能较差。

- **RSSI** 由设备及其周围环境共同决定。正常设备的接收信号强度通常高于 -110 dBm。设备的接收信号强度低于 -115 dBm 则被认为性能较差。

      为获得最佳信号性能，请在开阔、无遮挡且干扰较少的区域使用设备。

### 为什么我的 P1 收不到消息？

#### 1. 天线已断开

没有天线时，P1 几乎接收不到信号。发射时，未连接天线的端口会将大部分发射功率反射回无线电模块。在这种状态下反复发射可能损坏发射电路。

**重新连接天线前，请先关闭 P1。** 使用与 LoRa 频段匹配的天线，然后开启 P1 并从附近的节点向其发送消息。

#### 2. 附近有高功率发射器

强信号可能使 P1 接收器过载，导致其在其他无线电设备发射时漏收 LoRa 消息。极端情况下，耦合的射频能量可能损坏接收器。

**在附近的发射器空闲时进行测试。** 如果接收恢复正常，请增大天线之间的距离，并将它们的线缆分开布设。

### 为什么消息只能单向送达？

如果你经常能收到另一个节点的消息，但你的回复很少能到达对方，可能存在**非对称链路**。例如，高功率节点即使在你的回复过弱、对方无法接收时，仍可能把消息送到你这里。该节点附近的干扰也可能掩盖你的回复。仅一次消息丢失并不能说明存在硬件故障。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 我的 Solar Node 已发送和中继了多少个数据包？

查看 Solar Node 上的 **Local Stats**。`numPacketsTx` 计数器显示节点自上次重启以来发送的数据包数量。`numTxRelay` 计数器显示其中为其他节点转发的数据包数量。**总数已包含中继的数据包。**

**通过 USB 读取计数器**

安装 [Meshtastic Python CLI](https://meshtastic.org/docs/software/python/cli/installation/)，使用 USB 数据线连接 Solar Node，并关闭所有正在使用其串口的应用。如果只连接了一台无线电设备，请运行以下命令。

```shell
meshtastic --dest '^local' --request-telemetry local_stats
```

保留 `^local` 两侧的引号。它用于选择已连接的无线电设备。要识别多台无线电设备的端口，请逐一连接设备并检查出现了哪个端口。在 macOS 上使用 `ls -1 /dev/cu.usbmodem*`，在 Linux 上使用 `ls /dev/ttyACM*`，或在 Windows 上查看 **Device Manager → Ports (COM & LPT)**。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/01-usb-ports.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/01-usb-ports.png" alt="macOS terminal showing Meshtastic CLI 2.7.7, the P1-Pro on usbmodem1201 and the X2 on usbmodem1301" width={2140} height={594} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>在此 macOS 示例中，P1-Pro 使用 <code>usbmodem1201</code>，X2 使用 <code>usbmodem1301</code>。点击任意截图可将其放大。</figcaption>
</figure>

连接多台无线电设备时，使用 `--port` 选择 Solar Node。将 `/dev/cu.usbmodem1201` 替换为其端口，例如 Windows 上的 `COM6`。

```shell
meshtastic --port /dev/cu.usbmodem1201 --dest '^local' --request-telemetry local_stats
```

**读取结果**

查找 `Telemetry received`，其后应有 `localStats`。在我们的测试中，Meshtastic CLI `2.7.7` 省略了值为零的计数器。如果查询超时，请重试后再记录数值。

| 通过 USB 查询的无线电设备 | 发送总数（`numPacketsTx`） | 中继数（`numTxRelay`） |
| --- | ---: | ---: |
| Solar Node P1-Pro | 5 | 0（字段已省略） |
| MeshPager X2 | 18 | 1 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" alt="The P1-Pro transmitted 5 packets and relayed none. The X2 transmitted 18 packets, including 1 relay." width={2140} height={1962} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>P1-Pro（上）和 X2（下）的本地统计信息。只有 X2 显示 <code>numTxRelay</code>。</figcaption>
</figure>

X2 发送的 18 个数据包中有 1 个是中继的，因此它自行生成了 `18 − 1 = 17` 个数据包。已取消的中继（`numTxRelayCanceled`）不计入这两个总数。

要测试 Solar Node，请在通过共享信道从 X2 发送消息前后分别读取其计数器。如果 `numTxRelay` 增加，说明 Solar Node 在此期间转发了数据。

要统计一小时内的中继数量，请间隔一小时读取两次 `numTxRelay`，然后用第二次读数减去第一次读数。检查 `uptimeSeconds` 是否增加了约 3,600 秒。如果节点重启，请重新读取起始值。

<details>
<summary>使用第二台无线电设备远程检查 Solar Node</summary>

连接第二台能够与 Solar Node 通信的 Meshtastic 无线电设备。将 `!abcd1234` 替换为 Solar Node 的完整节点 ID。如果两台无线电设备均已连接，请使用 `--port` 选择第二台设备。

```shell
meshtastic --dest '!abcd1234' --request-telemetry local_stats
```

P1-Pro 通过 LoRa 回复 X2 之前记录了 5 次发送。随后通过 USB 读取时显示发送了 6 次，中继次数仍为零。P1-Pro 自行生成了回复，因此只有 `numPacketsTx` 增加。

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" alt="The remote query showed 5 transmissions on the P1-Pro. The subsequent USB query showed 6. Both recorded zero relays." width={2140} height={2138} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>上方面板显示 X2 收到的回复。下方面板显示 P1-Pro 发送回复后的计数器。</figcaption>
</figure>

</details>

### 充电电流

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar_node_diagram.png" alt="pir" width={800} height="auto" /></p>

Xiao nRF-52840 Plus 的最大充电电流为 200 mA。CN3165 充电管理芯片支持 0.99 A。因此，最大充电电流为 1 A。

### 为什么我的位置在其他节点上有偏移？

这是预期行为，并非 GPS 或硬件故障。每个信道都有一个 **Position precision** 设置，默认为 **13 位**。该设置会将您广播的每个位置取整到约 ±2.9 km 的网格上（这是共享信道的默认隐私设置），而您自己的设备通过蓝牙显示完整精度的定位结果，因此您看到的自身位置准确，但其他节点看到的位置会有偏移。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

要发送完整精度的位置，请在**每台**设备上启用该设置：

1. 在 Meshtastic 应用中打开 **Channels**，然后点击您的信道。
2. 开启 **Precise location**（将精度设为 32，即完整精度）。
3. 在每台设备上重复操作——该设置在发送端生效。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

命令行替代方法：`meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**注意（固件 2.8 及更高版本）：** 公共信道（无密钥、使用默认密钥或单字节密钥）的精度限制为 15 位（约 729 m）。要使用完整精度，请使用**带随机密钥的私有信道**。

## 资源
- [Solar Node 电池续航时间计算表](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Solar%20Node%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)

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