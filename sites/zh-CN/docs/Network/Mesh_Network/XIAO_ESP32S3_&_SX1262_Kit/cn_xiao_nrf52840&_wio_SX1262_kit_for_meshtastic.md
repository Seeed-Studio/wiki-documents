---
description: 基于 XIAO nRF52840 和 Wio-SX1262 套件的 Meshtastic
title: XIAO nRF52840 和 Wio-SX1262 套件入门指南
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-kit.webp
slug: /xiao_nrf52840&_wio_SX1262_kit_for_meshtastic
sidebar_position: 2
sku: 102010710
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2025-03-13'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/cn/xiao_nrf52840&_wio_SX1262_kit_for_meshtastic/
---


<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/3/-/3-102010710-nrf52840_wio-sx1262-kit_1.jpg" alt="pir" width={800} height="auto" /></p>

该套件结合了 XIAO nRF52840 和 Wio-SX1262，支持 BLE 5.0、Thread、Zigbee 和 LoRa（862-930MHz），且功耗低。它可应用于 [Meshtastic®](https://meshtastic.org/)、传感器网络、环境监测、资产追踪、教育和创新等多个领域。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## 概述

### 特性

- **多功能微控制器**：搭载带 FPU 的 Nordic nRF52840 芯片，运行频率最高可达 64 MHz，配备多个开发接口，支持 Arduino / CircuitPython / Micropython
- **强大的 LoRa 性能**：基于 Semtech SX1262 实现远距离 LoRa 通信，支持 868/915 MHz 频段。
- **双模无线通信（BLE + LoRa）**：同时支持蓝牙和 LoRa 双模式，实现跨域互联。
- 组装后尺寸仅为 **21 mm × 17 mm × 22 mm**，结合板载 BLE 天线和外置 IPEX LoRa 天线（套件包含 FPC 天线）。

### 规格

| **产品** | **规格** |  
| :- | :- |  
| [XIAO nRF52840](https://www.seeedstudio.com/Seeed-XIAO-BLE-nRF52840-p-5201.html) | **MCU：** Nordic nRF52840  <br /> **内核：** 带 FPU 的 ARM® Cortex®-M4，最高 64 MHz |  
| [Wio-SX1262](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) | **LoRa 模块：** Semtech SX1262  <br /> **频率：** 862&#126;930MHz |  
| **无线通信** | 蓝牙 5.0 / NFC |  
| **接口** | **XIAO nRF52840：**  <br /> - 1 个 UART、1 个 I²C、1 个 SPI（连接至 SX1262）  <br /> - 1 个 NFC、1 个 SWD、11 个 GPIO（PWM）  <br /> - 6 个 ADC  <br /> **Wio-SX1262：**  <br />  - 1 个 SPI（连接至 XIAO nRF52840） |  
| **电源** | **输入电压：**  <br /> - Type-C：5V  <br /> - 电池（BAT）：标称电压 3.7V 的锂离子电池（充满电时为 4.2V）  <br /> **电池充电电流：** 50mA / 100mA  <br /> **待机功耗：** &lt;5µA（XIAO nRF52840 开发板深度睡眠时；整个套件运行 Meshtastic 时的功耗有所不同，详见[产品页面](https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html)上的功耗计算表）。 |  
| **工作温度** | -40°C &#126; 65°C |  
| **尺寸** | 21 x 17.8 mm（XIAO PCB 占位尺寸）；组装堆叠后：21 x 17 x 22 mm |  

### 引脚图

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf52" target="_blank" rel="noopener noreferrer">探索交互式引脚图</a>
</div>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/imageXIAO_nRF52840-2.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_Wio-SX1262_-1.png" alt="pir" width={800} height="auto" /></p>

## 入门指南

XIAO nRF52840 和 Wio-SX1262 套件预烧录了 Meshtastic 固件，让您能够快速上手。

首次使用前，请将随附的 IPEX FPC LoRa 天线连接到 Wio-SX1262 的 IPEX 接口。未连接天线时请勿发射信号。

### 烧录固件

:::caution note
此套件不支持 OTA（空中下载）更新。请通过 UF2 拖放方式或 Meshtastic 网页烧录工具更新固件。
:::

**视频教程：**

<div class="video-container">
<iframe width="100%" height="500" src="https://www.youtube.com/embed/li6DTOeXK3M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

参考视频：nRF52 DFU 烧录流程（以 SenseCAP T1000-E 为例演示）；进入 DFU 模式和拖放 UF2 文件的步骤同样适用于此套件。

访问 [Meshtastic 网页烧录工具](https://flasher.meshtastic.org/)。

将套件连接到电脑，依次选择设备 `Seeed` → `Seeed XIAO nRF52840 Kit`，选择最新固件，然后点击 `Flash`。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-device.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/filw-flash.png" alt="pir" width={800} height="auto" /></p>

点击 `Enter DFU Mode` 并选择名为 `XIAO-xxx` 的串口；随后会出现一个名为 `XIAO-xxx` 的 USB 驱动器（UF2 引导加载程序）。在烧录工具中点击 `Download UF2` 保存固件文件，然后将 .uf2 文件拖到 `XIAO-xxx` 驱动器中；复制完成后设备会重启。如果驱动器未出现，请双击 RST 按钮进入 DFU 模式（旧版引导加载程序需要此操作）。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

如果设备无法启动，请双击 RST 挂载 `XIAO-xxx` UF2 驱动器，然后拖入新的 .uf2 文件进行恢复。

### 查看节点名称

访问 [Meshtastic 烧录工具](https://flasher.meshtastic.org/)并打开 `Serial Monitor`，搜索 `nodenum` 以查找对应的节点 ID。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/device-name3.png" alt="pir" width={800} height="auto" /></p>

:::tip
节点编号的最后四位是应用中设备名称的后缀（例如，节点编号 0x9e20d02c → Meshtastic_d02c）。
:::

### 连接电池

请使用带保护电路的合格 3.7 V 锂离子电池。焊接时，靠近 USB 接口的焊盘为负极，远离 USB 接口的焊盘为正极。可通过 P0.13 选择 50 mA / 100 mA 的充电电流（参见 [XIAO nRF52840 Wiki](https://wiki.seeedstudio.com/cn/XIAO_BLE/)）。

### 通过应用连接

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS 应用">

- 在蓝牙面板中选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">

- 点击 `+` 并选择目标设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- 输入配对码（默认配对码为 `123456`），然后点击 `OK` 连接设备。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### 配置参数

要开始通过网状网络通信，必须设置所在地区。此设置决定设备使用的频率范围，应根据您所在的地区进行设置。

<Tabs>
<TabItem value="ios" label="iOS 应用">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android 应用">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**地区列表**

|**地区代码**|**说明**|**频率范围（MHz）**|**占空比（%）**|**功率限制（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未设置|不适用|不适用|不适用|
|US|美国|902.0 - 928.0|100|30|
|EU_868|欧盟 868MHz|869.4 - 869.65|10|27|

有关更完整的列表，请参阅[各国家和地区的 LoRa 区域设置](https://meshtastic.org/docs/configuration/region-by-country/)。

:::info
**EU_868** 必须遵守每小时 10% 的占空比限制，该限制以滚动的 1 小时为周期，每分钟计算一次。达到限制后，设备将停止发射，直到再次允许发射为止。
:::

在设备上设置 LoRa 区域后，您可以继续根据需要调整其他 [LoRa 配置](https://meshtastic.org/docs/configuration/radio/lora/)。

#### GNSS 传感器配置

连接 [L76K GNSS 模块](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html)即可制作追踪器。

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_102010710.gif" alt="pir" width={600} height="auto" /></p>


### 兼容的 SX-1262
[点击此处](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html)获取单独销售的 SX1262。

注意：XIAO ESP32-S3 套件随附的 Wio-SX1262 使用不同的引脚配置，不能与本套件互换使用。

## 常见问题与故障排除

### 未检测到设备或无法进入烧录模式？

ESP32-S3：拔下 USB，按住 BOOT，然后重新插入。nRF52840：双击 RST 以挂载 XIAO-xxx UF2 驱动器。

### 蓝牙无法配对或要求输入 PIN 码？

默认配对 PIN 码为 123456；请确保 BLE 已开启，忽略该设备后重新配对。

### GPS 无法定位或缺少位置信息？

确认 GNSS 天线已连接且模块未插反；将 GPS Mode 设置为 ENABLED；前往能够看到天空的室外；等待约 30 秒完成冷启动。

### 电池显示 "Plugged in" 或电量不正确？

通过 USB 供电时，应用会显示 "Plugged in"。ESP32-S3 没有电池 ADC，因此使用电池供电时电量未知或不准确；nRF52840 套件可以读取电池电压。

### 设备无法发送或连接到其他节点？

请先设置 LoRa 区域；使用与其他节点相同的信道和调制解调器预设；保持 LoRa 天线连接。

### 为什么消息只能单向送达？

如果你经常能收到另一个节点的消息，但你的回复很少能到达对方，可能存在**非对称链路**。例如，高功率节点即使在你的回复过弱、对方无法接收时，仍可能把消息送到你这里。该节点附近的干扰也可能掩盖你的回复。仅一次消息丢失并不能说明存在硬件故障。

1. 检查两台无线电是否使用相同的区域、调制解调器预设和频率槽。进行信道测试时，请匹配信道名称和密钥。
2. 在开阔区域的短距离内，轮流在该信道上发送几条带编号的消息。检查两端实际收到了哪些编号。广播确认可能只是表示另一个节点转发了该消息。
3. 在原来的距离重复测试。如果只有一个方向变得不可靠，请升高天线，或将接收节点远离附近的发射源后重试。

### 烧录后设置或信道丢失？

"Full Erase and Install" 会清除所有节点配置；请在烧录前导出配置，烧录后重新导入。

### 如何更新固件？

ESP32-S3：通过 Web Flasher 或串口更新（不支持 OTA）。nRF52840：通过拖放 UF2 文件或 Web Flasher 更新；对于无法启动的设备，双击 RST 并拖入新的 .uf2 文件即可恢复。

## 资源
### 文件资源

- **[PDF]** [Xiao 参考设计](https://files.seeedstudio.com/wiki/XIAO/XIAO-Reference-Design.pdf)
- **[PDF]** [Seeed Studio XIAO nRF52840 BLE 通信距离测试报告](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed_XIAO_BLE_nRF52840_BLE_Communication_Distance_Test_Report.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 CE |FCC|MIC](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-CE-FCC-MIC.zip)
- **[PDF]** [nRF52840 数据手册](https://files.seeedstudio.com/wiki/XIAO-BLE/nRF52840_PS_v1.5.pdf)
- **[PDF]** [Seeed Studio XIAO nRF52840 原理图](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-Sense-v1.1.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 KiCAD 文件](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_SCH&PCB.zip)
- **[ZIP]** [Seeed Studio XIAO nRF52840 Eagle 文件](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_KiCAD.zip)
- **[DXF]** [Seeed Studio XIAO nRF52840 DXF 尺寸图](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-DXF.zip)
- **[LBR]** [Seeed Studio XIAO nRF52840 Eagle 封装](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-footprint-eagle.lbr)
- **[XLSX]** [Seeed Studio XIAO nRF52840 引脚表](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-pinout_sheet.xlsx)
- 🔗 **[Kicad]** [Seeed Studio XIAO nRF52840 封装](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- **[PDF]** [兼容 Xiao nRF52840 的 SX1262 原理图](https://files.seeedstudio.com/products/113010003/Wio-SX1262%20for%20XIAO%20V1.0.pdf)
- **[PDF]** [Wio SX-1262 模块数据手册](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf
)

### 课程资源

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[电子书]** [XIAO：小巧开发板，强大性能——掌握 Arduino 和 TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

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