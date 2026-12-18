---
description: This guide explains how to receive 1090 MHz ADS-B broadcasts on MeshTracker X1 and view aircraft reports in MTools BLE.
title: ADS-B Aircraft Tracking with SenseCAP MeshTracker X1
sidebar_label: ADS-B
keywords:
  - ADS-B
  - LR2021
  - MeshTracker X1
  - MeshCore
  - MTools BLE
  - TapTap
  - 1090 MHz
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-FIrst.png
slug: /lr2021_x_adsb_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-12-17T00:00:00.000Z
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/lr2021_x_adsb_x1/
---

The SenseCAP MeshTracker X1 uses a Semtech LR2021 radio. With an ADS-B-capable TapTap build, one X1 can listen for nearby aircraft broadcasts at 1090 MHz and send reports to a phone over Bluetooth.

:::caution
Use this setup for passive reception and learning only. Follow local regulations and never transmit on aviation frequencies. Reports may be delayed or incomplete. Do not use this display for navigation or collision avoidance. Arrange another way to communicate while X1 is in ADS-B mode.
:::

## Hardware and apps

- [SenseCAP MeshTracker X1](https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html)
- [MeshCore app](https://meshcore.co.uk/) to configure X1 and check mesh communication after testing
- [MTools BLE](https://taptap.mtoolstec.com/) for the aircraft list, radar and details
- A safe location with a clear view of the sky

## Install TapTap firmware

### USB with MTools Flasher

**Step 1. Select the X1 build**

Open the [MTools Firmware Flasher](https://mtoolstec.com/flasher/) and select **nRF52840** -> **MeshTracker X1 TapTapFW**.

![MTools Flasher with MeshTracker X1 TapTapFW selected and ADS-B support listed in the release notes](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**Step 2. Connect to the bootloader**

1. Connect X1 to the computer. Click **Enter DFU Mode** and select the X1 serial port if prompted.
2. Wait for X1 to restart in its bootloader. The original serial port may disappear briefly. When the new port appears, click **Connect**, select the X1 bootloader port and confirm in the browser.
3. Check the connection status. 

![Connect device panel with Connect and Enter DFU Mode controls before connecting X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**Step 3. Flash and wait for reboot**

Cclick **Flash Firmware** once. Leave the browser tab open and keep the cable connected until the transfer finishes.

![Flash Firmware button before connecting the bootloader](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

Wait for X1 to restart before disconnecting. If the log shows `Flash failed`, check the selected target and bootloader port before retrying.

## ADS-B Usage

### Switch X1 to ADS-B mode

Keep X1 powered on. Move outdoors to a safe spot with a clear view of the sky. Keep your phone within Bluetooth range. **Press and release the front button four times in quick succession.** Listen for the mode change tone. Pressing four more times will return X1 to MeshCore mode.

### View aircraft reports in MTools BLE

1. Open **MTools BLE**->**Tool**->**ADS-B**, allow nearby device access and select your X1.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS-B-MTOOL.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

2. Look for **NMEA stream confirmed**. If the screen says **Waiting for aircraft**, leave the receiver running. The green light will flash when there is no data received. You should take your X1 under open-sky.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/normal_scanning_status.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

The blue light will flashing when there is data received.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/scanned_statis_must_open_sky.gif" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

Check **Active** and each aircraft's **Report** age. The cache can retain older entries. These examples come from three observed client screens.
<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/ADS_B_Airplane.png" width="290" loading="lazy" alt="MTools BLE aircraft list showing four active targets" />
</div>


### View aircraft on Radar

Tap **Radar**. Choose **North up** to keep north at the top or **Heading up** to orient the display by heading. Tap an aircraft to highlight it, then open **Details**.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/Radar_ADS_B.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>


## Return to MeshCore

Disconnect MTools BLE. With X1 still in ADS-B mode, press the button four times again to return to MeshCore.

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