---
description: '开始使用 reComputer J601 完整系统：Jetson AGX Thor 配置、硬件概述和 JetPack 7.2 烧录。'
title: reComputer J601 入门指南
keywords:
  - reComputer J601
  - AGX Thor
  - Jetson
  - 边缘 AI 计算机
  - 机器人技术
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/getting_started
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/cn/jetson/recomputer_j601/getting_started/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer J601 入门指南

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">机器人与物理 AI · NVIDIA Jetson AGX Thor</span>
    <h2>将 Jetson AGX Thor 引入您的机器人系统</h2>
    <p>reComputer J601 是一款基于 J601 载板和 NVIDIA Jetson AGX Thor 构建的带外壳边缘 AI 计算机。其 T5000 和 T4000 配置集成了多摄像头连接、高速以太网和隔离式机器人 I/O，适用于感知、传感器融合和具身 AI 开发。</p>
    <div className="jetson-product-actions">
      {/* TODO: Replace the store search with the complete-system product URL when available. */}
      <a className="jetson-product-button" href="https://www.seeedstudio.com/catalogsearch/result/?q=reComputer%20J6015" target="_blank" rel="noopener noreferrer">购买 · reComputer J6015 ↗</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#烧录-JetPack">从 JetPack 开始 ↓</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png" alt="reComputer J6015 complete system with NVIDIA Jetson AGX Thor" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>高达 2070 TFLOPS</strong><span>搭载 Jetson AGX Thor T5000 模块时的 AI 性能</span></div>
  <div className="jetson-product-fact"><strong>最多 4× 10GbE</strong><span>T5000 配备四个 RJ45 端口；T4000 配备三个</span></div>
  <div className="jetson-product-fact"><strong>最多 8× GMSL2</strong><span>通过两块 GMSL 扩展板实现多摄像头输入</span></div>
  <div className="jetson-product-fact"><strong>19–48 V 直流</strong><span>通过 XT30 电源连接器实现宽范围输入</span></div>
</div>

## 选择您的 Jetson 配置

选择符合您计算和连接需求的配置。**J6015 使用 Jetson AGX Thor T5000**，而 **J6014 使用 Jetson AGX Thor T4000**。重新烧录时，请选择与系统中安装的模块相匹配的 BSP 软件包。

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">T5000 配置</span>
    <h3>reComputer J6015</h3>
    <p>对于具有四个可用 10GbE 端口和四个隔离式 CAN 接口的配置，请使用 T5000 BSP。</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T5000</span><span>4× 10GbE</span><span>4× CAN FD</span></div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">T4000 配置</span>
    <h3>reComputer J6014</h3>
    <p>对于具有三个可用 10GbE 端口和两个隔离式 CAN 接口的配置，请使用 T4000 BSP。</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T4000</span><span>3× 10GbE</span><span>2× CAN FD</span></div>
  </article>
</div>

模块参考：[NVIDIA Jetson AGX Thor T5000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T5000-Module-p-6938.html) 和 [NVIDIA Jetson AGX Thor T4000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T4000-Module-p-6939.html)。

## 为什么选择 reComputer J601

<div className="jetson-product-feature-grid">
  <div className="jetson-product-feature"><strong>多摄像头感知</strong><span>GMSL 扩展板最多支持八个 GMSL2 摄像头，用于环视感知和传感器融合。</span></div>
  <div className="jetson-product-feature"><strong>高速网络</strong><span>最多四个 10GbE RJ45 连接可在传感器、计算节点和开发系统之间传输数据。</span></div>
  <div className="jetson-product-feature"><strong>机器人 I/O</strong><span>隔离式 CAN FD、RS-232/422/485、I2C、I2S 和数字 I/O 可连接控制器、传感器和执行器。</span></div>
  <div className="jetson-product-feature"><strong>模块化扩展</strong><span>M.2 Key M 支持 NVMe 2280 SSD；Key E 和 Key B 支持兼容的 Wi-Fi/蓝牙和 4G/5G 模块。</span></div>
  <div className="jetson-product-feature"><strong>开发连接</strong><span>四个 USB 3.2 Type-A 端口和 HDMI 2.1 可连接外设及显示器，另有独立的调试和恢复 USB-C 端口。</span></div>
  <div className="jetson-product-feature"><strong>物理 AI 工作流程</strong><span>遵循各框架的平台要求，使用 NVIDIA Isaac、ROS、PyTorch 和 Hugging Face 等框架在 Jetson 上进行开发。</span></div>
</div>

## 规格

J601 平台提供以下接口。Wi-Fi/蓝牙和蜂窝网络连接需要兼容的扩展模块；GMSL 摄像头和分线电缆必须与已安装的 GMSL 扩展硬件相匹配。

<div className="jetson-product-table-wrap">
<table>
  <thead><tr><th scope="col">接口 / 属性</th><th scope="col">reComputer J601</th></tr></thead>
  <tbody>
    <tr>
      <td>Jetson 配置</td>
      <td>J6015：NVIDIA Jetson AGX Thor T5000<br />J6014：NVIDIA Jetson AGX Thor T4000</td>
    </tr>
    <tr>
      <td>显示</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>4x USB 3.2 Type-A（10Gbps，主机），1x USB 2.0 Type-C（调试），1x USB 3.0 Type-C（恢复）</td>
    </tr>
    <tr>
      <td>以太网</td>
      <td>T5000 配备 4x RJ45 10GbE；T4000 配备 3x RJ45 10GbE</td>
    </tr>
    <tr>
      <td>M.2 Key M</td>
      <td>1x M.2 Key M，用于 PCIe Gen 4 NVMe 2280 SSD</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>1x M.2 Key E，用于 M.2 2230 Wi-Fi 模块</td>
    </tr>
    <tr>
      <td>M.2 Key B</td>
      <td>1x M.2 Key B，用于 4G/5G 模块</td>
    </tr>
    <tr>
      <td>串口</td>
      <td>1x RS-232/422/485（DB9 连接器）</td>
    </tr>
    <tr>
      <td>JST 端口</td>
      <td>T5000 配备 4x CAN 或 T4000 配备 2x CAN，另有 1x RS-485、1x I2S、1x I2C、4x GPI 和 4x GPO</td>
    </tr>
    <tr>
      <td>音频</td>
      <td>1x 麦克风输入和 1x 音频输出</td>
    </tr>
    <tr>
      <td>内部风扇连接</td>
      <td>1x 4 针风扇连接器（12V PWM）</td>
    </tr>
    <tr>
      <td>内部 RTC 连接</td>
      <td>1x RTC 2 针排针</td>
    </tr>
    <tr>
      <td>LED 指示灯</td>
      <td>电源、存储活动和用户可控 RGB 指示灯</td>
    </tr>
    <tr>
      <td>按钮</td>
      <td>1x 恢复按钮和 1x 重置按钮</td>
    </tr>
    <tr>
      <td>GMSL</td>
      <td>2x Mini-Fakra 连接器，最多支持 8x GMSL2 摄像头</td>
    </tr>
    <tr>
      <td>电源</td>
      <td>XT30，19V 至 48V 直流</td>
    </tr>
    <tr>
      <td>JetPack</td>
      <td>本指南提供 JetPack 7.2（L4T 39.2.0）BSP</td>
    </tr>
  </tbody>
</table>
</div>

## 硬件概述

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>正视图</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>后视图</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>侧视图</figcaption>
  </figure>
</div>

| 指示灯 | 颜色 | 作用 |
| --- | --- | --- |
| PWR | 绿色 | 电源指示灯 |
| ACT / SSD | 绿色 | 存储活动指示灯 |
| USR | RGB | 用户可控状态 LED |

有关连接器引脚定义、接线、接口测试和 RGB LED 控制，请参阅[硬件与 I/O](/cn/jetson/recomputer_j601/hardware_and_interface_usage/)。

## 烧录 JetPack

此流程将 **JetPack 7.2（L4T 39.2.0）**安装到 reComputer J601 系统中的 NVMe SSD。该系统使用与 J601 载板相同的模块专用 BSP。请根据已安装的模块选择 BSP：**T5000 选择 J6015**，**T4000 选择 J6014**。[JetPack 烧录指南](/cn/flash/jetpack_to_selected_product/)中也提供了这两种配置。

:::caution
烧录会擦除目标 NVMe SSD 上的数据。开始前请备份重要数据，并在烧录完成前保持电源和 USB 连接。
:::

<div className="jetson-product-step-flow">

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>准备设备</h3>
    <p className="jetson-product-step-label">步骤 1 · 设置 Ubuntu 主机和目标硬件</p>

准备以下设备：

- 已安装 Jetson AGX Thor T5000 或 T4000 模块的 reComputer J601 系统
- 安装在系统中的 NVMe M.2 2280 SSD
- 通过 XT30 连接的 19–48 V 直流电源
- 具有**至少 220 GB** 可用存储空间的实体 Ubuntu **22.04 或 24.04** 主机
- USB Type-C **数据**线
- 用于首次启动的 HDMI 显示器、键盘和鼠标

:::tip
原生 Ubuntu 主机可提供最可靠的烧录体验。Seeed Jetson DevelopTool 也通过 WSL2 支持 Windows；请按照其[安装指南](/cn/jetson_developtool_installation/)设置主机。
:::

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>进入强制恢复模式</h3>
    <p className="jetson-product-step-label">步骤 2 · 连接恢复 USB-C 端口并验证模块</p>

1. 在系统断电的情况下，将主机连接到机箱上的 **USB Type-C 设备（恢复/烧录）端口**。**调试** USB Type-C 端口是另一个独立接口。它们分别对应内部载板上的 J4 和 J3。

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-flash-port.png" alt="reComputer J601 front panel with the Device USB-C port highlighted for flashing" loading="lazy" />

2. 将取卡针等细针插入标有 **REC** 的针孔，按住内部凹陷的**恢复**按钮。

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-recovery-button.png" alt="reComputer J601 rear panel with the REC pinhole highlighted; use a thin pin to press and hold the recovery button inside" loading="lazy" />

3. 按住**恢复**按钮的同时，通过 XT30 连接 19–48 V 直流电源。
4. 接通电源后等待两秒，然后松开**恢复**按钮并拔出细针。
5. 在 Ubuntu 主机上运行以下命令：

```bash
lsusb
```

| 配置 | 模块 | 预期的恢复模式 USB ID |
| --- | --- | --- |
| J6015 | AGX Thor T5000 | `0955:7026 NVIDIA Corp.` |
| J6014 | AGX Thor T4000 | `0955:7226 NVIDIA Corp.` |

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg" alt="Ubuntu host lsusb output while a J601 is in Force Recovery Mode" loading="lazy" />

如果未显示预期的 ID，请检查数据线和恢复端口，然后重新执行恢复步骤，再继续操作。

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>准备匹配的 BSP</h3>
    <p className="jetson-product-step-label">步骤 3 · 选择软件烧录或命令行烧录</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="软件烧录" default>

安装并启动 [Seeed Jetson DevelopTool](/cn/jetson_developtool_installation/)，然后准备固件：

1. 打开 **Flash Center**，选择 **reComputer J601** 和 **JetPack 7.2 (L4T 39.2.0)**。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_07.jpg" alt="Jetson DevelopTool Flash Center with reComputer J601 selected" loading="lazy" />

2. 确认步骤 2 中**整机**的恢复模式和电源连接。工具中的载板接线图仅供电气连接参考；请使用系统上的设备端口和恢复按钮。

3. 点击 **Detect Device**，确认已安装的模块，然后点击 **Next**。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_09.jpg" alt="Jetson DevelopTool detecting the AGX Thor module" loading="lazy" />

4. 点击 **Download / Prepare BSP**。工具会下载固件、验证其 SHA-256 校验和并解压软件包。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_10.jpg" alt="Jetson DevelopTool downloading and preparing the J601 BSP" loading="lazy" />

<details>
<summary>观看 Jetson DevelopTool 烧录教程</summary>

<div className="video-container" style={{paddingBottom: '56.25%'}}>
  <iframe src="https://www.youtube.com/embed/O2rlSOdYujE" title="Flash JetPack on reComputer J601 with Seeed Jetson DevelopTool" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
</div>

</details>

</TabItem>
<TabItem value="command-line" label="命令行烧录">

下载下方**与模块对应的** BSP 软件包。压缩包较大，下载可能需要约 60 分钟。请等待下载完成后再解压。

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>JetPack 版本</th>
      <th>Jetson 模块</th>
      <th>产品</th>
      <th>下载链接</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T5000</td>
      <td>reComputer J6015</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDYMOUFinK_QZYbge1V0xF-AZG0-7Ny1mrfgxAEqBWVhsc?e=upvrXo" target="_blank" rel="noopener noreferrer">下载</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c8a5832dcaf9e12220c3ffd6767142f6240a6f5427f46b1157470cd4f5d0fc1</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>JetPack 版本</th>
      <th>Jetson 模块</th>
      <th>产品</th>
      <th>下载链接</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T4000</td>
      <td>reComputer J6014</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBcPWA50D5YQIFRs0pqO3TfARqWLTP8vojwRHqRRQ3mRFM?e=6giDHc" target="_blank" rel="noopener noreferrer">下载</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>c26f82d07c5e21f9907c48aebdd217fbbcfdf45f0c9902f4b648721ec39d8c38</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
</Tabs>

在 Ubuntu 主机上验证下载的压缩包，并将完整结果与对应模块的校验和进行比较：

```bash
sha256sum <downloaded-archive.tar.gz>
```

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>烧录 NVMe SSD</h3>
    <p className="jetson-product-step-label">步骤 4 · 使用相同的烧录方法并选择相同的模块</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="软件烧录" default>

在 Jetson DevelopTool 中点击 **Start Flash**，等待界面提示成功。整个过程中请保持电源和 USB 数据线连接。

</TabItem>
<TabItem value="command-line" label="命令行烧录">

在 Ubuntu 主机上解压压缩包，然后运行与已安装模块对应的命令。

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6015
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6015 external
```

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6014
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6014 external
```

</TabItem>
</Tabs>

烧录命令通常需要 2–10 分钟。请等待终端提示烧录成功。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Example terminal output after successful Jetson flashing" loading="lazy" />

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">5</span>
  <div className="jetson-product-step-content">
    <h3>完成首次启动</h3>
    <p className="jetson-product-step-label">步骤 5 · 配置 Ubuntu 并检查接口</p>

连接 HDMI 显示器、键盘和鼠标，完成 Ubuntu 的初始系统配置。如果烧录后未出现设置界面，请在烧录工具提示成功后断电重启系统。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Example Jetson Ubuntu first-boot configuration screen" loading="lazy" />

接下来请参阅[硬件与输入输出](/cn/jetson/recomputer_j601/hardware_and_interface_usage/)以验证外设，或打开[应用预览](#应用)。Seeed 的载板设备树和 BSP 源码可在 [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra) 中获取。

  </div>
</section>

</div>

## 应用

<div className="jetson-product-application-grid">
  <article className="jetson-product-application-card">
    <a className="jetson-product-application-cover" href="/cn/jetson/recomputer_j601/application/" aria-label="Open the reComputer J601 application preview">
      <img src="https://files.seeedstudio.com/wiki/other/J601-demo-cover.png" alt="reComputer J601 robotics application preview" loading="lazy" />
    </a>
    <div className="jetson-product-application-body">
      <div className="jetson-product-application-labels" aria-label="Application capabilities"><span>机器人技术</span><span>具身智能</span></div>
      <h3><a href="/cn/jetson/recomputer_j601/application/">reComputer J601 应用</a></h3>
      <p>预览 J601 应用页面。部署指南即将推出。</p>
    </div>
  </article>
</div>

## 资源

使用以下资源进行内部 J601 载板和 BSP 开发。载板机械文件描述的是载板，而非整机外壳。

<div className="jetson-product-resource-grid">
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601_datasheet.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>载板数据手册</strong><small>连接器引脚定义、电气限制和载板规格</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20J601%20Carrier%20Board_V1.0_SCH_260612.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">原理图</span>
    <span className="jetson-product-resource-copy"><strong>载板原理图</strong><small>J601 V1.0 电路和信号布线</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601.stp" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">3D</span>
    <span className="jetson-product-resource-copy"><strong>载板 3D 模型</strong><small>内部载板的 STEP 模型，供集成参考</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://github.com/Seeed-Studio/Linux_for_Tegra" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">GIT</span>
    <span className="jetson-product-resource-copy"><strong>Linux_for_Tegra 源码</strong><small>Seeed Jetson BSP 和设备树源码</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Jetson 产品目录</strong><small>浏览 Seeed NVIDIA Jetson 产品</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">案例</span>
    <span className="jetson-product-resource-copy"><strong>Jetson 成功案例</strong><small>各类边缘 AI 应用的部署示例</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/reComputer-Jetson/seeed_jetson_agx_new_series.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Jetson AGX 单页简介</strong><small>Seeed Jetson AGX 平台概览</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
</div>

## 技术支持与产品讨论


感谢您选择我们的产品！我们将为您提供多种支持，确保您尽可能顺畅地使用我们的产品。

<div className="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed community forum"></a>
<a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed support"></a>
</div>

<div className="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Discord community"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki product discussion"></a>
</div>

</div>
