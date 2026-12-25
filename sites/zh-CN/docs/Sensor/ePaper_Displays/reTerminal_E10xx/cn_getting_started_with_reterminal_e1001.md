---
description: "reTerminal E1001 是一款 7.5 英寸 800x480 单色电子纸终端，搭载 ESP32-S3（8 MB OPI PSRAM），配备 2000 mAh 电池、SHT4x 传感器、蜂鸣器、麦克风和 microSD，并支持 Seeedash/ESPHome/Arduino。"
title: reTerminal E1001 入门指南
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.webp
slug: /getting_started_with_reterminal_e1001
sidebar_position: 2
sku: 100073581
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-07-25'
updatedAt: '2026-12-11'
url: https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1001/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal E1001 入门指南

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div><br />

:::tip 无需搭建开发环境即可试用演示
如果您想在搭建开发环境之前快速预览项目效果或试用基础演示固件，请打开 **[reTerminal E 系列固件中心](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**。您可以选择受支持的 reTerminal E 系列设备，直接通过浏览器烧录演示固件。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 固件烧录工具 🖱️</font></span></strong>
    </a>
</div><br />
:::

:::caution 固件更新提示
为了获得最佳体验，我们建议您在收到产品后尽快**[完成固件更新](#准备工作)**。
:::

## 简介

reTerminal E1001 是一款 7.5 英寸开源单色电子纸显示屏，拥有长达 3 个月的出色电池续航。它搭载 ESP32-S3，原生支持我们的 SenseCraft Seeedash 无代码界面平台，可轻松创建仪表盘，同时支持 Home Assistant、TRMNL 电子墨水屏仪表盘、Arduino 和 ESP-IDF，方便进一步开发。无论是用于智能家居仪表盘可视化、办公显示还是教育项目，这款开箱即用的 Seeedash 设备都能以精致的设计兼顾美观的视觉效果和灵活的定制能力。

### 特性

- **美观且开箱即用的电子纸显示屏**
- **超低功耗，电池续航长达 3 个月**
- **使用 SenseCraft Seeedash 无代码设计和部署界面**
- **兼容主流软件平台**
- **灵活的硬件和软件定制**

## 规格

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">项目</th>
			<th align="center">描述</th>
		</tr>
		<tr>
			<td align="center"><strong>产品名称</strong></td>
			<td align="center">reTerminal E1001</td>
		</tr>
		<tr>
			<td align="center"><strong>处理器</strong></td>
			<td align="center">ESP32-S3，配备 8MB PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>存储</strong></td>
			<td align="center">32MB 闪存，支持 Micro SD 卡</td>
		</tr>
		<tr>
			<td align="center"><strong>显示屏</strong></td>
			<td align="center">7.5 英寸单色屏</td>
		</tr>
		<tr>
			<td align="center"><strong>分辨率</strong></td>
			<td align="center">800 x 480 像素</td>
		</tr>
		<tr>
			<td align="center"><strong>Micro SD 卡</strong></td>
			<td align="center">最大支持 32GB SD 卡，FAT32 格式</td>
		</tr>
		<tr>
			<td align="center"><strong>无线连接</strong></td>
			<td align="center">2.4GHz 802.11 b/g/n Wi-Fi，蓝牙 5.0</td>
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
			<td align="center"><strong>蜂鸣器</strong></td>
			<td align="center">用于声音提醒的蜂鸣器</td>
		</tr>
		<tr>
			<td align="center"><strong>电池</strong></td>
			<td align="center">2000mAh</td>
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
			<td align="center">176mm x 120mm x 53mm（带支架）/ 17mm（不带支架）</td>
		</tr>
	</table>
</div>

## 硬件概览

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/150.png" style={{width:1000, height:'auto'}}/></div><br />

reTerminal E1001 的硬件包括：

1. **7.5 英寸电子纸显示屏**：分辨率为 800×480 的单色显示屏
2. **按键**：位于设备顶部，用于手动操作屏幕
3. **麦克风**
4. **MicroSD 卡槽**：用于扩展存储空间
5. **电源开关**：位于背面，用于开启或关闭设备
6. **状态指示灯**：用户指示灯（绿色）
7. **电源指示灯**：充电指示灯（红色）
8. **USB-C 接口**：用于充电和固件更新
9. **扩展接口**：8 针扩展排针，提供 VDD、GND、UART、I2C 和 GPIO 连接
10. **支架安装嵌件**：设备背面底部的嵌入式螺母（螺孔），用于安装 3D 打印支架

## 入门指南

### 准备工作

**步骤 1.** 打开 reTerminal E1001 包装，确认包含所有组件：

- reTerminal E1001 设备
- 充电数据线
- 快速入门指南
- 长螺丝刀
- 螺丝
- 3D 打印支架

**步骤 2.** （可选）安装 3D 打印支架，使设备直立放置：

找到包装内附带的 3D 打印支架。将支架对准 reTerminal E1001 背面底部带有嵌入式螺母的指定安装区域。使用长螺丝刀将螺丝拧入 reTerminal E1001 背面的嵌入式螺母，把支架固定在设备上。安装牢固后，将 reTerminal E1001 放在平坦表面上，支架即可使其保持直立。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

::::note
支架提供固定的观看角度，无法调节。此固定角度旨在为大多数使用场景提供最佳可视效果。
::::

**步骤 3.** （可选）如果您计划将设备用作数码相框或需要额外的存储空间，请插入 microSD 卡。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/133.jpg" style={{width:700, height:'auto'}}/></div>

:::note
reTerminal E 系列电子纸显示屏仅支持容量不超过 32GB、格式为 FAT32 的 MicroSD 卡。  
32GB SD 卡默认格式为 exFAT。将其格式化为 FAT32 后，即可成功挂载并用于存储图像。
:::

**步骤 4.** （可选）如有需要，请安装 USB 驱动程序：

根据您的操作系统，您可能需要安装 USB 驱动程序，以确保与 reTerminal E1001 正常通信：

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Windows 11 系统通常默认包含该驱动程序
- 对于 Windows 10 及更早版本，您可能需要从 [WCH 官方网站](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)下载并安装 CH341 驱动程序

</TabItem>

<TabItem value="MacOS" label="MacOS">

从 [WCH 官方网站](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)下载并安装 CH34X 驱动程序

</TabItem>

<TabItem value="Linux" label="Linux">

大多数现代 Linux 发行版默认包含所需的驱动程序

</TabItem>
</Tabs>

### 开机

**步骤 1.** 将电源开关拨至**开启**位置，启动设备。电源开关位于设备背面。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/135.gif" style={{width:700, height:'auto'}}/></div>

**步骤 2.** 首次启动时，设备将显示产品信息和网络设置说明。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/1.png" style={{width:600, height:'auto'}}/></div><br />

**步骤 3.** 绿色用户指示灯将亮起约 30 秒，表示设备已开机并正在初始化。如果 30 秒内未操作设备，为节省电量，设备将自动进入睡眠模式，指示灯也会自动熄灭。

:::tip
因此，我们需要在这段时间内完成接下来的网络配置步骤。设备进入睡眠状态后，您将无法找到设备热点。如果出现这种情况，可以按一下设备上的绿色唤醒按钮来唤醒设备。
:::

### 网络设置

<Tabs>
<TabItem value="Network Setup via PC" label="通过电脑设置网络" default>

**步骤 1.** 使用智能手机或电脑连接设备的 Wi-Fi 接入点。接入点名称将显示在屏幕上（无需密码）。网络名称为 `reTerminal E1001-{MAC Adress}`。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**步骤 2.** 连接后，手机应自动跳转到 Wi-Fi 配置页面。如果没有，请打开浏览器并访问 `192.168.4.1`。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**步骤 3.** 选择本地 Wi-Fi 网络并输入密码，然后点击 "Connect"。

:::note
reTerminal E 系列电子纸显示屏仅支持 2.4GHz WiFi 网络，不支持 5GHz 或其他频段。
:::

**步骤 4.** 连接成功后，设备将发出确认提示音并显示配对码界面。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/136.png" style={{width:600, height:'auto'}}/></div>

### 连接到 SenseCraft 平台

**步骤 1.** 在网页浏览器中访问 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)，然后创建账户或登录。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />

**步骤 2.** 在左侧边栏中，点击 **Device** 进入设备页面，然后点击左上角的 **+ New Device** 按钮。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**步骤 3.** 为设备命名，输入设备屏幕上显示的配对码，然后点击 **Create**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**步骤 4.** 配对完成后，设备将显示一条消息，提示您创建第一个仪表板。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/3.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="通过 Seeedash 应用配置网络">

SenseCraft Seeedash 应用可以通过蓝牙添加您的 reTerminal E1001，并在同一流程中配置其 Wi-Fi。

**步骤 1.** 从 [SenseCraft 应用页面](https://sensecraft.seeed.cc/hmi/tools/app)下载应用，或在 App Store 或 Google Play 中搜索 **Seeedash**，然后使用您的 SenseCraft 账户登录。

**步骤 2.** 在 **Devices** 页面，依次点击 **Connect Device** → **Scan device**，然后从列表中选择您的 reTerminal E1001。

**步骤 3.** 出现 **Connected Successfully** 时，点击 **Connect Wi-Fi Network**，选择您的 2.4 GHz Wi-Fi 网络并输入密码。

有关绑定、Wi-Fi 和日常使用的完整指南，请参阅[应用绑定与使用](#应用绑定与使用)。

</TabItem>
</Tabs>

### 固件更新

设备成功添加到您的 SenseCraft 账户后，平台将自动检查固件版本。如果有更新的固件，系统会提示您更新。

您也可以随时手动检查固件版本：

**步骤 1.** 在 **Device** 页面找到您的 reTerminal E1001，查看其详细信息并记下**当前固件版本**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**步骤 2.** 在左侧边栏中，点击 **Tools** 并打开 **Firmware Flasher** 选项卡，查看适用于该设备的**最新固件版本**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**步骤 3.** 如果当前版本早于最新版本，请按照 Firmware Flasher 页面上的三个步骤进行更新：

1. **选择设备** — 通过 USB-C 线缆将 reTerminal E1001 连接到计算机，确保电源开关处于**开启**状态，然后点击 **Select** 并从列表中选择您的设备。

2. **选择固件** — 从发布版本下拉列表中选择最新固件。

3. **烧录** — 点击 **Flash** 并等待更新完成。仅当您希望将设备恢复出厂状态时才启用 **Full Flash**（所有数据、设置和设计都将被清除）。

:::note

1. 更新固件可确保最佳性能，并让您使用最新功能。

2. 设备处于关机或休眠状态时，无法正常烧录固件。如果您为设备选择了正确的端口，但始终看不到固件烧录进度，可能需要按下设备顶部的绿色按钮唤醒设备，然后重试。

3. **执行标准烧录**可保留您的配置：Wi-Fi、已部署的设计和图片都会保留。**执行完整烧录可重新开始**：所有数据、设置和设计都会被清除，设备恢复出厂状态。

:::

### 应用绑定与使用

**SenseCraft Seeedash 应用**（v1.4.0）可让您通过蓝牙添加 reTerminal E1001、将其连接到 Wi-Fi，并通过手机管理其内容。该应用支持 reTerminal E1001–E1004 和 reTerminal Sticky。设备必须运行 **v2.0.0 或更高版本**的固件。

:::note
应用和 SenseCraft Seeedash 网页平台使用同一个 SenseCraft 账户。在网页工作区中创建的设计也会显示在应用中。
:::

:::note
应用截图以 reTerminal Sticky 和 reTerminal E1001 为例。reTerminal E1001–E1004 的绑定流程和设置布局相同。
:::

#### 开始之前

- 从 [SenseCraft 应用页面](https://sensecraft.seeed.cc/hmi/tools/app)下载并安装应用，或在 App Store（iOS）或 Google Play（Android）中搜索 **Seeedash**。
- 使用 Google、Apple、GitHub 或电子邮件账户登录。接受用户协议和隐私政策。
- 在手机上启用蓝牙，并授予应用蓝牙权限。
- 打开 reTerminal E1001 的电源并将其放在附近。设备必须运行 v2.0.0 或更高版本的固件。
- 如果您希望在绑定期间连接 Wi-Fi，请准备好 2.4 GHz Wi-Fi 名称和密码。

#### 绑定您的 reTerminal E1001

**步骤 1.** 在 **Devices** 页面，点击 **Connect Device**，然后选择 **Scan device**。如果尚未添加任何设备，页面会显示 **No Devices Connected**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 2.** 等待 **Searching for devices...** 搜索完成，然后从列表中选择您的 reTerminal E1001。每个条目都会显示设备名称和序列号。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 3.** 应用显示 **Connecting to device...**，并提示您查看设备屏幕。

**步骤 4.** 出现 **Connected Successfully** 时，选择 **Connect Wi-Fi Network** 立即配置 Wi-Fi，或选择 **Skip Wi-Fi setup** 稍后配置。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 5.** 从列表中选择您的 2.4 GHz Wi-Fi 网络，输入密码，然后点击 **Connect**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 6.** 设备连接后，会显示在 **Devices** 页面并打开其仪表板。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
如果选择 **Skip Wi-Fi setup**，设备将保持蓝牙连接。远程内容和固件更新等部分云功能仅在设备连接 Wi-Fi 后可用。
:::

:::note
要重新打开蓝牙配网窗口，请唤醒设备并**同时按住向上和向下翻页键**。然后在应用中打开 **Device Settings > Wi-Fi Settings**。
:::

#### 您可以在应用中执行的操作

- **设备主页与播放列表** — 查看设备正在显示的内容，添加照片或设计，然后点击 **Apply** 将播放列表发送到设备。添加内容后，只有应用更改才会更新设备。
- **设备设置** — 重命名设备、切换 Wi-Fi、设置刷新间隔、静音蜂鸣器、启用省电模式、更新固件、共享设备或将其从账户中移除。
- **设备共享** — 使用 6 位共享码邀请另一个 SenseCraft 账户。
- **固件更新** — 有新固件版本可用时，按照应用内提示操作。更新期间，请将设备放在附近并保持蓝牙连接。
- **网页与应用** — 在网页工作区中创建的设计也会显示在应用中。使用仅限网页端组件的设计会标记为 **Web Only**。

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

## 在 reTerminal E1001 上显示内容

设备配对后，您就可以开始使用它显示任何您喜欢的内容。我们推荐使用 **SenseCraft Seeedash**，这是一个无代码云平台，只需点击几下即可设计内容并将其部署到 reTerminal E1001。

SenseCraft Seeedash 拥有专门的 Wiki，提供完整的教程和功能文档。有关深入指南（账户设置、固件烧录、编辑器高级用法、部署等），请参阅：

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

由于本文是产品**入门指南**，我们不会在此重复相同内容，以下仅介绍如何在 reTerminal E1001 上快速显示内容。

### 主页 — 从社区模板开始

在屏幕上显示内容的最快方法是从现成模板开始。在 SenseCraft Seeedash 的 **Home** 页面上，您可以找到大量由社区贡献且不断增加的模板，包括仪表盘、时钟、天气面板、语录墙、日历、相框等。浏览模板库，选择您喜欢的设计，然后一键将其部署到 reTerminal E1001。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### 工作区——管理和设计您自己的内容

在 **Workspace** 页面，您可以管理当前绑定设备上显示的所有页面和内容。在这里，您可以：

- 从头创建和排列自己的设计页面
- 上传图片并将其整理为幻灯片
- 在同一个拖放式编辑器中组合文本、组件、形状、数据、RSS 订阅源、网页内容等
- 将最终设计无线部署到 reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

保存设计后，点击 **Deploy to Device**，选择已配对的 reTerminal E1001，内容便会无线传输到设备。电子纸显示屏将刷新并显示您的设计；如果创建了多个页面，您可以使用设备上的左右导航按钮切换页面。

有关详细的编辑器操作、使用技巧和发行说明等其他内容，请参阅 [SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)。

## 操作设备

### 刷新按钮

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/137.jpg" style={{width:700, height:'auto'}}/></div>

设备顶部的刷新按钮具有多种功能：

- **单击**：手动刷新显示屏并检查 SenseCraft 平台上是否有新内容。蜂鸣器会鸣响一次以确认操作。此按钮也常用于唤醒设备。当设备进入休眠状态、通常无法立即接收仪表盘刷新命令时，您可以使用此按钮唤醒设备。

- **长按**（未来功能）：将激活语音输入模式。

### 导航按钮

如果仪表盘包含多个页面，您可以使用左右按钮在页面之间切换：

- **左按钮**：切换到上一页

- **右按钮**：切换到下一页

### 网络重置

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/138.jpg" style={{width:700, height:'auto'}}/></div>

如果需要连接到其他 Wi-Fi 网络：

**步骤 1.** 同时按住左右两个导航按钮 2 秒钟。

**步骤 2.** 设备将进入 Wi-Fi 配置模式，您可以再次按照[网络设置](#网络设置)步骤连接到新网络。

### LED 指示灯

- **红色 LED**：
  - 熄灭：已充满电或未充电
  - 常亮：正在充电

- **绿色 LED**：
  - 启动时亮起 30 秒：设备正在开机

### 电池供电

使用电池供电时：

- 设备会在两次刷新之间自动进入低功耗模式

- 电池续航时间取决于刷新频率（默认设置下充满电通常可使用 3 个月）

- 当电量低于 20% 时，设备会在右上角显示低电量图标

:::tip
如果您想自行编写代码读取电池电压，在调用 analogRead() 函数之前增加 10 毫秒延时可以提高精度。
:::

### 扩展引脚

reTerminal E1001 配备一个 8 针扩展排针（J2），可用于连接外部传感器、模块或其他硬件，以扩展设备功能。该扩展排针引出了多个 ESP32-S3 GPIO 引脚和通信接口，是 DIY 项目中用途广泛的连接接口。

#### 扩展排针引脚定义

8 针扩展排针（J2）的引脚定义如下：

:::note
从设备背面观察，顶部按钮朝上时，扩展排针的引脚从下往上编号，最下方为引脚 1，最上方为引脚 8。
:::

<div class="table-center">
 <table align="center">
  <tr>
   <th>引脚（从下往上）</th>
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
   <td>ESP_IO46</td>
   <td>GPIO46</td>
   <td>GPIO</td>
   <td>具有模拟输入功能的通用输入/输出</td>
  </tr>
  <tr>
   <td>4</td>
   <td>ESP_IO2/ADC1_CH4</td>
   <td>GPIO2</td>
   <td>GPIO/ADC</td>
   <td>具有模拟输入功能的通用输入/输出（ADC1 通道 4）</td>
  </tr>
  <tr>
   <td>5</td>
   <td>ESP_IO17/TX1</td>
   <td>GPIO17</td>
   <td>GPIO/UART TX</td>
   <td>GPIO 或 UART 发送（TX）信号</td>
  </tr>
  <tr>
   <td>6</td>
   <td>ESP_IO18/RX1</td>
   <td>GPIO18</td>
   <td>GPIO/UART RX</td>
   <td>GPIO 或 UART 接收（RX）信号</td>
  </tr>
  <tr>
   <td>7</td>
   <td>ESP_IO20/I2C0_SCL</td>
   <td>GPIO20</td>
   <td>GPIO/I2C SCL</td>
   <td>GPIO 或 I2C 时钟信号</td>
  </tr>
  <tr>
   <td>8</td>
   <td>ESP_IO19/I2C0_SDA</td>
   <td>GPIO19</td>
   <td>GPIO/I2C SDA</td>
   <td>GPIO 或 I2C 数据信号</td>
  </tr>
 </table>
</div>

<!-- ## 设备放置 -->
<!--

reTerminal E1001 随附一个 3D 打印支架配件，可让您将设备直立放置，以获得最佳观看效果：

**步骤 1.** 找到包装中随附的 3D 打印支架。

**步骤 2.** 将支架对准 reTerminal E1001 背面底部带有嵌入式螺母的指定安装区域。

**步骤 3.** 使用长螺丝刀将螺丝拧入 reTerminal E1001 背面的嵌入式螺母，把支架固定到设备上。

**步骤 4.** 牢固安装后，将 reTerminal E1001 放在平坦表面上，支架将使其保持直立。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

:::note
支架提供固定的观看角度，无法调节。这种固定位置旨在为大多数使用场景提供最佳可视效果。

支架可让设备放置在书桌、台面或架子上，非常适合在各种环境中用作信息显示屏、控制面板或数码相框。
:::

-->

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

- 按下刷新按钮手动触发更新
- 确认设备已连接 Wi-Fi（角落没有断开连接图标）
- 检查 SenseCraft 账户，确保仪表盘已正确部署
- 如果问题仍然存在，请尝试重启设备
- 如果重启后设备仍无响应，请在 SenseCraft Seeedash 平台上重新烧录对应固件，并检查设备能否正常刷新

### 问题 4：网络连接断开

- 设备会自动尝试重新连接已知网络
- 重新连接后，Wi-Fi 断开连接图标将消失
- 如果无法重新连接，请按照上述网络重置步骤操作

### 问题 5：在 macOS 上找不到串口（COM）

如果 Mac 无法通过 USB 识别 reTerminal，请按照以下简明指南安装 CH340/CH340K 驱动程序：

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
从 Launchpad 打开 **CH34xVCPDriver** 应用，点击 **Install**，然后前往 **System Settings → General → Login Items & Extensions → Driver Extensions**。将 **CH34xVCPDriver Extensions** 切换为 **ON**（蓝色）。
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

如果输出中显示了设备路径，则说明驱动程序已正确安装，您的 reTerminal 已准备就绪！

### 问题 6：设备无法充电

如果发现设备无法充电，请尝试更换为非苹果品牌的电源适配器。

## 资源

- [reTerminal E1001 原理图（PDF）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004307_reTerminal_E1001_V1_2_SCH_251120.pdf)
- [ESP32-S3 数据手册](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [SenseCraft Seeedash 平台文档](https://wiki.seeedstudio.com/cn/sensecraft_hmi_overview)
- [reTerminal E1001 外壳 3D 模型（STP）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1001_E1002_3D.stp)
<!-- - [GitHub 仓库](/cn/getting_started_with_reterminal_e1001) -->

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您能够顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
