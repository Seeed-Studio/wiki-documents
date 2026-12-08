---
description: Wio Tracker L1 Pro (1W) 和 Wio Tracker L1 1W Dev Kit 简介，包括型号差异、规格、充电、连接器和引脚分配。
title: Wio Tracker L1 1W 简介
keywords:
  - Wio Tracker L1 1W
  - Wio Tracker L1 Pro (1W)
  - Wio Tracker L1 1W Dev Kit
  - Meshtastic
  - nRF52840
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg
slug: /wio_tracker_l1_1w_intro
sidebar_position: 1.1
last_update:
  date: 11/04/2026
  author: Seeed Studio
createdAt: '2026-10-09'
updatedAt: '2026-11-04'
url: https://wiki.seeedstudio.com/cn/wio_tracker_l1_1w_intro/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg" alt="Wio Tracker L1 Pro (1W) with its enclosure, display, controls, and LoRa antenna" width={600} style={{maxWidth: '100%', height: 'auto'}} /></p>

Wio Tracker L1 1W 是一款基于 Nordic nRF52840、Wio-SX1262-1W LoRa 模块和 L76KB GNSS 接收器构建的 [Meshtastic](https://meshtastic.org/) 节点。它支持离网消息传递和位置共享，具备高达 1 W 的发射能力、本地控制功能以及用于连接兼容外设的 Grove 接口。

有关固件安装、蓝牙配对和 LoRa 配置，请参阅 [Wio Tracker L1 1W 入门指南](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)。

## L1 1W 型号

:::tip
该系列包括 **Wio Tracker L1 Pro (1W)** 和 **Wio Tracker L1 1W Dev Kit**：前者是带外壳和内置 **2300 mAh 电池**的完整设备，后者是不含电池的开发套件。本指南使用 **Pro** 和 **Dev Kit** 区分这两种型号。
:::

<Tabs groupId="l1-1w-model-overview">
<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-overview.jpg" alt="Wio Tracker L1 Pro 1W product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dev-kit" label="1W 开发套件">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-overview.jpg" alt="Wio Tracker L1 1W Dev Kit product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

### 版本对比 {#model-comparison}

| 项目 | Wio Tracker L1 Pro (1W) | Wio Tracker L1 1W Dev Kit |
| --- | --- | --- |
| SKU | 100069265 | 100098816 |
| 形态 | 带外壳的完整设备 | 开发板套件 |
| LoRa 硬件 | Wio-SX1262-1W | Wio-SX1262-1W |
| 发射能力 | 高达 1 W（30 dBm） | 高达 1 W（30 dBm） |
| 处理器 | nRF52840 | nRF52840 |
| GNSS | L76KB | L76KB |
| 随附电池 | 内置 2300 mAh 电池 | 不含电池 |
| USB 供电 | 稳压 5 V 电源 | 无电池运行且发射功率为 1 W 时，需要能够提供至少 2 A 电流的稳压 5 V 电源 |
| 电池供电 | 使用随附电池 | 需要能够提供 2.5–5 A 电流的兼容电池为设备供电 |
| 典型用途 | 便携式消息传递和位置共享 | 定制安装和外部供电节点 |

1 W 额定值表示射频输出能力。实际输出取决于固件设置、电源和地区要求，并不保证特定的通信距离。

## 概述

### 特性

- **1 W LoRa 无线电：**专用 Wio-SX1262-1W 模块提供高达 30 dBm 的射频输出。请根据所在地区和天线安装情况配置工作区域和发射功率。

- **集成定位功能：**L76KB GNSS 接收器提供用于位置共享的位置信息，并配有独立的 GNSS 天线连接接口。

- **电池供电或外部供电运行：**可选择内置 2300 mAh 电池的 Pro，或选择使用外部电源或兼容电池的 Dev Kit。

- **USB-C 和太阳能充电输入：**BQ25616 充电电路可通过 USB 或太阳能输入端接收电源。独立的硬件开关可启用或禁用电池充电。

- **本地控制和声音：**支持按压的四向摇杆、菜单按钮、复位按钮和 PWM 控制的蜂鸣器支持设备端交互。

- **外设扩展：**Grove 连接器为兼容配件提供两条信号线和标称 5 V 电源。I2C OLED 接口和 SWD 信号支持显示屏集成和开发。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-banner.jpg" alt="Wio-SX1262-1W LoRa module overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

### 规格 {#specifications}

以下电路详情适用于 v1.2 硬件。使用连接器和引脚参考信息时，请检查开发板上标注的版本。

<table>
  <thead>
    <tr>
      <th scope="col">项目</th>
      <th scope="col">规格</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>处理器</td>
      <td>Nordic nRF52840<br />带 FPU 的 Arm Cortex-M4，最高 64 MHz</td>
    </tr>
    <tr>
      <td>片上存储器</td>
      <td>1 MB 内部闪存和 256 KB RAM</td>
    </tr>
    <tr>
      <td>外部闪存</td>
      <td>P25Q16SH-UXH-IR，16 Mbit（2 MB），QSPI</td>
    </tr>
    <tr>
      <td rowSpan={2}>无线通信</td>
      <td>LoRa：Wio-SX1262-1W 模块，SPI 接口，发射能力高达 1 W（30 dBm）</td>
    </tr>
    <tr>
      <td>通过 nRF52840 实现 Bluetooth LE</td>
    </tr>
    <tr>
      <td>GNSS</td>
      <td>Quectel L76KB，UART 接口</td>
    </tr>
    <tr>
      <td rowSpan={3}>接口</td>
      <td>OLED：带 I2C 信号的 30 触点 FPC 接口</td>
    </tr>
    <tr>
      <td>Grove：4 针、2.0 mm 间距连接器，两条信号线和标称 5 V 电源<br />升压电路最大输出：200 mA</td>
    </tr>
    <tr>
      <td>SWD：SWDIO、SWCLK、复位、3.3 V 参考电压和接地信号</td>
    </tr>
    <tr>
      <td>蜂鸣器</td>
      <td>PWM 控制的蜂鸣器</td>
    </tr>
    <tr>
      <td>用户控制</td>
      <td>电源开关、充电使能开关、菜单按钮、复位按钮和支持按压的四向摇杆</td>
    </tr>
    <tr>
      <td>电池</td>
      <td>Pro：内置 2300 mAh 电池<br />Dev Kit：不含电池；使用电池供电时，需要能够提供 2.5–5 A 电流的兼容电池</td>
    </tr>
    <tr>
      <td rowSpan={3}>电源输入</td>
      <td>USB Type-C：5 V<br />Dev Kit 无电池运行且发射功率为 1 W 时，请使用能够提供至少 2 A 电流的电源</td>
    </tr>
    <tr>
      <td>太阳能连接器：J1，A2001WF-02A，2 针</td>
    </tr>
    <tr>
      <td>电池连接器：J2，XH-2A-WT，2 针，2.5 mm 间距</td>
    </tr>
    <tr>
      <td rowSpan={4}>充电</td>
      <td>电池充电芯片：BQ25616</td>
    </tr>
    <tr>
      <td>充电调节电压：4.2 V</td>
    </tr>
    <tr>
      <td>设定充电电流：约 1.2 A，由 560 Ω ICHG 电阻设定</td>
    </tr>
    <tr>
      <td>设定充电器输入电流限制：约 2 A，由 240 Ω ILIM 电阻设定</td>
    </tr>
    <tr>
      <td rowSpan={2}>电源开关</td>
      <td>充电使能开关：SW3 控制充电芯片的 CE 引脚</td>
    </tr>
    <tr>
      <td>主电源开关：SW1 控制设备电路的供电</td>
    </tr>
  </tbody>
</table>

#### 供电与充电

充电电流是电路设置值，并非电池容量，也不是整个充电周期内的恒定电流。运行时间取决于发射活动、GNSS 使用情况、显示设置、外设和安装的固件。

#### 使用电池为 Dev Kit 供电

1. 连接电池前，请断开外部电源并关闭设备。
2. 使用额定充电电压为 4.2 V 且适合设定充电电流的兼容单节可充电锂离子电池。使用电池供电时，电池必须能够提供 2.5–5 A 的电流。检查 2.5 mm 连接器及其极性：J2 的引脚 1 为电池正极，引脚 2 为接地。
3. 将 `CHARGE` 开关拨至 `ON`。
4. 连接稳压 5 V USB 电源为电池充电。

`CHARGE` 开关独立于主电源开关。禁用充电时，USB 输入和太阳能输入均不会为电池充电。使用太阳能时，请选择电压和极性符合 1W 硬件输入要求的太阳能板。

有关开关示意图，请参阅[在 Dev Kit 上启用电池充电](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#activate-battery-charging-on-wio-tracker-l1-1w-dev-kit)。

### 硬件概览

**开发板——正面和背面**

<Tabs groupId="l1-1w-board-photos">
<TabItem value="front" label="正面" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front.jpg" alt="Dev Kit front view with OLED display and controls" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="back" label="背面">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back.jpg" alt="Dev Kit back view with LoRa and GNSS modules" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dimensions" label="尺寸">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-dimensions.jpg" alt="Dev Kit board dimensions" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

<details>
<summary>更多开发板视图</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front-angle.jpg" alt="Dev Kit front at an angle, showing the display and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back-angle.jpg" alt="Dev Kit back at an angle, showing modules and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

**连接器和控制部件标识**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back, showing the OLED display, reset and menu buttons, joystick, power and charging switches, status LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### 控件和连接器

| 组件 | 功能 |
| --- | --- |
| 主电源开关，SW1 | 开启或关闭设备电路 |
| 充电使能开关，SW3 | 启用或禁用电池充电 |
| 摇杆，SW2 | 提供上、下、左、右和按压输入，用于导航 |
| 菜单按钮，K1 | 菜单输入；其操作由固件定义 |
| 复位按钮，K2 | 复位 MCU；进入 DFU 模式的操作方式由已安装的引导加载程序决定 |
| USB-C，USB1 | 提供 USB 电源和用于固件更新的数据连接 |
| 电池连接器，J2 | 连接电池 |
| 太阳能连接器，J1 | 连接太阳能输入 |
| Grove 连接器，J3 | 提供外设信号、5 V 电源和接地 |
| OLED 连接器，J7 | 连接显示屏 FPC |

**系统和电源框图**

选择您的型号以查看其系统框图。点击框图可打开原尺寸图片。

<Tabs groupId="l1-1w-hardware-model">

<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" alt="Wio Tracker L1 Pro 1W system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the Pro assembly without SW3" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>

<TabItem value="dev-kit" label="1W 开发套件">

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" alt="Wio Tracker L1 1W development board system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the SW3 charging switch" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>
</Tabs>

:::note 接线参考
这些系统框图中的部分 GPIO 标注与下方列出的 v1.2 原理图引脚分配不同。GPIO 接线请参考[引脚列表](#引脚列表)，电气额定值请参考[规格](#规格)表。Pro 框图展示的是不带 SW3 的组件；开发套件框图包含充电开关。
:::

**开发套件电源框图**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/power-block.svg" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/power-block.svg" alt="Wio Tracker L1 1W v1.2 power diagram: USB-C and solar inputs feed the BQ25616 charger, with 4.2 V battery charging at approximately 1.2 A, a main power switch, 3.3 V supplies, and a switched 5 V Grove boost rated at 200 mA maximum" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### 天线

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-whip-antenna.jpg" alt="Wio Tracker L1 Pro 1W whip antenna" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

发射前，请连接与工作频段匹配的 LoRa 天线。以 1 W 功率工作时，天线必须支持至少 1 W 的射频输入功率。请勿混淆 GNSS 和 LoRa 天线连接。

GNSS 在户外天空无遮挡时接收效果最佳。LoRa 通信距离取决于天线位置、地形、障碍物、干扰和调制解调器设置。

<details>
<summary>户外通信距离测试参考</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-range-test.jpg" alt="Wio Tracker L1 Pro 1W outdoor range test map" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

图示结果仅供测试参考；通信距离会随安装和工作条件而变化。

</details>

#### 显示屏和 Grove 扩展

设备提供 I2C OLED 接口。请使用 FPC 引脚排列正确且控制器受已安装固件支持的显示屏；仅凭连接器形状无法确定兼容性。连接或断开显示屏前请先关闭电源。

Grove 连接器通过可开关的升压电路提供约 5 V 电压。请检查外设的电压、电流和信号要求，并确保其负载不超过可用电源的额定值。在固件中启用相应的外设或遥测支持。设置指南请参阅[传感器连接](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#sensor-connection)。

## 引脚列表

这些分配适用于 Wio Tracker L1 Pro (1W) v1.2 PCB。`P0.30` 等名称是 nRF52840 GPIO 标识符，而不是连接器引脚编号。

### 无线电、GNSS 和外设

| 功能 | 原理图信号 | nRF52840 GPIO |
| --- | --- | --- |
| LoRa SPI 时钟 | `LoRa_SCK` | P0.30 |
| LoRa SPI 数据输出 | `LoRa_MOSI` | P0.29 |
| LoRa SPI 数据输入 | `LoRa_MISO` | P0.02 |
| LoRa 片选 | `LoRa_CS` | P1.15 |
| LoRa 中断 | `LoRa_DIO1` | P0.07 |
| LoRa 忙状态 | `LoRa_BUSY` | P1.10 |
| LoRa 复位 | `LoRa_RST` | P1.07 |
| LoRa 电源使能 | `Lora_PWR_EN` | P0.14 |
| LoRa 检测器输入 | `LoRa_VDET` | P0.31 |
| GNSS UART 接收 | `nRF_GNSS_RX` | P0.26 |
| GNSS UART 发送 | `nRF_GNSS_TX` | P0.27 |
| GNSS 唤醒 | `nRF_GNSS_WAKEUP` | P1.09 |
| GNSS 复位控制 | `nRF_GNSS_RESET` | P1.06 |
| OLED I2C 时钟 | `OLED_I2C_SCL` | P0.05 |
| OLED I2C 数据 | `OLED_I2C_SDA` | P0.06 |
| Grove 信号 0 | `Grove_D0` | P1.11 |
| Grove 信号 1 | `Grove_D1` | P1.14 |
| Grove 升压使能 | `Boost EN` | P0.13 |
| 蜂鸣器 | `BUZ_PWM` | P1.00 |
| 电池电压 | `BAT_ADC` | P0.03 |
| 电池测量使能 | `BAT_ADC_CTR` | P0.04 |
| 充电状态输入 | `nRF_Sig_Charge_State` | P1.13 |
| 网状网络 LED | `Mesh_LED` | P1.01 |

### 按钮和外部闪存

| 功能 | nRF52840 GPIO |
| --- | --- |
| 菜单按钮 | P0.08 |
| 复位 | P0.18 |
| 摇杆左 / 下 | P0.11 / P0.12 |
| 摇杆上 / 右 / 按压 | P1.04 / P1.03 / P1.05 |
| QSPI 时钟 / 片选 | P0.20 / P0.25 |
| QSPI IO0 / IO1 | P0.19 / P0.23 |
| QSPI IO2 / IO3 | P0.21 / P0.22 |

## 固件兼容性

请使用明确为 Wio Tracker L1 1W 硬件提供的固件。1W 设计采用专用无线电模块和软件控制的 LoRa 电源轨，因此选择固件时必须与开发板匹配，而不能仅依据 L1 产品系列名称。

[入门指南](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)介绍了固件安装和蓝牙设置。其中的[引导加载程序恢复说明](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#device-bricked--bootloader-installation)遵循官方 L1 工作流程，并提供 Windows、macOS 和 Linux 选项卡，介绍工具安装、串口检测和烧录。烧录 1W 设备前，请阅读固件包兼容性说明。

## 文档

- [Wio Tracker L1 1W 功耗和电池续航时间计算器（.xlsx）](https://files.seeedstudio.com/wiki/1W/Wio_Tracker_L1_1W_Battery_Life_Hours.xlsx)

下载电子表格并编辑蓝色单元格，即可计算以小时为单位的预计电池续航时间。

## 资源

<details>
<summary>Wio-SX1262-1W 模块参考资料</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-poster.jpg" alt="Wio-SX1262-1W module product poster" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

- [Wio Tracker L1 1W 入门指南](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)
- [Meshtastic LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)
- [各国家和地区的 LoRa 区域设置](https://meshtastic.org/docs/configuration/region-by-country/)
- [Seeed Studio 技术论坛](https://forum.seeedstudio.com/)

## 技术支持与产品讨论

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
