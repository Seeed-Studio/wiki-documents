---
description: reTerminal E1003 是一款 10.3 英寸开源单色电子纸显示屏，具有 16 级灰度和 1404×1872 像素的高分辨率，在 Seeedash 固件 v1.1.2 上支持触摸交互。
title: reTerminal E1003 入门指南
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.webp
slug: /getting_started_with_reterminal_e1003
sidebar_position: 4
sku: 100090602
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-03-18'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1003/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal E1003 入门指南

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1003-p-6731.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

:::tip 无需搭建开发环境即可试用演示
如果您想在搭建开发环境之前快速预览项目效果或试用基础演示固件，请打开 **[reTerminal E 系列固件中心](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**。您可以选择受支持的 reTerminal E 系列设备，直接通过浏览器烧录演示固件。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 固件烧录工具 🖱️</font></span></strong>
    </a>
</div><br />
:::

## 简介

reTerminal E1003 是一款支持触摸的 10.3 英寸开源单色电子纸显示屏，具有 16 级灰度和 1404×1872 像素的高分辨率，电池续航最长可达 6 个月（基于每天刷新一次）。它搭载 ESP32-S3，原生支持我们的 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 无代码界面平台，可轻松创建仪表盘。无论是用于智能家居仪表盘的可视化与控制、办公信息显示，还是教育项目，这款开箱即用的触摸设备都能提供出色的视觉效果和灵活的定制能力，满足您的各种需求。

:::tip
reTerminal E1003 从 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 固件 v1.1.2 开始支持触摸交互。SenseCraft Seeedash 应用需要固件 v2.0.0 或更高版本——建议更新至最新固件以获得最佳体验。
触摸相关库计划在未来开源发布，为面板定制提供更大的灵活性。更多更新将很快公布。

reTerminal E1003 支持将 [ESPHome](/cn/reterminal_e10xx_with_esphome) 与 Home Assistant 配合使用。请先阅读[显示 cookbook](/cn/reterminal_e10xx_with_esphome)，然后继续了解 [I/O、电池、触摸和低功耗](/cn/reterminal_e10xx_with_esphome_advanced)以及 [RTC、SD 卡和麦克风](/cn/reterminal_e10xx_with_esphome_rtc_sd_microphone)。E1003 显示驱动需要 ESPHome **2026.7.0 或更高版本**。
:::

### 特性

- 3 秒全屏刷新，打造响应更快的电子纸仪表盘
- 借助 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 和触摸支持，轻松构建交互界面
- 16 级灰度和高分辨率电子纸显示屏，呈现清晰画面
- 电池续航最长可达 6 个月（基于每天刷新一次）
- 灵活的硬件和软件定制


## 规格

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">项目</th>
			<th align="center">描述</th>
		</tr>
		<tr>
			<td align="center"><strong>产品名称</strong></td>
			<td align="center">reTerminal E1003</td>
		</tr>
		<tr>
			<td align="center"><strong>处理器</strong></td>
			<td align="center">ESP32-S3，配备 8MB PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>存储</strong></td>
			<td align="center">32 MB 闪存；支持 microSD 卡</td>
		</tr>
		<tr>
			<td align="center"><strong>显示屏</strong></td>
			<td align="center">10.3 英寸单色 / 16 级灰度</td>
		</tr>
		<tr>
			<td align="center"><strong>分辨率</strong></td>
			<td align="center">1404 x 1872 像素</td>
		</tr>
		<tr>
			<td align="center"><strong>Micro SD 卡</strong></td>
			<td align="center">支持最大 64 GB 的 microSD 卡（FAT32）</td>
		</tr>
		<tr>
			<td align="center"><strong>无线连接</strong></td>
			<td align="center">2.4GHz 802.11 b/g/n Wi-Fi、蓝牙 5.0</td>
		</tr>
		<tr>
			<td align="center"><strong>传感器</strong></td>
			<td align="center">温湿度传感器</td>
		</tr>
		<tr>
			<td align="center"><strong>麦克风</strong></td>
			<td align="center">为语音交互应用预留</td>
		</tr>
		<tr>
			<td align="center"><strong>音频</strong></td>
			<td align="center">用于声音提醒的蜂鸣器</td>
		</tr>
		<tr>
			<td align="center"><strong>电池</strong></td>
			<td align="center">3000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>电源输入</strong></td>
			<td align="center">USB-C 5V/1A</td>
		</tr>
		<tr>
			<td align="center"><strong>工作温度</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>尺寸</strong></td>
			<td align="center">224mm x 187mm x 18.6mm</td>
		</tr>
	</table>
</div>


## 应用场景

- **家庭自动化仪表盘：**通过 Home Assistant 显示温度、湿度和空气质量等实时智能家居数据。
- **低功耗单色电子相框：**借助 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 或应用，您可以轻松远程上传相册中的一系列照片。结合大尺寸、高分辨率的单色电子墨水屏，实现超低功耗图像显示，让您不再担心电池续航。
- **智能办公显示：**通过低功耗、常亮的电子纸显示屏展示会议室使用情况、办公日程或方向指引。
- **零售和公共信息显示：**使用续航持久的低功耗电子纸标牌显示菜单、日程或占用状态。


## 硬件概览

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/208.png" style={{width:1000, height:'auto'}}/></div>

1. **10.3 英寸电子纸显示屏：**支持触摸的单色面板，具有 16 级灰度和 1404×1872 分辨率
2. **按键：**位于设备顶部——**绿色按键**用于手动刷新屏幕；**两个白色按键**分别用于向上和向下翻页
3. **麦克风：**板载 PDM 数字麦克风，用于语音交互应用
4. **MicroSD 卡 / TF 卡插槽：**用于扩展存储（FAT32，最大 64 GB）
5. **电源开关：**用于开启或关闭设备。
6. **红色电源 LED：**指示电池充电状态。
7. **绿色状态 LED：**指示当前运行或系统状态。
8. **USB-C 数据和充电接口：**用于设备充电和数据传输。
9. **扩展接口：**提供 VDD、GND、I2C 和 GPIO 连接的排针，用于连接外部传感器、模块或外设。
10. **支架安装螺孔：**设备背面的螺纹孔，用于固定支架。

## 入门指南

reTerminal E1003 预装了支持 **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)** 的固件。该无代码平台可让您轻松设计和部署个性化仪表盘。

### 准备工作

**步骤 1.** 打开 reTerminal E1003 包装，确认包含所有组件：

- reTerminal E1003 电子纸显示屏
- USB Type-C 数据线
- 快速入门指南
- 螺丝刀
- 螺丝
- 3D 打印支架

**步骤 2.**（可选）安装 3D 打印支架，使设备直立放置：

找到包装内附带的 3D 打印支架。将支架对准 reTerminal E1003 背面带有嵌入式螺母的指定安装区域。使用螺丝刀将螺丝拧入 reTerminal E1003 背面的嵌入式螺母，把支架固定在设备上。牢固安装后，将 reTerminal E1003 放在平坦表面上，支架即可使其保持直立。

:::note
支架提供固定的观看角度，无法调节。这种固定位置旨在为大多数使用场景提供最佳可视效果。
:::

**步骤 3.**（可选）如果您计划将设备用作数码相框或需要额外存储空间，请插入 microSD 卡。

:::note
reTerminal E1003 支持最大 **64 GB**、FAT32 格式的 microSD 卡。  
大于 32 GB 的卡默认通常格式化为 exFAT。将其格式化为 FAT32 后，即可挂载并用于存储图像。
:::

**步骤 4.**（可选）如有需要，安装 USB 驱动程序：

根据您的操作系统，您可能需要安装 USB 驱动程序，以确保与 reTerminal E1003 正常通信：

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Windows 11 系统通常默认包含该驱动程序
- 对于 Windows 10 及更早版本，您可能需要从 [WCH 官方网站](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)下载并安装 CH341 驱动程序

</TabItem>

<TabItem value="MacOS" label="MacOS">

如果您使用的是 Mac，且之前未手动安装过 CH34X 驱动程序，请按照以下步骤完成安装：

**步骤 1. 下载并安装驱动程序**
从 [WCH 官方页面](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)下载驱动程序并运行 `CH34xVCPDriver.pkg`。 
:::tip
如果 macOS 阻止安装，请前往 **System Settings → Privacy & Security**，向下滚动找到被阻止的 WCH 软件，然后点击 **Allow**。
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**步骤 2. 启用驱动程序扩展（关键步骤）**
从 Launchpad 打开 **CH34xVCPDriver** 应用，点击 **Install**，然后前往 **System Settings → General → Login Items & Extensions → Driver Extensions**。将 **CH34xVCPDriver Extensions** 切换为开启状态（蓝色）。
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**步骤 3. 连接并验证**
确保设备的**电源开关已打开**，并使用**支持数据传输的 USB-C 线缆**（而非仅支持充电的线缆）。打开终端并运行：
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

如果输出中显示设备路径，则说明驱动已正确安装，您的 reTerminal 已准备就绪！

</TabItem>

<TabItem value="Linux" label="Linux">

Ubuntu 22.04 及更高版本默认包含所需的驱动程序。
对于较旧的发行版，如果设备未被识别，您可能需要手动加载驱动程序。


</TabItem>
</Tabs>

### 开机

**步骤 1.** 将电源开关拨至**开启**位置，为设备开机。电源开关位于设备背面。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/235.gif" style={{width:700, height:'auto'}}/></div>

**步骤 2.** 首次启动时，设备将显示产品信息和网络设置说明。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/229.png" style={{width:600, height:'auto'}}/></div><br />

**步骤 3.** 绿色状态指示灯亮起约 3 秒后熄灭，表示设备已开机并正在初始化。如果 30 秒内没有任何操作，设备将自动进入睡眠模式以节省电量。

:::tip
因此，我们需要在此期间完成接下来的网络配置步骤。设备进入睡眠状态后，您将无法找到设备的热点。如果出现这种情况，可以按下设备顶部的**刷新**按钮唤醒设备。
:::

### 网络设置

<Tabs>
<TabItem value="Network Setup via PC" label="通过电脑设置网络" default>

**步骤 1.** 使用智能手机或电脑连接设备的 Wi-Fi 接入点。接入点名称将显示在屏幕上（无需密码）。网络名称为 `reTerminal E1003-{MAC Address}`。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/228.png" style={{width:400, height:'auto'}}/></div><br />

**步骤 2.** 连接后，手机应自动跳转到 Wi-Fi 配置页面。如果没有跳转，您可以使用手机扫描 reTerminal E1003 屏幕上显示的二维码，或手动打开浏览器并访问 `192.168.4.1`。

如果输入了错误的密码，只需重新输入并再次提交即可。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/222.png" style={{width:700, height:'auto'}}/></div><br />

**步骤 3.** 选择本地 Wi-Fi 网络并输入密码，然后点击 "Connect"。

:::note
reTerminal E 系列电子纸显示屏仅支持 2.4 GHz Wi-Fi 网络，不支持 5 GHz 或其他频段。
:::

**步骤 4.** 连接成功后，设备将发出确认提示音并显示配对码界面。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/230.png" style={{width:600, height:'auto'}}/></div>

### 连接到 SenseCraft 平台

**步骤 1.** 在网页浏览器中访问 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)，然后创建账户或登录。



**步骤 2.** 在左侧边栏中，点击 **Device** 进入设备页面，然后点击左上角的 **+ New Device** 按钮。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/225.png" style={{width:600, height:'auto'}}/></div>

**步骤 3.** 为设备命名，输入设备屏幕上显示的配对码，然后点击 **Create**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**步骤 4.** 配对成功后，设备将显示一条消息，提示您创建第一个仪表板。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/231.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="通过 Seeedash 应用设置网络">

SenseCraft Seeedash 应用可以通过蓝牙添加您的 reTerminal E1003，并在同一流程中配置其 Wi-Fi。

**步骤 1.** 从 [SenseCraft 应用页面](https://sensecraft.seeed.cc/hmi/tools/app)下载应用，或在 App Store 或 Google Play 中搜索 **Seeedash**，然后使用您的 SenseCraft 账户登录。

**步骤 2.** 在 **Devices** 页面，依次点击 **Connect Device** → **Scan device**，然后从列表中选择您的 reTerminal E1003。

**步骤 3.** 出现 **Connected Successfully** 后，点击 **Connect Wi-Fi Network**，选择您的 2.4 GHz Wi-Fi 网络并输入密码。

有关绑定、Wi-Fi 和日常使用的完整指南，请参阅[应用绑定与使用](#应用绑定与使用)。

</TabItem>
</Tabs>

### 固件更新

设备成功添加到您的 SenseCraft 账户后，平台将自动检查固件版本。如果有更新的固件，系统将提示您进行更新。

您也可以随时手动检查固件版本：

**步骤 1.** 在 **Device** 页面找到您的 reTerminal E1003，查看其详细信息并记下**当前固件版本**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/227.png" style={{width:350, height:'auto'}}/></div>

**步骤 2.** 在左侧边栏中点击 **Tools**，然后打开 **Firmware Flasher** 选项卡，查看适用于该设备的**最新固件版本**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**步骤 3.** 如果当前版本早于最新版本，请按照 Firmware Flasher 页面上的 3 个步骤进行更新：

1. **选择设备** — 使用 USB-C 线缆将 reTerminal E1003 连接到电脑，确保电源开关处于**开启**状态，然后点击 **Select** 并从列表中选择您的设备。

2. **选择固件** — 从发布版本下拉列表中选择最新固件。

3. **烧录** — 点击 **Flash** 并等待更新完成。仅当您希望将设备重置为出厂状态时才启用 **Full Flash**（所有数据、设置和设计都将被清除）。

:::note

1. 更新固件可确保最佳性能并使用最新功能。reTerminal E1003 的触摸交互功能需要固件 **v1.1.2 或更高版本**。SenseCraft Seeedash 应用需要固件 **v2.0.0 或更高版本**——为获得最佳体验，建议更新至最新固件。

2. 设备处于关机或睡眠状态时，无法正常烧录固件。如果您为设备选择了正确的端口，但始终看不到固件烧录进度，可能需要按下设备顶部的**刷新**按钮唤醒设备，然后重试。

3. **执行标准烧录**以保留您的配置：Wi-Fi、已部署的设计和图片都会保留。**执行完整烧录以重新开始**：所有数据、设置和设计都将被清除，设备恢复出厂状态。

:::

### 应用绑定与使用

**SenseCraft Seeedash 应用**（v1.4.0）可让您通过蓝牙添加 reTerminal E1003、将其连接到 Wi-Fi，并通过手机管理其内容。该应用支持 reTerminal E1001–E1004 和 reTerminal Sticky。设备必须运行 **v2.0.0 或更高版本**的固件。

:::note
该应用与 SenseCraft Seeedash 网页平台使用同一个 SenseCraft 账户。在网页工作区中创建的设计也会显示在应用中。
:::

:::note
应用截图以 reTerminal Sticky 和 reTerminal E1001 为例。reTerminal E1001–E1004 的绑定流程和设置布局相同。
:::

#### 开始之前

- 从 [SenseCraft 应用页面](https://sensecraft.seeed.cc/hmi/tools/app)下载并安装应用，或在 App Store（iOS）或 Google Play（Android）中搜索 **Seeedash**。
- 使用 Google、Apple、GitHub 或电子邮件账户登录。接受用户协议和隐私政策。
- 在手机上启用蓝牙，并授予应用蓝牙权限。
- 打开 reTerminal E1003 的电源并将其放在附近。设备必须运行 v2.0.0 或更高版本的固件。
- 如果希望在绑定期间连接 Wi-Fi，请准备好 2.4 GHz Wi-Fi 名称和密码。

#### 绑定您的 reTerminal E1003

**步骤 1.** 在 **Devices** 页面，点击 **Connect Device**，然后选择 **Scan device**。如果尚未添加任何设备，页面将显示 **No Devices Connected**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 2.** 等待 **Searching for devices...** 搜索完成，然后从列表中选择您的 reTerminal E1003。每个条目都会显示设备名称和序列号。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 3.** 应用显示 **Connecting to device...**，并提示您查看设备屏幕。

**步骤 4.** 出现 **Connected Successfully** 后，选择 **Connect Wi-Fi Network** 立即配置 Wi-Fi，或选择 **Skip Wi-Fi setup** 稍后配置。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 5.** 从列表中选择您的 2.4 GHz Wi-Fi 网络，输入密码，然后点击 **Connect**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 6.** 设备连接后，会显示在 **Devices** 页面上，并打开其仪表板。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
如果选择 **Skip Wi-Fi setup**，设备将保持蓝牙连接。远程内容和固件更新等部分云功能仅在设备连接 Wi-Fi 后才能使用。
:::

:::note
要重新打开蓝牙配网窗口，请唤醒设备并**同时按住向上和向下翻页键**。然后在应用中打开 **Device Settings > Wi-Fi Settings**。
:::

#### 您可以在应用中执行的操作

- **设备主页与播放列表** — 查看设备正在显示的内容，添加照片或设计，然后点击 **Apply** 将播放列表发送到设备。添加内容后，只有点击应用才会更改设备显示。
- **设备设置** — 重命名设备、切换 Wi-Fi、设置刷新间隔、关闭蜂鸣器声音、启用省电模式、更新固件、共享设备或从账户中移除设备。
- **设备共享** — 使用 6 位共享码邀请另一个 SenseCraft 账户。
- **固件更新** — 有新固件版本可用时，请按照应用内提示操作。更新期间，请将设备放在附近并保持蓝牙连接。
- **网页端与应用** — 在网页工作区中创建的设计也会显示在应用中。使用仅限网页端组件的设计会标记为 **Web Only**。

**Device Settings** 页面汇集了设备信息、共享、省电、Wi-Fi 和固件更新功能：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### 了解更多

有关完整的分步指南，请参阅 SenseCraft Seeedash 应用官方文档：

- [应用快速入门](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [设备列表与兼容性](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [设备主页与播放列表](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [照片与设计](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [设备设置与 Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [设备共享](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## 在 reTerminal E1003 上显示内容

设备配对后，您就可以开始用它显示自己喜欢的内容。我们推荐使用 **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)**，这是一个无代码云平台，只需点击几下即可设计内容并将其部署到 reTerminal E1003。

[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 拥有专门的 Wiki，提供完整的教程和功能文档。有关深入指南（账户设置、固件烧录、编辑器高级用法、部署等），请参阅：

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

由于本文是产品**入门指南**，我们不会在此重复相同内容，以下仅介绍如何在 reTerminal E1003 上快速显示内容。

### 主页 — 从社区模板开始

在屏幕上显示内容的最快方法是从现成模板开始。在 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 的 **Home** 页面上，您可以找到大量由社区贡献且不断增加的模板，包括仪表板、时钟、天气面板、名言墙、日历、相框等。浏览模板库，选择您喜欢的设计，然后一键部署到 reTerminal E1003。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### 工作区 — 管理和设计您自己的内容

**Workspace** 页面用于管理当前绑定设备上显示的所有页面和内容。您可以在此：

- 从头创建和排列自己的设计页面
- 上传图片并将其整理为幻灯片
- 在同一个拖放式编辑器中组合文本、小组件、形状、数据、RSS 订阅源、网页内容等
- 将最终设计无线部署到 reTerminal E1003

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/226.png" style={{width:1000, height:'auto'}}/></div>

保存设计后，点击 **Deploy to Device**，选择已配对的 reTerminal E1003，内容便会无线传输到设备。电子纸显示屏将刷新并显示您的设计。触摸交互需要固件 **v1.1.2 或更高版本**。SenseCraft Seeedash 应用需要固件 **v2.0.0 或更高版本**，请更新至最新固件以获得最佳体验。

有关其他内容，包括编辑器详细操作、使用技巧和发行说明，请参阅 [SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)。

## 设备手动控制

### 刷新按钮

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/233.png" style={{width:700, height:'auto'}}/></div>

设备顶部的刷新按钮（绿色）具有多种功能：

- **单击**：手动刷新显示屏并检查 SenseCraft 平台是否有新内容。蜂鸣器会响一声以确认操作。当设备进入休眠且无法立即刷新仪表板时，也常用此按钮唤醒设备。

- **长按**（未来功能）：将激活语音输入模式。

### 导航按钮

如果仪表板包含多个页面，设备顶部的两个白色翻页按钮可用于在页面之间切换：

- **左侧按钮**：切换到上一页

- **右侧按钮**：切换到下一页

### 网络重置

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/234.png" style={{width:700, height:'auto'}}/></div>

如果需要连接到其他 Wi-Fi 网络：

**步骤 1.** 同时按住两个导航按钮（左侧和右侧）2 秒。

**步骤 2.** 设备将进入 Wi-Fi 配置模式，您可以再次按照[网络设置](#网络设置)步骤连接到新网络。

### LED 指示灯

- **所有 LED 熄灭：**
  - 未连接 USB 线缆

- **红色 LED：**
  - 连接 USB 线缆且正在充电时常亮

- **绿色 LED：**
  - 每次开机时亮起约 3 秒，然后熄灭
  - 连接 USB 线缆且电池充满时常亮


### 电池供电

使用电池供电时：

- 设备会在两次刷新之间自动进入低功耗模式

- 电池续航时间取决于刷新频率（充满电后每天刷新一次，通常可使用 6 个月）

- 电量低于 20% 时，设备会在右上角显示低电量图标

:::tip
如果您想自行编写代码读取电池电压，在调用 analogRead() 函数之前增加 10 毫秒延迟可以提高精度。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/232.png" style={{width:300, height:'auto'}}/></div>


### 扩展引脚

reTerminal E1003 配备一个 6 针扩展排针（J2），可用于连接外部传感器、模块或其他硬件，以扩展设备功能。该扩展排针引出了多个 ESP32-S3 GPIO 引脚和通信接口，是 DIY 项目的多功能连接接口。

#### 扩展排针引脚定义

6 针扩展排针（J2）的引脚定义如下：

<div class="table-center">
	<table align="center">
		<tr>
			<th>引脚（从上到下）</th>
			<th>标识</th>
			<th>ESP32-S3 引脚</th>
			<th>功能</th>
			<th>说明</th>
		</tr>
		<tr>
			<td>1</td>
			<td>HEADER_3V3</td>
			<td>-</td>
			<td>电源</td>
			<td>为外部设备提供 3.3V 电源</td>
		</tr>
		<tr>
			<td>2</td>
			<td>GND</td>
			<td>-</td>
			<td>接地</td>
			<td>公共接地参考</td>
		</tr>
		<tr>
			<td>3</td>
			<td>ESP_IO47</td>
			<td>GPIO47</td>
			<td>GPIO/ADC</td>
			<td>具有模拟输入功能的通用输入/输出</td>
		</tr>
		<tr>
			<td>4</td>
			<td>ESP_IO6/ADC1_CH</td>
			<td>GPIO6</td>
			<td>GPIO/ADC</td>
			<td>具有模拟输入功能的通用输入/输出</td>
		</tr>
		<tr>
			<td>5</td>
			<td>ESP_IO20/I2C0_SCL</td>
			<td>GPIO20</td>
			<td>GPIO/I2C SCL</td>
			<td>GPIO 或 I2C 时钟信号</td>
		</tr>
		<tr>
			<td>6</td>
			<td>ESP_IO19/I2C0_SDA</td>
			<td>GPIO19</td>
			<td>GPIO/I2C SDA</td>
			<td>GPIO 或 I2C 数据信号</td>
		</tr>
	</table>
</div>

## 故障排除

### 问题 1：设备无法开机

- 确保电源开关处于开启位置
- 连接 USB-C 线缆为设备充电
- 检查红色 LED 是否常亮（表示正在充电）
- 如果使用电池供电，请确保电池已正确连接且有电

### 问题 2：无法连接 Wi-Fi

- 确认输入的 Wi-Fi 密码正确
- 确保 Wi-Fi 网络正常运行
- 检查 Wi-Fi 路由器是否支持 2.4GHz 网络（不支持 5GHz）
- 尝试将设备放置在更靠近 Wi-Fi 路由器的位置

### 问题 3：显示屏未更新

- 按下刷新按钮，手动触发更新
- 确认设备已连接到 Wi-Fi（角落没有断开连接图标）
- 检查您的 SenseCraft 账户，确保仪表板已正确部署
- 如果问题仍然存在，请尝试重启设备
- 如果重启后设备仍无响应，请在 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) 平台上重新烧录对应的固件，并检查是否恢复正常刷新

### 问题 4：网络连接断开

- 设备将自动尝试重新连接到已知网络
- 重新连接后，Wi-Fi 断开连接图标将消失
- 如果无法重新连接，请按照上述网络重置步骤操作

### 问题 5：在 macOS 上找不到串口（COM）

如果您的 Mac 无法通过 USB 识别 reTerminal，请按照以下简明指南安装 CH340/CH340K 驱动程序：

**步骤 1. 下载并安装驱动程序**
从 [WCH 官方页面](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)下载驱动程序并运行 `CH34xVCPDriver.pkg`。 
:::tip
如果 macOS 阻止安装，请前往 **System Settings → Privacy & Security**，向下滚动找到被阻止的 WCH 软件，然后点击 **Allow**。
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**步骤 2. 启用驱动程序扩展（关键）**
从 Launchpad 打开 **CH34xVCPDriver** 应用，点击 **Install**，然后前往 **System Settings → General → Login Items & Extensions → Driver Extensions**。将 **CH34xVCPDriver Extensions** 切换为**开启**（蓝色）。
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**步骤 3. 连接并验证**
确保设备**电源开关已开启**，并使用**支持数据传输的 USB-C 线缆**（而非仅支持充电的线缆）。打开终端并运行：
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

如果输出中显示设备路径，则表示驱动程序已正确安装，您的 reTerminal 已准备就绪！

## 资源

- [reTerminal E1003 原理图（PDF）](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/202004522_reTerminal_E1003_V1.0_SCH_251231.pdf)
- [reTerminal E1003 外壳 3D 模型（STP）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1003_3D.stp)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您获得尽可能流畅的产品使用体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
