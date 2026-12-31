# Getting Started with reComputer Robotics J50 Mini

URL: https://wiki.seeedstudio.com/ai_robotics_recomputer_robotics_j50_mini_getting_started/

![reComputer Mini J501 complete system](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-100020407-recomputer-mini-j5011-with-gmsl-64g_1.jpg)

reComputer Robotics J50 Mini (reComputer Mini J501) is a compact edge AI computer for robotics and embedded AI development, available as **J5011 with NVIDIA Jetson AGX Orin 32GB** and **J5012 with NVIDIA Jetson AGX Orin 64GB**. Both GMSL configurations include a **128GB NVMe SSD** and an **eight-channel GMSL expansion board**. The enclosure measures **119 × 119 × 100 mm** and weighs **1325 g**.

The platform can be used with NVIDIA Isaac ROS, ROS, PyTorch, and other Jetson-compatible software for multi-camera perception, sensor integration, and robotics development.

> **NOTE**: Available customization options: logo branding, packaging, and firmware flashing.

 [**Buy J5011 · 32GB 🖱️**](https://www.seeedstudio.com/reComputer-Mini-J5011-with-GMSL-Extension-p-6876.html) [**Buy J5012 · 64GB 🖱️**](https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html) [**Customize Now ➜**](https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button)

## Features

- **AGX Orin performance:** Up to 275 TOPS with the 64GB module, supporting perception and edge AI workloads.
- **Compact enclosure:** A 119 × 119 mm footprint for space-constrained robot integration.
- **Camera connectivity:** The J5012 with GMSL includes the GMSL expansion board for up to eight GMSL2 cameras; use compatible cameras and drivers.
- **Wired and wireless expansion:** 10GbE and 1GbE networking, plus M.2 Key E for Wi-Fi/Bluetooth expansion.
- **Robotics I/O:** Isolated CAN and RS485, digital inputs/outputs, I2S, USB, and HDMI.
- **48V system integration:** XT30 power input with a specified 19–48V DC operating range and a 54V maximum input rating.

## Specifications

| Jetson AGX Orin System on Module | Jetson AGX Orin System on Module | Jetson AGX Orin System on Module | Jetson AGX Orin System on Module |
| --- | --- | --- | --- |
| Specifications | Specifications | reComputer Mini J5011 | reComputer Mini J5012 |
| Module | Module | NVIDIA Jetson AGX Orin 32GB | NVIDIA Jetson AGX Orin 64GB |
| AI Performance | AI Performance | Up to 200 TOPS | Up to 275 TOPS |
| GPU | GPU | 1792-core NVIDIA Ampere architecture GPU<br>56 Tensor Cores | 2048-core NVIDIA Ampere architecture GPU<br>64 Tensor Cores |
| GPU Max Frequency | GPU Max Frequency | 930 MHz | 1.3 GHz |
| CPU | CPU | 8-core Arm Cortex-A78AE | 12-core Arm Cortex-A78AE |
| CPU Max Frequency | CPU Max Frequency | 2.2 GHz | 2.2 GHz |
| Memory | Memory | 32GB 256-bit LPDDR5<br>204.8 GB/s | 64GB 256-bit LPDDR5<br>204.8 GB/s |
| Module Storage | Module Storage | 64GB eMMC 5.1 | 64GB eMMC 5.1 |
| Video Encoder | Video Encoder | 1 × 4K60 / 3 × 4K30 (H.265)<br>6 × 1080p60 / 12 × 1080p30 (H.265) | 2 × 4K60 / 4 × 4K30 (H.265)<br>8 × 1080p60 / 16 × 1080p30 (H.265) |
| Video Decoder | Video Decoder | 1 × 8K30 / 2 × 4K60 / 4 × 4K30 (H.265)<br>9 × 1080p60 / 18 × 1080p30 (H.265) | 1 × 8K30 / 3 × 4K60 / 7 × 4K30 (H.265)<br>11 × 1080p60 / 22 × 1080p30 (H.265) |
| Module Power | Module Power | 15W / 40W | 15W / 60W |
| JetPack | JetPack | Preinstalled JetPack 6.2; supports JetPack 7.2 | Preinstalled JetPack 6.2; supports JetPack 7.2 |
| Carrier Board | Carrier Board | Carrier Board | Carrier Board |
| Storage | Storage | 128GB NVMe SSD included<br>1 × M.2 Key M for NVMe 2280 SSD | 128GB NVMe SSD included<br>1 × M.2 Key M for NVMe 2280 SSD |
| Networking | Ethernet | 1 × RJ45 10GbE; 1 × RJ45 1GbE | 1 × RJ45 10GbE; 1 × RJ45 1GbE |
| Networking | Wireless Expansion | 1 × M.2 Key E for a Wi-Fi/Bluetooth module | 1 × M.2 Key E for a Wi-Fi/Bluetooth module |
| I/O | USB | 2 × USB 3.2 Gen 2 Type-A (10Gbps)<br>1 × USB 2.0 Type-C (Debug)<br>1 × USB 3.0 Type-C (Recovery) | 2 × USB 3.2 Gen 2 Type-A (10Gbps)<br>1 × USB 2.0 Type-C (Debug)<br>1 × USB 3.0 Type-C (Recovery) |
| I/O | Display | 1 × HDMI 2.1 | 1 × HDMI 2.1 |
| I/O | CAN | 2 × isolated CAN | 2 × isolated CAN |
| I/O | RS485 | 1 × isolated RS485 | 1 × isolated RS485 |
| I/O | Digital I/O | 4 × GPI (3.3V); 4 × GPO (3.3V) | 4 × GPI (3.3V); 4 × GPO (3.3V) |
| I/O | I2S | 1 × I2S (3.3V) | 1 × I2S (3.3V) |
| I/O | Fan | 1 × 4-pin fan connector (12V PWM) | 1 × 4-pin fan connector (12V PWM) |
| I/O | RTC | 1 × 2-pin RTC header | 1 × 2-pin RTC header |
| I/O | Indicators | PWR, ACT and USR LEDs | PWR, ACT and USR LEDs |
| I/O | Buttons | 1 × Reset; 1 × Recovery | 1 × Reset; 1 × Recovery |
| Power Input | Power Input | 1 × XT30; 19–48V DC; maximum input 54V | 1 × XT30; 19–48V DC; maximum input 54V |
| GMSL Extension Board | GMSL Extension Board | GMSL Extension Board | GMSL Extension Board |
| GMSL Connectivity | GMSL Connectivity | Included in both with-GMSL configurations<br>2 × Mini-Fakra connectors for up to 8 GMSL2 cameras | Included in both with-GMSL configurations<br>2 × Mini-Fakra connectors for up to 8 GMSL2 cameras |
| Others | Others | Others | Others |
| Mechanical | Dimensions (W × D × H) | 119 × 119 × 100 mm | 119 × 119 × 100 mm |
| Mechanical | Weight | 1325 g | 1325 g |
| Mechanical | Installation | Desktop | Desktop |
| Operating Temperature | Operating Temperature | −10°C to 60°C | −10°C to 60°C |

## Hardware Overview

 ![reComputer Mini J501 hardware overview 1](https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=3840%2Cquality=100/media/wysiwyg/111-photo/1.hard.100020407.png)
 ![reComputer Mini J501 hardware overview 2](https://www.seeedstudio.com/media/catalog/product/h/a/hardware_img_2.jpg)
 ![Mini J501 carrier board top view](https://files.seeedstudio.com/wiki/recomputer-j501-mini/top.png)
 ![Mini J501 carrier board side view](https://files.seeedstudio.com/wiki/recomputer-j501-mini/side.png)
 ![Mini J501 carrier board bottom view](https://files.seeedstudio.com/wiki/recomputer-j501-mini/bottom.png)

## Flash JetPack OS

This section shows how to flash the Mini J501 system image to the NVMe SSD in reComputer Robotics J50 Mini.

### Supported NVIDIA Jetson Modules

- [NVIDIA® Jetson AGX Orin™ Module 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ Module 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### Prerequisites

- Ubuntu host PC
- reComputer Robotics J50 Mini with its Jetson AGX Orin module, NVMe SSD, and compatible power supply
- USB Type-C data transmission cable

> **INFO**:
> We recommend that you use physical ubuntu host devices instead of virtual machines. Please refer to the table below to prepare the host machine.
>
> | JetPack Version | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) |
> | --- | --- | --- | --- | --- |
> | JetPack Version | 18.04 | 20.04 | 22.04 | 24.04 |
> | JetPack 6.x |  | ✅ | ✅ |  |
> | JetPack 7.2 |  | ✅ | ✅ | ✅ |
>
> **Note:** For JetPack 7.2, Ubuntu 24.04 is supported for flashing and target-side component installation only. Use Ubuntu 20.04 or 22.04 if you need host development components.

### Prepare the JetPack Image

Here, we need to download the system image to our Ubuntu PC corresponding to the Jetson module we are using:

| Jetpack Version | Jetson Module | GMSL | Download Link1 | SHA256 |
| --- | --- | --- | --- | --- |
| 7.2 | AGX Orin 64GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBTfK_OM_cXTprx9CJvpzjLATc_KYF8KOz3UWaS6NDewaM) | `6ff6f6150382c0989bb5b3d0d0eb04e991baf01a840588f537795a13ad5bb99b` |
| 7.2 | AGX Orin 32GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBEAer-QKz0RL-69rOS52hEAXG8A8WVmcr-1AQI8zcVu3o) | `519766313e0d4bd17c885427063b74ea8ff0858720eedad4ceb972ecdf6a8e0b` |
| 6.2.1 | AGX Orin 64GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAUQ4ithrVMQLSE274ftNcLAdScXb2OFE8LXfabvKzaGS8) | `53859b314aba332c417c7295d9f6b6711bc7d8c4352dad55aa917af80757330c` |
| 6.2.1 | AGX Orin 32GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBvVrfoK43HRL2Y3PDLtz8wAUzka-auuvvWTx0J4QCrtwc) | `16408ec8d3b8b0e01eb7edd81b0367357f7dddfdee09388da4c74591d31f917a` |

> **DANGER**: The JetPack image files are large and may take around 60 minutes to download. Please wait for the download to complete.

> **INFO**:
> To verify the integrity of the downloaded firmware, you can compare the SHA256 hash value.
>
> On an Ubuntu host machine, open the terminal and run the command `sha256sum <File>` to obtain the SHA256 hash value of the downloaded file. If the resulting hash matches the SHA256 hash provided in the wiki, it confirms that the firmware you downloaded is complete and intact.

### Enter Force Recovery Mode

> **INFO**: Before we can move on to the installation steps, we need to make sure that the board is in force recovery mode.

<details>
<summary>Step-by-Step</summary>

**Step 1.** Press and hold the **REC** button.

![reComputer Mini J501 flash Interface 2 for entering Force Recovery Mode](https://files.seeedstudio.com/wiki/other/recomputer-mini-j501-flash-Interface2.png)

**Step 2.** Power up the carrier board by connecting the power cable, then release **REC** button .

**Step 3.** Connect the board to the Ubuntu host PC with a USB Type-C data transmission cable.

![reComputer Mini J501 flash Interface 1 for entering Force Recovery Mode](https://files.seeedstudio.com/wiki/other/recomputer-mini-j501-flash-Interface1.png)

**Step 4.** On the Linux host PC, open a Terminal window and enter the command `lsusb`. If the returned content has one of the following outputs according to the Jetson SoM you use, then the board is in force recovery mode.

- For AGX Orin 32GB: **0955:7223 NVidia Corp**
- For AGX Orin 64GB: **0955:7023 NVidia Corp**

The below image is for AGX Orin 32GB:

![lsusb output confirming reComputer J501 in Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png)

</details>

### Flash to Jetson Step by Step

**Step 1:** Extract the downloaded image file:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-mini-agx-orin-j501x-32g-7.2.0-39.2.0-2026-06-25.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**Step 2:** Execute the following command to flash jetpack system to the NVMe SSD:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

You will see the following output if the flashing process is successful

 ![Terminal cd command for mfi_recomputer-mini-agx-orin-32g-j501 build directory](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

> **NOTE**: The flash command may run for 2-10 minutes.

**Step 3:** Connect reComputer Robotics J50 Mini to a display through HDMI, then complete the initial system configuration:

 ![JetPack 6 configuration file for reComputer Mini J501 AGX Orin 32G](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

> **INFO**: Please complete the **System Configuration** according to your needs.

**Step 4 (optional):** Install the NVIDIA JetPack SDK. Open a terminal on the Jetson and run:

```bash
sudo apt update
sudo apt install nvidia-jetpack
```

## Hardware Interfaces Usage

> **INFO: Hardware Interface Guide**: **Click the button below to open the Mini J501 interface guide for connector pinouts, wiring, and step-by-step usage instructions.**

 [Open Hardware Interface Guide ↗](https://wiki.seeedstudio.com/recomputer_j501_mini_getting_started/#-interfaces-usage)

## Resources

- [Seeed Jetson BSP source code](https://github.com/Seeed-Studio/Linux_for_Tegra)
- [Complete-system User Manual & Datasheet](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Mini_J501_Datasheet.pdf)
- [Mini J501 carrier board schematic](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Mini%20J501%20Carrier%20Board_Rev1.0_SCH_251027.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! For technical support and product discussions, use the following channels.
