---
description: Set up Wio Tracker L1 Pro (1W) and Wio Tracker L1 1W Dev Kit, including power, Bluetooth pairing, LoRa settings, and peripheral connections.
title: Get Started with Wio Tracker L1 1W
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-in-use.jpg
slug: /get_started_with_wio_tracker_l1_1w
sidebar_position: 3
last_update:
  date: 12/05/2026
  author: Seeed Studio
createdAt: '2026-08-03'
updatedAt: '2026-12-08'
url: https://wiki.seeedstudio.com/get_started_with_wio_tracker_l1_1w/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This guide covers **Wio Tracker L1 Pro (1W)** (SKU **100069265**) and **Wio Tracker L1 1W Dev Kit** (SKU **100098816**). For model differences, specifications, power requirements, and pin assignments, see [Wio Tracker L1 1W Introduction](/wio_tracker_l1_1w_intro/).

:::tip
The videos and some screenshots use the original L1 Pro or other Meshtastic devices as interface references. For firmware selection, charging, and hardware connections, follow the written 1W instructions rather than the original L1 videos. Menu names may vary with firmware and app versions.
:::

:::tip Default transmit power
The default transmit power for both 1W models is `30 dBm` (1 W). At a displayed battery level of approximately 30%, low-battery protection reduces the output to `22 dBm`; see [Automatic Transmit Power Reduction at Low Battery](#automatic-transmit-power-reduction-at-low-battery).
:::

The 1 W rating is the hardware transmit capability, not a requirement to transmit at full power. Configure the correct region and use a transmit-power setting permitted for your location and antenna installation.

## Hardware Overview

The 1W hardware uses a dedicated Wio-SX1262-1W LoRa module.

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back with labels for the display, buttons, switches, LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

For the Pro and Dev Kit system block diagrams, see [Hardware Overview](/wio_tracker_l1_1w_intro/#hardware-overview).

| Component | Specification |
| --- | --- |
| MCU | Nordic nRF52840 |
| LoRa module | Wio-SX1262-1W |
| GNSS module | Quectel L76KB |
| External flash | P25Q16SH, 16 Mbit (2 MB) |
| Battery | Pro: Built-in 2300 mAh battery; Dev Kit: No battery included |
| Battery connector | 2-pin, 2.5 mm pitch (J2, XH-2A-WT) |
| Charging controller | BQ25616, with a hardware charging-enable switch (SW3) |
| Grove connector | 4-pin, 2.0 mm pitch, with a switched 5 V supply; boost output maximum 200 mA |
| Display interface | FPC connector with I2C signals |
| Controls | Power switch, charging-enable switch, reset button, menu button, and four-way joystick with press action |

## Video Tutorial

### Part 1 Unboxing

Set the main power switch to `ON` to turn on the Pro or Dev Kit. If the Dev Kit does not have a battery installed, connect it to an external power supply first.

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Wi_YmE76YcY?si=Ad-pUhle5X9QppPR" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Part 2 Firmware Flashing

:::caution note
Do not use NRF-OTA for firmware updates. Use the device-specific UF2 workflow described in [Flash Firmware](#flash-firmware).
:::

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/hcjai4J1894?si=S_jaEfXVThWXscVJ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Part 3 Device Usage

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/Q97w2ompPtI?si=yLbAgE4cBbT6NbHS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

#### Menu Bar

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/Menu.jpeg" alt="Menu reference screenshot" width={600} height="auto" /></p>

#### Buzzer

You can turn the buzzer on or off from the menu bar.

- Turn on the buzzer: `Settings` -> `Notification` -> `Buzzer Action` -> `All enabled`.
- Turn off the buzzer: `Settings` -> `Notification` -> `Buzzer Action` -> `Disable`.

<div class="table-center">
<iframe width="350" height="450" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/buzzer%20_turnonturnoff.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Part 4 Phone Connection

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/OFtUwN3z0tI?si=9zr3j-hLuoj0-CXi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Part 5 Different States

<div class="video-container">
<iframe width="700" height="395" src="https://www.youtube.com/embed/eZa8kfUD2e4?si=3Fe_30obcercIXXO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## Get Started

:::danger
Always connect a LoRa antenna compatible with your frequency band before transmitting. The antenna must support at least 1 W RF input power.
:::

:::danger note
Do not disconnect power while flashing firmware or a bootloader. Wait for configuration changes to finish saving before restarting the device.
:::

### Flash Firmware

1. Connect the L1 1W to your computer with a USB data cable. Open the [Meshtastic Web Flasher](https://flasher.meshtastic.org/) in desktop Chrome or Edge.
2. Click **Select Target Device** and search for `L1`. Choose **Seeed Wio Tracker L1 Pro 1W**, the card outlined below. The standard L1 and L1 E-Ink entries use different firmware.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-target.png" alt="Three L1 search results with the Seeed Wio Tracker L1 Pro 1W card outlined in red" width={1024} height={694} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

3. Under **Firmware**, select a release that includes the 1W build. The screenshot shows **2.8.3.65961e2 Alpha**, which provides the 1W UF2. Click **Flash**, review the release notes, and click **Continue** if prompted.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-firmware.png" alt="Web Flasher with Seeed Wio Tracker L1 Pro 1W and an example Alpha release selected beside the Flash button" width={1315} height={446} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

4. In **Flash Seeed Wio Tracker L1 Pro 1W**, click **Enter DFU Mode**, select the device's USB serial port, and click **Connect**. You can also enter DFU mode by pressing the device's **Reset** button twice quickly. A removable drive will appear on the computer. Its name depends on the bootloader.

   <img src="https://files.seeedstudio.com/wiki/1W/l1-1w-web-flasher-dfu.png" alt="L1 Pro 1W flash dialog showing Enter DFU Mode, the removable drive example, and Download UF2" width={1035} height={782} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />

5. Click **Download UF2**. The firmware filename starts with `firmware-seeed_wio_tracker_L1_Pro_1W-` and ends in `.uf2`. Copy the file to the removable drive. Keep USB connected while it copies. The drive disappears when the device reboots. Once Meshtastic starts, reconnect with the app and check the firmware version.

If **Download UF2** returns a 404, go back to **Firmware** and choose a release that includes the 1W file, such as the example above. If the drive does not appear, see [Entering DFU Mode Manually](#unable-to-enter-dfu--entering-dfu-mode-manually).

### Power on the device

:::caution Power supply requirement for the Dev Kit
For battery-free 1 W operation, power the Wio Tracker L1 1W Dev Kit with a stable `5 V` supply capable of delivering at least `2 A`. The Pro includes a built-in 2300 mAh battery. When using USB power or charging either model, use a stable `5 V` supply.
:::

Lift the power switch upwards to turn on the device.

:::tip
If the battery-powered device does not start, check the main power switch and charge the battery with charging enabled. For a Dev Kit without a battery, check the external supply and USB cable. Use a regulated 5 V USB supply; do not apply a higher voltage directly to the USB input.
:::

<div id="activate-battery-charging-on-wio-tracker-l1-1w-lite" />

### Activate Battery Charging on Wio Tracker L1 1W Dev Kit

The Dev Kit does not include a battery by default. If you install a compatible battery, the battery charging function must be activated manually.

1. Install a compatible single-cell rechargeable Li-ion battery using the 2-pin, 2.5 mm-pitch battery connector. Check that the connector polarity is correct. The charging circuit is configured for a 4.2 V charge voltage.
2. Move the `CHARGE` switch to the `ON` position as shown below.
3. Connect the board to a USB power supply to charge the battery.

If the `CHARGE` switch remains in the `OFF` position, battery charging is disabled for both USB and solar input. This switch controls the BQ25616 charging-enable pin; it is separate from the main power switch.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/L1_1W/23431412.png" alt="Set the Wio Tracker L1 1W Dev Kit CHARGE switch to ON" width={400} height="auto" /></p>

### Connect via App

<Tabs>

<TabItem value="ios" label="iOS App">

- Select the target device on the Bluetooth panel.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="Select the target device in the iOS app" width={300} height="auto" /></p>

- Enter the pairing PIN configured on your device, then click `OK`. If your supplied firmware uses a fixed PIN, it may be `123456`; otherwise, use the PIN shown on the device display.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="Enter the pairing code in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

- Click `+` and choose the target device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-choose-new.png" alt="Select the target device in the Android app" width={600} height="auto" /></p>

- Enter the pairing PIN configured on your device, then click `OK`. If your supplied firmware uses a fixed PIN, it may be `123456`; otherwise, use the PIN shown on the device display.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-click-ok-new.png" alt="Enter the pairing code in the Android app" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### Configure the LoRa

In order to start communicating over the mesh, you must set your region. This setting controls which frequency range your device uses and should be set according to your regional location.

<Tabs>
<TabItem value="ios" label="iOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="Configure the LoRa region in the iOS app" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/an-region-new.png" alt="Configure the LoRa region in the Android app" width={600} height="auto" /></p>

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

## Advanced Configuration

### Connect via Website

If you want to text messages and communicate with other nodes in the website, you can connect the device to the [Meshtastic Website](https://client.meshtastic.org/messages/broadcast/0) now.

  Step 1: Open the Website

[Click here](https://client.meshtastic.org/messages/broadcast/0) to go to the website.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="MeshtasticWeb reference screenshot" width={1000} height="auto" /></p>

  Step 2: Add the new device

    Click "+ New Connection".

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="WebsiteAddNewConnection reference screenshot" width={600} height="auto" /></p>

    There are two ways to connect. You can choose your preferred method.

 Method 1: Via Bluetooth

    Choose bluetooth method. Choose the device ID in the pop-up window.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="MeshWebBluetooth reference screenshot" width={1000} height="auto" /></p>

 Method 2: Via Serial

    Choose serial method. Open the device manager to see which port the device is connected to. Choose that port in the pop-up window.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="WebsiteSerialConnection reference screenshot" width={1000} height="auto" /></p>

    Your device will be shown in the list. Click to connect. If the connection succeed, you can see the device status directly on the website.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="WebsiteConnectionSuccess reference screenshot" width={300} height="auto" /></p>

### Configure GPS

Please set GPS enabled. You can adjust the update interval and broadcast interval to obtain a more up-to-date location information.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="MeshGPS reference screenshot" width={500} height="auto" /></p>

For IOS, please turn on the `Accurate Location`. Otherwise, the positioning may deviate.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="IOSAccurateLocation reference screenshot" width={200} height="auto" /></p>

### Sensor Connection

The Grove connector provides a switched 5 V supply with a maximum boost output of 200 mA. Use a module whose supply and signal levels are compatible with this interface; the sensor chip name alone does not establish electrical compatibility. See the [hardware interfaces and pin list](/wio_tracker_l1_1w_intro/#pin-list) for board connections.

1. Power off the device and disconnect external power before connecting a peripheral.
2. Check the module's supply voltage, signal levels, pin order, and current requirement. Keep the total Grove load within 200 mA.
3. Connect the module, then power on the device. The installed firmware must enable the Grove supply and support the connected peripheral.
4. For an environmental sensor, enable Environment Telemetry and check that readings appear in the app. For a CardKB keyboard, enable the corresponding input configuration.

The peripherals below have driver implementations in Meshtastic. Operation on the 1W device still depends on the exact module, wiring, Grove power, and installed firmware; hardware validation is required for each combination.

| Measurement or input | Peripheral | Setup requirement |
| --- | --- | --- |
| Pressure | BMP085 | Compatible module and Environment Telemetry support |
| Temperature | [MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html), PCT2075 | Compatible module and Environment Telemetry support |
| Temperature and humidity | [SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html), SHTC3, [SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html), AHT10 | Compatible module and Environment Telemetry support |
| Temperature, humidity, and pressure | [BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html) | Compatible module and Environment Telemetry support |
| Heart rate and SpO₂ | [MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html) | Requires a custom build with Health Telemetry enabled; excluded from the default upstream build |
| Keyboard input | CardKB | Requires CardKB input support; connect before powering on for startup detection |

<Tabs>

<TabItem value="ios" label="iOS">

- Enable Environment Telemetry for a supported environmental sensor. To display its readings on the OLED, enable `On Screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="TelemetryIOS reference screenshot" width={900} height="auto" /></p>

</TabItem>

<TabItem value="Android" label="Android">

- Enable Environment Telemetry for a supported environmental sensor. To display its readings on the OLED, enable `On Screen`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryAndroid.png" alt="TelemetryAndroid reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

With valid sensor readings and `On Screen` enabled, the OLED can display the environmental telemetry page.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Telemetryscreen.jpg" alt="Telemetryscreen reference screenshot" width={800} height="auto" /></p>

### Screen Connection

Use the display supplied with your device. For a replacement, match the 30-contact FPC pinout, supply voltage, and display controller to the board and installed firmware. Confirm the replacement's specifications before ordering; a matching connector alone does not establish compatibility.

Power off the device and disconnect external power before connecting or disconnecting the display. Check the cable contact orientation, insert the FPC without forcing it, and secure the connector before powering on. See the [display interface and pin list](/wio_tracker_l1_1w_intro/#pin-list) for the OLED I2C signals.

### Configure Ringtone

Navigate to `Settings` -> `Ringtone Config`, then enter the RTTTL ringtone string you want to use for external notifications.

<Tabs>
<TabItem value="ios" label="iOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/T1000E20260410.png" alt="T1000E20260410 reference screenshot" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/ringtonex1.png" alt="ringtonex1 reference screenshot" width={900} height="auto" /></p>

</TabItem>
</Tabs>

<Tabs>
<TabItem value="13" label="The Legend of Zelda: Item Get">

```plain
24:d=16,o=5,b=120:g,c6,d6,2g6
```
</TabItem>

<TabItem value="14" label="Super Mario Theme (Short)">

```plain
24:d=4,o=5,b=100:16e6,16e6,32p,8e6,16c6,8e6,8g6,8p,8g
```
</TabItem>

<TabItem value="15" label="Mario Coin">

```plain
24:d=8,o=6,b=200:b,e7
```
</TabItem>

<TabItem value="16" label="Nokia Ringtone">

```plain
24:d=4,o=5,b=180:8e6,8d6,f#,g#,8c#6,8b,d,e,8b,8a,c#,e,2a
```
</TabItem>

<TabItem value="17" label="Mario Power-Up">

```plain
powerup:d=16,o=5,b=200:g,a,b,c6,d6,e6,f#6,g6,a6,b6,2c7
```
</TabItem>

<TabItem value="18" label="Morse Code CQ">

```plain
24:d=16,o=6,b=120:8c,p,c,p,8c,p,c,4p,8c,p,8c,p,c,p,8c,8p
```
</TabItem>

</Tabs>

## FAQ

### SX1262 Transmit Power Setting Restriction

:::caution Firmware development requirement
When developing firmware for the Wio Tracker L1 1W, **do not configure the SX1262 chip's transmit power to `14 dBm`**. This setting can cause internal power-amplifier (PA) saturation or a collapse of the supply voltage.
:::

This restriction applies to the SX1262 chip's power setting. Distinguish it from the complete 1W device's RF output power, such as the `30 dBm` and `22 dBm` levels described below.

### Automatic Transmit Power Reduction at Low Battery

When the displayed battery level reaches approximately **30%**, corresponding to a battery voltage of about **3.512 V**, the device automatically reduces its RF transmit power from **30 dBm to 22 dBm**.

This is a low-battery protection measure. It reduces the current demand during transmission to prevent the MCU supply voltage from dropping far enough to cause a restart.

### Battery Percentage Jumps During Discharge

The displayed battery percentage may temporarily jump while the battery is discharging. In testing, this affected only the displayed value and log records; no other user-visible abnormal behavior was observed.

The battery reading returns to normal on its own within **1–2 minutes**. Allow the reading to settle before checking the battery level again.

### Device Freezes When Selecting Delete All Chats

A freeze triggered by **Delete All Chats** is a known bug in **Meshtastic 2.7**. It is fixed in **Meshtastic 2.8**.

If you encounter this issue on version 2.7, update to a **1W-compatible Meshtastic 2.8 firmware build** using the [Flash Firmware](#flash-firmware) instructions.

<div id="linux-recover-the-bootloader-via-serial-dfu" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}} />

### Device Bricked & Bootloader Recovery {#device-bricked--bootloader-installation}

If the device stops responding after a firmware update, the [official Wio Tracker L1 recovery guide](https://wiki.seeedstudio.com/get_started_with_meshtastic_wio_tracker_l1/#device-bricked--bootloader-installation) describes restoring the bootloader over the USB serial port (Serial DFU) with `adafruit-nrfutil`. Follow the steps below and select your operating system in the tabs. Check the package compatibility note before proceeding.

:::danger Keep USB connected
During flashing, keep the USB data cable connected and **DO NOT** interrupt power, even if the serial port number changes.
:::

**Step 1: Prepare the bootloader package**

- Use a Windows, macOS, or Linux computer with Python 3 and a known-good USB data cable, not a charge-only cable.
- Download the [bootloader ZIP linked by the official L1 guide](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/adafruit/wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip).
- **Do not extract the ZIP.** `adafruit-nrfutil` reads it directly; an application UF2 file cannot replace it.

:::caution Check the package for your 1W device
The official download is published for **Wio Tracker L1 / L1 Pro**; the linked page does not explicitly confirm the **1W** variant. Confirm compatibility with [Seeed Studio support](https://www.seeedstudio.com/contacts) before flashing it to a 1W device. If Seeed supplies a different 1W bootloader ZIP, use that filename in the commands below instead.
:::

**Step 2: Install adafruit-nrfutil**

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Check that Python 3 and pip are available:

```text
python --version
python -m pip --version
```

If pip is missing, run `python -m ensurepip --upgrade` first. Then install and verify the tool:

```text
python -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
python3 --version
python3 -m pip install --user adafruit-nrfutil
adafruit-nrfutil version
```

If pip is missing, run `python3 -m ensurepip --upgrade` first.

</TabItem>

<TabItem value="linux" label="Linux">

On Ubuntu/Debian, use pipx to avoid modifying the system Python environment:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

On Fedora, use `sudo dnf install pipx` instead of the two `apt` commands. Reopen the terminal, then verify the installation:

```bash
adafruit-nrfutil version
```

</TabItem>
</Tabs>

Use `adafruit-nrfutil version`, **not** `adafruit-nrfutil --version`. The official guide reports testing version `0.5.3.post16`.

**Step 3: Identify the serial port**

Connect the device and close serial monitors, browser flashers, and other programs using its port. Compare the available ports before and after connecting the device to identify it; the names below are examples.

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Open **Device Manager → Ports (COM & LPT)** and find the device, for example:

```text
USB Serial Device (COM43)
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
ls /dev/cu.*
```

The device usually appears as `/dev/cu.usbmodemXXXX`. Use the actual port shown on your computer.

</TabItem>

<TabItem value="linux" label="Linux">

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

Compare the list before and after connecting the device. It usually appears as `/dev/ttyACM0`, but use the port actually shown on your computer. Check its permissions:

```bash
ls -l /dev/ttyACM0
```

On Ubuntu/Debian, if access is denied and the port belongs to `dialout`, add your user to that group:

```bash
sudo usermod -aG dialout "$USER"
```

Log out and log back in for the change to take effect. Other distributions may use a different serial-access group; check the `ls -l` output and follow your distribution's instructions. Do not run the flashing tool as root to bypass permissions.

</TabItem>
</Tabs>

**Step 4: Start the bootloader update**

Open a terminal in the folder containing the downloaded ZIP, or pass its full path to `--package`. After confirming package compatibility in Step 1, run the command with your current serial port:

If you already entered DFU mode by double-pressing `Reset`, skip this command and use the Step 5 command on the current DFU port **without `--touch 1200`**.

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM43 -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="macos" label="macOS">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank --touch 1200
```

</TabItem>

<TabItem value="linux" label="Linux">

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM0 -b 115200 --singlebank --touch 1200
```

</TabItem>
</Tabs>

**Step 5: Handle a serial port change**

If Step 4 already finished with `Device programmed.`, continue to Step 6 without flashing again.

`--touch 1200` requests DFU mode by opening and closing the port at 1200 baud. The device may reconnect on a different port, causing the first command to stop with `FileNotFoundError: could not open port ...`. This error alone does **not** mean the bootloader was flashed successfully.

Keep USB connected and identify the new DFU port before retrying. Run the update on that port **without `--touch 1200`**:

<Tabs groupId="l1-1w-bootloader-os">
<TabItem value="windows" label="Windows">

Refresh **Device Manager → Ports (COM & LPT)**. For example, if the port changed from `COM43` to `COM45`, retry with:

```text
adafruit-nrfutil --verbose dfu serial --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" -p COM45 -b 115200 --singlebank
```

</TabItem>

<TabItem value="macos" label="macOS">

List the ports again:

```bash
ls /dev/cu.*
```

Replace `/dev/cu.usbmodemXXXX` below with the current DFU port:

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/cu.usbmodemXXXX -b 115200 --singlebank
```

</TabItem>

<TabItem value="linux" label="Linux">

List the ports again:

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

For example, if the DFU port is now `/dev/ttyACM1`, retry with that port and **omit `--touch 1200`**:

```bash
adafruit-nrfutil --verbose dfu serial \
  --package "wio_tracker_l1_bootloader-0.10.0_s140_7.3.0.zip" \
  -p /dev/ttyACM1 -b 115200 --singlebank
```

Replace `/dev/ttyACM1` with the actual DFU port; the number is only an example.

</TabItem>
</Tabs>

If no DFU port appears, try [entering DFU mode manually](#unable-to-enter-dfu--entering-dfu-mode-manually).

**Step 6: Confirm success**

Wait for the tool to finish successfully and report:

```text
Device programmed.
```

A UF2 drive should then appear. Its name depends on the bootloader build; the official guide's Windows example shows `XIAO-BOOT`. Neither the drive name nor the contents of `INFO_UF2.TXT` alone prove that the update succeeded.

**Step 7: Reinstall the application firmware**

Bootloader recovery does **not** reinstall Meshtastic. Follow [Flash Firmware](#flash-firmware) to install the application firmware for **Wio Tracker L1 1W**, not the standard L1 application image.

**Troubleshooting**

- `Command not found`: check that the Python user scripts directory is on your PATH (`Scripts` on Windows or the user `bin` directory on macOS). On Linux, reopen the terminal after `pipx ensurepath`.
- `Permission denied` or `Port busy`: close any program using the device's serial port. On Linux, also check the port permissions in Step 3.
- Port disappears after `--touch 1200`: follow Step 5; do not repeatedly send the command to the old port.
- No DFU serial port appears after a manual reset with a known-good cable and supply: this method requires a functioning serial DFU bootloader. Contact Seeed Studio for board-specific recovery or SWD programming instructions; serial DFU cannot restore an erased bootloader.

### Unable to enter DFU & Entering DFU Mode Manually

Connect the device to your PC with a USB data cable and double-press `Reset`. Check for a removable DFU drive; the drive name and LED indication depend on the installed bootloader. If no drive appears, try another data cable or USB port and check the power supply. A charge-only cable cannot transfer firmware.

For bootloader recovery, identify the DFU serial port and use Step 5 of [Device Bricked & Bootloader Recovery](#device-bricked--bootloader-installation) for your operating system, **without `--touch 1200`**, because the device is already in DFU mode.

### Exiting DFU Mode

Press the `Reset` button once to exit DFU mode.

### Unable to Communicate on the Primary Channel

If the device cannot communicate with nearby nodes or send messages, first check that the LoRa region and modem preset match the surrounding nodes. You should also check whether the default **PSK** has been changed. A different PSK on the primary channel will prevent the device from communicating with other nodes on that channel.

The easiest way to find this issue is through the mobile app. Open the app, connect to the target device, then navigate to `Settings` -> `Channels`. Select the primary channel and check the **PSK** value. If it is different from the surrounding nodes, update it to the same PSK and save the channel settings.

<Tabs>
<TabItem value="ios" label="iOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solution**

If you are not sure which settings were changed, restore the device to its default settings by following the [Factory Reset](#factory-reset) guide. If only the PSK was changed, set it back to `AQ==`.

### Unexpected Shutdown or Restart

#### Description

- After the device turning on, it will turn off or reboot automatically after a while.
- The serial port log ran for a while and then stopped.

Possible causes include a low battery, an unstable external supply, a faulty USB cable, or firmware that does not match the 1W hardware. Do not assume that a restart during normal use has permanently damaged the device.

#### Troubleshoot

1. Charge the battery with charging enabled, or check the Dev Kit's 5 V supply.
2. Try a known-good USB data cable and USB port.
3. Confirm that the installed firmware is intended for the 1W board.
4. If the problem persists, follow [Flash Firmware](#flash-firmware) to reinstall compatible firmware. Back up settings before performing any erase or factory reset.

### Factory Reset

Factory reset restores the device configuration to its defaults. Record your region, channel settings, and any other custom settings before proceeding.

- Use the connected app's `Factory Reset` action as the first option. If the app cannot connect, use an erase/reset workflow only when it is documented for the compatible 1W firmware, then follow [Flash Firmware](#flash-firmware).

- Click the `Factory Reset` Button on the App. The device will reboot with the factory configuration automatically.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="Factory reference screenshot" width={400} height="auto" /></p>

### Direct Messages Fail

#### NodeDB Reset

NodeDB is the local database that stores information about nodes discovered in the current Mesh network. If you encounter a situation where you can't communicate with a certain node, it might be because your NodeDB has stored outdated information for that node. You will need to update it.

Open the app and connect to the target device. Go to **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDBmerge.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

#### Exchange User Info

Each node will periodically send its own node information, enabling other nodes in the mesh to "see" and "recognize" it. Two nodes need to exchange their node information with each other in order to be able to communicate with each other. If you are unable to send or receive private messages with another node on the list, you can manually prompt them to exchange information in the app.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerate Private Key

For encrypted direct messages, nodes exchange public keys; private keys must remain on their own devices and must never be shared. First check connectivity and refresh node information. Regenerate the affected node's key only if a key mismatch is suspected, since changing it requires other nodes to learn the new public key. See [Meshtastic Security Configuration](https://meshtastic.org/docs/configuration/radio/security/).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Save the change and reboot if prompted by the app.

:::note
After key regeneration, refresh the affected node's entry on the other devices and exchange node information again. If an old entry remains, remove that stale entry or reset NodeDB before retrying.
:::

### Signal Quality

- **SNR** compares the received signal level with the noise level. LoRa can receive signals with negative SNR; the usable range depends on the modem preset and spreading factor.

- **RSSI** indicates received signal strength. A less negative value generally means a stronger received signal, but RSSI alone does not determine whether a link is reliable.

Compare packet delivery, SNR, and RSSI using the same modem preset rather than treating a single threshold as a pass/fail test. For better reception, use a correctly matched antenna in an open location away from obstructions and interference.

### Why can other nodes hear my 1 W radio when I can’t hear them?

A lower-power node may receive your 1 W transmission even when its reply is too weak for your radio to decode. This is an **asymmetric link**. Higher transmit power can extend your outgoing range without improving your receiver's sensitivity. Interference near your receiver can also mask the reply.

1. Check that both radios use the same region, modem preset and frequency slot. For a channel test, match the channel name and key.
2. In an open area at short range, take turns sending a few numbered messages on that channel. Check which numbers actually arrived at each end. A broadcast acknowledgment may just mean another node relayed the message.
3. Repeat at the original distance. If only one direction becomes unreliable, raise the antennas or move the receiving node away from nearby transmitters and try again.

### Compatible Antenna

Use a LoRa antenna that matches the operating frequency and supports at least 1 W RF input power.

### Why is my position offset on other nodes?

When you connect to your Wio Tracker L1 1W over Bluetooth, the Meshtastic app shows the device's full-precision GPS fix. Other nodes see the position your device broadcasts on the channel. By default, the channel's **Position precision** is 13 bits (about ±2.9 km), so the shared position can appear some distance from your actual location.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location turned off with the precision slider set to ±2.9 km" width={300} height="auto" /></p>

To share a full-precision position:

1. In the Meshtastic app, open **Channels** and select the channel you use to share your position.
2. Turn on **Precise location** to set position precision to **32 bits**.
3. Repeat on each device whose position you want to share at full precision. Each sender controls the precision of its own broadcasts.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location turned on for full-precision position sharing" width={300} height="auto" /></p>

To apply the same setting with the CLI, use the channel index you want to configure. For channel 0, run:

```shell
meshtastic --ch-set module_settings.position_precision 32 --ch-index 0
```

:::note
On firmware 2.8 and later, public channels (no key, the default key, or a single-byte key) are limited to 15 bits of position precision (about 729 m). To share full precision, use a private channel with a random key.
:::

## Resources

- [Wio Tracker L1 1W model comparison and specifications](/wio_tracker_l1_1w_intro/)
- [Wio Tracker L1 1W pin list](/wio_tracker_l1_1w_intro/#pin-list)
- [Meshtastic Environment Telemetry configuration](https://meshtastic.org/docs/configuration/module/telemetry/)
- [Meshtastic LoRa configuration](https://meshtastic.org/docs/configuration/radio/lora/)
- [Seeed Studio technical support](https://www.seeedstudio.com/contacts)

## Tech Support & Product Discussion

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
