---
description: Get Started with SenseCAP Solar Node for Meshtastic & LoRa
title: Get Started with Meshtastic
keywords:
  - Meshtastic
  - Solar
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar-node.webp
slug: /get_started_with_meshtastic_solar_node
sku: 114993633,114993643
sidebar_position: 2
last_update:
  date: 11/26/2026
  author: Advent Jiang
createdAt: '2025-05-13'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/get_started_with_meshtastic_solar_node/
---

:::danger note
When the device is in either of the states below, do not manually reboot or turn it off. Otherwise, the device may become bricked.
1. Not finishing the message transmission process
2. Being configured
:::
## Get Started

Before formal deployment, please test and configure the node first.

### Flash Firmware

:::caution note
Do not use `NRF-OTA` to update the firmware, as it may cause the device to become completely unresponsive.
Before flashing the firmware, please run the flash erase step first!
:::

Visit [Meshtastic Web Flasher](https://flasher.meshtastic.org/). Select `Seeed SenseCAP Solar Node` as the target device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-solar.png" alt="pir" width={800} height="auto" /></p>

#### Flash Erase

Click the `trash` symbol.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/FlashEraseIcon.png" alt="pir" width={800} height="auto" /></p>

Download and copy the erase firmware.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/EraseUF2.png" alt="pir" width={800} height="auto" /></p>

Click `Enter DFU Mode`, select and connect to the serial port named `XIAO-xxx`, and a drive named `XIAO-xxx` should appear. Copy the erase firmware to the drive.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

This process may take some time. Please wait for the "XIAO-XXX" drive to disappear.

#### Flash Application Firmware

Choose the firmware version you want. Click `flash`.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/3-steps.png" alt="pir" width={800} height="auto" /></p>

Download the UF2 file and enter DFU mode. Drag the UF2 file to the DFU drive. The firmware should be flashed after the file is copied and the device reboots.

### Install Battery and GPS Module (Optional)

:::tip
When you need to install or replace the battery, use a `button-top` 18650 (3.6 V) battery.
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-battery.png" alt="pir" width={500} height="auto" /></p>
The P1-Pro version has a built-in battery and GPS module. For the P1 version, users need to install the battery and GPS module manually if needed.
:::



- Step 1: Remove all the screws and the cover.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

- Step 2: Install the battery and GPS module.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/install-bat-gps.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/gps_install.png" alt="pir" width={800} height="auto" /></p>

- Step 3: Assemble the shell.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.png" alt="pir" width={800} height="auto" /></p>

:::caution note
Ensure that the shell is properly mounted and the screws are firmly tightened to maintain the device’s waterproof integrity.
:::

### Power on the device

The device needs to be activated by connecting the USB cable before first use. If the blue Mesh light blinks, the device has been successfully turned on, as shown in the video below:

<div class="table-center">
<iframe width="700" height="250" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solarnodeturnon.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::tip
If the device does not respond when you press the button, please charge it first. Do not use a fast charger.
:::

### Connect via App

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS App">

- Select the target device on the Bluetooth panel.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/device_select123.jpeg" alt="pir" width={300} height="auto" /></p>

- Enter the code (the default code is `123456`) and then click `OK` to connect the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/pairing_code123.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

- Click `+` and choose the target device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- Enter the code (the default code is `123456`) and then click `OK` to connect the device.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>


### Connect via Website

If you want to send text messages and communicate with other nodes in the web client, you can connect the device to the [Meshtastic Web Client](https://client.meshtastic.org/messages/broadcast/0) now.

  Step 1: Open the Website

[Click here](https://client.meshtastic.org/messages/broadcast/0) to go to the website.
 <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshtasticWeb.png" alt="pir" width={1000} height="auto" /></p>

  Step 2: Add the new device 
  
    Click "+ New Connection". 

  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteAddNewConnection.png" alt="pir" width={600} height="auto" /></p>

    There are two ways to connect. You can choose your preferred method.

 Method 1: Via Bluetooth
  
    Choose the Bluetooth method. Select the device ID in the pop-up window.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/MeshWebBluetooth.png" alt="pir" width={1000} height="auto" /></p>

 Method 2: Via Serial

    Choose the serial method. Open the device manager to see which port the device is connected to. Select that port in the pop-up window.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteSerialConnection.png" alt="pir" width={1000} height="auto" /></p>

    Your device will be shown in the list. Click to connect. If the connection succeeds, you can see the device status directly on the website.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/WebsiteConnectionSuccess.png" alt="pir" width={300} height="auto" /></p>

### Configure the LoRa

In order to start communicating over the mesh, you must set your region. This setting controls which frequency range your device uses and should be set according to your regional location.

<Tabs>
<TabItem value="ios" label="iOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/configure_LoRa123.png" alt="pir" width={600} height="auto" /></p>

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

### Configure GPS

Please enable GPS. You can adjust the update interval and broadcast interval to obtain more up-to-date location information.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/MeshGPS.png" alt="pir" width={500} height="auto" /></p>

For iOS, please turn on `Accurate Location`. Otherwise, the positioning may be inaccurate.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/IOSAccurateLocation.jpg" alt="pir" width={200} height="auto" /></p>

### Button

|Button Action|Description|
|--|--|
|Press PWR for 3s|Power on|
|Press PWR twice|Update node/location info|
|Press PWR three times|Switch on/off the GPS|
|Press PWR for 5s|Power off|
|Press RST twice|Manually enter DFU|

## Installation

:::danger note
Since the device will be used outdoors for extended periods, please avoid installing the panel in a horizontal position. A tilted or diagonal installation is recommended to prevent water accumulation. Additionally, ensure that all screws are securely tightened and the cover is properly installed. For enhanced waterproof protection, you may also consider applying extra sealing measures.
:::

- **Part List**

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/part-list.png" alt="pir" width={800} height="auto" /></p>



### Step-by-step Installation Guidance

- Step 1: Connect part 1 to the bottom of the device using washers and screws.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Universal-Joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Step 2: Connect the universal joint (part 2) and the bracket (part 3) with screws.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/joint.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Step 3: Connect the RF cable (part 4) and antenna (part 5).

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Step 4: Install the hoop ring in the appropriate position.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/hoop-ring.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Step 5: Connect the universal joint bracket.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connector.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Step 6: Loosen the screws, adjust the universal joint to the appropriate position, and then tighten the screws.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/screws.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

- Step 7: Connect the antenna to the device.

<div class="table-center">
<iframe width="730" height="500" src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-antenna2.mp4" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

### Complete installation guidance

- You can complete the entire installation and initialization process through a video.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/smQe7G0Bbsk?si=kcB8BdoxiwpZqB4g" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

### Add sensors to Solar Node (Optional)

- You can install your sensor by following this video.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/AUFAdRgOCK8?si=9P-X1B7g8unZvVqb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

- The following sensors have been verified to be compatible with the Grove interface on the device.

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
    <td>[MCP9808](https://www.seeedstudio.com/Grove-I2C-High-Accuracy-Temperature-Sensor-MCP9808.html)、PCT2075</td>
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

### Upgrade Antenna (Optional)

- You can replace the antenna with a fiberglass one by watching this video.

If you need an antenna with higher gain, we recommend the [860-930MHz 3dBi fiberglass](https://www.seeedstudio.com/LoRa-Fiberglass-Antenna-Kit-with-base-860-930MHz-3dBi-360mm-p-5315.html) antenna and the [902-928MHz 5.8dBi fiberglass](https://www.seeedstudio.com/RF-Explorer-LoRa-Fiberglass-Antenna-Kit-902-930MHz-5-8dBi-800mm-p-5275.html) antenna.

<div class="video-container">
<iframe width="730" height="500" src="https://www.youtube.com/embed/uCUq7VrNkzc?si=9uiAAZY45B-Sg-wD" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

## FAQ

### Boot Loop

- Reason 

This is usually caused by a firmware flashing failure. When flashing the firmware, please maintain a stable connection.

- Troubleshoot

[Click here](https://wiki.seeedstudio.com/get_started_with_meshtastic_solar_node/#flash-firmware) to re-flash the firmware.

### Device bricked

#### Description

The device does not respond, the LED does not light up, and it cannot pair with your app.

**1) Device can still enter the DFU mode, then try to flash the bootloader**.

#### Flash the Bootloader

- [Bootloader download](https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/xiao_nrf52840_ble_bootloader.zip)

:::danger note
When you are flashing the bootloader, please make sure the cable connection is stable and **DO NOT** disconnect it during the flash process.
:::

**Step1: Adafruit-nrfutil Installation**

For Windows users, press the "Win" key and "R" key, then enter "cmd" in the pop-up window and press "Enter". This opens the command line.

For Mac users, press the "Command" key and "Space" key to open Spotlight. Then enter "terminal" and press "Return". This opens the command line.

For Linux users, open a terminal and use the **Linux** tab below to install the tool with pipx.

**Prerequisites**

- [Python3](https://www.python.org/downloads/)
- [pip3](https://pip.pypa.io/en/stable/installation/)


Check in your command line whether Python and pip are installed successfully. On Linux, use `python3` instead of `python` for these checks.

```
python --version
```

```
python -m pip --version
```

Then "Python xxx" and "pip xxx" should appear. If they do not, please try installing Python again.

<Tabs>
<TabItem value="pypi" label="Installing from PyPI">

For Windows and macOS, install the latest version with the following command. Linux users should use the **Linux** tab.

```
pip3 install --user adafruit-nrfutil
```


Check the installation path:

```
python -m pip show adafruit-nrfutil
```

This is the installation location:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/location.png" alt="pir" width={600} height="auto" /></p>

For Windows users, you may need to add the path manually. Copy the installation location shown in the last step. Then add it as follows:

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/AddPath.png" alt="pir" width={1000} height="auto" /></p>


</TabItem>

<TabItem value="sou" label="Installing from Source">

Use this method if you have issues installing with PyPI or want to modify the tool. First, clone this repo and go into its folder.

```
git clone https://github.com/adafruit/Adafruit_nRF52_nrfutil.git
cd Adafruit_nRF52_nrfutil
```

Note: The following commands use `python3`; however, if you are on Windows, you may need to change it to `python`, since Windows installations of Python 3.x still use the name `python.exe`.

To install in user space in your home directory:

```
pip3 install -r requirements.txt
python3 setup.py install
```

If you get permission errors when running `pip3 install`, your `pip3` is older or is set to try to install in the system directories. In that case use the `--user` flag:

```
pip3 install -r --user requirements.txt
python3 setup.py install
```

If you want to install in system directories (generally not recommended):

```
sudo pip3 install -r requirements.txt
sudo python3 setup.py install
```

To generate a self-contained executable binary of the utility (Windows and MacOS), run these commands:

```
pip3 install pyinstaller
cd Adafruit_nRF52_nrfutil
pip3 install -r requirements.txt
cd Adafruit_nRF52_nrfutil\nordicsemi
pyinstaller __main__.py --onefile --clean --name adafruit-nrfutil
```

You will find the executable in `Adafruit_nRF52_nrfutil\nordicsemi\dist\adafruit-nrfutil` (with `.exe` if you are on Windows).
Copy or move it elsewhere for your convenience, such as a directory in your `%PATH%`.

</TabItem>

<TabItem value="linux" label="Linux">

On Ubuntu/Debian, install `adafruit-nrfutil` with pipx. It isolates the tool from the system Python environment and avoids the `externally-managed-environment` error:

```bash
sudo apt update
sudo apt install pipx
pipx install adafruit-nrfutil
pipx ensurepath
```

On Fedora, use `sudo dnf install pipx` instead of apt. Reopen your terminal, then verify:

```bash
adafruit-nrfutil version
```

Use `adafruit-nrfutil version`, not `adafruit-nrfutil --version`. If the command is not found, check that `pipx ensurepath` completed and reopen your terminal.

</TabItem>
</Tabs>

**Step2: Check your port number**

Connect your device to your PC, and check the port number.

For Windows users, for example:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/Port.png" alt="pir" width={400} height="auto" /></p>

For Mac users, for example:
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/usb-port.png" alt="pir" width={600} height="auto" /></p>

**For Linux users:**

Connect the Solar Node P1 / P1-Pro with a USB data cable. Compare the following output before and after connecting it to identify its serial port:

```bash
ls /dev/ttyACM*
```

The device usually appears as `/dev/ttyACM0`; if nothing is listed, also try `ls /dev/ttyUSB*`. To enter DFU mode manually, double-press the device's `RST` button, then check the port again. Use the current DFU port for flashing.

Check the port permissions, replacing `/dev/ttyACM0` with your actual port:

```bash
ls -l /dev/ttyACM0
```

On Ubuntu/Debian, serial ports usually belong to the `dialout` group. If you get `Permission denied` and the port belongs to `dialout`, add your user to that group:

```bash
sudo usermod -aG dialout "$USER"
```

Log out and log back in for the change to take effect. On other distributions, use the serial-access group shown by `ls -l` and follow your distribution's instructions.

**Step3: Flash the bootloader**

In the terminal or command prompt, navigate to the directory where you downloaded the bootloader zip package and execute the following command, replacing the port with the correct one for your device:

Keep `xiao_nrf52840_ble_bootloader.zip` as a ZIP file; do not extract it. Close any serial monitor or browser flasher connected to the device. If the device is already in DFU mode after double-pressing `RST`, omit `--touch 1200` and use its current DFU port.

- **For Windows**:

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COMXX -b 115200 --singlebank --touch 1200
```
Please change COMXX to your COM port number. For example, if your device is on COM6, change the command to:

`adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p COM6 -b 115200 --singlebank --touch 1200`

If the serial port changes after this command, follow Step 4 below.


- **For macOS**:

```
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/tty.SLAB_USBtoUART -b 115200 --singlebank --touch 1200
```

- **For Linux**:

If you entered DFU mode manually in Step 2, run this command without `--touch 1200`. Replace `/dev/ttyACM0` with your current DFU port:

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM0 -b 115200 --singlebank
```

If the device is still running application firmware and has a serial port, you can append `--touch 1200` to request DFU mode. If it does not respond, double-press `RST`, identify the DFU port again, and use the command without `--touch 1200`.

**Step4: Handle a serial port change**

`--touch 1200` requests DFU mode by opening and closing the serial port at 1200 baud. The operating system may then assign a different port. If the output shows `Touched serial port` followed by a port-not-found error, check whether a new DFU port has appeared. This error alone does not confirm a successful flash or mean the device is damaged.

Keep the USB cable connected. On Linux, run `ls /dev/ttyACM*` again (or `ls /dev/ttyUSB*` if applicable). On Windows, refresh Device Manager; on macOS, check `ls /dev/cu.*`. Retry using the new DFU port and **omit `--touch 1200`**. For example, if the new Linux port is `/dev/ttyACM1`:

```bash
adafruit-nrfutil --verbose dfu serial --package xiao_nrf52840_ble_bootloader.zip -p /dev/ttyACM1 -b 115200 --singlebank
```

Use your actual port name. If the port cannot be opened, check its permissions as described in Step 2 and make sure no other application is using it. If no DFU port appears, double-press `RST` and check again before retrying.

**Step5: Confirm the result and reinstall the application firmware**

Wait for the transfer to finish and the tool to print:

```text
Device programmed.
```

This message confirms that the bootloader transfer completed successfully. Keep the cable connected during the transfer. A port change or the appearance of a USB drive alone is not confirmation of a successful flash.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/BootloaderSolar.png" alt="pir" width={800} height="auto" /></p>

Flashing the bootloader does not reinstall the Meshtastic application firmware. After the successful transfer, follow [Flash Firmware](https://wiki.seeedstudio.com/get_started_with_meshtastic_solar_node/#flash-firmware) to install it before using the device.

### Device not responding or detected via USB

If your Solar Node P1-Pro suddenly becomes unresponsive, with only the green LED lighting up and the device not being recognized via USB, try the following:

1. Disconnect the USB cable and keep the solar panel away from sunlight.
2. Carefully remove the back cover and batteries, avoiding short circuits.
3. Leave the batteries removed for some time.
4. Reinstall the batteries and check whether the device starts and can be recognized via USB.

If the issue persists, please contact technical support.

### Unable to Communicate on the Primary Channel

If the device cannot communicate with nearby nodes or send messages, first check that the LoRa region and modem preset match the surrounding nodes. You should also check whether the default **PSK** has been changed. A different PSK on the primary channel will prevent the device from communicating with other nodes on that channel.

The easiest way to find this issue is through the mobile app. Open the app, connect to the target device, then navigate to `Settings` -> `Channels`. Select the primary channel and check the **PSK** value. If it is different from the surrounding nodes, update it to the same PSK and save the channel settings.

<Tabs>
<TabItem value="ios" label="IOS App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problems_ios.png" alt="Check primary channel PSK in the iOS app" width={500} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android App">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/wio_tracker/communicate_problem_and.png" alt="Check primary channel PSK in the Android app" width={900} height="auto" /></p>

</TabItem>
</Tabs>

**Solution**

If you are not sure which settings were changed, restore the device to its default settings by following the [Factory Reset](https://wiki.seeedstudio.com/get_started_with_meshtastic_solar_node/#factory-reset) guide. If only the PSK was changed, set it back to `AQ==`.

 ### Device automatically turns off

 #### Description

 - After the device turns on, it turns off or reboots automatically after a while.
 - The serial port log ran for a while and then stopped.

 This may be caused by manually and forcibly rebooting or turning off the device while it is in one of the following states: not finishing the message transmission process or being configured.

 #### Troubleshoot

[Click here](https://wiki.seeedstudio.com/get_started_with_meshtastic_solar_node/#flash-erase) to perform a flash erase, and then re-flash the latest firmware.


### Factory Reset

If you want to restore the default settings, you can perform a factory reset. There are two methods for doing the factory reset.

- [Click here](https://wiki.seeedstudio.com/get_started_with_meshtastic_solar_node/#flash-erase) to perform a flash erase, and then re-flash the latest firmware.

- Click the `Factory Reset` button in the app. The device will automatically reboot with the factory configuration.
  <p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/Factory.png" alt="pir" width={400} height="auto" /></p>

### Direct Message Fail

#### NodeDB Reset

NodeDB is the local database that stores information about nodes discovered in the current Mesh network. If you encounter a situation where you can't communicate with a certain node, it might be because your nodedB has stored outdated information for that node. You will need to update it.

NodeDB stores details such as:

- **Node ID**
- **User name**
- **Location information**
- **Signal information (SNR)**
- **Last seen time**

Open the app and connect to the target device. Go to **Settings**->**Device**->**Device Config**->**Reset NodeDB**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/t1000e/sending_failed123.png" alt="Device settings and Reset NodeDB button in the app" width={600} height="auto" /></p>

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

:::tip
Please note the difference between the following options:

- **Reset NodeDB**: Only clears the node database.
- **Factory Reset**: Restores the device to factory settings and removes additional configuration data.
:::

### Power Consumption

Power consumption primarily depends on factors such as the data transmission frequency and GPS update rate.
The figures below are for reference only; actual consumption may vary based on real-world usage conditions.

- **Shutdown sleep mode power consumption**

|Description|Consumption|
|---|---|
|GPS_LED working current|1.02 mA|
|Powered but not activated|56.195 μA|
|Powered and activated|611 μA|

**Example:**

|Battery capacity |Battery life|
|---|---|
|3350|136.8|
|12000|490.2|

- **Active mode power consumption**

|Mode|Current|
|---|---|
|Static Current|10.65 mA|
|EU868 Transmission Current|157.74 mA|
|US915 Transmission Current|205.22 mA|
|GPS Operating Current|50 mA|
|GPS_LED Operating Current|1.02 mA|

### Signal Quality

- **SNR** reflects the quality of the communication link. A normal device usually operates above -7 dB. A device with an SNR lower than -10 dB indicates poor performance.

- **RSSI** is determined jointly by the device and its surrounding environment. A normal device usually operates above -110 dBm. A device with an RSSI lower than -115 dBm is considered to have poor performance.

      To achieve the best signal performance, please use the device in an open, unobstructed area with minimal interference.

### Why is my P1 not receiving messages?

#### 1. The antenna was disconnected

Without an antenna, the P1 receives little signal. When it transmits, the open antenna port reflects most of the outgoing power back toward the radio. Repeated transmissions in this state can damage the transmit circuitry.

**Power off the P1 before reconnecting the antenna.** Use an antenna matched to your LoRa band, then power on the P1 and send it a message from a nearby node.

#### 2. A high-power transmitter is nearby

A strong signal can overload the P1 receiver, causing it to miss LoRa messages while the other radio is transmitting. In extreme cases, the coupled RF energy can damage the receiver.

**Test with the nearby transmitter idle.** If reception returns, increase the distance between the antennas and run their cables separately.

### Why do messages get through in only one direction?

If you regularly receive messages from another node but your replies rarely reach it, you may have an **asymmetric link**. For example, a high-power node may reach you even when your reply is too weak for it to pick up. Interference near that node can also mask your reply. One missed message alone does not indicate a hardware fault.

1. Check that both radios use the same region, modem preset and frequency slot. For a channel test, match the channel name and key.
2. In an open area at short range, take turns sending a few numbered messages on that channel. Check which numbers actually arrived at each end. A broadcast acknowledgment may just mean another node relayed the message.
3. Repeat at the original distance. If only one direction becomes unreliable, raise the antennas or move the receiving node away from nearby transmitters and try again.

### How many packets has my Solar Node transmitted and relayed?

Check **Local Stats** on the Solar Node. The `numPacketsTx` counter shows how many packets the node has transmitted since its last reboot. The `numTxRelay` counter shows how many of those packets it forwarded for other nodes. **The total already includes relays.**

**Read the counters over USB**

Install the [Meshtastic Python CLI](https://meshtastic.org/docs/software/python/cli/installation/), connect the Solar Node with a USB data cable, and close any app using its serial port. If only one radio is connected, run this command.

```shell
meshtastic --dest '^local' --request-telemetry local_stats
```

Keep the quotes around `^local`. It selects the connected radio. To identify the ports of multiple radios, connect them one at a time and check which port appears. Use `ls -1 /dev/cu.usbmodem*` on macOS, `ls /dev/ttyACM*` on Linux, or **Device Manager → Ports (COM & LPT)** on Windows.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/01-usb-ports.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/01-usb-ports.png" alt="macOS terminal showing Meshtastic CLI 2.7.7, the P1-Pro on usbmodem1201 and the X2 on usbmodem1301" width={2140} height={594} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>In this macOS example, the P1-Pro uses <code>usbmodem1201</code> and the X2 uses <code>usbmodem1301</code>. Click any screenshot to enlarge it.</figcaption>
</figure>

With multiple radios connected, use `--port` to select the Solar Node. Replace `/dev/cu.usbmodem1201` with its port, such as `COM6` on Windows.

```shell
meshtastic --port /dev/cu.usbmodem1201 --dest '^local' --request-telemetry local_stats
```

**Read the results**

Look for `Telemetry received` followed by `localStats`. In our test, Meshtastic CLI `2.7.7` omitted zero-valued counters. If the query times out, retry it before recording a value.

| Radio queried over USB | Total sent (`numPacketsTx`) | Relayed (`numTxRelay`) |
| --- | ---: | ---: |
| Solar Node P1-Pro | 5 | 0 (field omitted) |
| MeshPager X2 | 18 | 1 |

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/02-p1-pro-and-x2-local-stats.png" alt="The P1-Pro transmitted 5 packets and relayed none. The X2 transmitted 18 packets, including 1 relay." width={2140} height={1962} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>Local Stats on the P1-Pro (top) and X2 (bottom). Only the X2 shows <code>numTxRelay</code>.</figcaption>
</figure>

The X2 relayed 1 of the 18 packets it sent, so it originated `18 − 1 = 17` packets. Canceled relays (`numTxRelayCanceled`) do not count toward either total.

To test the Solar Node, read its counters before and after sending a message from the X2 on a shared channel. If `numTxRelay` increases, the Solar Node forwarded traffic during that interval.

To count relays over an hour, take two `numTxRelay` readings an hour apart and subtract the first from the second. Check that `uptimeSeconds` increased by about 3,600 seconds. If the node restarted, take a new starting reading.

<details>
<summary>Check a Solar Node remotely using a second radio</summary>

Connect a second Meshtastic radio that can reach the Solar Node. Replace `!abcd1234` with the Solar Node's full node ID. If both radios are connected, use `--port` to select the second radio.

```shell
meshtastic --dest '!abcd1234' --request-telemetry local_stats
```

The P1-Pro recorded 5 transmissions before replying to the X2 over LoRa. The next USB reading showed 6 transmissions and still zero relays. The P1-Pro generated the reply itself, so only `numPacketsTx` increased.

<figure style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <a href="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/1W/03-p1-pro-remote-and-usb.png" alt="The remote query showed 5 transmissions on the P1-Pro. The subsequent USB query showed 6. Both recorded zero relays." width={2140} height={2138} style={{width: '100%', maxWidth: '1000px', height: 'auto'}} loading="lazy" />
  </a>
  <figcaption>The top panel shows the reply received by the X2. The bottom panel shows the P1-Pro’s counters after it sent the reply.</figcaption>
</figure>

</details>

### Charging Current

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/solar_node_diagram.png" alt="pir" width={800} height="auto" /></p>

The Xiao nRF-52840 Plus maximum charging current is 200 mA. The CN3165 charging management chip supports 0.99 A. Therefore, the maximum charging current is 1 A.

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

## Resource
- [Solar Node Battery Life Calculation Table](https://files.seeedstudio.com/products/SenseCAP/Wio-Tracker/Solar%20Node%20Consumption%20Test%20and%20Battery%20Life%20Calculation.xlsx)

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