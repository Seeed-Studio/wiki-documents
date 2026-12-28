---
description: 本指南介绍如何使用 MeshTracker X1 接收 1090 MHz ADS-B 广播，并在 MTools BLE 中查看航空器报告。
title: 使用 SenseCAP MeshTracker X1 进行 ADS-B 航空器追踪
sidebar_label: ADS-B
keywords:
  - ADS-B
  - LR2021
  - MeshTracker X1
  - MeshCore
  - MTools BLE
  - TapTap
  - 1090 MHz
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-FIrst.png
slug: /lr2021_x_adsb_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-12-17T00:00:00.000Z
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/cn/lr2021_x_adsb_x1/
---

SenseCAP MeshTracker X1 使用 Semtech LR2021 无线电芯片。安装支持 ADS-B 的 TapTap 固件后，一台 X1 即可监听附近航空器在 1090 MHz 频率上的广播，并通过蓝牙将报告发送到手机。

:::caution
此配置仅供被动接收和学习使用。请遵守当地法规，切勿在航空频率上发射信号。报告可能存在延迟或不完整。请勿将此显示界面用于导航或防撞。X1 处于 ADS-B 模式时，请另行安排通信方式。
:::

## 硬件和应用

- [SenseCAP MeshTracker X1](https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html)
- [MeshCore 应用](https://meshcore.co.uk/)，用于配置 X1 并在测试后检查网状网络通信
- [MTools BLE](https://taptap.mtoolstec.com/)，用于查看航空器列表、雷达和详细信息
- 一处视野开阔、能够看到天空的安全地点

## 安装 TapTap 固件

### 使用 MTools Flasher 通过 USB 安装

**步骤 1. 选择 X1 固件**

打开 [MTools Firmware Flasher](https://mtoolstec.com/flasher/)，选择 **nRF52840** -> **MeshTracker X1 TapTapFW**。

![MTools Flasher 中已选择 MeshTracker X1 TapTapFW，发行说明中列出了 ADS-B 支持](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**步骤 2. 连接引导加载程序**

1. 将 X1 连接到计算机。点击 **Enter DFU Mode**，如果出现提示，请选择 X1 的串口。
2. 等待 X1 重启并进入引导加载程序。原串口可能会短暂消失。新端口出现后，点击 **Connect**，选择 X1 的引导加载程序端口并在浏览器中确认。
3. 检查连接状态。 

![连接 X1 前的设备连接面板，显示 Connect 和 Enter DFU Mode 控件](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**步骤 3. 烧录并等待重启**

点击一次 **Flash Firmware**。保持浏览器标签页打开并保持线缆连接，直到传输完成。

![连接引导加载程序前的 Flash Firmware 按钮](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

等待 X1 重启后再断开连接。如果日志显示 `Flash failed`，请在重试前检查所选目标和引导加载程序端口。

## ADS-B 使用方法

### 将 X1 切换到 ADS-B 模式

保持 X1 开机。前往室外视野开阔、能够看到天空的安全地点。将手机保持在蓝牙通信范围内。**快速连续按下并松开正面按钮四次。**留意模式切换提示音。再按四次即可将 X1 切回 MeshCore 模式。

### 在 MTools BLE 中查看航空器报告

1. 打开 **MTools BLE**->**Tool**->**ADS-B**，允许访问附近设备并选择你的 X1。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-B-MTOOL.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

2. 查看是否显示 **NMEA stream confirmed**。如果屏幕显示 **Waiting for aircraft**，请让接收器继续运行。未收到数据时，绿灯会闪烁。请将 X1 带到天空开阔的地方。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/normal_scanning_status.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

收到数据时，蓝灯会闪烁。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/scanned_statis_must_open_sky.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

检查 **Active** 和每架航空器的 **Report** 距今时间。缓存可能保留较早的条目。这些示例来自观察到的三个客户端界面。
<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS_B_Airplane.png" width="290" loading="lazy" alt="MTools BLE aircraft list showing four active targets" />
</div>


### 在雷达上查看航空器

点击 **Radar**。选择 **North up** 可将北方保持在顶部，选择 **Heading up** 可按航向调整显示方向。点击航空器将其高亮显示，然后打开 **Details**。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/Radar_ADS_B.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>


## 返回 MeshCore

断开 MTools BLE 的连接。在 X1 仍处于 ADS-B 模式时，再次按下按钮四次即可返回 MeshCore。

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