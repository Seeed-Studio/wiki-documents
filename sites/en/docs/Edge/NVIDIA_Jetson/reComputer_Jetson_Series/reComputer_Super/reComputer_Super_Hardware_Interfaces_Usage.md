---
description: 'reComputer Super interfaces: CSI, USB, M.2 Key M and E, Mini PCIe, RTC, Ethernet, LED, fan and CAN. Pinouts, wiring and tested commands.'
title: reComputer Super Hardware and Interfaces Usage
keywords:
  - reComputer Super
  - Interfaces Usage
  - Jetson
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_hardware_interfaces_usage
last_update:
  date: 11/06/2026
  author: Zibo
createdAt: '2025-05-29'
updatedAt: '2026-11-09'
url: https://wiki.seeedstudio.com/recomputer_jetson_super_hardware_interfaces_usage/
---

<div align="center">
  <img alt="reComputer Super, bare carrier board beside the assembled unit showing the front ports" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super.png"/>  
</div>

The reComputer Super brings out four MIPI CSI camera ports, USB 3.2 and USB 2.0 Type-C, M.2 Key M and Key E, Mini PCIe, RTC, CAN, Ethernet and a 40-pin extension header. Each section below wires one interface and gives the command or check that confirms it works.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
</a></div>

## CSI Camera

The reComputer Super supports standard 4 MIPI CSI cameras for image and video capture. Please follow the steps below to connect and test your camera.

### Hardware Connection

<div align="center">
  <img alt="MIPI CSI camera ribbon connected to the CSI slot inside the reComputer Super enclosure" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/sci.jpg"/>  
</div>

**Step1.** Power off the reComputer Super and open its back cover.

**Step2.** Connect the MIPI CSI camera to the appropriate CSI port on the reComputer Super board.

**Step3.** Secure the camera and ensure the connection is firm.

### Usage Instruction

:::note
Before using the CSI camera, please ensure you have installed a JetPack version with the necessary camera drivers.
:::

:::info
**Version scope:** the commands below follow the JetPack 6.x layout of the camera and GPIO tools. NVIDIA changed parts of the camera stack in later releases, so on JetPack 7.2 confirm `nvgstcapture-1.0` is installed before running it — if the binary is absent, drive the sensor with `gst-launch-1.0` and `nvarguscamerasrc` instead.
:::

**Step1.** Check if the camera is recognized by the system:

```bash
ls /dev/video*
```

**Step2.** (Optional) Install video utilities if not already present:

```bash
sudo apt install v4l-utils
```

**Step3.** Start the camera and display the video stream using the following command:

```bash
nvgstcapture-1.0 --sensor-id=0
```

:::info
Change `--sensor-id` to the appropriate value if you have multiple cameras.
:::

<div align="center">
  <img alt="CSI camera preview window on the reComputer Super desktop" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/csi.png"/>
</div>

### CSI configuration for developers

The reference below is the **Seeed JetPack 6.2 / L4T 36.4.3** BSP with `recomputer-orin-super-j401.conf`. The connector mapping also agrees with the Super J401 v1.0 schematic and the JetPack 7.2 / L4T R39.2.0 observations in [Linux_for_Tegra issue #62](https://github.com/Seeed-Studio/Linux_for_Tegra/issues/62). Build overlays from the sources for your installed BSP; this does not imply that a 36.4.3 DTBO can be reused on JetPack 7.2.

#### Board configuration and source files

Paths below are relative to `Linux_for_Tegra/` in the extracted Seeed BSP:

| Item | File or setting |
| --- | --- |
| Flash target | `recomputer-orin-super-j401.conf` (target name: `recomputer-orin-super-j401`) |
| Base DTB example, Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer-super.dtb` |
| Default camera overlay | `tegra234-p3767-camera-p3768-imx219-quad-seeed.dtbo` in `OVERLAY_DTB_FILE` |
| Board DTS | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-super-common.dts` |
| Camera overlay source | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-quad-seeed.dts` |

The `.conf` sources `p3768-0000-p3767-0000-a0.conf`, selects the Super `DTB_FILE` for the module SKU, and sets `TBCDTB_FILE` accordingly. It also selects the Super J401 pinmux/pad-voltage files. Use this carrier's target rather than the regular [two-camera J401 target](/J401_carrierboard_Hardware_Interfaces_Usage#csi-configuration-for-developers); choosing a quad camera overlay alone does not select the carrier configuration.

#### Physical connector and CSI mapping

The four 15-pin connectors carry **two CSI data lanes each**: quad means four independent cameras, not four lanes per connector. Connector references come from pages 17–18 of the [Super J401 v1.0 schematic](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf).

| Connector | CSI / DT module | `tegra_sinterface` | `port-index` | `lane_polarity` | PWDN controller / line |
| --- | --- | --- | --- | --- | --- |
| J12 | CSI0 / `module0` | `serial_a` | `0` | `"6"` | Tegra main GPIO `H,6` |
| J9 | CSI1 / `module1` | `serial_b` | `1` | `"6"` | `seeed_io_exp`, offset `4` (`CSI1_PWDN`) |
| J24 | CSI2 / `module2` | `serial_c` | `2` | Not specified | Tegra main GPIO `AC,0` |
| J23 | CSI3 / `module3` | `serial_d` | `3` | Not specified | `seeed_io_exp`, offset `0` (`CSI3_PWDN`) |

Use `num_lanes = "2"` in each sensor mode and `bus-width = <2>` at the sensor, NVCSI input and VI endpoints. The reference sets `lane_polarity = "6"` on A/B; it omits that property on C/D. Do not copy A/B polarity settings to every port.

#### I²C muxes, power control and camera numbering

The default IMX219 sensors all use address `0x10`, isolated by two GPIO-controlled I²C muxes:

| Connector | Sensor node below `/bus@0/` | `devname` in the quad overlay | `devnode` hint |
| --- | --- | --- | --- |
| J12 / CSI0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `imx219 12-0010` | `video3` |
| J9 / CSI1 | `cam_i2cmux2/i2c@0/rbpcv2_imx219_b@10` | `imx219 10-0010` | `video1` |
| J24 / CSI2 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `imx219 11-0010` | `video2` |
| J23 / CSI3 | `cam_i2cmux2/i2c@1/rbpcv2_imx219_d@10` | `imx219 9-0010` | `video0` |

- `cam_i2cmux` uses parent `&cam_i2c` (`i2c@3180000`), selected by `&gpio_aon TEGRA234_AON_GPIO(CC, 3)`.
- `cam_i2cmux2` uses parent `&gen2_i2c` (`i2c@c240000`), selected by `&seeed_io_exp 1` (`CAM_MUX1_SEL`).
- `seeed_io_exp` is `/bus@0/i2c@3160000/io_exp@38`, compatible `nxp,pca9554`, at address `0x38`. Its lines 4 and 0 control CSI1 and CSI3 PWDN. A failure of this expander can affect both the second mux and these sensors.

The reference uses `GPIO_ACTIVE_HIGH` for the mux-select and sensor `reset-gpios` specifiers. For example, this is the **reset property inside the existing CSI1 sensor node**, not a standalone overlay:

```dts
reset-gpios = <&seeed_io_exp 4 GPIO_ACTIVE_HIGH>;
```

Tegra GPIO macros encode controller-relative DT offsets (`H,6` = 62, `AC,0` = 160, AON `CC,3` = 19). They are not Linux `gpiochip` line offsets. Use `gpioinfo` to inspect names/ownership instead of driving sensor lines with those numbers.

:::note
The table's Linux I²C numbers are the quad overlay's expected `devname` values and agree with issue #62; verify them on your running BSP. They are not the mux child indices. The `devnode` strings are hints, not a guarantee of `/dev/videoN` enumeration. Argus `sensor-id` follows camera enumeration (the reference module order is A, B, C, D), and missing sensors can change the available indices. Do not infer an Argus ID from an I²C bus or video-device number.
:::

#### Adapting the quad device tree

The quad overlay contains the four sensor nodes, sensor modes, NVCSI/VI graph and camera modules. For each camera, keep the sensor output ↔ NVCSI input and NVCSI output ↔ VI input `remote-endpoint` links reciprocal. Apply the connector table's `port-index` to the sensor, NVCSI input and VI endpoints; update every `modeN` interface/polarity consistently.

The full layout uses VI and NVCSI `num-channels = <4>` and `tegra-camera-platform/num_csi_lanes = <8>`. Keep `modules/moduleN/drivernode0/sysfs-device-tree` aligned with the sensor path and `devname` aligned with the actual I²C device. When removing a camera from a custom layout, disable its sensor, graph and module entries consistently.

The same source directory provides `tegra234-p3767-camera-p3768-imx477-quad-seeed.dts` and `tegra234-p3767-camera-p3768-imx219-imx477-quad-seeed.dts`. Use the complete matching layout and its sensor mode tables as your starting point. A custom sensor requires a driver, clocks/supplies/reset settings and valid pixel timing as well as the graph. Replace the default IMX219 camera overlay; do not stack competing sensor layouts on the same ports. Preserve HDMI and other system overlays.

#### Build and enable a camera overlay

On the Ubuntu host, install `device-tree-compiler` and `cpp` if needed. From the **root of your matching `Linux_for_Tegra` BSP**, the following compiles the supplied IMX219 overlay without rebuilding the kernel:

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-quad-seeed
BUILD_DIR="$L4T_DIR/camera-overlay-build"
mkdir -p "$BUILD_DIR"

cpp -nostdinc -undef -D__DTS__ -x assembler-with-cpp \
  -I"$NV_SRC/include/platforms" \
  -I"$NV_SRC/include/kernel" \
  -I"$NV_SRC/include/nvidia-oot" \
  -I"$L4T_DIR/source/kernel/kernel-jammy-src/include" \
  "$NV_SRC/overlay/$CAMERA.dts" > "$BUILD_DIR/$CAMERA.pre.dts"
dtc -@ -I dts -O dtb -o "$BUILD_DIR/$CAMERA.dtbo" \
  "$BUILD_DIR/$CAMERA.pre.dts"

# Example for Orin NX 16GB; select the DTB for your module's SKU.
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer-super.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

Inspect `camera-check.dtb` with `dtc -I dtb -O dts` or `fdtget` to verify the composed graph. A successful merge checks DT structure and symbol resolution; it does not validate electrical wiring, sensor timing or streaming. The merged file is a host-side check, not a replacement for all boot-time BSP configuration.

Choose the deployment method that fits your workflow:

- **BSP flashing:** place the built DTBO in `Linux_for_Tegra/kernel/dtb/`, replace the camera filename in the carrier `.conf`'s `OVERLAY_DTB_FILE`, and use the normal flashing procedure for that target. Editing the host `.conf` alone does not change an already flashed device.
- **An installed system:** copy the DTBO to `/boot/` on the Jetson, back up `/boot/extlinux/extlinux.conf`, then select the camera using Jetson-IO:

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

Select **Camera IMX219 Quad Seeed** under the CSI header, save the configuration and reboot. Select the corresponding IMX477 entry when using that layout. For a custom overlay, give `overlay-name` a unique value and retain the appropriate `compatible` and `jetson-header-name` metadata so Jetson-IO can discover it. The source's `Jetson 24pin CSI Connector` string is Jetson-IO metadata; the carrier's physical camera connectors are 15-pin.

**Check the active boot entry.** In the reference BSP, Jetson-IO writes both `FDT` (the matching board DTB) and `OVERLAYS` (the selected DTBO paths) in the same `LABEL` in `/boot/extlinux/extlinux.conf`. When configuring this manually, use an explicit matching `FDT` in that label; an `OVERLAYS` line alone may not be applied. Preserve the existing `LINUX`, `INITRD`, `APPEND` and required non-camera overlays, and keep a known-working boot label for recovery. Merely copying a DTBO into `/boot/` does not enable it. After reboot, verify the live tree below instead of relying on the filename.

#### Verify the running configuration

Run these commands **on the Jetson**. Install `device-tree-compiler`, `i2c-tools` and `v4l-utils` if missing:

```bash
head -n 1 /etc/nv_tegra_release
tr '\0' '\n' < /proc/device-tree/compatible
sudo dtc -I fs -O dts -o /tmp/running-camera.dts /proc/device-tree
grep -nE 'rbpcv2_imx219|tegra_sinterface|lane_polarity|num-channels|num_csi_lanes' \
  /tmp/running-camera.dts

# List adapters without scanning sensor addresses.
i2cdetect -l
for sensor in /sys/bus/i2c/devices/*-0010; do
  [ -e "$sensor" ] || continue
  echo "$sensor"
  readlink -f "$sensor/of_node"
  readlink -f "$sensor/driver"
done

v4l2-ctl --list-devices
for media in /dev/media*; do
  [ -e "$media" ] || continue
  media-ctl -d "$media" -p
done
# Replace video0 with the device identified above.
v4l2-ctl -d /dev/video0 --list-formats-ext
sudo dmesg | grep -Ei 'imx219|imx477|nvcsi|tegra-capture|i2c|pca95'
```

Use the sysfs `of_node` link to map an I²C device back to the mux branch and connector. Match media entities and `/dev/videoN` with `media-ctl` rather than assuming probe order. For IMX477, inspect `*-001a` instead of the IMX219 `*-0010` paths.

With the NVIDIA Argus GStreamer plugin installed, this headless test streams 120 buffers from one enumerated camera and prints the available sensor modes:

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

Repeat with the other available Argus IDs and confirm which physical camera supplies each stream. Select resolution/frame rate from the reported modes when adding caps or a `sensor-mode` setting.

| Symptom | What to check |
| --- | --- |
| Sensor absent on I²C / probe fails | Cable orientation with power off, power rails, PWDN/reset, mux parent/select and the correct sensor driver. A sensor held in power-down may not acknowledge an I²C scan; absence from `i2cdetect` alone does not prove a wiring failure. |
| Sensor probes, but no video device | Enabled sensor/NVCSI/VI nodes, reciprocal endpoint links, matching port indices and lane counts. |
| Video device exists, but Argus cannot open it | `tegra-camera-platform` module paths, `devname` where present, camera enumeration and `journalctl -u nvargus-daemon -b`. |
| Capture times out or produces corrupted frames | Per-mode interface, lane polarity, lane count, sensor clocks/timing and cable integrity. |
| Old camera layout remains after reboot | Selected extlinux `LABEL`, its `FDT`/`OVERLAYS`, and the live device tree. Remove competing camera layouts from the boot configuration. |

---

## USB

The reComputer Super has a total of 4 USB 3.2 ports and 1 USB 2.0 Type-C port for debugging.

### USB 3.2 port

We can enter `watch -n 1 lsusb -tv` in the Jetson terminal to probe the USB ports. Once a USB device is connected, the detailed information about that port will be displayed here.

<div align="center">
  <img alt="watch lsusb output listing the USB devices attached to the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/usb_lsusb.png"/>
</div>

Additionally, you can  test the read and write speed of USB storage devices by using the `dd` command:

- **Read:**

  ```bash
  sudo dd if=/dev/sda of=/dev/null bs=1024M count=5 iflag=direct
  ```

 <div align="center">
  <img alt="dd read test output measuring read speed from a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_read.png"/>
</div>

- **Write:**

  ```bash
  sudo dd if=/dev/zero of=/dev/sda bs=1024M count=5 conv=fdatasync
  ```

<div align="center">
  <img alt="dd write test output measuring write speed to a USB drive" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/usb_w.png"/>
</div>

### USB 2.0 Type-C port

Using this serial port, via the USB C data cable, you can monitor the debugging information of input and output on the PC side.

**Step1.** Switch the switch to the debug mode.

<div align="center">
  <img alt="Debug and flash mode switch on the reComputer Super set to debug mode" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug.jpg"/>
</div>

**Step2.** Connect the PC via a USB data cable, downloaded the [CP210X Driver](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers?tab=downloads) on your PC.

<div align="center">
  <img alt="Silicon Labs CP210x VCP driver download page" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/download_driver.png"/>
</div>

**Step3.** Connect the PC via a USB data cable, extract the downloaded file and install driver on your PC.

<div align="center">
  <img alt="CP210xVCPInstaller_x64.exe selected in the extracted driver folder" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/install_driver.png"/>
</div>

**Step4.** Open Open the Device Manager on your Windows PC and check the COM port number assigned to the reComputer Super. It should appear under "Ports (COM & LPT)" as "Silicon Labs CP210x USB to UART Bridge (COMX)", where X is the COM port number.

<div align="center">
  <img alt="Windows Device Manager showing the CP210x COM port under Ports" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/debug1.png"/>
</div>

**Step5.** Open the serial port tool(Here, we use the MobaXterm tool as an example), create a new session.

<div align="center">
  <img alt="MobaXterm main window with the recent sessions list, including COM3" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png"/>
</div>

**Step6.** Select the Serial tool.

<div align="center">
  <img alt="MobaXterm session type chooser with Serial highlighted" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png"/>
</div>

**Step7.** Select corresponding serial port, set the baud rate to 115200 and click "OK".

<div align="center">
  <img alt="MobaXterm serial settings with the COM port and 115200 baud rate chosen" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/3.png"/>
</div>

**Step8.** Login your reComputer Super with the username and password.

<div align="center">
  <img alt="Serial console logged into the reComputer Super through the debug port" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4.png"/>
</div>

## M.2 Key M

M.2 Key M is an interface designed for high-speed solid-state drives (SSDs), providing ultra-fast data transfer speeds, ideal for high-performance applications.

### Supported SSD are as follows

- [128GB NVMe M.2 PCle Gen3x4 2280 Internal SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 Internal SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 Internal SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 Internal SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 Internal SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### Hardware Connection

<div align="center">
  <img alt="NVMe SSD seated in the M.2 Key M slot on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd.jpg"/>  
</div>

### Usage Instruction

Open the terminal in Jetson device and enter the following command to test the SSD's read and write speed.

```bash
#create a blank test file first
sudo touch /ssd/test
dd if=/dev/zero of=/home/seeed/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img alt="Terminal output of the dd write test measuring NVMe SSD throughput" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/ssd_w.png"/>
</div>

:::danger
Please run `sudo rm /home/seeed/ssd/test` command to delete the cache files after the test is complete.
:::

## M.2 Key E

The M.2 Key E interface is a compact, high-speed data interface designed for wireless communication modules such as Wi-Fi and Bluetooth, used to expand wireless capabilities.

### Hardware Connection

<div align="center">
  <img alt="Wi-Fi module installed in the M.2 Key E slot with the antenna leads attached" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/wifi_c.png"/>
</div>

### Usage Instruction

After installing the Wi-Fi module and powering on the device, we can configure the device's Wi-Fi and Bluetooth settings.

<div align="center">
  <img alt="Ubuntu desktop showing the Wi-Fi and Bluetooth indicators after installing the wireless module" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif"/>
</div>

Of course, we can also check the device's operating status using the following commands.

```bash
ifconfig
```

<div align="center">
  <img alt="ifconfig output listing the wireless interface on the reComputer Super" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/wifi_ifconfig.png"/>
</div>

**Bluetooth:**

  ```bash
  bluetoothctl
  scan on
  ```

<div align="center">
  <img alt="bluetoothctl scan on starting discovery on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/bluetooth.png"/>
</div>

## Mini PCIe

The reComputer super comes with a mini-PCIe for LTE 4G module.

### Hardware Connection

<div align="center">
  <img alt="Quectel EC25 4G module in the Mini PCIe slot with three antenna leads connected" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/mini_p.png"/>
</div>

:::note
If you want to remove the SIM card, push the card in to hit the internal spring so that the SIM will come out of the slot
:::

### Usage Instruction

**Step1.** Install minicom:

```bash
sudo apt update
sudo apt install minicom -y
```

**Step2.** Enter the serial console of the connected 4G module so that we can enter AT commands and interact with the 4G module:

```bash
sudo minicom -D /dev/ttyUSB2 -b 115200
```

**Step3.** Press Ctrl+A and then press E to turn on local echo.

**Step4.** Enter the command "AT" and press enter. If you see the response as "OK", the 4G module is working properly.

<div align="center">
  <img alt="Serial terminal returning OK after the AT command is sent to the 4G module" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/22.jpg"/>
</div>

**Step5.** Enter the command "ATI" to check the module information.

<div align="center">
  <img alt="Serial terminal returning the module information after the ATI command" width ="400" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/23.png"/>
</div>

Using 4G network for internet access

<div align="center">
  <img alt="Network settings showing the 4G connection carrying internet traffic" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/4g2.png"/>
</div>

## RTC

The reComputer Super features RTC interfaces, providing accurate timekeeping even when the system is powered off.

### Hardware Connection

Connect a 3V CR1225 coin cell battery to the RTC socket on the board as shown below. Make sure the **positive (+)** end of the battery is facing upwards.

<div align="center">
  <img alt="CR1225 coin cell installed in the RTC socket on the reComputer Super" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc.jpg"/>
</div>

### Usage Instruction

**Step1.** Connect an RTC battery as mentioned above.

**Step2.** Turn on reComputer Super.

**Step3.** On the Ubuntu Desktop, click the drop-down menu at the top right corner, navigate to `Settings > Date & Time`, connect to a network via an Ethernet cable and select **Automatic Date & Time** to obtain the date/ time automatically.

<div align="center">
  <img alt="Ubuntu Date and Time settings page used to enable automatic time setting" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png"/>
</div>

:::note
If you have not connected to internet via Ethernet, you can manually set the date/ time here.
:::

**Step4.** Open a terminal window, and execute the below command to check the hardware clock time:

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

<div align="center">
  <img alt="Terminal reading the RTC time from the nvvrs-pseq-rtc device" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time1(1).png"/>
</div>

**Step5.** Disconnect the network connection and reboot the device. You will find that the system time has lost power but still functions normally.
<div align="center">
  <img alt="Terminal showing the system time kept by the RTC after the network is disconnected" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/rtc_time2.png"/>
</div>

## Ethernet

There are 2 RJ45 Gigabit Ethernet on reComputer Super supported 10/100/1000M. ETH0 is the native Ethernet port, and the other one ETH1 is converted from PCIe.

<div align="center">
  <img alt="Two RJ45 Gigabit Ethernet ports labelled ETH0 and ETH1 on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth.jpg"/>
</div>

There are 2 LEDs (green and yellow) on each Ethernet port:

- Green LED: ON only when connected to 1000M/10G network.
- Yellow LED: Shows the network activity status.

Test the Ethernet speed:

```bash
iperf3 -c 192.168.254.100 -R
```

:::info
-c `<ip address>` is the server IP address, and -R means reverse mode.
:::

<div align="center">
  <img alt="iperf3 reverse-mode client on the reComputer Super, receiving 942 Mbits/sec" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_a.png"/>
</div>

```bash
iperf3 -c 192.168.254.100
```

<div align="center">
  <img alt="iperf3 client output measuring Gigabit Ethernet throughput on the reComputer Super" width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/eth_p.png"/>
</div>

## LED Indicators

The reComputer Super is equipped with 2 LED indicators (PWR and ACT) to show power status and system activity, allowing users to monitor device operation in real time.

<div align="center">
  <img alt="PWR and ACT LED indicators on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/led.jpg"/>
</div>

## Fan

The reComputer Super is equipped with two types of fan connectors to meet different voltage and cooling needs:

- 1x 4-Pin Fan Connector (5V PWM): Designed for low-voltage, low-power silent fans, this connector supports PWM speed control, allowing intelligent fan speed adjustment based on system temperature to improve energy efficiency and reduce noise.

- 1x 4-Pin Fan Connector (12V PWM): Compatible with standard 12V PWM fans, it also supports precise speed control, making it ideal for high-performance cooling requirements.

### Hardware Connection

<div align="center">
  <img alt="12V and 5V PWM fan connectors on the reComputer Super board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/fan.jpg"/>
</div>

:::note
For more information, please check [here](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control).
:::

**Set fan speed:**

  ```bash
  sudo -i
  echo 100 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
  ```

Additionally, we can manually set the fan speed using the jtop tool.

## CAN

The reComputer Super series provides a CAN interface where the CAN signal is output directly from the SOM at TTL/CMOS levels, which is a non-standard differential signal requiring an external CAN transceiver to connect to a standard CAN bus; it supports CAN FD frame formats, allowing extended data length and higher data rates, making it suitable for industrial automation, robotics, automotive prototyping, and other applications requiring reliable, real-time communication.

### Hardware Connection

Please note the sequence of the connected lines (R OUT ↔ RX, D IN ↔ TX), and then convert them to CAN_L and CAN_H through the CAN bus transceiver.

<div align="center">
  <img alt="CAN TX and RX pins wired to the CAN bus transceiver on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can1.png"/>
</div>

According to the [Datasheet of reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf), connect the CAN heater to the CAN bus transceiver in the corresponding manner, then connect the CAN bus transceiver to the [USB to CAN Analyzer Adapter](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html), and finally connect it to the Jetson for loopback communication testing.

<div align="center">
  <img alt="Datasheet table for the CAN Bus Header listing the TX, RX, GND and 3V3 pins" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_port.png"/>
</div>


<div align="center">
  <img alt="USB-to-CAN analyzer wired to the CAN header on the reComputer Super" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_connect.png"/>
</div>

### Usage Instruction

**Step 1.** Configure and open can0:

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```
**Step 2.** Communication test.
Open a terminal to receive signals.
```bash
candump can0
```

**Step 3.** Open another terminal to send the signal.
```bash
cansend can0 123#abcdabcd
```
<div align="center">
  <img alt="cansend and candump output showing a CAN frame looped back on can0" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/can_loop.png"/>
</div>

## Extension Port

The Extension Port includes a 40-pin extension header and a 12-pin control and UART header, providing versatile connectivity options for peripherals and communication interfaces.

### 40-Pin Extension Header

<div align="center">
  <img alt="40-pin extension header on the reComputer Super carrier board" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40pin3.jpg"/>
</div>

The 40-Pin Extension Header is a versatile expansion interface that provides various functions such as GPIO, I2C, SPI, and UART, making it convenient for connecting sensors, peripherals, or other modules.

The detail of 40-pin header is shown below:

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>Header Pin</th>
  <th>Signal</th>
  <th>BGA Pin</th>
  <th>Default Function</th>
</tr>
</thead>
<tbody>
<tr><td>1</td><td>3.3V</td><td>-</td><td>Main 3.3V Supply</td></tr>
<tr><td>2</td><td>5V</td><td>-</td><td>Main 5V Supply</td></tr>
<tr><td>3</td><td>I2C1_SDA</td><td>PDD.02</td><td>I2C #1 Data</td></tr>
<tr><td>4</td><td>5V</td><td>-</td><td>Main 5V Supply</td></tr>
<tr><td>5</td><td>I2C1_SCL</td><td>PDD.01</td><td>I2C #1 Clock</td></tr>
<tr><td>6</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>7</td><td>GPIO09</td><td>PAC.06</td><td>General Purpose I/O</td></tr>
<tr><td>8</td><td>UART1_TXD</td><td>PR.02</td><td>UART #1 Transmit</td></tr>
<tr><td>9</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>10</td><td>UART1_RXD</td><td>PR.03</td><td>UART #1 Receive</td></tr>
<tr><td>11</td><td>UART1_RTS</td><td>PR.04</td><td>UART #1 Request to Send</td></tr>
<tr><td>12</td><td>I2S0_SCLK</td><td>PH.07</td><td>Audio I2S #0 Clock</td></tr>
<tr><td>13</td><td>SPI1_SCK</td><td>PY.00</td><td>SPI #1 Clock</td></tr>
<tr><td>14</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>15</td><td>GPIO12</td><td>PN.01</td><td>General Purpose I/O</td></tr>
<tr><td>16</td><td>SPI1_CS1</td><td>PY.04</td><td>SPI #1 Chip Select #1</td></tr>
<tr><td>17</td><td>3.3V</td><td>-</td><td>Main 3.3V Supply</td></tr>
<tr><td>18</td><td>SPI1_CS0</td><td>PY.03</td><td>SPI #1 Chip Select #0</td></tr>
<tr><td>19</td><td>SPI0_MOSI</td><td>PZ.05</td><td>SPI #0 Master Out / Slave In</td></tr>
<tr><td>20</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>21</td><td>SPI0_MISO</td><td>PZ.04</td><td>SPI #0 Master In / Slave Out</td></tr>
<tr><td>22</td><td>SPI1_MISO</td><td>PY.01</td><td>SPI #1 Master In / Slave Out</td></tr>
<tr><td>23</td><td>SPI0_SCK</td><td>PZ.03</td><td>SPI #0 Clock</td></tr>
<tr><td>24</td><td>SPI0_CS0</td><td>PZ.06</td><td>SPI #0 Chip Select #0</td></tr>
<tr><td>25</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>26</td><td>SPI0_CS1</td><td>PZ.07</td><td>SPI #0 Chip Select #1</td></tr>
<tr><td>27</td><td>ID_I2C_SDA (I2C0_SDA)</td><td>PDD.00</td><td>I2C #0 Data</td></tr>
<tr><td>28</td><td>ID_I2C_SCL (I2C0_SCL)</td><td>PCC.07</td><td>I2C #0 Clock</td></tr>
<tr><td>29</td><td>GPIO01</td><td>PQ.05</td><td>General Purpose I/O</td></tr>
<tr><td>30</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>31</td><td>GPIO11</td><td>PQ.06</td><td>General Purpose I/O</td></tr>
<tr><td>32</td><td>GPIO07</td><td>PG.06</td><td>General Purpose I/O</td></tr>
<tr><td>33</td><td>GPIO13</td><td>PG.00</td><td>System Reserved</td></tr>
<tr><td>34</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>35</td><td>I2S0_LRCK (I2S0_FS)</td><td>PI.02</td><td>Audio I2S #0 Frame Sync</td></tr>
<tr><td>36</td><td>UART1_CTS</td><td>PR.05</td><td>UART #1 Clear to Send</td></tr>
<tr><td>37</td><td>SPI1_MOSI</td><td>PY.02</td><td>SPI #1 Master Out / Slave In</td></tr>
<tr><td>38</td><td>I2S0_SDIN (I2S0_DIN)</td><td>PI.01</td><td>Audio I2S #0 Data In</td></tr>
<tr><td>39</td><td>GND</td><td>-</td><td>Ground</td></tr>
<tr><td>40</td><td>I2S0_SDOUT (I2S0_DOUT)</td><td>PI.00</td><td>Audio I2S #0 Data Out</td></tr>
</tbody>
</table>
</div>


### Usage Instruction

Simple GPIO control example
```bash
#install
sudo apt-get install gpiod

# Search for the corresponding number for the pin
sudo gpiofind PH.00
gpiochip0 43

#Set the pin to H, then press Enter to release.
sudo gpioset --mode=wait 0 43=1

#Set the Pin to L, then press Enter to release.
sudo gpioset --mode=wait 0 43=0

#gpio 0_119 Low level maintained for 2 seconds
sudo gpioset --mode=time -s 2 0 119=0

#input
sudo gpioget 0 43
```
**If you want to configure the GPIO that is not enabled by default, please refer to the following steps:**

Enable 40-Pin Header:
```bash
  sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img alt="jetson-io.py main menu listing the 40-pin header configuration options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_1.png"/>
</div>

<div align="center">
  <img alt="Jetson Expansion Header Tool showing the 40-pin header pin map with the configurable options" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_2.png"/>

</div>

<div align="center">
  <img alt="function selection list for the 40-pin header with uarta.cts and uarta.rts toggled" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/40_3.png"/>
</div>

Save and reboot.

**Configure the uncontrolled GPIO through the Overlay configuration:**

**Step 1.** Download and extract the [overlay package](https://files.seeedstudio.com/wiki/overlay.zip) to your jetson device.
```bash
wget https://files.seeedstudio.com/wiki/overlay.zip
```
**Step 2.** Copy build.sh and gpio-overlay.dts to Jetson.

**Step 3.** Edit the `pio-overlay.dts` file and modify it to include the pinmux definitions for the pins you need.
:::info
more details you can see in [jetson-orin-nx-and-orin-nano-series-pinmux-config](https://developer.nvidia.com/downloads/jetson-orin-nx-and-orin-nano-series-pinmux-config-template)
:::

**Step 3.**   Enable overlay configuration.
```bash
sudo bash ./build.sh
#The following command needs to be executed only once.
sudo /opt/nvidia/jetson-io/config-by-hardware.py -n "seeed gpio config Overlay"
```
**Step 4.** Reboot the device enables the configuration to take effect.
```bash
sudo reboot
```
**Step 5.** Now you can control the pins by `gpioset` that were just modified.
```bash
#For example px7
sudo gpioset --mode=wait 0 121=1
```


### 12-Pin Control and UART Header

<div align="center">
  <img alt="12-pin button and LED header with its pin list: PC_LED, UART2, AC OK, SYS_RESET, FORCE_RECOVERY and PWR_BTN" width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/12pin2.jpg"/>
</div>

The 12-Pin Control and UART Header provides essential control signals and UART communication interfaces for connecting and managing external devices.

:::note
The pin functions of reComputer Super are similar to those of reComputer Classic. For more detailed information, please refer to [here](https://wiki.seeedstudio.com/J401_carrierboard_Hardware_Interfaces_Usage/#gpio).
:::

## HDMI

reComputer Super is equipped with an HDMI 2.1 Type A port, which supports a resolution of 7680x4320. This allows for ultra-high-definition video output.

## FAQ

**How many cameras can the CSI ports drive at once?**
Four. The board exposes four MIPI CSI camera ports, and the test in this page previews one of them with `nvgstcapture`, changing `--sensor-id` when more than one camera is connected.

**Why does only ETH0 report a native interface?**
ETH1 is converted from PCIe, so the two ports do not share the same controller. Both negotiate 10/100/1000 Mbps, but only ETH0 comes straight off the module.

**Do I need a battery for the RTC to keep time?**
Yes. Fit a 3V CR1225 coin cell in the RTC socket with the positive side up, otherwise the clock loses time once the board is powered off.

**The 4G module answers AT commands but there is no internet.**
An `OK` reply only proves the module is alive on the serial port. Bring the data connection up from the network settings and confirm traffic leaves through it, as the 4G step in this page shows.

**What is the difference between the 40-pin and 12-pin headers?**
The 40-pin header carries the standard Jetson GPIO set and is configured through `jetson-io.py`. The 12-pin header is a separate control and UART header for peripherals, not part of the 40-pin map.

## Related Resources

- [Getting Started with reComputer Super](/recomputer_jetson_super_getting_started/)
- [reComputer Super vs Classic: AI Performance in Edge Inferencing](/recomputer_jetson_super_performance/)
- [reComputer Antenna Installation](/recomputer_antenna_installation/)
- [reComputer Super J4012 product page](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)
- [wiki-documents repository and discussions](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## Resources
- [User Manual&Datasheet](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [Temperature Test Report](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Super_Temperature_Test_Report.pdf)
- [Schematic](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [3D File](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [Mechanical Document-reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [Mechanical Document-reComputer Super PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)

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
