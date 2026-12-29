---
description: Get Started with SenseCAP MeshTracker X1 for Meshcore. Guiding for device installation, firmware flashing and device connection.
title: Get Started with MeshCore
keywords:
  - Tracker
  - Meshtastic
  - Dual-Band GNSS
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
slug: /sensecap_meshtracker_x1_meshcore
sku: 100087698
sidebar_position: 3
last_update:
  date: 10/30/2026
  author: Advent Jiang
createdAt: '2026-02-28'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/sensecap_meshtracker_x1_meshcore/
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format=auto%2Cwidth=640%2Cquality=75/media/catalog/product/1/-/1-1100019795-sensecap-meshtracker-x1-for-meshcore.jpeg" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/SenseCAP-MeshTracker-X1-for-Meshcore-p-7047.html?qid=fxlglhxr_1797387019462&c_event_medium=search%3A%3Aquick_search" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now </font></span></strong>
    </a>
</div>

## Firmware Flashing

<Tabs defaultValue="usb">
<TabItem value="usb" label="USB">

<Tabs>
<TabItem value="111" label="Via Web Flasher">

Connect your device with a USB cable to the computer. 

:::warning
Please keep the USB cable connected while the data transmission, or else the device can be damaged.
:::

Go to the [Meshcore Web Flasher](https://meshcore.io/flasher). 

Choose `Seeed Studio SenseCAP MeshTracker X1` in the `Community Firmware` group.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

Choose `Companion Bluetooth`. Devices flashed with Bluetooth companion firmware can be connected to the APP. If you want to flash other firmware, please [click here](https://docs.meshcore.io/) to see the tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

**Step1 Flash Erase**

Click `Enter DFU Mode`, choose the serial port named "nRF xxx" or "TinyUSB" serial. Then click `Erase Flash` and choose the serial port.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

If you have clicked `Erase Flash` but there is no response, click `Enter DFU` again and then click `Erase Flash` to make sure you have successfully entered DFU.

If you see "Flashing erase firmware:100%", the device has been successfully erased.

<p style={{textAlign: 'center'}}><img src=" https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/FlashEraseSuccess.png" alt="pir" width={800} height="auto" /></p>

**Step2 Flash Firmware**

Click `Enter DFU Mode`, choose the serial port named "nRF xxx" or "TinyUSB" serial. Then click `Flash` and choose the serial port.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Selection.png" alt="pir" width={800} height="auto" /></p>

If you have clicked `Flash` but there is no response, click `Enter DFU` again and then click `Flash` to make sure you have successfully entered DFU.

When the progress bar is completely filled, it indicates that Flash has completed. Then the device will automatically reboot.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/FlashProgress.png" alt="pir" width={800} height="auto" /></p>

</TabItem>

<TabItem value="222" label="Drag and Drop">
Connect your device with a USB cable to the computer.

:::warning
Please keep the USB cable connected while the data transmission, or else the device can be damaged.
:::

Go to the [Meshcore Web Flasher](https://meshcore.io/flasher). 

Choose `Seeed Studio SenseCAP MeshTracker X1` in the `Community Firmware` group.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/ScreenShot_2026-08-17_144406_980.png" alt="pir" width={800} height="auto" /></p>

Choose `Companion Bluetooth`. Devices flashed with Bluetooth companion firmware can be connected to the APP. If you want to flash other firmware, please [click here](https://docs.meshcore.io/) to see the tutorial.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/BluetoothCompanion.png" alt="pir" width={800} height="auto" /></p>

**Step1 Flash Erase**

Download the UF2 file.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseFirmware.png" alt="pir" width={800} height="auto" /></p>

Try to enter DFU mode manually: press and hold the device button, then **quickly** connect the device with the computer via USB cable, keep holding the button until a white ⚪️ LED turned on.

:::warning
To successfully enter the DFU mode, you need to perform this operation quickly. You may need to try multiple times.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

You can see a disk named `X1` will pop out after 10~15 s. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

Drag the downloaded UF2 file to the pop-out disk.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/EraseDragDisk.png" alt="pir" width={800} height="auto" /></p>

The disk will disappear after the firmware is successfully flashed. At this point there is no firmware in the device, so the device will `NOT` automatically reboot.

**Step2 Flash Firmware**

Choose the latest firmware version.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/VersionSelection.png" alt="pir" width={500} height="auto" /></p>

Download the UF2 file.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/Firmwareuf2.png" alt="pir" width={500} height="auto" /></p>

Try to enter DFU mode manually: press and hold the device button, then **quickly** connect the device with the computer via USB cable, keep holding the button until a white ⚪️ LED turned on.

:::warning
To successfully enter the DFU mode, you need to perform this operation quickly. You may need to try multiple times.
:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

You can see a disk named `X1` will pop out after 10~15 s. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/X1Driver.png" alt="pir" width={800} height="auto" /></p>

Drag the downloaded UF2 file to the pop-out disk.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/UF2FirmwareDrag.png" alt="pir" width={800} height="auto" /></p>

The disk will disappear after the firmware is successfully flashed. At this point there is no firmware in the device, so the device will automatically reboot.

</TabItem>
</Tabs>

</TabItem>

<TabItem value="ota" label="OTA">

Use **nRF Device Firmware Update** to install the MeshCore **Companion Bluetooth** firmware over the air. Start with a charged X1 that is visible over Bluetooth.

1. Open [MeshCore releases](https://github.com/meshcore-dev/MeshCore/releases) and choose a **Companion** release. Expand **Assets** and select **Show all assets** if needed.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-assets.png" alt="Expand Assets on the GitHub release page" width={940} height="auto" /></p>

2. Save the X1 Bluetooth package to your phone. Look for `MeshTracker_X1_companion_radio_ble-` followed by the build number and `.zip`, for example `MeshTracker_X1_companion_radio_ble-v1.17.1-d929643.zip`. **Keep the ZIP intact.** Skip the USB, repeater and room server builds.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/meshcore-zip.png" alt="The underlined ZIP is the firmware download for this example" width={940} height="auto" /></p>

3. Note your X1’s Bluetooth name, then disconnect it from the companion app. Follow the steps for your phone below.

<Tabs defaultValue="android">
<TabItem value="android" label="Android">

Install **nRF Device Firmware Update** by Nordic Semiconductor from [Google Play](https://play.google.com/store/apps/details?id=no.nordicsemi.android.dfu). Turn on Bluetooth and allow the app to scan for nearby devices.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

1. Open **nRF Device Firmware Update**. Tap **Select** next to **File** and choose the MeshCore Bluetooth ZIP.
2. Tap **Select** next to **Device** and choose your X1 by its current Bluetooth name.
3. Tap **Upload**. Leave the app open as the X1 enters DFU mode and the upload begins. Keep the phone nearby until **Completed** appears.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_Android_MeshCore.jpg" alt="Android showing Completed for the MeshCore Bluetooth ZIP" width={320} height="auto" /></p>

</TabItem>

<TabItem value="ios" label="iOS">

Install **nRF Device Firmware Update** by Nordic Semiconductor from the [App Store](https://apps.apple.com/us/app/nrf-device-firmware-update/id1624454660). Turn on Bluetooth and allow the app to scan for nearby devices.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_APP.png" alt="nRF Device Firmware Update by Nordic Semiconductor in the App Store" width={420} height="auto" /></p>

On iPhone, refresh the Bluetooth pairing **after the X1 enters DFU mode and before the firmware starts uploading**.

1. Open **nRF Device Firmware Update**. Tap **File → Select** and choose the MeshCore Bluetooth ZIP. Tap **Device → Select** and choose your X1 by its current name, such as `MeshCore-2`.
2. Tap **Upload**. Wait for a green check next to **Bootloader enabled** and the message **Initializing DFU…**. At this point, open the iOS app switcher and swipe the **nRF Device Firmware Update** card up to force quit the app. Leave the X1 powered on.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_IOS_Enter_DFU_then_clear_the_app.png" alt="Bootloader enabled and Initializing DFU before closing the iOS app" width={320} height="auto" /></p>

:::warning
If **Uploading firmware…** or a transfer percentage is already visible, let the transfer finish. Do not force quit the app, forget the device or switch off the X1 during an active transfer.
:::

3. Open **Settings → Bluetooth**. Tap the information button **ⓘ** next to the X1, select **Forget This Device**, then confirm **Forget Device**. This clears the saved pairing so iOS can connect to the bootloader.

   <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Forget_Device.png" alt="Forget This Device and confirm Forget Device for MTX1_DFU" width={320} height="auto" /></p>

4. Reopen **nRF Device Firmware Update**. Select the same ZIP again if needed. Tap **Device → Select** and choose **`X1DFU`**. The X1 in the example appears as **`MTX1_DFU`**. Use the DFU entry for your tracker.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_ING.png" alt="Firmware uploading to MTX1_DFU on iPhone" width={320} height="auto" /></p>

5. Tap **Upload** again. Wait for **DFU initialized**, then **Uploading firmware…**. Keep the phone awake and the app open until **Completed** appears.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/OTA/DFU_OTA_IOS_Succeed.png" alt="All four progress indicators checked on iPhone" width={320} height="auto" /></p>

</TabItem>
</Tabs>

**Verify the update**

After **Completed** appears, wait for the X1 to restart. Open MeshCore, reconnect to the tracker, pair again if prompted and check the firmware version. If the X1 fails to restart, follow [Firmware Update Failed / OTA Recovery](#troubleshooting).

</TabItem>
</Tabs>

## Configuration

### Power on the device

Press the button to turn it on. The LED will be on and there is an ascending melody melody.

### Power off the device

Press the button for 3s to turn it off. The LED will be off and there is a descending melody.

:::tip
If the device doesn't respond when you press the button, please charge it first. Do not use the fast-charging charger.
:::

### APP Connection

Download from the Google Store or Apple Store. Or [click here](https://meshcore.io/#download) to get the Meshcore APP.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/MeshcoreAPP.png" alt="pir" width={300} height="auto" /></p>

#
Click `Connect` and choose the target device. The default device ID is `Meshcore-MAC Address`. The MAC address can be seen on the back of the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/DeviceConnectAn.png" alt="pir" width={600} height="auto" /></p>

Enter the default pin code `123456` and then click `Pair` to connect the device.

:::tip
If the connection fails, open your phone's Bluetooth list and `forget` or `Unpair` the device. Then try to reconnect again.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/Unpair.jpg" alt="pir" width={300} height="auto" /></p>
:::

### Configure the LoRa

In order to start communicating over the mesh, you must set your region. This setting controls which frequency range your device uses and should be set according to your regional location.


<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Wio_Tracker_L1/SetRegion.png" alt="pir" width={600} height="auto" /></p>

Then reboot the device, or else the configuration will not take effect.

**Region List**

|**Region Code**|**Description**|**Frequency Range (MHz)**|**Duty Cycle (%)**|**Power Limit (dBm)**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|Unset|N/A|N/A|N/A|
|US|United States|902.0 - 928.0|100|30|
|EU_868|European Union 868 MHz|869.4 - 869.65|10|27|

Now that you have set the LoRa region on your device, you can continue with configuring any [LoRa parameter](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#5-general) to suit your needs.


## Advanced Configuration

### Connect via the web interface（BLE）

1. Open the [MeshCore Web App](https://app.meshcore.nz/) and click the **Settings** icon.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue1.png" alt="pir" width={800} height="auto" /></p>

2. Select the **BLE** tab, then click **Scan Now**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue2.png" alt="pir" width={800} height="auto" /></p>

3. In the system Bluetooth popup, select your device (for example, Meshcore-xxxxxx) and click **Pair**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue3.png" alt="pir" width={800} height="auto" /></p>

4. When prompted, enter the default Bluetooth passkey `123456`, then click **OK**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue4.png" alt="pir" width={800} height="auto" /></p>

5. Wait until the status changes to connected and your node appears in the MeshCore interface.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/meshcorewebblue5.png" alt="pir" width={800} height="auto" /></p>

### Configure GPS

If you want to use GPS, please set it enabled. 

You can go to APP `Position Settings` to enable GPS. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/GPSConfig.png" alt="pir" width={300} height="auto" /></p>


## Message Transmission

If you have two supported devices, and there are not many MeshCore users near you, flash both to BLE Companion firmware so you can use your devices to communicate with your nearby friends and family.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/MeshCoreFramework.png" alt="pir" width={800} height="auto" /></p>

### Advert

MeshCore allows you to manually broadcast your name, position and public encryption key, which is also signed to prevent spoofing. When you click the advert button, it broadcasts that data over LoRa. MeshCore calls that an Advert. There's two ways to advert, "zero hop" and "flood".

- **Zero hop** means your advert is broadcast out to anyone that can hear it, and that's it.
- **Flooded** means it's broadcast out and then repeated by all the repeaters that hear it.

You can send advert on the APP. Also you can send advert directly on the device advert page.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/T1000-E/Advert.png" alt="pir" width={300} height="auto" /></p>

### Public Message

After you configure the LoRa, you can send messages in the primary channel. All nearby people in the same frequency band will hear it.


### Private Message

The two devices only establish a connection when they have both received each other's advert.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## FAQ

### Button Shortcuts

The X1 Companion firmware (v1.18.0+) supports multi-press shortcuts on the button. Each click must be within 0.5 seconds of the previous one.

| Button Action | Function |
| --- | --- |
| Double press | Send an Advert |
| Triple press | Cycle alert mode: Buzz+Vibe → Buzz only → Vibe only → Silent |
| Quadruple press | Toggle GPS on / off |
| Long press 3 s (with charging cable) | Force reset / enter DFU mode |

:::note
- On a triple press, the new alert mode is confirmed with a beep and/or a vibration, so you can switch modes without opening the app.
- Pressing the button 4 or more times is always treated as a quadruple press.
- For details on the long-press behavior (reboot and DFU mode), see [How to reboot the device](#how-to-reboot-the-device).
:::

### Alert & Notification Behavior

When a message arrives, the device vibrates **whether or not the app is connected**. The buzzer melody for incoming messages only plays when the **app is NOT connected**, so you won't get double-notified on both the app and the device.

- Alert mode changes are saved automatically and persist across reboots.
- After switching to `Alerts: Silent` (triple press), there is no beep or vibration confirmation. Triple press once more to switch back to `Alerts: Buzz+Vibe` and you will hear the beep and feel the vibration again.

### Status LED Indicators

The RGB status LED uses different colors to indicate the device state:

| LED Effect | Meaning |
| --- | --- |
| Rainbow sweep (~1.2 s) | Powering on |
| Rainbow sweep (~0.8 s) | New message received |
| Green short blink (every 4 s) | Normal heartbeat — everything OK, no unread messages |
| Blue short blink | App connected |
| Amber blink (every 4 s) | Unread messages |
| Red short blink | Low battery (below 3.5 V) |
| Amber breathing | Charging (when there are no unread messages) |
| Dim green solid | Charge complete |

Priority when several conditions apply: **Red (low battery) > Amber (unread) > Blue (connected) > Green (heartbeat)**. Charging indicators (breathing / solid green) are only shown when there are no unread messages, so they never mask an unread reminder.

### Battery & Charging

- The battery percentage shown in the app is mapped linearly from 3.0 V (0%) to 4.2 V (100%).
  - This applies to the MeshCore Companion firmware. The Meshtastic firmware instead uses the OCV lookup table shown in [Battery Mapping](#battery-mapping).
- When the battery voltage drops below **3.5 V**, the status LED starts blinking red. Charge the device when you see the red blink.
- While charging, the LED breathes amber; when fully charged it stays dim green (as long as there are no unread messages).

### How to check the device ID

The `last four digits` of the MAC address is the device ID

For example, the device ID of the device below would be `A0D4`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/MACAd.png" alt="pir" width={800} height="auto" /></p>


### How to reboot the device

 Press and hold the button, then connect the charging cable, release the button immediately.

 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260818150011.gif" alt="pir" width={300} height="auto" /></p>

 :::note
  Press and hold the button, then connect the charging cable, keep holding for more than 3s will force the device into DFU mode.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

   If you want to get out of DFU mode, just press and hold the button, then connect the charging cable, release the button immediately.

 :::

### Device appears bricked

If the device stops responding after a reboot, with no LED indication and no serial port detected by your computer, the cause may be a known issue in MeshCore v1.18.0. The device fails to start when the contact list exceeds its capacity and `Overwrite Oldest` is enabled. This issue has been fixed in [v1.19.0](https://github.com/meshcore-dev/MeshCore/pull/3782). To recover the device, enter DFU mode manually first: press and hold the button, connect the device to your computer with a USB cable, and keep holding the button until the white LED stays on.

**Method 1: Update the firmware**

In the [MeshCore Web Flasher](https://flasher.meshcore.io/), choose `Seeed Studio SenseCAP MeshTracker X1` and update the `Companion Bluetooth` firmware to v1.19.0 or later. Skip `Erase Flash` so that your existing data is kept where possible.

**Method 2: Erase and reflash**

If the device still fails to start, enter DFU mode manually again, then click `Erase Flash` in the Web Flasher. After the erase is complete, enter DFU mode again and install the `Companion Bluetooth` firmware (v1.19.0 or later).

:::warning
Erasing the flash may delete your device identity, contacts, and settings.
:::

If the device still cannot be recovered, please contact [technical support](#tech-support--product-discussion).

### Why am I not receiving messages?

If your device seems connected but you are not receiving messages, check the following in order:

1. **Same channel**: Make sure both devices have selected the same channel (for group channels, the channel name and preshared key must match exactly).
2. **Same LoRa region / frequency**: Both devices must be set to the same region, and therefore the same frequency. See [Configure the LoRa](#configure-the-lora).
3. **Within range**: MeshCore uses line-of-sight friendly LoRa transmission. Outdoor open areas reach much farther than indoors; walls, buildings and terrain significantly reduce range. Move both devices to an open location and try again.
4. **Radio conditions**: Check the signal quality reports on both devices, see [Signal Quality](#signal-quality). If the signal is weak, move the nodes closer together or add a repeater between them.

### Why can I receive another node's adverts when it can't receive mine?

If you regularly receive another node's adverts but it rarely receives yours, you may have an **asymmetric link**. Differences in transmit power or interference near one receiver can make one direction less reliable. One missed advert alone does not indicate a hardware fault.

1. Match the frequency, bandwidth, spreading factor and coding rate on both radios.
2. At short range in an open area, take turns sending a **zero-hop advert**. Check for a new advert at each end. A flood advert can travel through repeaters and cannot confirm a direct link.
3. Repeat at the original distance. If only one radio misses adverts, raise the antennas or move that radio away from sources of interference and try again.

## Troubleshooting

### Firmware Update Failed / OTA Recovery

If your SenseCAP MeshTracker X1 fails to start, becomes unresponsive, or the white ⚪️ LED stays solid on after a firmware update, the device may be stuck in DFU mode. Try the following:

1. Force a reboot to exit DFU mode: disconnect the USB charging cable, press and hold the device button, connect the USB charging cable, and release the button immediately. Do not keep holding the button — holding it for more than 3 seconds after connecting the cable will force the device back into DFU mode.
2. Check whether the device starts normally. If not, connect the device to your computer with a USB data cable and follow the [Firmware Flashing](#firmware-flashing) guide to enter DFU mode, erase the flash, and reinstall the MeshCore firmware.
3. If the device still cannot be recovered, follow [Bootloader Installation](#bootloader-installation) to re-flash the bootloader, then reinstall the application firmware.

Do not force a reboot or unplug the USB cable while the firmware is being erased or flashed. If the device cannot enter DFU mode or be detected by your computer, please contact technical support.

### Device never turns on

- Use a known working USB cable to `charge the device` continuously for 1–2 hours to ensure the battery has sufficient power to wake up the system.

- If the device still does not respond after charging, `perform a hard reset` as follows: Unplug the USB cable. Press and hold the button, then plug in the USB cable and release the button immediately. This forces a system reset.

 - If still no luck, Connect a USB cable to a computer. Hold the device button, then connect the device to the computer, see whether or not the a disk pop out in your PC. If so, re-install the bootloader

### Device stuck in boot loop

**Description:**

The device will restart repeatedly, and the serial port connects and disconnects repeatedly.

**Solution:**

- Step 1: Try to enter DFU mode manually: press and hold the device button, then **quickly** connect the device with the computer via USB cable, keep holding the button until a white ⚪️ LED turned on.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

The device is in DFU mode if the white LED is solid on.

:::note
To successfully enter the DFU mode, you need to perform this operation quickly. You may need to try multiple times.
:::

- Step 2: Erase Flash

- Step 3: Flash Firmware

### Bootloader Installation


- [Bootloader download](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BootloaderX1.zip)

:::danger note
When you are flashing the bootloader, please make sure the cable connection is stable and **DO NOT** disconnect it during the flash process.
:::

**Step 1: Adafruit-nrfutil Installation**

For Windows users, press the "Win" key and the "r" key, then enter "cmd" in the pop-out window, and click "Enter". This can open the command line. 

For MAC users, press the "Command" key and the "Space" key, so that you can open Spotlight. Then enter "termial", click "Return". This can open the command line. 

**Prerequisites**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)

Check in your command line whether or not Python and pip are installed successfully.

```
python --version
```

```
python -m pip --version
```

Then "Python xxx" and "pip xxx" should appear. If it does not, please try installing Python again.

This is the recommended method to install the latest version:

```
pip3 install --user adafruit-nrfutil
```

Check the installation path:

```
python -m pip show adafruit-nrfutil
```

This is the installation location:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

For Windows users, you may need to add the  path manually. Copy the installation location shown in the last step. Then add it as followed:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>

**Step 2: Check your port number**

Connect your device to your PC, and check the port number.

For Windows users, open your device manager, and go to `port`, the port number newly popped out after the device connection is the device port number.

For Mac users, for example:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

For Windows users, for example:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

**Step 3: Flash the bootloader**

In the terminal or command prompt, navigate to the directory where you downloaded the bootloader zip package and execute the following command, replacing the correct port for your device:

- **For Windows**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p COMxx -b 115200 --singlebank --touch 1200
```

Please change COMXX to your COM number. For example, if your device is on com6, change the command to be:

`adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p **COM6** -b 115200 --singlebank --touch 1200`

 Some of the devices will change their port number after you enter this command. So if the installation fails, check the port number again.

- **For others**:

```
adafruit-nrfutil --verbose dfu serial --package BootloaderX1.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/flash-success.png" alt="pir" width={800} height="auto" /></p>

When you have completed the above steps, then you can follow this [step](https://wiki.seeedstudio.com/sensecap_meshtracker_x1_meshcore/#firmware-flashing) to flash the application firmware.


**2) Device can not enter DFU mode, but the serial port can be detected**.

- Open a serial port tool

- Set the baud rate to `1200`.

- Connect the device.
   The light will flash briefly when you connect it. Keep trying this until the light stays on, which means the device can go back to DFU mode, then [flash bootloader](https://wiki.seeedstudio.com/sensecap_meshtracker_x1_meshcore/#bootloader-installation) -> [erase flash](https://wiki.seeedstudio.com/sensecap_meshtracker_x1_meshcore/#firmware-flashing) -> [flash the firmware](https://wiki.seeedstudio.com/sensecap_meshtracker_x1_meshcore/#firmware-flashing).

**3) Device can not enter DFU mode, and no serial port display**

- press and hold the device button, then connect the charging cable, and then release the button immediately. After a disk pops out on your PC, you may see the serial port.

- If still no luck, please disconnect the charging cable and leave the device for a few days until the battery is completely drained, then connect the charging cable and try to pair it again.

**4) If none of the above steps work, please contact tech support: support@sensecapmx.com**

 ### Device automatically turns off

- **Phenomena Description**

 - After the device turns on, it will turn off or reboot automatically after a while. 
 - The serial port log ran for a while and then stopped.

 This is possibly caused by manually and forcibly rebooting or turning off the device when the device is in the following states: not finishing the message transmission process, being configured......

- **Troubleshoot**

 [Click here](https://wiki.seeedstudio.com/sensecap_meshtracker_x1_meshcore/#firmware-flashing) to perform a flash-erase. 


### Signal Quality

  - **SNR** reflects the quality of the communication link. A normal device usually operates above -7 dB. A device with a SNR lower than -10 dB indicates poor performance.

  - **RSSI** is determined jointly by the device and its surrounding environment. A normal device usually operates above -110 dBm. A device with an RSSI lower than -115 dBm is considered to have poor performance. 

      To achieve the best signal effect, please use the device in an open, unobstructed area with minimal interference for use.

### Battery Mapping

```bash
#define OCV_ARRAY 4290, 4118, 4002, 3889, 3798, 3728, 3677, 3643, 3594, 3500, 3100
```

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
