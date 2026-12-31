# Flash BSP with Jetpack to Selected Jetson

URL: https://wiki.seeedstudio.com/flash/jetpack_to_selected_product/

# ⚡ Flash Jetson Linux

Streamlined flashing process for all Seeed Studio Jetson devices. Select your product and follow the guided steps below.

## 🎯 Select Your Device

## 🚀 Choose Your Jetson Device

Select your device and the Linux version you want to flash

![reComputer Super J4012 (Orin NX 16GB)](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/2/-/2-114110311-recomputer-super-j3010_1.jpg) Preview

reComputer Super J4012 (Orin NX 16GB)

R36.4.3 (JetPack 6.2🚀)

**Hardware Interface**
Check here for carrier board interface usage: [interface usage](https://wiki.seeedstudio.com/recomputer_jetson_super_hardware_interfaces_usage/)

🚀 JetPack 6.2 with MAXN Super Mode

Enhanced performance configurations now available for Orin Nano and Orin NX modules. [Learn more](https://developer.nvidia.com/blog/nvidia-jetpack-6-2-brings-super-mode-to-nvidia-jetson-orin-nano-and-jetson-orin-nx-modules/)

[📋 BSP Release Note ↗](https://seeedstudio88-my.sharepoint.com/:w:/r/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/_layouts/15/Doc.aspx?sourcedoc=%7B152BF560-D35A-4895-86B9-26D71EF7F578%7D&file=Jetson%20BSP%20release%20note.docx&action=default&mobileredirect=true&DefaultItemOpen=1) [📋 View Device Compatibility ↗](https://seeedstudio88-my.sharepoint.com/:x:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/EX8k1puq5J1IgMZKYYdmuqgB_EtGjxSB7_-hRjUGjTa0dQ?e=1QSozj)

## 📥 Download

Link

[OneDrive1](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAdI1ka4kNkRb8wipNloxXOAUAyCwTYci47z_eLpjvh1iQ?e=9YQ5nm) latest
[OneDrive2](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQDiIPJNqLGRQLj8zpXDvhbSAZZ3IMirDRAU3ffgFatY5t4) stable

File

latest mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2026-02-05.tar.gz
stable mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2025-05-22.tar.gz

SHA256

latest 51f816d57dedd6e2305acd0ae8e0ffdc19aec7319e351b7a70489f7eab8d69c6
stable TBD

## 🔐 Verify SHA256 (Optional)

To verify the SHA256 hash of the downloaded file, run in terminal:

```bash
sha256sum mfi_xxxx.tar.gz
# For example:
# sha256sum mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2026-02-05.tar.gz
```

If the resulting hash matches the SHA256 hash provided in the wiki, it confirms that the firmware you downloaded is complete and intact.

## 🛠️ Prepare Requirements

- Ubuntu Host Computer
- reComputer Super J4012 / J4011 / J3010 or J3011
- USB Type-C data transmission cable

**Host Recommendation**
We recommend that you use physical Ubuntu host devices instead of virtual machines.
Please refer to the table below to prepare the host machine.

| JetPack Version | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) | Ubuntu Version (Host Computer) |
| --- | --- | --- | --- | --- |
| JetPack Version | 18.04 | 20.04 | 22.04 | 24.04 |
| JetPack 6.x |  | ✅ | ✅ |  |
| JetPack 7.2 |  | ✅ | ✅ | ✅ |

For JetPack 7.2, Ubuntu 24.04 is supported for flashing and target-side component installation only. Use Ubuntu 20.04 or 22.04 if you need host development components.

## 🔄 Enter Recovery Mode

 Before we can move on to the next step, we need to make sure that the board is in force recovery mode.
Click the "step-by-step" to see how to enter recovery mode.

<details>
<summary>Step-by-Step</summary>

- **Step 1.** Switch the switch to the RESET mode.

![Switch to RESET](https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/flash.jpg)

- **Step 2.** Power up the carrier board by connecting the power cable.
- **Step 3.** Connect the board to the Ubuntu host PC with a USB Type-C data transmission cable.
- **Step 4.** On the Linux host PC, open a Terminal window and enter the command lsusb. If the returned content has one of the following outputs according to the Jetson SoM you use, then the board is in force recovery mode.

</details>

If the device is not detected, try the following:

- Reconnect the USB cable.
- Use a different USB port (preferably USB 2.0).
- Ensure the device is in recovery mode (press and hold Recovery + Reset).

After the device enters recovery mode, open a Terminal and run on the Linux host PC:

```bash
lsusb
```

If the output includes one of the following IDs, the board is in force recovery mode:

- For Orin NX 16GB: `0955:7323` NVidia Corp
- For Orin NX 8GB: `0955:7423` NVidia Corp
- For Orin Nano 8GB: `0955:7523` NVidia Corp
- For Orin Nano 4GB: `0955:7623` NVidia Corp

The below image is for Orin Nano 8GB:

![lsusb result](https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png)

## 📦 Install Dependencies

**Install the required flash dependencies on your Host PC:**

```bash
sudo apt-get update && \
sudo apt-get install -y abootimg \
                        binfmt-support \
                        binutils \
                        cpp \
                        device-tree-compiler \
                        dosfstools \
                        lbzip2 \
                        libxml2-utils \
                        nfs-kernel-server \
                        python3-yaml \
                        qemu-user-static \
                        sshpass \
                        udev \
                        uuid-runtime \
                        whois \
                        openssl \
                        cpio \
                        rsync \
                        zstd
```

##### Ubuntu 18.04 and below

```bash
sudo apt-get install -y liblz4-tool
```

##### Ubuntu 20.04 / 22.04 and above

```bash
sudo apt-get install -y lz4
```

## 🚀 Extract and Flash

**Step 1:** Extract the downloaded image file on the Ubuntu host PC:

```bash
cd <path-to-image>
sudo tar xpf  mfi_xxxx.tar.gz
# For example:
# sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2026-02-05.tar.gz
```

**Step 2:** Execute the following command to flash JetPack system to the NVMe SSD:

```bash
cd mfi_xxxx
# For example:
# cd mfi_recomputer-orin-super-j401
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

You will see the following output if the flashing process is successful:

![You will see the following output if the flashing process is successful:](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)
The flash command may run for 2–10 minutes.

**Step 3:** Connect the Jetson to a display using the connector on the board (HDMI or Type-C, depending on your carrier board) and finish the initial configuration setup:

![Jetson first boot configuration](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)
Please complete the System Configuration according to your needs.

**Step 4 (Optional):** Install Nvidia Jetpack SDK

Please open the terminal on the Jetson device and execute the following commands:

```bash
sudo apt update
sudo apt install nvidia-jetpack
```

## 📚 Resources & Examples

### 🚀 Getting Started

Complete beginner's guide to Jetson development with practical examples and tutorials.

[Jetson-for-Beginners ↗](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners)

### 💡 Code Examples

Ready-to-use code examples for AI, computer vision, and robotics applications.

[Jetson-examples ↗](https://github.com/Seeed-Projects/jetson-examples)

### 🔧 Source Code

Access Seeed's customized Linux for Tegra (L4T) source code and modifications.

[Seeed's L4T Source ↗](https://github.com/Seeed-Studio/Linux_for_Tegra)

## 🤝 Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
