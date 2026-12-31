# Flash JetPack OS to A608 Carrier Board (NVIDIA Jetson Orin NX/Nano supported)

URL: https://wiki.seeedstudio.com/reComputer_A608_Flash_System/

![A608 carrier board overview for JetPack OS flashing on Jetson Orin NX/Nano](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/A608CB.jpg)
 [**Get One Now 🖱️**](https://www.seeedstudio.com/Jetson-A608-Carrier-Board-for-Orin-NX-Orin-Nano-Series-p-5853.html)

In this wiki, we will show you how to flash Jetpack to an NVMe SSD and a USB Flash drive connected to the A608 Carrier Board which supports both NVIDIA Jetson Orin NX module and NVIDIA Jetson Orin Nano module.

## Prerequisites

- Ubuntu Host PC
- A608 Carrier Board with Jetson Orin NX or Jetson Orin Nano module
- USB Type-C data transmission cable

> **INFO**:
> We recommend that you use physical ubuntu host devices instead of virtual machines. Please refer to the table below to prepare the host machine.
>
> | JetPack Version | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) |
> | --- | --- | --- | --- |
> | JetPack Version | 18.04 | 20.04 | 22.04 |
> | JetPack 5.x | ✅ | ✅ |  |
> | JetPack 6.x |  | ✅ | ✅ |

## Enter Force Recovery Mode

Before we can move on to the installation steps, we need to make sure that the board is in force recovery mode.

**Step 1.** Turn off the system power, please ensure that the power is turned off instead of entering standby mode.

**Step 2.** Use the Type C to USB Type A cable to connect the carrier and host.

**Step 3.** Use the GH1.25MM locking terminal wire to short-circuit pin1 and pin2 at Recovery to make it enter recovery mode.

 ![Hardware connection diagram for putting A608 carrier board into Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/hardware_connection.png)

**Step 4.** Power up the device.

**Step 5.** On the Linux host PC, open a Terminal window and enter the command `lsusb`. If the returned content has one of the following outputs according to the Jetson SoM you use, then the board is in force recovery mode.

- For Orin NX 16GB: **0955:7323 NVidia Corp**
- For Orin NX 8GB: **0955:7423 NVidia Corp**
- For Orin Nano 8GB: **0955:7523 NVidia Corp**
- For Orin Nano 4GB: **0955:7623 NVidia Corp**

The below image is for Orin NX 8GB

 ![Terminal lsusb output confirming A608 carrier board in Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/lsusb.png)

**Step 6.** Remove the short-circuit wire

**[Tab: JP5.1.1]**

Here we will use NVIDIA L4T 35.3.1 to install Jetpack 5.1.1 on the A608 Carrier Board with Jetson Orin NX module.

**Step 1.** [Download](https://developer.nvidia.com/embedded/jetson-linux-r3531) the NVIDIA drivers on the host PC. The required drivers are shown below:

![NVIDIA driver installation screen for A608 Force Recovery Mode workflow](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/nvidia_driver.png)

**Step 2.** [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EZ5nv2iWBQlIvPq7_aTQiucBp_HUwDmFNgkBMR04SI_teg?e=wseTuy) peripheral drivers and put all the drivers in same folder.

Now you will see three compressed files in the same folder:

![Driver selection list for A608 carrier board Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/drivers.png)

**Step 3.** Prepare system image.

Open a terminal window on the host PC and run the following command：

```bash
cd <path to drivers>
sudo apt install unzip
tar xf Jetson_Linux_R35.3.1_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R35.3.1_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
unzip 608_jp511.zip
cp -r ./608_jp511/Linux_for_Tegra/* ./Linux_for_Tegra/
```

**Step 4.** Flash the system to A608.

- Flash to NVMe

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```
- Flash to USB

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device sda1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```
- Flash to SD

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device mmcblk1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

You will see the following output if the flashing process is successful.

![Flash command terminal output for A608 carrier board Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/flash.png)

After flashing, power on Jetson Device again and log into the system.

**[Tab: JP5.1.2]**

Here we will use NVIDIA L4T 35.4.1 to install Jetpack 5.1.2 on the A608 Carrier Board with Jetson Orin NX module.

**Step 1.** [Download](https://developer.nvidia.com/embedded/jetson-linux-r3541) the NVIDIA drivers on the host PC. The required drivers are shown below:

![Step 5.1.2 P1 hardware connection for A608 Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P1.png)

**Step 2.** [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EZcvwwGTgLBBq_M_pAa2tmEB-pZmFQraF9v9JcdiqcRbLA?e=Px98MO) peripheral drivers and put all the drivers in same folder.

Now you will see three compressed files in the same folder:

![Step 5.1.2 P2 hardware connection for A608 Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P2.png)

**Step 3.** Prepare system image.

Open a terminal window on the host PC and run the following command：

```bash
cd <path to drivers>
sudo apt install unzip
tar xf Jetson_Linux_R35.4.1_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R35.4.1_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
unzip a608_jp512.zip
cp -r ./608_jp512/Linux_for_Tegra/* ./Linux_for_Tegra/
```

**Step 4.** Flash the system to A608.

- Flash to NVMe

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```
- Flash to USB

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device sda1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```
- Flash to SD

  ```bash
  cd Linux_for_Tegra
  sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device mmcblk1p1 -c tools/kernel_flash/flash_l4t_external.xml -p "-c bootloader/t186ref/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
  ```

You will see the following output if the flashing process is successful.

![Step 5.1.2 P3 hardware connection for A608 Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png)

After flashing, power on Jetson Device again and log into the system.

**[Tab: JP6.0]**

Here we will use NVIDIA L4T 36.3 to install Jetpack 6.0 on the A608 Carrier Board with Jetson Orin NX module.

**Step 1.** [Download](https://developer.nvidia.com/embedded/jetson-linux-r363) the NVIDIA drivers on the host PC. The required drivers are shown below:

![Step 5.1.2 P1 recovery mode setup screen for A608 carrier board](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P1.png)

**Step 2.** [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EZdUUKln2yBKhPS8yegaLzMBWZm2MtIaFnHbFYkwazArzA?e=blzKtI) peripheral drivers and put all the drivers in same folder.

Now you will see three compressed files in the same folder:

![JetPack 6.0 recovery mode configuration screen for A608 carrier board](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/6.0.png)

**Step 3.** Prepare system image.

Open a terminal window on the host PC and run the following command：

```sh
cd <path to drivers>
sudo apt install unzip
tar xf Jetson_Linux_R36.3.0_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R36.3.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
unzip 608_jp60.zip
sudo cp -r ./608_jp60/Linux_for_Tegra/* ./Linux_for_Tegra/
```

**Step 4.** Flash the system to Nvme of A608.

```sh
cd Linux_for_Tegra
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml -p "-c bootloader/generic/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
```

You will see the following output if the flashing process is successful.

![Step 5.1.2 P3 recovery mode setup screen for A608 carrier board](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png)

After flashing, power on Jetson Device again and log into the system.

**[Tab: JP6.1]**

Here we will use NVIDIA L4T 36.4 to install Jetpack 6.1 on the A608 Carrier Board with Jetson Orin NX module.

**Step 1.** [Download](https://developer.nvidia.com/embedded/jetson-linux-r3640) the NVIDIA drivers on the host PC. The required drivers are shown below:

![Step 5.1.2 P1 recovery mode setup screen for A608 carrier board](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P1.png)

**Step 2.** [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EVrGntfS1wxHhrgnwGeHQmQBtQ0gvHj4udkREIDIACvFDw?e=5B07Za) peripheral drivers and put all the drivers in same folder.

Now you will see three compressed files in the same folder:

![A608 JetPack 6.1 Force Recovery Mode flashing screen](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/a608_jp6.1.png)

**Step 3.** Prepare system image.

Open a terminal window on the host PC and run the following command：

```bash
cd <path to drivers>
tar xf Jetson_Linux_R36.3.0_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R36.3.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./apply_binaries.sh
sudo ./tools/l4t_flash_prerequisites.sh
cd ..
tar xf A608_Jetpack_6.1.tar.gz
sudo cp -r 608_jetpack6.1/Linux_for_Tegra/* Linux_for_Tegra/
```

**Step 4.** Flash the system to Nvme of A608.

```bash
cd Linux_for_Tegra
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml -p "-c bootloader/generic/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit internal
```

You will see the following output if the flashing process is successful.

![Step 5.1.2 P3 recovery mode setup screen for A608 carrier board](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png)

After flashing, power on Jetson Device again and log into the system.

**[Tab: JP6.2]**

Here we will use NVIDIA L4T 36.4.3 to install Jetpack 6.2 on the A608 Carrier Board with Jetson Orin NX module.

**Step 1.** [Download](https://developer.nvidia.com/embedded/jetson-linux-r3643) the NVIDIA drivers on the host PC. The required drivers are shown below:

![JetPack 6.2 Force Recovery Mode configuration screen for A608](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/jp6.2.png)

**Step 2.** [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EYGdRLSx_oxDjagkG2J6GTYBB9TDLvTKagnRfQcbz6gplA?e=sswKna) peripheral drivers and put all the drivers in same folder.

Now you will see three compressed files in the same folder:

![JP6.2 files list for A608 carrier board Force Recovery Mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/jp62_files.png)

**Step 3.** Prepare system image.

Open a terminal window on the host PC and run the following command：

```bash
cd <path to drivers>
tar xf Jetson_Linux_R36.4.3_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R36.4.3_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
sudo tar zxpf 608_jp62.tar.gz
sudo cp -r 608_jp62/Linux_for_Tegra/* Linux_for_Tegra/
cd Linux_for_Tegra/
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

**Step 4.** Flash the system to Nvme of A608.

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml -p "-c bootloader/generic/cfg/flash_t234_qspi.xml" --showlogs --network usb0 jetson-orin-nano-devkit-super internal
```

You will see the following output if the flashing process is successful.

![Step 5.1.2 P3 recovery mode setup screen for A608 carrier board](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/5.1.2_P3.png)

After flashing, power on Jetson Device again and log into the system.

**[Tab: JP7.2]**

Here we will use NVIDIA L4T R39.2.0 to install Jetpack 7.2 on the A608 Carrier Board with Jetson Orin NX module.

**Step 1.** [Download](https://developer.nvidia.com/downloads/embedded/L4T/r39_Release_v2.0/release/Jetson_Linux_R39.2.0_aarch64.tbz2) the NVIDIA drivers and the [root filesystem](https://developer.nvidia.com/downloads/embedded/L4T/r39_Release_v2.0/release/Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2) on the host PC:

- `Jetson_Linux_R39.2.0_aarch64.tbz2`
- `Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2`

**Step 2.** [Download](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBsOH7dA-WtQafi5M86XzZGATQW5JJObMxPNJvT_n_ESj0?e=AfZVk4) the A608 Jetpack 7.2 peripheral drivers and put all the drivers in the same folder.

**Step 3.** Prepare system image.

Open a terminal window on the host PC and run the following command：

```bash
cd <path to drivers>
tar xf Jetson_Linux_R39.2.0_aarch64.tbz2
sudo tar xpf Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
unzip 608_jp72.zip
sudo tar xpf 608_jp72.tbz2
sudo cp -r 608_jp72/Linux_for_Tegra/* Linux_for_Tegra/
cd Linux_for_Tegra/
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

**Step 4.** Flash the system to the NVMe SSD of A608.

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --erase-all jetson-orin-nano-devkit-super internal
```

After flashing, the device will boot up automatically.

**Step 5.** System backup and restore (enter Force Recovery Mode first).

- Backup the system image:

  ```bash
  sudo ./tools/backup_restore/l4t_backup_restore.sh -e nvme0n1 -b jetson-orin-nano-devkit-super
  ```
- Restore the system from the backup image:

  ```bash
  sudo ./tools/backup_restore/l4t_backup_restore.sh -e nvme0n1 -r jetson-orin-nano-devkit-super
  ```

## Resources

- [A608 CAD Files](https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/A608_V1.2.zip)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
