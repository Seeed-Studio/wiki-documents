---
description: 7.09 英寸高分辨率彩色电子纸 DIY 套件入门指南——包含 EE02（XIAO ESP32-S3 Plus）驱动板和 7.09 英寸 Spectra™ 6 六色电子纸显示屏，分辨率为 1200×1600，像素密度为 282 PPI。
title: 7.09 英寸高分辨率彩色电子纸 DIY 套件入门指南
keywords:
  - 电子墨水
  - 电子纸
  - Spectra 6
  - 7.09 英寸
  - EE02
  - ESP32-S3
  - DIY 套件
  - SenseCraft Seeedash
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 1
slug: /getting_started_with_7inch09_high_resolution_color_epaper_diy_kit
last_update:
  date: 12/18/2026
  author: Clair
createdAt: '2026-11-10'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit/
---

# 7.09 英寸高分辨率彩色电子纸 DIY 套件入门指南

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:600, height:'auto'}}/></div>

<!-- 待办：7.09 英寸 DIY 套件在 Seeed Bazaar 上架后，替换为其产品链接
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-7-5-ePaper-Panel-p-6416.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong></a>
</div>
-->

## 简介

**7.09 英寸高分辨率彩色电子纸 DIY 套件**是一款完整的即用型电子纸开发套件，基于 **XIAO 电子纸显示驱动板 EE02（ESP32-S3 Plus）**和 **7.09 英寸 Spectra™ 6 六色电子纸显示屏**，分辨率为 1200×1600，像素密度为 282 PPI。显示屏通过 **60 针 FPC 连接器**连接至驱动板。套件预先组装了 3D 打印外壳、3000mAh 电池、天线和 USB-C 线缆，并**预烧录了 SenseCraft Seeedash 固件**，因此开箱即可设计和部署自定义界面，无需编写代码。
无论您是要制作智能家居仪表盘、数码相框、天气显示屏、桌面信息面板还是物联网状态屏，该套件都能为您提供易于设置且可完全自定义的高分辨率、低功耗彩色电子纸解决方案。

### 套件内容

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO 电子纸显示驱动板 EE02</th>
        <th>7.09 英寸 Spectra™ 6 六色电子纸显示屏</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-xiao-epaper-display-board-ee02.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
    </div>
    </td>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/02_panel.png"/></div>
    <!-- 待办：7.09 英寸 Spectra 6 显示屏在 Seeed Bazaar 上架后，替换为其产品链接
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/13-3inch-Six-Color-eInk-ePaper-Display-with-1200x1600-Pixels-p-6569.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
    </div>
    -->
    </td>
    </tr>
 </table>
</div>

### 特性

- **7.09 英寸 Spectra™ 6 六色显示屏：**分辨率为 1200×1600，像素密度为 282 PPI，支持黑、白、红、黄、蓝、绿六种颜色，在高分辨率电子纸屏幕上呈现鲜艳色彩。
- **搭载 XIAO ESP32-S3 Plus（EE02）：**具备强大的处理能力，支持 Wi-Fi 802.11 b/g/n 和蓝牙 5.0（LE）连接，配备 16MB 闪存和 8MB 八线 PSRAM。
- **预烧录 SenseCraft Seeedash 固件：**开箱即用，接通电源即可开始设计界面，无需烧录固件。
- **电池供电并配有开关：**内置 3000mAh 锂聚合物电池和电源开关，便于便携式低功耗运行。
- **灵活的安装方式：**配备背部悬挂结构以及横向和纵向安装接口，可根据不同空间和显示需求灵活摆放和安装。

### 规格

| 参数 | 描述 |
| :--- | :--- |
| **MCU** | XIAO ESP32-S3 Plus（板载于 EE02 驱动板） |
| **显示屏** | 7.09 英寸 Spectra™ 6 六色电子纸 |
| **分辨率** | 1200 × 1600（282 PPI） |
| **显示颜色** | 黑、白、红、黄、蓝、绿 |
| **电子纸连接器** | FPC 60 针，间距 0.5mm |
| **闪存 / PSRAM** | 16MB 闪存 / 8MB 八线 PSRAM |
| **电池** | 3000mAh 可充电锂聚合物电池（JST 2.0mm），带电源开关 |
| **连接方式** | Wi-Fi 802.11 b/g/n、蓝牙 5.0（LE） |
| **电源** | 通过 USB Type-C 供电 5V / 3.7V 锂聚合物电池 |
| **接口** | USB Type-C、电子纸 FPC 连接器 |
| **尺寸** | 172mm x 122mm x 15mm |
| **工作温度** | 0°C 至 50°C |
| **外壳** | 3D 打印（PLA），套件内附 |

## 硬件概览

<div style={{display:'flex', justifyContent:'center', alignItems:'flex-start', flexWrap:'wrap', gap:'16px'}}>
  <img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/03_front.png" style={{width:'46%', height:'auto'}}/>
  <img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/04_back.png" style={{width:'46%', height:'auto'}}/>
  <p style={{width:'100%', textAlign:'center', margin:0}}><strong>正面视图（左）&amp; 背面视图（右）</strong></p>
</div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/04_back_pins_labeled.png" style={{width:800, height:'auto'}}/><p><strong>背面视图（含 GPIO 映射）</strong></p></div>

- **7.09 英寸 Spectra™ 6 六色显示屏**：分辨率为 1200 × 1600、像素密度为 282 PPI 的电子纸显示屏，支持黑、白、红、黄、蓝、绿六种颜色，呈现鲜艳的高分辨率彩色画面。
- **USB Type-C 接口**：用于供电、电池充电和固件烧录。
- **复位按钮**：按下可重置设备。
- **KEY1 / KEY2 / KEY3 按钮**：使用预烧录的 SenseCraft Seeedash 固件时，KEY1 用于刷新当前页面，KEY2 用于切换到下一页，KEY3 用于切换到上一页。烧录自己的固件后，这三个按钮可由用户编程。
- **电池电源开关**：控制电池电源的接通与断开。
- **LED 指示灯**：显示电池状态。绿灯常亮表示电池正在通过 USB Type-C 充电；如果 LED 闪烁，则表示未检测到电池。
- **安装结构**：包括背部悬挂结构以及横向和纵向安装接口，提供灵活的安装方式。

该套件集成了 7.09 英寸六色电子纸显示屏、实体控制按钮、USB Type-C 接口和灵活的安装结构，为显示和管理内容提供了便捷的解决方案。

### 外壳内部

套件交付时已预先组装。如果需要接触驱动板、电池或 FPC 连接器，请按下图所示打开外壳。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/05_teardown.png" style={{width:800, height:'auto'}}/></div>

- **驱动板（EE02）**：搭载 XIAO ESP32-S3 Plus、60 针 FPC 连接器、按钮和 USB Type-C 接口。
- **电池**：3000mAh 锂聚合物电池，连接至板上的 JST 2.0mm 连接器。请注意极性：红线接 +，黑线接 -。
- **FPC 排线**：连接显示屏和驱动板。金属触点必须朝向正确的一侧，插入后必须将锁扣推回原位。

:::tip
显示屏的 FPC 排线较为脆弱。请勿通过拉拽排线将显示屏从驱动板上移开，也不要在锁扣完全闭合前通电，否则屏幕将无法显示内容。
:::

## SenseCraft Seeedash 入门指南

本节将指导您把 7.09 英寸高分辨率彩色电子纸 DIY 套件连接到 SenseCraft Seeedash 平台，以便轻松无线更新屏幕内容。

### 准备工作

开始之前，请确保您已准备好以下内容：

- 用于登录 SenseCraft Seeedash 平台的 Seeed Studio 账户（如果没有，请[在此注册](https://sensecraft.seeed.cc/hmi)）
- 2.4GHz Wi-Fi 网络（不支持 5GHz）

### 设备安装

**步骤 1. 连接 USB 线缆**
使用 USB Type-C 线缆将套件连接到计算机或 USB 电源适配器。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/06_usb_power.gif" style={{width:400, height:'auto'}}/></div>

**步骤 2. 打开电池开关**
将电池开关拨至开启位置，为套件通电。电源 LED 指示灯将亮起绿灯，屏幕将刷新并显示欢迎画面。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/07_power_on.png" style={{width:300,height:'auto'}}/></div>

**步骤 3. 进入网络配置模式**
显示欢迎画面后，屏幕将自动刷新并显示网络配置界面。这表示设备已准备好连接 Wi-Fi。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/08_net_config.png" style={{width:300,height:'auto'}}/></div>

### 网络配置

**步骤 4. 通过手机配置 Wi-Fi**
使用手机扫描屏幕上显示的二维码（或连接所示热点）。按照手机上的提示输入本地 Wi-Fi 的 SSID 和密码，将套件连接到互联网。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" style={{width:600,height:'auto'}}/></div>

**步骤 5. 获取配对码**
网络配置成功后，屏幕将再次刷新并显示唯一的**配对码**（或设备 ID）。下一步需要使用此代码。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/10_pairing_code.png" style={{width:400,height:'auto'}}/></div>

### 平台绑定与更新

**步骤 6. 在 SenseCraft Seeedash 上绑定设备**
访问 [SenseCraft Seeedash 平台](https://sensecraft.seeed.cc/hmi/device)并登录账户。进入设备管理部分，选择 "New Device"。输入电子墨水屏上显示的配对码，将设备绑定到您的账户。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" style={{width:500, height:'auto'}}/></div>

**步骤 7. 创建并推送新界面**
在 SenseCraft Seeedash 平台上，使用编辑器创建新界面（例如上传图片或设计仪表盘）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" style={{width:800, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/13_editor.png" style={{width:500, height:'auto'}}/></div>

**步骤 8. 应用图片**
完成后，点击右上角的 "Apply" 按钮，然后选择要接收图片的设备。套件将接收数据，并在 7.09 英寸屏幕上刷新显示新内容。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/14_apply.png" style={{width:800, height:'auto'}}/></div>

**步骤 9. 在设备上验证**
刷新完成后，按下 **KEY1** 强制刷新当前页面。如果界面包含多个页面，使用 **KEY2** 切换到下一页，使用 **KEY3** 切换到上一页。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/15_result.png" style={{width:300, height:'auto'}}/></div>

## Arduino 入门

:::tip
套件出厂时已安装 SenseCraft Seeedash 固件。烧录 Arduino 程序会**覆盖**该固件。如果之后想恢复使用 Seeedash，请在重新开始设计前从平台重新烧录 Seeedash 固件。
:::

### 安装 Seeed GFX2 库

:::tip
此库与 TFT 库功能相同，但与其**不兼容**。如果已安装 TFT 库或其他类似的显示库，请先将其卸载。
:::

从 GitHub 下载并安装 Seeed GFX2 库。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png"  style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>点击此处下载</button></p>
</a>
</div>

在 GitHub 页面上，点击 **Code → Download ZIP**。然后在 Arduino IDE 中，依次选择 **Sketch** -> **Include Library** -> **Add .ZIP Library**，并选择下载的 ZIP 文件。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" style={{width:500, height:'auto'}}/></div>

### 配置并烧录程序

如图所示，通过以下菜单找到示例：
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE02 → 7.09-inch ePaper Displays → 7_09_inch_Spectra6_HelloWorld

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/18_example_menu.png" style={{width:1000, height:'auto'}}/></div>

之后，依次选择 **Tools** -> **Board** -> **XIAO ESP32S3 Plus**，然后选择 **Tools** -> **Port** -> **开发板连接的端口**。

请注意，必须启用 PSRAM。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" style={{width:400, height:'auto'}}/></div>

然后点击 **Upload** 上传代码。
现在，您将在电子纸屏幕上看到显示结果！以下是 HelloWorld 示例的运行结果。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/20_helloworld.jpg" style={{width:400, height:'auto'}}/></div>

## 故障排除

**问题 1：通电后屏幕不刷新。**
*   检查电池开关是否已拨至**开启**位置。
*   确保 USB Type-C 线缆提供足够的电力，或电池电量充足。
*   按下复位按钮重启开发板，然后稍等片刻。
*   确保已在 Arduino IDE 的 Tools 菜单中启用 PSRAM。

**问题 2：Wi-Fi 配置失败。**
*   确保 Wi-Fi 网络为 2.4GHz（不支持 5GHz）。
*   检查 Wi-Fi 密码是否输入正确。
*   靠近路由器以确保信号良好。

**问题 3：屏幕显示模糊或出现残影。**
*   如果屏幕长时间未刷新或电源不稳定，可能会出现这种情况。请尝试通过 Seeedash 平台再次刷新屏幕。

**问题 4：无法在 SenseCraft Seeedash 上绑定设备或配对失败。**
*   仔细检查配对码是否输入正确（区分大小写）。
*   确保套件已通电并连接到 Wi-Fi（检查屏幕状态）。
*   确保设置期间手机和套件连接到同一个 2.4GHz Wi-Fi 网络。
*   如果设备显示离线，请按下复位按钮并重新尝试配对。

## 资源
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 原理图](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE02 电路板组件及原理图](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_SCH&PCB_261116.zip)
- **[STP]** [外壳 3D 模型](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/XIAO_ePaper_Diy_Kit_EE02_for_7.09%27%27_Spectra_6_E-Ink_asm.stp)


## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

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
