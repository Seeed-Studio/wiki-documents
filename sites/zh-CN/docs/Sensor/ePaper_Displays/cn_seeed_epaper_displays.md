---
description: Seeed Studio 电子纸显示产品矩阵的完整概览，涵盖集成式 reTerminal E 系列终端、驱动板、DIY 套件及其应用框架。
title: Seeed 电子纸显示屏
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png
slug: /seeed_epaper_displays
sidebar_position: 1
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-04-28'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/cn/seeed_epaper_displays/
---

# Seeed 电子纸显示屏——产品矩阵概览

## 简介

电子纸仅在显示内容变化时耗电，因此是**常显信息面板**的理想显示技术，适用于数字标牌、智能家居仪表盘、电子货架标签、会议室信息板、相框等场景。

Seeed Studio 提供端到端的电子纸产品组合，分为三条产品线：

1. **reTerminal E 系列**——高度集成、开箱即用的电子纸终端（只需通电即可）。
2. **驱动板 / 扩展板**——将 MCU 与通用或大尺寸电子纸屏幕搭配，打造自己的产品。
3. **DIY 套件和裸屏**——专为创客社区设计，针对 TRMNL 或 XIAO 等特定平台进行了优化。

这三条产品线共享**同一软件生态系统**：SenseCraft Seeedash（无代码）、Home Assistant / ESPHome、TRMNL、Arduino / ESP-IDF / PlatformIO、Zephyr，以及 SquareLine Vision、EEZ Studio 和 Lopaka 等可视化界面工具。选择一个硬件系列后，其余工具链保持不变。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

## 按产品形态选择

如果不确定从何入手，请参考以下选型表：

<div class="table-center">
  <table align="center">
    <tr>
      <th>我想要……</th>
      <th>推荐产品线</th>
      <th>推荐理由</th>
    </tr>
    <tr>
      <td>开箱通电即可使用电子纸仪表盘，无需焊接或额外布线</td>
      <td><a href="https://wiki.seeedstudio.com/cn/reterminal_e10xx_main_page" target="_blank" rel="noopener noreferrer"><strong>reTerminal E 系列 →</strong></a></td>
      <td>集成电池、外壳、温湿度传感器、蜂鸣器、按键和 Wi-Fi。出厂预装 SenseCraft Seeedash 固件。</td>
    </tr>
    <tr>
      <td>将现有电子纸屏幕（24 针、50 针、13.3 英寸、10.3 英寸等）与 MCU 和电池搭配使用</td>
      <td><a href="https://wiki.seeedstudio.com/cn/xiao_epaper_display_board_overview" target="_blank" rel="noopener noreferrer"><strong>驱动板 / 扩展板系列 →</strong></a></td>
      <td>驱动板（适用于 ESP32-S3 的 EE0x 和适用于 nRF52840 的 EN0x）提供 JST 电池连接器、充电 IC、复位按钮和用户按键。</td>
    </tr>
    <tr>
      <td>使用适合创客的 DIY 套件构建兼容 TRMNL 的仪表盘</td>
      <td><a href="https://wiki.seeedstudio.com/cn/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer"><strong>TRMNL 7.5 英寸（OG）DIY 套件 →</strong></a></td>
      <td>针对 TRMNL 平台预先调校；也支持 ESPHome 和 Arduino。</td>
    </tr>
    <tr>
      <td>将 7.5 英寸电子纸屏幕直接连接到 Seeed Studio XIAO 模块</td>
      <td><a href="https://wiki.seeedstudio.com/cn/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer"><strong>XIAO 7.5 英寸电子纸屏幕 →</strong></a></td>
      <td>裸屏加转接板，可连接任何 XIAO 开发板；占用空间极小。</td>
    </tr>
  </table>
</div>

## reTerminal E 系列——集成式电子纸终端

四款基于 ESP32-S3 的终端采用同系列外壳、相同的软件栈和电池设计。它们的区别在于屏幕尺寸、彩色或单色显示、触控功能和电池续航时间。

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
      <th>reTerminal E1003</th>
      <th>reTerminal E1004</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/24.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/25.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/2-reTerminal-E1003-Epaper-Display.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/2-reterminal-e1004-epaper-display.jpg" style={{width:240, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center"><strong>7.5 英寸单色</strong><br/>4 级灰度<br/>约 3 个月续航</td>
      <td align="center"><strong>7.3 英寸全彩</strong><br/>E Ink Spectra 6<br/>约 3 个月续航</td>
      <td align="center"><strong>10.3 英寸单色</strong><br/>16 级灰度 + 触控<br/>约 6 个月续航</td>
      <td align="center"><strong>13.3 英寸全彩</strong><br/>E Ink Spectra 6<br/>约 6 个月续航</td>
    </tr>
    <tr>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1001" target="_blank" rel="noopener noreferrer"><strong>E1001 Wiki →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1002" target="_blank" rel="noopener noreferrer"><strong>E1002 Wiki →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1003" target="_blank" rel="noopener noreferrer"><strong>E1003 Wiki →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_reterminal_e1004" target="_blank" rel="noopener noreferrer"><strong>E1004 Wiki →</strong></a></td>
    </tr>
  </table>
</div>

:::tip
如需并排比较规格（分辨率、刷新时间、局部刷新支持、认证、建议零售价等）以及查看详细的软件支持矩阵，请访问专门的 **[reTerminal E 系列概览](https://wiki.seeedstudio.com/cn/reterminal_e10xx_main_page)**。
:::

## 驱动板 / 扩展板系列——自备屏幕

如果您已有（或希望单独采购）24 针、50 针、10.3 英寸或 13.3 英寸电子纸屏幕，驱动板系列可提供配套电子电路，包括电池管理、按键、充电 IC 和 MCU。

### ESP32-S3 驱动板（Wi-Fi / BLE、SenseCraft Seeedash）

<div class="table-center">
  <table align="center">
    <tr>
      <th>开发板</th>
      <th>适用屏幕</th>
      <th>主要特点</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EE02</strong></td>
      <td align="center">13.3 英寸 Spectra 6</td>
      <td>专用大尺寸彩色驱动板；Wi-Fi + BLE；适合数字标牌。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_ee02" target="_blank" rel="noopener noreferrer">EE02 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE03</strong></td>
      <td align="center">10.3 英寸单色（高速刷新）</td>
      <td>内置 T-CON 时序控制；板载 SHT40 用于波形补偿；搭载 XIAO ESP32-S3 Plus。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_ee03" target="_blank" rel="noopener noreferrer">EE03 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE04</strong></td>
      <td align="center">24 针 / 50 针通用</td>
      <td>可通过跳线选择引脚布局；兼容大多数市售小尺寸电子纸屏幕。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/epaper_ee04" target="_blank" rel="noopener noreferrer">EE04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE05</strong></td>
      <td align="center">24 针通用（最新款）</td>
      <td>EE04 的更新布局版本；采用相同的 XIAO ESP32-S3 基础平台，支持最新固件。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/epaper_ee05" target="_blank" rel="noopener noreferrer">EE05 →</a></td>
    </tr>
  </table>
</div>

### nRF52840 驱动板（BLE / NFC、超低功耗）

<div class="table-center">
  <table align="center">
    <tr>
      <th>开发板</th>
      <th>适用屏幕</th>
      <th>主要特点</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EN04</strong></td>
      <td align="center">24 针 / 50 针通用</td>
      <td>低功耗蓝牙 + NFC；XIAO nRF52840 Plus；适合电子货架标签和离线标签。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/epaper_EN04" target="_blank" rel="noopener noreferrer">EN04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EN05</strong></td>
      <td align="center">24 针通用（最新款）</td>
      <td>EN04 的更新布局版本；采用相同的 nRF52840 基础平台，支持最新固件。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/epaper_en05" target="_blank" rel="noopener noreferrer">EN05 →</a></td>
    </tr>
  </table>
</div>

### 专为 XIAO 模块设计的开发板

<div class="table-center">
  <table align="center">
    <tr>
      <th>开发板</th>
      <th>说明</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>XIAO 电子墨水扩展板 v2</strong></td>
      <td>适用于任何 XIAO 模块的即插即用扩展板；支持常见的小尺寸电子纸屏幕。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/xiao_eink_expansion_board_v2" target="_blank" rel="noopener noreferrer">v2 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>XIAO 电子纸转接板</strong></td>
      <td>用于连接 XIAO 和电子纸的初代转接板；文档完善，支持 OpenEpaperLink（OEPL）。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/XIAO-eInk-Expansion-Board" target="_blank" rel="noopener noreferrer">转接板 →</a></td>
    </tr>
  </table>
</div>

:::tip
您还可以查看汇总的 **[电子纸驱动板概览](https://wiki.seeedstudio.com/cn/xiao_epaper_display_board_overview)**，其中并排列出了各款开发板的功能。
:::

## DIY 套件和裸屏

对于喜欢自行组装所有部件的创客，有三种灵活的选择：

<div class="table-center">
  <table align="center">
    <tr>
      <th>产品</th>
      <th>包装内容 / 产品说明</th>
      <th>最适合</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td><strong>TRMNL 7.5 英寸 (OG) DIY 套件</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/head.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>7.5 英寸单色电子纸 + ESP32 驱动板 + 亚克力支架。已针对 TRMNL 云平台预先调校；也可运行 ESPHome 和 Arduino。</td>
      <td>以最低的物料清单成本，最快构建 TRMNL 风格的仪表盘。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer">TRMNL 套件 →</a></td>
    </tr>
    <tr>
      <td><strong>7.09 英寸高分辨率彩色电子纸 DIY 套件</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>7.09 英寸 Spectra™ 6 六色电子纸（1200×1600，282 PPI）+ XIAO 电子纸显示驱动板 EE02（ESP32-S3）。预装外壳、3000mAh 电池和天线；出厂时已烧录 SenseCraft Seeedash 固件。</td>
      <td>开箱即用的高分辨率彩色仪表盘和相框，无需编程。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit" target="_blank" rel="noopener noreferrer">7.09 英寸套件 →</a></td>
    </tr>
    <tr>
      <td><strong>XIAO 7.5 英寸电子纸屏幕</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/100.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>7.5 英寸电子纸裸屏，配有可直接连接至 XIAO 模块封装的 FPC 连接器。</td>
      <td>适合已有 XIAO 并希望添加屏幕的紧凑型低成本项目。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/cn/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer">XIAO 屏幕 →</a></td>
    </tr>
  </table>
</div>

## 软件生态系统概览

所有 Seeed 电子纸产品都融入同一个软件生态系统。选择适合您技能水平的工作流程，也可以灵活组合使用：

<div class="table-center">
  <table align="center">
    <tr>
      <th>工具 / 平台</th>
      <th>类型</th>
      <th>功能</th>
      <th>兼容产品</th>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/sensecraft_hmi_overview" target="_blank" rel="noopener noreferrer"><strong>SenseCraft Seeedash</strong></a></td>
      <td align="center">无代码（云端）</td>
      <td>AI 生成器、图库、画布、RSS / 网页内容、OTA 部署。reTerminal E 系列的默认固件。</td>
      <td>reTerminal E1001 / E1002 / E1003 / E1004 · EE02 · EE03 · EE04 · EE05</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/epaper_work_with_esphome" target="_blank" rel="noopener noreferrer"><strong>ESPHome / Home Assistant</strong></a></td>
      <td align="center">基于 YAML</td>
      <td>原生集成 Home Assistant；使用 YAML 以声明式方式构建仪表盘。</td>
      <td>reTerminal E1001 / E1002 / E1004 · EE04 · TRMNL DIY 套件 · XIAO 7.5 英寸屏幕</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/reterminal_e10xx_trmnl" target="_blank" rel="noopener noreferrer"><strong>TRMNL</strong></a></td>
      <td align="center">云端仪表盘</td>
      <td>由插件驱动的仪表盘（日历、新闻、天气、金融、自定义数据）。</td>
      <td>reTerminal E1001 · E1002（单色模式）· TRMNL 7.5 英寸 DIY 套件 · XIAO 7.5 英寸屏幕</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_arduino" target="_blank" rel="noopener noreferrer"><strong>Arduino / PlatformIO / ESP-IDF</strong></a></td>
      <td align="center">代码（C/C++）</td>
      <td>完全通过编程控制：GPIO、传感器、网络、自定义渲染。</td>
      <td>所有 ESP32-S3 产品（E1001–E1004、EE02–EE05、TRMNL 套件、XIAO 屏幕）</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/epaper_work_with_zephyr" target="_blank" rel="noopener noreferrer"><strong>Zephyr RTOS</strong></a></td>
      <td align="center">RTOS</td>
      <td>上游 Zephyr 开发板工作流程，涵盖 west、设备树、内核服务、驱动程序、烧录和调试。</td>
      <td>reTerminal E1001 / E1002 / E1003</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_squareline_vision" target="_blank" rel="noopener noreferrer"><strong>SquareLine Vision</strong></a></td>
      <td align="center">可视化 UI 设计</td>
      <td>在浏览器中通过拖放设计 LVGL UI，然后导出可直接编译的代码。</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_eezstudio" target="_blank" rel="noopener noreferrer"><strong>EEZ Studio</strong></a></td>
      <td align="center">可视化 UI 设计</td>
      <td>可视化设计 HMI 界面，并通过 Arduino IDE 部署。</td>
      <td>reTerminal E1001 / E1002 · EE04</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_lopaka" target="_blank" rel="noopener noreferrer"><strong>Lopaka</strong></a></td>
      <td align="center">可视化 UI 设计</td>
      <td>基于网页的绘图工具，可导出适用于单色和彩色电子纸布局的代码。</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/cn/EN04_opendisplay" target="_blank" rel="noopener noreferrer"><strong>OpenEPaperLink / OpenDisplay</strong></a></td>
      <td align="center">开源固件（BLE）</td>
      <td>由 BLE 驱动的开源电子纸固件。OpenDisplay 开箱即支持 EN04；OEPL Config Builder 适用于扩展板 + XIAO nRF52840 DIY 方案。</td>
      <td>EN04 · XIAO 电子纸扩展板</td>
    </tr>
  </table>
</div>

## 应用教程索引

以下每篇教程都完整介绍了一个平台的使用流程：

### 智能家居与仪表盘框架

- [使用 ESPHome](https://wiki.seeedstudio.com/cn/epaper_work_with_esphome) — 主要参考：烧录方式、通用 YAML 框架、Home Assistant 集成。各产品的 cookbooks：[reTerminal E（基础）](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_esphome)、[reTerminal E（进阶）](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_esphome_advanced)、[EE04](https://wiki.seeedstudio.com/cn/EE04_with_esphome_advanced)、[XIAO 7.5 英寸屏幕](https://wiki.seeedstudio.com/cn/xiao_075inch_epaper_panel_esphome)、[TRMNL DIY 套件](https://wiki.seeedstudio.com/cn/ogdiy_kit_works_with_esphome)。
- [使用 TRMNL](https://wiki.seeedstudio.com/cn/reterminal_e10xx_trmnl) — 通过 TRMNL 云平台部署电子墨水屏仪表盘。一篇文章现已涵盖 reTerminal E1001/E1002、TRMNL DIY 套件和 XIAO 7.5 英寸电子纸屏幕——在选项卡中选择您的硬件即可。

### 无代码 / 可视化 UI 设计工具

- [使用 SenseCraft Seeedash](https://wiki.seeedstudio.com/cn/EE04_with_hmi) — Seeed 的无代码可视化界面平台；涵盖 reTerminal E 系列和 EE0x 驱动板。
- [使用 SquareLine Vision](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_squareline_vision)
- [使用 EEZ Studio](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_eezstudio) — 适用于 reTerminal E 系列和 EE04 的统一 LVGL 工作流程。
- [使用 Lopaka](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_lopaka)

### 基于代码的开发

- [使用 Arduino](https://wiki.seeedstudio.com/cn/epaper_work_with_arduino) — 主要参考：IDE 设置、`Seeed_GFX` 库、`driver.h` 生成。各产品的 cookbooks：reTerminal E 系列 — [电子纸显示屏](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_arduino)和[板载外设](https://wiki.seeedstudio.com/cn/reterminal_e10xx_with_arduino_peripherals)、[TRMNL DIY 套件](https://wiki.seeedstudio.com/cn/ogdiy_kit_works_with_arduino)、[XIAO 7.5 英寸屏幕](https://wiki.seeedstudio.com/cn/xiao_075inch_epaper_panel_arduino)。
- [使用 PlatformIO](https://wiki.seeedstudio.com/cn/epaper_work_with_platformio) — 主要参考：VS Code 设置、`platformio.ini` 配置、`Seeed_GFX` 设置以及各产品的 PlatformIO 环境选择。产品专用 cookbook：[EE04 / EE0x PlatformIO](https://wiki.seeedstudio.com/cn/ee04_with_platformio)。
- [使用 Zephyr](https://wiki.seeedstudio.com/cn/epaper_work_with_zephyr) — reTerminal E1001、E1002 和 E1003 的 Zephyr RTOS 支持入口页面，包含 Zephyr 官方开发板文档链接和开发板目标。

### 开源 ESL / OEPL

- [使用 OpenEPaperLink / OpenDisplay](https://wiki.seeedstudio.com/cn/EN04_opendisplay) — 一篇文章涵盖 EN04 BLE 套件和电子纸扩展板 + XIAO nRF52840 DIY 方案。

## 资源

- [SenseCraft Seeedash 文档](https://wiki.seeedstudio.com/cn/sensecraft_hmi_overview/)
- [ESP32-S3 数据手册](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [XIAO 系列概览](https://wiki.seeedstudio.com/cn/xiao_topic_page/)
- [Seeed Studio 电子纸产品商店](https://www.seeedstudio.com/catalogsearch/result/?q=epaper)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
