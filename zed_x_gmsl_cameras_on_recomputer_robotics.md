# Use ZED X-Series GMSL Cameras with reComputer Robotics

URL: https://wiki.seeedstudio.com/zed_x_gmsl_cameras_on_recomputer_robotics/

Seeed Studio × Stereolabs

# ZED X depth vision, ready for reComputer Robotics

Bring robust, long-range GMSL2 stereo vision to compact robots, autonomous machines, and physical AI systems. Seeed Studio's reComputer Robotics platforms combine NVIDIA Jetson compute, robotics-ready I/O, and scalable GMSL connectivity in deployment-friendly hardware.

Jetson Orin & Thor Up to 8 GMSL2 cameras JetPack 6.2 & 7.2 Depth preview in ZED Studio

This guide explains how to use **Stereolabs ZED X-series GMSL2 cameras** with Seeed Studio robotics hardware. Setup instructions are available for **reComputer Robotics J50 Mini**, **J50 (J501)**, **J40 (J401)**, and **J601**.

## Select Your Platform

Choose a platform below. The two tab groups on this page are synchronized, so your selection carries into the corresponding device guide.

**[Tab: J50 Mini]**

![reComputer Robotics J50 Mini](https://files.seeedstudio.com/wiki/recomputer_mini_j501_wifi_module_installation/reComputer-Mini-J501_WiFi_installation_picture_08.png)
● Guide available

### reComputer Robotics J50 Mini

A compact AGX Orin robotics computer with a GMSL2 expansion architecture for up to eight cameras—well suited to humanoids, AMRs, and space-constrained multi-camera systems.
Open setup ↓ [View product ↗](https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html)

**[Tab: J50]**

![reComputer Robotics J50](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg)
● Guide available

### reComputer Robotics J50

A high-I/O AGX Orin platform for demanding robotics workloads, combining 10GbE, multiple CAN interfaces, flexible storage, and expansion for up to eight GMSL2 cameras.
Open setup ↓ [View product ↗](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html)

**[Tab: J40]**

![reComputer Robotics J40](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-114110310-recomputer-robotics_2.jpg)
● Guide available

### reComputer Robotics J40

A balanced Orin Nano/NX robotics computer with rich sensor I/O and optional four-camera GMSL2 expansion for autonomous robots and real-time edge perception.
Open setup ↓ [View product ↗](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)

**[Tab: J601]**

![Robotics J601 carrier board](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_01.jpg)
● Guide available

### Robotics J601 Carrier Board

A Jetson AGX Thor carrier board designed for next-generation physical AI, with high-bandwidth networking, robotics I/O, and expansion for up to eight GMSL2 cameras.
View setup guide ↓ [View product ↗](https://www.seeedstudio.com/reComputer-J601-Carrier-Board-for-Jetson-AGX-Thor-p-6937.html)

## Device-Specific Setup

 **01 · Connect** Power off and attach the ZED X GMSL camera.
**02 · Enable** Flash the latest BSP, or install a matching DEB where available.
**03 · Install** Install the ZED SDK that matches your L4T release.
**04 · Validate** Launch ZED Studio and inspect the depth stream.

**[Tab: J50 Mini]**

### reComputer Robotics J50 Mini

#### What You Need

- reComputer Robotics J50 Mini with the GMSL extension board
- A supported ZED X-series GMSL2 camera
- A compatible GMSL2 Fakra/Mini-Fakra cable or harness
- JetPack 6.2.x or JetPack 7.2
- Internet access, a display, keyboard, and mouse for ZED Studio

> **INFO**: This guide covers the Seeed platform driver and ZED SDK setup. Camera model support can depend on the installed ZED SDK version. Use the latest ZED SDK compatible with your JetPack/L4T release.

#### 1. Connect the Camera

1. Shut down the reComputer completely.
2. Disconnect the DC power input.
3. Connect the ZED X camera to a GMSL2 port using the compatible cable or harness. Make sure the connector is fully seated and locked.
4. Reconnect power and boot the device.

> **WARNING**: Do not hot-plug the GMSL camera. Always remove power before connecting or disconnecting the camera or GMSL harness.

#### 2. Enable ZED X GMSL Support

Choose **one** of the following paths. Flashing the latest BSP is recommended for a clean deployment; installing the DEB is faster when you want to keep an existing system.

**[Tab: Option 1 · Flash latest BSP]**

Check the BSP build information already installed on the device:

```bash
cat /etc/nv_tegra_release
```

Look for the `DATE` field. If the BSP was built on **September 24, 2026 or later**, ZED X GMSL support is already included and you can continue to the ZED SDK installation.

If the build is older, flash the latest **JetPack 7.2 / L4T 39.2.0** image dated **September 24, 2026** by following the steps below. The two module variants use different images, so select the tab that matches the Jetson module installed in your J50 Mini.

> **WARNING**: Flashing rewrites the target storage. Back up application data, configuration files, and credentials before you begin.

##### Prepare the Host and Download the Image

Prepare a physical Ubuntu 20.04, 22.04, or 24.04 host computer, a USB Type-C data cable, and the J50 Mini with its NVMe SSD installed. Download the image that matches your module directly to the Ubuntu host:

**[Tab: AGX Orin 64GB]**

[Download 64GB BSP ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBTfK_OM_cXTprx9CJvpzjLATc_KYF8KOz3UWaS6NDewaM)

File name:

```text
mfi_recomputer-mini-agx-orin-64g-j501-7.2.0-39.2.0-2026-09-24.tar.gz
```

**[Tab: AGX Orin 32GB]**

[Download 32GB BSP ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBEAer-QKz0RL-69rOS52hEAXG8A8WVmcr-1AQI8zcVu3o)

File name:

```text
mfi_recomputer-mini-agx-orin-32g-j501-7.2.0-39.2.0-2026-09-24.tar.gz
```

> **TIP**: If you want to keep an existing JetPack 6.2.x installation, use **Option 2 · Install DEB** instead of flashing this JetPack 7.2 image.

##### Enter Force Recovery Mode

1. Shut down the J50 Mini and disconnect its power.
2. Press and hold the **REC** button.

![REC button on reComputer Robotics J50 Mini](https://files.seeedstudio.com/wiki/recomputer-j501-mini/reset.png)

1. Connect the power cable, then release the **REC** button.
2. Connect the J50 Mini to the Ubuntu host with a USB Type-C data cable through the flashing port shown below.

![USB Type-C flashing port on reComputer Robotics J50 Mini](https://files.seeedstudio.com/wiki/recomputer-j501-mini/flash-port.png)

1. On the Ubuntu host, verify recovery mode:

```bash
lsusb
```

The output should include the USB ID for your module:

| Jetson module | Expected output |
| --- | --- |
| AGX Orin 64GB | `0955:7023 NVidia Corp.` |
| AGX Orin 32GB | `0955:7223 NVidia Corp.` |

![Jetson device detected in force recovery mode with lsusb](https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png)

##### Extract and Flash the Image

Run the commands for the module you selected. If your browser saved the file elsewhere, replace `~/Downloads` with the actual download directory.

**[Tab: AGX Orin 64GB]**

```bash
cd ~/Downloads
sudo tar xpf mfi_recomputer-mini-agx-orin-64g-j501-7.2.0-39.2.0-2026-09-24.tar.gz
cd mfi_recomputer-mini-agx-orin-64g-j501-7.2.0-39.2.0-2026-09-24
sudo ./tools/kernel_flash/l4t_initrd_flash.sh \
  --flash-only --massflash 1 --network usb0 --showlogs
```

**[Tab: AGX Orin 32GB]**

```bash
cd ~/Downloads
sudo tar xpf mfi_recomputer-mini-agx-orin-32g-j501-7.2.0-39.2.0-2026-09-24.tar.gz
cd mfi_recomputer-mini-agx-orin-32g-j501-7.2.0-39.2.0-2026-09-24
sudo ./tools/kernel_flash/l4t_initrd_flash.sh \
  --flash-only --massflash 1 --network usb0 --showlogs
```

The flashing process normally takes several minutes. The following message indicates that it completed successfully:

![Jetson flashing completed successfully](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

After flashing, disconnect the USB cable, power-cycle the J50 Mini, and complete the Ubuntu initial setup. ZED X GMSL support is already included in this BSP, so continue directly to **3. Install the ZED SDK**.

**[Tab: Option 2 · Install DEB]**

First, identify the installed Jetson Linux release:

```bash
cat /etc/nv_tegra_release
```

Use only the package that matches the reported L4T release. Do not install both packages.

The command below matches the driver filename for this board and L4T release. If your download directory contains multiple matching versions, replace the wildcard with the exact filename you downloaded.

**[Tab: JetPack 6.2.1]**

For **JetPack 6.2.1 / L4T 36.4.4**, download the package below:

[Download JetPack 6.2.1 DEB ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDiTcOof34oQIcDztCDVYWhAQtzFOKxlIbx1s8CvJdVJMQ?e=Q8IpLU)

Install it with APT, then reboot:

```bash
cd ~/Downloads
sudo apt update
sudo apt install ./stereolabs-zedx-j501-mini_*-L4T36.4.4_arm64.deb
sudo reboot
```

**[Tab: JetPack 7.2]**

For **JetPack 7.2 / L4T 39.2.0**, download the package below:

[Download JetPack 7.2 DEB ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAoefQUD__CR7EvXRd2rgUTAexAh6U9-FjEO2xt85bK7HE?e=Ch6rKe)

Install it with APT, then reboot:

```bash
cd ~/Downloads
sudo apt update
sudo apt install ./stereolabs-zedx-j501-mini_*-L4T39.2.0_arm64.deb
sudo reboot
```

After rebooting, confirm that the package is installed:

```bash
dpkg -l | grep stereolabs-zedx
```

#### 3. Install the ZED SDK

Go to the [Stereolabs ZED SDK download page](https://www.stereolabs.com/developers/release/) and select the NVIDIA Jetson installer that matches the release reported by `cat /etc/nv_tegra_release`:

| Installed system | Select on the ZED SDK page |
| --- | --- |
| JetPack 6.2.x / L4T 36.4.x | ZED SDK for JetPack 6.1 and 6.2 (L4T 36.4) |
| JetPack 7.2 / L4T 39.2 | ZED SDK for JetPack 7.2 (L4T 39.2) |

Install `zstd`, make the downloaded installer executable, and run it. Replace the placeholder below with the actual downloaded filename.

```bash
sudo apt update
sudo apt install -y zstd
cd ~/Downloads
chmod +x ZED_SDK_Tegra_L4T<release>_v<version>.zstd.run
./ZED_SDK_Tegra_L4T<release>_v<version>.zstd.run
```

Follow the installer prompts and keep the ZED tools selected. Reboot after the installation finishes:

```bash
sudo reboot
```

> **TIP**: The L4T version in the ZED SDK installer name must match the L4T release on the reComputer. A mismatched SDK or camera DEB can prevent the camera from being detected.

#### 4. Validate with ZED Studio

Launch ZED Studio from a terminal:

```bash
ZED_Studio
```

You can also start it directly from the SDK installation directory:

```bash
/usr/local/zed/tools/ZED_Studio
```

ZED Studio should detect the connected camera. Open the live view and enable **Depth** to confirm that both the image stream and depth pipeline are working.

**[Tab: JetPack 7.2]**

![ZED Studio showing a ZED X GMSL camera and depth view on JetPack 7.2](https://files.seeedstudio.com/wiki/zed-gmsl/zed-jp72.gif)

ZED X GMSL camera preview and depth visualization on JetPack 7.2

**[Tab: JetPack 6.2]**

![ZED Studio showing a ZED X GMSL camera and depth view on JetPack 6.2](https://files.seeedstudio.com/wiki/zed-gmsl/zed-jp62.gif)

ZED X GMSL camera preview and depth visualization on JetPack 6.2

> **SUCCESS: Expected Result**: The camera appears in ZED Studio, the live image is stable, and the depth view updates in real time. Your reComputer Robotics J50 Mini is now ready for ZED SDK applications, ROS integration, recording, and downstream perception workloads.

**[Tab: J50]**

### reComputer Robotics J50 (J501)

Use this section for **reComputer Robotics J501** with the GMSL extension board and a supported ZED X-series camera. The two setup options are: flash a BSP with ZED X GMSL support, or keep your current system and install the matching driver DEB. See the [J501 hardware and getting started guide](/ai_robotics_recomputer_j501_robotics_getting_started/) for the board layout and complete flashing instructions.

#### 1. Connect the Camera

Shut down the J501 and disconnect DC power. Connect the camera to a GMSL2 port with a compatible Fakra/Mini-Fakra cable, lock the connector, then reconnect power and boot the device.

#### 2. Enable ZED X GMSL Support

Choose **one** option. Flash the BSP for a clean JetPack 7.2 installation; install the DEB to keep an existing supported JetPack 6.2.1 or 7.2 system.

**[Tab: Option 1 · Flash JetPack 7.2 BSP]**

The JetPack 7.2 / L4T 39.2.0 BSP packages below include ZED X GMSL support. Select the image that matches the AGX Orin module installed in the Robotics J501:

| Robotics J501 model | Jetson module | BSP |
| --- | --- | --- |
| J5011 | AGX Orin 32GB | [Download J5011 BSP](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDiT6oqoI86SazEp2f6L1OmAYjtbYa35KL2hYc6PpGajJY) |
| J5012 | AGX Orin 64GB | [Download J5012 BSP](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDAtCdJqu2sT4a8v5k_V0iKAUS5oCpVjlWoALrFl6UjD8Y) |

> **WARNING**: Flashing erases data on the target NVMe SSD. Back up important data before starting, and keep power and USB connected until flashing completes. Use Option 2 if you want to retain the current system.

#### Prepare the Host and J501

Prepare the following equipment:

- reComputer Robotics J501 with the matching AGX Orin module
- NVMe SSD installed in the J501
- Physical Ubuntu host PC running Ubuntu 20.04, 22.04, or 24.04
- USB Type-C data transmission cable
- Display, keyboard, and mouse for the first boot setup

We recommend a physical Ubuntu host instead of a virtual machine. For JetPack 7.2, Ubuntu 24.04 supports flashing and target-side component installation; use Ubuntu 20.04 or 22.04 if you need host development components.

Download the BSP for your J501 module to the Ubuntu host. The archive is large and may take around 60 minutes to download; wait for the download to finish before extracting it.

#### Enter Force Recovery Mode

1. Power off the J501. Connect a USB Type-C data cable between the host PC and the J501 **USB 2.0 DEVICE** port.
2. Use a pin to press and hold the **RECOVERY** button.

![J501 USB DEVICE port and recovery button](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/flash_1.png)

1. While holding RECOVERY, connect the J501 power supply.
2. Release RECOVERY.
3. On the Ubuntu host, run `lsusb` to verify that the J501 entered force recovery mode:

| J501 module | Expected `lsusb` ID |
| --- | --- |
| AGX Orin 32GB (J5011) | `0955:7223 NVidia Corp.` |
| AGX Orin 64GB (J5012) | `0955:7023 NVidia Corp.` |

![AGX Orin module detected in force recovery mode with lsusb](https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png)

If the expected ID does not appear, check that you used the USB DEVICE port and a data-capable cable, then repeat the recovery steps.

#### Extract and Flash the BSP

On the Ubuntu host, extract the downloaded module-specific archive. Replace the placeholder with the exact filename downloaded above:

```bash
cd ~/Downloads
sudo tar xpf <downloaded-J501-BSP>.tar.gz
```

Change into the extracted BSP directory. Use `ls -d mfi_*` to identify its name if needed:

```bash
cd <extracted-J501-BSP-directory>
```

With the J501 still connected in force recovery mode, flash JetPack to the NVMe SSD:

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh \
  --flash-only --massflash 1 --network usb0 --showlogs
```

The flash command usually takes 2–10 minutes. A successful flash ends with the completion message shown below:

![Jetson flashing completed successfully](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

After flashing, disconnect the USB cable and power-cycle the J501. Connect it to a display using a PD-to-HDMI adapter, or use a display that accepts USB-C/PD video directly, then complete the Ubuntu initial configuration:

![Ubuntu initial configuration after flashing the Jetson](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

Complete **System Configuration** as needed. This BSP already includes the Robotics J501 ZED X GMSL driver, so continue directly to **3. Install the ZED SDK**.

**[Tab: Option 2 · Install driver DEB]**

Use this option to retain the existing system. First check the installed Jetson Linux release:

```bash
cat /etc/nv_tegra_release
```

Choose the **Robotics J501** package for the reported L4T release. Do not use the J501 Mini package; the Robotics and Mini carrier boards use different device-tree overlays.

**[Tab: JetPack 6.2.1 / L4T 36.4.4]**

[Download J501 JetPack 6.2.1 DEB ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA91XRGr_wCT5OZ3jgKYfgbAagIoZeL0dEzwDzNzYEw0KI?e=HKuC4U)

```bash
cd ~/Downloads
sudo apt update
sudo apt install ./stereolabs-zedx-j501-robo_*-L4T36.4.4_arm64.deb
sudo reboot
```

**[Tab: JetPack 7.2 / L4T 39.2.0]**

[Download J501 JetPack 7.2 DEB ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCySCIz7F-aTZouAQiOovScAYXvsCA441XucMWPyICsN1Y?e=a4uLG0)

```bash
cd ~/Downloads
sudo apt update
sudo apt install ./stereolabs-zedx-j501-robo_*-L4T39.2.0_arm64.deb
sudo reboot
```

After rebooting, confirm that the Robotics J501 package is installed:

```bash
dpkg -l | grep stereolabs-zedx-j501-robo
```

#### 3. Install the ZED SDK

Go to the [Stereolabs ZED SDK download page](https://www.stereolabs.com/developers/release/) and select the NVIDIA Jetson installer that matches the release reported by `cat /etc/nv_tegra_release`:

| Installed system | Select on the ZED SDK page |
| --- | --- |
| JetPack 6.2.x / L4T 36.4.x | ZED SDK for JetPack 6.1 and 6.2 (L4T 36.4) |
| JetPack 7.2 / L4T 39.2 | ZED SDK for JetPack 7.2 (L4T 39.2) |

Install `zstd`, make the downloaded installer executable, and run it. Replace the placeholder below with the actual downloaded filename.

```bash
sudo apt update
sudo apt install -y zstd
cd ~/Downloads
chmod +x ZED_SDK_Tegra_L4T<release>_v<version>.zstd.run
./ZED_SDK_Tegra_L4T<release>_v<version>.zstd.run
```

Follow the installer prompts and keep the ZED tools selected. Reboot after the installation finishes:

```bash
sudo reboot
```

> **TIP**: The L4T version in the ZED SDK installer name must match the L4T release on the reComputer. A mismatched SDK or camera DEB can prevent the camera from being detected.

#### 4. Validate with ZED Studio

Launch ZED Studio from a terminal:

```bash
ZED_Studio
```

You can also start it directly from the SDK installation directory:

```bash
/usr/local/zed/tools/ZED_Studio
```

ZED Studio should detect the connected camera. Open the live view and enable **Depth** to confirm that both the image stream and depth pipeline are working.

**[Tab: J40]**

### reComputer Robotics J40 (J401)

This section covers Robotics J401 carrier boards with **J3010 / J3011 (Orin Nano)** or **J4011 / J4012 (Orin NX)** modules and the GMSL extension board. Use a supported ZED X-series GMSL2 camera and a compatible Fakra/Mini-Fakra cable. The [Robotics J401 carrier board guide](/recomputer_jetson_robotics_j401_getting_started/) provides the board layout and interface details.

#### 1. Connect the Camera

1. Shut down the reComputer and disconnect DC power.
2. Connect the ZED X camera to a GMSL2 port on the extension board. Fully seat and lock the connector.
3. Reconnect power and boot the device.

> **WARNING**: Power off before connecting or disconnecting the GMSL camera or harness.

#### 2. Enable ZED X GMSL Support

Choose **one** option: flash a BSP with the ZED X GMSL driver included, or install the matching DEB to keep the existing system.

**[Tab: Option 1 · Flash Robotics J401 BSP]**

##### Prepare the Host and Hardware

Prepare the following equipment:

- Robotics J401 carrier board with an Orin Nano 4GB/8GB or Orin NX 8GB/16GB module and active cooling
- NVMe M.2 2280 SSD installed in the board
- Ubuntu host PC and a USB Type-C data transmission cable
- Power supply, display, keyboard, and mouse for the first boot setup

Use a physical Ubuntu host. Select its Ubuntu version according to the JetPack version in the downloaded BSP:

| BSP JetPack version | Ubuntu 20.04 host | Ubuntu 22.04 host | Ubuntu 24.04 host |
| --- | --- | --- | --- |
| JetPack 6.x | Supported | Supported | — |
| JetPack 7.2 | Supported | Supported | Supported for flashing and target-side component installation |

For JetPack 7.2 host development components, use Ubuntu 20.04 or 22.04.

> **WARNING**: Flashing erases the target NVMe SSD. Back up your data before continuing and keep power and USB connected until flashing finishes. Use Option 2 to retain your current system.

##### Download the BSP for Your Module

Download the matching archive directly to the Ubuntu host. **All four BSPs below include the ZED X GMSL driver.** Choose the package for the installed module:

| Robotics model | Jetson module | BSP with ZED X GMSL support |
| --- | --- | --- |
| J3010 | Orin Nano 4GB | [Download J3010 BSP](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA-2O74DXkSTp_gVyfbPTQsAW9Hi0l1j6KD1bFuKczJ5ic?e=AMqob0) |
| J3011 | Orin Nano 8GB | [Download J3011 BSP](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQChCUynXPIQRanM6qJwgo4EAQUDEK76QzCxHlNPcI8cduI?e=fFkHPb) |
| J4011 | Orin NX 8GB | [Download J4011 BSP](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAcbCDN78XVR4tfWz6ci3LaAX9WAkRF0jdGru20rhITq40?e=BqDdbz) |
| J4012 | Orin NX 16GB | [Download J4012 BSP](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBWcZ484WLCQo7dVS9cZ1dkAaVzbZ88LyW6YhvqMW5bmVQ?e=4g2yVg) |

The archives are large and may take around 60 minutes to download. Wait for the download to finish before extracting the file.

##### Enter Force Recovery Mode

1. Shut down the J401 and disconnect its power.
2. Set the board's switch to **RESET**, as shown below.

![Robotics J401 switch set to RESET for force recovery mode](https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg)

1. Connect the power cable to power up the board.
2. Connect the board's **USB 2.0 Type-C device/debug port** to the Ubuntu host with a data cable.
3. On the Ubuntu host, open a terminal and run:

```bash
lsusb
```

Confirm that the output includes the ID matching the installed module:

| Robotics model | Jetson module | Expected recovery USB ID |
| --- | --- | --- |
| J3010 | Orin Nano 4GB | `0955:7623 NVidia Corp.` |
| J3011 | Orin Nano 8GB | `0955:7523 NVidia Corp.` |
| J4011 | Orin NX 8GB | `0955:7423 NVidia Corp.` |
| J4012 | Orin NX 16GB | `0955:7323 NVidia Corp.` |

The example below shows an Orin Nano 8GB module:

![Orin Nano 8GB detected in recovery mode with USB ID 0955:7523](https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png)

If the expected ID is missing, check the switch position, USB port, and data cable, then repeat the recovery steps.

##### Extract and Flash the BSP

On the Ubuntu host, go to the download directory and extract the archive. Replace the placeholder with the full filename downloaded for your module:

```bash
cd ~/Downloads
sudo tar xpf <downloaded-J401-BSP>.tar.gz
```

Enter the extracted BSP directory. Use `ls -d mfi_*` to identify the directory if needed:

```bash
cd <extracted-J401-BSP-directory>
```

With the board still connected in force recovery mode, flash JetPack to the NVMe SSD:

```bash
sudo ./tools/kernel_flash/l4t_initrd_flash.sh \
  --flash-only --massflash 1 --network usb0 --showlogs
```

The flash command normally takes **2–10 minutes**. Wait for the successful completion message shown below:

![Jetson flashing completed successfully](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

##### Complete the First Boot Setup

After flashing succeeds, disconnect the USB data cable and power off the board. Return the switch from RESET to its normal operating position, then power on the board.

Connect a display through the USB-C DisplayPort output using a compatible USB-C/DP-to-HDMI adapter, or connect directly to a display that supports USB-C video. Complete the Ubuntu **System Configuration**, including your user account and regional settings:

![Ubuntu initial system configuration after flashing Robotics J401](https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png)

The BSP already includes the ZED X GMSL driver. Continue to **3. Install the ZED SDK**.

**[Tab: Option 2 · Install driver DEB]**

Use this option to keep the existing system. On the reComputer, check the installed Jetson Linux release:

```bash
cat /etc/nv_tegra_release
```

Download the Robotics J401 package for the installed JetPack version. Check the downloaded package's L4T version against the system release before installing it. Replace the filename placeholder in the commands with the exact downloaded filename.

**[Tab: JetPack 6.2]**

[Download J401 JetPack 6.2 DEB ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDXWxvhCDeiQIagwSY9_l_hAY8lWTwaa1m--Y1g47jbMQc?e=5Auu8A)

```bash
cd ~/Downloads
sudo apt update
sudo apt install ./<downloaded-J401-driver>.deb
sudo reboot
```

**[Tab: JetPack 7.2 / L4T 39.2.0]**

[Download J401 JetPack 7.2 DEB ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBBSCaFHDslQKGLj1GH__n4AceAFrLcGFn3ECFQs_zv4Gg?e=GdCXWH)

```bash
cd ~/Downloads
sudo apt update
sudo apt install ./<downloaded-J401-driver>.deb
sudo reboot
```

After rebooting, confirm that the ZED driver is installed:

```bash
dpkg -l | grep stereolabs-zedx
```

Continue to **3. Install the ZED SDK**.

#### 3. Install the ZED SDK

Check `cat /etc/nv_tegra_release`, then download the matching NVIDIA Jetson installer from the [Stereolabs ZED SDK download page](https://www.stereolabs.com/developers/release/):

| Installed system | ZED SDK build |
| --- | --- |
| JetPack 6.2 / L4T 36.4.x | ZED SDK for JetPack 6.1 and 6.2 (L4T 36.4) |
| JetPack 7.2 / L4T 39.2 | ZED SDK for JetPack 7.2 (L4T 39.2) |

Install `zstd`, make the installer executable, and run it. Replace the installer placeholder with the downloaded filename:

```bash
sudo apt update
sudo apt install -y zstd
cd ~/Downloads
chmod +x ZED_SDK_Tegra_L4T<release>_v<version>.zstd.run
./ZED_SDK_Tegra_L4T<release>_v<version>.zstd.run
```

Follow the installer prompts and keep the ZED tools selected. Reboot when installation completes:

```bash
sudo reboot
```

#### 4. Validate with ZED Studio

On the reComputer desktop, launch ZED Studio:

```bash
/usr/local/zed/tools/ZED_Studio
```

Confirm that the connected camera is detected, open its live view, and enable **Depth**. A stable image and a depth view that updates in real time confirm that the Robotics J401 ZED X GMSL setup is working.

**[Tab: J601]**

### reComputer Robotics J601

Use this section for the **J6015 with AGX Thor T5000** or **J6014 with AGX Thor T4000**. Flash the matching **JetPack 7.2 / L4T 39.2.0** BSP, then install the ZED SDK and validate the camera. See the [J601 getting started guide](/jetson/recomputer_robotics_j601/getting_started/) for the complete board setup and software flashing workflow.

#### What You Need

- J601 carrier board with an AGX Thor T5000 or T4000 module and suitable cooling
- GMSL expansion board, a supported ZED X-series GMSL2 camera, and a compatible Fakra/Mini-Fakra cable or harness
- NVMe M.2 2280 SSD installed in the Key M slot
- 19–48 V DC power supply connected through XT30
- Physical Ubuntu 22.04 or 24.04 host PC with at least 220 GB of free storage
- USB Type-C data cable
- Internet access, an HDMI display, keyboard, and mouse for first boot and ZED Studio

#### 1. Connect the Camera

1. Shut down the J601 and disconnect the DC power input.
2. Connect the GMSL expansion board to the camera expansion header on the carrier board.
3. Connect the ZED X camera to the expansion board using the compatible GMSL2 cable or harness. Fully seat and lock the connectors.

![J601 GMSL expansion board and camera connections](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/GMSL_connect.png)

> **WARNING**: Do not hot-plug the GMSL camera. Always remove power before connecting or disconnecting the camera or GMSL harness.

See [J601 Hardware & I/O — GMSL](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gmsl) for the expansion-board wiring.

#### 2. Flash the JetPack 7.2 BSP

The module-specific BSP packages below are dated **November 20, 2026**. Use the image for the installed Thor module to set up ZED X GMSL support.

> **WARNING**: Flashing erases data on the target NVMe SSD. Back up important data before starting, and keep power and USB connected until flashing completes.

##### Download and Verify the BSP

Download the matching archive to the Ubuntu host. Wait for the download to finish before extracting it. Run `sha256sum` and compare the full result with the checksum shown for your module.

**[Tab: AGX Thor T5000 (J6015)]**

[Download J6015 BSP ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDYMOUFinK_QZYbge1V0xF-AZG0-7Ny1mrfgxAEqBWVhsc?e=upvrXo)

```bash
cd ~/Downloads
sha256sum mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
```

Expected SHA256:

```text
4c8a5832dcaf9e12220c3ffd6767142f6240a6f5427f46b1157470cd4f5d0fc1
```

**[Tab: AGX Thor T4000 (J6014)]**

[Download J6014 BSP ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBcPWA50D5YQIFRs0pqO3TfARqWLTP8vojwRHqRRQ3mRFM?e=6giDHc)

```bash
cd ~/Downloads
sha256sum mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
```

Expected SHA256:

```text
c26f82d07c5e21f9907c48aebdd217fbbcfdf45f0c9902f4b648721ec39d8c38
```

##### Enter Force Recovery Mode

1. With the board powered off, connect the host PC to the **USB 3.0 Type-C recovery/flashing port (J4)**. The USB 2.0 Type-C debug port (J3) is a separate connector.
2. Press and hold **RECOVERY**.
3. Connect the 19–48 V DC power supply through XT30.
4. Release **RECOVERY** after two seconds.
5. On the Ubuntu host, check recovery mode:

```bash
lsusb
```

| Configuration | Jetson module | Expected recovery USB ID |
| --- | --- | --- |
| J6015 | AGX Thor T5000 | `0955:7026 NVIDIA Corp.` |
| J6014 | AGX Thor T4000 | `0955:7226 NVIDIA Corp.` |

![J601 USB-C flashing port and recovery button connections](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_03.jpg)
![Ubuntu host detecting J601 in force recovery mode](https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg)

If the expected ID is missing, check the data cable and recovery port, then repeat the recovery sequence before continuing.

##### Extract and Flash the BSP

Run the commands for the module selected above. Replace `~/Downloads` if the archive was saved elsewhere. The module tabs below stay synchronized with the download tabs.

**[Tab: AGX Thor T5000 (J6015)]**

```bash
cd ~/Downloads
sudo tar xpf mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6015
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6015 external
```

**[Tab: AGX Thor T4000 (J6014)]**

```bash
cd ~/Downloads
sudo tar xpf mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6014
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6014 external
```

The flash command usually takes **2–10 minutes**. Wait for the terminal to report a successful flash:

![Example terminal output after successful Jetson flashing](https://files.seeedstudio.com/wiki/reComputer-J4012/4.png)

After flashing succeeds, disconnect the USB data cable, power-cycle the J601, and complete Ubuntu's initial configuration using an HDMI display, keyboard, and mouse. Continue to the ZED SDK installation.

#### 3. Install the ZED SDK

On the J601, confirm the installed L4T release:

```bash
cat /etc/nv_tegra_release
```

Download the **Jetson AGX Thor** installer for **JetPack 7.2 / L4T 39.2** from the [Stereolabs ZED SDK download page](https://www.stereolabs.com/developers/release/). Match both the Thor platform and L4T release when selecting the SDK.

Install `zstd`, make the downloaded installer executable, and run it. Replace the installer placeholder with the actual downloaded filename:

```bash
sudo apt update
sudo apt install -y zstd
cd ~/Downloads
chmod +x <downloaded-ZED-SDK-installer>.zstd.run
./<downloaded-ZED-SDK-installer>.zstd.run
```

Follow the installer prompts and keep the ZED tools selected. Reboot when installation completes:

```bash
sudo reboot
```

#### 4. Validate with ZED Studio

On the J601 desktop, launch ZED Studio:

```bash
/usr/local/zed/tools/ZED_Studio
```

Confirm that the connected camera is detected, open its live view, and enable **Depth**. Check that the image stream is stable and the depth view updates as the scene changes.

## Troubleshooting

- **Camera not detected:** Confirm that the BSP, ZED SDK, and any separately installed driver DEB match the installed L4T release. Then power off and reseat the camera cable.
- **APT reports a package mismatch:** Do not force the installation. Download the package for the L4T version shown by `cat /etc/nv_tegra_release`.
- **ZED Studio does not open:** Confirm that the graphical desktop is running and start `/usr/local/zed/tools/ZED_Studio` from a terminal to see the error output.
- **Image appears but depth is unavailable:** Confirm that you installed the complete ZED SDK with tools and that the selected camera model is supported by that SDK release.
- **Intermittent video:** Power down and verify the Fakra/Mini-Fakra cable, locking position, and supported cable length before testing again.

## Resources

- [Robotics J501 Mini carrier board hardware and getting started](/recomputer_j501_mini_getting_started/)
- [Robotics J501 hardware and flashing guide](/ai_robotics_recomputer_j501_robotics_getting_started/)
- [Robotics J401 carrier board hardware and flashing guide](/recomputer_jetson_robotics_j401_getting_started/)
- [Robotics J601 hardware and flashing guide](/jetson/recomputer_robotics_j601/getting_started/)
- [Stereolabs ZED SDK downloads](https://www.stereolabs.com/developers/release/)
- [Stereolabs ZED SDK documentation](https://docs.stereolabs.com/docs/development/zed-sdk)
- [Stereolabs ZED Studio documentation](https://www.stereolabs.com/docs/development/zed-tools/zed-studio)

## Tech Support & Product Discussion

Thank you for choosing Seeed Studio products! If you encounter an issue while integrating a ZED X camera, include your reComputer model, the full output of `cat /etc/nv_tegra_release`, the BSP archive name or installed driver DEB filename, and the ZED SDK version when requesting support.
