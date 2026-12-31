# Getting Started with reComputer Rugged Series

URL: https://wiki.seeedstudio.com/jetson/recomputer_rugged_j401/getting_started/

[Quick Start Overview & flash](/jetson/recomputer_rugged_j401/getting_started/) [Hardware & I/O M12 interfaces](/jetson/recomputer_rugged_j401/hardware_and_interface_usage/) [Application Use cases & benchmarks](/jetson/recomputer_rugged_j401/getting_started/#applications) Rugged Edge AI · NVIDIA Jetson

## Deploy AI where dust, water, and vibration are part of the job

The reComputer Rugged J40 combines NVIDIA Jetson Orin performance with an IP66-rated, fanless enclosure and locking M12 connectivity. It is designed for reliable edge AI deployment on vehicles, in ports, on farms, at sea, and across industrial sites.

[Get reComputer Rugged J4012 ↗](https://www.seeedstudio.com/reComputer-Rugged-J4012-p-6920.html) Start with JetPack ↓

![reComputer Rugged J40 industrial edge AI computer](https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100046979-gallery_img_2.jpg)

**IP66** Sealed against dust and powerful water jets
**Up to 100 TOPS** Jetson Orin NX 16GB edge AI performance
**4× PoE GbE** Power and connect industrial IP cameras
**−20°C to 60°C** Fanless operation with 0.7 m/s airflow

## Choose Your Jetson Configuration

Both configurations use the same rugged enclosure and industrial interface set. Choose the Jetson module according to the AI workload, memory requirement, and power budget of your deployment.

Performance configuration

### reComputer Rugged J4012

For multi-camera vision, larger AI models, and workloads that benefit from higher GPU and memory bandwidth.

Jetson Orin NX 16GB LPDDR5 100 TOPS

Efficiency configuration

### reComputer Rugged J3011

For efficient perception, monitoring, telemetry, and industrial control workloads with a lower power profile.

Jetson Orin Nano 8GB LPDDR5 40 TOPS

## Why reComputer Rugged J40

**Sealed M12 Connectivity** Locking connectors help maintain stable power, networking, and I/O in mobile and outdoor installations.
**Fanless Passive Cooling** No moving fan reduces maintenance needs in dusty environments and enables quiet operation.
**Industrial I/O** Isolated CAN-FD, RS-232/422/485, and digital I/O connect directly to sensors, actuators, and controllers.
**Camera-Ready Networking** Four PoE GbE ports simplify multi-camera systems by carrying data and power over the same cable.
**Wireless Expansion** M.2 Key E and Key B slots support Wi-Fi, Bluetooth, 5G, and GPS expansion.
**Vehicle & Outdoor Deployment** Wide-voltage input, vibration resistance, and an IP66 enclosure suit AMRs, vehicles, vessels, and field equipment.

## Specifications

| Product Name | Product Name | reComputer Rugged J4012 | reComputer Rugged J3011 |
| --- | --- | --- | --- |
| SKU | SKU | 100046979 | 100002634 |
| NVIDIA Jetson Module | NVIDIA Jetson Module | Orin NX 16GB | Orin Nano 8GB |
| Processor System | AI Performance | 100 TOPS | 40 TOPS |
| Processor System | GPU | 1024-core NVIDIA Ampere, 32 Tensor Cores | 1024-core NVIDIA Ampere, 32 Tensor Cores |
| Processor System | CPU | 8-core Arm Cortex-A78AE v8.2 64-bit, 2MB L2 + 4MB L3 | 6-core Arm Cortex-A78AE v8.2 64-bit, 1.5MB L2 + 4MB L3 |
| Processor System | Memory | 16GB 128-bit LPDDR5 @ 102.4 GB/s | 8GB 128-bit LPDDR5 @ 68 GB/s |
| Storage | eMMC | — | — |
| Storage | Expansion | M.2 Key M (2280) NVMe SSD — 128 GB included | M.2 Key M (2280) NVMe SSD — 128 GB included |
| I/O | Ethernet | 4× GbE PoE PSE (802.3af, M12 waterproof) + 1× GbE (M12 waterproof) | 4× GbE PoE PSE (802.3af, M12 waterproof) + 1× GbE (M12 waterproof) |
| I/O | USB | 4× USB 3.2 Type-A (M12 waterproof) + 1× USB 2.0/3.0 Type-C (flashing, waterproof cap) + 1× USB Type-C (debug) | 4× USB 3.2 Type-A (M12 waterproof) + 1× USB 2.0/3.0 Type-C (flashing, waterproof cap) + 1× USB Type-C (debug) |
| I/O | Display | 1× HDMI (waterproof cap) | 1× HDMI (waterproof cap) |
| I/O | CAN | 2× CAN-FD (isolated, 120 Ω) via M12 A-code 8-pin | 2× CAN-FD (isolated, 120 Ω) via M12 A-code 8-pin |
| I/O | Serial | 1× RS-232/422/485 via M12 A-code 8-pin | 1× RS-232/422/485 via M12 A-code 8-pin |
| I/O | DI/DO | 2× DI + 2× DO via M12 12-pin / 8-pin | 2× DI + 2× DO via M12 12-pin / 8-pin |
| I/O | SIM | 1× Nano SIM card slot | 1× Nano SIM card slot |
| I/O | Antenna | 4× SMA waterproof antenna connectors | 4× SMA waterproof antenna connectors |
| Expansion | M.2 Key E | Wi-Fi / Bluetooth module (optional) | Wi-Fi / Bluetooth module (optional) |
| Expansion | M.2 Key B | 5G / GPS module (optional) | 5G / GPS module (optional) |
| Power | Input | 19–48 V DC via M12 B/A-code connector | 19–48 V DC via M12 B/A-code connector |
| Power | Consumption | Typical 25 W, fuse 10 A | Typical 25 W, fuse 10 A |
| Environment | Ingress Protection | IP66 | IP66 |
| Environment | Operating Temperature | −20°C to +60°C (with 0.7 m/s airflow) | −20°C to +60°C (with 0.7 m/s airflow) |
| Environment | Humidity | 10–95% RH (non-condensing) | 10–95% RH (non-condensing) |
| Environment | Vibration | 3 Grms @ 5–500 Hz, random, 1 hr/axis | 3 Grms @ 5–500 Hz, random, 1 hr/axis |
| Environment | Dimensions | 210 mm × 190 mm × 95 mm | 210 mm × 190 mm × 95 mm |
| Environment | Color | Silver-grey (mid-frame silver, heatsink black) | Silver-grey (mid-frame silver, heatsink black) |
| Certification | Certification | CE, FCC, RoHS, REACH | CE, FCC, RoHS, REACH |
| Warranty | Warranty | 2 Years | 2 Years |

## Hardware Overview

![Side view of reComputer Rugged J40 showing its industrial connectors](https://files.seeedstudio.com/wiki/rugged_J401/hardware_veiw1.png) Side view · Network, USB, display, and antenna connections![Opposite side view of reComputer Rugged J40](https://files.seeedstudio.com/wiki/rugged_J401/hardware_veiw2.png) Side view · Power, serial, CAN, and digital I/O connections![Bottom view of reComputer Rugged J40](https://files.seeedstudio.com/wiki/rugged_J401/hardware_veiw3.png) Bottom view · Mounting and enclosure layout

### LED Indicators

| LED | Color | Status | Description |
| --- | --- | --- | --- |
| PWR | Green | On | Device is powered |
| PWR | Green | Off | Device is not powered |
| ACT | Green | Flashing | SSD access activity |

For connector pinouts, interface configuration, and expansion instructions, continue to the [Hardware & I/O guide](/jetson/recomputer_rugged_j401/hardware_and_interface_usage/).

## Flash JetPack

Follow the workflow in order. The numbered layout keeps the host preparation, recovery-mode operation, and terminal commands together in one place.

1

### Choose and Download the BSP

Step 1 · Match the image to the exact Jetson configuration

Download the **JetPack 5.1.3 (L4T 35.5.0)** BSP for your installed Jetson module. The archive filenames retain the release label `5.1`.

| Product / Jetson Module | JetPack / L4T | Download / Archive | SHA-256 |
| --- | --- | --- | --- |
| reComputer Rugged J4012<br>Orin NX 16GB | 5.1.3 / 35.5.0 | [Download NX 16GB BSP ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCTCt8CNcDhSYb9sVlDWdTLAQWV47b54hu7OGhE-iy0J70?e=ujtu74)<br>mfi_recomputer-rugged-orin-nx-16g-j401-5.1-35.5.0-2026-04-01.tar.gz | 78c6ad751ce9bd838fbb69d06e46f3c06f27c5d7ccde0530e0a186291880150a |
| reComputer Rugged J3011<br>Orin Nano 8GB | 5.1.3 / 35.5.0 | [Download Nano 8GB BSP ↗](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA4j5l0BMl2RbhGbHYtgPQIAc0Pm3deaM3xaxi8eIRE8mw?e=d29vR4)<br>mfi_recomputer-rugged-orin-nano-8g-j401-5.1-35.5.0-2026-04-01.tar.gz | ca65466ccaf38e205fdf931a98ce7bb97b1b65a91f38cc69b284beafce099f33 |

On the Ubuntu host, verify the downloaded file with `sha256sum` and compare the complete output with the matching value above:

```bash
# Orin NX 16GB (J4012)
sha256sum mfi_recomputer-rugged-orin-nx-16g-j401-5.1-35.5.0-2026-04-01.tar.gz

# Orin Nano 8GB (J3011)
sha256sum mfi_recomputer-rugged-orin-nano-8g-j401-5.1-35.5.0-2026-04-01.tar.gz
```

> **WARNING**: Use the image that matches both the Rugged carrier board and the installed Jetson module. Wait for the download to finish and confirm its SHA-256 before extracting the archive.

2

### Prepare the Equipment

Step 2 · Set up the Ubuntu host and cables

Prepare the following items before disconnecting or powering the device:

- reComputer Rugged J4012 or J3011
- 19–48 V DC power supply
- Physical Ubuntu 20.04 host PC for these JetPack 5.1.3 packages
- USB Type-C data cable for flashing
- External monitor and HDMI cable
- Keyboard and mouse

> **TIP**: Use a physical Ubuntu host where possible. USB passthrough in a virtual machine can interrupt the flashing process.

3

### Enter Force Recovery Mode

Step 3 · Connect the DEVICE port and verify the USB ID

![Recovery button and DEVICE port used to flash reComputer Rugged J40](https://files.seeedstudio.com/wiki/rugged_J401/1.jpg)

1. Connect a USB Type-C data cable between the **DEVICE** port and the Ubuntu host.
2. Press and hold the **REC** button.
3. While holding **REC**, connect the power supply to turn on the device.
4. Release the **REC** button.
5. On the Ubuntu host, verify that the Jetson is detected:

```bash
lsusb
```

Expected output by configuration:

| Product | Jetson module | Expected USB ID |
| --- | --- | --- |
| reComputer Rugged J4012 | Orin NX 16GB | `0955:7323 NVidia Corp` |
| reComputer Rugged J3011 | Orin Nano 8GB | `0955:7523 NVidia Corp` |

If the expected ID is missing, reconnect the USB cable, try another host USB port, and repeat the recovery sequence before continuing.

4

### Extract and Flash the Image

Step 4 · Run the mass-flash package from the Ubuntu host

Change to the directory containing the downloaded image and extract the archive for your module:

```bash
cd <path-to-image>
# Orin NX 16GB (J4012)
sudo tar xpf mfi_recomputer-rugged-orin-nx-16g-j401-5.1-35.5.0-2026-04-01.tar.gz

# Orin Nano 8GB (J3011): use this archive instead
# sudo tar xpf mfi_recomputer-rugged-orin-nano-8g-j401-5.1-35.5.0-2026-04-01.tar.gz
```

Enter the extracted BSP directory that contains `tools/kernel_flash/l4t_initrd_flash.sh` and start flashing. Replace `<extracted-bsp-directory>` with that directory's actual name:

```bash
cd <extracted-bsp-directory>
sudo ./tools/kernel_flash/l4t_initrd_flash.sh \
  --flash-only --massflash 1 --network usb0 --showlogs
```

Wait until the terminal reports that flashing completed successfully. Then disconnect the USB cable, power-cycle the reComputer, connect the monitor and input devices, and complete the Ubuntu first-boot setup.

> **TIP: Optional: Explore Other Jetson Carrier Boards**:
> After completing setup, you can explore firmware downloads and flashing instructions for other Seeed Jetson carrier boards.
>
> [Browse Other Jetson Flashing Guides ↗](/flash/jetpack_to_selected_product/)

## Applications

Explore application examples that combine reComputer Rugged J40 hardware with deployable edge AI workflows. New examples can be added to this collection as they become available.

[![Industrial forklift vision applications powered by reComputer Rugged J401](https://files.seeedstudio.com/wiki/rugged/rugged_banner.png)](/jetson/recomputer_rugged_j401/industrial_vision/) Detection Inference Benchmark

### [Industrial Forklift Vision](/jetson/recomputer_rugged_j401/industrial_vision/)

Deploy multi-camera detection, depth warning, driver monitoring, target tracking, and measured Jetson inference workloads on reComputer Rugged J401.

## Resources

Use these files for mechanical integration, carrier-board design review, BSP development, and Jetson platform selection.

[PDF **Product Datasheet** Electrical, mechanical, and environmental specifications ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_rugged_J401_datasheet.pdf) [SCH **Carrier Board Schematic** Review the carrier-board circuits and signal routing ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Rugged%20J401%20Carrier%20Board%20V1.1_SCH.pdf) [PSE **PSE Board Schematic** PoE power-sourcing circuit design reference ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Rugged%20J401%20PSE%20Board%20V1.1_SCH.pdf) [3D **3D Mechanical Model** STEP assembly for installation and enclosure planning ↗](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_Rugged_asm.stp) [GIT **Linux_for_Tegra Source** Seeed Jetson BSP sources and customization resources ↗](https://github.com/Seeed-Studio/Linux_for_Tegra) [CMP **Jetson Device Comparison** Compare Jetson modules and Seeed carrier platforms ↗](https://files.seeedstudio.com/products/NVIDIA/NVIDIA-Jetson-Devices-and-carrier-boards-comparision.pdf)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible.
