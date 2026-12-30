---
draft: true
description: "reComputer Mini J401 v2 is a compact Jetson carrier board with shared I/O, letting you choose J401 or J4012 modules for AI workloads, memory, and power budgets."
title: Getting Started with reComputer Mini J401 v2
keywords:
  - reComputer Mini
  - J401
  - v2
  - Jetson
  - Getting Started
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_getting_started
aliases:
  - /recomputer_jetson_mini_v2_getting_started
sku: TBD
last_update:
  date: 12/06/2026
  author: TBD
createdAt: '2026-12-03'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/jetson/recomputer_j401_mini_v2_getting_started/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# Getting Started with reComputer Mini J401 v2

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">Compact Edge AI · NVIDIA Jetson</span>
    <h2>Compact Jetson Orin performance for space-constrained edge AI</h2>
    <p>The reComputer Mini J401 v2 pairs NVIDIA Jetson Orin NX/Nano compute with a compact 63 mm x 95 mm x 56 mm form factor, offering up to 157 TOPS of AI performance in a desk- or DIN-rail-mountable enclosure. With rich I/O including MIPI-CSI cameras, CAN, UART, GPIO, and HDMI 2.1, it is designed for edge AI deployment where space is limited.</p>
    <div className="jetson-product-actions">
      <a className="jetson-product-button" href="TBD" target="_blank" rel="noopener noreferrer">Get reComputer Mini V2</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flash-jetpack">Start with JetPack</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="TBD" alt="reComputer Mini J401 v2" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>Up to 157 TOPS</strong><span>Jetson Orin NX 16GB Super Mode</span></div>
  <div className="jetson-product-fact"><strong>63 x 95 x 56 mm</strong><span>Compact form factor, 380 g</span></div>
  <div className="jetson-product-fact"><strong>Rich I/O</strong><span>MIPI-CSI, CAN, UART, GPIO, HDMI 2.1</span></div>
  <div className="jetson-product-fact"><strong>-20 to +55 C</strong><span>Fanless or active cooling operation</span></div>
</div>

## Choose Your Jetson Configuration

Both configurations share the same compact carrier board and I/O set. Choose the Jetson module based on your AI workload, memory requirement, and power budget.

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Performance configuration</span>
    <h3>reComputer Mini J4012 v2</h3>
    <p>For multi-camera vision, larger AI models, and workloads that benefit from higher GPU and memory bandwidth.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin NX</span>
      <span>16GB LPDDR5</span>
      <span>157 TOPS</span>
    </div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">Efficiency configuration</span>
    <h3>reComputer Mini J3011 v2</h3>
    <p>For efficient perception, monitoring, and industrial control workloads with a lower power profile.</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin Nano</span>
      <span>8GB LPDDR5</span>
      <span>67 TOPS</span>
    </div>
  </article>
</div>

## Specifications

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>Product Name</th>
      <th>reComputer Mini J4012 v2</th>
      <th>reComputer Mini J3011 v2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colSpan={2}>NVIDIA Jetson Module</td>
      <td>Orin NX 16GB</td>
      <td>Orin Nano 8GB</td>
    </tr>
    <tr>
      <td rowSpan={5}>Processor System</td>
      <td>AI Performance</td>
      <td>157 TOPS (Super Mode)</td>
      <td>67 TOPS (Super Mode)</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1024 CUDA Cores, 32 Tensor Cores, 1173 MHz</td>
      <td>1024 CUDA Cores, 32 Tensor Cores, 1020 MHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>8-core Arm Cortex-A78 2.0 GHz</td>
      <td>6-core Arm Cortex-A78 1.7 GHz</td>
    </tr>
    <tr>
      <td>Memory</td>
      <td>16GB 128-bit LPDDR5 @ 102.4 GB/s</td>
      <td>8GB 128-bit LPDDR5 @ 102 GB/s</td>
    </tr>
    <tr>
      <td>Module Power</td>
      <td>10 W / 15 W / 25 W / 40 W</td>
      <td>10 W / 15 W / 25 W</td>
    </tr>
    <tr>
      <td rowSpan={2}>Video</td>
      <td>Encoder</td>
      <td>1x 4K60 (H.265), 3x 4K30, 6x 1080p60, 12x 1080p30</td>
      <td>1080p30 (1-2 CPU cores)</td>
    </tr>
    <tr>
      <td>Decoder</td>
      <td>1x 8K30 (H.265), 2x 4K60, 4x 4K30, 9x 1080p60, 18x 1080p30</td>
      <td>1x 4K60 (H.265), 2x 4K30, 5x 1080p60, 11x 1080p30</td>
    </tr>
    <tr>
      <td colSpan={2}>JetPack</td>
      <td colSpan={2}>JetPack 7.2</td>
    </tr>
    <tr>
      <td rowSpan={2}>Storage</td>
      <td>eMMC</td>
      <td colSpan={2}>-</td>
    </tr>
    <tr>
      <td>Expansion</td>
      <td colSpan={2}>1x M.2 Key M (2280) NVMe SSD - 128 GB included</td>
    </tr>
    <tr>
      <td rowSpan={12}>I/O</td>
      <td>Ethernet</td>
      <td colSpan={2}>1x RJ45 Gigabit Ethernet</td>
    </tr>
    <tr>
      <td>USB</td>
      <td colSpan={2}>2x USB 3.2 Type-A (10 Gbps) + 1x USB 3.0 Type-C (Recovery / Device)</td>
    </tr>
    <tr>
      <td>Camera</td>
      <td colSpan={2}>2x MIPI-CSI (4-lane 22-pin)</td>
    </tr>
    <tr>
      <td>Display</td>
      <td colSpan={2}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={2}>1x CAN (4-pin)</td>
    </tr>
    <tr>
      <td>Debug</td>
      <td colSpan={2}>1x Debug (4-pin)</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td colSpan={2}>1x I2C (4-pin)</td>
    </tr>
    <tr>
      <td>UART</td>
      <td colSpan={2}>1x UART (4-pin)</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td colSpan={2}>1x GPIO (5-pin)</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td colSpan={2}>1x I2S (6-pin)</td>
    </tr>
    <tr>
      <td>Fan</td>
      <td colSpan={2}>1x Fan Connector (12V PWM 4-Pin) + 1x Fan Connector (5V PWM 4-Pin)</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={2}>1x RTC (2-pin)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Expansion</td>
      <td>M.2 Key E</td>
      <td colSpan={2}>Wi-Fi / Bluetooth module (included)</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={2}>3x LED (ACT / USR / PWR)</td>
    </tr>
    <tr>
      <td rowSpan={2}>Buttons</td>
      <td>Reset</td>
      <td colSpan={2}>1x Reset button</td>
    </tr>
    <tr>
      <td>Recovery</td>
      <td colSpan={2}>1x Recovery button</td>
    </tr>
    <tr>
      <td rowSpan={2}>Power</td>
      <td>Input</td>
      <td colSpan={2}>9-20 V DC via XT30 connector</td>
    </tr>
    <tr>
      <td>Consumption</td>
      <td>Typical 10-40 W (module dependent)</td>
      <td>Typical 10-25 W</td>
    </tr>
    <tr>
      <td rowSpan={4}>Environment</td>
      <td>Operating Temperature</td>
      <td>-20 to +55 C (25W Mode) / -20 to +50 C (MAXN Mode)</td>
      <td>-20 to +55 C (25W Mode) / -20 to +50 C (MAXN Mode)</td>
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
    <tr>
      <td colSpan={2}>Certification</td>
      <td colSpan={2}>RoHS, CE, FCC</td>
    </tr>
    <tr>
      <td colSpan={2}>Warranty</td>
      <td colSpan={2}>2 Years</td>
    </tr>
  </tbody>
</table>
</div>

## Hardware Overview

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>TBD</figcaption>
  </figure>
</div>

### LED Indicators

| LED | Color | Status | Description |
| --- | --- | --- | --- |
| PWR | Green | On | Device is powered |
| PWR | Green | Off | Device is not powered |
| ACT | Green | Flashing | SSD access activity |
| USR | - | - | User-defined |

For connector pinouts, interface configuration, and expansion instructions, continue to the [Hardware & I/O guide](/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/).

## Quick Start {#flash-jetpack}

<!-- TODO: Add Quick Start content -->

### Prerequisites

Prepare the following items before starting:

- reComputer Mini J401 v2
- Power adapter (9-20 V DC, XT30)
- Ubuntu host PC (JetPack 7.2 compatible)
- USB Type-C data cable for flashing
- External monitor and HDMI cable
- Keyboard and mouse

### Flash JetPack

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Download the BSP</h3>
    <p className="jetson-product-step-label">Step 1 - Match the image to the exact Jetson configuration</p>

    <!-- TODO: Add BSP download links and table -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>Prepare the Equipment</h3>
    <p className="jetson-product-step-label">Step 2 - Set up the Ubuntu host and cables</p>

    <!-- TODO: Add equipment preparation details -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>Enter Force Recovery Mode</h3>
    <p className="jetson-product-step-label">Step 3 - Connect the DEVICE port and verify the USB ID</p>

    <!-- TODO: Add recovery mode instructions -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>Extract and Flash the Image</h3>
    <p className="jetson-product-step-label">Step 4 - Run the mass-flash package from the Ubuntu host</p>

    <!-- TODO: Add flashing commands -->

  </div>
</section>
</div>

## Applications {#applications}

Explore application examples that combine reComputer Mini J401 v2 hardware with deployable edge AI workflows. New examples can be added to this collection as they become available.

<div className="jetson-product-application-grid">
  <!-- TODO: Add application cards -->
</div>

## Resources

<!-- TODO: Add resource links -->

<div className="jetson-product-resource-grid">
  <!-- TODO: Add resource cards -->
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
