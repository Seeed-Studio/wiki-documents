---
description: This guide explains how to flash EasySkyMesh firmware on Wio Tracker L2 Pro and configure power-saving features for low-power MeshCore networks and IoT applications.
title: Power Saving
keywords:
  - MeshCore
  - EasySkyMesh
  - Wio Tracker L2 Pro
  - Power Saving
  - Low Power Consumption
  - LoRa Mesh
  - IoT Firmware
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png
slug: /easyskymesh_wio_tracker_l2_pro
sku: 100029766
sidebar_position: 1
last_update:
  date: 12/29/2026
  author: Michelle Huang
createdAt: 2026-12-29T00:00:00.000Z
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/easyskymesh_wio_tracker_l2_pro/
---

# EasySkyMesh IoT Firmware for Wio Tracker L2 Pro

[EasySkyMesh](https://github.com/IoTThinks/EasySkyMesh) adds power management and sensor reporting to [MeshCore](https://meshcore.io/). On Wio Tracker L2 Pro, you can use the radio with a phone or computer, relay packets as a repeater, or host a shared chat room.

![Wio Tracker L2 Pro hardware with its touchscreen and antenna](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Easyskymesh.png)

## Firmware Flashing

### Hardware Preparation

- [Wio Tracker L2 Pro](https://wiki.seeedstudio.com/meshtastic_wio_tracker_l2_intro/) with its LoRa antenna connected
- USB Type-C data cable
- Computer running desktop Chrome or Edge

Export your current configuration before flashing. Switching from Meshtastic replaces the existing firmware. Keep a copy of your settings if you plan to [return to Meshtastic](https://wiki.seeedstudio.com/get_started_with_meshtastic_wio_tracker_l2/).

### Select and Build EasySkyMesh Firmware

1. Open [EasySkyMesh Build & Flash](https://easyskymesh.com/).
2. Set **Release** to **PowerSaving-v18**. Clear **Built only** and **In progress** to see all targets.
3. Enter `Wio_Tracker_L2` in **Target**. Expand **wio-tracker-l2** if needed.
4. Choose one row from the table and click **Build** on that row. Wait for the build to finish.

| What you want to do | Target |
| --- | --- |
| Connect a phone over Bluetooth Low Energy | `Wio_Tracker_L2_companion_radio_ble` |
| Connect a computer over USB | `Wio_Tracker_L2_companion_radio_usb` |
| Relay packets between nodes | `Wio_Tracker_L2_repeater` |
| Host a group chat | `Wio_Tracker_L2_room_server` |

![EasySkyMesh showing the four Wio Tracker L2 targets under PowerSaving-v18](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/l2-targets.png)

### Flash over USB

1. Connect the L2 Pro to your computer. Close any serial monitor using the device.
2. Click **Flash** for the completed build. For a first installation or a switch from another firmware family, choose the fresh installation option. For a compatible update to the same role, choose the upgrade option and leave **Erase device** unchecked.
3. Select the L2 Pro serial port in the browser prompt and click **Connect**. Keep the cable connected until the flasher reports success.
4. Restart the device if it does not reboot automatically.

#### Alternative: MeshCore Web Flasher

If you downloaded the ESP32-S3 build, open [MeshCore Web Flasher](https://meshcore.io/flasher) and select **Custom Firmware**.

![Custom Firmware entry in the MeshCore Web Flasher device list](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/Choose_Custom_Firmware_MeshCore_EasySkyMesh.png)

Select the L2 file ending in `freshInstall-merged.bin` for a new installation or `upgrade.bin` for a compatible upgrade. Check the board and role in the filename before clicking **Flash**. Choose the USB serial port and wait for completion.

### Verify the Installation

For a companion, open the [MeshCore app](https://app.meshcore.nz/) and connect using the transport you selected. For a repeater or room server, open the device console and run `powersaving` to check that the firmware responds.

Before transmitting, select a radio preset permitted in your region. Use the same preset on a second MeshCore node. For a BLE or USB companion, send a test message and confirm that the other node receives it.

## Power Saving

A fresh PowerSaving installation enables power saving by default. An upgrade can retain earlier settings. Check the current state before changing it.

### Companion Firmware

If your companion exposes the PowerSaving CLI, use the following command to select the balanced receive profile.

```text
set radio.rxps balanced
```

Test incoming messages with the screen idle before relying on the setting in the field.

### Repeater and Room Server Firmware

Open the node's administrative console. For remote administration, sign in as an administrator first.

![Opening the MeshCore repeater administration console](https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/L2Pro/Easyskymesh/EasySkyMesh_Powersaving_On.png)

Run the following command to check the current state.

```text
powersaving
```

If power saving is off, enable it and check again.

```text
powersaving on
powersaving
```

Confirm that the response reports power saving as enabled. After a restart, repeat the check and verify that the node still relays packets or serves the room.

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

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
