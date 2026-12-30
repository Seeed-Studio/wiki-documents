---
description: 本 Wiki 介绍 Seeed AGX Orin Dev Kit（reComputer Classic J501）的产品特性、规格和硬件概览，如何烧录 JetPack 7.2 或 6.2.2 系统镜像，以及如何使用 M.2 Key M/E、10GbE 以太网、USB、40 针扩展排针（GPIO/I2C/SPI/UART/CAN/PWM）、摄像头、音频、PCIe 和 RTC 等接口，帮助您快速上手基于 Jetson AGX Orin 的边缘 AI 和具身智能开发。
title: reComputer Classic J501 入门指南
tags:
  - reComputer Classic J501
  - Seeed AGX Orin Dev Kit
  - 刷写 JetPack
  - 接口使用
  - Jetson AGX Orin
  - 具身智能
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg
slug: /ai_robotics_seeed_agx_orin_dev_kit_getting_started
sku: 100003716,100006184
last_update:
  date: 12/01/2026
  author: Zuhao
createdAt: '2026-05-26'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/cn/ai_robotics_seeed_agx_orin_dev_kit_getting_started/
---

# 烧录 JetPack 和接口使用 | reComputer Classic J501

reComputer Classic J501 是一款基于 NVIDIA® Jetson AGX Orin™ 模块（32GB/64GB）的高性能紧凑型边缘 AI 计算机，J5011（32GB，JetPack 7.2 超级模式）可提供高达 241 TOPS 的算力，J5012（64GB）可提供高达 275 TOPS 的算力，可直接替代 NVIDIA Jetson AGX Orin 开发者套件。它配备 1 个 10GbE 以太网接口、4 个 USB 3.2 Type-A 接口、M.2 Key M（NVMe Gen4）和 Key E（WiFi/BT）插槽、一个 PCIe 扩展插槽、一个 40 针扩展排针以及 8 通道 MIPI CSI 摄像头扩展接口，可为大模型部署、视觉语言导航（VLN）和视觉语言动作（VLA）等工作负载提供边缘侧推理能力。

该产品支持 JetPack 7.2（兼容 JetPack 6.2），支持烧录 NVIDIA 官方 BSP 并通过 `sudo apt upgrade` 更新系统，兼容 CUDA、TensorRT、DeepStream、Isaac ROS、PyTorch 和 ROS 2/1 等工具链和框架，加速自主机器人、智能视觉和多传感器融合等边缘 AI 系统的开发。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" alt="reComputer J501 烧录 JetPack 与接口使用概览"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 J5011（32GB）🖱</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 J5012（64GB）🖱</font></span></strong>
    </a>
</div>

## 主要特性

- **高性能 AI**：搭载 Jetson AGX Orin 32/64GB 模块、Ampere 架构 GPU 和 NVDLA v2.0，J5011 在 JetPack 7.2 超级模式下可提供高达 241 TOPS 的算力，J5012 可提供高达 275 TOPS 的算力（INT8），面向大语言模型部署和具身智能应用
- **完全兼容 NVIDIA Jetson 生态系统**：支持烧录 NVIDIA 官方 BSP、通过 `sudo apt upgrade` 更新系统，以及通过 SDK Manager 配置环境；CUDA / TensorRT / DeepStream 开箱即用
- **丰富的连接接口**：M.2 Key M（NVMe Gen4）+ M.2 Key E（WiFi/BT）；1 个 10GbE；4 个 USB 3.2 Type-A；2 个 USB Type-C（供电 / 恢复）
- **功能齐全的扩展接口**：PCIe 插槽（电气规格为 x8）；40 针排针（I2C、I2S、SPI、UART、GPIO、CAN、PWM）；8 个 CSI 摄像头 BTB 连接器
- **适用于机器人应用**：支持 ROS 2/1 和 Isaac ROS；原生 CAN0/CAN1；针对 AMR 和自动化场景优化
- **人性化设计**：19V 适配器 + DC 9–20V 宽范围输入；0~40°C 工作温度；自动上电（短接自动化排针的 5-6 引脚）

## 规格

### Jetson AGX Orin 系统级模块

| 项目          | reComputer Classic J501（32G / J5011）                 | reComputer Classic J501（64G / J5012）                  |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| 模块        | NVIDIA Jetson AGX Orin 32GB                           | NVIDIA Jetson AGX Orin 64GB                            |
| AI 性能 | 241 TOPS（INT8，超级模式）                                      | 275 TOPS（INT8）                                        |
| GPU           | 1792 核 NVIDIA Ampere，56 个 Tensor 核心              | 2048 核 NVIDIA Ampere，64 个 Tensor 核心               |
| CPU           | 8 核 Arm Cortex-A78AE，2MB L2 + 4MB L3              | 12 核 Arm Cortex-A78AE，3MB L2 + 6MB L3              |
| 内存        | 32GB 256 位 LPDDR5 @ 204.8 GB/s                      | 64GB 256 位 LPDDR5 @ 204.8 GB/s                       |
| 视频编码（H.265） | 1×4K60 \| 3×4K30 \| 6×1080p60 \| 12×1080p30    | 2×4K60 \| 4×4K30 \| 8×1080p60 \| 16×1080p30            |
| 视频解码（H.265） | 1×8K30 \| 2×4K60 \| 4×4K30 \| 9×1080p60 \| 18×1080p30 | 1×8K30 \| 3×4K60 \| 7×4K30 \| 11×1080p60 \| 22×1080p30 |
| 深度学习 / 视觉加速器 | 2× NVDLA v2.0 / PVA v2.0                      | 2× NVDLA v2.0 / PVA v2.0                               |
| 板载存储 | 64GB eMMC 5.1                                       | 64GB eMMC 5.1                                          |
| 功耗         | 15W – 60W（超级模式）                                             | 15W – 60W                                              |

:::note
上述 J5011 数据适用于 **JetPack 7.2 超级模式**，需使用支持超级模式的 BSP 和相应的功耗配置。241 TOPS 为稀疏 INT8 峰值性能。15–60 W 范围表示**模块功耗预算**；载板和外设会增加系统总功耗。请参阅 [J5011 产品规格](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html)和 [NVIDIA 功耗模式及模块 TDP 文档](https://docs.nvidia.com/jetson/archives/r39.2/DeveloperGuide/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html)。
:::

### 载板规格

| 项目       | 规格                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------- |
| 机械尺寸 | 110mm × 110mm × 73mm                                                                                |
| 显示    | 1× DP（附带 DP→HDMI 线缆）                                                                      |
| 网络 | 1× RJ45 10GbE（J17）                                                                                 |
| M.2        | 1× M.2 Key M（J4，NVMe 2280，Gen4，附带 128G SSD）；1× M.2 Key E（J5，2230 WiFi/BT，附带模块） |
| USB        | 4× USB 3.2 Type-A（J24/J33）；1× USB 3.0 Type-C（供电）；1× USB 3.0 Type-C（恢复）；1× Micro USB（J26，调试） |
| PCIe       | 1× PCIe 插槽（J6，UPHY 块 1 ×8，控制器 #5）                                                    |
| 扩展 IO | 40 针排针（J30：I2C、I2S、SPI、UART、GPIO、CAN、PWM）                                          |
| 摄像头     | BTB 摄像头连接器（J509，CSI0–CSI7，8×2 通道）                                                    |
| 风扇        | 1× 4 针 5V PWM 风扇连接器（J9，PWM + TACH）                                                      |
| 按钮 / LED | 1× 恢复 + 1× 复位 + 1× 电源；1× PWR/ACT 绿色 LED                                             |
| RTC        | 1× RTC 2 针排针（J13）                                                                           |
| 其他     | 音频面板排针（J511）；自动化排针（J42）；JTAG 排针（J502）                              |
| 电源输入 | DC 电源插孔，DC 9–20V（附带 19V 适配器）                                                           |
| 软件   | JetPack 7.2（兼容 JetPack 6.2）                                                           |
| 工作温度 | 0~40°C                                                                                   |

## 硬件概览

**侧视图 1** — 按钮 / 电源 / 网络 / 显示：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_1.png" alt="reComputer J501 硬件侧视图，含端口与连接器"/>
</div>

1. 电源按钮  2. 恢复按钮  3. 复位按钮  4. LED - 电源/活动  5. USB Type-C - 供电  6. DC 5525 9~20V（DC 电源插孔）  7. 10 GbE（万兆以太网接口）  8. USB Type-A × 2  9. DisplayPort 接口

**侧视图 2** — 扩展接口：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_2.png" alt="reComputer J501 另一侧视图，展示端口与安装点"/>
</div>

1. PCIe x16 扩展接口  2. 用于烧录的 USB Type-C 接口  3. 40 针连接器（40 针扩展排针）  4. USB 3.2 Type-A × 2

**底视图** — 内部载板接口：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_bottom_view.png" alt="reComputer J501 底部视图，展示散热器通风口与安装孔"/>
</div>

1. 自动化排针（J42）  2. RTC 电池连接器（J13）  3. JTAG 排针（J502）  4. M.2 Key E（附带 WiFi/BT 模块）  5. 音频排针（J511）  6. 摄像头连接器（J509）  7. M.2 Key M（附带 128G SSD）

## 📦 烧录 JetPack 操作系统

### 支持的模块

- [NVIDIA® Jetson AGX Orin™ 64GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ 32GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### 准备工作

- Ubuntu 主机
- reComputer Classic J501
- USB Type-C 数据传输线
- 19V 电源适配器

:::info

我们建议使用实体 Ubuntu 主机，而不是虚拟机。
请参考下表准备主机。

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td rowspan="2"> JetPack 版本 </td>
        <td class="dbon" colspan="3"> Ubuntu 版本（主机） </td>
    </tr>
    <tr>
        <td> 20.04 </td>
        <td> 22.04 </td>
        <td> 24.04 </td>
    </tr>
    <tr>
        <td> JetPack 7.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> ✅ </td>
    </tr>
    <tr>
        <td> JetPack 6.2.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> — </td>
    </tr>
  </tbody>
</table>

<p><strong>注意：</strong> 对于 JetPack 7.2，Ubuntu 24.04 仅支持烧录和安装目标设备端组件。如果需要主机开发组件，请使用 Ubuntu 20.04 或 22.04。</p>

:::

### 准备 JetPack 镜像

在此，我们需要将与所用 Jetson 模块对应的系统镜像下载到 Ubuntu 主机：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>JetPack 版本</th>
      <th>Jetson 模块</th>
      <th>下载链接</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td>AGX Orin 64GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBO6K-vbZtNQrhyL3ZfEJH2AUCoIRVNqDCcmA9QsbABiJA">下载</a></td>
      <td>07bb83b8b0fced67a71126ada26076a0<br />76bdefee394d0647429ef9c15bab0f6b</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCQ4t5XnL9sS7StIWTe2d08AQy2N6Su32eg5pZ3IrvfFBs">下载</a></td>
      <td>55e2acfbec97313dbacb04c80c668442<br />2e169c1e5299228d424f8807bd7be4bd</td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.2</td>
      <td>AGX Orin 64GB (J5012)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBGLAbtol-5Tabv8UHZ115dAdM4GiHvKgHWH0_8wzV3DfY">下载</a></td>
      <td>未提供</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB (J5011)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB38PmJccA9QIwcmEPXLMm-AZNBKqdpwBOXBTW44fJv9Ls">下载</a></td>
      <td>未提供</td>
    </tr>
  </tbody>
</table>
</div>

:::note
Classic J501 **没有 GMSL 接口**。本文的烧录示例基于 **64GB** 版本。镜像文件名的格式为 `mfi_seeed-agx-orin-64g-<JetPack version>-<L4T version>-<date>.tar.gz`，解压后会得到同名目录（以下示例使用 `mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04`；请以实际下载的文件名为准）。
:::

:::danger
JetPack 镜像文件较大，下载可能需要约 60 分钟。请耐心等待下载完成。
:::

:::info
要验证下载的固件是否完整，可以比对 SHA256 哈希值。

JetPack 6.2.2 镜像的 SHA256 值尚未提供。

在 Ubuntu 主机上打开终端，运行命令 `sha256sum <File>`，获取下载文件的 SHA256 哈希值。如果得到的哈希值与 Wiki 中提供的 SHA256 哈希值一致，则表明下载的固件完整无损。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_sha256sum.png" alt="使用 sha256sum 校验和验证 JetPack 镜像的终端输出"/>
</div>
:::

⚙️ **SEEED Jetson 载板的所有 `.dts` 文件和其他源代码均可从以下位置下载：** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### 进入强制恢复模式

<details>

<summary> 分步说明 </summary>

在继续安装步骤之前，需要确保载板处于强制恢复模式。

📌 关键硬件位置（另请参阅本文的“硬件概述”）：

| 组件           | 位置                                               | 说明                                                                  |
| ------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 恢复按钮     | 侧视图 1，标号 2                                  | 载板上有 1 个恢复按钮（与电源按钮和复位按钮位于同一侧）       |
| 恢复 USB-C 端口 | 侧视图 2，标号 2（用于烧录的 USB Type-C 端口）        | 用于固件烧录的专用 USB Type-C 端口，在数据手册中标为 1 个 USB 3.0 Type-C（恢复）端口，用于烧录 |
| 其他 USB 端口     | Type-C（电源）/ Micro-B（调试）/ 4 个 USB 3.2 Type-A   | **请勿将其他端口误认为恢复端口并连接**                                |

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_recovery_button.png" alt="reComputer J501 强制恢复模式的恢复按钮位置"/>
</div>

**步骤 1.** 使用 USB Type-C 数据线将载板上的**用于烧录的 USB Type-C 端口**（侧视图 2，标号 2）连接到 Ubuntu 主机。

**步骤 2.** 按住恢复按钮（侧视图 1，标号 2）。

**步骤 3.** 连接电源（DC 5525，9–20V / 19V 适配器）。

**步骤 4.** 松开恢复按钮。

**步骤 5.** 在 Linux 主机上打开终端窗口并输入命令 `lsusb`。如果返回内容中包含与所用 Jetson 核心模块对应的以下输出之一，则表示载板已进入强制恢复模式。

- 对于 AGX Orin 64GB：**0955:7023 NVidia Corp**
- 对于 AGX Orin 32GB：**0955:7223 NVidia Corp**

下图是 AGX Orin 64GB 的示例：

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_lsusb_recovery.png" alt="显示刷写前 Jetson 恢复设备的 lsusb 输出"/>
</div>

</details>

### 向 Jetson 烧录系统

**步骤 1：** 解压下载的镜像文件（以 64GB 版本为例）：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04.tar.gz
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_extract_image.png" alt="解压 JetPack 镜像 tar.gz 压缩包的终端命令"/>
</div>

**步骤 2：** 执行以下命令，将 JetPack 系统烧录到 NVMe SSD：

```bash
cd mfi_xxxx
# For example: cd mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_start.png" alt="终端 cd 命令进入 JetPack 刷写目录"/>
</div>

如果烧录成功，您将看到以下输出（`Successfully flashed the QSPI` / `Successfully flashed the eMMC` / `Flashing success`）：

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_success.png" alt="显示 JetPack 烧录成功完成的终端输出"/>
</div>

:::note
烧录命令可能需要运行 2–10 分钟。
:::

**步骤 3：** 使用 DP 线缆（或随附的 DP→HDMI 线缆）连接显示器，启动设备并完成系统初始配置（语言、用户名、网络等）。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_boot_desktop.png" alt="reComputer J501 在 JetPack 启动并登录后的桌面"/>
</div>

## 🔌 接口使用

下面将介绍 reComputer Classic J501 载板上的各种接口及其使用方法。

## M.2 Key M

J501 配备 1 个 M.2 Key M 插槽（J4），支持 **PCIe Gen4 x4 NVMe SSD**（2280 尺寸），包装内附带一个 128G SSD。

### 支持的 SSD 如下

- [128GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### 硬件连接

M.2 Key M 的位置如“硬件概述”中的底视图标号 7 所示。拆下外壳螺丝后，将 NVMe SSD 插入插槽并用螺丝固定。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_m_ssd.jpg" alt="已安装 NVMe SSD 以扩展存储的 M.2 Key M 插槽"/>
</div>

### 使用说明

在 Jetson 设备上打开终端，输入以下命令以测试 SSD 的状态和读写速度。

**步骤 1.** 检查 SSD 基本信息：

```bash
nvme list
```

**步骤 2.** 检查 SSD 健康状态（SMART 信息）：

```bash
sudo nvme smart-log /dev/nvme0n1
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_nvme_status.png" alt="检查 M.2 Key M 上 NVMe SSD 状态的终端输出"/>
</div>

**步骤 3.** 测试写入性能：

```bash
mkdir -p ~/ssd
dd if=/dev/zero of=~/ssd/test bs=1024M count=5 conv=fdatasync
```

**步骤 4.** 测试读取性能（先清除页面缓存，避免从内存中读取）：

```bash
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
dd if=~/ssd/test of=/dev/null bs=1024M
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_ssd_speed.png" alt="显示 NVMe SSD 速度测试结果的终端输出"/>
</div>

:::danger
测试完成后，请运行 `sudo rm ~/ssd/test` 命令删除测试文件。
:::

## M.2 Key E（WiFi/蓝牙）

M.2 Key E 插槽（J5）支持 M.2 2230 Wi-Fi / 蓝牙模块，用于无线连接，包装内附带一个 WiFi/蓝牙模块。

### 硬件连接

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_e_wifi.jpeg" alt="已安装 Wi-Fi 模块以实现无线连接的 M.2 Key E 插槽"/>
</div>

:::tip

**注意：使用此接口前，必须拆下外壳螺丝，将 WiFi/蓝牙模块安装到 M.2 Key E 插槽中（参见“硬件概述”底视图中的标号 4），并连接天线。**
:::

### 使用说明

**步骤 1.** 检查 WiFi 模块的 PCIe 识别情况：

```bash
lspci | grep -i network
```

**步骤 2.** 检查当前连接状态：

```bash
iw dev <wlanX> link
```

**步骤 3.** 扫描附近的 WiFi 网络：

```bash
nmcli -f active,ssid,signal,freq dev wifi list
```

**步骤 4.** 确认模块支持的频段（频段 1 = 2.4GHz，频段 2 = 5GHz）：

```bash
iw phy phy0 info | grep -E "Band [0-9]"
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2e_wifi_test.png" alt="测试 M.2 Key E 模块 Wi-Fi 接口的终端输出"/>
</div>

**性能测试：**
要测试 Wi-Fi 性能，请使用以下命令（将 IP 地址替换为测试服务器的地址）：

```bash
# On server: iperf3 -s
# On client:
iperf3 -c your_server_ip
```

可通过 M.2 Key E 插槽使用蓝牙功能（使用 `bluetoothctl` 扫描和配对）。

## 以太网

Classic J501 提供 1 个 RJ45 10GbE 端口（J17），支持万兆以太网，并向下兼容较低速率。

**各端口的 LED 指示灯（正常工作状态）：**

- **绿色 LED：** 常亮表示链路已建立
- **LED 闪烁：** 表示网络正在传输数据

使用 `ethtool` 验证 PHY 是否正常工作并查看支持的速率模式（未连接网线时，“Link detected”显示 no 属于正常现象）：

```bash
sudo ip link set end0 up
sudo ethtool end0
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_ethernet_ethtool.png" alt="显示 Ethernet 链路速率和双工模式的 ethtool 终端输出"/>
</div>

要测试以太网端口速率，请按以下方式使用 `iperf3`（需要使用网线连接到对端服务器）：

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` 是 iperf3 服务器的 IP 地址。客户端将连接到该服务器以执行带宽测试。
`<bind_ip>` 将指定的本地 IP 地址绑定为测试流量的源地址。
:::

## LED

J501 配备一个状态指示 LED：

- **PWR/ACT LED：** 电源 / 系统活动状态（绿色）

## USB

Classic J501 提供 4 个 USB 3.2 Type-A 端口（J24/J33，10Gbps，仅支持主机模式，用于连接高速外设、存储设备或摄像头）、1 个 USB 3.0 Type-C 电源端口、1 个 USB 3.0 Type-C 恢复端口（烧录端口）和 1 个 Micro USB 调试端口（J26）。

### USB 总线拓扑

使用 `lsusb -t` 查看设备树，并检查各 USB 端口和外设的连接状态及协商速率：

```bash
lsusb -t
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_usb_topology.png" alt="显示 USB 设备拓扑的 lsusb 终端输出"/>
</div>

### USB-A 速率测试

创建脚本以测试 USB 设备速率：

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

为脚本添加执行权限并进行测试：

```bash
sudo chmod +x test_usb.sh
./test_usb.sh /mnt          # If your USB drive is mounted at /mnt
# Or
./test_usb.sh /media/usb    # If your USB drive is mounted at /media/usb
# Or
./test_usb.sh /path/to/your/usb/mount_point
```

:::note
请先使用 `df -h` 或 `lsblk` 命令确认 USB 设备的实际挂载点！
:::

### Micro USB 调试串口

使用此串口和 Micro-USB 线缆，可以在电脑端监控输入和输出的调试信息。

**步骤 1.** 打开串口工具（此处以 MobaXterm 工具为例）并创建新会话。

**步骤 2.** 选择 Serial 工具。

**步骤 3.** 选择对应的串口，将波特率设置为 **115200**，然后点击 "OK"。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_mobaxterm_serial_session.png" alt="已连接到 reComputer 调试口的 MobaXterm 串口会话"/>
</div>

**步骤 4.** 使用用户名和密码登录 reComputer Classic J501。

## 风扇

Classic J501 提供 1 个 4 针 5V PWM 风扇接口（J9），引脚定义为 GND / 电源 / FAN_TACH（转速检测）/ FAN_PWM（转速控制）。PWM 控制可根据系统温度动态、精确地调节转速，在实现高效散热的同时降低噪声和功耗。

### 使用说明

**手动 PWM 控制：**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

:::note
默认散热策略已在 `/etc/nvpmodel.conf` 中预先配置。有关自定义配置，请参阅 [NVIDIA Jetson Linux 开发者指南](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)。
:::

此外，我们还可以使用 `jtop` 工具手动设置风扇转速。

可以在终端中输入以下命令来安装 **jtop**：

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

然后重启 reComputer Classic J501：

```bash
sudo reboot
```

安装 **jtop** 后，可以在终端中启动它：

```bash
jtop
```

## 40 针扩展排针（GPIO / I2C / SPI / UART / CAN / I2S / PWM）

Classic J501 的 40 针排针（J30，参见“硬件概览”的侧视图 2，标号 3）兼容 Raspberry Pi 排针外形规格，提供：2 路 I2C（I2C2/I2C4）、SPI1（双片选）、UART1（TX/RX/RTS/CTS）、I2S2、**原生 CAN0/CAN1**、PWM01 和多个 GPIO。

排针的物理位置如下图所示（绿色箭头所指，位于 USB Type-A 端口旁）：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_photo.png" alt="reComputer J501 板上的 40 针扩展排针"/>
</div>

引脚定义如下图所示：

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_pinout.png" alt="GPIO、I2C、SPI、UART、CAN、I2S、PWM 的 40 针排针引脚图"/>
</div>

:::note
图中的 GPIOxx 标注是兼容 Raspberry Pi 的编号；部分标注与数据手册中的 J30 引脚表不一致（例如，引脚 3/5 的图标显示为 I2C5，而数据手册中为 I2C4，以及 I2S 缩写等）。官方命名以数据手册的引脚表为准（引脚 3/5 对应模块焊球位置 E60/D61 = I2C4_DAT/CLK）。
:::

### GPIO 操作

使用 libgpiod 工具操作 GPIO（首先使用 `gpioinfo` 查询芯片和线路编号）：

```bash
gpioinfo
sudo gpioset --mode=wait <gpiochipX> <line>=1   # set output high
sudo gpioget <gpiochipX> <line>                 # read input
```

### SPI 回环测试

**步骤 1.** 加载 spidev 模块：`sudo modprobe spidev`

**步骤 2.** 检查设备节点：`ls /dev/spidev*`

**步骤 3.** 获取并编译测试代码：

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**步骤 4.** 将所选 SPI 的 MOSI 和 MISO 短接（回环），然后运行测试（40 针排针的 SPI1 通常为 `/dev/spidev0.0`；请以 `ls /dev/spidev*` 显示的实际节点为准）：

```bash
sudo ./spidev_test -v -D /dev/spidev0.0 -s 100000
```

**步骤 5.** 如果 TX 和 RX 数据一致，则回环测试成功。

### UART 测试

40 针排针上的 UART1（引脚 8/10/11/36）可以连接到 USB 转串口适配器，并使用 CuteCom 进行测试：

```bash
sudo apt-get install cutecom
sudo cutecom
```

串口参数：设备 `/dev/ttyTHS1`（40 针排针的 UART1，请以实际节点为准），波特率 115200，8N1，无流控。

### CAN 通信

40 针排针提供 CAN0（引脚 29/31）和 CAN1（引脚 33/37）。这 4 个引脚是直接连接到 AGX Orin 模块的 **3.3V TTL 电平** CAN 控制器信号（CANx_DOUT = 控制器 TX，CANx_DIN = 控制器 RX）。**载板上没有板载 CAN 收发器**，排针上也没有可直接接线的 CAN_H/CAN_L；联网前需要外接 3.3V CAN 收发器（例如 SN65HVD230 / TCAN332，NVIDIA 官方推荐 SN65HVD230）。

回环测试需要 2 个收发器：在 TTL 侧，连接收发器的 TXD→CANx_DOUT、RXD←CANx_DIN、VCC→3.3V（引脚 1/17）、GND→地；交叉连接总线侧（CAN0_H↔CAN1_H、CAN0_L↔CAN1_L，总线两端各接一个 120Ω 终端电阻），然后即可进行回环测试：

:::note
已确认（根据数据手册中的 40 针引脚表）：J30 的 CAN 引脚是来自模块焊球位置的直连信号（CAN0_DIN=F58、CAN0_DOUT=D59、CAN1_DOUT=H61、CAN1_DIN=B61）；数据手册中没有任何位置标注板载收发器，这与 NVIDIA AGX Orin DevKit 的 40 针定义一致；NVIDIA 官方文档明确要求外接 ≥3.3V CAN 收发器。
:::

#### 经典 CAN 模式

```bash
# Configure and bring up the interfaces (Classic CAN, 1 Mbps example)
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can0 up
sudo ip link set can1 up

# One terminal receives, the other sends
candump can1 &
cangen can0 -g 10
```

#### CAN-FD 模式

```bash
sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 fd on berr-reporting on restart-ms 100
sudo ip link set can0 up
```

## 摄像头接口

Classic J501 通过一个 120 针 BTB 连接器（J509，参见“硬件概览”的底视图，标号 6）引出 CSI0–CSI7（8 个双通道 MIPI CSI 端口），并提供摄像头 I2C、主时钟（MCLK）、掉电/复位、帧同步（FRSYNC）以及 2.8V/1.8V/3.3V 摄像头电源，适用于多摄像头同步感知方案。

### 硬件连接

此接口采用 BTB（板对板）形式，需要使用 Seeed 或自行开发的摄像头转接板/FPC 排线。

### 使用说明

**步骤 1.** 检查设备节点：`ls /dev/video*`

**步骤 2.** 使用 GStreamer 预览（示例）：

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
video/x-raw,width=1920,height=1080,framerate=30/1 ! \
videoconvert ! xvimagesink
```

## 音频接口

10 针音频面板排针（J511，参见“硬件概览”的底视图，标号 5）：双麦克风输入（IN1P/IN2P）、立体声耳机输出（HPO_L/HPO_R）、插孔/插入检测。

连接音频面板板卡后，您可以在 Ubuntu 声音设置中选择相应的输入/输出设备，进行录音和播放测试：

```bash
arecord -l   # list capture devices
aplay -l     # list playback devices
arecord -d 5 test.wav && aplay test.wav
```

## 显示接口（DP）

Classic J501 配备 1 个 DisplayPort 接口。您可以使用 DP 线缆直接连接显示器，也可以使用随附的 **DP→HDMI 线缆**连接 HDMI 显示器，支持桌面和多流视频渲染输出。

## PCIe 扩展插槽

板载 PCIe 插槽（J6，参见“硬件概述”的侧视图 2，标号 1）采用 x16 物理规格，电气规格为 **x8**（UPHY 块 1 通道 0–7，PCIe 控制器 #5），提供 12V/3.3V 电源和完整的控制信号（PERST#/CLKREQ#/WAKE#/在位检测），可用于扩展网卡、采集卡、NVMe 转接卡等。

```bash
sudo lspci            # check whether the PCIe device is detected
sudo lspci -vvv -s <BDF>
```

## RTC

Classic J501 通过 RTC 2 针排针（J13，PMIC_BBATT，参见“硬件概述”的底视图，标号 2）连接外部备用电池，在断电期间保持计时。

**步骤 1.** 连接 RTC 电池（注意极性）。

**步骤 2.** 启动设备，进入 `Settings > Date & Time`，连接网络并选择 **Automatic Date & Time**（或手动设置）。

:::note
如果尚未连接互联网，可以在此处手动设置日期和时间。
:::

**步骤 3.** 打开终端窗口并执行以下命令，检查硬件时钟时间：

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**步骤 4.** 断开网络连接并重启设备，验证时间是否保持。

## 自动化排针（自动开机 / 远程电源控制）

自动化排针 J42（参见“硬件概述”的底视图，标号 1）提供的信号包括 FORCE_RECOVERY_N（引脚 2）、SYS_RESET_N（引脚 3）、电源按钮信号（引脚 4）、PD 控制器输出/ACOK（引脚 5/6）、MODULE_SLEEP_N（引脚 7）、过流指示信号 SYSTEM_OC_N（引脚 8）和网络唤醒信号（引脚 9，GPIO38）。

:::note
**短接引脚 5 和 6** 可启用自动开机，适用于无人值守设备。
:::

## 资源

- [reComputer Classic J5011（32GB）产品页面](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html)
- [reComputer Classic J5012（64GB）产品页面](https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html)
- [reComputer Classic J501 数据手册（PDF 下载）](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_j501_datasheet.pdf)
- [NVIDIA Jetson AGX Orin 模块数据手册（PDF 下载）](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/AGX_P3737_A05_V1_20260605.pdf)
- [reComputer Classic J501 3D 模型（STP 下载）](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_J501.stp)
- [Seeed NVIDIA Jetson 产品目录](https://www.seeedstudio.com/nvidia.html)
- [Seeed 的 L4T（Linux_for_Tegra）源代码](https://github.com/Seeed-Studio/Linux_for_Tegra)
- [NVIDIA Jetson AGX Orin 文档](https://developer.nvidia.com/embedded/jetson-agx-orin)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
