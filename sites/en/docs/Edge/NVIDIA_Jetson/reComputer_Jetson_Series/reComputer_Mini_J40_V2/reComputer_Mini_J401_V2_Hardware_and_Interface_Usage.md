---
draft: true
description: "reComputer Mini J401 v2 Jetson hardware overview covers interfaces, connectors, power, and ports for deploying compact NVIDIA Jetson AI applications."
title: reComputer Mini J401 v2 Hardware and Interface Usage
keywords:
  - reComputer Mini
  - J401
  - v2
  - Hardware
  - Interface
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
url: https://wiki.seeedstudio.com/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer Mini J401 v2 Hardware and Interface Usage

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<p>This wiki introduces the various hardware interfaces and connectors on the reComputer Mini J401 v2, and explains how to use them to expand your projects. The carrier board provides MIPI-CSI camera inputs, CAN bus, UART, I2C, GPIO, I2S, HDMI 2.1, USB 3.2, and Gigabit Ethernet in a compact 63 x 95 x 56 mm form factor.</p>

## Hardware Overview

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>TBD</figcaption>
  </figure>
</div>

## Carrier Board Specifications

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Category</th>
      <th>Specification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={12}>I/O</td>
      <td>Ethernet</td>
      <td>1x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>2x USB 3.2 Type-A (10 Gbps) + 1x USB 3.0 Type-C (Recovery / Device)</td>
    </tr>
    <tr>
      <td>Camera</td>
      <td>2x MIPI-CSI (4-lane 22-pin)</td>
    </tr>
    <tr>
      <td>Display</td>
      <td>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>1x CAN (4-pin)</td>
    </tr>
    <tr>
      <td>Debug</td>
      <td>1x Debug (4-pin)</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>1x I2C (4-pin)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1x UART (4-pin)</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td>1x GPIO (5-pin)</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td>1x I2S (6-pin)</td>
    </tr>
    <tr>
      <td>Fan</td>
      <td>1x Fan Connector (12V PWM 4-Pin) + 1x Fan Connector (5V PWM 4-Pin)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1x RTC (2-pin)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansion</td>
      <td>M.2 Key M</td>
      <td>1x M.2 Key M (2280) for NVMe SSD - 128 GB included</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>1x M.2 Key E for Wi-Fi / Bluetooth module (included)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Buttons</td>
      <td>Reset</td>
      <td>1x Reset button</td>
    </tr>
    <tr>
      <td>Recovery</td>
      <td>1x Recovery button</td>
    </tr>
    <tr>
      <td rowSpan={2}>Power</td>
      <td>Input</td>
      <td>9-20 V DC via XT30 connector</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3x LED (ACT / USR / PWR)</td>
    </tr>
    <tr>
      <td>Dimensions (WxDxH)</td>
      <td colSpan={2}>63 mm x 95 mm x 56 mm</td>
    </tr>
    <tr>
      <td>Weight</td>
      <td colSpan={2}>380 g</td>
    </tr>
    <tr>
      <td>Installation</td>
      <td colSpan={2}>Desk, DIN-Rail</td>
    </tr>
  </tbody>
</table>
</div>

## Ethernet {#ethernet}

<!-- TODO: Add Ethernet interface details and pinout -->

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Connect the Ethernet Cable</h3>
    <p className="jetson-product-step-label">Step 1 - Plug in the RJ45 cable</p>
    <!-- TODO: Add connection instructions -->
  </div>
</section>
</div>

## USB {#usb}

<!-- TODO: Add USB interface details -->

<p>The reComputer Mini J401 v2 provides three USB ports:</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Port</th><th>Type</th><th>Speed</th><th>Function</th></tr>
  </thead>
  <tbody>
    <tr><td>USB 1</td><td>USB 3.2 Type-A</td><td>10 Gbps</td><td>Data</td></tr>
    <tr><td>USB 2</td><td>USB 3.2 Type-A</td><td>10 Gbps</td><td>Data</td></tr>
    <tr><td>USB 3</td><td>USB 3.0 Type-C</td><td>5 Gbps</td><td>Recovery / Device mode</td></tr>
  </tbody>
</table>
</div>

## MIPI-CSI Camera {#camera}

<!-- TODO: Add MIPI-CSI camera interface details and pinout -->

<p>The carrier board provides 2x MIPI-CSI connectors (4-lane 22-pin) for camera input.</p>

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="MIPI-CSI pinout" />
    <figcaption>MIPI-CSI pinout - TBD</figcaption>
  </figure>
</div>

## HDMI 2.1 {#hdmi}

<!-- TODO: Add HDMI interface details -->

<p>1x HDMI 2.1 output for external display connectivity.</p>

## CAN Bus {#can}

<!-- TODO: Add CAN bus interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Signal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>TBD</td></tr>
    <tr><td>2</td><td>TBD</td></tr>
    <tr><td>3</td><td>TBD</td></tr>
    <tr><td>4</td><td>TBD</td></tr>
  </tbody>
</table>
</div>

## UART {#uart}

<!-- TODO: Add UART interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Signal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>TBD</td></tr>
    <tr><td>2</td><td>TBD</td></tr>
    <tr><td>3</td><td>TBD</td></tr>
    <tr><td>4</td><td>TBD</td></tr>
  </tbody>
</table>
</div>

## I2C {#i2c}

<!-- TODO: Add I2C interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Signal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>TBD</td></tr>
    <tr><td>2</td><td>TBD</td></tr>
    <tr><td>3</td><td>TBD</td></tr>
    <tr><td>4</td><td>TBD</td></tr>
  </tbody>
</table>
</div>

## GPIO {#gpio}

<!-- TODO: Add GPIO interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Signal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>TBD</td></tr>
    <tr><td>2</td><td>TBD</td></tr>
    <tr><td>3</td><td>TBD</td></tr>
    <tr><td>4</td><td>TBD</td></tr>
    <tr><td>5</td><td>TBD</td></tr>
  </tbody>
</table>
</div>

## I2S {#i2s}

<!-- TODO: Add I2S interface details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Signal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>TBD</td></tr>
    <tr><td>2</td><td>TBD</td></tr>
    <tr><td>3</td><td>TBD</td></tr>
    <tr><td>4</td><td>TBD</td></tr>
    <tr><td>5</td><td>TBD</td></tr>
    <tr><td>6</td><td>TBD</td></tr>
  </tbody>
</table>
</div>

## Debug Port {#debug}

<!-- TODO: Add Debug port details and pinout -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Pin</th><th>Signal</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>TBD</td></tr>
    <tr><td>2</td><td>TBD</td></tr>
    <tr><td>3</td><td>TBD</td></tr>
    <tr><td>4</td><td>TBD</td></tr>
  </tbody>
</table>
</div>

## M.2 Expansion {#m2-expansion}

<!-- TODO: Add M.2 expansion details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Slot</th><th>Key</th><th>Size</th><th>Usage</th></tr>
  </thead>
  <tbody>
    <tr><td>Slot 1</td><td>Key M</td><td>2280</td><td>NVMe SSD (128 GB included)</td></tr>
    <tr><td>Slot 2</td><td>Key E</td><td>2230</td><td>Wi-Fi / Bluetooth (included)</td></tr>
  </tbody>
</table>
</div>

## RTC {#rtc}

<!-- TODO: Add RTC details -->

<p>1x RTC connector (2-pin) for real-time clock battery.</p>

## Fan Connectors {#fan}

<!-- TODO: Add fan connector details -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Connector</th><th>Voltage</th><th>Type</th></tr>
  </thead>
  <tbody>
    <tr><td>Fan 1</td><td>12V</td><td>PWM 4-Pin</td></tr>
    <tr><td>Fan 2</td><td>5V</td><td>PWM 4-Pin</td></tr>
  </tbody>
</table>
</div>

## Power Supply {#power}

<!-- TODO: Add power supply details -->

<p>The reComputer Mini J401 v2 accepts 9-20 V DC input via an XT30 connector.</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>Parameter</th><th>Value</th></tr>
  </thead>
  <tbody>
    <tr><td>Input Voltage</td><td>9-20 V DC</td></tr>
    <tr><td>Connector</td><td>XT30</td></tr>
    <tr><td>Typical Power</td><td>10-40 W (module dependent)</td></tr>
  </tbody>
</table>
</div>

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
