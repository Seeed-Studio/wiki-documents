# Getting Started with reComputer J202

URL: https://wiki.seeedstudio.com/reComputer_J2021_J202_Flash_Jetpack/

![reComputer J202 carrier board product photo](https://files.seeedstudio.com/wiki/reComputer-Jetson/J202/carrier_board-Photoroom.png)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/recomputer-j202-carrier-board-for-jetson-nano-xavier-nx-without-power-adapter-p-5435.html)

reComputer J202 has nearly the same design and function as NVIDIA® Jetson Xavier NX™ carrier board, perfectly works with Jetson Nano/Xavier NX/TX2 NX module, and consists of 4x USB 3.2 gen 2 ports, M.2 key E for WIFI, M.2 Key M for SSD, RTC, CAN, Raspberry Pi GPIO 40-pin, and so on.

## Features

- **Perfectly Suited:** Design for Jetson Nano/Xavier NX/TX2 NX (260-pin SODIMM).
- **Rich Peripherals:** Higher performance stability consists of USB 3.1 ports(4x), M.2 key E for WIFI, M.2 Key M for SSD, RTC, CAN, Raspberry Pi GPIO 40-pin, and so on.
- **High Versatility:** Suitable for complicated AI graphical applications.
- **Comprehensive Certificates:** includes FCC, CE, RoHS.
- **Flexible Customization:** provides changing accessories modules, logo, and hardware interfaces modification services based on J202 original design.

> **NOTE**: Since the Jetson Nano has only one PCIe lane, if the module uses the Jetson Nano to connect to the J202 carrier board, it can only select the M.2 Key M for SSD.

## Specifications

| Storage | Storage | 1x M.2 Key M |
| --- | --- | --- |
| Networking | Ethernet | 1x RJ-45 Gigabit Ethernet (10/100/1000M) |
| Networking | M.2 KEY E | 1x M.2 Key E for WiFi/Bluetooth module |
| I/O | USB | 4x USB 3.1 Type-A (10Gbps for Xavier NX, 5Gbps for Nano)<br>1x USB2.0 Type-C (Device Mode) |
| I/O | Camera | 2x CSI |
| I/O | Display | 1x HDMI 2.1, 1x DP |
| I/O | Fan | 1x Fan Connector |
| I/O | CAN | 1x CAN (Just for Nvidia Xavier Series) |
| I/O | Multifunctional Port | 1x 40-Pin Expansion header<br>1x 12-Pin Control and UART header |
| I/O | RTC | 1x RTC 2-pin |
| Power | Power | DC 12V/5A |
| Mechanical | Dimensions (W x D) | 100mm x 80mm |
| Mechanical | Installation | Desk, wall-mounting |
| Operating Temperature | Operating Temperature | 10℃~60℃ |

## Hardware Overview

 ![J202 carrier board top view with SoM slot and connectors](https://files.seeedstudio.com/wiki/reComputer-Jetson/J202/J202_1.jpg)
 ![J202 carrier board bottom view with mounting holes and connectors](https://files.seeedstudio.com/wiki/reComputer-Jetson/J202/J202_2.jpg)

## Supported Module

- [NVIDIA® Jetson Nano™ 4GB](https://www.seeedstudio.com/NVIDIAr-Jetson-Nanotm-Module-1.html)
- [NVIDIA® Jetson Xavier™ NX 8GB](https://www.seeedstudio.com/NVIDIAr-Jetson-Xaviertm-NX-Module-1.html)
- [NVIDIA® Jetson Xavier™ NX 16GB](https://www.seeedstudio.com/NVIDIAr-Jetson-Xaviertm-NX-Module-16GB-1.html)

## Flash JetPack

> **DANGER**:
> Flashing JetPack will erase all data on the device. Please proceed with caution.
>
> If you purchased the complete system rather than just the carrier board, it will come pre-installed with the JetPack operating system, allowing you to start it up and use it directly. However, you can also follow the tutorial below to install a new operating system if you prefer.

The following content will demonstrate how to flash the JetPack 4.6.1 system onto the J2021. You can refer to this process to flash your desired JetPack version onto other device.

> **INFO**: Refer [here](https://developer.nvidia.com/embedded/jetson-linux-archive) to determine the supported system versions for different Jetson modules.

### Prerequisite

- **Host Computer** with **Ubuntu 18.04 OS or Ubuntu 20.04 OS**
- reComputer J1020/J2021/J2022 or J202 carrier board + Nvidia Jetson module
- 9V-12V/5A Power Supply
- USB Type-C cable
- Jumper pin or Female-to-Female Dupont wire

### EnterForce Recovery Mode

Before we can move on to the installation steps, we need to make sure that our reComputer is in the force recovery mode.

**Step 1.** Before you start, you need to disconnect power of the reComputer.

**Step 2.** To enter recovery mode, you need to connect **FC REC** and **GND** using jumpers.

|  | Button Header | Description | Button Header | Description |
| --- | --- | --- | --- | --- |
| ![J202 carrier board FCREC recovery button location](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/J202-b.png) | 1 | PWR BTN | 7 | AUTO ON |
| ![J202 carrier board FCREC recovery button location](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/J202-b.png) | 2 | GND | 8 | DISABLE |
| ![J202 carrier board FCREC recovery button location](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/J202-b.png) | 3 | FC REC | 9 | UART TXD |
| ![J202 carrier board FCREC recovery button location](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/J202-b.png) | 4 | GND | 10 | UART RXD |
| ![J202 carrier board FCREC recovery button location](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/J202-b.png) | 5 | SYS RET | 11 | LED + |
| ![J202 carrier board FCREC recovery button location](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/J202-b.png) | 6 | GND | 12 | LED - |

**Step 3.** Power up the reComputer with 12V/5A DC cable on the left of the reComputer and use a Type-C cable to connect the Linux Host PC on the right of the reComputer.

 ![J202 recovery mode connection with USB-C cable to host](https://files.seeedstudio.com/wiki/reComputer_flash_system/reComputerJ2021_J202_Flash_Jetpack.png)

**Step 4.** On the Linux host PC screen, we can right click the mouse to open a Terminal and enter the command `lsusb`. When the returned content has the `ID 0955:xxxx NVidia Corp.` in it, it means that your J202 Carrier Board is in force recovery mode and you can proceed to the subsequent operations.

 ![lsusb output showing NVIDIA APX after recovery](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/5.png)

> **NOTE**:
> - For NVIDIA® Jetson Nano™: 0955:7f21 NVidia Corp
> - For NVIDIA® Jetson Xavier™ NX: 0955:7e19 NVidia Corp

> **CAUTION**: The SPI interface on the Jetson-Nano is multiplexed with GPIO by default and is not enabled. Please refer to [**this guide**](/enable_spi_interface_on_jetsonnano/) for instructions on how to enable it.

### Flash to Jetson

There are two optional ways of flash JetPack OS into the reComputer J2021, For the beginners to NVIDIA Jetson, we highly recommand NVIDIA SDK Manager:

- Flashing JetPack OS via NVIDIA SDK Manage
- Flashing JetPack OS via Command Line

**[Tab: SDK Manager]**

The NVIDIA SDK Manager is an all-in-one tool that bundles developer software and provides an end-to-end development environment setup solution for NVIDIA SDKs. Thus, it is recommended for the beginners.

> **NOTE**: In this tutorial, we will use Ubuntu 18.04 LTS operating system on the host computer and the Jetpack Verison to be install is 4.6.1 in this guide.

![SDK Manager step 5.3 flashing progress screenshot](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/5_3.png)

**Step 1.** Install NVIDIA SDK Manager on the Linux Host PC

First of all you need to create a [NVIDIA account](https://developer.nvidia.com/login) in order to use sdkmanager. Then on the Linux Host PC download the [NVIDIA SDK Manager](https://developer.nvidia.com/nvidia-sdk-manager) from the NVIDIA official website.

**Step 2.** Open NVIDIA SDK Manager and login

On the Linux host PC screen, we can right click the mouse and open a Terminal. Then we can type the command below to start the SDK Manager:

```bash
sdkmanager
```

> **NOTE**: The first time you use NVIDIA SDK Manager, a web page will pop up prompting you to log in with your previously registered NVIDIA account.

**Step 3.** Select the target device

Since we have already connected the reComputer J2021, there will be a window pop up to let you select the hardware device.

The reComputer J2021 has equipped with **NVIDIA Jetson Xavier 8GB module**, so we can choose `Jetson Xavier NX` (The first option).

![SDK Manager step 1 installation screen](https://files.seeedstudio.com/wiki/reComputer-Jetson/J202/1.png)

> **INFO**: Please note that the interface of different versions of SDK Manager may vary slightly. Choose the appropriate options based on your actual situation.

There are more selections for you to choose in the first screen:

- The **Jetson** in the Product Category panel need to be selected.
- In the Hardware Configuration panel, we recommend that you **do not select Host Machine**. This will take more time to install the NVIDIA components for your current Ubuntu host. You can choose it if you need.
- In the Target Operating System panel, we can select different **operating system** and **JetPack version**. But be careful the version of JetPack, different modules may support different type of JetPack such as `JetPack 4.6.1`, `JetPack 5.1.x` and so on. We recommand **JetPack 4.6.1** here.
- In the Additional SDKs, since the storage space of eMMC is only 16GB, it will be out of memory if we install DeepStream here.

![SDK Manager step 7 configuration screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/7.png)

Click Continue to proceed to the next step.

**Step 4.** Review wanted components

From **Details and License**, you can expand the host components and target components panels to review the components that will be installed on your system.

![SDK Manager step 8 component selection screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/8.png)

If you only need to install the system, you can uncheck the SDK component.

![SDK Manager step 8.1 target device selection screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/8_1.png)

> **TIP**:
> When choosing which components to install, you may want to keep an eye on the capacity used. The built-in eMMC size is only 16GB, please allocate and use this space wisely according to your actual needs.
>
> ![SDK Manager step 9 license agreement screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/9.png)
>
> After actual testing, there is only about 500MB of eMMC space left after installing the full set of SDK components.
>
> ![SDK Manager step 10.1 installation progress screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/10_1.jpg)
>
> If you want to check how to solve the problem of insufficient capacity, please refer to:
>
> [https://wiki.seeedstudio.com/reComputer_Jetson_Series_Initiation/#q1-the-remaining-space-in-the-emmc-in-the-received-recomputer-jetson-is-only-about-2gb-how-can-i-solve-the-problem-of-insufficient-space](https://wiki.seeedstudio.com/reComputer_Jetson_Series_Initiation/#q1-the-remaining-space-in-the-emmc-in-the-received-recomputer-jetson-is-only-about-2gb-how-can-i-solve-the-problem-of-insufficient-space) .

If you want SDK Manager to download all the files to a location other than the default path, go to the Download & Install Options located at the bottom of the screen, then select the path you wish to use.

![SDK Manager step 11 flashing status screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/11.png)

Select Continue to proceed to the next step.

**Step 5.** Install the system

Before the installation begins, SDK Manager prompts you to enter your `sudo` password.

![SDK Manager step 12 flashing log output screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/12.png)

After a while, we will be asked to set up the new system for our reComputer. Since we manually force into recovery mode, we select `Manual setup: set the target to Force Recovery Mode via manual operations` here. Meanwhile, we choose the default **Pre-Config**.

![SDK Manager step 13 error troubleshooting screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/13.png)

After that, we need to enter the name and password of our new Jetson system to our reComputer, it is set by yourself.

When ready, click `Flash` to continue.

The display shows the progress of the download and installation of the software. Please wait patiently for the installation to complete.

![SDK Manager step 14 retry configuration screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/14.png)

**(Optional)Step 6.** Install the SDK components

If you checked the installation of the component in the previous **step 4**, you will need to go through this step.

After a moment, you will be able to see a new window pop up in the NVIDIA SDK Manager, prompting you that you need to connect to your device via IP address. It means the system has been alreadly installed and the components installing will be proceeded.

![SDK Manager step 15 device connection screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/15.png)

In this case, we can **pull out the jumper** and restart the reComputer. Then we need to connect the reComputer to a monitor via HDMI, enter the password you entered in **step 4**, and log in to the main interface.

At this point you need to connect the reComputer to the same LAN as the Linux host PC and determine the **IP address** of the Jetson by using the command `ifconfig`.

Go back to the Linux host PC and enter the IP address you just obtained. NVIDIA SDK Manager will try to connect to the Jetson device and proceed to complete the installation of the next SDK components.

![SDK Manager step 16 JetPack download screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/16.png)

When you see the following window appear, the installation has been done. You can start using Jetson or continue to follow the steps below to complete some basic configuration of your new system.

![SDK Manager step 17 flashing completion screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/17.png)

> **NOTE**: Be sure to unplug the jumper and exit force recovery mode before re-powering into the system.

**[Tab: Command Line]**

Thanks to the freedom to customize the BSP(NVIDIA Linux Driver Package), flashing JetPack OS via command line can be very easy for the Linux knowledge base users.

**Step 1.** Download the proper NVIDIA Linux Driver Package

On the **Linux host PC**, we need to open a browser and go the [Jetson Linux Archive](https://developer.nvidia.com/embedded/jetson-linux-archive). First we should check if the version of Jetson Linux is supported our reComputer Jetson module.

![J202 JetPack flashing setup diagram](https://files.seeedstudio.com/wiki/reComputer_flash_system/reComputerJ2021_J202_Flash_Jetpack2.png)

Once you find the proper version, click to go to the downloaded page. Find and click the "L4T Driver Package (BSP)" and "Sample Root Filesystem" to download the driver files. The names of the files are like `Tegra_Linux_Sample-Root-Filesystem_Rxx.x.x_aarch64.tbz2` and `Jetson-210_Linux_Rxx.x.x_aarch64.tbz2`.

![Jetson Series SDK Manager flashing guide](https://files.seeedstudio.com/wiki/reComputer_flash_system/reComputer_Jetson_Series_sdk2.png)

As the example, we choose the NVIDIA L4T 35.1 version since it is included as part of JetPack 5.0.2 and supports the Jetson Xavier NX module. The names of the files:

- Tegra_Linux_Sample-Root-Filesystem_R35.1.0_aarch64.tbz2
- Jetson_Linux_R35.1.0_aarch64.tbz2

> **INFO**: You can also choose other version like NVIDIA L4T 32.7.2 which supports Jetpack 4.6.2.

**Step 2.** Unzip Package Files and Assemble the Rootfs via Command Line

On the Linux host PC, we should find a folder and store the package files we download before. Then open a command line window(Terminal) at the folder and use the command line below to unzip the files and assemble the rootfs:

```sh
tar xf ${L4T_RELEASE_PACKAGE}
cd Linux_for_Tegra/rootfs/
sudo tar xpf ../../${SAMPLE_FS_PACKAGE}
cd ..
sudo ./apply_binaries.sh
```

> **NOTE**: `${}` is where you put the names of the files.

As the example of **NVIDIA L4T 35.1**, the downloaded files are stored in `/Desktop/L4T_Drivers`, so under the '/Desktop/L4T_Drivers' path we open the command line window(Terminal) and execute the following command.

```sh
tar xf Jetson_Linux_R35.1.0_aarch64.tbz2
cd Linux_for_Tegra/rootfs/
sudo tar xpf ../../Tegra_Linux_Sample-Root-Filesystem_R35.1.0_aarch64.tbz2
cd ..
sudo ./apply_binaries.sh
```

The output should be like:

![SDK Manager step 18 post-flash reboot screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/18.png)

**Step 3.** Flash the System to reComputer

Since we alreadly force the reComputer J2021 into the recovery mode and the module is Jetson Xavier NX. We can directly flash the system into the reComputer execute following command:

```sh
sudo ./flash.sh jetson-xavier-nx-devkit-emmc mmcblk0p1
```

If you use the Jetson nano module, the flash command follow:

```sh
sudo ./flash.sh jetson-nano-emmc mmcblk0p1
```

![SDK Manager step 19 flashing success screen](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/19.png)

> **NOTE**: Flashing L4T takes about 10 minutes, or more under a slow host computer.

At this moment, we can unplug the jumper and then power up the reComputer again to use it.

**[Tab: With Seeed BSP (nano)]**

> **INFO**:
> Recently, NVIDIA has updated the DRAM model, and Seeed has currently released a new firmware that is compatible with this module update.
>
> If, during the process of flashing the official NVIDIA image, the system freezes due to the DP signal (manifested as an inability to flash and getting stuck on the NVIDIA interface), it proves that you have purchased the updated module. In this case, you need to flash the factory image we currently provide.
>
> The current differences between this factory image and the original one are as follows:
>
> 1. The DP configuration has been modified (to prevent the system from freezing due to the DP signal on some modules).
> 2. The SD card slot is set to the available state by default, and there is no need to additionally modify the device tree to enable the SD card slot function.
> 3. The image contains Jetpack4.6.6.
> 4. The latest PCN has been incorporated.

### Step 1. Download the proper NVIDIA Linux Driver Package

| JetPack Version | Download Link | SHA265 |
| --- | --- | --- |
| 4.6.6 | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EV7LGr3R0VRDsgfFibgOgfsBam44-zEqOrQJoUKpHXEmRw?e=gJEHhU) | 138547DF526D19F737DEC27856C078217D15FE9160F2669DF57823916BAA260E |

### Step 2. Unzip Package Files and Assemble the Rootfs via Command Line

On the Linux host PC, we should find a folder and store the package files we download before. Then open a command line window(Terminal) at the folder and use the command line below to unzip the files and assemble the rootfs:

```sh
tar xpf  mfi_recomputer-nano-4g-4.6.6-32.7.6-2024-12-23.tbz2
cd mfi_jetson-nano-devkit-emmc
```

### Step 3. Flash the System to reComputer

Since we alreadly force the reComputer J1010 into the recovery mode and the module is Jetson Nano. We can directly flash the system into the reComputer execute following command:

```bash
sudo ./nvmflash.sh --showlogs
```

**[Tab: With Seeed BSP (Xavier NX)]**

Here we will install Jetpack 5.1.3 on the reComputer.

**Step 1:** Download the system image to your Ubuntu PC corresponding to the Jetson module you are using:

| Jetson Module | Download Link | SHA256 |
| --- | --- | --- |
| Xavier NX 16GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EfKRq92vAAxEhDx43JOBDxkBCQvjy_-h8UC7HmWK6COMEg?e=PCDzib) | 0cded5b093da648e5371c880037601d1593132780bb869c814ac21b11f2aae5c |
| Xavier NX 8GB | [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EaNbv75ItvNHqdsj9LEW4E0BvP_CCTRWMyUvJOA2JUQv8g?e=lToSlK) | db960d3f0e31909aa443e3d4317c737de6cec4de9a7df7c09801fcb1574f4595 |

> **INFO**:
> To verify the integrity of the downloaded firmware, you can compare the SHA256 hash value.
>
> On an Ubuntu host machine, open the terminal and run the command `sha256sum <File>` to obtain the SHA256 hash value of the downloaded file. If the resulting hash matches the SHA256 hash provided in the wiki, it confirms that the firmware you downloaded is complete and intact.

**Step 2:** Extract the downloaded image file:

```bash
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-orin-nano-8g-j401-6.0-36.3.0-2024-06-07.tar.gz
```

**Step 3:** Navigate to the unzipped directory and execute the following command to flash jetpack system to the NVMe SSD:

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-j401
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

You will see the following output if the flashing process is successful

![Terminal screenshot flashing JetPack for J202](https://files.seeedstudio.com/wiki/reComputer_J2021/flash-jetpack.png)

> **NOTE**: The flash command may run for 2-10 minutes.

**Step 4:** Connect the J20 to a display using the HDMI connector on the board and finish the initial configuration setup:

![JetPack 6 configuration file screenshot for J202](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

> **INFO**: Please complete the **System Configuration** according to your needs.

## Troubleshooting

### Troubleshooting Installation with NVIDIA SDK Manager

There are many causes of various installation errors. Below is a checklist of common installation issues, which may help you recover from a broken installation.

1. Review the summary table to identify which component failed.

  a. Expand the group with the "Error" status.

  b. When you find the failed component, click the details icon to the right of Install Error to be redirected to the Terminal tab, which will display the exact error.

 ![SDK Manager troubleshooting step 31 error screenshot](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/31.png)

1. If the error is related to an environment issue, such as a broken apt repository or missing prerequisite, try to fix it manually, then click the Retry Failed Items button.

 ![SDK Manager troubleshooting step 32 connection screenshot](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/32.png)

1. Retrying the installation is also available in two other ways:

  a. From **Flashing to eMMC with SDK Manager -- Step 3**, use the Repair/Uninstall button to get to the Manage NVIDIA SDKs page. If needed, expand the SDK that has the "Broken" status, then click Repair for the relevant part (Host or Target).

 ![SDK Manager troubleshooting step 33 recovery screenshot](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/33.png)

1. At **Flashing to eMMC with SDK Manager -- Step 3**, select the required SDK and run through the installation again.
2. Finally, try to uninstall and reinstall the relevant SDK.

### Troubleshooting installation using the command line

The command line installation method is relatively simple, and is often prone to error in scenarios where force recovery mode is used.

If you encounter the error shown below in **Flashing to eMMC with command-line -- Step 2**, you probably did not succeed in getting the Jetson-202 Carrier Board into force recovery mode. Please pay special attention, do not enter force recovery mode with the Jetson-202 Carrier Board powered on, as this is not valid.

 ![J202 carrier board terminal commands for troubleshooting installation](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/34.jpg)

If you can't get into the system in **Flashing to eMMC with command-line -- Step 3** and are stuck on the boot up display command line, you probably did not exit force recovery mode. Likewise, it is not valid for you to unplug the jumper to exit force recovery mode while the Jetson-202 Carrier Board is powered up, this all needs to be done while you are powered down.

 ![J202 carrier board installation troubleshooting command output](https://files.seeedstudio.com/wiki/reComputer-Jetson-Nano/35.jpg)

> **NOTE**: If more storage space is needed, we can use SD card to expand the capacity, or burn the system on SD card, you can refer to our recommended solution [Flash System on SD card](/J101_Enable_SD_Card/)

## Resources

[reComputer J202x datasheet](https://files.seeedstudio.com/wiki/reComputer/reComputer-J202x-datasheet.pdf)

[reComputer J202x 3D file](https://files.seeedstudio.com/products/NVIDIA-Jetson/J2021-Xavier-NX.stp)

[Seeed Jetson Serials Catalog](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf)

[Seeed Studio Edge AI Success Stories](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)

[Seeed Jetson Serials Comparision](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)

[Seeed Jetson Devices One Page](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
