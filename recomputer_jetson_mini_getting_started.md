# Getting Started with reComputer Mini

URL: https://wiki.seeedstudio.com/recomputer_jetson_mini_getting_started/

![reComputer Mini bundle with board, accessories, and packaging](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/1-reComputer-Mini-bundle.jpg)

reComputer Mini is a tiny AI computer powered by NVIDIA Jetson Orin Nano/Orin NX module,delivering up to 100 TOPS AI performance. It‘s equipped with PCIe port at the bottom to provide rich expansion capabilities, which also can be customized flexibly. The whole system is designed for embedding into autonomous machines such as drones, patrol robots, delivering robots, etc. It can directly occupy 54V DC input, able to be widely used in battery powered systems.

> **NOTE**: Available customization options: logo branding, packaging, and firmware flashing.

 [**Get One Now 🖱️**](https://www.seeedstudio.com/reComputer-Mini-optional-accessories.html) [**Customize Now ➜**](https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button)

## Features

- **Brilliant AI Performance for Production:** Achieves up to **100 TOPS** AI performance with low power and latency, built by NVIDIA Orin SoC combining the NVIDIA Ampere™ GPU architecture with 64-bit operating capability, integrated advanced multi-function video and image processing, and NVIDIA Deep Learning Accelerators.
- **Hand-Size Edge AI Device:** Compact size at **63mmx95mmx42mm**, featuring an NVIDIA Jetson Orin NX 16GB module, Mini J401 carrier board, fan and enclosure. Support desktop and wall mounting.
- **Expandable with Rich I/Os:** Includes up to 7x USB, 1x DP 2.1, 1x RJ45 for GbE, M.2 Key E, M.2 Key M, dual channel CAN, and GPIO with extension board.
- **Accelerate Solutions to Market:** Pre-installed **JetPack 6.0** on 128GB NVMe SSD, Linux OS BSP, supporting Jetson software and leading AI frameworks.
- **Scale to deploy:** support OTA, remote management services powered by Allxon and Balena.
- **Flexible Customization:** inlcudes changing accessories modules, logo, and hardware interfaces modification based on reComputer Mini J4012 original design.

## Specifications

| Jetson Orin System on Module | Jetson Orin System on Module | Jetson Orin System on Module | Jetson Orin System on Module | Jetson Orin System on Module |
| --- | --- | --- | --- | --- |
| Specifications | reComputer Mini J3010 | reComputer Mini J3011 | reComputer Mini J4011 | reComputer Mini J4012 |
| Module | Jetson Orin Nano 4GB | Jetson Orin Nano 8GB | Jetson Orin NX 8GB | Jetson Orin NX 16GB |
| AI Performance | 20 TOPS | 40 TOPS | 70 TOPS | 100 TOPS |
| GPU | 512-core NVIDIA Ampere architecture GPU with 16 Tensor Cores | 1024-core NVIDIA Ampere architecture GPU with 32 Tensor Cores | 1024-core NVIDIA Ampere architecture GPU with 32 Tensor Cores | 1024-core NVIDIA Ampere architecture GPU with 32 Tensor Cores |
| CPU | 6-core Arm® Cortex®-A78AE v8.2 64-bit CPU<br>1.5MB L2 + 4MB L3 | 6-core Arm® Cortex®-A78AE v8.2 64-bit CPU<br>1.5MB L2 + 4MB L3 | 6-core Arm® Cortex®-A78AE v8.2 64-bit CPU 1.5MB L2 + 4MB L3 | 8-core Arm® Cortex®-A78AE v8.2 64-bit CPU 2MB L2 + 4MB L3 |
| CPU Max Frequency | 1.5 GHz | 1.5 GHz | 2 GHz | 2 GHz |
| Memory | 4GB 64-bit LPDDR5<br>34 GB/s | 8GB 128-bit LPDDR5<br>68 GB/s | 8GB 128-bit LPDDR5 102.4GB/s | 16GB 128-bit LPDDR5 102.4GB/s |
| DL Accelerator | / | / | 1x NVDLA v2 | 2x NVDLA v2 |
| Video Encoder | 1080p30 supported by 1-2 CPU cores | 1080p30 supported by 1-2 CPU cores | 1x 4K60 (H.265) \| 3x 4K30 (H.265)<br>6x 1080p60 (H.265) \| 12x 1080p30 (H.265) | 1x 4K60 (H.265) \| 3x 4K30 (H.265)<br>6x 1080p60 (H.265) \| 12x 1080p30 (H.265) |
| Video Decoder | 1x 4K60 (H.265)<br>2x 4K30 (H.265)<br>5x 1080p60 (H.265)<br>11x 1080p30 (H.265) | 1x 4K60 (H.265)<br>2x 4K30 (H.265)<br>5x 1080p60 (H.265)<br>11x 1080p30 (H.265) | 1x 8K30 (H.265)<br>2x 4K60 (H.265)<br>4x 4K30 (H.265)<br>9x 1080p60 (H.265)<br>18x 1080p30 (H.265) | 1x 8K30 (H.265)<br>2x 4K60 (H.265)<br>4x 4K30 (H.265)<br>9x 1080p60 (H.265)<br>18x 1080p30 (H.265) |
| Carrier Board | Carrier Board | Carrier Board | Carrier Board | Carrier Board |
| Storage | 128GB NVMe SSD | 128GB NVMe SSD | 128GB NVMe SSD | 128GB NVMe SSD |
| Networking | M.2 KEY E | 1x M.2 Key E for WiFi/Bluetooth module | 1x M.2 Key E for WiFi/Bluetooth module | 1x M.2 Key E for WiFi/Bluetooth module |
| I/O | USB | 2x USB 3.2 Type-A (10Gbps)<br>1x USB 2.0 Micro-B (Device Mode)<br>1x USB 3.0 Type-C (Host Mode)<br>1x USB 2.0 JST-5pin (Host Mode) | 2x USB 3.2 Type-A (10Gbps)<br>1x USB 2.0 Micro-B (Device Mode)<br>1x USB 3.0 Type-C (Host Mode)<br>1x USB 2.0 JST-5pin (Host Mode) | 2x USB 3.2 Type-A (10Gbps)<br>1x USB 2.0 Micro-B (Device Mode)<br>1x USB 3.0 Type-C (Host Mode)<br>1x USB 2.0 JST-5pin (Host Mode) |
| I/O | UART | 1x UART; 1x UART for Debug | 1x UART; 1x UART for Debug | 1x UART; 1x UART for Debug |
| I/O | Display | 1x DP 2.1 (included in Type-C conenctor) | 1x DP 2.1 (included in Type-C conenctor) | 1x DP 2.1 (included in Type-C conenctor) |
| I/O | Fan | 1x 4 pin Fan Connector (5V PWM) | 1x 4 pin Fan Connector (5V PWM) | 1x 4 pin Fan Connector (5V PWM) |
| I/O | Button | 1x Reset Button; 1x Recovery Button | 1x Reset Button; 1x Recovery Button | 1x Reset Button; 1x Recovery Button |
| I/O | Extension Port | 2x 60 pin High Speed Connector (For extension board)<br>1x 10 pin Power Connector (For extension board) | 2x 60 pin High Speed Connector (For extension board)<br>1x 10 pin Power Connector (For extension board) | 2x 60 pin High Speed Connector (For extension board)<br>1x 10 pin Power Connector (For extension board) |
| I/O | RTC | 1x RTC 2-pin | 1x RTC 2-pin | 1x RTC 2-pin |
| Power | 1x XT30 Connector (12-54V DC) | 1x XT30 Connector (12-54V DC) | 1x XT30 Connector (12-54V DC) | 1x XT30 Connector (12-54V DC) |
| Extension Board | Extension Board | Extension Board | Extension Board | Extension Board |
| Networking | Ethernet | 1x RJ-45 Gigabit Ethernet (10/100/1000M) | 1x RJ-45 Gigabit Ethernet (10/100/1000M) | 1x RJ-45 Gigabit Ethernet (10/100/1000M) |
| I/O | USB | 4x USB 3.2 Type-A (5 Gbps) | 4x USB 3.2 Type-A (5 Gbps) | 4x USB 3.2 Type-A (5 Gbps) |
| I/O | CAN | 1x CAN JST 4pin (3.3V); 1x CAN (XT30 2+2) | 1x CAN JST 4pin (3.3V); 1x CAN (XT30 2+2) | 1x CAN JST 4pin (3.3V); 1x CAN (XT30 2+2) |
| I/O | Fan | 1x 4 pin Fan Connector (5V PWM) | 1x 4 pin Fan Connector (5V PWM) | 1x 4 pin Fan Connector (5V PWM) |
| I/O | I2C | 2x I2C JST 4pin (3.3V) | 2x I2C JST 4pin (3.3V) | 2x I2C JST 4pin (3.3V) |
| I/O | SPI | 1x I2S JST 6pin (3.3V) | 1x I2S JST 6pin (3.3V) | 1x I2S JST 6pin (3.3V) |
| Power | 2x XT30 2+2 Connector (12-54V DC) | 2x XT30 2+2 Connector (12-54V DC) | 2x XT30 2+2 Connector (12-54V DC) | 2x XT30 2+2 Connector (12-54V DC) |
| Others | Others | Others | Others | Others |
| Mechanical | Dimensions (W x D x H) | 63mm * 95mm * 42mm (Without Extension)<br>63mm * 95mm * 66.7mm (With Extension) | 63mm * 95mm * 42mm (Without Extension)<br>63mm * 95mm * 66.7mm (With Extension) | 63mm * 95mm * 42mm (Without Extension)<br>63mm * 95mm * 66.7mm (With Extension) |
| Mechanical | Weight | 345g (Without Extension)<br>462g (With Extension) | 345g (Without Extension)<br>462g (With Extension) | 345g (Without Extension)<br>462g (With Extension) |
| Mechanical | Installation | Desk, wall-mounting | Desk, wall-mounting | Desk, wall-mounting |
| Operating Temperature | -10℃ ~ 50℃ | -10℃ ~ 50℃ | -10℃ ~ 50℃ | -10℃ ~ 50℃ |
| Warranty | 1 Year | 1 Year | 1 Year | 1 Year |

## Hardware Overview

 ![reComputer Mini hardware overview with ports and connectors](https://files.seeedstudio.com/wiki/recomputer_mini/hardware_overview.png)
 ![Hardware overview view B1 showing reComputer Mini connectors](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/B1.png)
 ![Hardware overview view B2 highlighting reComputer Mini ports](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/B2.png)
 ![Hardware overview view B3 showing reComputer Mini interfaces](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/B3.png)
 ![Hardware overview view B4 detailing reComputer Mini components](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/B4.png)

## Flash JetPack OS

Here, we will show you how to flash [Jetpack 6.0](https://developer.nvidia.com/embedded/jetson-linux-archive) to an NVMe SSD connected to the reComputer Mini.

### Supported Nvidia Jetson Module

- [NVIDIA® Jetson Orin™ Nano Module 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5554.html)
- [NVIDIA® Jetson Orin™ Nano Module 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5552.html)
- [NVIDIA® Jetson Orin™ NX Module 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5523.html)
- [NVIDIA® Jetson Orin™ NX Module 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5524.html)

### Prerequisites

- Ubuntu Host Computer
- reComputer Mini J4012/ J4011/ J3010 or J3011
- USB Micro-B data transmission cable

> **INFO**:
> We recommend that you use physical ubuntu host devices instead of virtual machines. Please refer to the table below to prepare the host machine.
>
> | JetPack Version | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) |
> | --- | --- | --- | --- |
> | JetPack Version | 18.04 | 20.04 | 22.04 |
> | JetPack 5.x | ✅ | ✅ |  |
> | JetPack 6.x |  | ✅ | ✅ |

### Prepare the Jetpack Image

Here, we need to download the system image to our Ubuntu PC corresponding to the Jetson module we are using:

| Jetpack Version | Jetson Module | Download Link | SHA256 |
| --- | --- | --- | --- |
| 5.1.3 | Orin Nx 16GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQDSbMzCkdgXTJsBIw2bFLCgAV5njnZV4i3Tqk62-Z9UZGE?e=9dWNfh) | 82ab9068c5e03081391d22dc5d7c4db<br>ac9041016c1dd7a7ec2475871a10fd543 |
| 5.1.3 | Orin Nx 8GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQC6mf8MQDgwRIDZweH69G45AYoMudFTg8oc5CiEyGU9jg8?e=KrAaiV) | 5f016131a9ab6e90c3bd21850efe13b<br>479d72046aea4aa6d3bd2f3a04df5a7a2 |
| 5.1.3 | Orin Nano 8GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCumgxDQ7-SQ4c-zNL1Lv6fAXSGGswfK5E2RX-AQGQt_Hc) | FA6D75598A1B68CB98BA46378A43AE35 |
| 5.1.3 | Orin Nano 4GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBbvOytYiQ5TpwiSraaD3npAWKrVW26hNoB5R1Kk8nOURk) | A03A986E94177FCC4841B8FC675CE11D |
| 6.0 | Orin Nx 16GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EcQFCfXEWVREuzwvvBX7vRsBlr9H6HQpTBzmDw0rigIt1Q?e=IzLuYu) | 7B4ABE1D1A8711D5D4E9B676DBB1E76<br>CDA35C614608CE7ECE112BC4A50E71C7C |
| 6.0 | Orin Nx 8GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EUpeLu1P7RJOv7-nqR7QbmABfmWR45xVUt95bMplpp25mQ?e=oiWB6b) | 3956B968F2BFB9FDF37D952E83DDB70<br>3980C813156919BC367CA5E23BBDEC89F |
| 6.0 | Orin Nano 8GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EWbSLkBX0XpIrFjkT0vndGsBysfm51HvFkBFsRnfRaWBxA?e=t7vRcH) | BF6921DF313B467254154BDA835C379<br>AD86D817E03D0301543B62F7CA0C9222F |
| 6.0 | Orin Nano 4GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EUB7YoQeCrVHnDjsrfFaL8EBxkjRrclpDxFwDB3dJpM3xQ?e=oYHLp7) | 8941C13204A8069CE70B109B6A13EA2<br>40CBB02F69B8D4028D465134B3744BC28 |
| 6.2 | Orin Nano 8GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EVjuq6G9y_5OjIxMIHFiBj0BVckYdcRQBunaXMHFBLZ3tw?e=tY89se) | A1C5F44B19B6C06E11AC38ABDA79AD6<br>CBFF2AAFBEEA7BF3A14B2FE08EA37267F |
| 6.2 | Orin Nano 4GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EcdaeIBdGRpCp0Dev5R3o1sB2Tr4HIwjgtp3d_XX7lE9Gg?e=bxteCW) | 23855098982DD1E05C025D3F078BCA0<br>2F396C1FB68DC58E539D83569A894571D |

> **DANGER**: The Jetpack6 image file is approximately **16.7GB** in size and should take around 60 minutes to download. Please kindly wait for the download to complete.

> **INFO**:
> To verify the integrity of the downloaded firmware, you can compare the SHA256 hash value.
>
> On an Ubuntu host machine, open the terminal and run the command `sha256sum <File>` to obtain the SHA256 hash value of the downloaded file. If the resulting hash matches the SHA256 hash provided in the wiki, it confirms that the firmware you downloaded is complete and intact.

### Enter Force Recovery Mode

> **INFO**: Before we can move on to the installation steps, we need to make sure that the board is in force recovery mode.

<details>
<summary>Step-by-Step</summary>

![reComputer Mini force recovery mode connection with USB-C](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/reComputer_mini_rec.png)

- **Step 1.** Connect a USB Micro-B cable between USB2.0 DEVICE port and the ubuntu host PC.
- **Step 2.** Use a pin and insert into the RECOVERY hole to press recovery button and while holding this.
- **Step 3.** Connect the power supply.
- **Step 4.** Release the recovery button.

</details>

On the Linux host PC, open a Terminal window and enter the command `lsusb`. If the returned content has one of the following outputs according to the Jetson SoM you use, then the board is in force recovery mode.

- For Orin NX 16GB: 0955:7323 NVidia Corp
- For Orin NX 8GB: 0955:7423 NVidia Corp
- For Orin Nano 8GB: 0955:7523 NVidia Corp
- For Orin Nano 4GB: 0955:7623 NVidia Corp

The below image is for Orin Nx 16GB:

 ![Step 3 diagram for entering reComputer Mini force recovery mode](https://files.seeedstudio.com/wiki/reComputer-J4012/3.png)

### Flash to Jetson Step by Step

**Step 1:** Extract the downloaded image file on ubuntu host PC:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-orin-nano-8g-j401-6.0-36.3.0-2024-06-07.tar.gz
```

**Step 2:** Execute the following command to flash jetpack system to the NVMe SSD:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-j401
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

You will see the following output if the flashing process is successful

 ![Terminal command example cd mfi_recomputer-orin-j401](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

> **NOTE**: The flash command may run for 2-10 minutes.

**Step 3:** Connect the J401 to a display using the **USB Type-C with DisplayPort** on the board and finish the initial configuration setup:

 ![JetPack 6 configuration interface for reComputer Orin J401](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

> **INFO**: Please complete the **System Configuration** according to your needs.

**Step 4 (Optional):** Install Nvidia Jetpack SDK

Please open the terminal on the Jetson device and execute the following commands:

```bash
sudo apt update
sudo apt install nvidia-jetpack
```

## Hardware Interfaces Usage

> **INFO**: If you want to learn more about the detailed specifications and usage of the hardware interface, please refer to [this wiki](https://wiki.seeedstudio.com/recomputer_jetson_mini_hardware_interfaces_usage/).

## Resources

- [reComptuer Mini Datasheet](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_mini_datasheet_V1.0.pdf)
- [reComptuer Mini Schematic](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/reComputer_Mini_SCH.7z)
- [reComputer Mini 3D file](https://files.seeedstudio.com/wiki/reComputer-Jetson/mini/reComputer_Mini_3D.7z)
- [Seeed Jetson Serials Catalog](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf)
- [Seeed Studio Edge AI Success Stories](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson Serials Comparision](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Seeed Jetson Devices One Page](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
