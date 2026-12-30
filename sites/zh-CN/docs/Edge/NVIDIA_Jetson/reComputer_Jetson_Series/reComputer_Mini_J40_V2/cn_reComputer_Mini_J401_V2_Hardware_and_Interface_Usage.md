---
draft: true
description: reComputer Mini J401 v2 Jetson 硬件概览介绍了接口、连接器、供电和端口，便于部署紧凑型 NVIDIA Jetson AI 应用。
title: reComputer Mini J401 v2 硬件与接口使用指南
keywords:
  - reComputer Mini
  - J401
  - v2
  - 硬件
  - 接口
  - I/O
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_hardware_and_interface_usage
aliases:
  - /recomputer_jetson_mini_v2_hardware_and_interface_usage
sku: TBD
last_update:
  date: 12/07/2026
  author: TBD
createdAt: '2026-12-07'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/cn/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer Mini J401 v2 硬件与接口使用指南

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<p>本 Wiki 介绍 reComputer Mini J401 v2 上的各种硬件接口和连接器，并说明如何使用它们扩展您的项目。载板采用紧凑的 63 x 95 x 56 mm 外形尺寸，提供 MIPI-CSI 摄像头输入、CAN 总线、UART、I2C、GPIO、I2S、HDMI 2.1、USB 3.2 和千兆以太网接口。</p>

## 硬件概览

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>待定</figcaption>
  </figure>
</div>

## 载板规格

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>类别</th>
      <th>规格</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={12}>输入/输出</td>
      <td>以太网</td>
      <td>1 个 RJ45 千兆以太网接口</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>2 个 USB 3.2 Type-A（10 Gbps）+ 1 个 USB 3.0 Type-C（恢复/设备）</td>
    </tr>
    <tr>
      <td>摄像头</td>
      <td>2 个 MIPI-CSI（4 通道 22 针）</td>
    </tr>
    <tr>
      <td>显示</td>
      <td>1 个 HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>1 个 CAN（4 针）</td>
    </tr>
    <tr>
      <td>调试</td>
      <td>1 个调试接口（4 针）</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>1 个 I2C（4 针）</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1 个 UART（4 针）</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td>1 个 GPIO（5 针）</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td>1 个 I2S（6 针）</td>
    </tr>
    <tr>
      <td>风扇</td>
      <td>1 个风扇连接器（12V PWM 4 针）+ 1 个风扇连接器（5V PWM 4 针）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1 个 RTC（2 针）</td>
    </tr>
    <tr>
      <td rowSpan={2}>扩展</td>
      <td>M.2 Key M</td>
      <td>1 个用于 NVMe SSD 的 M.2 Key M（2280）插槽 - 随附 128 GB SSD</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>1 个用于 Wi-Fi / 蓝牙模块的 M.2 Key E 插槽（随附模块）</td>
    </tr>
    <tr>
      <td rowSpan={2}>按钮</td>
      <td>复位</td>
      <td>1 个复位按钮</td>
    </tr>
    <tr>
      <td>恢复</td>
      <td>1 个恢复按钮</td>
    </tr>
    <tr>
      <td rowSpan={2}>电源</td>
      <td>输入</td>
      <td>通过 XT30 连接器输入 9-20 V 直流电</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3 个 LED（ACT / USR / PWR）</td>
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
  </tbody>
</table>
</div>

## 以太网 {#ethernet}

<!-- TODO: Add Ethernet interface details and pinout -->

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>连接以太网线</h3>
    <p className="jetson-product-step-label">步骤 1 - 插入 RJ45 网线</p>
    <!-- TODO: Add connection instructions -->
  </div>
</section>
</div>

## USB {#usb}

<!-- TODO: Add USB interface details -->

<p>reComputer Mini J401 v2 提供三个 USB 端口：</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>端口</th><th>类型</th><th>速度</th><th>功能</th></tr>
  </thead>
  <tbody>
    <tr><td>USB 1</td><td>USB 3.2 Type-A</td><td>10 Gbps</td><td>数据</td></tr>
    <tr><td>USB 2</td><td>USB 3.2 Type-A</td><td>10 Gbps</td><td>数据</td></tr>
    <tr><td>USB 3</td><td>USB 3.0 Type-C</td><td>5 Gbps</td><td>恢复/设备模式</td></tr>
  </tbody>
</table>
</div>

## MIPI-CSI 摄像头 {#camera}

<!-- TODO: Add MIPI-CSI camera interface details and pinout -->

<p>载板提供 2 个 MIPI-CSI 连接器（4 通道 22 针），用于摄像头输入。</p>

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="MIPI-CSI pinout" />
    <figcaption>MIPI-CSI 引脚定义 - 待定</figcaption>
  </figure>
</div>

## HDMI 2.1 {#hdmi}

<!-- TODO: Add HDMI interface details -->

<p>1 个 HDMI 2.1 输出接口，用于连接外部显示器。</p>

## CAN 总线 {#can}

<!-- TODO: Add CAN bus interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>引脚</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>待定</td></tr>
    <tr><td>2</td><td>待定</td></tr>
    <tr><td>3</td><td>待定</td></tr>
    <tr><td>4</td><td>待定</td></tr>
  </tbody>
</table>
</div>

## UART {#uart}

<!-- TODO: Add UART interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>引脚</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>待定</td></tr>
    <tr><td>2</td><td>待定</td></tr>
    <tr><td>3</td><td>待定</td></tr>
    <tr><td>4</td><td>待定</td></tr>
  </tbody>
</table>
</div>

## I2C {#i2c}

<!-- TODO: Add I2C interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>引脚</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>待定</td></tr>
    <tr><td>2</td><td>待定</td></tr>
    <tr><td>3</td><td>待定</td></tr>
    <tr><td>4</td><td>待定</td></tr>
  </tbody>
</table>
</div>

## GPIO {#gpio}

<!-- TODO: Add GPIO interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>引脚</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>待定</td></tr>
    <tr><td>2</td><td>待定</td></tr>
    <tr><td>3</td><td>待定</td></tr>
    <tr><td>4</td><td>待定</td></tr>
    <tr><td>5</td><td>待定</td></tr>
  </tbody>
</table>
</div>

## I2S {#i2s}

<!-- TODO: Add I2S interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>引脚</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>待定</td></tr>
    <tr><td>2</td><td>待定</td></tr>
    <tr><td>3</td><td>待定</td></tr>
    <tr><td>4</td><td>待定</td></tr>
    <tr><td>5</td><td>待定</td></tr>
    <tr><td>6</td><td>待定</td></tr>
  </tbody>
</table>
</div>

## 调试端口 {#debug}

<!-- TODO: Add Debug port details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>引脚</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>待定</td></tr>
    <tr><td>2</td><td>待定</td></tr>
    <tr><td>3</td><td>待定</td></tr>
    <tr><td>4</td><td>待定</td></tr>
  </tbody>
</table>
</div>

## M.2 扩展 {#m2-expansion}

<!-- TODO: Add M.2 expansion details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>插槽</th><th>键位</th><th>尺寸</th><th>用途</th></tr>
  </thead>
  <tbody>
    <tr><td>插槽 1</td><td>Key M</td><td>2280</td><td>NVMe SSD（随附 128 GB SSD）</td></tr>
    <tr><td>插槽 2</td><td>Key E</td><td>2230</td><td>Wi-Fi / 蓝牙（随附模块）</td></tr>
  </tbody>
</table>
</div>

## RTC {#rtc}

<!-- TODO: Add RTC details -->

<p>1 个 RTC 连接器（2 针），用于连接实时时钟电池。</p>

## 风扇连接器 {#fan}

<!-- TODO: Add fan connector details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>连接器</th><th>电压</th><th>类型</th></tr>
  </thead>
  <tbody>
    <tr><td>风扇 1</td><td>12V</td><td>PWM 4 针</td></tr>
    <tr><td>风扇 2</td><td>5V</td><td>PWM 4 针</td></tr>
  </tbody>
</table>
</div>

## 电源 {#power}

<!-- TODO: Add power supply details -->

<p>reComputer Mini J401 v2 通过 XT30 连接器接收 9-20 V 直流电输入。</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>参数</th><th>值</th></tr>
  </thead>
  <tbody>
    <tr><td>输入电压</td><td>9-20 V 直流电</td></tr>
    <tr><td>连接器</td><td>XT30</td></tr>
    <tr><td>典型功率</td><td>10-40 W（取决于模块）</td></tr>
  </tbody>
</table>
</div>

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，确保您尽可能顺畅地使用我们的产品。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
