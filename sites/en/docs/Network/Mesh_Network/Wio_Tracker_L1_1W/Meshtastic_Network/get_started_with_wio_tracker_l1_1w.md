---
description: Select the Wio Tracker L1 Pro 1W target in the Meshtastic Web Flasher and install the UF2 firmware over USB.
title: Flash Meshtastic on Wio Tracker L1 1W
keywords:
  - Meshtastic
  - Wio Tracker L1 1W
slug: /get_started_with_wio_tracker_l1_1w
sidebar_position: 3
last_update:
  date: 12/05/2026
  author: Seeed Studio
---

Connect a LoRa antenna rated for at least 1 W and matched to your frequency band before powering on the device.

## Flash Firmware

1. Connect the L1 1W to your computer with a USB data cable. Open the [Meshtastic Web Flasher](https://flasher.meshtastic.org/) in desktop Chrome or Edge.
2. Click **Select Target Device** and search for `L1`. Choose **Seeed Wio Tracker L1 Pro 1W**, the card outlined below. The standard L1 and L1 E-Ink entries use different firmware.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-target.png" alt="Three L1 search results with the Seeed Wio Tracker L1 Pro 1W card outlined in red" width={1024} height={694} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. Under **Firmware**, select a release that includes the 1W build. The screenshot shows **2.8.3.65961e2 Alpha**, which provides the 1W UF2. Click **Flash**, review the release notes, and click **Continue** if prompted.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-firmware.png" alt="Web Flasher with Seeed Wio Tracker L1 Pro 1W and an example Alpha release selected beside the Flash button" width={1315} height={446} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. In **Flash Seeed Wio Tracker L1 Pro 1W**, click **Enter DFU Mode**, select the device's USB serial port, and click **Connect**. You can also enter DFU mode by pressing the device's **Reset** button twice quickly. A removable drive will appear on the computer. Its name depends on the bootloader.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-dfu.png" alt="L1 Pro 1W flash dialog showing Enter DFU Mode, the removable drive example, and Download UF2" width={1035} height={782} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. Click **Download UF2**. The firmware filename starts with `firmware-seeed_wio_tracker_L1_Pro_1W-` and ends in `.uf2`. Copy the file to the removable drive. Keep USB connected while it copies. The drive disappears when the device reboots. Once Meshtastic starts, reconnect with the app and check the firmware version.

If **Download UF2** returns a 404, go back to **Firmware** and choose a release that includes the 1W file, such as the example above. If the drive does not appear, see [Entering DFU Mode Manually](#unable-to-enter-dfu--entering-dfu-mode-manually).

## Unable to enter DFU & Entering DFU Mode Manually

Connect the device to your PC with a USB data cable and double-press `Reset`. Check for a removable DFU drive; the drive name and LED indication depend on the installed bootloader. If no drive appears, try another data cable or USB port and check the power supply. A charge-only cable cannot transfer firmware.
