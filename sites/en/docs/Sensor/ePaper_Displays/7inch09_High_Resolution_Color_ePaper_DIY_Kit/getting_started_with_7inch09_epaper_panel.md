---
description: Getting started guide for the 7.09" High-Resolution Color ePaper DIY Kit — an EE02 (XIAO ESP32-S3 Plus) driver board plus a 7.09-inch Spectra™ 6 six-color ePaper display, 1200×1600 at 282 PPI.
title: Getting Started with 7.09" High-Resolution Color ePaper DIY Kit
keywords:
  - E-ink
  - ePaper
  - Spectra 6
  - 7.09 inch
  - EE02
  - ESP32-S3
  - DIY Kit
  - SenseCraft Seeedash
image: https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp
sidebar_position: 1
slug: /getting_started_with_7inch09_high_resolution_color_epaper_diy_kit
last_update:
  date: 12/18/2026
  author: Clair
createdAt: '2026-11-10'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit/
---

# Getting Started with 7.09" High-Resolution Color ePaper DIY Kit

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:600, height:'auto'}}/></div>

<!-- TODO: replace with the 7.09" DIY Kit product link once it is on the Seeed Bazaar
<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-7-5-ePaper-Panel-p-6416.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a>
</div>
-->

## Introduction

The **7.09" High-Resolution Color ePaper DIY Kit** is a complete, ready-to-use ePaper development kit built around the **XIAO ePaper Display Board EE02 (ESP32-S3 Plus)** and a **7.09-inch Spectra™ 6 six-color ePaper display** with 1200×1600 resolution at 282 PPI. The panel is connected to the driver board through a **60-pin FPC connector**. The kit comes pre-assembled with a 3D-printed enclosure, 3000mAh battery, antenna, and USB-C cable — and ships with **SenseCraft Seeedash firmware pre-flashed**, so you can start designing and deploying custom UIs right out of the box with zero coding.
Whether you're building a smart home dashboard, a digital photo frame, a weather display, a desk information panel, or an IoT status screen, this kit gives you a high-resolution, low-power color ePaper solution that's easy to set up and fully customizable.

### What's Included

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper Display Board EE02</th>
        <th>7.09" Spectra™ 6 Six-Color ePaper Display</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-xiao-epaper-display-board-ee02.jpg"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
    </div>
    </td>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/02_panel.png"/></div>
    <!-- TODO: replace with the 7.09" Spectra 6 panel product link once it is on the Seeed Bazaar
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/13-3inch-Six-Color-eInk-ePaper-Display-with-1200x1600-Pixels-p-6569.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
    </div>
    -->
    </td>
    </tr>
 </table>
</div>

### Features

- **7.09" Spectra™ 6 Six-Color Display:** 1200×1600 resolution, 282 PPI, supporting black, white, red, yellow, blue, and green — vibrant color output on a high-resolution ePaper panel.
- **Powered by XIAO ESP32-S3 Plus (EE02):** Robust processing power with Wi-Fi 802.11 b/g/n and Bluetooth 5.0 (LE) connectivity, 16MB Flash, and 8MB Octal PSRAM.
- **Pre-flashed SenseCraft Seeedash Firmware:** Ships ready to use — plug in and start designing UIs immediately, no firmware flashing required.
- **Battery-Powered with Switch:** Integrated 3000mAh Li-Po battery with a power switch for portable, low-power operation.
- **Flexible Mounting Options:** Designed with a rear hanging structure and horizontal and vertical mounting interfaces, allowing flexible placement and installation to suit different spaces and display needs.

### Specification

| Parameter | Description |
| :--- | :--- |
| **MCU** | XIAO ESP32-S3 Plus (onboard the EE02 driver board) |
| **Display** | 7.09-inch Spectra™ 6 six-color ePaper |
| **Resolution** | 1200 × 1600 (282 PPI) |
| **Display Colors** | Black, white, red, yellow, blue, green |
| **ePaper Connector** | FPC 60-pin, 0.5mm pitch |
| **Flash / PSRAM** | 16MB Flash / 8MB Octal PSRAM |
| **Battery** | 3000mAh rechargeable Li-Po (JST 2.0mm) with ON/OFF switch |
| **Connectivity** | Wi-Fi 802.11 b/g/n, Bluetooth 5.0 (LE) |
| **Power Supply** | 5V via USB Type-C / 3.7V Li-Po battery |
| **Interface** | USB Type-C, FPC connector for ePaper |
| **Dimensions** | 172mm x 122mm x 15mm |
| **Operating Temperature** | 0°C to 50°C |
| **Enclosure** | 3D Printing (PLA), included in the kit |

## Hardware Overview

<div style={{display:'flex', justifyContent:'center', alignItems:'flex-start', flexWrap:'wrap', gap:'16px'}}>
  <img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/03_front.png" style={{width:'46%', height:'auto'}}/>
  <img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/04_back.png" style={{width:'46%', height:'auto'}}/>
  <p style={{width:'100%', textAlign:'center', margin:0}}><strong>Front view (left) &amp; Back view (right)</strong></p>
</div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/04_back_pins_labeled.png" style={{width:800, height:'auto'}}/><p><strong>Back view (with GPIO mapping)</strong></p></div>

- **7.09" Spectra™ 6 Six-Color Display**: A 1200 × 1600 resolution ePaper display with 282 PPI, supporting black, white, red, yellow, blue, and green for vibrant, high-resolution color output.
- **USB Type-C Port**: Used for power supply, battery charging, and firmware flashing.
- **Reset Button**: Press to reset the device.
- **KEY1 / KEY2 / KEY3 Buttons**: With the pre-flashed SenseCraft Seeedash firmware, KEY1 refreshes the current page, KEY2 switches to the next page, and KEY3 switches to the previous page. When you flash your own firmware, these three buttons become user-programmable.
- **Battery ON/OFF Switch**: Controls the battery power connection.
- **LED Indicator**: Shows the battery status. A steady green light means the battery is charging over USB Type-C; if the LED blinks, the battery is not detected.
- **Mounting Structures**: Includes a rear hanging structure and horizontal and vertical mounting interfaces for flexible installation and mounting options.

The kit integrates a 7.09-inch six-color ePaper display with physical control buttons, a USB Type-C port, and flexible mounting structures, providing a convenient solution for displaying and managing content.

### Inside the Enclosure

The kit is delivered pre-assembled. If you need to reach the driver board, the battery, or the FPC connector, open the enclosure as shown below.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/05_teardown.png" style={{width:800, height:'auto'}}/></div>

- **Driver board (EE02)**: Carries the XIAO ESP32-S3 Plus, the 60-pin FPC connector, the buttons, and the USB Type-C port.
- **Battery**: 3000mAh Li-Po, connected to the JST 2.0mm connector on the board. Note the polarity — red wire to +, black wire to -.
- **FPC cable**: Connects the panel to the board. The metal contacts must face the correct side, and the latch must be pushed back in place after insertion.

:::tip
The panel's FPC cable is fragile. Do not pull the display away from the board by the cable, and do not power on before the latch is fully closed — otherwise the screen will show nothing.
:::

## Getting Started with SenseCraft Seeedash

This section will guide you through connecting your 7.09" High-Resolution Color ePaper DIY Kit to the SenseCraft Seeedash platform, allowing you to easily update the screen content wirelessly.

### Prerequisites

Before you begin, make sure you have the following:

- A Seeed Studio account for the SenseCraft Seeedash platform ([sign up here](https://sensecraft.seeed.cc/hmi) if you don't have one)
- A 2.4GHz Wi-Fi network (5GHz is not supported)

### Equipment Installation

**Step 1. Connect the USB Cable**
Connect the kit to a computer or USB power adapter using a USB Type-C cable.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/06_usb_power.gif" style={{width:400, height:'auto'}}/></div>

**Step 2. Turn On the Battery Switch**
Turn the battery switch to the ON position to power on the kit. The power indicator LED will light up green, and the screen will refresh to display the welcome image.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/07_power_on.png" style={{width:300,height:'auto'}}/></div>

**Step 3. Enter Network Configuration Mode**
After the welcome image, the screen will automatically refresh to show the Network Configuration interface. This indicates the device is ready to connect to Wi-Fi.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/08_net_config.png" style={{width:300,height:'auto'}}/></div>

### Network Configuration

**Step 4. Configure Wi-Fi via Mobile Phone**
Use your mobile phone to scan the QR code displayed on the screen (or connect to the hotspot indicated). Follow the prompts on your phone to enter your local Wi-Fi SSID and password to connect the Kit to the internet.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" style={{width:600,height:'auto'}}/></div>

**Step 5. Obtain Pairing Code**
Once the network configuration is successful, the screen will refresh again and display a unique **Pairing Code** (or Device ID). You will need this code for the next step.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/10_pairing_code.png" style={{width:400,height:'auto'}}/></div>

### Platform Binding & Update

**Step 6. Bind Device on SenseCraft Seeedash**
Go to the [SenseCraft Seeedash Platform](https://sensecraft.seeed.cc/hmi/device). Log in to your account. Navigate to the device management section and select "New Device". Enter the Pairing Code displayed on your E-ink screen to bind the device to your account.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" style={{width:500, height:'auto'}}/></div>

**Step 7. Create and Push New Interface**
On the SenseCraft Seeedash platform, use the editor to create a new interface (e.g., upload an image or design a dashboard).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" style={{width:800, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/13_editor.png" style={{width:500, height:'auto'}}/></div>

**Step 8. Apply your images**
Once finished, click "Apply" button at the top right corner, and then select the device you want to receive the image. The Kit will receive the data and refresh the 7.09-inch screen with your new content.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/14_apply.png" style={{width:800, height:'auto'}}/></div>

**Step 9. Verify on the device**
After the refresh finishes, press **KEY1** to force a refresh of the current page. If your interface contains multiple pages, use **KEY2** to switch to the next page and **KEY3** to switch to the previous page.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/15_result.png" style={{width:300, height:'auto'}}/></div>

## Getting Started with Arduino

:::tip
The kit ships with SenseCraft Seeedash firmware. Flashing an Arduino sketch **overwrites** it. If you want to go back to Seeedash later, re-flash the Seeedash firmware from the platform before you start designing again.
:::

### Install Seeed GFX2 Library

:::tip
This library has the same function as the TFT library and is **not** compatible with it. If you have installed the TFT library or other similar display libraries, please uninstall them first.
:::

Download and install the Seeed GFX2 library from GitHub.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png"  style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Click here to download</button></p>
</a>
</div>

On the GitHub page, click **Code → Download ZIP**. Then, in Arduino IDE, go to **Sketch** -> **Include Library** -> **Add .ZIP Library** and select the downloaded ZIP file.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" style={{width:500, height:'auto'}}/></div>

### Configure and burn the program

As shown in the image, navigate to the example through this menu:
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE02 → 7.09-inch ePaper Displays → 7_09_inch_Spectra6_HelloWorld

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/18_example_menu.png" style={{width:1000, height:'auto'}}/></div>

After that, go to **Tools** -> **Board** -> **XIAO ESP32S3 Plus** and **Tools** -> **Port** -> **Select the port your board is connected to**.

Note that the PSRAM must be enabled.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" style={{width:400, height:'auto'}}/></div>

Then click **Upload** to upload the code.
Now you will see the feedback in your epaper screen! Following is the result of the HelloWorld example.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/20_helloworld.jpg" style={{width:400, height:'auto'}}/></div>

## Troubleshooting

**Q1: The screen does not refresh after powering on.**
*   Check whether the battery switch is turned to **ON**.
*   Ensure the USB Type-C cable provides sufficient power, or that the battery has enough charge.
*   Press the Reset button to restart the board and wait a moment.
*   Make sure PSRAM is enabled in the Arduino IDE Tools menu.

**Q2: Wi-Fi configuration fails.**
*   Ensure your Wi-Fi network is 2.4GHz (5GHz is not supported).
*   Check if the Wi-Fi password was entered correctly.
*   Move closer to the router to ensure a strong signal.

**Q3: The screen display is blurry or has ghosting.**
*   This can happen if the screen hasn't been refreshed for a long time or if the power supply is unstable. Try refreshing the screen again via the Seeedash platform.

**Q4: I cannot bind the device on SenseCraft Seeedash / pairing fails.**
*   Double-check that you entered the pairing code correctly (it is case-sensitive).
*   Ensure the kit is powered on and connected to Wi-Fi (check the screen status).
*   Make sure your phone and the kit are on the same 2.4GHz Wi-Fi network during setup.
*   If the device shows as offline, press the Reset button and try pairing again.

## Resources
- **[PDF]** [Seeed Studio XIAO ePaper Display EE02 Schematic](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_261116.pdf.pdf)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE02 PCBA&SCH](https://files.seeedstudio.com/wiki/Epaper/EE02/XIAO_ePaper_Display_Board_EE02_V1.11_SCH&PCB_261116.zip)
- **[STP]** [3D Model enclosure](https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/res/XIAO_ePaper_Diy_Kit_EE02_for_7.09%27%27_Spectra_6_E-Ink_asm.stp)


## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="table-center">
  <div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
  </div>

  <div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
  </div>
</div>
