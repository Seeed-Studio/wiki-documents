---
description: EE02 13.3 英寸电子墨水屏驱动板入门指南
title: EE02 入门指南
keywords:
  - 电子墨水屏
  - 驱动板
  - 13.3 英寸
  - ESP32
  - SenseCraft Seeedash
image: https://files.seeedstudio.com/wiki/Epaper/EE02/ee02head.webp
sidebar_position: 1
slug: /getting_started_with_ee02
sku: 100067144
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-12-19'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/cn/getting_started_with_ee02/
---

# XIAO 电子纸显示驱动板 EE02 入门指南

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO 电子纸显示驱动板 EE02</th>
        <th>13.3 英寸 spectra™ 6 电子墨水屏</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-xiao-epaper-display-board-ee02.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
    </div></td>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-100088646-13.3-elnk-spectra-6-color-display.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/13-3inch-Six-Color-eInk-ePaper-Display-with-1200x1600-Pixels-p-6569.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## 简介

**XIAO 电子纸显示驱动板 EE02** 是一款专为 **13.3 英寸 Spectra™ 6 六色**电子纸显示屏设计的高性能驱动板。它搭载 **XIAO ESP32-S3 Plus**，支持 Wi-Fi 和蓝牙连接，并**预烧录 SenseCraft Seeedash 固件**，支持借助 AI 通过拖放方式设计用户界面，无需编写代码。它是实时仪表盘、数字标牌和智能家居控制面板等无线显示应用的理想解决方案。

与专为较小屏幕设计的同系列产品 EE04 类似，EE02 为希望在物联网项目中集成大尺寸电子纸显示屏的开发者提供了流畅的使用体验。它简化了驱动过程，并支持通过 SenseCraft Seeedash 平台轻松管理内容。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.jpg" style={{width:800, height:'auto'}}/></div>

### 特性

- **内置 XIAO ESP32-S3 Plus：** 连接兼容的电子纸显示屏后即可使用。
- **专为 13.3 英寸 Spectra™ 6 电子墨水屏设计：** 专门适配 13.3 英寸 Spectra™ 6 显示屏，确保快速设置和稳定运行。
- **带开关的电池接口：** 方便连接电池并集成开关，实现高效电源管理和节能。
- **易用的按键：** 配备 1 个复位按键和 3 个用户可编程按键，灵活支持项目开发和功能定制。
- **预烧录 SenseCraft Seeedash 固件：** 连接后即可使用 SenseCraft Seeedash，这是我们的 AI 驱动的无代码界面设计平台。您可以从丰富的模板中选择，或通过拖放方式构建界面（可选用 AI 辅助），只需点击几次即可部署到电子纸显示屏。

### 规格

| 参数 | 描述 |
| :--- | :--- |
| **控制器** | XIAO ESP32-S3 Plus |
| **电子纸接口** | FPC 60 针，间距 0.5mm |
| **支持的屏幕尺寸** | 13.3 英寸电子墨水屏 |
| **连接方式** | Wi-Fi 802.11 b/g/n，蓝牙 5.0（LE） |
| **供电方式** | 通过 USB Type-C 供电 5V / 3.7V 锂电池（JST 2.0mm） |
| **电池接口** | JST 2.0mm 2 针 |
| **工作电压** | 3.3V |
| **接口** | USB Type-C、电子纸 FPC 接口 |
| **尺寸** | 80mm x 43mm x 7mm |
| **工作温度** | -20°C 至 70°C |
| **开关** | 电池电源开/关 |
| **按键** | 1 个复位按键 <br/> 3 个用户按键 |

### 应用场景

- **实时仪表盘**：实时显示天气、股票、交通或家庭自动化数据。
- **安全警报**：低功耗显示安防系统状态和警报信息。
- **数字相框**：刷新柔和、功耗极低的电子纸相框。
- **公共交通到站显示牌**：在车站和站点显示公交车或列车到站信息。
- **数字标牌**：餐厅菜单、会议室标牌和零售价格标签。
- **智能家居**：显示天气、日历和家庭自动化状态的信息仪表盘。
- **工业人机界面**：用于机械设备和仓库管理的低功耗状态显示屏。
- **教育**：电子书阅读器或教室信息板。
- **办公**：桌面姓名牌或公告板。

## 硬件概览

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/overview.png" style={{width:800, height:'auto'}}/></div>

- **USB Type-C**：用于供电和固件烧录。
- **FPC 接口**：用于连接 13.3 英寸电子墨水屏。
- **复位按键**：用于重置驱动板。
- **按键**：分别用于“刷新页面”、“切换到上一页”和“切换到下一页”。
- **开关**：控制电池电源的开启和关闭。
- **启动按键**：用于进入引导加载程序模式。
- **LED 指示灯**：闪烁表示未连接电池。绿灯亮起表示电池正在充电。
- **JST 接口**：用于连接电池的 2 针 JST 2.0mm 接口。

## SenseCraft Seeedash 入门指南

本节将指导您将 EE02 连接到 SenseCraft Seeedash 平台，以便轻松无线更新屏幕内容。

### 准备工作

开始之前，请确保您已准备好以下内容：

- 用于登录 SenseCraft Seeedash 平台的 Seeed Studio 账户（如果没有，请[在此注册](https://sensecraft.seeed.cc/hmi)）
- 2.4GHz Wi-Fi 网络（不支持 5GHz）

### 设备安装

**步骤 1. 连接屏幕和驱动板**
将 13.3 英寸电子墨水屏的 FPC 排线小心连接到 EE02 驱动板的接口上。确保锁扣已牢固锁定。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.gif" style={{width:800, height:'auto'}}/></div>

**步骤 2. 接通电源**
使用 USB Type-C 线缆将 EE02 驱动板连接到电源（计算机或 USB 适配器）。通电后，屏幕将刷新并显示欢迎图片。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/4.JPG" style={{width:300,height:'auto'}}/></div>

**步骤 3. 进入网络配置模式**
显示欢迎图片后，屏幕将自动刷新并显示网络配置界面。这表示设备已准备好连接 Wi-Fi。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/5.JPG" style={{width:300,height:'auto'}}/></div>

### 网络配置

**步骤 4. 通过手机配置 Wi-Fi**
使用手机扫描屏幕上显示的二维码（或连接到指定热点）。按照手机上的提示输入本地 Wi-Fi 的 SSID 和密码，将 EE02 连接到互联网。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" style={{width:600,height:'auto'}}/></div>

**步骤 5. 获取配对码**
网络配置成功后，屏幕将再次刷新并显示唯一的**配对码**（或设备 ID）。下一步需要使用此代码。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/7.jpg" style={{width:300,height:'auto'}}/></div>

### 平台绑定与更新

**步骤 6. 在 SenseCraft Seeedash 上绑定设备**
前往 [SenseCraft Seeedash 平台](https://sensecraft.seeed.cc/hmi/device)，登录您的账户。进入设备管理部分并选择 "New Device"。输入电子墨水屏上显示的配对码，将设备绑定到您的账户。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" style={{width:500, height:'auto'}}/></div>

**步骤 7. 创建并推送新界面**
在 SenseCraft Seeedash 平台上，使用编辑器创建新界面（例如上传图片或设计仪表盘）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/11.png" style={{width:500, height:'auto'}}/></div>

**步骤 8. 应用图片**
完成后，点击右上角的 "Apply" 按钮，然后选择要接收图片的设备。EE02 将接收数据，并在 13.3 英寸屏幕上刷新显示新内容。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/12.png" style={{width:800, height:'auto'}}/></div>

**步骤 9. 在屏幕上显示**

最后，EE02 将接收数据，并在 13.3 英寸屏幕上刷新显示新内容。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/13.png" style={{width:300, height:'auto'}}/></div>

## Arduino 入门指南

### 安装 Seeed GFX2 库

:::tip
此库与 TFT 库功能相同，但与其**不兼容**。如果您已安装 TFT 库或其他类似的显示库，请先将其卸载。
:::

从 GitHub 下载并安装 Seeed GFX2 库。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>点击此处下载</button></p>
</a>
</div>

下载库后，依次选择 **Sketch** -> **Include Library** -> **Add .ZIP Library**，然后选择下载的库。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" style={{width:500, height:'auto'}}/></div>

### 配置并烧录程序

如图所示，通过以下菜单找到示例：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → EE02 → 13.3-inch ePaper Displays → 13_3_inch_Spectra6_HelloWorld


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/16.png" style={{width:800, height:'auto'}}/></div>

然后，依次选择 **Tools** -> **Board** -> **XIAO ESP32S3 Plus**，以及 **Tools** -> **Port** -> **选择开发板连接的端口**。

请注意，必须启用 PSRAM。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" style={{width:400, height:'auto'}}/></div>

然后点击 **Upload** 上传代码。
现在，您将在电子纸屏幕上看到显示结果！以下是 HelloWorld 示例的运行结果。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/18.png" style={{width:500, height:'auto'}}/></div>

## 故障排除

**问题 1：通电后屏幕不刷新。**
*   检查 FPC 排线是否正确插入并锁定。
*   确保 USB Type-C 线缆能够提供充足的电力。
*   按下复位按钮重启开发板。
*   确保已在 Arduino IDE 的 Tools 菜单中启用 PSRAM。

**问题 2：Wi-Fi 配置失败。**
*   确保您的 Wi-Fi 网络为 2.4GHz（不支持 5GHz）。
*   检查 Wi-Fi 密码是否输入正确。
*   靠近路由器以确保信号强度。

**问题 3：屏幕显示模糊或出现残影。**
*   如果屏幕长时间未刷新或电源不稳定，可能会出现这种情况。请尝试通过 Seeedash 平台再次刷新屏幕。

**问题 4：运行时听到高频声音。**
*   这是正常现象！电子纸电源电路在刷新期间可能偶尔发出高频声音，不会影响产品的性能或使用寿命。

**问题 5：无法在 SenseCraft Seeedash 上绑定设备或配对失败。**
*   仔细检查配对码是否输入正确（区分大小写）。
*   确保 EE02 已通电并连接到 Wi-Fi（检查屏幕状态）。
*   确保设置期间手机和 EE02 连接到同一个 2.4GHz Wi-Fi 网络。
*   如果设备显示离线，请按下复位按钮并重新尝试配对。

## 资源
- **[PDF]** [13.3 E6 电子墨水显示模块数据手册](https://files.seeedstudio.com/wiki/Other_Display/1330-E6-epaper/13.3_E6_eInk_Display_module_Datasheet.pdf)
- **[PDF]** [Seeed Studio XIAO 电子纸显示屏 EE02 原理图](https://files.seeedstudio.com/wiki/Epaper/EE02/202000224_XIAO_ePaper_Display_Board_EE02_V1.pdf)
- **[ZIP]** [Seeed Studio XIAO 电子纸显示屏 EE02 PCBA 和原理图](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.0_final_SCH_and_PCB_251202.zip)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="table-center">
  <div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
  </div>

  <div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
  </div>
</div>
