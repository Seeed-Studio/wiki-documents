---
description: "reTerminal D1001 multimedia terminal powered by ESP32-P4 (32 MB PSRAM/Flash) + ESP32-C6 SDIO Wi-Fi 6/BLE, 8-inch 800x1280 MIPI-DSI touch screen, SC2356 camera, and ES8311/ES7210 audio."
title: Getting Started with reTerminal D1001
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 12/29/2026
  author: Nemo
createdAt: '2026-03-06'
updatedAt: '2026-12-29'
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

This section guides you through setting up the development environment and running the factory demo firmware. The V1.0 and V2.0 hardware revisions are **not firmware-compatible** — they use different ESP-IDF versions, different firmware branches, and separate builds. Identify your hardware revision first (see [Identify Your Hardware Revision](#identify-your-hardware-revision-v10-vs-v20)), then follow the section for your revision.

<div class="table-center">

| Hardware revision | ESP32-P4 chip revision | ESP-IDF version | Firmware branch | Prebuilt ESP32-P4 firmware |
| :--- | :--- | :--- | :--- | :--- |
| V1.0 | Earlier than v3.2 | v5.4.2+ | `main` | `firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin` (image targets v0.1–v1.99) |
| V2.0 | v3.2 | v6.1 | `feat/idf-v6.1` | Not usable (image targets v0.1–v1.99 only) — build from source |

</div>

### Install ESP-IDF Installation Manager and VS Code Extension

This step is the same for V1.0 and V2.0. Choose the ESP-IDF version listed for your hardware revision in the table above.

**Step 1. Install ESP-IDF**

Use Espressif's latest cross-platform installation tool, **ESP-IDF Installation Manager**.

1.  **Download ESP-IDF**: Visit the [ESP-IDF Installation Manager Download Page](https://dl.espressif.cn/dl/eim/), select the **Offline Installer** tab, choose the **Windows** version, and click **Download** to get both the `.zst` and `.exe` files.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" alt="ESP-IDF Installation Manager download page" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" alt="ESP-IDF Installation Manager offline installer download" style={{width:600, height:'auto'}}/></div>

2.  **Install from Archive**: Run the installer (`eim-gui-windows-x64.exe`), select **Install from Archive** (the offline package will be automatically detected), choose an installation path (default recommended; avoid Chinese characters or spaces), and click **Start Installation**.

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" alt="Select Install from Archive in the installer" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" alt="Choose the installation path and start installation" style={{width:800, height:'auto'}}/></div>
3.  **Complete Installation**: Once finished, click **Install Driver** to complete the setup.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" alt="Install the driver after ESP-IDF installation" style={{width:800, height:'auto'}}/></div>

**Step 2. Install Visual Studio Code & ESP-IDF Extension**

1.  Download and install [Visual Studio Code](https://code.visualstudio.com/).
    *   During installation, it is recommended to check **"Add 'Open with Code' action to Windows Explorer file context menu"** to quickly open project folders.
2.  Open VS Code, click the **Extensions** icon in the sidebar (or use `Ctrl + Shift + X`) to open the Extensions view.
3.  Type `ESP-IDF` in the search box, find the **ESP-IDF** extension, and click **Install**.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" alt="Install the ESP-IDF extension in VS Code" style={{width:600, height:'auto'}}/></div>

### V1.0 Hardware (ESP-IDF v5.4.2)

#### V1.0: Get the Firmware Repository

Download the official reTerminal D1001 repository from GitHub. V1.0 hardware uses ESP-IDF **v5.4.2+** and the **`main`** branch.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" alt="Download the reTerminal-D1001 repository" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Click here to download</button></p>
</a>
</div>

:::note
The `main` branch also ships a prebuilt ESP32-P4 factory firmware binary, [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/main/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) (image header: ESP32-P4 chip revisions v0.1–v1.99; partition table at `0x8000`). The steps below build the firmware from source.
:::

#### V1.0: Build and Flash Demo Firmware

1.  **Open Project**: Use VS Code to open the cloned `reTerminal-D1001` folder.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    Please make sure to open the `examples/factory_firmware` directory within the project. Opening the root directory may cause compilation failures.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **Set Target Chip**:
    *   In the VS Code status bar at the bottom, select the target chip as `esp32p4`.
    *   Or run in the terminal: `idf.py set-target esp32p4`.
3.  **Select Flashing Mode**:
    *   Select the correct flashing mode before flashing.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **Build, Flash and Monitor**:
    *   Connect the device to your computer via USB Type-C.
    *   Click the **"Flash" (flame icon)** button in the VS Code status bar to build, flash, and start the monitor in one step.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

### V2.0 Hardware (ESP-IDF v6.1)

:::warning
Use ESP-IDF **v6.1** with the **`feat/idf-v6.1`** branch for V2.0 hardware (ESP32-P4 chip revision v3.2). Do not flash V1.0 firmware onto V2.0 hardware.
:::

#### V2.0: Get the Firmware Repository

The [main branch](https://github.com/Seeed-Studio/reTerminal-D1001/tree/main) (README: ESP-IDF `v5.4.2`) does not include ESP32-P4 rev 3.x support. For V2.0 hardware, check out the **[feat/idf-v6.1 branch](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1)** (38 commits ahead of `main`; includes ESP32-P4 rev 3.x support and moves the partition table to `0x9000` for the larger rev 3.x bootloader) and build [examples/factory_firmware](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1/examples/factory_firmware) from source.

:::note
The prebuilt [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/feat/idf-v6.1/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) present in both branches is the same file, and its image header targets ESP32-P4 chip revisions **v0.1–v1.99** only (partition table at `0x8000`). It is **not usable on V2.0 (chip revision v3.2)** hardware.
:::

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>Click here to download</button></p>
</a>
</div>

#### V2.0: Build and Flash Demo Firmware

<Tabs>
<TabItem value="gui" label="VS Code / ESP-IDF Extension" default>

1.  **Open Project**: Use VS Code to open the cloned `reTerminal-D1001` folder (on the `feat/idf-v6.1` branch).
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    Please make sure to open the `examples/factory_firmware` directory within the project. Opening the root directory may cause compilation failures.
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **Set Target Chip**:
    *   In the VS Code status bar at the bottom, select the target chip as `esp32p4`.
    *   Or run in the terminal: `idf.py set-target esp32p4`.
3.  **Select Flashing Mode**:
    *   Select the correct flashing mode before flashing.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **Build, Flash and Monitor**:
    *   Connect the device to your computer via USB Type-C.
    *   Click the **"Flash" (flame icon)** button in the VS Code status bar to build, flash, and start the monitor in one step.
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**Step 1.** Install the ESP-IDF v6.1 toolchain for `esp32p4`, then export the environment in every new terminal:

```powershell
<IDF_PATH>\install.ps1 esp32p4
<IDF_PATH>\export.ps1
```

:::tip
If the toolchain download from GitHub is interrupted, download the `riscv32-esp-elf` archive from the Espressif mirror (`https://dl.espressif.cn`) instead.
:::

**Step 2.** Clone the `feat/idf-v6.1` branch and go to the factory firmware example:

```powershell
git clone -b feat/idf-v6.1 https://github.com/Seeed-Studio/reTerminal-D1001.git
cd reTerminal-D1001\examples\factory_firmware
```

**Step 3.** Set the target and build:

```powershell
idf.py set-target esp32p4
idf.py build
```

If the build fails with `ninja: fatal: CreateProcess: The parameter is incorrect. (is the command line too long?)`, reconfigure with response files and build again:

```powershell
idf.py -DCMAKE_NINJA_FORCE_RESPONSE_FILE=ON reconfigure
idf.py build
```

If the build intermittently fails with `Unable to parse section info file` or `Expected 'In archive'`, run `idf.py build` again.

**Step 4.** Confirm the connected board is detected and reports the expected chip revision:

```powershell
python -m esptool --port <PORT> flash-id
```

V2.0 hardware reports `ESP32-P4 (revision v3.2)`.

**Step 5.** Flash the build output from the `build` folder:

```powershell
cd build
python -m esptool --chip esp32p4 --port <PORT> -b 460800 --before default_reset --after hard_reset write-flash --flash-mode dio --flash-size 16MB --flash-freq 80m "@flash_args"
```

:::note
On Windows PowerShell 5.1, keep the quotes around `@flash_args`; without them PowerShell treats it as a splat variable.
:::

The `flash_args` file in the `build` folder lists the images and offsets:

<div class="table-center">

| File | Flash offset | Description |
| :--- | :--- | :--- |
| `bootloader/bootloader.bin` | `0x2000` | Second-stage bootloader |
| `partition_table/partition-table.bin` | `0x9000` | Partition table |
| `esp_brookesia_demo.bin` | `0x10000` | Factory demo application |
| `storage.bin` | `0x910000` | 4 MB SPIFFS storage partition |

</div>

- Over USB-Serial/JTAG, `--before default_reset` enters the download mode automatically; no BOOT button or power sequence is needed.
- The command erases and rewrites only the four regions listed above. It does not erase the whole flash (no `--erase-all` is used) and does not update the ESP32-C6 co-processor firmware.
- Flashing at 460800 baud takes about 1–2 minutes.

**Step 6.** After the board resets, open a serial terminal at 115200 baud to see the boot log.

</TabItem>
</Tabs>

#### V2.0: Expected Output

```text title="Expected serial output"
I (3703) ESP32_P4_EV: Install JD9365 LCD control panel
I (3725) ESP32_P4_EV: LCD panel hw reset
I (3860) jd9365_8: LCD ID: 93 65 04
I (4410) ESP32_P4_EV: Display initialized
I (5452) gsl3670: load fw success
I (5563) main: Touch input poll and display refresh set to 10 ms
I (5563) ESP32_P4_EV: Setting RGB led: r, 0%
```

The following boot warnings were observed on V2.0 hardware and do not affect startup:

- `ledc: GPIO 14/22/36/23 is not usable, maybe conflict with others`
- `jd9365_8: swap_xy is not supported` / `jd9365_8: mirror is not supported`
- `gsl3670: startup_chip failed read 0xb0 = 5a,5a,5a,5a` (followed by `gsl3670: load fw success`)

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
