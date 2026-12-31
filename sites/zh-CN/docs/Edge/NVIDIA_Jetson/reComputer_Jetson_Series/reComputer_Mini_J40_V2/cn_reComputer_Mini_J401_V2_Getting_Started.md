---
draft: true
description: reComputer Mini J401 v2 是一款带共享 I/O 的紧凑型 Jetson 载板，可根据 AI 工作负载、内存和功耗预算选择 J401 或 J4012 模块。
title: reComputer Mini J401 v2 入门指南
keywords:
  - reComputer Mini
  - J401
  - v2
  - Jetson
  - 入门指南
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_getting_started
aliases:
  - /recomputer_jetson_mini_v2_getting_started
sku: TBD
last_update:
  date: 12/06/2026
  author: TBD
createdAt: '2026-12-03'
updatedAt: '2026-12-06'
url: https://wiki.seeedstudio.com/cn/jetson/recomputer_j401_mini_v2_getting_started/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer Mini J401 v2 入门指南

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">紧凑型边缘 AI · NVIDIA Jetson</span>
    <h2>紧凑型 Jetson Orin 性能，适用于空间受限的边缘 AI 场景</h2>
    <p>reComputer Mini J401 v2 将 NVIDIA Jetson Orin NX/Nano 算力集成于 63 mm x 95 mm x 56 mm 的紧凑机身中，提供高达 157 TOPS 的 AI 算力，外壳支持桌面或 DIN 导轨安装。它配备丰富的 I/O 接口，包括 MIPI-CSI 摄像头、CAN、UART、GPIO 和 HDMI 2.1，专为在空间有限的环境中部署边缘 AI 而设计。</p>
    <div className="jetson-product-actions">
      <a className="jetson-product-button" href="TBD" target="_blank" rel="noopener noreferrer">获取 reComputer Mini V2</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#烧录-JetPack">从 JetPack 开始</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="TBD" alt="reComputer Mini J401 v2" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>高达 157 TOPS</strong><span>Jetson Orin NX 16GB 超级模式</span></div>
  <div className="jetson-product-fact"><strong>63 x 95 x 56 mm</strong><span>紧凑机身，380 g</span></div>
  <div className="jetson-product-fact"><strong>丰富的 I/O 接口</strong><span>MIPI-CSI、CAN、UART、GPIO、HDMI 2.1</span></div>
  <div className="jetson-product-fact"><strong>-20 至 +55 °C</strong><span>支持无风扇或主动散热运行</span></div>
</div>

## 选择您的 Jetson 配置

两种配置采用相同的紧凑型载板和 I/O 接口。请根据您的 AI 工作负载、内存需求和功耗预算选择 Jetson 模块。

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">性能型配置</span>
    <h3>reComputer Mini J4012 v2</h3>
    <p>适用于多摄像头视觉、更大的 AI 模型，以及受益于更高 GPU 和内存带宽的工作负载。</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin NX</span>
      <span>16GB LPDDR5</span>
      <span>157 TOPS</span>
    </div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">能效型配置</span>
    <h3>reComputer Mini J3011 v2</h3>
    <p>适用于低功耗的高效感知、监控和工业控制工作负载。</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin Nano</span>
      <span>8GB LPDDR5</span>
      <span>67 TOPS</span>
    </div>
  </article>
</div>

## 规格参数

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>产品名称</th>
      <th>reComputer Mini J4012 v2</th>
      <th>reComputer Mini J3011 v2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colSpan={2}>NVIDIA Jetson 模块</td>
      <td>Orin NX 16GB</td>
      <td>Orin Nano 8GB</td>
    </tr>
    <tr>
      <td rowSpan={5}>处理器系统</td>
      <td>AI 性能</td>
      <td>157 TOPS（超级模式）</td>
      <td>67 TOPS（超级模式）</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1024 个 CUDA 核心，32 个 Tensor 核心，1173 MHz</td>
      <td>1024 个 CUDA 核心，32 个 Tensor 核心，1020 MHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>8 核 Arm Cortex-A78 2.0 GHz</td>
      <td>6 核 Arm Cortex-A78 1.7 GHz</td>
    </tr>
    <tr>
      <td>内存</td>
      <td>16GB 128 位 LPDDR5 @ 102.4 GB/s</td>
      <td>8GB 128 位 LPDDR5 @ 102 GB/s</td>
    </tr>
    <tr>
      <td>模块功耗</td>
      <td>10 W / 15 W / 25 W / 40 W</td>
      <td>10 W / 15 W / 25 W</td>
    </tr>
    <tr>
      <td rowSpan={2}>视频</td>
      <td>编码器</td>
      <td>1 路 4K60（H.265）、3 路 4K30、6 路 1080p60、12 路 1080p30</td>
      <td>1080p30（1-2 个 CPU 核心）</td>
    </tr>
    <tr>
      <td>解码器</td>
      <td>1 路 8K30（H.265）、2 路 4K60、4 路 4K30、9 路 1080p60、18 路 1080p30</td>
      <td>1 路 4K60（H.265）、2 路 4K30、5 路 1080p60、11 路 1080p30</td>
    </tr>
    <tr>
      <td colSpan={2}>JetPack</td>
      <td colSpan={2}>JetPack 7.2</td>
    </tr>
    <tr>
      <td rowSpan={2}>存储</td>
      <td>eMMC</td>
      <td colSpan={2}>-</td>
    </tr>
    <tr>
      <td>扩展</td>
      <td colSpan={2}>1 个 M.2 Key M（2280）NVMe SSD - 随附 128 GB</td>
    </tr>
    <tr>
      <td rowSpan={12}>I/O</td>
      <td>以太网</td>
      <td colSpan={2}>1 个 RJ45 千兆以太网接口</td>
    </tr>
    <tr>
      <td>USB</td>
      <td colSpan={2}>2 个 USB 3.2 Type-A（10 Gbps）+ 1 个 USB 3.0 Type-C（恢复 / 设备）</td>
    </tr>
    <tr>
      <td>摄像头</td>
      <td colSpan={2}>2 个 MIPI-CSI（4 通道 22 引脚）</td>
    </tr>
    <tr>
      <td>显示</td>
      <td colSpan={2}>1 个 HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={2}>1 个 CAN（4 引脚）</td>
    </tr>
    <tr>
      <td>调试</td>
      <td colSpan={2}>1 个调试接口（4 引脚）</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td colSpan={2}>1 个 I2C（4 引脚）</td>
    </tr>
    <tr>
      <td>UART</td>
      <td colSpan={2}>1 个 UART（4 引脚）</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td colSpan={2}>1 个 GPIO（5 引脚）</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td colSpan={2}>1 个 I2S（6 引脚）</td>
    </tr>
    <tr>
      <td>风扇</td>
      <td colSpan={2}>1 个风扇接口（12V PWM 4 引脚）+ 1 个风扇接口（5V PWM 4 引脚）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={2}>1 个 RTC（2 引脚）</td>
    </tr>
    <tr>
      <td rowSpan={2}>扩展</td>
      <td>M.2 Key E</td>
      <td colSpan={2}>Wi-Fi / 蓝牙模块（随附）</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={2}>3 个 LED（ACT / USR / PWR）</td>
    </tr>
    <tr>
      <td rowSpan={2}>按钮</td>
      <td>复位</td>
      <td colSpan={2}>1 个复位按钮</td>
    </tr>
    <tr>
      <td>恢复</td>
      <td colSpan={2}>1 个恢复按钮</td>
    </tr>
    <tr>
      <td rowSpan={2}>电源</td>
      <td>输入</td>
      <td colSpan={2}>通过 XT30 接口输入 9-20 V 直流电</td>
    </tr>
    <tr>
      <td>功耗</td>
      <td>典型值 10-40 W（取决于模块）</td>
      <td>典型值 10-25 W</td>
    </tr>
    <tr>
      <td rowSpan={4}>环境</td>
      <td>工作温度</td>
      <td>-20 至 +55 °C（25W 模式）/ -20 至 +50 °C（MAXN 模式）</td>
      <td>-20 至 +55 °C（25W 模式）/ -20 至 +50 °C（MAXN 模式）</td>
    </tr>
    <tr>
      <td>尺寸（宽 x 深 x 高）</td>
      <td colSpan={2}>63 mm x 95 mm x 56 mm</td>
    </tr>
    <tr>
      <td>重量</td>
      <td colSpan={2}>380 g</td>
    </tr>
    <tr>
      <td>安装方式</td>
      <td colSpan={2}>桌面、DIN 导轨</td>
    </tr>
    <tr>
      <td colSpan={2}>认证</td>
      <td colSpan={2}>RoHS、CE、FCC</td>
    </tr>
    <tr>
      <td colSpan={2}>保修</td>
      <td colSpan={2}>2 年</td>
    </tr>
  </tbody>
</table>
</div>

## 硬件概览

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>待定</figcaption>
  </figure>
</div>

### LED 指示灯

| LED | 颜色 | 状态 | 说明 |
| --- | --- | --- | --- |
| PWR | 绿色 | 亮 | 设备已通电 |
| PWR | 绿色 | 灭 | 设备未通电 |
| ACT | 绿色 | 闪烁 | SSD 访问活动 |
| USR | - | - | 用户自定义 |

有关接口引脚定义、接口配置和扩展说明，请参阅[硬件与 I/O 指南](/cn/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/)。

## 快速入门 {#flash-jetpack}

<!-- TODO: Add Quick Start content -->

### 准备工作

开始前请准备以下物品：

- reComputer Mini J401 v2
- 电源适配器（9-20 V 直流电，XT30）
- Ubuntu 主机电脑（兼容 JetPack 7.2）
- 用于烧录的 USB Type-C 数据线
- 外接显示器和 HDMI 线缆
- 键盘和鼠标

### 烧录 JetPack

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>下载 BSP</h3>
    <p className="jetson-product-step-label">步骤 1 - 将镜像与具体的 Jetson 配置匹配</p>

    <!-- TODO: Add BSP download links and table -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>准备设备</h3>
    <p className="jetson-product-step-label">步骤 2 - 设置 Ubuntu 主机并连接线缆</p>

    <!-- TODO: Add equipment preparation details -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>进入强制恢复模式</h3>
    <p className="jetson-product-step-label">步骤 3 - 连接设备端口并验证 USB ID</p>

    <!-- TODO: Add recovery mode instructions -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>解压并烧录镜像</h3>
    <p className="jetson-product-step-label">步骤 4 - 在 Ubuntu 主机上运行批量烧录包</p>

    <!-- TODO: Add flashing commands -->

  </div>
</section>
</div>

## 应用 {#applications}

探索将 reComputer Mini J401 v2 硬件与可部署的边缘 AI 工作流程相结合的应用示例。新示例推出后可添加到此集合中。

<div className="jetson-product-application-grid">
  <!-- TODO: Add application cards -->
</div>

## 资源

<!-- TODO: 添加资源链接 -->

<div className="jetson-product-resource-grid">
  <!-- TODO: 添加资源卡片 -->
</div>

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，确保您使用我们的产品时获得尽可能顺畅的体验。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
