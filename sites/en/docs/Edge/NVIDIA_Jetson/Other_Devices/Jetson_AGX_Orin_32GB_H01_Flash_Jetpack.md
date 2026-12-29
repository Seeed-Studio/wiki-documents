---
description: "Jetson AGX Orin 32GB H01 Kit supports JetPack flashing with a 5V power supply, optimized fan slot, and BL-M8822CP1 Wi-Fi module for stable accessory use."
title: NVIDIA® Jetson AGX Orin 32GB H01 Kit
tags:
  - NVIDIA Jetson H01
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Jetson_AGX_Orin_32GB_H01_Flash_Jetpack
sku: 114110207
last_update:
  date: 07/02/2026
  author: Lakshantha/Youjiang
createdAt: '2023-03-02'
updatedAt: '2026-11-05'
url: https://wiki.seeedstudio.com/Jetson_AGX_Orin_32GB_H01_Flash_Jetpack/
---

<!-- # Flash JetPack to NVIDIA® Jetson AGX Orin 32GB H01 Kit  -->

<div align="center"><img width ="400" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/6.png" alt="Jetson AGX Orin 32GB H01 Kit overview with carrier board and module" /></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/AGX-Orin-32GB-H01-Kit-p-5569.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a>
</div>

:::info
Please note, the following updates were made to the product on November 25, 2024:

1. The 5V power supply scheme has been changed (the power IC was replaced from ONNCP3020ADR2G to TI TPS53015DGS, and the peripheral components have been adjusted accordingly), which resolves the issue of device rebooting when using certain USB devices with high dynamic current.
2. The board layout has been optimized to enlarge the slot for the fan cable to accommodate the fan wiring.
3. To stabilize accessory supply, the WiFi module model has been changed from 8265.NGW to BL-M8822CP1, and the software drivers have been updated accordingly.

:::

This wiki will guide you how to install JetPack to Jetson AGX Orin 32GB H01 Kit.

## Prerequisites

- [Ubuntu Host PC](https://developer.nvidia.com/sdk-manager) (native or VM using VMware Workstation Player).
- Jetson AGX Orin H01 Kit.
- USB Type-C data transmission cable

## Enter Force Recovery Mode

- **Step 1:** There is a recovery button on the board, which is in the middle of the three buttons as shown in the below picture. Hold the recovery button and then connect the board to the power supply to enter force recovery mode.

<div align="center"><img width ="350" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/4.jpg" alt="Force Recovery Mode button and jumper settings on Jetson AGX Orin H01" /></div>

- **Step 2:** Connect Jetson AGX Orin 32GB H01 Kit with the Ubuntu host PC with a USB Type-C data transmission cable.

<div align="center"><img width ="350" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/5.jpg" alt="Recovery Mode header pin locations on Jetson AGX Orin H01 carrier board" /></div>

- **Step 3:** Use the `lsusb` command on the Ubuntu host machine to verify that the device has entered recovery mode.
<div align="center"><img width ="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/h01/check_rec.png" alt="Terminal output confirming Jetson is in recovery mode via lsusb" /></div>

:::info
If `0955:7223 NVIDIA Corp.` appears in the logs, it indicates that the device has entered recovery mode.
:::

## Download the peripheral drivers

First of all, you need to install the peripheral drivers for this board. These are needed for some hardware peripherals to function on the board. Click the below links to download the drivers according to the JetPack version

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>JetPack Version</th>
      <th>L4T Version</th>
      <th>Driver Download Link</th>
      <th>L4T Download Link </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>5.0.2</td>
      <td>35.1</td>
      <td><a href="https://sourceforge.net/projects/nvidia-jetson/files/Jetson-AGX-Orin-32GB-H01-Kit/Driver-for-JP-5.0.2/AGX-Orin-32GB-H01-JP5.0.2.zip/download" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetson-linux-r351" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
    <tr>
      <td>5.1.1</td>
      <td>35.3.1</td>
      <td><a href="https://sourceforge.net/projects/nvidia-jetson/files/Jetson-AGX-Orin-32GB-H01-Kit/Driver-for-JP-5.1.1/AGX-Orin-32GB-H01-JP5.1.1.zip/download" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetson-linux-r3531" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
    <tr>
      <td>5.1.4</td>
      <td>35.6.0</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EaRL0XDaYCdFhkBiwvO3b8UBk4HmzRBQgfhYCKlN_ANVpA?e=5ndnMu" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetson-linux-r3560" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
    <tr>
      <td>6.0</td>
      <td>36.3</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EfdaZCD6wMZPrW_LtMm3eQgBXnPq_8ri8WmKw3nsxXVf1Q?e=uvKRhE" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetson-linux-r363" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
    <tr>
      <td>6.1</td>
      <td>36.4</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EbYu41kk-LNNmsssNIuM5AoBLYjTFZo_mEUTUtIJlCCnyw?e=dvCgKk" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetson-linux-r3640" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
    <tr>
    <td>6.2</td>
      <td>36.4.3</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/ES6058EFNl1LkrJGAvTYR6IBFTldWYyxJ4ZxQP3EM00BbQ?e=rjshwu" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetson-linux-r3643" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
    <tr>
      <td>7.2</td>
      <td>39.2.0</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAOW5tcK2vPTagiGOFw9oMcAYITLgRqj_dXQJMchlUeGOk?e=8ar0lu" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.2#:~:text=Jetson%20Linux%2039.2%20%286%2F02%2F2026%29" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>

    <tr>
      <td>7.2.1</td>
      <td>39.2.1</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:f:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IgC6VvNqTyoXTb4M2m7wsjmvATyd9KFbfTsTKZTJk8myBhY?e=DvQOVl" target="_blank" rel="noopener noreferrer">Download</a></td>
      <td><a href="https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.2#:~:text=Jetson%20Linux%2039.2%20%286%2F02%2F2026%29" target="_blank" rel="noopener noreferrer">Download</a></td>
    </tr>
  </tbody>
</table>
</div>

## Flash to Jetson

:::danger
NVIDIA® Jetson AGX Orin 32GB H01 Kit comes pre-installed with the `JetPack 5.1.4` operating system. The default username and password are user: nvidia / password: nvidia. Upon receiving the device, you can directly log into the system and start using it without the need to reflash the system.

If your system becomes corrupted, you can refer to the steps below to reflash the system.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="JP5.0.2/JP5.1.1" label="JP5.0.2/JP5.1.1">

Here we will use: **NVIDIA L4T 35.1** to install **Jetpack 5.0.2** or **NVIDIA L4T 35.3.1** to install **Jetpack 5.1.1** on the Jetson AGX Orin 32GB H01 Kit.

- **Step 1:** Download appropriate NVIDIA drivers on the host PC. The required drivers are shown below:

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/2.jpg" alt="Flash command terminal output starting Jetson AGX Orin H01 flashing" /></div>

- **Step 2:** Move the downloaded peripheral drivers from before into the same folder with NVIDIA drivers. Now you will see three compressed files in the same folder.

<div align="center"><img width ="450" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/7.png" alt="Flashing progress log for Jetson AGX Orin H01 bootloader and rootfs" /></div>

- **Step 3:** Extract **Jetson_Linux_R35.1.0_aarch64.tbz2** and **Tegra_Linux_Sample-Root-Filesystem_R35.1.0_aarch64.tbz2** by navigating to the folder containing these files and apply the changes

```sh
cd <directory_where_the_files_are_located>
tar xf Jetson_Linux_R35.1.0_aarch64.tbz2
cd Linux_for_tegra/rootfs
sudo tar xfp ../../Tegra_Linux_Sample-Root-Filesystem_R35.1.0_aarch64.tbz2
cd ..
sudo ./apply_binaries.sh
```

- **Step 4:** Extract **AGX-Orin-32GB-H01-JP5.0.2.zip**. Here we additionally install the **unzip** package which is needed to decompress the .zip file

```sh
cd ..
sudo apt install unzip 
unzip AGX-Orin-32GB-H01-JP5.0.2.zip
```

Here it will ask whether to replace the files. Type **A** and press **ENTER** to replace the necessary files

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/3.jpg" alt="Terminal showing flash script execution on host PC for Jetson AGX Orin" /></div>

- **Step 5:** Flash the system to the eMMC

```sh
cd Linux_for_Tegra
sudo ./flash.sh jetson‐agx‐orin‐devkit mmcblk0p1
```

You will see the following output if the flashing process is successful

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/9.jpg" alt="Flash completion message for Jetson AGX Orin 32GB H01" /></div>

### Encountered Errors

- **ERROR: failed to read rcm_state** on **AGX Orin** and **NX Orin** for *Jetpack 5.1.1*
  - There is PCN changes on Jetson AGX Orin made by NVidia, but it's not Seeed's PCN changes.
  - Beside materials mentioned in Wiki, please download [Overlay_PCN210361_PCN210100_r35.3.1.tbz2](https://developer.nvidia.com/downloads/embedded/l4t/r35_release_v3.1/overlay_pcn210361_pcn210100_r35.3.1.tbz2) at bottom of the page Jetson Linux 35.3.1.
  - After extracting *Jetson_Linux* and before applying binaries, please extract *Overlay_PCN210361_PCN210100_r35.3.1.tbz2*. Then copy all files, folders to *Linux_For_Tegra* (merge, not skip).
  - Then continue remaining steps in guidances.

</TabItem>

<TabItem value="JP5.1.4" label="JP5.1.4">

Here we will use: **NVIDIA L4T 35.6.0** to install **Jetpack 5.1.4** on the Jetson AGX Orin 32GB H01 Kit.

Enter the following command in the terminal window of the Ubuntu host machine:

```bash
wget https://developer.nvidia.com/downloads/embedded/l4t/r35_release_v6.0/release/jetson_linux_r35.6.0_aarch64.tbz2
wget https://developer.nvidia.com/downloads/embedded/l4t/r35_release_v6.0/release/tegra_linux_sample-root-filesystem_r35.6.0_aarch64.tbz2

tar xf jetson_linux_r35.6.0_aarch64.tbz2
sudo tar xpf tegra_linux_sample-root-filesystem_r35.6.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra/
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
sudo tar xf 605_jp514.tbz2  # Please copy 605_jp514.tbz2 to the Linux_for_Tegra/ directory before execution.

```

Choose one of the following commands to perform the flashing operation:

(1). Flash the system to eMMC:

```bash
sudo ./flash.sh jetson-agx-orin-devkit internal
```

(2). Flash the system to the SSD:

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 \
  -c tools/kernel_flash/flash_l4t_t234_nvme.xml \
  --showlogs --network usb0 jetson-agx-orin-devkit external
```

<div align="center"><img width ="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/h01/flash_successful.png" alt="Terminal log indicating successful flash after resolving recovery mode error" /></div>

After the flashing is complete, the device will automatically reboot.

</TabItem>


<TabItem value="JP6.0" label="JP6.0">

Here we will use **NVIDIA L4T 36.3** to install **Jetpack 6.0** on the Jetson AGX Orin 32GB H01 Kit.

- **Step 1:** [Download](https://developer.nvidia.com/embedded/jetson-linux-r363) the NVIDIA drivers on the host PC. The required drivers are shown below:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/2.jpg" alt="Error log showing USB device not detected during Jetson flashing" />
</div>

- **Step 2:** Move the downloaded peripheral drivers from before into the same folder with NVIDIA drivers. Now you will see three compressed files in the same folder.

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/files.png" alt="Downloaded BSP files folder for Jetson AGX Orin H01 flashing package" />
</div>

- **Step 3:** Extract **Jetson_Linux_R36.3.0_aarch64.tbz2** and **Tegra_Linux_Sample-Root-Filesystem_R36.3.0_aarch64.tbz2** by navigating to the folder containing these files and apply the changes:

```bash
cd < directory_where_the_files_are_located >
tar xf Jetson_Linux_R36.3.0_aarch64.tbz2
sudo tar xfp Tegra_Linux_Sample-Root-Filesystem_R36.3.0_aarch64.tbz2 -C Linux_for_tegra/rootfs
cd Linux_for_tegra
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

- **Step 4:** Extract **AGX-Orin-H01-JP6.0.zip**. Here we additionally install the **unzip** package which is needed to decompress the .zip file.

```sh
cd ..
sudo apt install unzip 
sudo unzip AGX-Orin-H01-JP6.0.zip
```

Here it will ask whether to replace the files. Type **A** and press **ENTER** to replace the necessary files

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/extract_drivers.png" alt="Terminal command extracting NVIDIA Jetson drivers package" />
</div>

- **Step 5:** Flash the system to the eMMC

```sh
cd Linux_for_Tegra
sudo ./flash.sh jetson-agx-orin-devkit internal
```

You will see the following output if the flashing process is successful:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/flash_successful.png" alt="Flash successful terminal output after driver extraction fix" />
</div>

</TabItem>

<TabItem value="JP6.1" label="JP6.1">

Here we will use **NVIDIA L4T 36.4** to install **Jetpack 6.1** on the Jetson AGX Orin 32GB H01 Kit.

- **Step 1:** [Download](https://developer.nvidia.com/embedded/jetson-linux-r3640) the NVIDIA drivers on the Ubuntu host PC. The required drivers are shown below:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/2.jpg" alt="Flashing error log with missing rootfs or partition setup" />
</div>

- **Step 2:** Move the downloaded peripheral drivers from before into the same folder with NVIDIA drivers. Now you will see three compressed files in the same folder.

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/a605_jp6.1.png" alt="Error log for Jetson AGX Orin H01 on JetPack 6.1 flashing" />
</div>

:::note
You can use the following command to verify that the downloaded file is complete.

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/verify_download_file.webp" alt="Checksum verification of downloaded Jetson BSP archive" />
</div>
:::

- **Step 3:** Extract **Jetson_Linux_R36.4.0_aarch64.tbz2** and **Tegra_Linux_Sample-Root-Filesystem_R36.4.0_aarch64.tbz2** by navigating to the folder containing these files and apply the changes:

```bash
cd <path_to_files>
tar xf Jetson_Linux_R36.4.0_aarch64.tbz2
sudo tar xfp Tegra_Linux_Sample-Root-Filesystem_R36.4.0_aarch64.tbz2 -C Linux_for_tegra/rootfs
cd Linux_for_tegra
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

- **Step 4:** Extract **A605_Jetpack_6.1.tar.gz**:

```bash
cd ..
tar xf A605_Jetpack_6.1.tar.gz
sudo cp -r 605_jetpack6.1/Linux_for_Tegra/* Linux_for_Tegra/
```

- **Step 5:** Flash the system to the eMMC:

```bash
cd Linux_for_Tegra
sudo ./flash.sh jetson-agx-orin-devkit internal
```

You will see the following output if the flashing process is successful:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/flash_successful.png" alt="Successful flash output after verifying downloaded BSP files" />
</div>

:::info
We can also run the following command to install the system onto the SSD:

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml --showlogs --network usb0 jetson-agx-orin-devkit external
```

:::

</TabItem>

<TabItem value="JP6.2" label="JP6.2">

Here we will use **NVIDIA L4T 36.4** to install **Jetpack 6.2** on the Jetson AGX Orin 32GB H01 Kit.

- **Step 1:** [Download](https://developer.nvidia.com/embedded/jetson-linux-r3643) the NVIDIA drivers on the Ubuntu host PC. The required drivers are shown below:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/Jetson-AGX-Orin-32GB-H01-Kit/2.jpg" alt="Second flash attempt log showing recovery mode connection error" />
</div>

- **Step 2:** Move the downloaded peripheral drivers from before into the same folder with NVIDIA drivers. Now you will see three compressed files in the same folder.

:::info
Similar to the flashing process of Jetpack 6.1！
:::

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/a605_jp6.1.png" alt="JetPack 6.1 flash error for Jetson AGX Orin H01 board" />
</div>

:::note
You can use the following command to verify that the downloaded file is complete.

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/verify_download_file.webp" alt="Terminal command verifying downloaded flash package integrity" />
</div>
:::

- **Step 3:** Extract **Jetson_Linux_R36.4.3_aarch64.tbz2** and **Tegra_Linux_Sample-Root-Filesystem_R36.4.3_aarch64.tbz2** by navigating to the folder containing these files and apply the changes:

```bash
cd <path_to_files>
tar xf Jetson_Linux_R36.4.3_aarch64.tbz2
sudo tar xfp Tegra_Linux_Sample-Root-Filesystem_R36.4.0_aarch64.tbz2 -C Linux_for_tegra/rootfs
cd Linux_for_tegra
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

- **Step 4:** Extract **605_jp62.tar.gz**:

```bash
cd ..
tar xf 605_jp62.tar.gz
sudo cp -r 605_jp62/Linux_for_Tegra/* Linux_for_Tegra/
```

- **Step 5:** Flash the system to the eMMC:

```bash
cd Linux_for_Tegra
sudo ./flash.sh jetson-agx-orin-devkit internal
```

You will see the following output if the flashing process is successful:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/flash_successful.png" alt="Flash completed successfully log after fixing recovery mode" />
</div>

:::info
We can also run the following command to install the system onto the SSD:

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml --showlogs --network usb0 jetson-agx-orin-devkit external
```

:::

</TabItem>

<TabItem value="JP7.2" label="JP7.2">

Here we will use **NVIDIA L4T 39.2.0** to install **JetPack 7.2** on the Jetson AGX Orin 32GB H01 Kit.

- **Step 1:** [Download](https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.2#:~:text=Jetson%20Linux%2039.2%20%286%2F02%2F2026%29) the NVIDIA BSP and RootFS packages on the Ubuntu host PC. The required Jetson Linux 39.2.0 files are shown below:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/other/7.2-H01.png" alt="Error log for Jetson AGX Orin H01 with JetPack 7.2 flashing" />
</div>

You can also download the files with the following commands:

```bash
wget https://developer.nvidia.com/downloads/embedded/L4T/r39_Release_v2.0/release/Jetson_Linux_R39.2.0_aarch64.tbz2
wget https://developer.nvidia.com/downloads/embedded/L4T/r39_Release_v2.0/release/Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2
```

- **Step 2:** Download the Jetson AGX Orin 32GB H01 Kit JetPack 7.2 peripheral driver package [605_jp72.tbz2](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAOW5tcK2vPTagiGOFw9oMcAYITLgRqj_dXQJMchlUeGOk?e=8ar0lu), then put it in the same folder as the NVIDIA BSP and RootFS packages. Now you will see three compressed files in the same folder.

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/other/Seeed_AGX_Orin_Dev_Kit_JP72_downloaded_files.png" alt="Seeed AGX Orin Dev Kit JP7.2 downloaded BSP files folder" />
</div>

- **Step 3:** Extract **Jetson_Linux_R39.2.0_aarch64.tbz2** and **Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2**, then apply the NVIDIA binaries:

```bash
cd <path_to_files>
tar xf Jetson_Linux_R39.2.0_aarch64.tbz2
sudo tar xfp Tegra_Linux_Sample-Root-Filesystem_R39.2.0_aarch64.tbz2 -C Linux_for_Tegra/rootfs/
cd Linux_for_Tegra
sudo ./tools/l4t_flash_prerequisites.sh
sudo ./apply_binaries.sh
```

- **Step 4:** Extract **605_jp72.tbz2**:

```bash
cd ..
mkdir -p 605_jp72/Linux_for_Tegra
tar xf 605_jp72.tbz2 -C 605_jp72/Linux_for_Tegra/
sudo cp -r 605_jp72/Linux_for_Tegra/* Linux_for_Tegra/
```

- **Step 5:** Flash the system to the eMMC:

```bash
cd Linux_for_Tegra
sudo ./flash.sh jetson-agx-orin-devkit internal
```

You will see the following output if the flashing process is successful:

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Orin-AGX-H01/flash_successful.png" alt="Final successful flash terminal output for Jetson AGX Orin H01" />
</div>

:::info
We can also run the following command to install the system onto the SSD:

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 -c tools/kernel_flash/flash_l4t_t234_nvme.xml --showlogs --network usb0 jetson-agx-orin-devkit external
```

:::

</TabItem>

<TabItem value="JP7.2.1" label="JP7.2.1">

Here we will use **NVIDIA L4T 39.2.1** to install **JetPack 7.2.1** on the Jetson AGX Orin 32GB H01 Kit.

### Hardware Requirements

- Ubuntu 20.04 or Ubuntu 22.04 host PC with internet access
- Type-C data cable (must support data transfer)
- Jetson AGX Orin 32GB H01 Kit (A605 carrier board with Orin module)
- Power adapter
- NVMe SSD
- The flashing host must have `wget`, `tar` and `sudo` installed

### Prepare the Flashing Files

**Step 1:** Create a working directory on the Ubuntu host PC.

```bash
mkdir -p ~/a605_flash
cd ~/a605_flash
```

**Step 2:** Download the following two files and put them in the same directory (for example from [this folder](https://seeedstudio88-my.sharepoint.com/:f:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IgC6VvNqTyoXTb4M2m7wsjmvATyd9KFbfTsTKZTJk8myBhY?e=DvQOVl)):

- `605_jp721.sh`
- `605_jp721.tbz2`

:::note
Do **not** extract `605_jp721.tbz2` manually — the script will extract the driver package automatically.
:::

**Step 3:** Run the script:

```bash
./605_jp721.sh
```

:::caution
Do **not** run `sudo ./605_jp721.sh` or `sudo bash 605_jp721.sh`. The script will prompt for your sudo password when administrator rights are needed. Running the whole script with `sudo` makes the generated directory `root:root` and causes permission issues in later steps.
:::

**Step 4:** The script automatically downloads the official JetPack 7.2.1 packages, extracts the rootfs, extracts the driver package and overwrites the A605 driver files. Download time depends on your network speed — do not interrupt the process.

**Step 5:** When you see the following message, the flashing directory is ready:

```
605_jp721 package applied successfully.
```

The assembled flashing directory is:

```
~/a605_flash/605_jp721_flash/Linux_for_Tegra
```

### Put the Device in Recovery Mode

1. Disconnect the A605 carrier board from power.
2. Short-circuit the RECOVERY pin and GND pin on the carrier board.
3. Connect the carrier board to the host PC with a Type-C data cable.
4. Power on the board.
5. On the host PC, run `lsusb`. If the product ID is `7023` or `7223`, the device is in Recovery Mode.

### Flash the System

1. Make sure the device is still in Recovery Mode.
2. Enter the flashing directory:

```bash
cd ~/a605_flash/605_jp721_flash/Linux_for_Tegra
```

3. Flash to the eMMC. Choose the command according to the module capacity:

   - Orin 32GB module (Super mode):

     ```bash
     sudo ./l4t_initrd_flash.sh --erase-all jetson-agx-orin-devkit-super internal
     ```

   - Orin 64GB module:

     ```bash
     sudo ./l4t_initrd_flash.sh --erase-all jetson-agx-orin-devkit internal
     ```

4. Flash to the NVMe SSD. Choose the command according to the module capacity:

   - Orin 32GB module (Super mode):

     ```bash
     sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 \
       -c tools/kernel_flash/flash_l4t_t234_nvme.xml \
       --showlogs --network usb0 jetson-agx-orin-devkit-super external
     ```

   - Orin 64GB module:

     ```bash
     sudo ./tools/kernel_flash/l4t_initrd_flash.sh --external-device nvme0n1p1 \
       -c tools/kernel_flash/flash_l4t_t234_nvme.xml \
       --showlogs --network usb0 jetson-agx-orin-devkit external
     ```

5. Wait until the command finishes. Do not unplug the Type-C cable, shut down the host PC, or cut the carrier board power during flashing.
6. After flashing succeeds, remove the RECOVERY-to-GND shorting jumper and power on the device again.

### Backup and Restore the System

The following operations require the device to be in Recovery Mode and must be executed in the `Linux_for_Tegra` directory.

1. **Back up the system image:**

   ```bash
   sudo ./tools/backup_restore/l4t_backup_restore.sh -e <device> -b jetson-agx-orin-devkit
   ```

   Replace `<device>` with:
   - `mmcblk0`: the system is on the eMMC internal storage
   - `nvme0n1`: the system is on the NVMe SSD

   For example, back up the system on the NVMe SSD:

   ```bash
   sudo ./tools/backup_restore/l4t_backup_restore.sh -e nvme0n1 -b jetson-agx-orin-devkit
   ```

2. **Restore the system from a backup image:**

   ```bash
   sudo ./tools/backup_restore/l4t_backup_restore.sh -e <device> -r jetson-agx-orin-devkit
   ```

   `<device>` must be the same as the one used for the backup. For example, restore to the NVMe SSD:

   ```bash
   sudo ./tools/backup_restore/l4t_backup_restore.sh -e nvme0n1 -r jetson-agx-orin-devkit
   ```

### Frequently Asked Questions

1. **`Required path is missing: .../605_jp721.tbz2`**
   - Cause: the driver package is not in the same directory as the script.
   - Fix: make sure `605_jp721.sh` and `605_jp721.tbz2` are in the same directory, then run the script again.

2. **`Required path is missing: .../bootloader` or similar**
   - Cause: the driver package was not extracted correctly, or the package file is incomplete.
   - Fix: make sure you use `605_jp721.tbz2` and re-download the complete driver package, then run the script again.

3. **The directory shows `root:root` or permissions `777`**
   - Cause: the assembling script was run with `sudo`.
   - Fix: delete the generated `605_jp721_flash` directory, then run `./605_jp721.sh` as a normal user to re-assemble.

4. **`lsusb` does not show the device**
   - Fix: check that RECOVERY and GND are shorted, the Type-C cable supports data transfer, and the board is powered on. Then reconnect the Type-C cable and run `lsusb` again.

</TabItem>

</Tabs>

## Developer Tools

### Pre-installed Jetpack for fast development and edge AI integration

[Jetson Software](https://developer.nvidia.com/embedded/develop/software) begins with NVIDIA JetPack™ SDK which provides a full development environment and includes CUDA-X accelerated libraries and other NVIDIA technologies to kickstart your development. JetPack includes the Jetson Linux Driver package which provides the Linux kernel, bootloader, NVIDIA drivers, flashing utilities, sample filesystem, and toolchains for the Jetson platform. It also includes security features, over-the-air update capabilities, and much more.

### Computer Vision and embedded machine learning

- [Deepstream](https://developer.nvidia.com/deepstream-sdk) delivers a complete streaming analytics toolkit for AI-based multi-sensor processing and video and image understanding on Jetson.
- [TAO](https://developer.nvidia.com/tao-toolkit), built on TensorFlow and PyTorch, is a low-code version of the NVIDIA TAO framework that accelerates the model training
- [alwaysAI](https://alwaysai.co/blog/getting-started-with-the-jetson-nano-using-alwaysai): build, train, and deploy computer vision applications directly at the edge of reComputer. Get free access to 100+ pre-trained Computer Vision Models and train custom AI models in the cloud in a few clicks via enterprise subscription. Check out our [wiki](https://wiki.seeedstudio.com/alwaysAI-Jetson-Getting-Started/#object-detection-on-pre-loaded-video-file) guide to get started with alwaysAI.
- [edge impulse](https://www.edgeimpulse.com/) : the easiest embedded machine learning pipeline for deploying audio, classification, and object detection applications at the edge with zero dependencies on the cloud.
- [Roboflow](https://blog.roboflow.com/deploy-to-nvidia-jetson/) provides tools to convert raw images into a custom-trained computer vision model of object detection and classification and deploy the model for use in applications. See the https://docs.roboflow.com/inference/nvidia-jetson  for deploying to NVIDIA Jetson with Roboflow.
- [ultralytics yolo](https://github.com/ultralytics/yolov5): use transfer learning to realize few-shot object detection with YOLOv5 which needs only a very few training samples. See our step-by-step [wiki](https://wiki.seeedstudio.com/YOLOv5-Object-Detection-Jetson/) tutorials.
- [Deep Learning](https://deci.ai/blog/jetson-machine-learning-inference/): optimize your models on NVIDIA Jetson Nano. Check [here](https://info.deci.ai/benchmark-optimize-runtime-performance-nvidia-jetson) at Deci of Automatically Benchmark and Optimize Runtime Performance on NVIDIA Jetson Nano and Xavier NX Devices

### Speech AI

- [Riva](https://developer.nvidia.com/riva) is a GPU-accelerated SDK for building Speech AI applications that are customized for your use case and deliver real-time performance.

### Remote Fleet Management

Enable secure OTA and remote device management with [allxon](https://www.allxon.com/). Unlock 90 days free trial with code H4U-NMW-CPK.

### Robot and ROS Development

- NVIDIA Isaac ROS GEMs are hardware-accelerated packages that make it easier for ROS developers to build high-performance solutions on NVIDIA hardware. Learn more about [NVIDIA Isaac](https://developer.nvidia.com/embedded/develop/software).
- [Cogniteam Nimbus](https://www.cogniteam.com/nimbus) is a cloud-based solution that allows developers to manage autonomous robots more effectively. Nimbus platform supports NVIDIA® Jetson™ and ISAAC SDK and GEMs out-of-the-box. Check out our [webinar](https://www.seeedstudio.com/blog/2022/04/21/webinar-connect-your-ros-project-to-the-cloud-with-nimbus/) on connecting your ROS Project to the Cloud with Nimbus.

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
