---
description: Turn ESP32-S3 reTerminal E1001-E1004 or XIAO EE02-EE05 ePaper kits into a private photo frame with ESP32 PhotoFrame, featuring web flashing, a phone app, and deep sleep.
title: Work with ESP32 PhotoFrame
keywords:
  - ePaper display
  - photo frame
  - ESP32 PhotoFrame
  - Immich
  - Google Photos
  - Home Assistant
  - reTerminal E1001
  - reTerminal E1002
  - reTerminal E1003
  - reTerminal E1004
  - XIAO EE02
image: https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/cover.webp
slug: /reterminal_e10xx_esp32_photoframe
sidebar_position: 14
last_update:
  date: 12/29/2026
  author: Wei-Ning Huang
createdAt: '2026-12-28'
url: https://wiki.seeedstudio.com/reterminal_e10xx_esp32_photoframe/
updatedAt: '2026-12-29'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Work with ESP32 PhotoFrame

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/cover.jpg" alt="reTerminal E Series running ESP32 PhotoFrame" style={{width:600, height:'auto'}}/></div>

This guide turns a reTerminal E Series device into a photo frame with **ESP32 PhotoFrame**. You install the firmware from your browser, connect the frame to Wi-Fi with your phone, and send it your first photo. You don't need a server or an account.

## What is [ESP32 PhotoFrame](https://aitjcize.github.io/esp32-photoframe/)?

ESP32 PhotoFrame is an open source firmware that makes an ePaper display a photo frame. The frame keeps your photos on its SD card or in its internal storage, shows a new one on a schedule, and sleeps in between. You manage it from a phone app or from the web page the frame serves itself.

If your photos are already in Immich, Google Photos, Synology Photos or Nextcloud, you can add the optional companion server, which you run at home.

### Why use ESP32 PhotoFrame?

- **Works on its own**: photos are stored on the frame, so it needs no server, and it can run without a Wi-Fi network.
- **Made for photos**: pictures are dithered with the panel's measured ink colors rather than ideal ones, which keeps skin, sky and shadows natural. You can also calibrate the colors for your own panel.
- **Phone app**: set up frames, crop and adjust a photo, preview it as ePaper, and send it. The web interface does the same in a browser.
- **Private**: there is no account and no tracking, and your photos stay on your own network unless you choose a cloud service.
- **Long battery life**: the frame is in deep sleep between pictures, and a battery lasts for months.
- **Home Assistant**: show a camera or image on the frame, follow its battery, and change its settings from automations.
- **Open source**: the [firmware](https://github.com/aitjcize/esp32-photoframe), [app](https://github.com/aitjcize/esp32-photoframe-app) and [server](https://github.com/aitjcize/esp32-photoframe-server) are on GitHub under the MIT license.

## Compatible Hardware

<div class="table-center">

| reTerminal E1001 | reTerminal E1002 |
| :---: | :---: |
| <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/145.jpg" alt="reTerminal E1001" style={{width:200, height:'auto'}}/></div> | <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/146.jpg" alt="reTerminal E1002" style={{width:200, height:'auto'}}/></div> |
| 7.5" Monochrome<br/>4-level grayscale, 800 × 480 | 7.3" Spectra™ 6 (Color)<br/>800 × 480 |
| <div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div> | <div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1002-p-6533.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div> |

</div>

<div class="table-center">

| reTerminal E1003 | reTerminal E1004 |
| :---: | :---: |
| <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/2-reTerminal-E1003-Epaper-Display.jpg" alt="reTerminal E1003" style={{width:200, height:'auto'}}/></div> | <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/2-reterminal-e1004-epaper-display.jpg" alt="reTerminal E1004" style={{width:200, height:'auto'}}/></div> |
| 10.3" Monochrome<br/>16-level grayscale, 1872 × 1404 | 13.3" Spectra™ 6 (Color)<br/>1200 × 1600 |
| <div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1003-p-6731.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div> | <div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1004-p-6692.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong></a></div> |

</div>

:::note
The firmware also runs on the XIAO ePaper driver boards **EE02**, **EE03**, **EE04** and **EE05**. The [supported hardware list](https://github.com/aitjcize/esp32-photoframe#supported-hardware) shows which panels work with each board and how well each one is tested.
:::

## Hardware Guardrails

:::danger Key Hardware & Driver Constraints
- **USB-C data cable & CH34x driver**: Use a USB-C data cable. reTerminal E1001–E1004 use a CH34x USB-to-serial bridge—install the WCH CH34x driver on macOS (and Windows 10 or earlier if no serial port appears).
- **2.4 GHz Wi-Fi only**: reTerminal E1001–E1004 and XIAO EE02–EE05 (ESP32-S3) only connect to 2.4 GHz Wi-Fi networks.
- **Flashing overwrites stock firmware**: Tick **Erase device** when switching from another firmware, or back up the original firmware first with [Back up my frame](https://aitjcize.github.io/esp32-photoframe/#backup).
- **Firmware Hub device scope**: Seeed Firmware Hub lists only **reTerminal E1002, E1003, and E1004**; use the project's web flasher or `esptool.py` for **reTerminal E1001** and **XIAO EE02–EE05**.
- **Deep sleep & Spectra™ 6 refresh**: The frame is unreachable while in deep sleep—press its wake button first before changing settings or uploading photos. Color Spectra™ 6 panels (E1002, E1004) take ~30 s and flicker during refresh.
:::

## What You Need

- A reTerminal E Series device or a XIAO ePaper kit
- A USB-C cable that carries data
- A computer with Chrome or Edge, for installing the firmware
- A phone, and a 2.4 GHz Wi-Fi network
- Optional: a microSD card, for more photos than fit in the internal storage

## Step 1: Install the Firmware

Connect the device to your computer with the USB-C cable, then use either page.

<Tabs groupId="photoframe-flasher">
<TabItem value="web-flasher" label="ESP32 PhotoFrame website" default>

The project's own installer has every supported board and always offers the latest release.

1. Open the **[web flasher](https://aitjcize.github.io/esp32-photoframe/#flash)** in Chrome or Edge.
2. Leave **Release** on **Stable** and choose your device under **Board**.
3. Click **Install firmware**, select the device's serial port, and click **Connect**.
4. Follow the steps shown. When you come from another firmware, tick **Erase device**.
5. Wait about a minute, until the installer says it is done.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/web-flasher.png" alt="ESP32 PhotoFrame web flasher interface" style={{width:500, height:'auto'}}/></div>

</TabItem>
<TabItem value="firmware-hub" label="Seeed Firmware Hub">

The Firmware Hub offers ESP32 PhotoFrame for the reTerminal E1002, E1003 and E1004.

1. Open the **[reTerminal E-Series Firmware Hub](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)** in Chrome or Edge.
2. Click **View platforms** on your device, and choose **ESP32 PhotoFrame** under **Community Projects**.
3. Under **Flash to device**, select **Erase flash + flash**.
4. Click **Connect & flash** and select the device's serial port.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/firmware-hub.png" alt="reTerminal E-Series Firmware Hub showing ESP32 PhotoFrame" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="Command line (esptool)">

Download the merged release binary `photoframe-firmware-<board>-merged.bin` for your board from [GitHub Releases](https://github.com/aitjcize/esp32-photoframe/releases) (for example `seeedstudio_reterminal_e1002` or `seeedstudio_xiao_ee02`), then flash it at `0x0` with `esptool.py` (writing at `0x0` resets Wi-Fi and settings; stored photos are kept):

```bash
esptool.py --chip esp32s3 --port <PORT> --baud 921600 write_flash 0x0 photoframe-firmware-<board>-merged.bin
```

</TabItem>
</Tabs>

:::note
This replaces the firmware on the device. To go back later, flash another firmware for your device. You can also save everything the device holds now with [Back up my frame](https://aitjcize.github.io/esp32-photoframe/#backup) before you install.
:::

## Step 2: Connect the Frame to Wi-Fi

The frame restarts and shows a **Scan to connect** code.

<Tabs groupId="photoframe-setup">
<TabItem value="app" label="With the app" default>

1. Install **ESP Frame** from the [App Store](https://apps.apple.com/app/esp-frame/id6762510995) (paid) or [Google Play](https://play.google.com/store/apps/details?id=com.aitjcize.espframe) (free).
2. Tap **+**, allow Bluetooth, and select your frame.
3. Scan the **Scan to connect** code on the frame's screen.
4. Choose your Wi-Fi network and enter its password.

</TabItem>
<TabItem value="no-app" label="Without the app">

1. Scan the code with your phone's camera and join the hotspot it offers. The password is filled in for you.
2. The setup page opens by itself. If it doesn't, open `http://192.168.4.1`.
3. Choose your Wi-Fi network and enter its password.

</TabItem>
</Tabs>

The frame tests the network before it saves it. If you have no Wi-Fi where the frame will hang, choose **Hotspot** instead: the frame then keeps its own network, which you join to change its photos.

## Step 3: Show Your First Photo

<Tabs groupId="photoframe-setup">
<TabItem value="app" label="With the app" default>

1. Open your frame in the app and tap **Add photo**.
2. Choose how the photo fills the screen, and adjust its colors if you like. The preview shows how it will look on ePaper.
3. Tap **Show now**, or save it to an album on the frame.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/app-edit.jpg" alt="ESP Frame mobile app photo editing screen" style={{width:300, height:'auto'}}/></div>

</TabItem>
<TabItem value="no-app" label="Without the app">

1. Open `http://photoframe.local`, or the frame's name with `.local`, in a browser on the same network.
2. Drop a photo on the page. Drag the handle to compare the original with how it will look on ePaper.
3. Click **Show now** (**Display** in firmware 2.27.0 and older), or **Upload** to save it on the frame.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/web-interface.jpg" alt="ESP32 PhotoFrame web interface photo preview" style={{width:700, height:'auto'}}/></div>

</TabItem>
</Tabs>

:::tip
A color panel takes around half a minute to draw a picture, and it flickers while it does. That is how Spectra™ 6 ePaper works.
:::

## Step 4: Change the Picture by Itself

1. In the frame's settings, open **Auto rotate** and turn it on.
2. Choose when a new picture is shown, such as every morning at 8:00.
3. Keep **Storage** as the source to use the photos on the frame, in random order or one after another.

The frame sleeps between pictures. Its app and web pages can reach it while it is awake, so press its wake button first when you want to change something.

## Optional: Use Your Photo Library

The [companion server](https://github.com/aitjcize/esp32-photoframe-server) brings in photos from Immich, Google Photos, Synology Photos, Nextcloud and more, and can add the date, the weather and your calendar. It crops each photo to the frame without cutting off faces. It runs as a Home Assistant add-on or in Docker:

```bash
docker run -d \
  --name photoframe-server \
  --restart unless-stopped \
  -p 9607:9607 \
  -v /path/to/data:/data \
  aitjcize/esp32-photoframe-server:latest
```

1. Open `http://<your server>:9607` and create your account.
2. In **Photos**, click **Add source** and connect your photos.
3. Wake the frame. In **Frames**, click **Add frame** and enter its address.
4. In the frame's settings, turn on **Auto rotate**, edit a schedule, and choose **This server** as its source.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_ESP32_PhotoFrame/img/server-picture-style.jpg" alt="ESP32 PhotoFrame companion server picture style settings" style={{width:700, height:'auto'}}/></div>

To use the frame in Home Assistant, install the [ESP32 PhotoFrame integration](https://github.com/aitjcize/ha-esp32-photoframe).

## Buttons

<div class="table-center">

| Device | Wake | Next picture | Clear the screen |
| --- | --- | --- | --- |
| reTerminal E1001, E1002, E1003 | Green button | Left button | Right button |
| reTerminal E1004 | Refresh button | Right button | Left button |
| XIAO EE02, EE03, EE04, EE05 | Button 3 | Button 1 | Button 2 |

</div>

To change the Wi-Fi network, hold the wake button for 5 seconds while the frame is awake, then repeat Step 2. All other settings are kept.

## Firmware Updates

The frame updates over Wi-Fi. In the web interface, go to the firmware update card and select **Check**, then **Install**, or turn on **Update firmware automatically**. In the app, these are in the frame's settings under **Firmware**. Your photos and settings are kept.

## FAQ

### Q1: The computer doesn't find the device

- Use a USB-C cable that carries data, and Chrome or Edge.
- On macOS, install [WCH's CH34x driver](https://github.com/WCHSoftGroup/ch34xser_macos) if no serial port appears for a reTerminal.
- Close other programs that use the serial port.

### Q2: The app or the web page can't reach the frame

The frame is probably asleep. Press its wake button and try again. If you want it to be reachable all the time and it has USB power, turn off **Deep sleep** in its **Power** settings.

### Q3: Where do I report a problem?

Open an issue on [GitHub](https://github.com/aitjcize/esp32-photoframe/issues), with your device's model and the firmware version.

## Resources

- **[Website]** [ESP32 PhotoFrame](https://aitjcize.github.io/esp32-photoframe/): the web flasher, and a demo that converts your own photo in the browser
- **[GitHub]** [Firmware](https://github.com/aitjcize/esp32-photoframe)
- **[GitHub]** [Companion server](https://github.com/aitjcize/esp32-photoframe-server)
- **[GitHub]** [ESP Frame app](https://github.com/aitjcize/esp32-photoframe-app)
- **[GitHub]** [Home Assistant integration](https://github.com/aitjcize/ha-esp32-photoframe)
- **[Docs]** [Wi-Fi setup in detail](https://github.com/aitjcize/esp32-photoframe/blob/main/docs/WIFI_SETUP.md)
- **[Docs]** [REST API](https://github.com/aitjcize/esp32-photoframe/blob/main/docs/API.md)
- **[Wiki]** [Getting Started with reTerminal E1003](/getting_started_with_reterminal_e1003)
- **[Wiki]** [Getting Started with reTerminal E1004](/getting_started_with_reterminal_e1004)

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
