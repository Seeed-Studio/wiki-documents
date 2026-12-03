---
description: Connect and check USB, Ethernet, GMSL cameras, CAN, serial devices, and expansion modules on the reComputer J601 complete system.
title: reComputer J601 Hardware & I/O
keywords:
  - reComputer J601
  - Jetson AGX Thor
  - Hardware
  - Interfaces
  - Robotics
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/hardware_and_interface_usage
last_update:
  date: 12/03/2026
  author: Seeed Studio
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/jetson/recomputer_j601/hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer J601 Hardware & I/O

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

The reComputer J601 complete system uses the J601 carrier board. This page covers connecting peripherals and checking interfaces on the assembled computer. For configuration choices, specifications, power requirements, and the complete flashing workflow, see [Quick Start](/jetson/recomputer_j601/getting_started/).

The installed module determines the available connections: **J6015 / T5000 supports four 10GbE ports and four isolated CAN interfaces; J6014 / T4000 supports three 10GbE ports and two isolated CAN interfaces**.

## Hardware Overview

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Front View</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Rear View</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>Side View</figcaption>
  </figure>
</div>

### Interface Guide

| Task | Section |
| --- | --- |
| Connect power and a display | [Power and Display](#power-and-display) |
| Connect USB peripherals or a debug console | [USB](#usb) |
| Connect a wired network | [Ethernet](#ethernet) |
| Connect GMSL cameras | [GMSL Cameras](#gmsl-cameras) |
| Connect robot controllers | [CAN](#can) and [Serial Interfaces](#serial-interfaces) |
| Connect sensors and audio | [Sensor I/O and Audio](#sensor-io-and-audio) |
| Check storage or add wireless connectivity | [Storage and Expansion](#storage-and-expansion) |
| Check status indicators or reflash | [Indicators and Recovery](#indicators-and-recovery) |

Power off the system and disconnect its power supply before wiring headers or installing expansion modules. Connector names such as **J4** and **J31** below identify the internal carrier-board connectors. Use the enclosure labels for external connections and the linked carrier-board pinouts for internal wiring.

## Power and Display

Connect a compatible **19–48 V DC** power supply to the **XT30** power input. Connect a display to the **HDMI 2.1** output and a keyboard and mouse to the USB Type-A ports for local setup.

Keep the enclosure's fan intake and ventilation openings clear during operation.

## USB

| Port | Purpose |
| --- | --- |
| 4× USB 3.2 Type-A | Host ports for peripherals; up to 10Gbps |
| USB Type-C labeled **Debug** | USB 2.0 debug console; carrier-board connector J3 |
| USB Type-C labeled **Device** | USB 3.0 recovery/flashing connection; carrier-board connector J4 |

Use a USB **data** cable for debugging or flashing. The Debug and Device ports serve different purposes.

### Check USB Peripherals

Connect the peripheral to a Type-A port, then inspect enumeration and negotiated speed on the J601:

```bash
lsusb
lsusb -t
lsblk -f
```

`lsblk -f` helps identify USB storage devices. For a temporary-file throughput test, follow the [J601 USB speed test](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#usb-32-speed-test).

### Debug Console

Connect the host PC to the **Debug** USB Type-C port. On a Linux host, identify the USB serial device and open the console at **115200 baud**:

```bash
sudo dmesg | tail -n 30
ls /dev/ttyUSB*
sudo apt install minicom
sudo minicom -D /dev/ttyUSB0 -b 115200
```

Replace `/dev/ttyUSB0` with the device enumerated on your host. Log in with the system's username and password. For Windows driver installation and terminal configuration, see the [J601 debug console instructions](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#usb-20-type-c-debug-port).

## Ethernet

J6015 / T5000 provides **four 10GbE RJ45 connections**; J6014 / T4000 provides **three**. Connect the port under test to a suitable peer system and identify its Linux interface:

```bash
ip -br link
ip -br address
```

Install `iperf3` on both systems. On the peer system, start a server:

```bash
sudo apt install iperf3
iperf3 -s
```

On the J601, install `iperf3` and test both directions, replacing the addresses with those of the peer and the J601 port under test:

```bash
sudo apt install iperf3
iperf3 -c <server_ip> -B <bind_ip>
iperf3 -c <server_ip> -B <bind_ip> -R
```

Throughput depends on the negotiated link speed, cable, peer system, and test workload. See the [carrier-board Ethernet guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#ethernet) for reference results.

## GMSL Cameras

The J601 platform supports up to **eight GMSL2 cameras** through two GMSL expansion boards and Mini-Fakra connections. Use cameras, breakout cables, and drivers compatible with the installed expansion hardware and BSP.

With power disconnected, connect the cameras to the GMSL expansion connectors. After booting, inspect the video devices:

```bash
ls /dev/video*
```

Camera initialization and stream settings depend on the sensor model. Follow the [J601 GMSL guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gmsl) for supported cameras, driver setup, and capture commands, including the Orbbec Gemini 335Lg example.

## CAN

J6015 / T5000 supports **four isolated CAN FD interfaces**. J6014 / T4000 supports **two**. Identify the interfaces provided by your BSP before selecting a pair:

```bash
ip -details link show type can
```

### Connector Reference

| Interface | Carrier-board connector | Pin 1 | Pin 2 | Pin 3 | Pin 4 |
| --- | --- | --- | --- | --- | --- |
| CAN0 | J31 | GND | CAN_L | CAN_H | 5V |
| CAN1 | J30 | GND | CAN_L | CAN_H | 5V |
| CAN2 | J28 | GND | CAN_L | CAN_H | 5V |
| CAN3 | J25 | GND | CAN_L | CAN_H | 5V |

Match CAN_H, CAN_L, and ground when wiring a test pair, and terminate both ends of the bus with 120Ω. Each connector's pin 4 is a **5V power output**. See the [J601 CAN guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#can) for termination-control GPIOs, CAN FD configuration, and the comprehensive test script.

### Classic CAN Test

Connect CAN0 and CAN1 as described above, then install the utilities and configure both interfaces at 500 kbit/s:

```bash
sudo apt update
sudo apt install can-utils
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can1 type can bitrate 500000
sudo ip link set can0 up
sudo ip link set can1 up
```

Listen on CAN1 in one terminal:

```bash
candump can1
```

Send a frame from CAN0 in another terminal:

```bash
cansend can0 123#DEADBEEF
```

The receiving terminal should display frame ID `123` with payload `DE AD BE EF`.

## Serial Interfaces

| Interface | Carrier-board reference | Linux device / setup |
| --- | --- | --- |
| DB9 RS-232/422/485 | J2 | `/dev/ttyAMA9`; select the matching hardware mode before communication |
| Dedicated isolated RS-485 | J24 | Follow the port setup and test in the dedicated RS-485 guide |
| UART | JST header | `/dev/ttyTHS1`, 115200 baud in the reference example |

### DB9 RS-232 / RS-422 / RS-485

The DB9 pin assignments change with the selected communication mode. With power disconnected, set the carrier-board mode switch and wire the external device according to the [DB9 pinout and mode instructions](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#db9). That guide also provides the transceiver-enable command and terminal tests for each mode.

### Dedicated RS-485

The dedicated RS-485 connection is separate from the DB9 port. Follow the [J24 RS-485 wiring and configuration guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rs485) for the pinout, transceiver setup, and send/receive test.

### UART

For a compatible USB-to-TTL adapter, cross **TX to RX**, **RX to TX**, and connect **GND to GND**. Check the signal voltage and pinout before wiring. The [J601 UART guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#uart) includes a Python serial test using `/dev/ttyTHS1`.

## Sensor I/O and Audio

| Interface | Carrier-board connector | Usage and detailed instructions |
| --- | --- | --- |
| I2C | J12 | 3.3V sensor connection; [pinout and I2C bus checks](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#i2c) |
| I2S | J14 | 3.3V audio signals; [pinout and audio configuration](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#i2s) |
| 4× GPI | J20 | 3.3V digital inputs; [GPIO wiring and commands](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gpio-gpigpo) |
| 4× GPO | J17 | 3.3V digital outputs; [GPIO wiring and commands](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#gpio-gpigpo) |
| Analog audio | Audio In / Out | Microphone input and audio output on the enclosure |

The J601 V1.0 schematic identifies **GPO as J17** and **I2S as J14**. Confirm connector labels against your board revision before wiring.

To enumerate I2C buses and inspect GPIO mappings on the target:

```bash
sudo apt install i2c-tools gpiod
i2cdetect -l
gpioinfo
```

Use the linked pinouts to identify the correct bus, GPIO chip, and line before accessing a connected device.

## Storage and Expansion

### NVMe SSD

The internal **M.2 Key M** slot supports an **NVMe 2280 SSD**. Inspect storage and the root filesystem on the running system:

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt /
```

For OS installation, follow [Flash JetPack](/jetson/recomputer_j601/getting_started/#flash-jetpack).

### Wi-Fi and Bluetooth

The internal **M.2 Key E** slot supports a compatible **M.2 2230 Wi-Fi/Bluetooth module**. Install the module and attach its antennas with power disconnected. Drivers and firmware depend on the module.

The [J601 Wi-Fi/Bluetooth guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#m2-key-e) includes an RTL8822CE example. Apply those firmware commands only when that module is installed.

### Cellular Connectivity

The internal **M.2 Key B** slot supports compatible **4G/5G modules**. Cellular operation also requires suitable antennas, a SIM/service plan where applicable, and module-specific drivers and configuration. See the [J601 cellular module guide](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#5g-module-m2-key-b) for the reference installation and AT-command workflow.

## Indicators and Recovery

| Indicator | Function |
| --- | --- |
| PWR | Power status |
| ACT / SSD | Storage activity |
| USR | User-controllable RGB status indicator |

For the RGB LED control example, see [J601 RGB LED](/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rgb).

Use a thin pin to press and hold the recessed **RECOVERY** button through the pinhole labeled **REC**, together with the **Device** USB Type-C connection, to enter Force Recovery Mode. Follow the illustrated [recovery and flashing workflow](/jetson/recomputer_j601/getting_started/#flash-jetpack) for the power-on sequence and module-specific USB IDs.

## Resources

Use the [Quick Start resource collection](/jetson/recomputer_j601/getting_started/#resources) for the carrier-board datasheet, schematic, mechanical model, and BSP source.

## Tech Support & Product Discussion

For help, visit the [Seeed community forum](https://forum.seeedstudio.com/) or [contact Seeed support](https://www.seeedstudio.com/contacts).

</div>
