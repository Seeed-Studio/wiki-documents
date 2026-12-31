---
description: Get Started with Wio Tracker L2 Series. Guiding for device installation, firmware flashing and device connection.
title: Get Started with Meshtastic
keywords:
  - Meshtastic
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /get_started_with_meshtastic_wio_tracker_l2
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-06-17'
updatedAt: '2026-12-09'
url: https://wiki.seeedstudio.com/get_started_with_meshtastic_wio_tracker_l2/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


:::danger note
When the device is in the states below, please don't manually reboot or turn off it. Or else the device can be dead.

1. Not finishing the message transmission process
2. Being configured
:::

## Flash Firmware


Visit [Meshtastic Web Flasher](https://flasher.meshtastic.org/).

For Wio tracker `Wio Tracker L2 Pro` and `Wio Tracker L2` firmware flashing, select the target device to `Seeed Wio Tracker L2` and choose the latest firmware, then click `Flash`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Flash.png" alt="pir" width={800} height="auto" /></p>

Switch on the device, click `Enter DFU Mode`, there will be a serial port named `Tracker L2`, click and connect it.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/StartFlash.png" alt="pir" width={800} height="auto" /></p>

Click **Flash** to begin. Selecting **Full Erase and Install** also clears the settings and channels saved on the device.

If an update fails and the L2 stops responding, follow the [USB recovery steps](#screen-stays-black-after-flashing-the-firmware).

## Get Started


### UI Switching


<Tabs>

<TabItem value="1" label="MUI to BaseUI">
Go to Setting page **->** Choose `Reboot/Shutdown` **->** Long press the Bluetooth icon **->** Click `OK`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MUIToBaseUI.png" alt="pir" width={900} height="auto" /></p>

:::tip
The BaseUI switch popup appears when you `long-press` the Bluetooth icon.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LongPress.gif" alt="pir" width={250} height="auto" /></p>

If you just click the Bluetooth icon, you will enter Bluetooth mode. If so, long press the Bluetooth icon shown on the screen, the device will automatically reboot to MUI.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GoBackMUI.gif" alt="pir" width={250} height="auto" /></p>

:::

</TabItem>

<TabItem value="2" label="BaseUI to MUI">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BasetoMui.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

### Phone Connection

**Step1. Find Node ID**

Find MAC address on device sticker. The Node ID is based on the last four digits of the MAC address. The last digit should `-2`. For example, if the device is 29CA, then the real node if should be 29c8.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/MACAddress.png" alt="pir" width={300} height="auto" /></p>

**Step2. Get in Bluetooth Connection Mode**

<Tabs>

<TabItem value="3" label="MUI">

Go to `Setting` page, click `Reboot/Shutdown`, then click the `Bluetooth icon`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

:::tip

While using MUI, please first switch to Bluetooth Pairing mode before pairing with your ohone. Or else your phone can not recognize your device.
:::

The device will then reboot in Bluetooth mode. The Bluetooth pairing code will be shown on the screen.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothParingMode1.png" alt="pir" width={500} height="auto" /></p>

</TabItem>

<TabItem value="4" label="BaseUI">

The device is always in Bluetooth pairing mode, requiring no special operation.

</TabItem>
</Tabs>

**Step2. Download Meshtastic APP**

[Click here](https://meshtastic.org/downloads/) to download Meshtastic APP.

**Step3. Pair with Device**

<Tabs>

<TabItem value="5" label="IOS">

- Select the target device on the Bluetooth panel.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- Enter the code shown on the screen and then click `Pair` to connect the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="6" label="Android">

- Select the target device on the Bluetooth panel.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndroidX1Connection.png" alt="pir" width={300} height="auto" /></p>

- Enter the code shown on the screen and then click `OK` to connect the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/CodePairingPhone.png" alt="pir" width={300} height="auto" /></p>


</TabItem>
</Tabs>

### Configure LoRa

In order to start communicating over the mesh, you must set your region. This setting controls which frequency range your device uses and should be set according to your regional location.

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

<Tabs>

<TabItem value="7" label="Configure on MUI">

Go to `Setting` page, click `LeoR Region`, the device will automatically reboot.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/LoRaSetting.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="8" label="Configure on BaseUI">

Go to `LoRa Info` page, click `Region`, choose region and then click the `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BaseUILoRa.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="9" label="Configure on Phone">

<Tabs>
<TabItem value="ios" label="IOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/AndridLorasetting.jpg" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

</TabItem>

</Tabs>

Now that you have set the LoRa region on your device, you can continue with configuring any [LoRa Configs](https://meshtastic.org/docs/configuration/radio/lora/) to suit your needs.

### Map Usage

<Tabs>

<TabItem value="10" label="Offline Map">

**Step1. Enable GPS**

You need to enable GPS to get position. This can be configured directly on device by `long pressing the position icon`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

Also, you can configure it on your phone APP.

**Step2. SD Card Preparation**

You need to format and install map in your SD card. For detailed SD card usage tutorial, please [click here](/l2_sd_card) to view.

**Step3. Install SD Card**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardPlugin.gif" alt="pir" width={450} height="auto" /></p>

**Step4. View Map**

Waiting for the map to load. After successfully connecting to Wi-Fi and obtaining location, the device will display an offline map.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={450} height="auto" /></p>

</TabItem>

<TabItem value="11" label="Online Map">

**Step1. Enable GPS**

You need to enable GPS to get position. This can be configured directly on device by `long pressing the position icon`. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/GPSEnableMUI.png" alt="pir" width={900} height="auto" /></p>

Also, you can configure it on your phone APP.

**Step2. Set and enable Wifi**

Set the Wifi name and password. This can be operated directly on device. 

:::tip

The connected Wifi should be 2.4G. 5G Wifi can not be used by the device.

:::

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSetting.png" alt="pir" width={450} height="auto" /></p>

Wifi is disabled when the wifi ip is empty and the wifi icon is grey. Wifi is enabled when the wifi ip is displayed and the wifi icon is white. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

Long press the `Wifi` icon to switch status.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiSwitchMUI.png" alt="pir" width={450} height="auto" /></p>



**Step3. View map**

Waiting for the map to load. After successfully connecting to Wi-Fi and obtaining location, the device will display an online map.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


## Advanced Usage

### Connect via Website

If you want to text messages and communicate with other nodes in the website, you can connect the device to the [Meshtastic Website](https://client.meshtastic.org/messages/broadcast/0) now.

  **Step 1**: Switch to BaseUI

  **Step 2**: Open the Website

[Click here](https://client.meshtastic.org/messages/broadcast/0) to go to the webstite.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  **Step 3**: Add the new device
  
    Click "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    Choose serial method. Open the device manager to see which port the device is connected to. Choose that port in the pop-up window.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Your device will be shown in the list. Click to connect. If the connection succeed, you can see the device status directly on the website.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configure GPS

You can adjust the update inerval and broadcast interval to obtain a more up-to-date location information.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

For IOS, please turn on the `Accurate Location`. Otherwise, the positioning may deviate.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>


### Sensor connection

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SensorConnection.png" alt="pir" width={500} height="auto" /></p>

You can add sensor to the device via the grove interface. The following sensors have been verified to be compatible with the Grove interface on the device.

<table>
  <tr>
    <th colspan="2">Sensor type</th>
    <th colspan="1">Sensor Model</th>
  </tr>
  <tr>
    <td rowspan="4">Environmental Sensor</td>
    <td>Pressure</td>
    <td>BMP085</td>
  </tr>
  <tr>
    <td>Temperature</td>
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html) 、PCT2075</td>
  </tr>
  <tr>
    <td>Temperature & Humidity</td>
    <td>[SHT31](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-SHT31.html)/SHTC3/[SHT4X](https://www.seeedstudio.com/Grove-Temp-Humi-Sensor-SHT40-p-5384.html)、AHT10</td>
  </tr>
  <tr>
    <td>Temperature & Humidity & Pressure</td>
    <td>[BME280](https://www.seeedstudio.com/Grove-BME280-Environmental-Sensor-Temperature-Humidity-Barometer.html)</td>
  </tr>
  <tr>
    <td rowspan="2">Other</td>
    <td>Heart Rate & SpO₂</td>
    <td>[MAX30102](https://www.seeedstudio.com/MAXREFDES117-HEART-RATE-AND-PULSE-OXIMETRY-MONITOR-p-2762.html)</td>
  </tr>
  <tr>
    <td>I2C Keyboard</td>
    <td>CardKB</td>
  </tr>
</table>

<Tabs>

<TabItem value="ios" label="IOS">

- Enable Telemetry to get sensor data. If you want to show sensor data on the OLED screen, enale `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/TelemetryIOS.png" alt="pir" width={900} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

- Enable Telemetry to get sensor data. If you want to show sensor data on the OLED screen, enale `on screen`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/TelemetryL2.png" alt="pir" width={900} height="auto" /></p>

</TabItem>
</Tabs>

For example, when a Grove BME280 environmental sensor (temperature, humidity and barometer) is plugged into the Grove interface, the readings can be displayed directly on the device's touchscreen:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BME280.png" alt="BME280 display effect" width={600} height="auto" /></p>

### Other Function

<Tabs>

<TabItem value="12" label="MUI">

<Tabs>

<TabItem value="13" label="Menu Bar">
| Interaction Method | Effect |
|---|---|
| Long press home icon | Resynced |
| Long press node list icon | Enters node filter page |
| Long press settings icon | Screen turns off |

</TabItem>


<TabItem value="15" label="Home Page">

| Interaction Method | Effect |
|---|---|
| Click Message icon| Navigates to the message page |
| Click Node icon | Navigates to the node page |
| Click Clock icon| Real Time/Uptime Switch |
| Long press LoRa icon| LoRa TX off/on|
| Long press Notification icon| Notification enabled/Disabled|
| Click Notification icon| Sound/Banner/Sound & Banner Switch|
| Llong press GPS icon| GPS ON/Off|
| Long press WiFi icon| WiFi ON/Off|
| Long press MQTT icon| MQTT ON/Off|
| Click QR code icon| Displays the device QR code |

</TabItem>

<TabItem value="16" label="Node Page">
| Interaction Method | Effect |
|---|---|
| Click a node| Displays detail Information|
| Long press a node| Enters the private chat|
| View a node Position| Displays the node location in map|

</TabItem>

<TabItem value="17" label="Channel Page">
Long press a channel to disable/enable Notification. Choose and click a channel to enter chat window.

</TabItem>

<TabItem value="18" label="Message Page">
Long press a chat to delete it. Choose and click a chat to enter chat window.

</TabItem>

<TabItem value="19" label="Setting Page">

| Interaction Method | Effect |
|---|---|
| User Short Name | Change device short name|
| User Long Name | Change device long name|
| Screen Pin | Set password for device startup |
| Configuration Pin | Set password for configuration changes |
| Region | Configure LoRa region|
| Modem Preset| Configure LoRa preset |
| Channel | Edit channel|
| Device Role | Configure role |
| WiFi | Set Wifi SSID and password |
| Screen Timeout| Set screen timeout|
| Screen Brightness| Set screen brightness|
| Theme| Switches teame between dark and light backgrounds |
| Screen Calibration | Calibrate screen|
| Language| Switch displayed language|
| Factory Reset | Configuration restored to defaults |
| NodeDB Reset | Node data cleared |
| Clear Chat History | Chat history cleared |
| Reboot (green icon) | Device reboots |
| Turn Off (red icon) | Device powers off |

</TabItem>

<TabItem value="20" label="Tool">
| Interaction Method | Effect |
|---|---|
| Mesh Detector| Displays detected active nodes |
| Signal Scanner| Displays RSSI and SNR of the selected node |
| Trace Route| Displays the routing path of the selected node |
| Statistic | Displays packet decoding information |
| Packet Log | Show device log|

</TabItem>
</Tabs>

</TabItem>

<TabItem value="13" label="BaseUI">

<Tabs>

<TabItem value="21" label="Home">
| Interaction Method | Effect |
|---|---|
| Select "Sleep Screen" | Turns off the display temporarily; wakes with user button press |
| Select "Send Position" | Manually announces device position to nodes on the mesh (speeds up discovery) |

</TabItem>

<TabItem value="23" label="Node">

Nevigate to "Node Action"

| Interaction Method | Effect |
|---|---|
| Select "Favorite" | Marks the selected node as a favorite|
| Select "Trace Route" | Performs a trace route to the selected node |

</TabItem>

<TabItem value="24" label="Position">
| Interaction Method | Effect |
|---|---|
| Select "GPS Toggle" | GPS on/off|
| Select "GPS Format" | Switches PS format|
| Select "Compass Headings" | Toggles between Dynamic, Fixed, and Freeze Heading for "N" |
| Select "Compass Calibrate" | Starts a 30-second compass calibration routine |
</TabItem>

<TabItem value="25" label="LoRa">
| Interaction Method | Effect |
|---|---|
| Select "LoRa Region" | Select LoRa region |
| Select "Device Role" | Switches between device Role |
| Select "Radio Preset" | Chooses from available presets|

</TabItem>

<TabItem value="26" label="System">
| Interaction Method | Effect |
|---|---|
| Select "Notifications" | Enables / disables beeps|
| Select "Bluetooth Toggle" | Enables / disables Bluetooth|
| Select "Reboot/Shutdown" | Manually reboots or powers off the device|

</TabItem>

</Tabs>

</TabItem>
</Tabs>

## FAQ

### Device can not pair with Phone via BLE

- While using MUI, please first switch to Bluetooth Pairing mode before pairing with your ohone. Or else your phone can not recognize your device. Go to `Setting` page, click `Reboot/Shutdown`, then click the `Bluetooth icon`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/BluetoothModeMUI.png" alt="pir" width={800} height="auto" /></p>

- While using BaseUI, after setting and enabling Wifi, you can only connect your device with your phone APP via Network. 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Network%20Connection.png" style={{width:350, height:'auto'}}/></div> 

### Device can not connect with my Wifi

- Please make sure you are connecting a `2.4g Wifi`. The devcie can not pair with 5G Wifi. Usually phone hot spot can be adjusted to be 2.4g in phone setting. So you can test your phone hot spot first.

- Please enable Wifi after setting Wifi name and Wifi password.

Wifi is disabled when the wifi ip is empty and the wifi icon is grey. Wifi is enabled when the wifi ip is displayed and the wifi icon is white. 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/WifiStatus.png" alt="pir" width={900} height="auto" /></p>

### Device automatically turn off

**Description**

- After the device turning on, it will turn off or reboot automatically after a while.
- The serial port log ran for a while and then stopped.

 This is possibly caused by manually and forcely rebooting or turning off the device when the device is in the following states:not finishing the messages transmission process, being configured......

**Troubleshoot**

You need to perform a flash erase, and the re-flash the latest firmware.

### Factory Reset

If you want to restore to the default settings, you can do the factory reset. There are two methods for you to do the factory reset.

<Tabs>

<TabItem value="7" label="Configure on MUI">

Go to `Setting` page, click `Configure Reset`, choose `Factory Reset` and then click the `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FactoryResetMUI.png" alt="pir" width={900} height="auto" /></p>

The device will reboot with default configuration.

</TabItem>

<TabItem value="9" label="Configure on Phone">

Click the `Factory Reset` Button on the App. The device will reboot with the factory configuration automatically. 
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

</TabItem>

</Tabs>

### Direct Message Fail

#### NodeDB Reset

NodeDB is the local database that stores information about nodes discovered in the current Mesh network. If you encounter a situation where you can't communicate with a certain node, it might be because your nodedB has stored outdated information for that node. You will need to update it.

<Tabs>

<TabItem value="7" label="Configure on MUI">

Go to `Setting` page, click `Configure Reset`, choose `NodedB Reset` and then click the `OK`.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/NodedbL2.png" alt="pir" width={900} height="auto" /></p>

The device will reboot.

</TabItem>

<TabItem value="9" label="Configure on Phone">

Open the app and connect to the target device. Go to **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB3.png" alt="Device entry in Settings" width={300} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/L1nodeDB4.png" alt="Reset NodeDB button in Device Config" width={300} height="auto" /></p>
  
</TabItem>
</Tabs>


#### Exchange User Info

Each node will periodically send its own node information, enabling other nodes in the mesh to "see" and "recognize" it. Two nodes need to exchange their node information with each other in order to be able to communicate with each other. If you are unable to send or receive private messages with another node on the list, you can manually prompt them to exchange information in the app.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/USERINFO.png" alt="Device entry in Settings" width={300} height="auto" /></p>

#### Regenerate Private Key

Each node owns a public/private key pair. To exchange an encrypted private message, the sender encrypts it with the recipient's public key, and only that recipient's private key can decrypt it. Two nodes can therefore communicate privately once they know each other's public key. If one node keeps failing in private-message transmission, try regenerating its private key. After regeneration, delete that node from the other devices' node lists so they can reconnect and obtain its new public key.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/RenerateKey.png" alt="Device entry in Settings" width={600} height="auto" /></p>

Reboot the faulty device to make the configuration function.

:::note
After the key regeneration, other device needs to reconnect with the node. So it is better to delete the node in other device's node list.
:::

### Signal Quality

- **SNR** reflects the quality of the communication link. Normal device usually operates above -7 dB. Device with a SNR lower than -10 dB indicates poor performance.

- **RSSI** is determined jointly by the device and its surrounding environment. Normal device usually operates above -110 dBm. Device with an RSSI lower than -115 dBm is considered to have poor performance.

      To achieve the best signal effect, please use the device in an open, unobstructed area with minimal interference for use.

### Why do messages get through in only one direction?

If you regularly receive messages from another node but your replies rarely reach it, you may have an **asymmetric link**. For example, a high-power node may reach you even when your reply is too weak for it to pick up. Interference near that node can also mask your reply. One missed message alone does not indicate a hardware fault.

1. Check that both radios use the same region, modem preset and frequency slot. For a channel test, match the channel name and key.
2. In an open area at short range, take turns sending a few numbered messages on that channel. Check which numbers actually arrived at each end. A broadcast acknowledgment may just mean another node relayed the message.
3. Repeat at the original distance. If only one direction becomes unreliable, raise the antennas or move the receiving node away from nearby transmitters and try again.

### Battery Mapping

```bash
#define OCV_ARRAY 4180, 4040, 3864, 3800, 3745, 3710, 3687, 3663, 3623, 3482, 3300 
```

### Why is my position offset on other nodes?

This is expected behavior, not a GPS or hardware fault. Each channel has a **Position precision** setting, defaulting to **13 bits**. That rounds every position you broadcast to a ~±2.9 km grid (a privacy default for shared channels), while your own device shows its full-precision fix over Bluetooth — so your own position looks accurate but other nodes see an offset.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-off.png" alt="Precise location off, slider at ±2.9 km" width={300} height="auto" /></p>

To send full precision, enable it on **every** device:

1. Open **Channels** in the Meshtastic app and tap your channel.
2. Turn on **Precise location** (sets precision to 32 = full).
3. Repeat on each device — the setting takes effect on the sender.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS/meshtastic-faq-precise-location-on.jpg" alt="Precise location on (full precision)" width={300} height="auto" /></p>

CLI alternative: `meshtastic --ch-set module_settings.position_precision 32 --ch-index 0`

**Note (firmware 2.8+):** public channels (no key, default key, or single-byte key) are limited to 15 bits (~729 m). Use a **private channel with a random key** for full precision.

### Screen stays black after flashing the firmware

If the flasher has finished or reported an error and the screen stays black, press **RST** once (on the right side, below the microSD slot). If Meshtastic starts, recovery is complete.

**Test the L2 Pro display before reflashing**

If the screen stays black, try the experimental test for the **Wio Tracker L2 Pro** color LCD. It resets the display and turns on the backlight. The test runs in RAM and leaves your firmware and settings intact.

1. Download [L2-Pro-Screen-Test-v1.0.zip](https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-v1.0.zip) and unzip it. Open `L2-Screen-Test.html` in desktop Chrome or Edge. Close any other flashers or serial monitors and disconnect other ESP boards.
2. Switch the L2 Pro **OFF** and connect it to your computer with a USB data cable. Hold **U/B**, switch **ON**, wait two seconds and release **U/B**. A black screen is normal in download mode.
3. Confirm the model, click **Run screen test**, select the tracker's USB serial port and click **Connect**. If no port appears, try another data cable or USB port and repeat step 2. If there is still no port, release **U/B**, press **RST** once and report the connection problem to [Seeed Support](mailto:techsupport@seeed.io). The display test has not run.
4. Watch the tracker until the test ends, then click **Save log**.

**What should the LCD show?**

<p style={{textAlign: 'center'}}><a href="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/Display_Recovery/L2-Pro-Screen-Test-Guide.png" alt="L2 Pro LCD test. White, red, green and blue screens lead to eight vertical bars. A dark screen, a faint glow without an image or incomplete bars are abnormal during the test." width={920} height="auto" /></a></p>

- **Normal.** White, red, green and blue each fill the screen for about two seconds. Eight vertical bars then stay on screen until you press **RST**. The rightmost bar is black by design.
- **Abnormal.** During the test, the screen stays completely dark, glows faintly without an image, freezes on one color or shows incomplete or distorted bars. The browser can report `Test finished` even if the screen stayed black.

**Return to your installed firmware**

Release **U/B** and press **RST** once. If the usual startup screen and menu appear, you can stop here. If the screen stays black or goes black again, send [Seeed Support](mailto:techsupport@seeed.io) the saved log. Mention whether you saw the color bars, only a glow or no light at all.

**Reinstall Meshtastic if the device still does not start**

If the L2 still does not start, use USB download mode to reinstall the firmware.

1. Slide the power switch to **OFF**. Connect the L2 directly to your computer with a USB-C data cable.
2. Press and hold **U/B** (the button just below the power switch). Keep it held as you slide the switch to **ON**. Wait about two seconds, then release **U/B**.

   <p style={{textAlign: 'center'}}>
     <a href="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif">
       <img src="https://files.seeedstudio.com/l2-pro-games/L2_USB_Recovery.gif" alt="Holding the U/B button while sliding the Wio Tracker L2 power switch to ON, then releasing U/B." width={270} height={480} loading="lazy" />
     </a>
   </p>

3. The screen stays black in download mode. Open the [Meshtastic Web Flasher](https://flasher.meshtastic.org/) in desktop Chrome or Edge, select **Seeed Wio Tracker L2**, choose the firmware version, and click **Flash**. Select the L2's USB serial port when prompted. If no port appears, try another USB data cable or USB port and repeat steps 1 and 2.
4. Keep the USB cable connected until the flasher reports that installation is complete. With **U/B** released, press **RST** once to start Meshtastic.

If the L2 still shows a black screen after a successful flash, try the L2 factory firmware or Meshtastic `2.8.2 beta` first, then flash the version you need.

### Why does my tracker show zero coordinates or no GPS fix?

In the Meshtastic app, open [Position settings](https://meshtastic.org/docs/configuration/radio/position/). To use the built-in receiver, set **GPS Mode** to **Enabled** and turn **Fixed Position** off. Save any changes, then leave the tracker still under open sky for up to 15 minutes. If the coordinates stay at zero, try the test below.

**Run the outdoor GPS test**

This temporary test runs in RAM on the **Wio Tracker L2 and L2 Pro with a color LCD**. It leaves your installed firmware and settings in place. Charge the L2 Pro first. For the L2 board, connect a charged, compatible battery.

1. Download [L2-GPS-Outdoor-v1.1.zip](https://files.seeedstudio.com/l2-pro-games/L2-GPS-Outdoor-v1.1.zip), extract it and open `L2-GPS-Outdoor.html` in desktop Chrome or Edge. Close other serial tools.
2. Switch the tracker **OFF** and connect a USB data cable. Hold **U/B**, switch **ON**, wait two seconds, then release **U/B**.
3. Confirm the model on the page, click **Load into RAM** and select the tracker's USB port. Wait for **READY** on the tracker. Leave the power switch **ON** and unplug USB.
4. Outdoors, press **U/B** once and release it. Check that **LIVE** appears and the timer starts. Leave the tracker still with a clear view of the sky until **RESULT** appears, up to 15 minutes.

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Ready.png" alt="READY screen prompting you to press U/B to start the test" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>READY</strong> · Waiting for U/B</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Live.png" alt="LIVE screen at eight seconds with valid GPS messages and no fix yet" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>LIVE</strong> · Timer running, searching for a fix</figcaption>
  </figure>
</div>

When the timer advances, the test is running. Rising `RX` and `NMEA` counts show that the tracker is receiving bytes and reading valid messages. It can still be searching for a position.

**Still on READY?** The test has not reached the live screen. Release **U/B** fully, then press it for about half a second. If nothing changes, reload the test and try pressing **U/B** with USB connected. If the tracker restarts when unplugged, check the battery and reload the test.

**Read the result on the tracker**

<div style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem", marginBottom: "1rem"}}>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-Fix.jpg" alt="Photo of the L2 showing GPS FIX at 54 seconds, with a first fix at 44 seconds" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>GPS FIX</strong> · Actual test photo</figcaption>
  </figure>
  <figure style={{flex: "1 1 270px", maxWidth: "340px", margin: 0, textAlign: "center"}}>
    <a href="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/l2-pro-games/L2-GPS-No-Fix.png" alt="Simulated NO FIX screen after 15 minutes with four satellites in view and none used" style={{width: "100%", height: "auto", borderRadius: "6px"}} /></a>
    <figcaption><strong>NO FIX</strong> · Example after 15 minutes</figcaption>
  </figure>
</div>

The photo shows a first fix at **44 seconds** (`TTFF`) and a confirmed fix at **54 seconds**. The receiver saw up to 19 satellites (`MAX SV`) and used up to 5 (`MAX U`). These numbers vary with conditions. A single **NO FIX** result does not establish a hardware fault.

| Screen | What it means and what to do |
| --- | --- |
| **GPS FIX** | The receiver maintained a fix for about 10 seconds. If Meshtastic still shows zero coordinates after restarting, recheck its Position settings. |
| **BRIEF FIX** | The receiver got a fix but could not confirm it for 10 seconds. Keep the tracker still and retry. |
| **NO FIX** | No valid position arrived in 15 minutes. Retry away from buildings and trees. |
| **NO UART DATA** | No bytes arrived from the receiver. Save a photo of the screen, including the `RX` count. |
| **NO VALID NMEA**, **NMEA ONLY** or **DATA LOST** | The test could not read valid GPS messages, lacked position status or lost the data stream. Include the `NMEA` and `BAD` counts when reporting the issue. |
| **POWER ERROR** or **UART ERROR** | The test could not confirm GPS power control or encountered a serial port error. Record the exact message. |

**Take a photo before restarting.** The browser log covers setup only. Press **U/B** to repeat the test, or release **U/B** and press **RST** once to return to your usual firmware. If the issue persists, send [Seeed Support](mailto:techsupport@seeed.io) the photo and your Meshtastic firmware version. If the screen stayed on **READY**, mention whether the button worked with USB connected.

## Resource

- [Power Consumption Calcultion](https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/wio-tracker-l2%20power%20consumption%20.xlsx)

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
