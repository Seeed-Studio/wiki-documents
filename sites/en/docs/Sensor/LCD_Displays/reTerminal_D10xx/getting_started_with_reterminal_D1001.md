---
description: "reTerminal D1001 multimedia terminal powered by ESP32-P4 (32 MB PSRAM/Flash) + ESP32-C6 SDIO Wi-Fi 6/BLE, 8-inch 800x1280 MIPI-DSI touch screen, SC2356 camera, and ES8311/ES7210 audio."
title: Getting Started with reTerminal D1001
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 7/17/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/getting_started_with_reterminal_d1001/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Getting Started with reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
    </a>
</div><br />

:::note Hardware Revision V2.0
New shipments of reTerminal D1001 use the V2.0 hardware revision, which updates the ESP32-P4 implementation to **ESP32-P4NRW32X (chip revision v3.2)** and adds a **BQ27220 battery fuel gauge**. The ESP32-C6 wireless platform, 8-inch touch display, camera, and audio architecture are unchanged. V1.0 and V2.0 firmware are **not interchangeable** — identify your hardware revision before building or flashing. See [Identify Your Hardware Revision](#identify-your-hardware-revision-v10-vs-v20), [Hardware Revision V2.0](#hardware-revision-v20), and [Battery Fuel Gauge (V2.0)](#battery-fuel-gauge-v20) for details.
:::

## Product Introduction

### Overview
reTerminal D1001 is an intelligent large-screen interaction terminal powered by Espressif's latest high-performance **ESP32-P4** chip. Designed for AIoT application scenarios requiring high-performance graphics display, video processing, and voice interaction, it leverages the ESP32-P4's powerful 400MHz dual-core RISC-V processor and rich multimedia peripheral interfaces to easily handle complex edge computing and multimedia tasks.

### Core Features
*   **Powerful Processing for Rich Interfaces**: Powered by ESP32-P4, a 32-bit RISC-V dual-core processor with 32 MB PSRAM, this device delivers the performance needed for graphics-rich interfaces, smooth real-time interaction, and more edge applications.
*   **Integrated Wireless Connectivity**: Wireless communication is enabled by an onboard ESP32-C6 supporting Wi-Fi 6, Bluetooth 5 (LE), and 802.15.4 (Zigbee/Thread/Matter). The main processor communicates with the connectivity subsystem via an SDIO interface, enabling reliable wireless networking for connected devices and IoT applications.
*   **Field-Ready Cellular Expansion**: Equipped with a built-in mPCIe slot supporting USB 2.0 signals, the device enables seamless 4G LTE connectivity for reliable networking in remote environments. It's ideal for field deployments, remote monitoring, and always-connected edge applications where stable wireless communication is essential.
*   **8-Inch Touch Display with Rich HMI Support**: The 8-inch 800 × 1280 capacitive LCD display, driven over MIPI-DSI and supporting both portrait and landscape modes, gives you the space to build polished dashboards, smart control panels, and other UI-focused embedded devices.
*   **Camera Interface for Vision Development**: With a MIPI-CSI camera based on the SC2356 sensor and support for up to 1600 × 1200 at 30 fps, the platform is ready for image capture, live preview, and embedded vision development right out of the box.
*   **Voice and Audio Capabilities**: Dual microphones and a built-in speaker enable voice input, sound capture, and playback. With echo cancellation supported by the ES7210 audio ADC, the system helps deliver clearer voice capture for AI assistants and voice-enabled applications.

### Hardware Specifications

| Category | Parameter | Description |
| :--- | :--- | :--- |
| **Basic** | Processor | ESP32-P4NRW32X (V2.0, chip rev. v3.2) / ESP32-P4NRW32 (V1.0), both with 32 MB PSRAM |
| | Wireless SoC | ESP32-C6 |
| | Storage | 32MB QSPI Flash, support Micro SD card |
| **Display** | Size | 8” |
| | Resolution | 800×1280 |
| | Luminance (cd/㎡) | 250 |
| | Optimum Viewing Angle (O’Clock) | ALL |
| | Interface | MIPI-DSI |
| | Driver IC | 9365DA-H3 |
| | Touch Type | Capacitive touch |
| | Touch IC | GSL3670 |
| | Orientation | Portrait/Landscape rotation supported |
| **Camera** | Sensor | SC2356 |
| | Active Array Size | 1608×1208 |
| | Max Frame Rate | (1600*1200)30fps 10bit |
| | Interface | MIPI-CSI |
| **Audio** | Microphone | Dual microphone |
| | Speaker | 2W@8Ω NS4150B |
| | Audio IC | Codec: ES8311 <br /> Audio ADC: ES7210 |
| **Wireless Communication** | Wi-Fi | Wi-Fi 6 (2.4GHz) |
| | BLE | Bluetooth 5 (LE) |
| | Cellular | Mini-PCIe for 4G (optional) |
| | Antenna | On-board antenna and external Antenna |
| **Power** | Battery | 2500mAh |
| | Battery Monitoring | Switched-ADC VBAT divider (V1.0) / BQ27220 fuel gauge with 10 mΩ shunt and NTC (V2.0) |
| | Power Input | USB Type-C 5V |
| **Other** | RTC | PCF8563T (supports timed interrupt wake-up) |
| | Motion Sensor | LSM6DS3TR Six-Axis |

### Identify Your Hardware Revision (V1.0 vs V2.0)

The V1.0 and V2.0 hardware revisions are **not firmware-compatible**: both the ESP32-P4 chip revision (v3.2) and the battery-monitoring hardware differ, so each revision requires a separate firmware build, configuration, and matching ESP-IDF/esptool version.

**Method 1 — SN label on the device**

Check the SN label on the back of the device. The SN format is `100058144YYWWxxxxx` (SKU `100058144` + 2-digit year + 2-digit week).

- Example: `100058144264800003` → year `26` (2026), week `48`.
- **Week 48 of 2026 or later** (`YYWW >= 2648`, e.g. `2648`–`2653` or any `27xx` and later) = **V2.0**.
- **Earlier than week 48 of 2026** (`YYWW < 2648`) = **V1.0**.

**Method 2 — Read the ESP32-P4 chip revision with esptool**

Run `esptool chip_id` (or `esptool.py --port <PORT> chip_id`) and check the reported ESP32-P4 chip revision:

- **chip revision v3.2** = **V2.0**.
- Earlier chip revision = **V1.0**.

### Hardware Revision V2.0

The V2.0 hardware revision updates the ESP32-P4 implementation for **ESP32-P4NRW32X (chip revision v3.2)** and adds battery fuel-gauge support. The ESP32-C6FH4 wireless platform, display, camera, and audio architecture are retained.

| Area | V2.0 change |
| :--- | :--- |
| Main processor | Updated to ESP32-P4NRW32X, chip revision v3.2. |
| Processor power | Adapted Pin54 (VDD_HP_1) and Pin77 (VDD_DCDCC), including local decoupling. |
| DC-DC feedback | Populated the feedback network: R11/R12 = 499 kΩ, 1%; C15 = 22 pF. |
| Battery monitoring | Replaced the switched-ADC VBAT divider with a BQ27220 fuel gauge. |
| Current sensing | Added a 10 mΩ shunt resistor (R142). |
| Battery temperature | Added an NCP15XH103F03RC NTC connected to the fuel gauge's BIN input. |
| Fuel-gauge interface | BQ27220 SDA/SCL connect to GPIO20/GPIO21 on the shared I²C bus. |
| Camera clock | Updated the X5 footprint; no functional change. |
| Design documents | Updated the block diagram, I²C tree, and power tree. |
| Firmware compatibility | V1.0 and V2.0 firmware are not interchangeable; use separate builds and matching ESP-IDF/esptool versions. |

**Integration note:** The fuel gauge shares the main I²C bus with the audio codecs, RTC, IMU, and I/O expander. Its GPOUT signal is routed to test point TP28 and is not connected directly to an ESP32-P4 GPIO in V2.0.

### Battery Fuel Gauge (V2.0)

- **Fuel gauge**: BQ27220 (U4, BQ27220YZFR).
- **Current sensing**: 10 mΩ shunt resistor R142.
- **Battery temperature**: NCP15XH103F03RC NTC (R143), connected to the fuel gauge's BIN input.
- **Bus and pins**: The fuel gauge connects to the main I²C bus on **GPIO20 (SDA)** and **GPIO21 (SCL)**. The same bus also connects ES8311, ES7210, PCF8563, LSM6DS3TR-C, and the I/O expander, so it is not a dedicated fuel-gauge bus.
- **Interrupt**: GPOUT is routed only to test point TP28 and is not connected to an ESP32-P4 GPIO in V2.0.

:::note
Firmware-side details such as fuel-gauge driver initialization, battery parameter configuration, and low-battery warning/shutdown behavior depend on the software release. Refer to the firmware repository for the supported behavior.
:::

### Hardware Overview
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/hardware.webp" style={{width:800, height:'auto'}}/></div>

### Application
*   **Smart Home Central Hub**: An all-in-one HMI device for managing lighting, security, and home automation systems.
*   **Video Intercom Systems**: Real-time visual communication for smart entry, doorbells, and security access.
*   **Interactive AI Assistants**: Voice-enabled smart displays providing intuitive visual feedback and responsive control.
*   **Industrial Data Dashboards**: Professional monitoring terminals for real-time equipment tracking and commercial data visualization.
*   **Edge Vision Terminals**: Compact solutions for image capture, scanning, and interactive retail kiosks.


## Getting Started with ESP-IDF

This section guides you through setting up the development environment and running the factory demo firmware to experience the powerful features of reTerminal D1001.

### Configure the ESP-IDF development environment

**Step 1. Install ESP-IDF**

Use Espressif's latest cross-platform installation tool, **ESP-IDF Installation Manager**.

1.  **Download ESP-IDF**: Visit the [ESP-IDF Installation Manager Download Page](https://dl.espressif.cn/dl/eim/), select the **Offline Installer** tab, choose the **Windows** version, and click **Download** to get both the `.zst` and `.exe` files.

    :::warning Check your hardware revision first
    V1.0 and V2.0 require **different ESP-IDF versions and separate firmware builds**, and their firmware is not interchangeable. Identify your revision via the SN label or `esptool chip_id` before selecting an SDK.
    :::

    - **V1.0**: ESP-IDF **v5.4.2+** (recommended for V1.0).
    - **V2.0**: use a supported ESP-IDF version (**v5.5.3+** or **v6.0+**) with the matching **esptool**. Use separate, validated firmware builds for V1.0 and V2.0.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" style={{width:600, height:'auto'}}/></div>

2.  **Install from Archive**: Run the installer (`eim-gui-windows-x64.exe`), select **Install from archive** (the offline package will be automatically detected), choose an installation path (default recommended; avoid Chinese characters or spaces), and click **Start Installation**.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" style={{width:800, height:'auto'}}/></div>
3.  **Complete Installation**: Once finished, click **Install Driver** to complete the setup.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" style={{width:800, height:'auto'}}/></div>

**Step 2. Install Visual Studio Code & ESP-IDF Extension**

1.  Download and install [Visual Studio Code](https://code.visualstudio.com/).
    *   During installation, it is recommended to check **"Add 'Open with Code' action to Windows Explorer file context menu"** to quickly open project folders.
2.  Open VS Code, click the **Extensions** icon in the sidebar (or use `Ctrl + Shift + X`) to open the Extensions view.
3.  Type `ESP-IDF` in the search box, find the **ESP-IDF** extension, and click **Install**.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" style={{width:600, height:'auto'}}/></div>

### Get the Firmware Repository
Download the official reTerminal D1001 repository from GitHub.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Click here to download</button></p>
</a>
</div>

### Build and Flash Demo Firmware

:::warning
Confirm your hardware revision (V1.0 or V2.0) before building. Use the matching build configuration and ESP-IDF version for your revision — do not flash V1.0 firmware onto V2.0 hardware or vice versa.
:::

1.  **Open Project**: Use VS Code to open the cloned `reTerminal-D1001` folder.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" style={{width:600, height:'auto'}}/></div>
    
    :::tip
    Please make sure to open the `examples/factory_firmware` directory within the project. Opening the root directory may cause compilation failures.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" style={{width:800, height:'auto'}}/></div>
2.  **Set Target Chip**:
    *   In the VS Code status bar at the bottom, select the target chip as `esp32p4`.
    *   Or run in the terminal: `idf.py set-target esp32p4`.
3.  **Select Flashing Mode**:
    *   Select the correct flashing mode before flashing.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" style={{width:800, height:'auto'}}/></div>
4.  **Build, Flash and Monitor**:
    *   Connect the device to your computer via USB Type-C.
    *   Click the **"Flash" (flame icon)** button in the VS Code status bar to build, flash, and start the monitor in one step.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" style={{width:800, height:'auto'}}/></div>

### Experience Demo Features
After the firmware is successfully flashed, the device will automatically restart. You can interact with the device as follows:

*   **Power and Screen Control**: Long press the green button for more than 3 seconds to power on. Short press the button to turn off the screen, and short press again to wake it up.
*   **Smooth UI Interaction**: Experience smooth sliding transitions and application launch animations.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/UI.gif" style={{width:300, height:'auto'}}/></div>
*   **Camera Preview**: Open the Camera App to view real-time footage.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/10.jpg" style={{width:300, height:'auto'}}/></div>
*   **Sensor Demo**: Rotate the device to observe the screen auto-rotation effect or check other sensor data.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/sensor.gif" style={{width:300, height:'auto'}}/></div>


## Resources

*   **Hardware Documents**:
    *   [reTerminal D1001 Main Board V1.0 SCH & PCB ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH&PCB_260715.zip)
    *   [ reTerminal D1001 Schematic (PDF) ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_260715.pdf)
    *   [Exterior overall 3D model STP file](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/D1001_asm.stp)
*   **Datasheets**:
    *   [ESP32-P4NRW32 Datasheet](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/Espressif_ESP32-P4NRW32_Datasheet.pdf)
    *   [ESP32-C6 Datasheet](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/esp32-c6_datasheet_en.pdf)
    *   [Display Datasheet (GJX080C13-31BY)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/GangJingXin_GJX080C13-31BY_Datasheet.pdf.pdf)
    *   [IMU Sensor Datasheet (LSM6DS3TR)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ST_LSM6DS3TR_Datasheet.pdf)
    *   [Camera Module Datasheet (SC2356)](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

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
