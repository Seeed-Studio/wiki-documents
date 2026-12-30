---
description: 本指南介绍如何在 Wio Tracker L2 Pro 上烧录 EasySkyMesh 固件，并为低功耗 MeshCore 网络和物联网应用配置省电功能。
title: 省电
keywords:
  - MeshCore
  - EasySkyMesh
  - Wio Tracker L2 Pro
  - 省电
  - 低功耗
  - LoRa 网状网络
  - 物联网固件
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png
slug: /easyskymesh_wio_tracker_l2_pro
sku: 100029766
sidebar_position: 1
last_update:
  date: 12/29/2026
  author: Michelle Huang
createdAt: 2026-12-29T00:00:00.000Z
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/cn/easyskymesh_wio_tracker_l2_pro/
---

# 适用于 Wio Tracker L2 Pro 的 EasySkyMesh 物联网固件

[EasySkyMesh](https://github.com/IoTThinks/EasySkyMesh) 为 [MeshCore](https://meshcore.io/) 增加了电源管理和传感器数据上报功能。在 Wio Tracker L2 Pro 上，您可以通过手机或计算机使用无线电设备、将其用作中继器转发数据包，或托管共享聊天室。

![带触摸屏和天线的 Wio Tracker L2 Pro 硬件](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png)

## 固件烧录

### 硬件准备

- 已连接 LoRa 天线的 [Wio Tracker L2 Pro](https://wiki.seeedstudio.com/cn/meshtastic_wio_tracker_l2_intro/)
- USB Type-C 数据线
- 运行桌面版 Chrome 或 Edge 的计算机

烧录前请导出当前配置。从 Meshtastic 切换会替换现有固件。如果您计划[切换回 Meshtastic](https://wiki.seeedstudio.com/cn/get_started_with_meshtastic_wio_tracker_l2/)，请备份您的设置。

### 选择并构建 EasySkyMesh 固件

1. 打开 [EasySkyMesh 构建与烧录页面](https://easyskymesh.com/)。
2. 将 **Release** 设置为 **PowerSaving-v18**。取消勾选 **Built only** 和 **In progress**，以查看所有目标。
3. 在 **Target** 中输入 `Wio_Tracker_L2`。如有需要，展开 **wio-tracker-l2**。
4. 从表格中选择一行，然后点击该行的 **Build**。等待构建完成。

| 您想要执行的操作 | 目标 |
| --- | --- |
| 通过低功耗蓝牙连接手机 | `Wio_Tracker_L2_companion_radio_ble` |
| 通过 USB 连接计算机 | `Wio_Tracker_L2_companion_radio_usb` |
| 在节点之间转发数据包 | `Wio_Tracker_L2_repeater` |
| 托管群聊 | `Wio_Tracker_L2_room_server` |

![EasySkyMesh 显示 PowerSaving-v18 下的四个 Wio Tracker L2 目标](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/l2-targets.png)

### 通过 USB 烧录

1. 将 L2 Pro 连接到计算机。关闭所有正在使用该设备的串口监视器。
2. 对已完成的构建点击 **Flash**。首次安装或从其他固件系列切换时，请选择全新安装选项。对相同角色进行兼容更新时，请选择升级选项，并保持 **Erase device** 未勾选。
3. 在浏览器提示中选择 L2 Pro 的串口，然后点击 **Connect**。保持数据线连接，直到烧录工具报告成功。
4. 如果设备未自动重启，请手动重启。

#### 替代方案：MeshCore 网页烧录工具

如果您下载了 ESP32-S3 构建版本，请打开 [MeshCore 网页烧录工具](https://meshcore.io/flasher)并选择 **Custom Firmware**。

![MeshCore 网页烧录工具设备列表中的 Custom Firmware 选项](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Choose_Custom_Firmware_MeshCore_EasySkyMesh.png)

全新安装时，选择以 `freshInstall-merged.bin` 结尾的 L2 文件；进行兼容升级时，选择以 `upgrade.bin` 结尾的文件。点击 **Flash** 前，请检查文件名中的开发板和角色。选择 USB 串口并等待完成。

### 验证安装

对于配套设备，请打开 [MeshCore 应用](https://app.meshcore.nz/)并使用所选的连接方式进行连接。对于中继器或聊天室服务器，请打开设备控制台并运行 `powersaving`，检查固件是否响应。

发送前，请选择您所在地区允许使用的无线电预设。在第二个 MeshCore 节点上使用相同的预设。对于 BLE 或 USB 配套设备，请发送一条测试消息并确认另一个节点收到该消息。

## 省电

全新安装 PowerSaving 时，默认启用省电功能。升级可能会保留之前的设置。更改前请检查当前状态。

### 配套设备固件

如果您的配套设备提供 PowerSaving 命令行界面，请使用以下命令选择均衡接收配置。

```text
set radio.rxps balanced
```

在实际使用此设置之前，请在屏幕空闲时测试接收消息。

### 中继器和聊天室服务器固件

打开节点的管理控制台。进行远程管理时，请先以管理员身份登录。

![打开 MeshCore 中继器管理控制台](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/EasySkyMesh_Powersaving_On.png)

运行以下命令检查当前状态。

```text
powersaving
```

如果省电功能已关闭，请将其启用并再次检查。

```text
powersaving on
powersaving
```

确认响应显示省电功能已启用。重启后，请再次检查并验证节点仍能转发数据包或提供聊天室服务。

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

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
