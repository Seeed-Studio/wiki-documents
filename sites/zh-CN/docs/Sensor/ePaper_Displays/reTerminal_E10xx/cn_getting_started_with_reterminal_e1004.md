---
description: reTerminal E1004 是一款搭载 ESP32-S3 的 13.3 英寸开源全彩电子纸显示屏，采用 E Ink® Spectra™ 6 技术并支持 SenseCraft Seeedash。
title: reTerminal E1004 入门指南
sidebar_position: 5
keywords:
  - reTerminal E1004
  - 电子纸显示屏
  - ESP32-S3
  - SenseCraft Seeedash
  - E Ink Spectra 6
  - 智能家居仪表盘
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/mainpic2.jpeg
slug: /getting_started_with_reterminal_e1004
sku: 100064156
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-01-29'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1004/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal E1004 入门指南

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/mainpic2.jpeg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1004-p-6692.html" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

:::tip 无需搭建开发环境即可体验演示
如果您想在搭建开发环境之前快速预览项目效果或体验基础演示固件，请打开 **[reTerminal E 系列固件中心](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**。您可以选择受支持的 reTerminal E 系列设备，直接通过浏览器烧录演示固件。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 固件烧录工具 🖱️</font></span></strong>
    </a>
</div><br />
:::

## 简介

reTerminal E1004 是一款 13.3 英寸开源全彩电子纸显示屏，电池续航时间长达 6 个月。它搭载 ESP32-S3，原生支持我们的 SenseCraft Seeedash 无代码界面平台，可轻松创建仪表盘，同时支持通过 [ESPHome](/cn/reterminal_e10xx_with_esphome) 接入 Home Assistant，并支持使用 Arduino 和 ESP-IDF 进行进一步开发。其 E Ink® Spectra™ 6 全彩电子纸显示屏非常适合用作数码相框和彩色仪表盘。E1004 显示驱动需要 ESPHome **2026.7.0 或更高版本**。

### 特性

- 高分辨率、美观且开箱即用的 E Ink® Spectra™ 6 彩色电子纸显示屏
- 使用 SenseCraft Seeedash 无代码设计和部署界面
- 支持实时数据同步的图片幻灯片播放，电池续航长达数月
- 适应不同场景的装饰和显示需求

## 规格

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">项目</th>
			<th align="center">描述</th>
		</tr>
		<tr>
			<td align="center"><strong>产品名称</strong></td>
			<td align="center">reTerminal E1004</td>
		</tr>
		<tr>
			<td align="center"><strong>处理器</strong></td>
			<td align="center">ESP32-S3，配备 8MB PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>存储</strong></td>
			<td align="center">32MB 闪存，支持 Micro SD 卡（最大 32GB，随附 16GB 卡）</td>
		</tr>
		<tr>
			<td align="center"><strong>显示屏</strong></td>
			<td align="center">13.3 英寸 Spectra™ 6 全彩电子纸</td>
		</tr>
		<tr>
			<td align="center"><strong>分辨率</strong></td>
			<td align="center">1200 x 1600 像素</td>
		</tr>
		<tr>
			<td align="center"><strong>无线连接</strong></td>
			<td align="center">2.4GHz 802.11 b/g/n Wi-Fi，蓝牙 5.0</td>
		</tr>
		<tr>
			<td align="center"><strong>传感器</strong></td>
			<td align="center">温度、湿度传感器</td>
		</tr>
		<tr>
			<td align="center"><strong>音频</strong></td>
			<td align="center">蜂鸣器（声音提醒）</td>
		</tr>
		<tr>
			<td align="center"><strong>电池</strong></td>
			<td align="center">5000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>电源输入</strong></td>
			<td align="center">USB-C 5V / 1A</td>
		</tr>
		<tr>
			<td align="center"><strong>工作温度</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>尺寸</strong></td>
			<td align="center">376mm x 311mm x 40mm</td>
		</tr>
	</table>
</div>

## 应用场景

- **低功耗电子相框：** 以纸张般的画质显示高分辨率家庭照片或艺术作品，无需担心每天充电。
- **家庭信息板：** 以美观、常亮的方式查看日历、通知、天气和新闻。
- **家庭自动化仪表盘：** 通过 Home Assistant 可视化显示实时智能家居数据（温度、湿度、空气质量）。
- **智能办公显示屏：** 显示会议室日程、空闲状态或方向指引。
- **零售和公共标牌：** 节能显示菜单、日程或占用状态。
- **教育与原型开发：** 学习物联网、嵌入式系统和界面设计的理想平台。

## 硬件概览

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/209.png" style={{width:1000, height:'auto'}}/></div>

1. **电子纸显示屏：** 13.3 英寸 E Ink® Spectra™ 6 全彩电子纸显示区域。
2. **触摸按键：** 前边框上的电容式触摸按键，用于刷新屏幕和切换页面（上一页 / 下一页）。
3. **上一页 / 下一页 / 刷新按键：** 背面的实体按键，用于翻页和手动刷新电子纸显示屏。
4. **红色充电指示灯：** 指示电池充电状态。
5. **USB-C 数据和充电接口：** 用于设备充电和数据传输。
6. **电源开关：** 用于开启或关闭设备电源。
7. **绿色状态指示灯：** 指示当前运行或系统状态。
8. **复位按键：** 用于重置设备。
9. **启动按键：** 用于进入启动 / 固件下载模式。
10. **扩展接口：** 2 × 4 排针，提供 VDD、GND、UART、I2C、GPIO 和 ADC 连接，用于连接外部传感器、模块或外设。
11. **支架安装螺母：** 背面的螺纹嵌件，用于将设备固定到支架上。

## 入门指南

reTerminal E1004 预装了支持 **SenseCraft Seeedash** 的固件。SenseCraft Seeedash 是一个无代码平台，可让您轻松设计和部署个性化仪表盘。

### 准备工作

**步骤 1.** 打开 reTerminal E1004 包装，确认包含所有组件：

- reTerminal E1004 设备
- USB-C 线缆
- 快速入门指南
- 螺丝刀
- 螺丝
- 金属支架（支持竖屏和横屏放置）

**步骤 2.** （可选）安装金属支架，以竖屏或横屏方式放置设备：

取出包装内的金属支架。支架使用 reTerminal E1004 背面的螺纹嵌件安装——您可以竖直安装以竖屏放置，也可以将其旋转 90° 并安装到另一组螺纹嵌件上以横屏放置。使用随附的螺丝刀和螺丝固定支架。安装完成后，将 reTerminal E1004 放在平坦的表面上；支架将以所选方向支撑设备。

<div class="table-center">
<iframe width="600" height="380" src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/213.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

**步骤 3.** （可选）更换或取出 microSD 卡。

reTerminal E1004 预装了一张 16GB microSD 卡，因此大多数情况下无需自行插入。如果您想更换其他卡或取出该卡，请参考下方视频。

<div class="table-center">
<iframe width="600" height="380" src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/214.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
reTerminal E 系列电子纸显示屏仅支持容量不超过 32GB、采用 FAT32 格式的 MicroSD 卡。  
32GB SD 卡默认格式为 exFAT。将其格式化为 FAT32 后，即可成功挂载并用于存储图片。
:::

**步骤 4.** （可选）根据需要安装 USB 驱动程序：

根据您的操作系统，您可能需要安装 USB 驱动程序，以确保与 reTerminal E1004 正常通信：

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

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/215.gif" style={{width:600, height:'auto'}}/></div>

**步骤 2.** 首次启动时，设备将显示产品信息和网络设置说明。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/212.png" style={{width:400, height:'auto'}}/></div><br />

**步骤 3.** 绿色用户指示灯将亮起约 3 秒，表示设备已通电并正在初始化。为节省电量，设备在 30 秒内无操作时将自动进入睡眠模式，指示灯也会自动熄灭。

:::tip
因此，我们需要在此期间完成接下来的网络配置步骤。设备进入睡眠状态后，您将无法找到设备的热点。如果出现这种情况，可以按下前边框上的**刷新**触摸按键或设备背面的**刷新**实体按键来唤醒设备。
:::

### 网络设置

<Tabs>
<TabItem value="Network Setup via PC" label="通过电脑设置网络" default>

**步骤 1.** 使用智能手机或电脑连接设备的 Wi-Fi 接入点。接入点名称将显示在屏幕上（无需密码）。网络名称为 `reTerminal E1004-{MAC Address}`。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**步骤 2.** 连接后，手机应自动跳转到 Wi-Fi 配置页面。如果没有，请打开浏览器并访问 `192.168.4.1`。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**步骤 3.** 选择本地 Wi-Fi 网络并输入密码，然后点击 "Connect"。

:::note
reTerminal E 系列电子纸显示屏仅支持 2.4GHz WiFi 网络，不支持 5GHz 或其他频段。
:::

**步骤 4.** 连接成功后，设备会发出确认提示音并显示配对码界面。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/213.png" style={{width:400, height:'auto'}}/></div>

### 连接到 SenseCraft 平台

**步骤 1.** 在浏览器中访问 [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)，然后创建账户或登录。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />


**步骤 2.** 在左侧边栏中点击 **Device** 进入设备页面，然后点击左上角的 **+ New Device** 按钮。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**步骤 3.** 为设备命名，输入设备屏幕上显示的配对码，然后点击 **Create**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/12.jpg" style={{width:1000, height:'auto'}}/></div>

**步骤 4.** 配对完成后，设备会显示一条消息，提示您创建第一个仪表板。

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="通过 Seeedash 应用配置网络">

SenseCraft Seeedash 应用可以通过蓝牙添加 reTerminal E1004，并在同一流程中配置其 Wi-Fi。

**步骤 1.** 从 [SenseCraft 应用页面](https://sensecraft.seeed.cc/hmi/tools/app)下载应用，或在 App Store 或 Google Play 中搜索 **Seeedash**，然后使用 SenseCraft 账户登录。

**步骤 2.** 在 **Devices** 页面，依次点击 **Connect Device** → **Scan device**，然后从列表中选择您的 reTerminal E1004。

**步骤 3.** 出现 **Connected Successfully** 时，点击 **Connect Wi-Fi Network**，选择您的 2.4 GHz Wi-Fi 网络并输入密码。

有关绑定、Wi-Fi 和日常使用的完整指南，请参阅[应用绑定与使用](#应用绑定与使用)。

</TabItem>
</Tabs>

### 固件更新

设备成功添加到 SenseCraft 账户后，平台会自动检查固件版本。如果有更新的固件，系统会提示您更新。

您也可以随时手动检查固件版本：

**步骤 1.** 在 **Device** 页面找到您的 reTerminal E1004，查看其详细信息并记下**当前固件版本**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**步骤 2.** 在左侧边栏中点击 **Tools**，打开 **Firmware Flasher** 选项卡，查看适用于该设备的**最新固件版本**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**步骤 3.** 如果当前版本早于最新版本，请按照 Firmware Flasher 页面上的三个步骤进行更新：

1. **选择设备** — 使用 USB-C 线缆将 reTerminal E1004 连接到电脑，确保电源开关处于**开启**状态，然后点击 **Select** 并从列表中选择您的设备。

2. **选择固件** — 从发布版本下拉列表中选择最新固件。

3. **烧录** — 点击 **Flash** 并等待更新完成。仅当您希望将设备重置为出厂状态时才启用 **Full Flash**（所有数据、设置和设计都将被清除）。

:::note

1. 更新固件可确保最佳性能并使用最新功能。

2. 设备处于关机或休眠状态时，无法正常烧录固件。如果您为设备选择了正确的端口，但始终看不到固件烧录进度，可能需要按下设备上的 **Refresh** 按钮唤醒设备，然后重试。

3. **执行标准烧录**以保留现有配置：Wi-Fi、已部署的设计和图片都会保留。**执行完整烧录以重新开始**：所有数据、设置和设计都会被清除，设备恢复出厂状态。

:::

### 应用绑定与使用

**SenseCraft Seeedash 应用**（v1.4.0）可让您通过蓝牙添加 reTerminal E1004、将其连接到 Wi-Fi，并通过手机管理其内容。该应用支持 reTerminal E1001–E1004 和 reTerminal Sticky。设备必须运行 **v2.0.0 或更高版本**的固件。

:::note
该应用与 SenseCraft Seeedash 网页平台使用同一个 SenseCraft 账户。在网页工作区中创建的设计也会显示在应用中。
:::

:::note
应用截图以 reTerminal Sticky 和 reTerminal E1001 为例。reTerminal E1001–E1004 的绑定流程和设置布局相同。
:::

#### 开始之前

- 从 [SenseCraft 应用页面](https://sensecraft.seeed.cc/hmi/tools/app)下载并安装应用，或在 App Store（iOS）或 Google Play（Android）中搜索 **Seeedash**。
- 使用 Google、Apple、GitHub 或电子邮件账户登录。接受用户协议和隐私政策。
- 开启手机蓝牙并授予应用蓝牙权限。
- 打开 reTerminal E1004 的电源并将其放在附近。设备必须运行 v2.0.0 或更高版本的固件。
- 如果希望在绑定期间连接 Wi-Fi，请准备好 2.4 GHz Wi-Fi 名称和密码。

#### 绑定 reTerminal E1004

**步骤 1.** 在 **Devices** 页面，点击 **Connect Device**，然后选择 **Scan device**。如果尚未添加任何设备，页面会显示 **No Devices Connected**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 2.** 等待 **Searching for devices...** 搜索设备，然后从列表中选择您的 reTerminal E1004。每个条目都会显示设备名称和序列号。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**步骤 3.** 应用会显示 **Connecting to device...**，并提示您查看设备屏幕。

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
要重新打开蓝牙配网窗口，请唤醒设备并**同时长按向上和向下翻页键**。然后在应用中打开 **Device Settings > Wi-Fi Settings**。
:::

#### 应用功能

- **设备主页与播放列表** — 查看设备正在显示的内容，添加照片或设计，然后点击 **Apply** 将播放列表发送到设备。添加内容后，只有点击应用才会更改设备显示。
- **设备设置** — 重命名设备、切换 Wi-Fi、设置刷新间隔、关闭蜂鸣器声音、启用省电模式、更新固件、共享设备或将其从账户中移除。
- **设备共享** — 使用 6 位共享码邀请另一个 SenseCraft 账户。
- **固件更新** — 有新固件版本时，按照应用内提示操作。更新期间，请将设备放在附近并保持蓝牙连接。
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

## 在 reTerminal E1004 上显示内容

设备配对后，您就可以开始用它显示所需的内容。我们推荐使用 **SenseCraft Seeedash**，这是一个无代码云平台，只需点击几下即可设计内容并将其部署到 reTerminal E1004。

SenseCraft Seeedash 拥有专门的 Wiki，提供完整的教程和功能文档。有关深入指南（账户设置、固件烧录、编辑器高级用法、部署等），请参阅：

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

由于本文是产品**入门指南**，我们不会在此重复相同内容，以下仅介绍如何在 reTerminal E1004 上快速显示内容。

### 主页——从社区模板开始

在屏幕上显示内容的最快方法是从现成模板开始。在 SenseCraft Seeedash 的 **Home** 页面，您可以找到大量由社区贡献且不断增加的模板，包括仪表盘、时钟、天气面板、名言墙、日历、相框等。浏览模板库，选择您喜欢的设计，然后一键部署到 reTerminal E1004。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### 工作区——管理和设计您自己的内容

在 **Workspace** 页面，您可以管理当前绑定设备上显示的所有页面和内容。在这里，您可以：

- 从头创建和排列自己的设计页面
- 上传图片并将其整理为幻灯片
- 在同一个拖放式编辑器中组合文本、组件、形状、数据、RSS 订阅源、网页内容等
- 将最终设计无线部署到 reTerminal E1004

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

保存设计后，点击 **Deploy to Device**，选择已配对的 reTerminal E1004，内容便会无线传输到设备。电子纸显示屏将刷新并显示您的设计。

:::note
由于 E Ink 技术的特性，屏幕刷新可能需要几秒钟才能完全更新图像并消除残影。
:::

有关其他内容，包括编辑器的详细操作、使用技巧和发行说明，请参阅 [SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)。

## 操作设备

### 刷新按钮

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/216.jpg" style={{width:700, height:'auto'}}/></div>

刷新按钮位于设备正面下方的最左侧，或位于设备背面上图所示的位置。它具有以下功能：

- **单击**：手动刷新显示屏并检查 SenseCraft 平台是否有新内容。蜂鸣器会响一声以确认操作。此按钮也常用于唤醒设备。当设备进入休眠状态、通常无法立即接收仪表盘刷新命令时，您可以使用此按钮唤醒设备。


### 导航按钮

如果仪表盘包含多个页面，您可以使用左右按钮在页面之间切换：

- **左按钮**：切换到上一页

- **右按钮**：切换到下一页

### 网络重置

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/217.jpg" style={{width:700, height:'auto'}}/></div>

如果需要连接到其他 Wi-Fi 网络：

**步骤 1.** 同时按住左右两个导航按钮 2 秒钟。

**步骤 2.** 设备将进入 Wi-Fi 配置模式，您可以再次按照[网络设置](#网络设置)步骤连接到新网络。

### LED 指示灯

- **红色 LED**：
  - 熄灭：已充满电或未充电
  - 常亮：正在充电

- **绿色 LED**：
  - 启动时亮起 3 秒：设备正在开机

### 电池供电

使用电池供电时：

- 设备会在两次刷新之间自动进入低功耗模式

- 电池续航时间取决于刷新频率（在低功耗模式下，每 6 小时刷新一次，续航最长可达 6 个月）

- 当电池电量低于 20% 时，设备会在右上角显示低电量图标

:::tip
如果您想自行编写代码读取电池电压，在调用 analogRead() 函数之前增加 10 毫秒的延迟可以提高精度。
:::

### 扩展引脚

reTerminal E1004 配备一个 8 引脚扩展排针（J2），可用于连接外部传感器、模块或其他硬件，以扩展设备功能。该扩展排针引出了多个 ESP32-S3 GPIO 引脚和通信接口，是 DIY 项目的多功能连接接口。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/217.png" style={{width:700, height:'auto'}}/></div>

#### 扩展排针引脚定义

扩展连接器（J2）是一个 2×4 排针（型号为 **ST-FH-254-0148-2×4P**），提供分为两列的 8 个引脚。下方的引脚位置标记使用 `Lx` 表示左列，使用 `Rx` 表示右列（如上图所示，从上到下编号）：

<div class="table-center">
	<table align="center">
		<tr>
			<th>引脚</th>
			<th>标识</th>
			<th>ESP32-S3 引脚</th>
			<th>类型</th>
			<th>说明</th>
		</tr>
		<tr>
			<td>L1</td>
			<td>I2C2_SCL</td>
			<td>GPIO40</td>
			<td>GPIO / I2C SCL</td>
			<td>GPIO 或 I2C 时钟信号</td>
		</tr>
		<tr>
			<td>L2</td>
			<td>I2C1_SDA</td>
			<td>GPIO39</td>
			<td>GPIO / I2C SDA</td>
			<td>GPIO 或 I2C 数据信号</td>
		</tr>
		<tr>
			<td>L3</td>
			<td>GND</td>
			<td>-</td>
			<td>接地</td>
			<td>公共接地参考</td>
		</tr>
		<tr>
			<td>L4</td>
			<td>3V3</td>
			<td>-</td>
			<td>电源</td>
			<td>为外部设备提供 3.3V 电源</td>
		</tr>
		<tr>
			<td>R1</td>
			<td>RX1</td>
			<td>GPIO42</td>
			<td>GPIO / UART RX</td>
			<td>GPIO 或 UART 接收（RX）信号</td>
		</tr>
		<tr>
			<td>R2</td>
			<td>TX1</td>
			<td>GPIO41</td>
			<td>GPIO / UART TX</td>
			<td>GPIO 或 UART 发送（TX）信号</td>
		</tr>
		<tr>
			<td>R3</td>
			<td>ADC</td>
			<td>GPIO6</td>
			<td>GPIO / ADC</td>
			<td>具有模拟输入功能的通用输入/输出</td>
		</tr>
		<tr>
			<td>R4</td>
			<td>GND</td>
			<td>-</td>
			<td>接地</td>
			<td>公共接地参考</td>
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

- 按下刷新按钮手动触发更新
- 确认设备已连接 Wi-Fi（角落没有断开连接图标）
- 检查 SenseCraft 账户，确保仪表盘已正确部署
- 如果问题仍然存在，请尝试重启设备
- 如果重启后设备仍无响应，请在 SenseCraft Seeedash 平台重新烧录对应固件，并检查设备是否能够正常刷新

### 问题 4：网络连接断开

- 设备会自动尝试重新连接已知网络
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

**步骤 2. 启用驱动程序扩展（关键步骤）**
从 Launchpad 打开 **CH34xVCPDriver** 应用，点击 **Install**，然后前往 **System Settings → General → Login Items & Extensions → Driver Extensions**。将 **CH34xVCPDriver Extensions** 切换为开启状态（蓝色）。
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

如果输出中显示设备路径，则说明驱动程序已正确安装，您的 reTerminal 已准备就绪！

## 资源

- [reTerminal E1004 原理图（PDF）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004523_reTerminal%20E1004_V1.0_SCH_260105.pdf)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您获得尽可能流畅的产品使用体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
