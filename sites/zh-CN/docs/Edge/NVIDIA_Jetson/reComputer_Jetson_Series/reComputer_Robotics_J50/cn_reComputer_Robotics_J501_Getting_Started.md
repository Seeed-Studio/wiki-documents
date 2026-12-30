---
description: 本文全面介绍 reComputer Jetson Robotics J501 载板的硬件特性和接口使用方法，涵盖详细规格、支持的模块、设置说明，以及双 M.2 Key M 插槽、10GbE + 4 个 1GbE 以太网接口、USB 3.0、四个 CAN 接口（2 个原生接口 + 2 个 SPI 转 CAN 接口）、UART、DI/DO、I2S 和 GMSL2 摄像头扩展等接口的实用指南，帮助用户快速上手 J501 平台的机器人开发。
title: reComputer Robotics J501 Jetson 硬件与入门指南
tags:
  - reComputer Robotics J501
  - 刷写 JetPack
  - 机器人
  - 接口使用
  - 接口
  - 硬件
image: https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg
slug: /ai_robotics_recomputer_j501_robotics_getting_started
sku: 100090853,100076722,100060802,100032662
last_update:
  date: 12/09/2025
  author: Lorraine
createdAt: '2026-01-12'
updatedAt: '2026-09-22'
url: https://wiki.seeedstudio.com/cn/ai_robotics_recomputer_j501_robotics_getting_started/
---

# Robotics J501 硬件与入门指南

reComputer Robotics J501 是一款专为先进机器人和工业应用设计的高性能边缘 AI 载板。它兼容以 MAXN 模式运行的 NVIDIA Jetson AGX Orin 模块（32GB/64GB），可提供高达 275 TOPS 的 AI 算力。

它配备丰富的连接接口，包括 1 个 10GbE 和 4 个 1GbE 以太网端口、用于 NVMe SSD 的双 M.2 Key M 插槽、用于 5G 和 Wi-Fi/BT 模块的 M.2 插槽、多个 USB 3.0 端口、四个 CAN 接口（2 个原生接口 + 2 个 SPI 转 CAN 接口）、GMSL2 摄像头扩展，以及 DI/DO、I2S、UART 和 RS485 等全面的 I/O 接口，可作为强大的机器人中枢，满足复杂的多传感器融合和实时 AI 处理需求。

设备预装 JetPack 6.2.1 和 Linux BSP，确保顺畅部署。J501 支持 NVIDIA Isaac ROS、Hugging Face、PyTorch 和 ROS 2/1 等框架，将大语言模型驱动的决策与实体机器人控制相结合，通过开箱即用的接口和优化的 AI 框架加速自主机器人开发。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" alt="带主板和接口的 Robotics J501 硬件概览"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱</font></span></strong>
    </a>
</div>

## 主要特性  

- **高性能 AI**：搭载 Jetson AGX Orin 32/64GB 模块、Ampere GPU 和 DLA 引擎，算力高达 275 TOPS
- **丰富的连接接口**：双 M.2 Key M（NVMe）；Key E（WiFi/BT）+ Key B（5G）；1 个 10GbE + 4 个 1GbE；3 个 USB 3.0；2 个 USB-C
- **四路 CAN-FD**：2 个原生接口 + 2 个 SPI 转 CAN 接口，支持电气隔离
- **GMSL2 视觉**：1 个 GMSL2 接口，用于高速摄像头连接
- **工业级设计**：19-48V 直流输入；工作温度 -10~60°C；隔离接口；预装 JetPack 6.2.1
- **适用于机器人**：支持 ROS 2/1、Isaac ROS；提供 DI/DO、I2S、UART、RS485；针对 AMR 和自动化应用优化

## 规格

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>Jetson AGX Orin 系统级模块</th>
    </tr>
    <tr>
      <th style={{width: '25%'}}>规格</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5011</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5012</th>
    </tr>
    <tr>
      <td>模块</td>
      <td>NVIDIA Jetson AGX Orin 32GB</td>
      <td>NVIDIA Jetson AGX Orin 64GB</td>
    </tr>
    <tr>
      <td>AI 算力</td>
      <td>200 TOPS</td>
      <td>275 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1792 核 NVIDIA Ampere @ 930 MHz</td>
      <td>2048 核 NVIDIA Ampere @ 1.3 GHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>8 核 Arm Cortex-A78AE @ 2.0 GHz</td>
      <td>12 核 Arm Cortex-A78AE @ 2.2 GHz</td>
    </tr>
    <tr>
      <td>内存</td>
      <td>32GB 256 位 LPDDR5 @ 204.8 GB/s</td>
      <td>64GB 256 位 LPDDR5 @ 204.8 GB/s</td>
    </tr>
    <tr>
      <td>视频编码器</td>
      <td>1 路 4K60 / 3 路 4K30 / 6 路 1080p60 / 12 路 1080p30（H.265）</td>
      <td>2 路 4K60 / 6 路 4K30 / 8 路 1080p60 / 16 路 1080p30（H.265）</td>
    </tr>
    <tr>
      <td>视频解码器</td>
      <td>1 路 8K30 / 2 路 4K60 / 4 路 4K30 / 9 路 1080p60 / 18 路 1080p30（H.265）</td>
      <td>1 路 8K30 / 3 路 4K60 / 7 路 4K30 / 11 路 1080p60 / 22 路 1080p30（H.265）</td>
    </tr>
    <tr>
      <td>CSI 摄像头</td>
      <td colSpan={2}>最多 6 个摄像头（通过虚拟通道可连接 16 个）<br/>16 通道 MIPI CSI-2<br/>D-PHY 2.1（最高 40Gbps）/ C-PHY 2.0（最高 164Gbps）</td>
    </tr>
    <tr>
      <td>机械规格</td>
      <td colSpan={2}>100mm x 87mm<br/>699 针 Molex Mirror Mezz 连接器<br/>集成导热板</td>
    </tr>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>载板</th>
    </tr>
    <tr>
      <th>存储</th>
      <td colSpan={2}>2 个 M.2 Key-M（NVMe 2280 SSD）<br/>1 个 M.2 Key-B（用于 4G/5G 模块）</td>
    </tr>
    <tr>
      <th>网络</th>
      <td colSpan={2}>1 个 M.2 Key-E（WiFi/BT）<br/>1 个 RJ45 10GbE + 4 个 RJ45 1GbE</td>
    </tr>
    <tr>
      <th>USB</th>
      <td colSpan={2}>3 个 USB 3.0 Type-A<br/>1 个 USB 3.0 Type-C（恢复）<br/>1 个 USB 2.0 Type-C（调试 UART）</td>
    </tr>
    <tr>
      <th>DI/DO/CAN</th>
      <td colSpan={2}>1 个 2x10P 3.81mm 接线端子 - 4 路 DI @12V + 4 路 DO @40V + 4 路 CAN（支持 CAN-FD，电气隔离）</td>
    </tr>
    <tr>
      <th>GMSL</th>
      <td colSpan={2}>2 个 Mini-Fakra 连接器（用于 8 个 GMSL2 摄像头）（可选）</td>
    </tr>
    <tr>
      <th>串口</th>
      <td colSpan={2}>2 个 DB9（RS232/422/485）</td>
    </tr>
    <tr>
      <th>显示</th>
      <td colSpan={2}>1 个 HDMI 2.1</td>
    </tr>
    <tr>
      <th>风扇</th>
      <td colSpan={2}>1×12 V（2.54 mm），1×5 V（1.25 mm JST）</td>
    </tr>
    <tr>
      <th>按钮</th>
      <td colSpan={2}>1 个恢复按钮 + 1 个复位按钮</td>
    </tr>
    <tr>
      <th>LED</th>
      <td colSpan={2}>3 个 LED（电源、SSD 和用户 LED）</td>
    </tr>
    <tr>
      <th>RTC</th>
      <td colSpan={2}>1 个 CR1220 电池座，1 个 RTC 2 针排针</td>
    </tr>
    <tr>
      <th>电源输入</th>
      <td colSpan={2}>通过 5.08mm 接线端子输入 19-48V 直流电（不含电源适配器）</td>
    </tr>
    <tr>
      <th>功耗</th>
      <td colSpan={2}>Jetson AGX Orin 模块：最高 60W（MAXN 模式）<br/>系统总峰值：75W（包括外设）</td>
    </tr>
    <tr>
      <th>软件</th>
      <td colSpan={2}>Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th>机械规格</th>
      <td colSpan={2}>
        尺寸：210mm x 180mm x 87mm（含支架）<br/>
        重量：200g<br/>
        安装方式：桌面 / 壁挂 / DIN 导轨（配件中包含 DIN 支架）<br/>
        工作温度：-10℃~60℃（25W）/ -10℃~55℃（MAXN）
      </td>
    </tr>
    <tr>
      <th>保修</th>
      <td colSpan={2}>2 年</td>
    </tr>
    <tr>
      <th>认证</th>
      <td colSpan={2}>RoHS、REACH、CE、FCC、UKCA、KC</td>
    </tr>
  </tbody>
</table>
</div>

**GMSL 扩展板规格（可选）**

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th>解串器</th>
      <td>MAX96712</td>
    </tr>
    <tr>
      <th>GMSL 接口</th>
      <td>2 个 Robotics-Fakra 公头连接器</td>
    </tr>
    <tr>
      <th>GMSL 输入</th>
      <td>最多 8 个 GMSL2 摄像头</td>
    </tr>
    <tr>
      <th>连接方式</th>
      <td>GMSL2 Fakra 一分四公对公线缆</td>
    </tr>
    <tr>
      <th>POC 接口特性</th>
      <td>支持同时传输电源和数据</td>
    </tr>
  </tbody>
</table>
</div>

## 硬件概览

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_1.png" alt="带连接器的 Robotics J501 硬件概览正面视图"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_2.png" alt="带端口的 Robotics J501 硬件概览背面视图"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_3.png" alt="带散热的 Robotics J501 硬件概览侧面视图"/>
</div>

## 📦 烧录 JetPack 操作系统

### 支持的模块

- [NVIDIA® Jetson AGX Orin™ 64GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ 32GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### 前提条件

- Ubuntu 主机
- reComputer Robotics J501
- USB Type-C 数据传输线

:::info

我们建议使用实体 Ubuntu 主机，而不是虚拟机。
请参考下表准备主机。

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> JetPack 版本 </td>
        <td class="dbon" colspan="4"> Ubuntu 版本（主机） </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
        <td > 24.04 </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 7.2</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

<p><strong>注意：</strong> 对于 JetPack 7.2，Ubuntu 24.04 仅支持烧录和目标设备端组件安装。如果需要主机开发组件，请使用 Ubuntu 20.04 或 22.04。</p>

:::

### 准备 Jetpack 镜像

在此，我们需要将与所用 Jetson 模块对应的系统镜像下载到 Ubuntu 主机：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Jetpack 版本</th>
      <th>Jetson 模块</th>
      <th> GMSL </th>
      <th>下载链接 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA9N1xTmC0GQa150Xb3g_sHAf_jKB4BNG8zIqqLkaQzO9g">下载</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCmyse95YrNRY2xFlcE8oNvAeuU6bg7_zZrmk8IRrHw-6M">下载</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4">下载</a></td>
      <td>46167c63566fa07d9882be338becd44<br />7021c8fc0a73da18d0291c414cf5c6f4a</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4?e=a5yyXH">下载</a></td>
      <td>e868fd8c7ad05d3acc8c9808f42e1835<br/>28f11df14f48cb6ae16464adb4f23d1f </td>
    </tr>
  </tbody>
</table>
</div>

:::danger
JetPack 镜像文件较大，下载可能需要约 60 分钟。请等待下载完成。
:::

:::info
要验证下载固件的完整性，可以比较 SHA256 哈希值。

在 Ubuntu 主机上打开终端，运行命令 `sha256sum <File>`，获取下载文件的 SHA256 哈希值。如果所得哈希值与 Wiki 中提供的 SHA256 哈希值一致，则表明下载的固件完整无损。
:::

⚙️ **SEEED Jetson 载板的所有 `.dts` 文件和其他源代码均可从以下位置下载：** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### 进入强制恢复模式

:::info
在继续安装步骤之前，需要确保开发板处于强制恢复模式。
:::

<details>

<summary> 分步操作 </summary>

**步骤 1.** 使用 USB Type-C 数据传输线连接 USB2.0 设备端口和 Ubuntu 主机。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/flash_1.png" alt="通过 USB-C 以强制恢复模式连接以便烧录的设备" />
</div>

**步骤 2.** 将细针插入 RECOVERY 孔，按住恢复按钮。

**步骤 3.** 连接电源。

**步骤 4.** 松开恢复按钮。

**步骤 5.** 在 Linux 主机上打开终端窗口并输入命令 `lsusb`。如果返回内容中出现与所用 Jetson 核心模块对应的以下输出之一，则表示开发板已进入强制恢复模式。

- 对于 AGX Orin 32GB：**0955:7223 NVidia Corp**
- 对于 AGX Orin 64GB：**0955:7023 NVidia Corp**

下图以 AGX Orin 32GB 为例：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="列出处于 force mode 的 NVIDIA 恢复设备的 lsusb 输出"/>
</div>

</details>

### 烧录到 Jetson

**步骤 1：** 解压下载的镜像文件：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-7.2.0-39.2.0-2026-06-26.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**步骤 2：** 执行以下命令，将 JetPack 系统烧录到 NVMe SSD：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

如果烧录成功，您将看到以下输出

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="切换到 mfi_recomputer-robo-agx-orin-j501x 后的终端提示符"/></div>

:::note
烧录命令可能需要运行 2–10 分钟。
:::

**步骤 3：** 使用 PD 转 HDMI 适配器将 Robotics J501 连接到支持 HDMI 输入的显示器，或使用 PD 线缆直接连接到支持 PD 输入的显示器，然后完成初始配置：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="用于 Robotics J501 烧录的 JetPack 6 配置界面"/>
</div>

:::info
请根据需要完成**系统配置**。
:::

## 🔌 接口使用

下面将介绍 Robotics J501 开发板的各种接口及其使用方法。

## M.2 Key M

J501 配备两个 M.2 Key M 插槽，支持 PCIe Gen4x4 NVMe SSD，可实现高速存储扩展。

### 支持的 SSD 如下

- [128GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### 硬件连接

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m_1.png" alt="Robotics J501 板上的 M.2 Key M 连接器"/>
</div>

### 使用说明

在 Jetson 设备上打开终端，输入以下命令以测试 SSD 的读写速度。

**步骤 1.** 创建测试目录和文件：

```bash
mkdir ssd
touch ~/ssd/test
```

**步骤 2.** 测试写入性能：

```bash
dd if=/dev/zero of=/home/$USER/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m2.png" alt="已安装在 Robotics J501 插槽中的 M.2 Key M 模块"/>
</div>

**步骤 3.** 查看 SSD 信息：

```bash
nvme list
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Robotics J501 的 M.2 插槽中已安装的 NVMe 驱动器"/>
</div>

:::danger
测试完成后，请运行 sudo rm /home/$USER/ssd/test 命令删除缓存文件。
:::

## M.2 Key E（WiFi/蓝牙）

M.2 Key E 插槽支持 Wi-Fi 6 和蓝牙 5.x 模块，可实现无线连接。


### 硬件连接

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_1.png" alt="Robotics J501 上用于无线模块的 M.2 Key E 连接器"/>
</div>

:::tip

**注意：使用该接口前，必须拆下外壳螺丝，并按照下图安装相应模块。**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="打开的机箱，显示 Robotics J501 内部 M.2 Key E 插槽"/>
</div>
:::

### 使用说明

**性能测试：**
要测试 Wi-Fi 性能，请使用以下命令（将 IP 地址替换为测试服务器的地址）：

```bash
# On server: iperf3 -s
# On client:
iperf3 -c 192.168.7.157
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_2.png" alt="已安装在 Robotics J501 上的 M.2 Key E 无线模块"/>
</div>

可通过 M.2 Key E 插槽使用蓝牙功能。
**蓝牙测试：**
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_3.png" alt="Robotics J501 上的 M.2 Key E 天线连接"/>
</div>

## M.2 Key B（4G/5G 模块）

M.2 Key B 插槽支持 4G/5G 蜂窝通信模块，并配有 Nano SIM 卡座。

### 硬件连接

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/keyb-keye.png" alt="突出显示 M.2 Key B 和 Key E 插槽的电路板布局"/>
</div>

:::tip

**注意：使用该接口前，必须拆下外壳螺丝，并按照下图安装相应模块。**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="打开的 Robotics J501 机箱，显示 M.2 插槽与散热"/>
</div>
:::

### 使用说明

**步骤 1.** 检查硬件识别情况

```bash
lsusb 
```

此命令显示连接到系统的所有 USB 设备列表，以及其制造商标识（ID）、类型和其他信息。例如，输出中可能显示 Quectel Wireless Solutions Co., Ltd. 的 EM12-G 设备，表明 5G 模块已连接。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_1.png" alt="与 Robotics J501 插槽对齐的 M.2 Key B 模块"/>
</div>

**步骤 2.** 确认驱动程序已加载
必须确保 5G 模块所需的 option 驱动程序已加载。可以使用 lsmod 命令进行检查。

```bash
lsmod | grep option 
```

如果 option 驱动程序加载成功，输出中将显示该驱动程序的相关信息。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_2.png" alt="已插入 Robotics J501 插槽的 M.2 Key B 模块"/>
</div>

**步骤 3.** 配置 ModemManager
ModemManager 是用于管理调制解调器设备的工具，需要安装并重启。

```bash
sudo apt install modemmanager 
sudo systemctl restart ModemManager 
```

apt install 命令用于安装 ModemManager 软件包，而 systemctl restart 用于重启 ModemManager 服务，以确保新设置生效。

**步骤 4.** 验证模块识别情况
可以使用 mmcli -L 命令检查 ModemManager 是否能够正确识别 5G 模块。

```bash
mmcli -L 
```

如果 5G 模块被识别，将显示类似 /org/freedesktop/ModemManager1/Modem/0 的输出，表示检测到的调制解调器设备路径。
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_3.png" alt="在 Robotics J501 上用螺丝固定的 M.2 Key B 模块"/>
</div>

**步骤 5.** 设置 APN
APN（接入点名称）对于移动设备连接网络至关重要。我们将使用 nmcli 命令创建承载配置。以中国移动为例，可以使用以下命令创建配置文件：

```bash
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method  auto 
```

此命令添加一个新的 GSM（全球移动通信系统）类型连接，将 APN 指定为 "CMNET"，并使用自动 IPv4 配置。

**步骤 6.** 激活连接
创建承载配置后，需要激活连接。

```bash
sudo nmcli con up "gsm" 
```

此命令用于激活 GSM 连接，成功后将显示确认消息。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_4.png" alt="已连接到天线的 M.2 Key B 无线模块"/>
</div>

**步骤 7.** 再次验证模块识别情况
再次运行 mmcli -L 命令，确保配置 APN 后模块仍能被识别。

```bash
mmcli -L 
```

**步骤 8.** 检查模块状态
最后，我们可以使用 mmcli -m 0 命令查看模块的详细信息，例如 IP 分配、运营商和网络连接状态。

```bash
mmcli -m 0 
```

此命令提供 5G 模块的全面信息，包括制造商、型号、支持的网络技术和当前网络技术、设备状态以及已连接的网络运营商。
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_5.png" alt="安装在 Robotics J501 散热片下方的 M.2 Key B 模块"/>
</div>

## 以太网

Robotics J501 提供 1 个 10GbE（原生）和 4 个 1GbE（通过 PCIe 交换芯片）RJ45 端口。10GbE 端口采用 TI TQSPH-10G PHY，支持 10/5/2.5/1/0.1 GbE 五种速率。1GbE 端口支持 10/100/1000M 速率。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_1.png" alt="已用 RJ45 线缆连接的 Robotics J501 Ethernet 端口"/>
</div>

**每个端口的 LED 指示灯：**

- **绿色 LED：** 10G/5G/2.5G/1000M 链路连接时亮起
- **黄色 LED：** 网络活动时闪烁

要测试以太网端口速率，请按如下方式使用 `iperf3`：

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` 是 iperf3 服务器的 IP 地址。客户端将连接到此服务器以执行带宽测试。
`<bind_ip>` 将指定的本地 IP 地址绑定为测试流量的源地址。
:::

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_speed.png" alt="显示 Robotics J501 以太网链路速度的终端输出"/>
</div>

## LED 指示灯

J501 配备多个状态 LED 指示灯：

- **PWR LED：** 电源状态（绿色）
- **ACT LED：** 系统活动（黄色）
- **USR LED：** 通过 GPIO 控制

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_1.png" alt="板上亮起的 Robotics J501 状态 LED 指示灯"/>
</div>

### 使用说明

以下演示如何控制 USER LED 指示灯显示绿色、红色或蓝色。

```bash
#change to red
echo 1 | sudo tee /sys/class/leds/on-board:red/brightness
echo 0 | sudo tee /sys/class/leds/on-board:red/brightness
#change to green
echo 1 | sudo tee /sys/class/leds/on-board:green/brightness
echo 0 | sudo tee /sys/class/leds/on-board:green/brightness

#change to blue
echo 1 | sudo tee /sys/class/leds/on-board:blue/brightness
echo 0 | sudo tee /sys/class/leds/on-board:blue/brightness

```

LED 控制效果如下图所示：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_test.png" alt="测试 Robotics J501 LED 指示灯的终端命令"/>
</div>

## USB

Robotics J501 提供 4 个 USB 3.2 Type-A 端口（通过内部 USB 3.1 Gen1 集线器，支持高达 5Gbps 的数据速率，可连接高速外设、存储设备或摄像头）和 1 个 USB 2.0 Type-C 调试端口（用作串行控制台，可访问系统日志、调试启动问题和执行固件更新）。

### USB-A 速率测试

创建一个脚本来测试 USB 设备速率：

```bash
vim test_usb.sh
```

粘贴以下内容：
<details>
<summary> test_usb.sh </summary>
```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
set -e

MOUNT_POINT="$1"
TEST_FILE="$MOUNT_POINT/test_usb_speed.bin"

if [ -z "$MOUNT_POINT" ]; then
  echo "Usage: $0 <mount_point>"
  echo "Example: $0 /media/seeed/USB"
  exit 1
fi

if [ ! -d "$MOUNT_POINT" ]; then
  echo "Error: $MOUNT_POINT is not a directory"
  exit 1
fi

echo "Write test..."
dd if=/dev/zero of="$TEST_FILE" bs=1M count=2048 conv=fdatasync status=progress

echo
echo "Drop caches..."
sync
echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null

echo "Read test..."
dd if="$TEST_FILE" of=/dev/null bs=1M count=2048 status=progress

echo
echo "Cleaning up..."
rm -f "$TEST_FILE"
EOF

```

</details>

赋予脚本执行权限并进行测试：

```bash
sudo chmod +x test_usb.sh
./test_usb.sh /mnt          # If your USB drive is mounted at /mnt
# Or
./test_usb.sh /media/usb    # If your USB drive is mounted at /media/usb
# Or
./test_usb.sh /path/to/your/usb/mount_point
```

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/USB-A_Speed_Test.png" alt="Robotics J501 的 USB-A 端口速度测试结果"/>
</div>

:::note
请先使用 `df -h` 或 `lsblk` 命令确认 USB 设备的实际挂载点！
:::

### USB 2.0 Type-C 端口

通过 USB-C 数据线连接此串口，可以在电脑端监控输入和输出的调试信息。

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug.png" alt="USB-C 调试控制台线缆已连接到 Robotics J501"/>
</div>

**步骤 1.** 打开串口工具（此处以 MobaXterm 工具为例），创建一个新会话。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png" alt="Robotics J501 边缘连接器上的 USB 2.0 Type-C 端口"/>
</div>

**步骤 2.** 选择 Serial 工具。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png" alt="USB-C 线缆已连接到 Robotics J501 Type-C 端口"/>
</div>

**步骤 3.** 选择对应的串口，将波特率设置为 115200，然后点击 "OK"。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_1.png" alt="USB 2.0 Type-C 端口调试连接图"/>
</div>

**步骤 4.** 使用用户名和密码登录 reComputer Super。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_2.png" alt="带终端输出的 USB 2.0 Type-C 端口调试设置"/>
</div>

## 风扇

Robotics J501 提供两个 4 针 PWM 风扇连接器，用于冷却 Jetson 模块和载板组件：

- **12V 风扇**：2.54 mm 连接器，最大电流 1.5A，适合高性能散热
- **5V 风扇**：1.25 mm JST 连接器，最大电流 1.5A，适合低功耗静音散热

PWM 控制可根据系统温度动态、精确地调节转速，实现高效散热，同时最大限度地降低噪声和功耗。

**12V 风扇引脚定义：**

12V 风扇连接器（2.54 mm）的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan_12v_pinout.png" alt="12V 风扇连接器引脚图"/>
</div>

### 使用说明

**手动 PWM 控制：**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan.png" alt="风扇转速控制命令输出"/>
</div>

:::note
默认散热策略已在 `/etc/nvpmodel.conf` 中预先配置。有关自定义配置，请参阅 [NVIDIA Jetson Linux 开发者指南](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)。
:::

此外，我们还可以使用 `jtop` 工具手动设置风扇转速。

可以在终端中输入以下命令来安装 **jtop**。

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

然后重启 reComputer Mini：

```bash
sudo reboot
```

安装 **jtop** 后，可以在终端中启动它：

```bash
jtop
```

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/jtop.png" alt="显示风扇转速的 jtop 系统监视器"/>
</div>

## CAN

reComputer Robotics J501 配备 4 个独立的 CAN 接口（CAN 0、CAN 1、CAN 2、CAN 3），与 DI/DO 接口共用 J25 2x10P 连接器。这些接口同时支持经典 CAN 和 CAN FD 通信协议，具有较强的抗干扰能力和实时数据传输能力，适用于汽车电子、工业自动化和机器人等工业控制场景。

### 使用说明

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_1.png" alt="CAN 硬件连接接线图"/>
</div>
这是 CAN 接口的原理图。

### CAN 通信

本节演示如何在 Jetson 上连接 CAN0↔CAN1 和 CAN2↔CAN3，并展示如何在经典 CAN 模式和 CAN‑FD 模式下在这些接口对之间收发数据。

| 通道名称 | 接口类型 | 引脚名称 | GPIO 芯片 | GPIO 编号 | 终端电阻控制 |
|--------------|----------------|----------|-----------|-------------|------------------------------|
| CAN0         | 原生         | CAN0_120R_EN | gpiochip2 | 9        | gpiochip2 line9              |
| CAN1         | 原生         | CAN1_120R_EN | gpiochip2 | 8        | gpiochip2 line8              |
| CAN2         | SPI 转 CAN     | CAN2_120R_EN | gpiochip2 | 10       | gpiochip2 line10             |
| CAN3         | SPI 转 CAN     | CAN3_120R_EN | gpiochip2 | 12       | gpiochip2 line12             |

四个 CAN 通道的 120 Ω 终端电阻由 `gpiochip2` 上对应的 GPIO 线路控制。控制信号为低电平有效：将线路设置为 `0` 时接入终端电阻，设置为 `1` 时断开终端电阻。

输入以下命令查看 GPIO 线路：

```bash
gpioinfo gpiochip2
```

使用以下命令接入终端电阻：

```bash
sudo gpioset --mode=wait gpiochip2 9=0  # CAN0
sudo gpioset --mode=wait gpiochip2 8=0  # CAN1
sudo gpioset --mode=wait gpiochip2 10=0 # CAN2
sudo gpioset --mode=wait gpiochip2 12=0 # CAN3
```

使用以下命令断开终端电阻：

```bash
sudo gpioset --mode=wait gpiochip2 9=1  # CAN0
sudo gpioset --mode=wait gpiochip2 8=1  # CAN1
sudo gpioset --mode=wait gpiochip2 10=1 # CAN2
sudo gpioset --mode=wait gpiochip2 12=1 # CAN3
```

#### 经典 CAN 模式

以下脚本实现 CAN0/CAN1 和 CAN2/CAN3 之间的回环通信测试，包括启用终端电阻、配置比特率和双向数据传输。

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_2.png" alt="带终端的经典 CAN 硬件设置"/>
</div>

接线图如下所示：

| 起点 | 终点 |
| --- | --- |
| CAN0_H | CAN1_H |
| CAN0_L | CAN1_L |
| CAN2_H | CAN3_H |
| CAN2_L | CAN3_L |

接线图如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/CAN-connect.png" alt="两台设备之间的 CAN 总线连接"/>
</div>

创建 `test_can.sh`，以测试标准模式下 CAN0↔CAN1 和 CAN2↔CAN3 之间的数据收发：

```bash
touch test_can.sh
sudo chmod +x test_can.sh
sudo ./test_can.sh
```

`test_can.sh` 的脚本代码如下：

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffer sizes
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# Set bitrate, 1 Mbps
BITRATE=1000000
echo "$PW" | sudo -S ip link set can0 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can1 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up

echo "$PW" | sudo -S ip link set can2 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can3 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 & # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 & # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 & # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 & # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 & 
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump runs until you Ctrl+C)
wait
```

</details>

:::note
在 CAN 测试脚本中，将 PW 替换为您自己的 Jetson 密码。
:::

将完成 **CAN0** 和 **CAN1** 之间的数据收发：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test.png" alt="接收 CAN 帧的 candump 终端输出"/>
</div>

#### CAN-FD 模式

CAN FD 支持更高的数据传输速率和更长的数据帧。以下脚本实现了 CAN FD 回环测试。

创建 `test_canfd.sh`，以测试 CAN-FD 模式下 **CAN0↔CAN1** 和 **CAN2↔CAN3** 之间的数据收发：

```bash
touch test_canfd.sh
sudo chmod +x test_canfd.sh
sudo ./test_canfd.sh
```

`test_canfd.sh` 的脚本代码如下：

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffers
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# ---- CAN-FD parameters ----
BITRATE=500000        # Arbitration (nominal) bitrate
DBITRATE=5000000      # Data phase bitrate (FD fast mode)

# Configure CAN-FD: arbitration bitrate + data bitrate + FD on + error reporting + auto restart
echo "$PW" | sudo -S ip link set can0 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can1 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can2 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can3 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100

echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 &   # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 &   # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 &  # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 &  # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 &
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN-FD test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump will run until you Ctrl+C)
wait
```

</details>

:::note
在 CAN 测试脚本中，将 PW 替换为您自己的 Jetson 密码。
:::

将完成 **CAN0↔CAN1** 和 **CAN2↔CAN3** 之间的数据收发：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test_2.png" alt="cansend 命令与 candump 的 CAN 测试结果"/>
</div>

## DI/DO

reComputer Robotics J501 的 DI/DO 接口集成在 J25 2x10P 连接器上，与 CAN 接口共用该连接器。它们支持 4 路数字输入和 4 路数字输出，具有稳定的信号传输和工业级电压适配能力，适合连接数字传感器、继电器等外围设备。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_test.png" alt="DI/DO 接口测试接线与终端输出"/>
</div>

### 硬件连接

#### 数字输入（DI）通道

| 通道名称 | 电压特性 | GPIO 标签 | 引脚名称 | GPIO 芯片 | GPIO 编号 |
|--------------|-------------------------|------------|----------|-----------|-------------|
| DI_12V_1     | 适配 12V 输入      | DI_1_GPIO17 | PP.04    | gpiochip0 | 96          |
| DI_12V_2     | 适配 12V 输入      | DI_1_GPIO18 | PQ.04    | gpiochip0 | 104         |
| DI_12V_3     | 适配 12V 输入      | DI_1_GPIO19 | PN.02    | gpiochip0 | 86          |
| DI_12V_4     | 适配 12V 输入      | DI_1_GPIO33 | PM.07    | gpiochip0 | 83          |

#### 数字输出（DO）通道

| 通道名称 | 电压特性 | GPIO 标签 | 引脚名称 | GPIO 芯片 | GPIO 编号 | 附加信息 |
|--------------|-------------------------|------------|----------|-----------|-------------|-----------------|
| DO_40V_1     | 开漏输出；未上拉时约为 0V（低电平），上拉时为 12V（高电平） | DO_1_GPIO | PAA.04 | gpiochip1 | 4 | 对应编号：320 |
| DO_40V_2     | 开漏输出；未上拉时约为 0V（低电平），上拉时为 12V（高电平） | DO_2_GPIO | PAA.07 | gpiochip1 | 7 | 对应编号：323 |
| DO_40V_3     | 开漏输出；未上拉时约为 0V（低电平），上拉时为 12V（高电平） | DO_3_GPIO | PBB.01 | gpiochip1 | 9 | 对应编号：325 |
| DO_40V_4     | 开漏输出；未上拉时约为 0V（低电平），上拉时为 12V（高电平） | DO_4_GPIO | PBB.00 | gpiochip1 | 8 | 对应编号：324 |

J25 连接器上 DI/DO 接口的主要引脚定义如下（引脚编号与物理连接器对应）：

| 引脚编号 | 功能标签 | 描述 |
|------------|----------------|-------------|
| 1          | DI_12V_1       | 12V 数字输入通道 1 |
| 3          | DI_12V_2       | 12V 数字输入通道 2 |
| 5          | DI_12V_3       | 12V 数字输入通道 3 |
| 7          | DI_12V_4       | 12V 数字输入通道 4 |
| 9          | GND_DI         | 数字输入通道接地 |
| 2          | DO_40V_1       | 40V 数字输出通道 1 |
| 4          | DO_40V_2       | 40V 数字输出通道 2 |
| 6          | DO_40V_3       | 40V 数字输出通道 3 |
| 8          | DO_40V_4       | 40V 数字输出通道 4 |
| 10         | GND_DO         | 数字输出通道接地 |

:::note
有关完整的引脚定义（包括 CAN 接口），请参阅 reComputer Robotics J501 的硬件文档，以避免接线错误。
:::

### 使用说明

**数字输出（DO）操作**

DO 接口采用开漏输出。您可以通过命令设置输出电平（高/低），以控制继电器和 LED 等外围设备。

运行以下命令以启用 DO 通道（输出 12V，由外部上拉电阻和 12V 电源供电）：

```
# Enable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=1

# Enable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=1

# Enable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=1

# Enable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=1
```

DO 拉高前：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_before.png" alt="启用 DO_40V_4 之前的 GPIO 状态"/>
</div>

DO 拉高后：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/do_after.png" alt="启用 DO_40V_4 输出后的 GPIO 状态"/>
</div>

运行以下命令以禁用 DO 通道（输出约 0V）：

```
# Disable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=0

# Disable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=0

# Disable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=0

# Disable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=0
```

**数字输入（DI）操作**

使用 `gpioget` 命令读取 DI 通道的输入电平（返回值 `1` = 高电平，`0` = 低电平），以获取外围设备的状态。

读取 DI 通道电平的命令如下：

```
# Read DI_12V_1 (gpiochip0 96) status
gpioget gpiochip0 96

# Read DI_12V_2 (gpiochip0 104) status
gpioget gpiochip0 104

# Read DI_12V_3 (gpiochip0 86) status
gpioget gpiochip0 86

# Read DI_12V_4 (gpiochip0 83) status
gpioget gpiochip0 83
```

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_set.png" alt="读取 DI_12V_4 GPIO 输入状态"/>
</div>

## SPI

### 硬件连接

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi.png" alt="SPI 硬件连接引脚图"/>
</div>

### 使用说明

使用杜邦线连接目标 SPI 通道的核心引脚（以 /dev/spidev2.0 为例）：
将 SPI2.0 的 MOSI 引脚连接到其 MISO 引脚（实现数据环回收发）。

接线图如下：
<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_conn_2.png" alt="SPI 设备连接接线示例"/>
</div>

:::note
要使用 SPI，请如上图所示使用螺丝刀拆下设备的侧盖。
:::

**步骤 1：加载 SPI 内核模块（前提条件）**
操作 SPI 接口前，请确保已加载 `spidev` 内核模块（系统默认可能已预加载，但建议手动验证）：

```bash
sudo modprobe spidev
```

:::note
如果命令执行时没有错误提示，表示模块加载成功；如果模块已加载，命令不会返回任何信息，这是正常现象。
:::

**步骤 2：查看 SPI 设备节点**
在终端中输入以下命令，查看 reComputer Robotics J501 的 SPI 接口映射的设备名称：

```bash
ls /dev/spidev*
```

如果未显示设备节点，表示 `spidev` 模块未成功加载。请重新运行 `sudo modprobe spidev`，并检查系统日志以排查问题。

**步骤 3：获取并编译 SPI 测试代码**
从 GitHub 拉取 `spidev-test` 测试代码并进行编译：

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**步骤 4：运行 SPI 测试程序**
在终端中输入以下命令以运行 SPI 测试程序（以 `/dev/spidev2.0` 为例）：

```bash
sudo ./spidev_test -v -D /dev/spidev2.0 -s 100000
```

**步骤 5：验证测试结果**
运行测试命令后，可以在终端中观察 SPI2.0 接口的数据收发状态。主要输出如下：
<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_out.png" alt="SPI 传输的终端输出"/>
</div>

> 关键判断标准：TX（发送）数据与 RX（接收）数据一致，表明 SPI 环回测试成功，SPI 接口功能正常。

## UART

reComputer Robotics J501 配备 2 个独立的 UART 接口（UART1 和 UART2），支持 RS232、RS422 和 RS485 通信模式，具有信号传输稳定、外围设备兼容性广的特点。

### 硬件连接

#### UART 接口通道

| 通道名称 | 设备节点 | 支持的模式 | 默认波特率 | GPIO 启用命令 | 模式切换方法 |
|--------------|-------------|-----------------|-------------------|--------------------|-------------------|
| UART1 (DB9-1) | /dev/ttyTHS1 | RS232, RS422, RS485 | RS232: 115200 bps; RS422/RS485: 9600 bps | `gpioset --mode=wait gpiochip0 2=0` | SW3 拨码开关（8 位 DIP） |
| UART2 (DB9-2) | /dev/ttyTHS4 | RS232（默认） | 115200 bps | `gpioset --mode=wait gpiochip2 15=0` | 固定为 RS232（无开关） |

**引脚定义（DB9 连接器）**

各 DB9 引脚的功能因通信模式而异。请参照下表准确接线（引脚编号遵循标准 DB9 公头连接器规范）：

| DB9 引脚编号 | RS232 模式功能 | RS422 模式功能 | RS485 模式功能 |
|----------------|---------------------|---------------------|---------------------|
| 1              | -                   | TXD-（发送数据-） | Data-（差分数据-） |
| 2              | RXD（接收数据）  | TXD+（发送数据+） | Data+（差分数据+） |
| 3              | TXD（发送数据） | RXD+（接收数据+） | -                   |
| 4              | -                   | RXD-（接收数据-） | -                   |
| 5              | GND（接地）        | GND（接地）        | GND（接地）        |
| 6              | -                   | -                   | -                   |
| 7              | RTS（请求发送） | -                   | -                   |
| 8              | CTS（允许发送） | -                   | -                   |
| 9              | -                   | -                   | -                   |

**模式配置（SW3 拨码开关）**

只有 UART1（DB9-1）支持通过 SW3 拨码开关切换模式（UART2 固定为 RS232）。该开关为 8 位 DIP 型，原理图中的核心配置引脚标记为 MODE_0、MODE_1 和 MODE_2。

接口如下图所示：
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/Switch.png" alt="UART 通道开关配置示意图"/>
</div>

**配置规则**

| 工作模式 | 拨码开关组合（MODE_2、MODE_1、MODE_0） | 开关状态操作 |
|--------------|------------------------------------------------|------------------------|
| RS232        | 0（关闭）、0（关闭）、1（开启）                       | MODE_0：拨至开启；MODE_1/MODE_2：保持关闭 |
| RS422        | 0（关闭）、0（关闭）、0（关闭）或 1（开启）、0（关闭）、0（关闭） | MODE_0/MODE_1：保持关闭；MODE_2：可选（开启/关闭） |
| RS485        | 0（关闭）、1（开启）、0（关闭）或 1（开启）、1（开启）、0（关闭） | MODE_1：拨至开启；MODE_0/MODE_2：可选（开启/关闭） |

:::note
完成硬件连接后，使用终端软件（如 CuteCom）测试 UART 通信功能。如果尚未安装 CuteCom，请运行 `sudo apt-get install cutecom` 进行安装。确保已通过 GPIO 命令启用 UART 通道。
:::

### 使用说明

**GPIO 启用命令**

连接前，在终端中执行 GPIO 启用命令以激活相应的 UART 通道：

```bash
# Enable UART1 (ttyTHS1)
sudo gpioset --mode=wait gpiochip0 2=0

# Enable UART2 (ttyTHS4)
sudo gpioset --mode=wait gpiochip2 15=0
```

#### RS232 模式测试

这里可以使用 USB 转 RS232 适配器测试接口。我们使用了 [UGREEN USB 转 RS232 适配器](https://www.amazon.com/UGREEN-Converter-Adapter-Chipset-Windows/dp/B00QUZY4UG?th=1)进行测试。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_1.png" alt="用于模式测试的 RS232 串口接线"/>
</div>

接线图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/232-PC.png" alt="RS232 连接到 PC 串口终端"/>
</div>

**步骤 1：启动 CuteCom**
运行 `sudo cutecom` 以启动 CuteCom 终端软件。

**步骤 2：配置串口参数**
使用以下参数配置串口：

- 设备：`/dev/ttyTHS1`（UART1）或 `/dev/ttyTHS4`（UART2）
- 波特率：115200 bps
- 数据位：8，校验位：无，停止位：1，流控制：无

**步骤 3：打开串口**
点击 "Open Device" 打开串口。

**步骤 4：发送测试数据**
发送测试数据（例如“来自 Jetson 的 232 测试”），并验证外围设备是否收到数据。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_2.png" alt="RS232 回环测试的终端输出"/>
</div>
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_3.png" alt="RS232 模式测试命令结果"/>
</div>

#### RS485 模式测试

这里可以使用 USB 转 RS485 适配器测试接口。我们使用了 [DTech USB 转 RS485 适配器](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K)进行测试。

接线图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="RS485 差分接线图"/>
</div>

**步骤 1：启动 CuteCom**
运行 `sudo cutecom` 以启动 CuteCom 终端软件。

**步骤 2：配置串口参数**
使用以下参数配置串口：

- 设备：`/dev/ttyTHS1`
- 波特率：9600 bps
- 数据位：8，校验位：无，停止位：1，流控制：无

**步骤 3：打开串口**
点击 "Open Device" 打开串口。

**步骤 4：发送测试数据**
发送测试数据（例如“来自 Jetson 的 485 测试”），并验证外围设备是否收到数据。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs485_1.png" alt="RS485 设备连接与终端输出"/>
</div>

#### RS422 模式测试

这里可以使用 USB 转 RS422 适配器测试接口。我们使用了 [DTech USB 转 RS485 适配器](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K)进行测试。

接线图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="RS422 差分接线图"/>
</div>

**步骤 1：启动 CuteCom**
运行 `sudo cutecom` 启动 CuteCom 终端软件。

**步骤 2：配置串口参数**
使用以下参数配置串口：

- 设备：`/dev/ttyTHS1`
- 波特率：9600 bps
- 数据位：8，校验位：无，停止位：1，流控制：无

**步骤 3：打开串口**
点击 "Open Device" 打开串口。

**步骤 4：发送测试数据**
发送测试数据（例如“来自 Jetson 的 422 测试”），并验证是否收到来自外设的数据。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs422.png" alt="RS422 模式测试的串口终端输出"/>
</div>

## RTC

reComputer Robotics J501 配备带电池备份的硬件 RTC，可实现精确计时。有两种方式为 RTC 提供备用电源：

1. 使用 CR1220 纽扣电池座（J14）
2. 使用 RTC 2 针排针 J4 连接外部电源

### 硬件连接

**方法 1：使用 CR1220 纽扣电池座**

如下所示，将一枚 3V CR1220 纽扣电池安装到板上的 RTC 电池座中。确保电池正极（+）朝上。

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_0.png" alt="RTC 模块硬件连接图"/>
</div>

**方法 2：使用 RTC 2 针排针**

RTC 2 针排针提供了另一种为 RTC 连接外部电源的方式。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2pin_pinout.png" alt="RTC 2 针电池连接器引脚图"/>
</div>

### 使用说明

**步骤 1.** 按照上述说明连接 RTC 电池。

**步骤 2.** 启动 reComputer Robotics J501。

**步骤 3.** 在 Ubuntu 桌面上，点击右上角的下拉菜单，进入 `Settings > Date & Time`，通过以太网线连接网络，然后选择 **Automatic Date & Time** 以自动获取日期和时间。

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_1.png" alt="RTC 日期和时间命令输出"/>
</div>

:::note
如果尚未通过以太网连接互联网，可以在此处手动设置日期和时间。
:::

**步骤 4.** 打开终端窗口，执行以下命令以检查硬件时钟时间：

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**步骤 5.** 断开网络连接并重启设备。您会发现系统时间在断电后仍能正常运行。
<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2.png" alt="RTC 硬件时钟同步结果"/>
</div>

## 显示

Robotics J501 配备 HDMI 接口，可输出高分辨率显示信号。

## 扩展接口

Robotics J501 载板配备了用于连接 GMSL 扩展板的摄像头扩展接口，可同时连接并运行四个 GMSL 摄像头。

### 硬件连接

以下是 Robotics J501 载板上的 GMSL 摄像头扩展板连接插槽（需提前准备扩展板）：

<div style={{display: 'flex', justifyContent: 'center', gap: '20px'}}>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_1.png" alt="用于 Jetson 硬件连接的 GMSL 连接器 1 线缆布局"/>
  </div>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_2.png" alt="用于 Jetson 硬件连接的 GMSL 连接器 2 线缆布局"/>
  </div>
</div>

以下是目前已支持的 GMSL 摄像头型号：

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A
- [Orbbec Gemini 335Lg](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html)

### 使用说明

:::note
启用 GMSL 功能之前，请确保已安装包含 GMSL 扩展板驱动程序的 JetPack 版本。
:::

### 配置 Jetson IO 文件

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_1.png" alt="GMSL 摄像头 1 的 Jetson IO 文件配置片段"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_2.png" alt="GMSL 摄像头 2 的 Jetson IO 文件配置片段"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_3.png" alt="GMSL 摄像头 3 的 Jetson IO 文件配置片段"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_4.png" alt="GMSL 摄像头 4 的 Jetson IO 文件配置片段"/>
</div>

:::note
共有三个覆盖文件，分别为 Seeed GMSL 1X4 3G、Seeed GMSL 1X4 6G、Seeed GMSL 1X4 和 Orbbec Gemini 335Lg。它们分别对应 SG3S 的 3G 摄像头、SG2 和 SG8S 的 6G 摄像头以及 Orbbec 摄像头。如图 3 所示，请根据摄像头型号配置 IO 文件。
:::

**步骤 2.** 安装视频接口配置工具。

```bash
sudo apt update
sudo apt install v4l-utils wmctrl
```
<!-- 
### 使用 Gemini 335Lg 摄像头

首次启动时，可能需要更新固件。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="更新 Gemini 335Lg 相机固件的终端输出"/>
</div>

打开数据流后，即可查看摄像头的视频。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="ROS 中 Gemini 335Lg 摄像头的话题或设备列表"/>
</div> -->

### 使用 SGxxx 系列摄像头

**步骤 1.** 设置帧同步模式（默认未启用！）。

:::info
这里演示如何配置不同型号和分辨率的摄像头。
:::

```bash
#enables frame synchronization
v4l2-ctl -d /dev/video0 --set-ctrl=trig_mode=1
#Set the frame rate of the camera
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 --stream-mmap -d /dev/video0
#Set the camera format
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 -d /dev/video0
```

:::note
`trig_mode = 1` 启用帧同步，而 `trig_mode = 0` 禁用帧同步。默认设置为禁用帧同步。

`--set-fmt-video` 后面填写根据所连接摄像头选择的分辨率。目前有三个 sensor_mode 选项，每个选项对应不同的分辨率。

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**步骤 2.** 启动摄像头。

```bash
gst-launch-1.0 \
    v4l2src device=/dev/video0 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video1 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video2 ! \
    video/x-raw,format=YUY2,width=1536,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video3 ! \
    video/x-raw,format=YUY2,width=3840,height=2160,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_preview.png" alt="SGxxx 系列 GMSL 摄像头实时预览窗口"/>
</div>

## 资源

- [reComputer Robotics J501 载板原理图](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer%20Robotics%20J501%20Main%20Board%20for%20Jetson%20AGX%20Orin_V1.0_SCH_2512161.pdf)
- [reComputer Robotics J501 载板数据手册](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer_robotics_J501_datasheet.pdf)
- [Seeed NVIDIA Jetson 产品目录](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Nvidia Jetson 产品对比](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Seeed Nvidia Jetson 成功案例](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson 单页简介](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)
- [Seeed L4T 源代码](https://github.com/Seeed-Studio/Linux_for_Tegra)

<!-- - [reComputer Robotics 3D 文件](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp) -->
<!-- - [机械文档-reComputer Robotics PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf) -->
## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
