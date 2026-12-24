---
description: Receive 1090 MHz ADS-B broadcasts on a SenseCAP MeshTracker X1 and track nearby aircraft in a browser over Bluetooth or USB Serial.
title: ADS-B Aircraft Tracking
keywords:
  - SenseCAP
  - MeshTracker X1
  - Meshtastic
  - LR2021
  - ADS-B
  - Aircraft Tracking
  - 1090 MHz
  - Web Bluetooth
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png
slug: /meshtastic_x1_adsb
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/23/2026
  author: Michelle Huang
createdAt: 2026-12-24T00:00:00.000Z
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/meshtastic_x1_adsb/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Track aircraft with SenseCAP MeshTracker X1

Use your SenseCAP MeshTracker X1 to receive Automatic Dependent Surveillance-Broadcast (ADS-B) signals from nearby aircraft and view their callsigns, altitude, speed and position in your browser.

## How it works

The X1's LR2021 radio receives ADS-B messages in Downlink Format 17 (DF17) at 1090 MHz. It forwards them over BLE or USB. Your browser decodes the reports and plots aircraft positions.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/adsb-flow.svg" alt="Aircraft broadcast ADS-B signals at 1090 MHz to the X1, which sends reports to the dashboard over BLE or USB." width={900} height="auto" /></p>

The X1 uses one radio for both modes. Meshtastic messaging pauses while ADS-B reception is active.

:::caution
Use this display for observation only. Reports can be delayed or incomplete. Never rely on it for navigation or collision avoidance.
:::

## Flash the firmware

[Download the X1 firmware and dashboard](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.zip) and extract the archive. If you already have the v2 firmware, skip to [Enter ADS-B mode](#enter-ads-b-mode).

### 1. Enter DFU mode

Disconnect USB. Hold the front button, quickly connect the USB data cable to your computer and keep holding until the LED turns **solid white**. Release the button.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/dfu.webp" alt="Hold the X1 front button while connecting the USB cable" width={340} height="auto" /></p>

### 2. Copy the UF2

Look for a removable drive named **X1**. If it is missing, try another data cable and repeat the button sequence.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/drive.png" alt="X1 removable drive in the computer's file manager" width={250} height="auto" /></p>

Copy **X1-Meshtastic-ADSB-RX-v2.uf2** to the root of the drive. Leave the cable connected until copying finishes. The drive disappears as the X1 restarts.

## Enter ADS-B mode

Use the front button to switch modes. If you miss the blue startup light after flashing, wait for Meshtastic to start and press five times.

| X1 state | Button action | Result |
| --- | --- | --- |
| Startup, solid blue (3 s) | Press twice | Start ADS-B |
| Startup, solid blue (3 s) | Wait 3 seconds | Start Meshtastic |
| Meshtastic | Press 5 times quickly | Restart in ADS-B |
| ADS-B | Hold for 2.2 s, release, then wait | Return to Meshtastic |

In ADS-B mode, a pulsing blue LED means the X1 is listening. Green means it has received a valid report.

## Receive your first aircraft

### Find a clear view of the sky

Take the X1 outdoors, away from roofs, metal structures and tall buildings. Stay within BLE range for live viewing, or use a USB cable with a laptop. You can also leave the powered X1 listening and reconnect later.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/Scanning.gif" alt="X1 scanning for ADS-B broadcasts" width={300} height="auto" /></p>

### Connect the dashboard

In desktop Chrome or Edge, open [the v2 dashboard](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.html) in its own browser tab or open the extracted dashboard file. If your browser blocks local device access, use the online dashboard.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/connect.png" alt="Disconnected dashboard with Bluetooth and USB Serial buttons" width={900} height="auto" /></p>

Select your connection method below. Once connected, check that the radio is in receive mode (RX).

<Tabs defaultValue="ble">
<TabItem value="ble" label="Bluetooth">

1. Enable Bluetooth on the computer and click **Bluetooth** in the dashboard.
2. Select **X1-ADSB** in the browser device picker and confirm.
3. Look for **BLE A· Receiver online** and **RX**. If only your regular mesh device appears, repeat the ADS-B mode entry sequence.

</TabItem>
<TabItem value="usb" label="USB Serial">

1. Connect the X1 with a USB data cable. Close any serial monitor or flasher using the port.
2. Click **USB Serial**, select the X1 serial port and confirm.
3. Look for **USB A· Receiver online** and **RX**. If the X1 appears as a removable drive, it is still in DFU mode.

</TabItem>
</Tabs>

### Check reception on the X1

You can check the LED without returning to your computer. The ADS-B loop uses visual feedback and does not sound the buzzer.

| LED | Meaning |
| --- | --- |
| Brief blue pulse every 1.5 seconds | Waiting for the first valid DF17 report in this session. |
| Solid green | A valid report arrived within the last 10 seconds. |
| Two green flashes every two seconds | The X1 received a valid report earlier in this session. No new valid report has arrived in the last 10 seconds. |
| Solid red | Radio initialization failed. Read the error code and stage on the dashboard. |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/received.gif" alt="X1 after receiving a valid ADS-B report" width={800} height="auto" /></p>

### Verify your first report

Check for **Receiver online** and **RX** first. They confirm the data link and receiver state. Watch **valid** increase. Each aircraftâ€™s International Civil Aviation Organization (ICAO) address appears as six hexadecimal digits under **Flight / ICAO**. That is enough to confirm aircraft reception, even if the circular display is empty.

Select a row to read its latest details. Once a position is available, select the aircraft on the radar to highlight its row.

:::tip
If you walk out of BLE range, keep the X1 powered and reconnect from the same browser tab. The X1 can replay up to 256 reports from the last five minutes. Busy traffic can overwrite older reports sooner. Restarting clears this memory.
:::

## Read the dashboard

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png" alt="The radar plots one aircraft while the list shows three aircraft with different fields available." width={900} height="auto" /></p>

### Why the counts differ

Each aircraft sends multiple reports. One report can add an aircraft to the list, but the radar needs a position before it can plot a symbol.

| Display | How to interpret it |
| --- | --- |
| Valid / rejected | Receiver totals for accepted DF17 frames and unsuccessful reads or other formats. Many reports can come from one aircraft. |
| ICAO since boot | Distinct addresses recorded during this receiver session, up to 256. |
| Decoded frames | Reports processed by this page.  |
| Plotted | Aircraft with a decoded position less than five minutes old. A position can be older than the latest message. |

### Set the radar center

- **Auto center** uses the first available aircraft position as the initial reference. An aircraft at the center of the display may be far from you. For a receiver-centered view, choose 

- **Use my location** if the computer is beside the X1, or expand **Set receiver location**, enter the X1's latitude and longitude in decimal degrees and click **Apply**.

Green symbols show recent positions. Gray symbols mark positions older than 45 seconds or a disconnected or stalled stream.

## Return to Meshtastic

Click **Disconnect**. Hold the X1 button for about **2.2 seconds** until it restarts, then release it. Let the three-second blue startup window pass without pressing the button. Reconnect with the Meshtastic app. Closing the browser alone leaves the receiver in ADS-B mode.

To restore standard firmware, follow the [official X1 flashing guide](https://wiki.seeedstudio.com/x1_get_started_for_meshtastic/).

## Customize your own ADS-B receiver

Download the [v2 source package](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2-source.zip). Firmware paths below are relative to the included `mesh/` directory. The browser code is in `X1-ADSB-v2/X1-ADSB-v2.html`.

<details>
<summary>Change how the X1 enters receiver mode</summary>

In `src/input/ButtonThread.cpp`, the multi-press handler uses `case 5` to set a one-time boot marker and restart. In `src/main.cpp`, the startup code calls `x1AirBoot()` from `src/X1Air.cpp`. This function consumes the marker or checks for two presses during startup. To change the shortcut, choose an unused press count in the switch and retain the marker and reset logic. Keep an unambiguous route back to mesh mode.

</details>

<details>
<summary>Adjust radio detection and frame handling</summary>

In `src/X1Air.cpp`, `configureAir()` uses the LR2021 on-off keying (OOK) detector at 1090 MHz with inverted Manchester decoding to recover the two half-bit pulse positions. 

```cpp
float noise = r.getRSSI(false);
float threshold = (noise < -20 && noise > -150) ? noise + 10 : -85;
STEP(setOokDetectionThreshold(threshold));
```

To compare thresholds, change the offset in small steps and record valid reports and rejected candidates over comparable intervals. Keep the cyclic redundancy check (CRC) and DF17 filter enabled. The interrupt handler `airIRQ()` only sets a flag. The main loop reads the packet, tests `(data[0] >> 3) == 17` and saves it in a circular buffer. Keep slow work out of the interrupt handler.

</details>

<details>
<summary>Read the v2 stream in your own application</summary>

`StreamState::service()` sends newline-delimited text. Open USB Serial at 115200 baud. For BLE, the X1 emulates a universal asynchronous receiver/transmitter (UART). Subscribe to the transmit (TX) characteristic of the Nordic UART Service.

| BLE item | Universally unique identifier (UUID) |
| --- | --- |
| Service | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| TX notification | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` |

Reassemble fragments until a newline arrives. BLE chunks can be as short as part of one record. These examples show a status line followed by an aircraft report.

```text
#V2,AE123456,98000,4,0,0,4,0,3,RX
!2,6000,8D40621D58C386435CC412
```

The status fields are boot identifier (ID), uptime in milliseconds, reset flags, last BLE disconnect reason, radio result, valid count, rejected count, unique address count and radio stage. The report fields are sequence number, age in milliseconds and 22 hexadecimal digits. The original three parity bytes have already been removed.

Follow `ingest()` in the dashboard script to discard duplicate sequences within a boot session and subtract the reported age from arrival time. Clear sequence tracking when the boot ID changes.

</details>

## Troubleshooting

<details>
<summary>The receiver is online but I see no aircraft.</summary>

Check that the radio stage is **RX** and uptime advances. If the LED continues to pulse blue, move to a clearer location and observe for several minutes. Reception depends on local traffic, obstructions and antenna response at 1090 MHz. A rising rejected count alone does not confirm a valid aircraft report.

</details>

<details>
<summary>The browser cannot find X1-ADSB.</summary>

Check the LED to confirm ADS-B mode. Close other clients, enable Bluetooth and open the dashboard directly in a supported browser. If the Bluetooth picker is unavailable, try USB Serial. A white LED and an X1 drive mean the board is in DFU mode.

</details>

<details>
<summary>The LED stays red.</summary>

Check the radio error and stage on the dashboard. Reconnect using a known-good USB data cable and try entering ADS-B mode again. This helps distinguish a connection loss from a receiver restart.

</details>

## Resources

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
