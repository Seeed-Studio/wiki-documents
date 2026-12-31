# Getting Started with reComputer Robotics

URL: https://wiki.seeedstudio.com/recomputer_robotics_j401_getting_started/

The reComputer Robotics J401 is a compact, high-performance edge AI carrier board designed for advanced robotics. Compatible with NVIDIA Jetson Orin Nano/Orin NX modules in Super/MAXN mode, it delivers up to 157 TOPS of AI performance. Equipped with extensive connectivity options—including dual Gigabit Ethernet ports, M.2 slots for 5G and Wi-Fi/BT modules, 6 USB 3.2 ports, CAN, GMSL2 (via optional expansion), I2C, and UART—it serves as a powerful robotic brain capable of processing complex data from various sensors. Pre-installed with JetPack 6 and Linux BSP, it ensures seamless deployment.

 ![reComputer Robotics J401 enclosure with the NVIDIA Jetson Orin Nano / Orin NX badge, front ports visible](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-114110310-recomputer-robotics_2.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)

## Features

- **Robust Hardware Design**: A compact, high-performance edge AI computer with NVIDIA® Jetson™ Orin™ NX 16GB module in Super/MAXN mode, providing up to 157 TOPS of AI performance.
- **Multiple Interfaces for robotics**: Including dual RJ45, M.2 slots for 5G/Wi-Fi/BT modules, 6x USB 3.2, 2x CAN, GMSL2(additional purchase), I2C, and UART, functioning as a powerful robotic brain.
- **Software Setup**: Pre-installed with JetPack 6.2 and Linux BSP for seamless deployment.
- **Application and Benefit**: Ideal for rapid development of autonomous robots, accelerating time-to-market with ready-to-use interfaces and optimized AI frameworks.
- **Wide Operating Range**: Operates reliably across a temperature range of -20°C to 60°C at 25W mode and -20°C to 50°C at 40W mode

## Specification

### Carrier Board Specifications

| Category | Item | Details |
| --- | --- | --- |
| Storage | M.2 KEY M PCIe | 1x M.2 KEY M PCIe (M.2 NVMe 2280 SSD 128G included) |
| Networking | M.2 KEY E | 1x M.2 Key E for WiFi/Bluetooth module |
| Networking | M.2 KEY B | 1x M.2 Key B for 5G module |
| Networking | Ethernet | 2x RJ45 Gigabit Ethernet |
| I/O | USB | 6x USB 3.2 Type-A (5Gbps);<br>1x USB 3.0 Type-C (Host/DP 1.4);<br>1x USB 2.0 Type-C (Device Mode/Debug) |
| I/O | Camera | 1x 4 in 1 GMSL2 (mini fakra) (optional board) |
| I/O | CAN | 2x CAN0 (XT30(2+2));<br>3x CAN1 (4-Pin GH 1.25 Header) |
| I/O | Display | 1x DP1.4 (Type C Host) |
| I/O | UART | 1x UART 4-Pin GH 1.25 Header |
| I/O | I2C | 2x I2C 4-Pin GH 1.25 Header |
| I/O | Fan | 1x 4-Pin Fan Connector (5V PWM);<br>1x 4-Pin Fan Connector (12V PWM) |
| I/O | Extension Port | 1x Camera Expansion Header (for GMSL2 board) |
| I/O | RTC | 1x RTC 2-pin;<br>1x RTC Socket |
| I/O | LED | 3x LED (PWR, ACT, and User LED) |
| I/O | Pinhole Button | 1x PWR;<br>1x RESET |
| I/O | DIP Switch | 1x REC |
| I/O | Antenna Hole | 5x Antenna Hole |
| Power | 19-54V XT30(2+2) (XT30 to 5525 DC Jack Cable included) | 19-54V XT30(2+2) (XT30 to 5525 DC Jack Cable included) |
| Jetpack Version | JetPack 6 pre-installed; JetPack 7.2 supported | JetPack 6 pre-installed; JetPack 7.2 supported |
| Mechanical | Dimensions (W x D x H) | 115mm x 115mm x 38mm |
| Mechanical | Weight | 1100g |
| Mechanical | Installation | Desk, Wall-mounting |
| Operating Temperature | -20℃~60℃ (25W Mode);<br>-20℃~55℃ (40W Mode);<br>-20℃~50℃ (MAXN Mode);<br>(with reComputer Robotics heat sink with fan) | -20℃~60℃ (25W Mode);<br>-20℃~55℃ (40W Mode);<br>-20℃~50℃ (MAXN Mode);<br>(with reComputer Robotics heat sink with fan) |
| Warranty | 2 Years |  |
| Certification | RoHS, REACH, CE, FCC, UKCA, KC |  |

## Hardware Overview

 ![Front panel of the reComputer Robotics J401 with CAN0 and CAN1 called out](https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-114110308_1.jpeg)
 ![Rear view of the J401 carrier board labelled with the Orin module, 2x XT30, CAN, UART, IIC headers and the 5V/12V PWM fan connectors](https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-1.jpeg)
 ![Top view of the J401 carrier board labelled with the USB, RTC, M.2 Key B/E/M slots, RJ45, camera expansion header and DIP switch](https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-2.jpeg)

## Flash JetPack OS

### Supported Module

- [NVIDIA® Jetson Orin™ Nano Module 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [NVIDIA® Jetson Orin™ Nano Module 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [NVIDIA® Jetson Orin™ NX Module 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [NVIDIA® Jetson Orin™ NX Module 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### Prerequisites

- Ubuntu host PC
- reComputer Robotics
- NVIDIA® Jetson Orin™ Nano/NX Module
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

### Prepare the Jetpack Image

Here, we need to download the system image to our Ubuntu PC corresponding to the Jetson module we are using:

| Jetpack Version | Jetson Module | GMSL | Download Link1 | SHA256 |
| --- | --- | --- | --- | --- |
| 6.2 | Orin Nano 4GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBwi3AQXJiaTZiPQaKocDSkAciLsok9znKGnAPczuZ_IfY?e=S2v5QV) | c63d1219531245abecc7bbdcafc73d34<br>f75547454c7af85de40f08396a87e5ee |
| 6.2 | Orin Nano 8GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB8NF028_DESZJ9WwSg2Q34AVCNXeZFkwJi8pbvCOcX4cI?e=Zahpfm) | 5d1f3cd28eb44ca60132c87ccce5acaf<br>806ee945b486df9061a34de73fbb582b |
| 6.2 | Orin NX 8GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAakIBc6l2wS7qKAy-1ZeHPAbTtT8XLYaIgITvBGy8vezo?e=mPygXS) | e7f0c8e6b578d411f81122879f92c766<br>6adfada5ed493a4cc458dc169ca8c1b7 |
| 6.2 | Orin NX 16GB | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBnWlTaU6nIQLDOcM2KRQM6AQ6A-ODC8DnWFKRSfW8vRmc?e=1AAVH8) | b08cbdad8ab6e50222146d3175a9d262<br>7d499bf1d67cfaf69cc737b5bfa9e33a |
| 7.2 | Orin Nano 4GB (J3010) | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA-2O74DXkSTp_gVyfbPTQsAZMxA6lcFT31M-4_tWNoXAQ) | 2cc433a22e2966e0f6eefab22d344adbda2d8bfc984268439ba1fa039a6197b5 |
| 7.2 | Orin Nano 8GB (J3011) | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQChCUynXPIQRanM6qJwgo4EAdibbuHZHvsmxplgMchIhao) | 3740695ac249acc97808801304029b10fd4a28061b438362dd7d584c774735b9 |
| 7.2 | Orin NX 8GB (J4011) | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAcbCDN78XVR4tfWz6ci3LaAZSSW9QnYA5gRyV6FEsFWwo) | 95c33335c473e17c7244851030a5b10a7db94b805bffca2c4cc3b6f91ff05b4d |
| 7.2 | Orin NX 16GB (J4012) | ✅ | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBWcZ484WLCQo7dVS9cZ1dkASdApXEdy48PYh74pdYVPzM) | 7bef9d165a62fc8d0d899b22530598f90f412bd00450bf0b92be10049a3f7735 |

> **DANGER**: The JetPack image file is large and may take around 60 minutes to download. Please kindly wait for the download to complete.

> **INFO**:
> To verify the integrity of the downloaded firmware, you can compare the SHA256 hash value.
>
> On an Ubuntu host machine, open the terminal and run the command `sha256sum <File>` to obtain the SHA256 hash value of the downloaded file. If the resulting hash matches the SHA256 hash provided in the wiki, it confirms that the firmware you downloaded is complete and intact.

### Enter Force Recovery Mode

> **INFO**: Before we can move on to the installation steps, we need to make sure that the board is in force recovery mode.

<details>
<summary>Step-by-Step</summary>

**Step 1.** Switch the switch to the RESET mode.

![J401 carrier board with the switch set to RESET mode and the USB Type-C flash port marked](https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg)

**Step 2.** Power up the carrier board by connecting the power cable.

**Step 3.** Connect the board to the Ubuntu host PC with a USB Type-C data transmission cable.

**Step 4.** On the Linux host PC, open a Terminal window and enter the command `lsusb`. If the returned content has one of the following outputs according to the Jetson SoM you use, then the board is in force recovery mode.

- For Orin NX 16GB: **0955:7323 NVidia Corp**
- For Orin NX 8GB: **0955:7423 NVidia Corp**
- For Orin Nano 8GB: **0955:7523 NVidia Corp**
- For Orin Nano 4GB: **0955:7623 NVidia Corp**

The below image is for Orin Nano 8GB

![lsusb output with the NVIDIA Corp. APX device highlighted, confirming the board is in recovery mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png)

</details>

### Flash to Jetson

**Step 1:** Extract the downloaded image file:

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-6.2-36.4.3-2026-02-06.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-7.2.0-39.2.0-2026-11-16.tar.gz
```

**Step 2:** Execute the following command to flash jetpack system to the NVMe SSD:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-robotics-j401-gmsl
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

You will see the following output if the flashing process is successful

 ![Terminal log of the flash script ending with the message that flashing completed](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

> **NOTE**: The flash command may run for 2-10 minutes.

**Step 3:** Connect the Robotics J401 to a display use the PD to HDMI adapter to connect to a display that supports HDMI input, or directly connect to a display that supports PD input using the PD cable, and finish the initial configuration setup:

 ![JetPack 6 first-boot configuration wizard on a display connected over HDMI](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

> **INFO**: Please complete the **System Configuration** according to your needs.

## Hardware Interfaces Usage

> **INFO**: If you want to learn more about the detailed specifications and usage of the hardware interface, please refer to [this wiki](https://wiki.seeedstudio.com/recomputer_jetson_robotics_j401_getting_started/#interfaces-usage).

## FAQ

**What ships on the device out of the box?** JetPack 6.2 with the Seeed Linux BSP is pre-installed, so the unit boots to the Ubuntu desktop without flashing. JetPack 7.2 is supported but has to be flashed from a host PC.

**Which module variants can I order?** Orin Nano 4GB, Orin Nano 8GB, Orin NX 8GB and Orin NX 16GB. Units built with a GMSL camera expansion board use a separate JetPack 6.2 image that carries the GMSL driver.

**Which host Ubuntu should I use to flash JetPack 7.2?** Ubuntu 20.04, 22.04 and 24.04 all work for flashing and target-side components. Ubuntu 24.04 is limited to those two steps — use 20.04 or 22.04 if the host also needs development components.

**Do I need a separate recovery step before flashing?** Yes. Move the switch to RESET mode, connect the USB Type-C data cable to the host, and confirm the module appears in `lsusb` before running the flash script.

**Where are the interface pinouts and test commands?** They live on the hardware interfaces page, linked under Related Resources. It covers M.2 Key M/B/E, CAN and CAN FD, UART, I2C, USB, Ethernet and the 40-pin header.

## Related Resources

- [reComputer Robotics J401 Hardware Interfaces Usage](/recomputer_robotics_j401_getting_started/)
- [Run Multiple GMSL Cameras on Jetson with the GMSL Expansion Board](/multiple_cameras_with_jetson/)
- [Implement EtherCAT Communication on reComputer](/recomputer_ethercat_communication/)
- [reComputer Robotics J4012 product page](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)
- [wiki-documents repository and discussions](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## Resources

- [reComputer Robotics J401 Carrier Board Schematic](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J401_V1.0_SCH_250421.pdf)
- [reComputer Robotics J401 Carrier Board Datasheet](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)
- [reComputer Robotics 3D file](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp)
- [Mechanical Document-reComputer Robotics PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf)
- [Seeed NVIDIA Jetson Product Catalog](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Nvidia Jetson Comparison](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Seeed Nvidia Jetson Success Cases](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson One Pager](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
