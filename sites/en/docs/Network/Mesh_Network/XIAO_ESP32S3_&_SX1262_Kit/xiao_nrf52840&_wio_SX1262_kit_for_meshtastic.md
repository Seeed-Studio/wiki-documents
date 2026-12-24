---
description: Meshtastic based on XIAO nRF52840 & Wio-SX1262 Kit
title: Get Started with XIAO nRF52840 & Wio-SX1262 Kit
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-kit.webp
slug: /xiao_nrf52840&_wio_SX1262_kit_for_meshtastic
sidebar_position: 2
sku: 102010710
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2025-03-13'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/xiao_nrf52840&_wio_SX1262_kit_for_meshtastic/
---


<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/3/-/3-102010710-nrf52840_wio-sx1262-kit_1.jpg" alt="pir" width={800} height="auto" /></p>

This kit combines the XIAO nRF52840 and Wio-SX1262, supporting BLE5.0, Thread, Zigbee and LoRa (862-930MHz), and operates with low power consumption. It can be applied in various fields such as [Meshtastic®](https://meshtastic.org/), sensor networks, environmental monitoring, asset tracking, education, and innovation.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## Overview

### Features

- **Versatile Microcontroller**: Incorporate the Nordic nRF52840 chip with FPU, operating up to 64 MHz, mounted multiple development ports, supported by Arduino / CircuitPython / Micropython
- **Powerful LoRa Performance**: Long-range LoRa on Semtech SX1262, supports 868/915 MHz bands.
- **Dual-mode wireless (BLE + LoRa)**: It supports both Bluetooth and LoRa dual modes, enabling cross-domain interconnection.
- With assembled dimensions of only **21 mm × 17 mm × 22 mm**, it combines an onboard BLE antenna with an external IPEX LoRa antenna (FPC antenna included in the kit).

### Specification

| **Product** | **Specifications** |  
| :- | :- |  
| [XIAO nRF52840](https://www.seeedstudio.com/Seeed-XIAO-BLE-nRF52840-p-5201.html) | **MCU:** Nordic nRF52840  <br /> **Core:** ARM® Cortex®-M4 with FPU, up to 64 MHz |  
| [Wio-SX1262](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) | **LoRa Module:** Semtech SX1262  <br /> **Frequency:** 862&#126;930MHz |  
| **Wireless** | Bluetooth 5.0 / NFC |  
| **Interface** | **XIAO nRF52840:**  <br /> - 1x UART, 1x I²C, 1x SPI (connects to SX1262)  <br /> - 1x NFC, 1x SWD, 11x GPIO (PWM)  <br /> - 6x ADC  <br /> **Wio-SX1262:**  <br />  - 1x SPI (connects to XIAO nRF52840) |  
| **Power** | **Input Voltage:**  <br /> - Type-C: 5V  <br /> - Battery (BAT): 3.7V nominal Li-ion (4.2V full-charge)  <br /> **Battery Charging Current:** 50mA / 100mA  <br /> **Standby Power Consumption:** &lt;5µA (XIAO nRF52840 board deep-sleep; whole-kit Meshtastic consumption differs — see the Consumption Calculation Sheet on the [product page](https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html)). |  
| **Operating Temperature** | -40°C &#126; 65°C |  
| **Dimensions** | 21 x 17.8 mm (XIAO PCB footprint); assembled stack: 21 x 17 x 22 mm |  

### Pinout

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf52" target="_blank" rel="noopener noreferrer">Explore the Interactive Pinout</a>
</div>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/imageXIAO_nRF52840-2.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_Wio-SX1262_-1.png" alt="pir" width={800} height="auto" /></p>

## Get Started

The XIAO nRF52840 & Wio-SX1262 Kit comes pre-flashed with the Meshtastic firmware, allowing you to get started quickly.

Connect the included IPEX FPC LoRa antenna to the Wio-SX1262 IPEX connector before first use. Do not transmit without an antenna connected.

### Flash Firmware

:::caution note
OTA (over-the-air) updates are not supported on this kit. Please update firmware via UF2 drag-and-drop or the Meshtastic Web Flasher.
:::

**Video Instruction:**

<div class="video-container">
<iframe width="100%" height="500" src="https://www.youtube.com/embed/li6DTOeXK3M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Reference video: nRF52 DFU flashing flow (demonstrated on SenseCAP T1000-E); the same Enter-DFU / drag-UF2 steps apply to this kit.

Visit [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

Connect the kit to your PC, select the device to `Seeed` → `Seeed XIAO nRF52840 Kit`, and choose the latest firmware, then click `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-device.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/filw-flash.png" alt="pir" width={800} height="auto" /></p>

Click `Enter DFU Mode` and select the serial port named `XIAO-xxx`; a USB drive named `XIAO-xxx` (UF2 bootloader) appears. Click `Download UF2` in the flasher to save the firmware file, then drag the .uf2 onto the `XIAO-xxx` drive; the device reboots after copying. If the drive does not appear, double-click the RST button to enter DFU mode (required on older bootloaders).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

If the device does not boot, double-click RST to mount the `XIAO-xxx` UF2 drive and drag a fresh .uf2 to recover.

### Check the Node Name

Visit [Meshtastic Flasher](https://flasher.meshtastic.org/) and open the `Serial Monitor`, search for `nodenum` to find the corresponding node ID.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/device-name3.png" alt="pir" width={800} height="auto" /></p>

:::tip
The last four digits of nodenum are the device-name suffix in the app (e.g., nodenum 0x9e20d02c → Meshtastic_d02c).
:::

### Connected to battery

Use a qualified 3.7 V Li-ion battery with protection circuit. When soldering, the negative pad is the side closest to the USB port; positive is away from USB. Charging current is selectable 50 mA / 100 mA via P0.13 (see [XIAO nRF52840 wiki](https://wiki.seeedstudio.com/XIAO_BLE/)).

### Connect via App

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="IOS App">

- Select the target device on the Bluetooth panel.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Enter the code(default code is `123456`) and then click `OK` to connect the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

- Click `+` and choose the target device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- Enter the code(default code is `123456`) and then click `OK` to connect the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configure the Parameters

In order to start communicating over the mesh, you must set your region. This setting controls which frequency range your device uses and should be set according to your regional location.

<Tabs>
<TabItem value="ios" label="IOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**Region List**

|**Region Code**|**Description**|**Frequency Range (MHz)**|**Duty Cycle (%)**|**Power Limit (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Unset|N/A|N/A|N/A|
|US|United States|902.0 - 928.0|100|30|
|EU_868|European Union 868MHz|869.4 - 869.65|10|27|

Refer to [LoRa Region by Country](https://meshtastic.org/docs/configuration/region-by-country/) for a more comprehensive list.

:::info
**EU_868** has to adhere to an hourly duty cycle limitation of 10%, calculated every minute on a rolling 1-hour basis. Your device will stop transmitting if you reach it, until it is allowed again.
:::

Now that you have set the LoRa region on your device, you can continue with configuring any [LoRa Configs](https://meshtastic.org/docs/configuration/radio/lora/) to suit your needs.

#### GNSS Sensor Config

Connect a [L76K GNSS Module](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html) to make a tracker.

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_102010710.gif" alt="pir" width={600} height="auto" /></p>


### The Compatible SX-1262
[Click here](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) to get the separately-selling SX1262.

Note: the Wio-SX1262 shipped with the XIAO ESP32-S3 kit uses a different pin configuration and is not cross-compatible with this kit.

## FAQ & Troubleshooting

### Device not detected / can't enter flash mode?

ESP32-S3: unplug USB, hold BOOT, plug back in. nRF52840: double-click RST to mount the XIAO-xxx UF2 drive.

### Bluetooth won't pair / asks for a PIN?

Default pairing PIN is 123456; ensure BLE is on, forget the device and re-pair.

### No GPS fix / position missing?

Confirm the GNSS antenna is attached and the module is not plugged backwards; set GPS Mode = ENABLED; go outdoors with sky view; allow ~30 s cold start.

### Battery shows "Plugged in" or a wrong level?

On USB the app reports "Plugged in". The ESP32-S3 has no battery ADC, so on-battery level is unknown/inaccurate; the nRF52840 kit can read battery voltage.

### Device won't transmit / can't reach peers?

Set the LoRa region first; use the same channel + modem preset as peers; keep the LoRa antenna connected.

### Why do messages get through in only one direction?

If you regularly receive messages from another node but your replies rarely reach it, you may have an **asymmetric link**. For example, a high-power node may reach you even when your reply is too weak for it to pick up. Interference near that node can also mask your reply. One missed message alone does not indicate a hardware fault.

1. Check that both radios use the same region, modem preset and frequency slot. For a channel test, match the channel name and key.
2. In an open area at short range, take turns sending a few numbered messages on that channel. Check which numbers actually arrived at each end. A broadcast acknowledgment may just mean another node relayed the message.
3. Repeat at the original distance. If only one direction becomes unreliable, raise the antennas or move the receiving node away from nearby transmitters and try again.

### Settings/channels gone after flashing?

"Full Erase and Install" wipes all node config; export before flashing and re-import afterwards.

### How to update firmware?

ESP32-S3: Web Flasher / serial (no OTA). nRF52840: UF2 drag-and-drop / Web Flasher; recover a non-booting device by double-click RST and dragging a fresh .uf2.

## Resource
### File Resources

- **[PDF]** [Xiao Reference Design](https://files.seeedstudio.com/wiki/XIAO/XIAO-Reference-Design.pdf)
- **[PDF]** [Seeed Studio XIAO nRF52840 BLE Communication Distance Test Report](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed_XIAO_BLE_nRF52840_BLE_Communication_Distance_Test_Report.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 CE |FCC|MIC](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-CE-FCC-MIC.zip)
- **[PDF]** [nRF52840 datasheet](https://files.seeedstudio.com/wiki/XIAO-BLE/nRF52840_PS_v1.5.pdf)
- **[PDF]** [Seeed Studio XIAO nRF52840 Schematic](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-Sense-v1.1.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 KiCAD file](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_SCH&PCB.zip)
- **[ZIP]** [Seeed Studio XIAO nRF52840 Eagle file](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_KiCAD.zip)
- **[DXF]** [Seeed Studio XIAO nRF52840 Dimension in DXF](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-DXF.zip)
- **[LBR]** [Seeed Studio XIAO nRF52840 Eagle footprint](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-footprint-eagle.lbr)
- **[XLSX]** [Seeed Studio XIAO nRF52840 pinout sheet](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-pinout_sheet.xlsx)
- 🔗 **[Kicad]** [Seeed Studio XIAO nRF52840 FootPrint](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- **[PDF]** [The Schematic Diagram of the SX1262 compatible with Xiao nRF52840](https://files.seeedstudio.com/products/113010003/Wio-SX1262%20for%20XIAO%20V1.0.pdf)
- **[PDF]** [Wio SX-1262 Module Datasheet](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf
)

### Course Resources

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[Ebook]** [XIAO: Big Power, Small Board Mastering Arduino and TinyML](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

## Tech Support & Product Discussion

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>