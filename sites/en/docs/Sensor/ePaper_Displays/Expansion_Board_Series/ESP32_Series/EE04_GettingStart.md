---
description: "XIAO ePaper Display Board EE04 powered by XIAO ESP32-S3 Plus supporting both 24-pin and 50-pin FPC ePaper panels with Li-Po battery charging and 3 user buttons."
title: Getting Started with EE04
keywords:
  - epaper
image: https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.webp
slug: /epaper_ee04
sidebar_position: 3
sku: 104990861,100075670,100064541,E25102101
type: gettingstarted
last_update:
  date: 12/30/2026
  author: Nemo
createdAt: '2025-09-25'
updatedAt: '2026-12-30'
url: https://wiki.seeedstudio.com/epaper_ee04/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';

# Getting Started with XIAO ePaper Display Board - EE04

<div class="table-center">
<table align="center">
    <tr>
        <th>XIAO ePaper Display Board EE04</th>
    </tr>
    <tr>
    <td><div align="center"><img width ={300} src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_2.jpg" alt="XIAO ePaper Display Board EE04"/></div>
    <div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank">
                <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
    </div></td>
    </tr>
 </table>
</div>

## Introduction

Powered by **XIAO ESP32-S3** Plus, the display board EE04 supports both **24-pin** and **50-pin** ePaper displays. It features a JST 2.0 mm battery connector with power switch, built-in charging IC, and comes with one reset and three user buttons. Well-suited for low-power ePaper projects such as digital signage, electronic labels, and portable information boards.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" alt="XIAO ePaper Display Board EE04 with 24-pin and 50-pin ePaper connectors" style={{width:800, height:'auto'}}/></div>

### Features

- **Powered by XIAO ESP32-S3 Plus:** Works immediately when connected to a compatible ePaper display.
- **Versatile Display Support:** Compatible with a wide range of ePaper screens, supporting both 24-Pin and 50-Pin interfaces with easy switching via jumper caps.
- **BAT Connector with Switch:** Provides simple battery connection and integrates a switch, enabling efficient power management and energy savings.
- **User-Friendly Buttons:** Includes 1 reset button and 3 user-programmable buttons, offering flexibility for project acceleration and customizable functions.
- **Low Power Design**: Suitable for battery-powered ePaper applications with typically 3-month on a full charge under default settings.

### Specifications of XIAO ePaper Display Board EE04

<div class="table-center">

| Parameter | Description |
|-----------|-------------|
| Processor | XIAO ESP32-S3 Plus |
| ePaper Connector | FPC 24 Pin 0.5mm<br />FPC 50 Pin 0.5mm |
| Battery Connector | JST 2.0mm |
| Switch | Battery Power ON/OFF |
| Power Supply | - 3.7V Li-Battery<br />- USB Type-C |
| Button | - 1x Reset button<br />- 3x User button |

</div>

### ePaper Board Selection Guide for EE04

<div class="table-center">

| Product | ePaper Display Board EE04 | [ePaper Breakout](https://wiki.seeedstudio.com/XIAO-eInk-Expansion-Board/) | [ePaper Driver Board](https://wiki.seeedstudio.com/xiao_eink_expansion_board_v2/) |
|---------|---------------------------|---------------|-----------------|
| Processor | XIAO ESP32-S3 Plus | XIAO Series | XIAO Series |
| Compatible ePaper Displays | 24 Pin ePaper<br />50 Pin ePaper | 24 Pin ePaper | 24 Pin ePaper |
| ePaper Connector | FPC 24 Pin, 0.5mm<br />FPC 50 Pin, 0.5mm | FPC 24 Pin 0.5mm | FPC 24 Pin 0.5mm |
| Battery Connector | JST 2.0mm | / | JST 2.0mm |
| Switch | Battery Power ON/OFF | / | Battery Power ON/OFF |
| Button | 1x Reset button<br />3x User button | / | / |
| Extension IO Port | / | connection of others controller | connection of additional sensors |

</div>

### Application

- **Smart Home Dashboard**: Display real-time information such as weather updates, calendar events, and notifications from various smart home devices.
- **Energy Monitoring**: Show energy consumption data from smart meters, helping homeowners track and manage their energy usage more efficiently.
- **Security Alerts**: Display alerts and notifications about security events, such as motion detection or door/window sensor activation.
- **Smart Thermostat Display**: Show temperature and humidity levels, as well as control settings for your smart thermostat.
- **Digital Photo Frame**: Create a WiFi-enabled digital photo frame that can display images from your smart home network.

## Hardware Guardrails

:::danger Read before writing firmware or wiring XIAO ePaper Display Board EE04
1. **Logic level and panel power**: The XIAO ESP32-S3 Plus GPIOs are 3.3 V logic. The panel 3.3 V rail is switched by `PWR_EN` (**GPIO43**, active high, 100K pull-down). Seeed_GFX2 drives GPIO43 high in `display.begin()`; raw-SPI sketches must set GPIO43 HIGH themselves before talking to the panel.
2. **Required Arduino board option**: select **Tools > Board > XIAO ESP32S3 Plus** and **Tools > PSRAM > OPI PSRAM** (FQBN option `PSRAM=opi`). Building without OPI PSRAM gives a blank display.
3. **User buttons**: KEY0 = GPIO2, KEY1 = GPIO3, KEY2 = GPIO5. All are active low with an external 10K pull-up and a 100 nF debounce capacitor; configure them as `INPUT_PULLUP` and queue presses while the panel refreshes.
4. **Battery ADC**: read `A0` (**GPIO1**) only while `ADC_EN` (**A5 / GPIO6**) is HIGH; GPIO6 drives a TPS22916 load switch into a 10K/10K divider (ratio 2.0). On the 12-bit ADC use `(adcValue / 4095.0) * 3.3 * 2.0`.
5. **Jumper cap**: place the jumper on the side matching the panel connector (24-pin or 50-pin). A wrong jumper setting can give a blank display or damage the panel.
6. **Reserved onboard SPI1 bus**: the onboard SPI flash U5 (ZB25VQ32DSJG) and font chip U6 (GT30L32S4W) share the SPI1 bus on GPIO11 (`SPI1_CLK`), GPIO12 (`SPI1_MISO`), GPIO13 (`SPI1_MOSI`), GPIO39 (`SPI1_CS0`, font chip) and GPIO40 (`SPI1_CS1`, flash). Do not reuse these pins. Do not assign GPIO40/GPIO41 to I2C — the SY6974B control pins (SY_SCL/SY_SDA/SY_INT) are not connected to any XIAO GPIO in the schematic (V1.2 and V1.4).
7. **Color refresh time**: a 7.3-inch Spectra 6 panel takes about 30–40 s per refresh (measured about 36.5 s). This is normal and not a hang.
:::

```text title="AI Prompt: Board context for XIAO ePaper Display Board EE04"
You are helping me develop firmware for Seeed Studio XIAO ePaper Display Board EE04.
Key hardware facts:
- MCU / FQBN: XIAO ESP32-S3 Plus; esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Logic level: 3.3 V; panel power enable GPIO43 (PWR_EN) is active high
- Battery ADC: drive GPIO6 (ADC_EN) HIGH, read GPIO1 (A0); formula (adcValue / 4095.0) * 3.3 * 2.0
- User buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP)
- Jumper cap must match the 24-pin or 50-pin panel; required library: Seeed_GFX2 1.0.0
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
Follow these constraints in all wiring advice and code.
Compile with arduino-cli before giving me the final code.
```

## Hardware Overview

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/hardwareoview.png" alt="XIAO ePaper Display Board EE04 hardware overview and pinout" style={{width:900, height:'auto'}}/></div>

<div class="table-center">

| Pin label | GPIO | Functions | Notes |
| :--- | :--- | :--- | :--- |
| A0 / D0 | GPIO1 | Battery ADC (BAT_ADC) | Read only while ADC_EN (GPIO6) is HIGH; divider 10K/10K, ratio 2.0 |
| D1 / A1 | GPIO2 | User button KEY0 | Active low, 10K pull-up |
| D2 / A2 | GPIO3 | User button KEY1 | Active low, 10K pull-up |
| D3 | GPIO4 | Panel busy (EDP_BUSY) | Panel busy signal |
| D4 / A4 | GPIO5 | User button KEY2 | Active low, 10K pull-up |
| D5 / A5 | GPIO6 | Battery ADC enable (ADC_EN) | Active high; drives the U17 TPS22916 load switch |
| D6 | GPIO43 | Panel power enable (PWR_EN) | Active high, 100K pull-down; drives the 3.3 V panel rail |
| D7 | GPIO44 | Panel SPI chip select (SPI0_CS) | |
| D8 | GPIO7 | Panel SPI clock (SPI0_CLK) | |
| D9 | GPIO8 | Not connected to the panel | No MISO on EE04 |
| D10 | GPIO9 | Panel SPI data out (SPI0_MOSI) | |
| D11 | GPIO38 | Panel reset (EDP_RES) | |
| D12 | GPIO39 | Onboard font chip select (SPI1_CS0) | Reserved onboard SPI1; do not reuse |
| D13 | GPIO40 | Onboard SPI flash select (SPI1_CS1) | Reserved onboard SPI1; do not reuse |
| D16 | GPIO10 | Panel data/command (EDP_DC) | |
| D17 | GPIO13 | Onboard SPI1 MOSI (SPI1_MOSI) | Shared by U5 flash and U6 font chip; do not reuse |
| D18 | GPIO12 | Onboard SPI1 MISO (SPI1_MISO) | Shared by U5 flash and U6 font chip; do not reuse |
| D19 | GPIO11 | Onboard SPI1 clock (SPI1_CLK) | Shared by U5 flash and U6 font chip; do not reuse |
| EN | EN | Reset button (SW2) | Wired to the XIAO EN pin |

</div>

:::tip

This version XIAO ePaper Display Board(ESP32-S3) - EE04 does not support NFC functionality.

:::

### Supported ePaper Displays for EE04

#### 24-Pin Connector for EE04

- [1.54-inch ePaper - Monochrome 200x200](https://www.seeedstudio.com/1-54-Monochrome-ePaper-Display-with-200x200-Pixels-p-5776.html)
- [2.13-inch ePaper - Monochrome 122x250](https://www.seeedstudio.com/2-13-Monochrome-ePaper-Display-with-122x250-Pixels-p-5778.html)
- [2.13-inch ePaper - Quadruple 122x250](https://www.seeedstudio.com/2-13-Quadruple-Color-ePaper-Display-with-122x250-Pixels-p-5779.html)
- [2.9-inch ePaper - Monochrome 296x128](https://www.seeedstudio.com/2-9-Monochrome-ePaper-Display-with-296x128-Pixels-p-5782.html)
- [2.9-inch ePaper - Flexible Monochrome 296x128](https://www.seeedstudio.com/2-9-Flexible-Monochrome-ePaper-Display-with-296x128-Pixels-p-5780.html)
- [2.9-inch ePaper - Quadruple color 128x296](https://www.seeedstudio.com/2-9-Quadruple-Color-ePaper-Display-with-128x296-Pixels-p-5783.html)
- [4.2-inch ePaper - Monochrome 400x300](https://www.seeedstudio.com/4-2-Monochrome-ePaper-Display-with-400x300-Pixels-p-5784.html)
- [4.26-inch ePaper - Monochrome 800x480](https://www.seeedstudio.com/4-26-Monochrome-SPI-ePaper-Display-p-6398.html)
- [5.83-inch ePaper - Monochrome 648x480](https://www.seeedstudio.com/5-83-Monochrome-ePaper-Display-with-648x480-Pixels-p-5785.html)
- [7.5-inch ePaper - Monochrome 800x480](https://www.seeedstudio.com/7-5-Monochrome-ePaper-Display-with-800x480-Pixels-p-5788.html)
- [7.5-inch ePaper - Tri-Color 800x480](https://www.seeedstudio.com/7-5-3-Color-SPI-ePaper-Display-p-6399.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/37.png" alt="XIAO ePaper Display Board EE04 24-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>

:::tip
When using the XIAO ePaper Display Board, make sure to set the jumper according to the ePaper display type:

- For 24 Pin ePaper displays → set the jumper to 24 Pin

⚠️ Using the wrong jumper setting may cause the ePaper to fail to display or show abnormal content. Always double-check the jumper position before powering on.

:::

#### 50-Pin Connector for EE04

- [7.3-inch Spectra6 ePaper](https://www.seeedstudio.com/7-3inch-Six-Color-eInk-ePaper-Display-with-800x480-Pixels-p-6567.html)

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/36.png" alt="XIAO ePaper Display Board EE04 50-pin FPC connector and jumper position" style={{width:800, height:'auto'}}/></div>
:::tip
When using the XIAO ePaper Display Board, make sure to set the jumper according to the ePaper display type:
- For 50 Pin ePaper displays → set the jumper to 50 Pin

⚠️ Using the wrong jumper setting may cause the ePaper to fail to display or show abnormal content. Always double-check the jumper position before powering on.

:::

### Buttons on XIAO ePaper Display Board EE04

The EE04 is equipped with 1 reset button and 3 user-programmable buttons, providing flexibility for user interaction and project customization.

<div class="table-center">

| Button | Pin label | GPIO | Function | Notes |
| :--- | :--- | :--- | :--- | :--- |
| KEY0 | D1 / A1 | GPIO2 | User button (Programmable) | Active low, 10K pull-up, 100 nF debounce |
| KEY1 | D2 / A2 | GPIO3 | User button (Programmable) | Active low, 10K pull-up, 100 nF debounce |
| KEY2 | D4 / A4 | GPIO5 | User button (Programmable) | Active low, 10K pull-up, 100 nF debounce |
| RESET | EN | EN | Reset button (SW2) | Wired to the XIAO EN pin |

</div>

:::note
The user buttons are programmable and can be configured for various functions such as page switching, mode selection, or triggering specific actions in your ePaper project.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/39.jpg" alt="XIAO ePaper Display Board EE04 user buttons and reset button" style={{width:700, height:'auto'}}/></div>

### Jumper Cap Selection for EE04

The EE04 supports both 24-pin and 50-pin ePaper displays. Use the jumper cap to select the correct pin configuration for your display:

- **24-pin mode**: Place the jumper cap on the 24-pin side
- **50-pin mode**: Place the jumper cap on the 50-pin side

:::caution
Make sure the jumper cap is correctly positioned according to your ePaper display pin count. Incorrect jumper cap placement may cause display issues or damage the screen.
:::

### Battery Connector on EE04

The board features a JST 2.0mm battery connector with a power switch, allowing you to power the device with a 3.7V lithium battery for portable applications. The built-in charging IC enables battery charging via USB Type-C.

:::note
The onboard charger is the SY6974B (U12). In both the V1.2 and V1.4 schematics, its control signals (SY_SCL/SY_SDA/SY_INT, pulled up to +3.3 V via R113/R137/R61) are not connected to any XIAO GPIO, and GPIO40 is wired to the onboard SPI flash (SPI1_CS1), so do not reuse GPIO40 or GPIO41 for I2C.
:::

When the device is powered by battery, the following phenomena are inherent normal behaviors of the SenseCraft Seeedash firmware itself.

- The device will automatically enter low-power mode between refreshes
- Battery life depends on refresh frequency (typically 3-month on a full charge with default settings)
- The device will display a low battery icon in the top-right corner when the battery level is below 20%

## Getting Started with SenseCraft Seeedash

This section will guide you through connecting your EE04 to the SenseCraft Seeedash platform, allowing you to easily update the screen content wirelessly.

:::note
**Which screen does this guide use?** Unlike single-panel boards, the EE04 supports multiple ePaper panels (see the **Supported ePaper** section above). This guide uses the **7.5-inch Monochrome ePaper (800 x 480)** as the example throughout — all screenshots below are taken with this panel. If you have a different screen, simply select your own panel model when flashing the firmware in Step 2; the remaining steps are exactly the same.
:::

:::caution
**No welcome screen on first power-up? That is normal.** Because the EE04 supports multiple ePaper panels, the factory firmware is not pre-flashed for any specific screen. When you connect a screen and power on a brand-new board, the display will most likely stay blank — this does **not** mean the board or screen is broken. You need to flash the SenseCraft Seeedash firmware matching your screen model first (Step 2 below); the welcome and Network Configuration interfaces will appear after flashing.
:::
### Equipment Installation for EE04

**Step 1. Connect the Screen and Board**
Carefully connect the FPC cable of your ePaper screen to the connector on the EE04 driver board. Ensure the locking mechanism is secure.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/Connect.gif" alt="Connecting the ePaper FPC cable to the XIAO ePaper Display Board EE04" style={{width:800, height:'auto'}}/></div>

**Step 2. Flash the HMI Firmware for Your Screen**

Keep the EE04 board connected to your computer with a USB Type-C **data** cable (the same cable is used for power and flashing), then:

1. Visit the [SenseCraft Seeedash platform](https://sensecraft.seeed.cc/hmi) and sign in to your account.
2. Open **Tools** → **Firmware Flasher** from the left menu.
3. In the device list, select **XIAO EE04 DIY Kit**.
4. Select the firmware entry that matches the screen model connected to your board. **In this guide we use the 7.5" Monochrome Display 800 x 480** — pick your own panel here if it is different.
5. Click **Flash**, choose the serial port of your board in the pop-up window, and wait for the flashing to complete.

:::tip
If no serial port appears, press the **RESET** button on the board and try again. Also make sure your USB-C cable supports data transfer, not charging only.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_7.png" alt="Selecting XIAO EE04 DIY Kit in the SenseCraft Seeedash Firmware Flasher" style={{width:800,height:'auto'}}/></div>

**Step 3. Enter Network Configuration Mode**
Once the firmware flashing is complete, the board reboots automatically. The screen first shows the welcome image, then refreshes to the Network Configuration interface. This indicates the device is ready to connect to Wi-Fi.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_1.png" alt="EE04 network configuration screen" style={{width:300,height:'auto'}}/></div>


### Network Configuration for EE04

**Step 4. Configure Wi-Fi via Mobile Phone**
Use your mobile phone to scan the QR code displayed on the screen. Follow the prompts on your phone to enter your local Wi-Fi SSID and password to connect the EE04 to the internet.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/Step_4.png" alt="Scanning the QR code to configure Wi-Fi" style={{width:600,height:'auto'}}/></div>

**Step 5. Obtain Pair Code**
Once the network configuration is successful, the screen will refresh again and display a unique **Pair Code**. You will need this code for the next step.
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_2.png" alt="EE04 pair code screen" style={{width:300,height:'auto'}}/></div>

### Platform Binding & Update on EE04

**Step 6. Bind Device on SenseCraft Seeedash**
Go to the [SenseCraft Seeedash Platform](https://sensecraft.seeed.cc/hmi/device). Log in to your account. Navigate to the device management section and select "New Device". Enter the Pair Code displayed on your E-ink screen.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/9.png" alt="Adding a new device on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/8.png" alt="Entering the pair code on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**Step 7. Create and Push New Interface**     
On the SenseCraft Seeedash platform, select the template suitable for the 7.5-inch screen to create a new interface or upload an image.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/10.png" alt="Creating a new UI on SenseCraft Seeedash" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_5.png" alt="Selecting the 7.5-inch screen template on SenseCraft Seeedash" style={{width:500, height:'auto'}}/></div>

**Step 8. Apply your images**
Once finished, click the "Apply" button and select your EE04 device.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_6.png" alt="Applying the image to the EE04 device" style={{width:800, height:'auto'}}/></div>

**Step 9. Display on the screen**
Finally the EE04 will receive the data and refresh the 7.5-inch screen with your new content.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/HMI_4.png" alt="EE04 displaying the new image" style={{width:300, height:'auto'}}/></div>


## Getting Started with Arduino

### Install Seeed_GFX2 Library for EE04

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

:::tip
This library has the same function as the TFT library and is **not** compatible with it. If you have installed the TFT library or other similar display libraries, please uninstall them first.
:::

**Step 1.** Download the Seeed_GFX2 library from GitHub.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/14.png" alt="Downloading Seeed_GFX2 from GitHub" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/Seeed_GFX2" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Click here to download</button></p>
</a>
</div>

**Step 2.** Go to **Sketch > Include Library > Add .ZIP Library** and select the downloaded library.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/15.png" alt="Arduino IDE Add .ZIP Library dialog" style={{width:500, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**Step 1.** Install the ESP32 board package (compile-verified with `esp32:esp32` 3.3.10):

```bash
arduino-cli config init
arduino-cli config add board_manager.additional_urls https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
arduino-cli core update-index
arduino-cli core install esp32:esp32
```

**Step 2.** Install Seeed_GFX2 from GitHub. It is not in the Arduino Library Manager index; the repository has release tag `v1.0.0`. `--git-url` installs are disabled by default in `arduino-cli`, so enable them first:

```bash
arduino-cli config set library.enable_unsafe_install true
arduino-cli lib install --git-url https://github.com/Seeed-Studio/Seeed_GFX2.git#v1.0.0
```

</TabItem>
</Tabs>

### Configure and Upload the EE04 HelloWorld Example

<Tabs>
<TabItem value="gui" label="Arduino IDE" default>

**Step 1.** Open the example through this menu:
File → Examples → Seeed_GFX2 → ePaper Displays → Expansion Board Series → ESP32 Series → XIAO ePaper Display Board - EE04 → 7.5-inch ePaper - Monochrome 800x480 → 7_5_inch_Monochrome_HelloWorld

:::note
This guide uses the **7.5-inch Monochrome ePaper (800 x 480)** as the example. If you have a different screen, open the example folder that matches your own panel model under `EE04` instead.
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo_1.png" alt="Seeed_GFX2 EE04 examples in the Arduino IDE Examples menu" style={{width:800, height:'auto'}}/></div>

**Step 2.** Select the board under **Tools > Board > XIAO ESP32S3 Plus** and your serial port under **Tools > Port**.

**Step 3.** Enable PSRAM under **Tools > PSRAM > OPI PSRAM**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/17.png" alt="Selecting OPI PSRAM in the Arduino IDE Tools menu" style={{width:400, height:'auto'}}/></div>

**Step 4.** Click **Upload**.

</TabItem>
<TabItem value="cli" label="CLI">

**Step 1.** Open a terminal in the example folder inside the Seeed_GFX2 library and compile the sketch:

```bash
arduino-cli compile --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**Step 2.** Upload the sketch to the board:

```bash
arduino-cli upload -p <PORT> --fqbn "esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi" .
```

**Step 3.** Open the serial monitor at 115200 baud:

```bash
arduino-cli monitor -p <PORT> -c baudrate=115200
```

:::note
`PSRAM=opi` in the FQBN is equivalent to selecting **Tools > PSRAM > OPI PSRAM** in the Arduino IDE.
:::

</TabItem>
</Tabs>

Now you will see the feedback on the ePaper screen. The following is the result of the HelloWorld example.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/GFX2_EE04_demo.png" alt="HelloWorld example output on the 7.5-inch ePaper display" style={{width:300, height:'auto'}}/></div>

## Software Overview

### User Buttons on XIAO ePaper Display Board(ESP32-S3) - EE04

This section demonstrates how to read button states and respond to button presses using Arduino.
All buttons are active-low, meaning they read LOW when pressed and HIGH when released.
Basic Button Reading Example
This example demonstrates how to detect button presses and print messages to the serial monitor.

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
// reTerminal E Series - Button Test
// Based on hardware schematic

// Define button pins according to schematic
const int BUTTON_KEY0 = 2;   // KEY0 - GPIO2
const int BUTTON_KEY1 = 3;   // KEY1 - GPIO3
const int BUTTON_KEY2 = 5;   // KEY2 - GPIO5

// Button state variables
bool lastKey0State = HIGH;
bool lastKey1State = HIGH;
bool lastKey2State = HIGH;

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  while (!Serial) {
    delay(10); // Wait for serial port to connect
  }
  
  Serial.println("=================================");
  Serial.println("Press any button to see output");
  Serial.println();
  
  // Configure button pins as inputs
  // Hardware already has pull-up resistors, so use INPUT mode
  pinMode(BUTTON_KEY0, INPUT_PULLUP);
  pinMode(BUTTON_KEY1, INPUT_PULLUP);
  pinMode(BUTTON_KEY2, INPUT_PULLUP);
  
  // Read initial states
  lastKey0State = digitalRead(BUTTON_KEY0);
  lastKey1State = digitalRead(BUTTON_KEY1);
  lastKey2State = digitalRead(BUTTON_KEY2);
  
  Serial.println("Setup complete. Ready to detect button presses...");
}

void loop() {
  // Read current button states
  bool key0State = digitalRead(BUTTON_KEY0);
  bool key1State = digitalRead(BUTTON_KEY1);
  bool key2State = digitalRead(BUTTON_KEY2);
  
  // Check KEY1
  if (key0State != lastKey0State) {
    if (key0State == LOW) {
      Serial.println("KEY0 (GPIO2) pressed!");
    } else {
      Serial.println("KEY0 (GPIO2) released!");
    }
    lastKey0State = key0State;
    delay(50); // Debounce delay
  }
  
  // Check KEY2
  if (key1State != lastKey1State) {
    if (key1State == LOW) {
      Serial.println("KEY1 (GPIO3) pressed!");
    } else {
      Serial.println("KEY1 (GPIO3) released!");
    }
    lastKey1State = key1State;
    delay(50); // Debounce delay
  }
  
  // Check KEY3
  if (key2State != lastKey2State) {
    if (key2State == LOW) {
      Serial.println("KEY2 (GPIO5) pressed!");
    } else {
      Serial.println("KEY2 (GPIO5) released!");
    }
    lastKey2State = key2State;
    delay(50); // Debounce delay
  }
  
  delay(10); // Small delay to prevent excessive CPU usage
}
```

#### Expected Output

```text title="Expected serial output"
=================================
Press any button to see output

Setup complete. Ready to detect button presses...
KEY0 (GPIO2) pressed!
KEY0 (GPIO2) released!
KEY1 (GPIO3) pressed!
KEY1 (GPIO3) released!
KEY2 (GPIO5) pressed!
KEY2 (GPIO5) released!
```

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: user buttons KEY0/KEY1/KEY2 = GPIO2/GPIO3/GPIO5, active low (INPUT_PULLUP); panel power enable GPIO43 is active high
- Serial baud rate: 115200
Start from "### User Buttons on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

### User Battery on XIAO ePaper Display Board(ESP32-S3) - EE04

When operating on battery power:

- The device will automatically enter low-power mode between refreshes

- Battery life depends on refresh frequency (typically 3-month on a full charge with default settings)

- The device will display a low battery icon in the top-right corner when the battery level is below 20%

:::tip
If you want to write some code by yourself to read battery voltage, it will be more precise to add 10ms delay before analogRead() function.
:::


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/ee04battery.jpg" alt="XIAO ePaper Display Board EE04 battery connector and power switch" style={{width:700, height:'auto'}}/></div>

```cpp
/*
 * Board     : Seeed Studio XIAO ePaper Display Board EE04
 * FQBN      : esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
 * Libraries : Arduino ESP32 core only
 * Baud      : 115200
 */
#define VOLTAGE_PIN A0 //GPIO1
#define ADC_ENABLE_PIN A5 //GPIO6

void setup() {
  Serial.begin(115200);
  delay(10);
  
  pinMode(VOLTAGE_PIN, INPUT);
  pinMode(ADC_ENABLE_PIN, OUTPUT);
  digitalWrite(ADC_ENABLE_PIN , HIGH);
}


void loop() {
  analogReadResolution(12); 
  int adcValue = analogRead(VOLTAGE_PIN);
  // A0/GPIO1 sees VBAT through a 10K/10K divider (ratio 2.0);
  // 12-bit ADC full scale is 3.3 V: (adcValue / 4095.0) * 3.3 * 2.0
  float voltage = (adcValue / 4095.0) * 3.3 * 2.0;
  Serial.print("ADC Value: ");
  Serial.print(adcValue);
  Serial.print(" Voltage: ");
  Serial.print(voltage, 3);
  Serial.println(" V");
  delay(10);
}
```

#### Expected Output

```text title="Expected serial output"
ADC Value: 2048 Voltage: 3.301 V
ADC Value: 2050 Voltage: 3.304 V
```

The printed values follow `(adcValue / 4095.0) * 3.3 * 2.0` and change with the battery voltage.

```text title="AI Prompt: Adapt this demo"
You are helping me modify Arduino firmware for Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: battery ADC on A0/GPIO1 with enable A5/GPIO6 HIGH while sampling; formula (adcValue / 4095.0) * 3.3 * 2.0
- Serial baud rate: 115200
Start from "### User Battery on XIAO ePaper Display Board(ESP32-S3) - EE04" on https://wiki.seeedstudio.com/epaper_ee04.md
My change: [describe what you want to build]
Compile with arduino-cli before giving me the final code.
```

## Troubleshooting

### Q1: Why is the display blank on a brand-new XIAO ePaper Display Board EE04?

The EE04 supports many panels, so the factory firmware is not pre-flashed for a specific screen. When you connect a screen and power on a brand-new board, the display will most likely stay blank — this does not mean the board or screen is broken.

- Flash the SenseCraft Seeedash firmware that matches your screen model first: open **Tools > Firmware Flasher** on the SenseCraft Seeedash platform, select **XIAO EE04 DIY Kit**, and choose the entry for your panel.
- Check that the jumper cap matches the panel connector (24-pin or 50-pin).

### Q2: Why does the sketch upload fail in Arduino IDE?

The most common cause is a wrong board, port, or cable setting.

- Select **Tools > Board > XIAO ESP32S3 Plus** and the correct port under **Tools > Port**.
- Use a USB-C cable that supports data transfer, not charging only.
- Press the **RESET** button on the board and try again.
- Enable **Tools > PSRAM > OPI PSRAM** before uploading.

### Q3: Why is the panel still blank after uploading a Seeed_GFX2 example?

- Check the FPC cable is inserted in the correct orientation and locked in the connector.
- Verify the jumper cap matches the panel connector (24-pin or 50-pin); a wrong jumper setting can give a blank display or damage the panel.
- Open the Seeed_GFX2 example that matches your exact panel model under `XIAO ePaper Display Board - EE04`.
- Enable **Tools > PSRAM > OPI PSRAM**.
- For custom raw-SPI sketches without Seeed_GFX2, drive GPIO43 (PWR_EN) HIGH before talking to the panel; Seeed_GFX2 does this for you.

### Q4: Why does the battery voltage reading look wrong?

- Use the 12-bit formula `(adcValue / 4095.0) * 3.3 * 2.0`; A0/GPIO1 sees the battery through a 10K/10K divider (ratio 2.0).
- Drive A5/GPIO6 (ADC_EN) HIGH while sampling; it enables the TPS22916 load switch that feeds the divider.

### Q5: Why does a 7.3-inch Spectra 6 panel take 30–40 s to refresh?

This is normal for Spectra 6 color panels (measured about 36.5 s per refresh), not a hang. Allow for this time in timeouts and UI design.

```text title="AI Prompt: Debug XIAO ePaper Display Board EE04 issues"
You are helping me troubleshoot Seeed Studio XIAO ePaper Display Board EE04.
Board facts:
- FQBN: esp32:esp32:XIAO_ESP32S3_Plus:PSRAM=opi
- Key constraints: OPI PSRAM must be enabled; jumper cap must match the 24-pin or 50-pin panel; panel power enable GPIO43 is active high
Reference doc: https://wiki.seeedstudio.com/epaper_ee04.md
What I ran: [command or sketch name]
What happened: [paste the full serial log here]
Identify the likely cause and give a minimal fix to test.
```

## Resources

- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 Schematic](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_SCH_V1.2.pdf)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 Grabcad 3D File](https://grabcad.com/library/xiao-epaper-display-board-esp32-s3-ee04-1)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE04 SCH&PCB](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO_ePaper_Display_Board_EE04_V1.2_SCH&PCB.zip)
- **[PDF]** [Seeed Studio XIAO ePaper Display EE04 Schematic V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.pdf) (shared EE04/EN04 V1.4 carrier board; the schematic is titled EN04)
- **[ZIP]** [Seeed Studio XIAO ePaper Display EE04 SCH&PCB V1.4](https://files.seeedstudio.com/wiki/Epaper/EE04/XIAO%20ePaper%20Display%20Board%20EN04_V1.4.zip) (shared EE04/EN04 V1.4 carrier board)
- **[GitHub]** [Seeed_GFX2 Library](https://github.com/Seeed-Studio/Seeed_GFX2)



## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
