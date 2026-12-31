# Getting Started with TRMNL 7.5" (OG) DIY Kit

URL: https://wiki.seeedstudio.com/trmnl_7inch5_diy_kit_main_page/

![](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/head.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/TRMNL-7-5-Inch-OG-DIY-Kit-p-6481.html)

## Introduction

### Product Overview

The TRMNL 7.5" (OG) DIY Kit, co-developed by Seeed Studio and TRMNL, is a versatile e-ink development solution. It combines a 7.5-inch 800×480 monochrome e-ink display, XIAO ESP32-S3 PLUS driver board, 2000 mAh rechargeable battery, and 10cm FPC extension cable. Fully compatible with the TRMNL BYOD ecosystem, this kit enables no-code dashboard building with over 375 plugins and 8 layouts, ideal for DIY enthusiasts, smart home interfaces, and creative digital signage.

### Features

- **TRMNL BYOD Compatibility**: Official kit for building TRMNL 7.5'' OG device with 375+ plugins and 8 no-code layouts (e.g., Calendar, Shopify, GitHub)
- **7.5" E-Ink Display**: 800×480 monochrome display with partial refresh (0.34s) and full refresh (3.5s)
- **Energy-Efficient Design**: 2000mAh battery provides up to 3 months of operation in deep sleep mode (6-hour refresh interval)
- **Dual Ecosystem Support**: Compatible with Home Assistant (via ESPHome) and Arduino IDE for custom development
- **Open Source Enclosures**: Available on Printables and Thingiverse for easy customization

### Specification

| Parameter | Description |
| --- | --- |
| MCU | XIAO ePaper Display Dev Board with XIAO ESP32-S3 Plus onboard |
| Display | 7.5-inch Monocolor ePaper Display |
| Resolution | 800x480 |
| Operating Voltage | 5V |
| Battery | 2000mAh Rechargeable Li-ion Battery (3-month battery life in deep sleep mode) |
| Operating Temperature | -40°C to 85°C |
| Enclosure | Not included (open-source designs on Printables and Thingiverse) |

## Hardware Overview

### Component Diagram

 ![](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/overview.png)

### Part List

| Product | Quantity |
| --- | --- |
| XIAO ePaper Display Dev Board (XIAO ESP32-S3 Plus) | 1 |
| 7.5-inch Monocolor ePaper Display (800×480) | 1 |
| FPC Extension Cable (10 cm) | 1 |
| FPC Connector | 1 |
| 2000mAh Rechargeable Li-ion Battery | 1 |

## Getting Started

### Equipment Installation

**Step 1. Connect Display to Driver Board**
 Align the FPC cable with the connector on the XIAO ePaper Display Board, then secure the latch to ensure a firm connection.

> **TIP**:
> The metal side of the FPC cable should face upwards, otherwise, no content will be displayed.
>
> Please follow the installation tutorial below, many people get it wrong.

 ![](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/2.jpg)

**Step 2. Attach Battery**
 Connect the battery cable to the JST connector on the driver board, ensuring correct polarity (red wire to +, black to -).

 ![](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/3.jpg)

**Step 3. Enclosure Assembly (Optional)**

> **TIP**: Please note that the screen's flexible cable is very fragile. Be careful when operating. If it gets damaged, the entire screen will stop working.

Print open-source enclosure parts from Resource part and assemble the components inside.

 ![](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/4.jpeg)

First, assemble driver board and battery.

Test TRMNL kit if it works well.

Plug the screen into the case and make the FPC able out.

Connect FPC extension cable and assemble the whole case.

L-Shape enclosure is very similar.

> **TIP**: If your TRMNL kit far away from your router, you can move the antenna outside the case. It would have better performance.

## Wiki Center

### Explore Detailed Guides

#### 1. [TRMNL BYOD Ecosystem Tutorial](https://wiki.seeedstudio.com/reterminal_e10xx_trmnl/)

Discover how to use the TRMNL BYOD platform with 375+ plugins, including no-code dashboard creation for your work and life.

#### 2. [Works with Home Assistant](https://wiki.seeedstudio.com/ogdiy_kit_works_with_esphome)

Learn how to set up your TRMNL kit with Home Assistant via ESPHome, including firmware upload and basic programming.

#### 3. [Works with Arduino](https://wiki.seeedstudio.com/ogdiy_kit_works_with_arduino/)

Master TRMNL kit control with Arduino, including refresh mechanisms, graphics rendering, and power management.

## Resources

- **[Firmware]** [TRMNL ePaper Library (GitHub)](https://github.com/Seeed-Projects/Seeed_TRMNL_Eink_Project)
- **[Hardware]** [Driver Board SCH](https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/XIAO_ePaper_driver_board_sch.pdf)
- **[Printable]** [triangular base](https://www.printables.com/model/1354873)
- **[Printable]** [protected triangular base](https://www.printables.com/model/1361112-upgrated-triangular-prism-3d-enclosure-for-trmnl-7)
- **[Printable]** [L-shaped base](https://www.printables.com/model/1354879)
- **[Thingiverse]** [triangular base](https://www.thingiverse.com/thing:7091094)
- **[Thingiverse]** [protected triangular base](https://www.thingiverse.com/thing:7097231)
- **[Thingiverse]** [L-shaped base](https://www.thingiverse.com/thing:7091096)
- **[Makerworld]** [triangular base](https://makerworld.com/en/models/1625037-trmnl-7-5-og-diy-triangular-prism-shell-kit)
- **[Makerworld]** [protected triangular base](https://makerworld.com/en/models/1625119-trmnl-7-5-og-diy-triangular-prism-shell-kit)
- **[Makerworld]** [L-shaped base](https://makerworld.com/en/models/1625065-trmnl-7-5-og-diy-l-shaped-case-kit)

## Tech Support & Product Discussion

Thank you for choosing our products! We offer multiple support channels:
