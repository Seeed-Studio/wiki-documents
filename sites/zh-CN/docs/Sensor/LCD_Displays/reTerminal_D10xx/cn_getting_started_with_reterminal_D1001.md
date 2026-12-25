---
description: "reTerminal D1001 多媒体终端搭载 ESP32-P4（32 MB PSRAM/Flash）和 ESP32-C6 SDIO Wi-Fi 6/BLE，配备 8 英寸 800x1280 MIPI-DSI 触摸屏、SC2356 摄像头以及 ES8311/ES7210 音频芯片。"
title: reTerminal D1001 入门指南
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 7/17/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_d1001/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal D1001 入门指南

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div><br />

:::note 硬件版本 V2.0
新发货的 reTerminal D1001 采用 V2.0 硬件版本，将 ESP32-P4 更新为 **ESP32-P4NRW32X（芯片版本 v3.2）**，并新增 **BQ27220 电池电量计**。ESP32-C6 无线平台、8 英寸触摸显示屏、摄像头和音频架构保持不变。V1.0 和 V2.0 固件**不可互换**，请在构建或烧录前确认硬件版本。详情请参阅[识别硬件版本](#识别硬件版本-v10-与-v20)、[硬件版本 V2.0](#硬件版本-v20)和[电池电量计（V2.0）](#电池电量计-v20)。
:::

## 产品介绍

### 概述
reTerminal D1001 是一款搭载乐鑫最新高性能 **ESP32-P4** 芯片的智能大屏交互终端。它专为需要高性能图形显示、视频处理和语音交互的 AIoT 应用场景设计，借助 ESP32-P4 强大的 400MHz 双核 RISC-V 处理器和丰富的多媒体外设接口，轻松处理复杂的边缘计算和多媒体任务。

### 核心特性
*   **强大处理能力，支持丰富界面**：设备搭载 ESP32-P4 32 位双核 RISC-V 处理器和 32 MB PSRAM，可为图形丰富的界面、流畅的实时交互及更多边缘应用提供所需性能。
*   **集成无线连接**：板载 ESP32-C6 提供无线通信功能，支持 Wi-Fi 6、蓝牙 5（LE）和 802.15.4（Zigbee/Thread/Matter）。主处理器通过 SDIO 接口与连接子系统通信，为联网设备和物联网应用提供可靠的无线网络连接。
*   **适用于现场部署的蜂窝网络扩展**：设备内置支持 USB 2.0 信号的 mPCIe 插槽，可无缝接入 4G LTE，在偏远环境中提供可靠的网络连接。它非常适合现场部署、远程监控以及需要稳定无线通信的持续联网边缘应用。
*   **支持丰富人机界面功能的 8 英寸触摸显示屏**：8 英寸 800 × 1280 电容式 LCD 显示屏通过 MIPI-DSI 驱动，支持纵向和横向模式，为构建精美的仪表盘、智能控制面板及其他注重用户界面的嵌入式设备提供充足空间。
*   **用于视觉开发的摄像头接口**：平台配备基于 SC2356 传感器的 MIPI-CSI 摄像头，最高支持 1600 × 1200 分辨率、30 帧/秒，开箱即可用于图像采集、实时预览和嵌入式视觉开发。
*   **语音和音频功能**：双麦克风和内置扬声器支持语音输入、声音采集和播放。借助 ES7210 音频 ADC 支持的回声消除功能，系统可为 AI 助手和语音应用提供更清晰的语音采集效果。

### 硬件规格

| 类别 | 参数 | 说明 |
| :--- | :--- | :--- |
| **基本信息** | 处理器 | ESP32-P4NRW32X（V2.0，芯片版本 v3.2）/ ESP32-P4NRW32（V1.0），均配备 32 MB PSRAM |
| | 无线 SoC | ESP32-C6 |
| | 存储 | 32MB QSPI 闪存，支持 Micro SD 卡 |
| **显示屏** | 尺寸 | 8 英寸 |
| | 分辨率 | 800×1280 |
| | 亮度（cd/㎡） | 250 |
| | 最佳视角（时钟方向） | 全视角 |
| | 接口 | MIPI-DSI |
| | 驱动芯片 | 9365DA-H3 |
| | 触摸类型 | 电容式触摸 |
| | 触摸芯片 | GSL3670 |
| | 方向 | 支持纵向/横向旋转 |
| **摄像头** | 传感器 | SC2356 |
| | 有效阵列尺寸 | 1608×1208 |
| | 最大帧率 | (1600*1200)30 帧/秒 10 位 |
| | 接口 | MIPI-CSI |
| **音频** | 麦克风 | 双麦克风 |
| | 扬声器 | 2W@8Ω NS4150B |
| | 音频芯片 | 编解码器：ES8311 <br /> 音频 ADC：ES7210 |
| **无线通信** | Wi-Fi | Wi-Fi 6 (2.4GHz) |
| | BLE | 蓝牙 5（LE） |
| | 蜂窝网络 | 用于 4G 的 Mini-PCIe（可选） |
| | 天线 | 板载天线和外置天线 |
| **电源** | 电池 | 2500mAh |
| | 电池监测 | 开关式 ADC VBAT 分压器（V1.0）/ 配备 10 mΩ 分流电阻和 NTC 的 BQ27220 电量计（V2.0） |
| | 电源输入 | USB Type-C 5V |
| **其他** | RTC | PCF8563T（支持定时中断唤醒） |
| | 运动传感器 | LSM6DS3TR 六轴传感器 |

### 识别硬件版本（V1.0 与 V2.0）

V1.0 和 V2.0 硬件版本的**固件不兼容**：ESP32-P4 芯片版本（v3.2）和电池监测硬件均有所不同，因此每个版本都需要单独的固件构建、配置以及匹配的 ESP-IDF/esptool 版本。

**方法 1 — 查看设备上的 SN 标签**

查看设备背面的 SN 标签。SN 格式为 `100058144YYWWxxxxx`（SKU `100058144` + 2 位年份 + 2 位周数）。

- 示例：`100058144264800003` → 年份 `26`（2026 年），第 `48` 周。
- **2026 年第 48 周或之后**（`YYWW >= 2648`，例如 `2648`–`2653` 或任何 `27xx` 及之后的编号）= **V2.0**。
- **早于 2026 年第 48 周**（`YYWW < 2648`）= **V1.0**。

**方法 2 — 使用 esptool 读取 ESP32-P4 芯片版本**

运行 `esptool chip_id`（或 `esptool.py --port <PORT> chip_id`），并检查报告的 ESP32-P4 芯片版本：

- **芯片版本 v3.2** = **V2.0**。
- 更早的芯片版本 = **V1.0**。

### 硬件版本 V2.0

V2.0 硬件版本将 ESP32-P4 更新为 **ESP32-P4NRW32X（芯片版本 v3.2）**，并新增电池电量计支持。ESP32-C6FH4 无线平台、显示屏、摄像头和音频架构保持不变。

| 项目 | V2.0 变更 |
| :--- | :--- |
| 主处理器 | 更新为 ESP32-P4NRW32X，芯片版本 v3.2。 |
| 处理器电源 | 对引脚 54（VDD_HP_1）和引脚 77（VDD_DCDCC）进行了适配，包括局部去耦。 |
| DC-DC 反馈 | 装配了反馈网络：R11/R12 = 499 kΩ，1%；C15 = 22 pF。 |
| 电池监测 | 将开关式 ADC VBAT 分压器替换为 BQ27220 电量计。 |
| 电流检测 | 新增 10 mΩ 分流电阻（R142）。 |
| 电池温度 | 新增连接至电量计 BIN 输入端的 NCP15XH103F03RC NTC。 |
| 电量计接口 | BQ27220 的 SDA/SCL 连接至共享 I²C 总线上的 GPIO20/GPIO21。 |
| 摄像头时钟 | 更新了 X5 封装；功能无变化。 |
| 设计文档 | 更新了框图、I²C 树和电源树。 |
| 固件兼容性 | V1.0 和 V2.0 固件不可互换；请使用单独的构建和匹配的 ESP-IDF/esptool 版本。 |

**集成说明：**电量计与音频编解码器、RTC、IMU 和 I/O 扩展器共享主 I²C 总线。其 GPOUT 信号连接至测试点 TP28，在 V2.0 中未直接连接至 ESP32-P4 GPIO。

### 电池电量计（V2.0）

- **电量计**：BQ27220（U4，BQ27220YZFR）。
- **电流检测**：10 mΩ 分流电阻 R142。
- **电池温度**：NCP15XH103F03RC NTC（R143），连接至电量计的 BIN 输入端。
- **总线和引脚**：电量计通过 **GPIO20（SDA）** 和 **GPIO21（SCL）** 连接至主 I²C 总线。同一总线还连接了 ES8311、ES7210、PCF8563、LSM6DS3TR-C 和 I/O 扩展器，因此它不是电量计专用总线。
- **中断**：GPOUT 仅连接至测试点 TP28，在 V2.0 中未连接至 ESP32-P4 GPIO。

:::note
电量计驱动初始化、电池参数配置以及低电量警告/关机行为等固件端细节取决于软件版本。有关支持的行为，请参阅固件仓库。
:::

### 硬件概览
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/hardware.webp" style={{width:800, height:'auto'}}/></div>

### 应用场景
*   **智能家居中央枢纽**：用于管理照明、安防和家庭自动化系统的一体化人机界面设备。
*   **视频对讲系统**：为智能门禁、门铃和安全出入提供实时可视通信。
*   **交互式 AI 助手**：支持语音的智能显示设备，提供直观的视觉反馈和灵敏的控制。
*   **工业数据仪表盘**：用于实时设备跟踪和商业数据可视化的专业监控终端。
*   **边缘视觉终端**：用于图像采集、扫描和交互式零售自助终端的紧凑型解决方案。


## ESP-IDF 入门指南

本节将指导您搭建开发环境并运行出厂演示固件，体验 reTerminal D1001 的强大功能。

### 配置 ESP-IDF 开发环境

**步骤 1. 安装 ESP-IDF**

使用乐鑫最新的跨平台安装工具 **ESP-IDF Installation Manager**。

1.  **下载 ESP-IDF**：访问 [ESP-IDF Installation Manager 下载页面](https://dl.espressif.cn/dl/eim/)，选择 **Offline Installer** 选项卡，选择 **Windows** 版本，然后点击 **Download**，获取 `.zst` 和 `.exe` 文件。

    :::warning 请先检查硬件版本
    V1.0 和 V2.0 需要**不同的 ESP-IDF 版本和单独的固件构建**，其固件不可互换。选择 SDK 前，请通过 SN 标签或 `esptool chip_id` 确认硬件版本。
    :::

    - **V1.0**：ESP-IDF **v5.4.2+**（推荐用于 V1.0）。
    - **V2.0**：使用受支持的 ESP-IDF 版本（**v5.5.3+** 或 **v6.0+**）及匹配的 **esptool**。V1.0 和 V2.0 应分别使用经过验证的固件构建。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" style={{width:600, height:'auto'}}/></div>

2.  **从归档文件安装**：运行安装程序（`eim-gui-windows-x64.exe`），选择 **Install from archive**（将自动检测离线包），选择安装路径（建议使用默认路径；避免使用中文字符或空格），然后点击 **Start Installation**。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" style={{width:800, height:'auto'}}/></div>
3.  **完成安装**：安装结束后，点击 **Install Driver** 完成设置。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" style={{width:800, height:'auto'}}/></div>

**步骤 2. 安装 Visual Studio Code 和 ESP-IDF 扩展**

1.  下载并安装 [Visual Studio Code](https://code.visualstudio.com/)。
    *   安装过程中，建议勾选 **"Add 'Open with Code' action to Windows Explorer file context menu"**，以便快速打开项目文件夹。
2.  打开 VS Code，点击侧边栏中的 **Extensions** 图标（或使用 `Ctrl + Shift + X`）打开扩展视图。
3.  在搜索框中输入 `ESP-IDF`，找到 **ESP-IDF** 扩展，然后点击 **Install**。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" style={{width:600, height:'auto'}}/></div>

### 获取固件仓库
从 GitHub 下载官方 reTerminal D1001 仓库。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>点击此处下载</button></p>
</a>
</div>

### 构建并烧录演示固件

:::warning
构建前请确认硬件版本（V1.0 或 V2.0）。请使用与硬件版本匹配的构建配置和 ESP-IDF 版本，切勿将 V1.0 固件烧录到 V2.0 硬件上，反之亦然。
:::

1.  **打开项目**：使用 VS Code 打开克隆的 `reTerminal-D1001` 文件夹。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" style={{width:600, height:'auto'}}/></div>

    :::tip
    请务必打开项目中的 `examples/factory_firmware` 目录。打开根目录可能导致编译失败。
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" style={{width:800, height:'auto'}}/></div>
2.  **设置目标芯片**：
    *   在 VS Code 底部状态栏中，将目标芯片选择为 `esp32p4`。
    *   或在终端中运行：`idf.py set-target esp32p4`。
3.  **选择烧录模式**：
    *   烧录前请选择正确的烧录模式。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" style={{width:800, height:'auto'}}/></div>
4.  **构建、烧录和监视**：
    *   通过 USB Type-C 将设备连接到计算机。
    *   点击 VS Code 状态栏中的 **"Flash"（火焰图标）** 按钮，一步完成构建、烧录并启动监视器。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" style={{width:800, height:'auto'}}/></div>

### 体验演示功能
固件烧录成功后，设备将自动重启。您可以通过以下方式与设备交互：

*   **电源和屏幕控制**：长按绿色按钮超过 3 秒即可开机。短按按钮关闭屏幕，再次短按即可唤醒屏幕。
*   **流畅的界面交互**：体验流畅的滑动过渡和应用启动动画。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/UI.gif" style={{width:300, height:'auto'}}/></div>
*   **摄像头预览**：打开摄像头应用，查看实时画面。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/10.jpg" style={{width:300, height:'auto'}}/></div>
*   **传感器演示**：旋转设备以观察屏幕自动旋转效果，或查看其他传感器数据。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/sensor.gif" style={{width:300, height:'auto'}}/></div>


## 资源

*   **硬件文档**：
    *   [reTerminal D1001 主板 V1.0 原理图和 PCB ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH&PCB_260715.zip)
    *   [ reTerminal D1001 原理图（PDF） ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_260715.pdf)
    *   [外观整体三维模型 STP 文件](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/D1001_asm.stp)
*   **数据手册**：
    *   [ESP32-P4NRW32 数据手册](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/Espressif_ESP32-P4NRW32_Datasheet.pdf)
    *   [ESP32-C6 数据手册](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/esp32-c6_datasheet_en.pdf)
    *   [显示屏数据手册（GJX080C13-31BY）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/GangJingXin_GJX080C13-31BY_Datasheet.pdf.pdf)
    *   [IMU 传感器数据手册（LSM6DS3TR）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ST_LSM6DS3TR_Datasheet.pdf)
    *   [摄像头模块数据手册（SC2356）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
