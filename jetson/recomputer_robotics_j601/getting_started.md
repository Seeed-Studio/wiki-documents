# Getting Started with reComputer Robotics J601

URL: https://wiki.seeedstudio.com/jetson/recomputer_robotics_j601/getting_started/

[Quick Start Overview & flash](/jetson/recomputer_robotics_j601/getting_started/) [Hardware & I/O Interfaces & expansion](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/) [Application Perception & sensor fusion](/jetson/recomputer_robotics_j601/getting_started/#applications) Robotics & Physical AI · NVIDIA Jetson AGX Thor

## Connect perception and control on one robotics carrier board

The reComputer Robotics J601 carrier board supports NVIDIA Jetson AGX Thor T5000 and T4000 modules for multi-camera perception, sensor fusion, and embodied AI development. Combine high-speed Ethernet, GMSL2 camera expansion, and isolated robotics I/O with the Jetson software platform.

[Buy One · J601 Carrier Board ↗](https://www.seeedstudio.com/reComputer-J601-Carrier-Board-for-Jetson-AGX-Thortm-T5000-T4000.html) Start with JetPack ↓

![reComputer Robotics J601 carrier board for NVIDIA Jetson AGX Thor modules](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_01.jpg)

**Up to 2070 TFLOPS** AI performance with a Jetson AGX Thor T5000 module
**Up to 4× 10GbE** Four RJ45 ports with T5000; three with T4000
**Up to 8× GMSL2** Multi-camera input through two GMSL extension boards
**19–48 V DC** Wide-range input through an XT30 power connector

## Choose Your Jetson Configuration

The J601 is a **carrier board**. Select a compatible Jetson AGX Thor module, NVMe SSD, and cooling solution for your build. The J6015 and J6014 names below identify the module-specific configurations and BSP packages used in this guide.

T5000 configuration

### reComputer Robotics J6015

Use the T5000 BSP for the configuration with four active 10GbE ports and four isolated CAN interfaces.

AGX Thor T5000 4× 10GbE 4× CAN FD

T4000 configuration

### reComputer Robotics J6014

Use the T4000 BSP for the configuration with three active 10GbE ports and two isolated CAN interfaces.

AGX Thor T4000 3× 10GbE 2× CAN FD

Compatible modules: [NVIDIA Jetson AGX Thor T5000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T5000-Module-p-6938.html) and [NVIDIA Jetson AGX Thor T4000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T4000-Module-p-6939.html).

## Why reComputer Robotics J601

**Multi-Camera Perception** GMSL extension boards support up to eight GMSL2 cameras for surround perception and sensor fusion.
**High-Speed Networking** Up to four 10GbE RJ45 connections carry data between sensors, compute nodes, and development systems.
**Robotics I/O** Isolated CAN FD, RS-232/422/485, I2C, I2S, and digital I/O connect controllers, sensors, and actuators.
**Modular Expansion** M.2 Key M supports an NVMe 2280 SSD; Key E and Key B support compatible Wi-Fi/Bluetooth and 4G/5G modules.
**Development Connectivity** Four USB 3.2 Type-A ports and HDMI 2.1 connect peripherals and a display, with separate debug and recovery USB-C ports.
**Physical AI Workflows** Build on Jetson with frameworks such as NVIDIA Isaac, ROS, PyTorch, and Hugging Face, following each framework's platform requirements.

## Specifications

| Interface / Property | J601 Carrier Board |
| --- | --- |
| Module Compatibility | NVIDIA Jetson AGX Thor T5000 / T4000 |
| PCB Size | 168 mm x 155 mm (without the Jetson AGX Thor module) |
| Display | 1x HDMI 2.1 |
| USB | 4x USB 3.2 Type-A (10Gbps, Host), 1x USB 2.0 Type-C (Debug), 1x USB 3.0 Type-C (Recovery) |
| Ethernet | 4x RJ45 10GbE with T5000; 3x RJ45 10GbE with T4000 |
| M.2 Key M | 1x M.2 Key M for PCIe Gen 4 NVMe 2280 SSD |
| M.2 Key E | 1x M.2 Key E for M.2 2230 Wi-Fi module |
| M.2 Key B | 1x M.2 Key B for 4G/5G module |
| Serial | 1x RS-232/422/485 (DB9 connector) |
| JST Ports | 4x CAN with T5000 or 2x CAN with T4000, 1x RS-485, 1x I2S, 1x I2C, 4x GPI, and 4x GPO |
| Audio | 1x microphone input and 1x audio output |
| Fan | 1x 4-pin fan connector (12V PWM) |
| RTC | 1x RTC 2-pin header |
| LEDs | 1x green PWR LED, 1x green SSD LED, and 1x RGB USR LED |
| Buttons | 1x Recovery button and 1x Reset button |
| GMSL | 2x Mini-Fakra connectors for up to 8x GMSL2 cameras |
| Operating Temperature | -10°C to 60°C with thermal grease; -10°C to 55°C with a thermal pad |
| Power Supply | XT30, 19V to 48V DC |
| JetPack | JetPack 7.2 (L4T 39.2.0) |

## Hardware Overview

![reComputer Robotics J601 side view 1 · carrier-board connectors](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_04.jpg) Side view 1 · Carrier-board connectors![reComputer Robotics J601 side view 2 · additional interfaces](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_05.jpg) Side view 2 · Additional interfaces![reComputer Robotics J601 bottom view · expansion slots and board layout](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_06.jpg) Bottom view · Expansion slots and board layout

| Indicator | Color | Role |
| --- | --- | --- |
| PWR | Green | Power indicator |
| SSD | Green | Storage activity indicator |
| USR | RGB | User-controllable status LED |

For connector pinouts, wiring, interface tests, and RGB LED control, open [Hardware & I/O](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/).

## Flash JetPack

This workflow installs **JetPack 7.2 (L4T 39.2.0)** to an NVMe SSD on the J601 carrier board. Choose the BSP for the installed module: **J6015 for T5000** or **J6014 for T4000**. Both configurations are also available in the [JetPack flashing guide](/flash/jetpack_to_selected_product/).

> **CAUTION**: Flashing erases data on the target NVMe SSD. Back up important data before starting, and keep power and USB connected until flashing completes.

1

### Prepare the Equipment

Step 1 · Set up the Ubuntu host and target hardware

Prepare the following equipment:

- J601 carrier board with a Jetson AGX Thor T5000 or T4000 module and suitable cooling
- NVMe M.2 2280 SSD installed in the Key M slot
- 19–48 V DC power supply connected through XT30
- Physical Ubuntu **22.04 or 24.04** host PC with **at least 220 GB** of free storage
- USB Type-C **data** cable
- HDMI display, keyboard, and mouse for first boot

> **TIP**: A native Ubuntu host provides the most reliable flashing experience. Seeed Jetson DevelopTool also supports Windows through WSL2; follow its [installation guide](/jetson_developtool_installation/) for host setup.

2

### Enter Force Recovery Mode

Step 2 · Connect J4 and verify the installed module

1. With the board powered off, connect the host PC to the **USB 3.0 Type-C recovery/flashing port (J4)**. The USB 2.0 Type-C debug port (J3) is a separate connector.
2. Press and hold **RECOVERY**.
3. Connect the 19–48 V DC power supply through XT30.
4. Release **RECOVERY** after two seconds.
5. Run the following command on the Ubuntu host:

```bash
lsusb
```

| Configuration | Module | Expected recovery USB ID |
| --- | --- | --- |
| J6015 | AGX Thor T5000 | `0955:7026 NVIDIA Corp.` |
| J6014 | AGX Thor T4000 | `0955:7226 NVIDIA Corp.` |

![J601 USB-C flashing port and recovery button connections](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_03.jpg)![Ubuntu host lsusb output while a J601 is in Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg)

If the expected ID is missing, check the data cable and recovery port, then repeat the recovery sequence before continuing.

3

### Prepare the Matching BSP

Step 3 · Choose software or command-line flashing

**[Tab: Software Flashing]**

Install and launch [Seeed Jetson DevelopTool](/jetson_developtool_installation/), then prepare the firmware:

1. Open **Flash Center** and select **reComputer J601** and **JetPack 7.2 (L4T 39.2.0)**.

![Jetson DevelopTool Flash Center with reComputer J601 selected](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_07.jpg)

1. Confirm the recovery wiring from Step 2.

![J601 power and USB connections for Jetson DevelopTool](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_08.jpg)

1. Click **Detect Device**, confirm the installed module, and click **Next**.

![Jetson DevelopTool detecting the AGX Thor module](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_09.jpg)

1. Click **Download / Prepare BSP**. The tool downloads the firmware, verifies its SHA-256 checksum, and extracts the package.

![Jetson DevelopTool downloading and preparing the J601 BSP](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_10.jpg)

**Watch the Jetson DevelopTool flashing tutorial**

**[Tab: Command-Line Flashing]**

Download the **module-specific** BSP package below. The archive is large; downloading may take around 60 minutes. Wait for the download to finish before extracting it.

**[Tab: AGX Thor T5000 (J6015)]**

| JetPack Version | Jetson Module | Product | Download Link | SHA256 |
| --- | --- | --- | --- | --- |
| 7.2 (L4T 39.2.0) | AGX Thor T5000 | reComputer Robotics J6015 | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDYMOUFinK_QZYbge1V0xF-AZG0-7Ny1mrfgxAEqBWVhsc?e=upvrXo) | 4c8a5832dcaf9e12220c3ffd6767142f6240a6f5427f46b1157470cd4f5d0fc1 |

**[Tab: AGX Thor T4000 (J6014)]**

| JetPack Version | Jetson Module | Product | Download Link | SHA256 |
| --- | --- | --- | --- | --- |
| 7.2 (L4T 39.2.0) | AGX Thor T4000 | reComputer Robotics J6014 | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBcPWA50D5YQIFRs0pqO3TfARqWLTP8vojwRHqRRQ3mRFM?e=6giDHc) | c26f82d07c5e21f9907c48aebdd217fbbcfdf45f0c9902f4b648721ec39d8c38 |

On the Ubuntu host, verify the downloaded archive and compare the full result with the checksum for your module:

```bash
sha256sum <downloaded-archive.tar.gz>
```

4

### Flash the NVMe SSD

Step 4 · Use the same flashing method and module selection

**[Tab: Software Flashing]**

Click **Start Flash** in Jetson DevelopTool and wait for the interface to report success. Keep the power supply and USB data cable connected throughout the process.

**[Tab: Command-Line Flashing]**

Extract the archive on the Ubuntu host, then run the command for your installed module.

**[Tab: AGX Thor T5000 (J6015)]**

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6015
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6015 external
```

**[Tab: AGX Thor T4000 (J6014)]**

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6014
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6014 external
```

The flash command usually takes 2–10 minutes. Wait for the terminal to report a successful flash.

![Example terminal output after successful Jetson flashing](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

5

### Complete the First Boot

Step 5 · Configure Ubuntu and check your interfaces

Connect the HDMI display, keyboard, and mouse, and complete Ubuntu's initial system configuration. If the setup screen does not appear after flashing, power-cycle the board after the flashing tool reports success.

![Example Jetson Ubuntu first-boot configuration screen](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

Continue with [Hardware & I/O](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/) to verify your peripherals, or explore the perception demo. Seeed's carrier-board device-tree and BSP sources are available in [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra).

> **TIP: Optional: Explore Other Jetson Carrier Boards**:
> After completing setup, you can explore firmware downloads and flashing instructions for other Seeed Jetson carrier boards.
>
> [Browse Other Jetson Flashing Guides ↗](/flash/jetpack_to_selected_product/)

## Applications

Start with a camera-and-LiDAR perception example for reComputer Robotics J601.

[![Video preview of the J601 camera and LiDAR perception demo](https://img.youtube.com/vi/gFFaiGvRdtg/hqdefault.jpg)](https://github.com/jjjadand/recomputer-j601-bev-demo) Detection Sensor Fusion BEV

### [Multi-Camera & LiDAR Perception](https://github.com/jjjadand/recomputer-j601-bev-demo)

Replay six camera streams and LiDAR data while Jetson runs TensorRT detection, road segmentation, geometric bird's-eye-view fusion, and pose-aligned local mapping, with synchronized browser views.

### Watch the Perception Demo

[Get the Demo & Deployment Guide ↗](https://github.com/jjjadand/recomputer-j601-bev-demo) [Watch on YouTube ↗](https://youtu.be/gFFaiGvRdtg)

The repository documents validation on **JetPack 7.2 / L4T R39.2, CUDA 13.2, and TensorRT 10.16.2**. Follow its environment and deployment instructions, and build TensorRT engines on the target device for the installed software versions.

The demo uses recorded nuScenes data and geometric camera/LiDAR fusion. Its local map uses dataset-provided poses; segmentation accuracy on nuScenes has not been evaluated. See the repository for validation conditions and dataset/model licenses.

## Resources

Use these resources for board integration, mechanical design, and BSP development.

[PDF **Carrier Board Datasheet** Connector pinouts, electrical limits, and board specifications ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601_datasheet.pdf) [SCH **Carrier Board Schematic** J601 V1.0 circuits and signal routing ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20J601%20Carrier%20Board_V1.0_SCH_260612.pdf) [3D **3D Mechanical Model** STEP model for mounting and enclosure planning ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601.stp) [GIT **Linux_for_Tegra Source** Seeed Jetson BSP and device-tree sources ↗](https://github.com/Seeed-Studio/Linux_for_Tegra) [SHOP **J601 Carrier Board** Purchase options for the Jetson AGX Thor carrier board ↗](https://www.seeedstudio.com/reComputer-J601-Carrier-Board-for-Jetson-AGX-Thortm-T5000-T4000.html) [PDF **Jetson Product Catalog** Browse Seeed NVIDIA Jetson products ↗](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf) [CASE **Jetson Success Cases** Deployment examples across edge AI applications ↗](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf) [PDF **Jetson AGX One Pager** Seeed Jetson AGX platform overview ↗](https://files.seeedstudio.com/wiki/reComputer-Jetson/seeed_jetson_agx_new_series.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible.
