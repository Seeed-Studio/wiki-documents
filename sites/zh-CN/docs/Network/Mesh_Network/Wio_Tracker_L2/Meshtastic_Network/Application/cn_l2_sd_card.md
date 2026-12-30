---
description: Wio Tracker L2 系列 SD 卡教程，包括格式化、地图生成和地图安装
title: 使用 SD 卡存储地图
keywords:
  - Meshtastic
  - Wio Tracker L2
  - MUI
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /l2_sd_card
sku: 100029766
sidebar_position: 1
last_update:
  date: 3/13/2026
  author: Michelle Huang
createdAt: '2025-06-17'
updatedAt: '2026-11-12'
url: https://wiki.seeedstudio.com/cn/l2_sd_card/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

离线地图允许 **Wio Tracker L2** 在没有互联网连接的情况下显示本地地图瓦片。这在偏远地区或网络覆盖有限的地点使用时非常有用。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={600} height="auto" /></p>

## 准备工作

开始之前，请准备以下物品。

### 硬件

- Wio Tracker L2
- microSD 卡（容量：**8 GB–32 GB**，文件系统：**FAT32**）
- 电脑
- microSD 读卡器

### 软件

- Meshtastic 固件
- 离线地图包

:::tip

如果设备尚未安装 MUI，请先完成固件安装。

:::

## 准备 microSD 卡

### 步骤 1. 格式化 microSD 卡

[点击此处](https://www.sdcard.org/downloads/formatter/)下载格式化工具：

安装软件后：

1. 将 microSD 卡插入读卡器。
2. 启动 **SD Memory Card Formatter**。
3. 选择您的 microSD 卡。
4. 选择 `Quick format`
5. 点击 **Format**。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardFormat.png" alt="pir" width={400} height="auto" /></p>

现在可以使用该卡存储离线地图了。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FormatSucceed.png" alt="pir" width={400} height="auto" /></p>

:::warning

格式化会永久删除 microSD 卡上的所有数据。继续操作前，请备份所有重要文件。

:::

### 步骤 2. 下载离线地图

从 [Meshtastic 地图包](https://github.com/meshtastic/device-ui/tree/master/maps)中选择一种或多种地图样式，并下载对应的 ZIP 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Downloadmap.png" alt="pir" width={400} height="auto" /></p>

### 步骤 3. 解压 ZIP 文件

将每个 ZIP 文件直接解压到 **microSD 卡的根目录**，并保持文件夹结构完整。每个 ZIP 文件都已包含小写的 `maps` 文件夹及其对应样式的子文件夹。

如果卡中已有 `maps` 文件夹，请合并其内容，使所有样式文件夹并列存放。在 `maps` 内解压 ZIP 文件会产生额外的目录层级（`maps/maps/`），导致 MUI 无法找到这些样式。

### 步骤 4. 检查地图文件夹

检查下载的每种样式是否都直接位于 `maps` 下。例如，`osm.zip` 解压后为 `maps/openstreetmap/`。请保持原有文件夹名称不变。

安装全部四种样式后，卡中应具有以下文件夹结构。

```text
microSD/
└── maps/
    ├── atlas/
    ├── dark-matter-brown/
    ├── openstreetmap/
    └── positron/
```

安全弹出 microSD 卡并将其插入 Wio Tracker L2。在 MUI 中，长按 **Map** 按钮即可查看可用的样式。
