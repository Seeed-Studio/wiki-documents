---
description: Common issues and self-check steps for Reachy Mini Lite and Wireless, covering the camera, microphone, servos, SSH, app installation, and Wi-Fi.
title: Reachy Mini FAQ and Self-Check Guide
slug: /reachymini_self_check
image: https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp
keywords:
  - reachy mini
  - faq
  - self-check
  - troubleshooting
sku: 100090917,100025004
last_update:
  date: 11/27/2026
  author: ZhuYuan
translation:
  skip: [zh-CN, ja, es, pt-BR]
createdAt: '2026-11-23'
updatedAt: '2026-11-23'
url: https://wiki.seeedstudio.com/reachymini_self_check/
---
import SelfCheckTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import styles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

# Reachy Mini FAQ and Self-Check Guide

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/funny/Reachy-mini-wake-up-companion.webp"
alt="Reachy Mini desktop robot"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

This guide covers common issues and troubleshooting steps for both the wired (Lite) and Wireless versions of Reachy Mini.

## Choose a troubleshooting category

Click a tab below to view the corresponding troubleshooting steps or usage guide.

<div className={styles.page}>
<SelfCheckTabs defaultValue="camera" queryString="self-check">
<TabItem value="camera" label="1 · Camera">

## 1. Camera troubleshooting

### 1. Check the cable orientation

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini1.webp"
alt="Correct camera cable orientation"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. If the wiring is correct but the issue persists

Update the robot firmware and app to the latest versions.

The app prompts you when an update is available. You can update the robot firmware from the app settings.

### 3. If the issue persists after updating

**Wireless version:**

Close the app to prevent it from occupying the camera. Connect to Reachy Mini via SSH, then run `reachyminios_check` in the terminal and check the camera logs for errors.

**Wired (Lite) version:**

Connect Reachy Mini to your computer with a USB cable. Close the app to free the camera, then open the Windows Camera app and check whether it displays the Reachy Mini camera feed.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini2.webp"
alt="Windows camera check"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini3.webp"
alt="Checking the camera feed"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. If the issue remains, contact technical support

**Provide screenshots from steps 1–3 and the serial number (SN) on the bottom of the robot so the support team can assist with replacement parts. Related SKUs:**

Camera SKU: 114993030

Camera cable SKU: 100093903

</TabItem>

<TabItem value="microphone" label="2 · Microphone">

## 2. Microphone troubleshooting

### 1. Check the cable orientation: the connection shown below is incorrect; the side marked GND should face down

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini4.webp"
alt="Incorrect microphone connection; the GND side should face down"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. If the wiring is correct but the issue persists

Update the robot firmware and app to the latest versions.

The app prompts you when an update is available. You can update the robot firmware from the app settings.

### 3. If the issue persists after updating

**Wireless version:**

Close the app to free the camera and audio devices. Connect to Reachy Mini via SSH, then run `reachyminios_check` in the terminal and check the microphone logs for errors.

**Wired (Lite) version:**

Connect Reachy Mini to your computer with a USB cable. Close the app to free the microphone, then search for microphone settings in Windows and check whether the Reachy Mini microphone is available and receiving input.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini5.webp"
alt="Windows microphone settings"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini6.webp"
alt="Checking microphone input"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. If the issue remains, contact technical support

**Provide screenshots from steps 1–3 and the serial number (SN) on the bottom of the robot so the support team can assist with replacement parts. Related SKUs:**

Microphone SKU: 100018615

</TabItem>

<TabItem value="servo" label="3 · Servos">

## 3. Servo troubleshooting

### 1. Check that the servos are installed correctly

Refer to the image below.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini7.webp"
alt="Servo installation reference"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 2. Once installation is correct, reassign the servo IDs

#### Wired (Lite) version

Install Python 3.10 or later first.

##### Windows PowerShell

```powershell
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

##### macOS Terminal (a virtual environment is recommended to avoid system Python installation restrictions)

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python web_tool.py --port 8767
```

The browser opens automatically when the tool starts. You can also visit [http://127.0.0.1:8767](http://127.0.0.1:8767).

#### Wireless version

##### 1. Connect the computer and robot to the same Wi-Fi network, then run this in Windows PowerShell (replace ROBOT_IP with the robot's IP address)

```powershell
ssh pollen@ROBOT_IP
```

Enter the password `root`.

##### 2. After logging in to the robot's Raspberry Pi, install the project for the first time

```bash
git clone https://github.com/xiehuangbao888/Reachymini_Servo_Assistant.git
cd Reachymini_Servo_Assistant

python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

##### 3. Stop the service using the servo serial port before starting the tool; otherwise, the servos cannot be scanned

Support the robot's head and close other servo debugging programs, then run:

```bash
sudo systemctl stop reachy-mini-daemon.service

.venv/bin/python web_tool.py --no-browser --port 8767
```

##### 4. Open another PowerShell window on Windows and run the following command (replace ROBOT_IP with the robot's IP address). No output after entering the password is normal

```powershell
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:8767:127.0.0.1:8767 pollen@ROBOT_IP
```

**Open the following address in your Windows browser:**

http://localhost:8767

or

http://127.0.0.1:8767

##### 5. Restore the service when finished

In the robot terminal running the tool, press `Ctrl+C` to stop it, then run:

```bash
sudo systemctl start reachy-mini-daemon.service
```

Select serial port `/dev/ttyAMA3`.

Set the baud rate to `1000000`.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini8.webp"
alt="Servo assistant interface"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

</TabItem>

<TabItem value="ssh" label="4 · SSH Connection">

## 4. Connecting to the robot via SSH

### 1. Username: pollen

Password: `root`

### 2. Find the IP address

You can find the robot's IP address in the Reachy Mini app (for example, an address starting with `192.168`).

### 3. Connect Reachy Mini and your computer to the same Wi-Fi network

If you are familiar with SSH, run `ssh pollen@ROBOT_IP` in a terminal, replacing `ROBOT_IP` with the robot's IP address. Otherwise, you can download [XTerminal](https://www.xterminal.cn/).

After installation, skip registration and use the connection button in the upper-right corner.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini9.webp"
alt="Creating an SSH connection in XTerminal"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Enter the connection details as shown below, save them, and click Connect to open a terminal on Reachy Mini.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini10.webp"
alt="XTerminal SSH connection settings"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. An enabled virtual network adapter can interfere with the SSH connection

</TabItem>

<TabItem value="download" label="5 · App Downloads">

## 5. Reachy Mini app downloads

### 1. Desktop app

Download the latest installer for Windows, macOS, or Linux from the [official download page](https://pollen-robotics.com/reachy-mini/download/).

Previous versions are available on the [GitHub releases page](https://github.com/pollen-robotics/reachy-mini-desktop-app/releases).

### 2. Mobile app

For the Wireless version only.

The mobile app supports iOS and Android.

Use the App Store or Google Play links on the [official download page](https://pollen-robotics.com/reachy-mini/download/).

See the [mobile app guide](https://pollen-robotics.com/reachy-mini/blog/software-stack/).

</TabItem>

<TabItem value="assembly" label="6 · Assembly Guides">

## 6. Assembly videos and guides

**Video guide**

https://pollen-robotics.com/reachy-mini/getting-started/

**Illustrated guide**

https://huggingface.co/spaces/pollen-robotics/Reachy_Mini_BETA_Assembly_Guide

</TabItem>

<TabItem value="wifi" label="7 · Wi-Fi and Hotspot">

## 7. Wireless version cannot connect to Wi-Fi or its hotspot

### 1. Avoid public networks requiring authentication, such as campus networks; try a personal phone hotspot if a stable Wi-Fi network is unavailable

### 2. Connect via Bluetooth and reset the network settings using the button shown below

When prompted for a PIN:

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini11.webp"
alt="Bluetooth PIN prompt"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Use this option to reset the network settings:

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini12.webp"
alt="Resetting Reachy Mini network settings"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Then power-cycle the robot and restart the app.

### 3. If the robot connects to Wi-Fi but gets stuck at the final step, connect via Bluetooth to retrieve its IP address

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini13.webp"
alt="Retrieving the robot IP address via Bluetooth"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

Once you have the IP address, return to the home screen and connect using that address.

<img
src="https://files.seeedstudio.com/wiki/robotics/Reachymini/Reachymini_Trouble/reachymini14.webp"
alt="Connecting by IP address from the home screen"
style={{display: 'block', width: 'auto', maxWidth: 'min(100%, 600px)', height: 'auto', maxHeight: '480px', margin: '16px auto'}}
/>

### 4. Restart the robot and app, then retry the connection

</TabItem>

<TabItem value="usb" label="8 · USB Usage">

## 8. What the USB port is used for

**Wireless version:** The USB port supports peripherals such as USB speakers. The Wireless version does not use USB to connect to the computer.

**Wired (Lite) version:** The USB port connects Reachy Mini to your computer.

</TabItem>

<TabItem value="tutorials" label="9 · Tutorials">

## 9. Tutorials and examples

### 1. See the [Seeed Wiki](https://wiki.seeedstudio.com/reachymini_getting_started/) for development tutorials covering Doubao and other language models, Home Assistant integration, robotic arm voice control, and Reachy Mini × XIAO screen motion control

### 2. See the [official Hugging Face documentation](https://huggingface.co/docs/reachy_mini/index)

</TabItem>

<TabItem value="huggingface" label="10 · Hugging Face and Updates">

## 10. Hugging Face login, expression disconnections, app downloads, and update failures

If your network cannot access Hugging Face, configure a proxy or VPN connection. For the wired (Lite) version, configure it on your computer. For the Wireless version, configure it on the robot itself.

You can ask an AI assistant to help configure the connection. For example, give Codex the following request:

> Help me configure a proxy or VPN on my Reachy Mini so that I can use its apps. Connect remotely to the robot and help set it up. The username is `pollen`, the password is `root`, and the IP address is ROBOT_IP (replace this with the address you looked up).

</TabItem>

</SelfCheckTabs>
</div>
