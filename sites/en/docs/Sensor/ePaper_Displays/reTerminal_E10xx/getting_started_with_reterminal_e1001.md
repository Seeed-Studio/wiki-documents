---
description: "reTerminal E1001 7.5-inch 800x480 monochrome ePaper terminal powered by ESP32-S3 (8 MB OPI PSRAM) with 2000 mAh battery, SHT4x sensor, buzzer, mic, microSD, and Seeedash/ESPHome/Arduino support."
title: Getting Started with reTerminal E1001
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.webp
slug: /getting_started_with_reterminal_e1001
sidebar_position: 2
sku: 100073581
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-07-25'
updatedAt: '2026-12-11'
url: https://wiki.seeedstudio.com/getting_started_with_reterminal_e1001/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Getting Started with reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
    </a>
</div><br />

:::tip Try demos without setting up a development environment
If you want to quickly preview project results or try the basic demo firmware before setting up a development environment, open the **[reTerminal E-Series Firmware Hub](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**. You can choose a supported reTerminal E Series device and flash demo firmware directly from a browser.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Firmware Flasher 🖱️</font></span></strong>
    </a>
</div><br />
:::

:::caution Update Firmware Tips
We recommend that you **[complete your product's firmware update](#preliminary)** as soon as you receive it for the best experience.
:::

## Introduction

reTerminal E1001 is a 7.5 inch open-source monochrome ePaper display with exceptional 3-month battery life. Powered by ESP32-S3, it natively supports our SenseCraft Seeedash no-code UI platform for effortless dashboard creation, while supporting Home Assistant, TRMNL E-ink dashboard, Arduino and ESP-IDF for further development. Whether for smart home dashboard visualization, office displays, or educational projects, this ready-to-use Seeedash device delivers beautiful visuals and flexible customization in one elegant package.

### Features

- **Beautiful, Ready-to-Use ePaper Display**
- **Ultra-Low Power with 3-Month Battery Life**
- **No-Code UI Design & Deployment with SenseCraft Seeedash**
- **Works with Popular Software Platforms**
- **Flexible Hardware & Software Customization**

## Specification

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">Item</th>
			<th align="center">Description</th>
		</tr>
		<tr>
			<td align="center"><strong>Product Name</strong></td>
			<td align="center">reTerminal E1001</td>
		</tr>
		<tr>
			<td align="center"><strong>Processor</strong></td>
			<td align="center">ESP32-S3 with 8MB PSRAM</td>
		</tr>
		<tr>
			<td align="center"><strong>Storage</strong></td>
			<td align="center">32MB Flash, support Micro SD card</td>
		</tr>
		<tr>
			<td align="center"><strong>Display</strong></td>
			<td align="center">7.5" Monochrome</td>
		</tr>
		<tr>
			<td align="center"><strong>Resolution</strong></td>
			<td align="center">800 x 480 Pixels</td>
		</tr>
		<tr>
			<td align="center"><strong>Micro SD Card</strong></td>
			<td align="center">Maximum support 32GB SD card, FAT32 format</td>
		</tr>
		<tr>
			<td align="center"><strong>Wireless Connectivity</strong></td>
			<td align="center">2.4GHz 802.11 b/g/n Wi-Fi, Bluetooth 5.0</td>
		</tr>
		<tr>
			<td align="center"><strong>Sensors</strong></td>
			<td align="center">Temperature, humidity sensors</td>
		</tr>
		<tr>
			<td align="center"><strong>Microphone</strong></td>
			<td align="center">Reserved for voice interaction application</td>
		</tr>
		<tr>
			<td align="center"><strong>Buzzer</strong></td>
			<td align="center">Buzzer for sound alert</td>
		</tr>
		<tr>
			<td align="center"><strong>Battery</strong></td>
			<td align="center">2000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>Power Input</strong></td>
			<td align="center">USB-C 5V/1A</td>
		</tr>
		<tr>
			<td align="center"><strong>Working Temperature</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>Dimensions</strong></td>
			<td align="center">176mm x 120mm x 53mm (With Stand) / 17mm (Without Stand)</td>
		</tr>
	</table>
</div>

## Hardware Overview

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/150.png" style={{width:1000, height:'auto'}}/></div><br />

The reTerminal E1001 hardware includes:

1. **7.5-inch ePaper Display**: Monochrome display with 800×480 resolution
2. **Buttons**: Located at the top of the device for manual screen usage
3. **Microphone**
4. **MicroSD Card Slot**: For expandable storage
5. **Power Switch**: Located on the back for powering the device on/off
6. **Status LED**: User indicator (green)
7. **Power LED**: Charge indicator (red)
8. **USB-C Port**: For charging and firmware updates
9. **Expansion Port**: 8-pin expansion header providing VDD, GND, UART, I2C, and GPIO connections
10. **Stand Mounting Inserts**: Embedded nuts (screw holes) on the bottom back of the device for attaching the 3D-printed support stand

## Getting Started

### Preliminary

**Step 1.** Unbox your reTerminal E1001 and ensure all components are included:

- reTerminal E1001 device
- charging data cable
- Quick start guide
- long screwdriver
- screws
- 3D-printed support stand

**Step 2.** (Optional) Install the 3D-printed support stand to place the device upright:

Locate the 3D-printed support stand included in the package. Position the support stand against the designated mounting area on the bottom back of the reTerminal E1001 where the embedded nuts are located. Use a long screwdriver to secure the stand to the device by tightening the screws into the embedded nuts on the back of the reTerminal E1001. Once securely attached, place the reTerminal E1001 on a flat surface where the stand will support it in an upright position.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

::::note
The stand provides a fixed viewing angle and cannot be adjusted. This fixed positioning is designed to offer optimal visibility in most usage scenarios.
::::

**Step 3.** (Optional) Insert a microSD card if you plan to use the device as a digital photo frame or need additional storage.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/133.jpg" style={{width:700, height:'auto'}}/></div>

:::note
The reTerminal E Series ePaper Display only supports MicroSD cards up to 32GB in Fat32 format.  
The 32GB SD card is formatted as exFAT by default. After formatting it to FAT32, it can be successfully mounted and used to store images.
:::

**Step 4.** (Optional) Install USB drivers if needed:

Depending on your operating system, you may need to install USB drivers to ensure proper communication with your reTerminal E1001:

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Windows 11 systems typically include the driver by default
- For Windows 10 and earlier versions, you may need to download and install the CH341 driver from [WCH official website](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)

</TabItem>

<TabItem value="MacOS" label="MacOS">

Download and install the CH34X driver from [WCH official website](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)

</TabItem>

<TabItem value="Linux" label="Linux">

Most modern Linux distributions include the necessary drivers by default

</TabItem>
</Tabs>

### Power On

**Step 1.** Power on the device by sliding the power switch to the **ON** position. The power switch is located on the back of the unit.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/135.gif" style={{width:700, height:'auto'}}/></div>

**Step 2.** On first boot, the device will display product information and network setup instructions.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/1.png" style={{width:600, height:'auto'}}/></div><br />

**Step 3.** The green user LED will light up for approximately 30 seconds, indicating the device is powered on and initializing. 30 seconds of no operation of the device, in order to ensure the power, the device will automatically enter the sleep mode, the LED light will automatically turn off.

:::tip
So, we need to complete the next steps of configuring the network during this time. When the device goes to sleep, you will not be able to find the device's hotspot. If this is the case, you can wake up the device by clicking once on the device's green Wake button.
:::

### Network Setup

<Tabs>
<TabItem value="Network Setup via PC" label="Network Setup via PC" default>

**Step 1.** Connect to the device's Wi-Fi access point from your smartphone or computer. The AP name will appear on the screen (no password required). The network credentials are `reTerminal E1001-{MAC Adress}`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**Step 2.** Once connected, your phone should automatically redirect to the Wi-Fi configuration page. If not, open a browser and navigate to `192.168.4.1`.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**Step 3.** Select your local Wi-Fi network and enter the password, then click "Connect".

:::note
The reTerminal E Series ePaper Display only supports 2.4GHz WiFi networks, not 5GHz or other bands.
:::

**Step 4.** Upon successful connection, the device will emit a confirmation beep and display a pairing code screen.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/136.png" style={{width:600, height:'auto'}}/></div>

### Connecting to SenseCraft Platform

**Step 1.** Visit [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) in your web browser and create an account or sign in.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />

**Step 2.** In the left sidebar, click **Device** to enter the Device page, then click the **+ New Device** button in the upper-left corner.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**Step 3.** Name your device and enter the pairing code displayed on your device's screen and click **Create**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**Step 4.** Once paired, the device will display a message prompting you to create your first dashboard.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/3.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Network Setup via Seeedash App">

The SenseCraft Seeedash app can add your reTerminal E1001 over Bluetooth and configure its Wi-Fi during the same flow.

**Step 1.** Download the app from the [SenseCraft App page](https://sensecraft.seeed.cc/hmi/tools/app), or search for **Seeedash** in the App Store or Google Play, then sign in with your SenseCraft account.

**Step 2.** On the **Devices** page, tap **Connect Device** → **Scan device**, and select your reTerminal E1001 from the list.

**Step 3.** When **Connected Successfully** appears, tap **Connect Wi-Fi Network**, select your 2.4 GHz Wi-Fi network, and enter the password.

For the complete binding, Wi-Fi, and daily-use walkthrough, see [App Binding and Usage](#app-binding-and-usage).

</TabItem>
</Tabs>

### Firmware Update

After the device is successfully added to your SenseCraft account, the platform will automatically check the firmware version. If a newer firmware is available, you will be prompted to update.

You can also check the firmware version manually at any time:

**Step 1.** On the **Device** page, find your reTerminal E1001 to view its details, and note the **current firmware version**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**Step 2.** In the left sidebar, click **Tools** and open the **Firmware Flasher** tab to see the **latest firmware version** available for this device.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**Step 3.** If the current version is older than the latest one, follow the 3-step flow on the Firmware Flasher page to update:

1. **Select your device** — plug the reTerminal E1001 into your computer via the USB-C cable, make sure the power switch is **ON**, then click **Select** and choose your device from the list.

2. **Select firmware** — choose the latest firmware from the release options dropdown.

3. **Flash** — click **Flash** and wait for the update to complete. Enable **Full Flash** only if you want to reset the device to factory state (all data, settings, and designs will be wiped).

:::note

1. Updating the firmware ensures optimal performance and access to the latest features.

2. It is not possible to flash the firmware properly when the device is in the shutdown or sleep state. If you select the correct port for your device but never see the flash firmware progress, you may need to wake up the device by pressing the green button on the top of the unit and try again.

3. **Do a standard Flash** to keep your setup: Wi-Fi, deployed designs, and pictures are preserved. **Do a Full Flash to start fresh**: all data, settings, and designs are wiped (factory state).

:::

### App Binding and Usage

The **SenseCraft Seeedash app** (v1.4.0) lets you add your reTerminal E1001 over Bluetooth, connect it to Wi-Fi, and manage its content from your phone. The app supports reTerminal E1001–E1004 and reTerminal Sticky. The device must run firmware **v2.0.0 or later**.

:::note
The app and the SenseCraft Seeedash web platform use the same SenseCraft account. Designs created in the web workspace also appear in the app.
:::

:::note
The app screenshots use reTerminal Sticky and reTerminal E1001 as examples. The binding flow and settings layout are the same across reTerminal E1001–E1004.
:::

#### Before You Start

- Download and install the app from the [SenseCraft App page](https://sensecraft.seeed.cc/hmi/tools/app), or search for **Seeedash** in the App Store (iOS) or Google Play (Android).
- Sign in with Google, Apple, GitHub, or an email account. Accept the User Agreement and Privacy Policy.
- Enable Bluetooth on your phone and grant the app Bluetooth permission.
- Power on the reTerminal E1001 and keep it nearby. The device must run firmware v2.0.0 or later.
- Have your 2.4 GHz Wi-Fi name and password ready if you want to connect Wi-Fi during binding.

#### Bind Your reTerminal E1001

**Step 1.** On the **Devices** page, tap **Connect Device**, then choose **Scan device**. If no device has been added yet, the page shows **No Devices Connected**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**Step 2.** Wait for **Searching for devices...** and select your reTerminal E1001 from the list. Each entry shows the device name and SN.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**Step 3.** The app shows **Connecting to device...** and asks you to check the device screen.

**Step 4.** When **Connected Successfully** appears, choose **Connect Wi-Fi Network** to configure Wi-Fi now, or **Skip Wi-Fi setup** to do it later.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**Step 5.** Select your 2.4 GHz Wi-Fi network from the list, enter the password, and tap **Connect**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**Step 6.** After the device connects, it appears on the **Devices** page and opens its dashboard.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
If you choose **Skip Wi-Fi setup**, the device stays connected over Bluetooth. Some cloud features, such as remote content and firmware updates, work only after the device is connected to Wi-Fi.
:::

:::note
To reopen the Bluetooth provisioning window, wake the device and press and hold **both the up and down page keys at the same time**. Then open **Device Settings > Wi-Fi Settings** in the app.
:::

#### What You Can Do in the App

- **Device Home & Playlist** — see what the device is showing, add photos or designs, and tap **Apply** to send the playlist to the device. Adding content does not change the device until you apply it.
- **Device Settings** — rename the device, switch Wi-Fi, set the refresh interval, mute the buzzer, enable Battery Saver, update firmware, share the device, or remove it from your account.
- **Device Sharing** — invite another SenseCraft account with a 6-digit sharing code.
- **Firmware Update** — when a new firmware version is available, follow the in-app prompt. Keep the device close and connected over Bluetooth during the update.
- **Web and App** — designs created in the web workspace also appear in the app. Designs that use web-only components are marked **Web Only**.

The **Device Settings** page brings device information, sharing, power saving, Wi-Fi, and firmware updates together:

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### Learn More

For the full step-by-step guides, see the official SenseCraft Seeedash App documentation:

- [App Quick Start](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [Device List & Compatibility](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [Device Home & Playlist](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [Photos & Designs](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [Device Settings & Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [Device Sharing](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## Display Content on Your reTerminal E1001

Once your device is paired, you can start using it to display whatever you like. We recommend **SenseCraft Seeedash** — a no-code cloud platform that lets you design and deploy content to your reTerminal E1001 in just a few clicks.

SenseCraft Seeedash has its own dedicated Wiki with full tutorials and feature documentation. For in-depth guides (account setup, firmware flashing, advanced editor usage, deployment, etc.), please refer to:

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

Since this article is a product **Getting Started**, we will not repeat the same content here — the following only shows how to quickly display something on your reTerminal E1001.

### Home — Start From a Community Template

The fastest way to get something on your screen is to start from a ready-made template. On the **Home** page of SenseCraft Seeedash, you will find a large and continuously growing collection of templates contributed by the community — dashboards, clocks, weather panels, quote walls, calendars, photo frames, and more. Browse the gallery, pick whichever design you like, and deploy it to your reTerminal E1001 with one click.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### Workspace — Manage and Design Your Own Content

The **Workspace** page is where you manage all pages and content shown on the currently bound device. From here you can:

- Create and arrange your own design pages from scratch
- Upload images and organize them into slideshows
- Combine text, widgets, shapes, data, RSS feeds, web content, and more in a single drag-and-drop editor
- Deploy the final design wirelessly to your reTerminal E1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

Once your design is saved, click **Deploy to Device**, select your paired reTerminal E1001, and the content will be transmitted wirelessly to the device. The ePaper display will update to show your design, and you can use the left/right navigation buttons on the device to switch between multiple pages if you created them.

For everything else — detailed editor operations, tips, and release notes — refer to the [SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/).

## Operating the Device

### Refresh Button

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/137.jpg" style={{width:700, height:'auto'}}/></div>

The refresh button at the top of the device serves several functions:

- **Single Press**: Manually refreshes the display and checks for new content from the SenseCraft platform. The buzzer will beep once to confirm the action. This button is also commonly used to wake up the device. You can use this button to wake up a device when it has gone to sleep and a dashboard refresh command is usually not immediately available to the device.

- **Long Press** (future functionality): Will activate voice input mode.

### Navigation Buttons

The left and right buttons allow you to navigate between multiple pages if your dashboard contains more than one page:

- **Left Button**: Navigate to the previous page

- **Right Button**: Navigate to the next page

### Network Reset

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/138.jpg" style={{width:700, height:'auto'}}/></div>

If you need to connect to a different Wi-Fi network:

**Step 1.** Press and hold both navigation buttons (left and right) simultaneously for 2 seconds.

**Step 2.** The device will enter Wi-Fi configuration mode, and you can follow the [Network Setup](#network-setup) steps again to connect to a new network.

### LED Indicators

- **Red LED**:
  - Off: Fully charged or not charging
  - Always on: charging

- **Green LED**:
  - On for 30 seconds at boot: Device is powering on

### Battery Operation

When operating on battery power:

- The device will automatically enter low-power mode between refreshes

- Battery life depends on refresh frequency (typically 3-month on a full charge with default settings)

- The device will display a low battery icon in the top-right corner when the battery level is below 20%

:::tip
If you want to write some code by yourself to read battery voltage, it will be more precise to add 10ms delay before analogRead() function.
:::

### Expansion Pins

The reTerminal E1001 features an 8-pin expansion header (J2) that provides connectivity options for adding external sensors, modules, or other hardware to extend the functionality of your device. This expansion header exposes several ESP32-S3 GPIO pins and communication interfaces, making it a versatile connection point for your DIY projects.

#### Expansion Header Pinout

The 8-pin expansion header (J2) has the following pinout:

:::note
When viewing the device from the back with the top button facing upward, the expansion header pins are numbered from bottom to top, starting with Pin 1 at the bottom and Pin 8 at the top.
:::

<div class="table-center">
 <table align="center">
  <tr>
   <th>Pin (from bottom to top)</th>
   <th>Label</th>
   <th>ESP32-S3 Pin</th>
   <th>Function</th>
   <th>Description</th>
  </tr>
  <tr>
   <td>1</td>
   <td>HEADER_3V3</td>
   <td>-</td>
   <td>Power</td>
   <td>3.3V power supply for external devices</td>
  </tr>
  <tr>
   <td>2</td>
   <td>GND</td>
   <td>-</td>
   <td>Ground</td>
   <td>Common ground reference</td>
  </tr>
  <tr>
   <td>3</td>
   <td>ESP_IO46</td>
   <td>GPIO46</td>
   <td>GPIO</td>
   <td>General purpose I/O with analog input capability</td>
  </tr>
  <tr>
   <td>4</td>
   <td>ESP_IO2/ADC1_CH4</td>
   <td>GPIO2</td>
   <td>GPIO/ADC</td>
   <td>General purpose I/O with analog input capability (ADC1 channel 4)</td>
  </tr>
  <tr>
   <td>5</td>
   <td>ESP_IO17/TX1</td>
   <td>GPIO17</td>
   <td>GPIO/UART TX</td>
   <td>GPIO or UART transmit (TX) signal</td>
  </tr>
  <tr>
   <td>6</td>
   <td>ESP_IO18/RX1</td>
   <td>GPIO18</td>
   <td>GPIO/UART RX</td>
   <td>GPIO or UART receive (RX) signal</td>
  </tr>
  <tr>
   <td>7</td>
   <td>ESP_IO20/I2C0_SCL</td>
   <td>GPIO20</td>
   <td>GPIO/I2C SCL</td>
   <td>GPIO or I2C clock signal</td>
  </tr>
  <tr>
   <td>8</td>
   <td>ESP_IO19/I2C0_SDA</td>
   <td>GPIO19</td>
   <td>GPIO/I2C SDA</td>
   <td>GPIO or I2C data signal</td>
  </tr>
 </table>
</div>

<!-- ## Device Placement -->
<!--

The reTerminal E1001 comes with a 3D-printed support stand accessory that allows you to position the device upright for optimal viewing:

**Step 1.** Locate the 3D-printed support stand included in the package.

**Step 2.** Position the support stand against the designated mounting area on the bottom back of the reTerminal E1001 where the embedded nuts are located.

**Step 3.** Use a long screwdriver to secure the stand to the device by tightening the screws into the embedded nuts on the back of the reTerminal E1001.

**Step 4.** Once securely attached, place the reTerminal E1001 on a flat surface where the stand will support it in an upright position.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

:::note
The stand provides a fixed viewing angle and cannot be adjusted. This fixed positioning is designed to offer optimal visibility in most usage scenarios.

The stand allows the device to be placed on desks, countertops, or shelves, making it ideal for use as an information display, control panel, or digital photo frame in various environments.
:::

-->

## Troubleshooting

### Q1: Device Won't Power On

- Ensure the power switch is in the ON position
- Connect the USB-C cable to charge the device
- Check if the red LED is always on (indicating charging)
- If using battery power, ensure the battery is properly connected and charged

### Q2: Can't Connect to Wi-Fi

- Verify you're entering the correct Wi-Fi password
- Ensure your Wi-Fi network is operational
- Check if your Wi-Fi router supports 2.4GHz networks (5GHz is not supported)
- Try positioning the device closer to your Wi-Fi router

### Q3: Display Not Updating

- Press the refresh button to manually trigger an update
- Verify the device is connected to Wi-Fi (no disconnection icon in the corner)
- Check your SenseCraft account to ensure the dashboard is properly deployed
- If the problem persists, try restarting the device
- If the device still does not respond after restarting, re-flash the corresponding firmware on the SenseCraft Seeedash platform and check whether the device can refresh normally

### Q4: Network Connection Lost

- The device will automatically attempt to reconnect to known networks
- When reconnected, the Wi-Fi disconnection icon will disappear
- If unable to reconnect, follow the Network Reset procedure above

### Q5: Cannot Find Serial Port (COM) on macOS

If your Mac doesn't recognize the reTerminal via USB, follow this compact guide to install the CH340/CH340K driver:

**Step 1. Download and Install the Driver**
Download the driver from the [official WCH page](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html) and run `CH34xVCPDriver.pkg`. 
:::tip
If macOS blocks the installation, go to **System Settings → Privacy & Security**, scroll to find the blocked WCH software, and click **Allow**.
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Step 2. Enable Driver Extension (Critical)**
Open the **CH34xVCPDriver** app from Launchpad, click **Install**, then go to **System Settings → General → Login Items & Extensions → Driver Extensions**. Toggle **CH34xVCPDriver Extensions** to **ON** (blue).
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**Step 3. Connect and Verify**
Ensure the device **power switch is ON** and use a **data USB-C cable** (not charge-only). Open Terminal and run:
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

If you see the device path in the output, the driver is correctly installed and your reTerminal is ready for use!

### Q6: Device Not Charging

If you find that the device is not charging, please try replacing the charging head with a non-Apple brand power adapter.

## Resources

- [reTerminal E1001 Schematic (PDF)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004307_reTerminal_E1001_V1_2_SCH_251120.pdf)
- [ESP32-S3 Datasheet](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [SenseCraft Seeedash Platform Documentation](https://wiki.seeedstudio.com/sensecraft_hmi_overview)
- [reTerminal E1001 Enclosure 3D Model (STP)](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1001_E1002_3D.stp)
<!-- - [GitHub Repository](/getting_started_with_reterminal_e1001) -->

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
