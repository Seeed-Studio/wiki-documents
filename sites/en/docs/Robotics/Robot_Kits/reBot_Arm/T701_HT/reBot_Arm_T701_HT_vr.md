---
title: reBot Arm T701 HT VR Teleoperation
sidebar_label: VR Teleoperation
description: Control the reBot Arm T701 HT with VR controllers over USB or WiFi, check controller data, and use end-effector pose tracking and gripper control.
keywords:
  - reBot
  - T701 HT
  - VR
  - Quest
  - Pico
  - Dual-Arm Teleoperation
  - WebXR
slug: /rebot_t701_ht_vr
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
aliases:
  - /rebot_t701_ht_quest
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-19'
url: https://wiki.seeedstudio.com/rebot_t701_ht_vr/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT VR Teleoperation

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

Use the left and right VR controllers to control the corresponding T701 HT arms, including end-effector pose tracking and gripper control. The headset browser reads controller data through WebXR and sends it to the computer over WebSocket. The stream server then forwards it to the dual-arm controller over UDP.

:::note[Device support]

This demo has been tested and confirmed to work on both Quest and Pico 4 headsets. Both use a WebXR-capable headset browser to connect through the WebXR → WebSocket → UDP pipeline. The instructions below use Quest as the example and cover both USB and WiFi connections.

:::

:::warning[Pico play area and orientation requirements]

When using Pico, you must stay within the VR play area configured on the headset and face the same direction as when the headset was powered on. Standing outside this area or facing a different direction will cause incorrect joint mapping. Check both your position and facing direction before starting teleoperation.

:::

<section className="section-card">

## Environment and Connections

Follow the [Quick Start](https://wiki.seeedstudio.com/rebot_t701_ht_getting_started/#install-the-sdk) to install the SDK, check joint and gripper feedback, and verify the zero positions. Connect the left arm to CAN1 and the right arm to CAN2.

Prepare a VR headset and both controllers. USB mode also needs a USB data cable; WiFi mode needs the headset and computer on the same LAN.

Run the commands below from the SDK root. In each new terminal, return to that directory and activate the `t701-ht` environment.

```bash
conda activate t701-ht
```

### Check the Connection

Choose USB or WiFi and complete the checks for that mode before starting the stream UI.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (Wired)">

On Ubuntu, install ADB with `sudo apt install adb` if needed. Enable developer mode and USB debugging on the headset, connect it to the computer with a USB data cable, then run the following command.

```bash
adb devices
```

If the status is `unauthorized`, allow USB debugging in the headset and run `adb devices` again. Continue once the status is `device`.

</TabItem>
<TabItem value="wifi" label="WiFi (Wireless)">

Connect the headset and computer to the same LAN. WiFi mode requires no USB cable or ADB.

On Ubuntu, install OpenSSL with `sudo apt install openssl` if needed. Then check the computer's LAN IP address and OpenSSL version.

```bash
hostname -I
openssl version
```

Note the computer's IP address on the LAN shared with the headset. Ignore addresses for virtual adapters such as Docker or VPN interfaces.

</TabItem>
</Tabs>

</section>

<section className="section-card">

## Start Streaming

Start the stream UI in the same terminal.

```bash
python Quest_controller_stream/quest_stream_tui.py
```

Use Up/Down to select a field, Left/Right to adjust it, `E` to edit addresses or ports, and Enter to activate a button. The initial defaults are WiFi / 8080, and the UI saves your settings. When switching modes, select **Stop Server** first, then set the mode and ports shown in the relevant tab.

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB (Wired)">

#### Stream Settings

| Setting | Value |
| --- | --- |
| Mode | USB |
| Force HTTPS | False |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |

#### Start and Open the Page

Select **Start Server**. The program uses `adb reverse` to forward the headset's ports 8080 and 8765 to the computer. Open this URL in the headset browser:

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

Set the page's WebSocket input to `ws://localhost:8765`. USB mode uses **HTTP / WS** and does not need an HTTPS certificate. Here, `localhost` reaches the computer through USB forwarding.

#### Command-Line Launch (Optional)

Without the stream UI, run this command from the SDK root. Do not run it alongside a server launched by the UI:

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi (Wireless)">

#### Stream Settings

| Setting | Value |
| --- | --- |
| Mode | WiFi |
| Force HTTPS | True |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |
| Cert File | .certs/quest-controller.crt |
| Key File | .certs/quest-controller.key |

#### Start and Open the Page

Select **Start Server**. WiFi mode uses **HTTPS / WSS**. If the certificate and private key are missing, the program generates a self-signed certificate with OpenSSL.

Open the WiFi URL displayed in the UI on the headset browser, checking that it uses the computer's actual LAN IP. For example, if the computer's IP is `192.168.1.100`:

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

Replace the example IP with the computer's actual IP. On first access, handle the self-signed certificate prompt in the browser and reload the page. Set the WebSocket input to `wss://ACTUAL_COMPUTER_IP:8765`, not `localhost` or `ws://`.

The `0.0.0.0` HTTP Host and WS Host values are listening addresses, not addresses to open on the headset. When the stream server and dual-arm controller run on the same computer, the UDP destination remains `127.0.0.1:5005`.

#### Command-Line Launch (Optional)

Without the stream UI, run this command from the SDK root. Do not run it alongside a server launched by the UI. `--adb never` disables ADB forwarding and automatically enables HTTPS / WSS.

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb never
```

</TabItem>
</Tabs>

After connecting with the selected mode, select **Start XR Stream** on the headset page. Check the following status values:

| Page status | Expected value |
| --- | --- |
| WebSocket | Connected |
| XR | Running |
| Both controllers | Tracking |

The page restores saved WebSocket settings. After switching modes, check that the input's protocol, IP, and port match the selected tab, then save the settings.

</section>

<section className="section-card">

## Check Controller Data

Select **Start Verify** in the computer's stream UI. Move both controllers and check that the packet count increases and pose and button data change with your input.

Then select **Stop Verify**. Keep the server, the selected USB or WiFi connection, and headset XR stream running. Verify and the dual-arm controller use the same UDP 5005 port and cannot receive simultaneously.

| Terminal key | Function |
| --- | --- |
| `1` / `2` / `3` / `4` | Open Controls, Left Hand, Right Hand, and Logs. |
| `Tab` | Switch pages. |
| `Q` | Stop the stream server and quit the UI. |

</section>

<section className="section-card">

## Start Dual-Arm Control

:::warning[Clear the motion range before starting]

Stop Verify and any other receiver on UDP 5005. **Initialization can begin as soon as the first controller packet is decoded, even without valid tracking on both sides or a press of Squeeze.** During normal startup the left arm moves first, then the right. The initial J7 motor targets are `+π/2` rad on the left and `−π/2` rad on the right.

Secure the robot, remove payloads and clear the motion and return paths before launch. If setup fails partway through, the exit routine may still send homing commands to an arm that has initialized. Stay with the robot and keep clear of pinch points.

:::

In a second terminal, from the SDK root:

```bash
conda activate t701-ht
cd scripts
python t701_ht_vr_dual_cartesian_qp_control.py
```

Wait for both arms to reach their starting poses and for the terminal to display `开始控制` (control started).

| Input | Robot behavior |
| --- | --- |
| Hold **Squeeze** on the left or right controller | The corresponding arm follows the controller pose. |
| Release **Squeeze** | Hold the current position. |
| Use **Trigger** while holding Squeeze | Open or close the corresponding gripper. |
| Press the primary button (X on the left Quest controller, A on the right, both shown as A in the terminal) | Smoothly reset that arm to its initial joint angles for this run. |
| Press `Ctrl+C` in the control terminal | Attempt to return the joints and connected grippers to zero in MIT mode, then request braking. Press `Ctrl+C` again during homing to interrupt the return and request braking. |

VR homing has no fixed timeout if feedback keeps arriving but a joint or gripper cannot reach zero. Check each arm’s homing result and actual position. After the controller exits, press `Q` in the streaming interface to stop the server and quit.

</section>

<section className="section-card">

## Troubleshooting

| Symptom | Check and action |
| --- | --- |
| USB page does not open | Confirm USB debugging authorization, device status `device` in `adb devices`, and a running stream server. Use `http://localhost:8080`. |
| WiFi page does not open | Confirm that the headset and computer are on the same LAN. Use `https://ACTUAL_COMPUTER_IP:8080`, handle the certificate prompt, and check that the computer allows connections on ports 8080 and 8765. |
| WebSocket alternates between Connecting and Reconnecting | USB uses `ws://localhost:8765` with Force HTTPS disabled; WiFi uses `wss://ACTUAL_COMPUTER_IP:8765`. Check whether the page restored settings from the other mode. |
| Cannot bind UDP 5005 | Stop Verify, `udp_receiver_test.py`, or another receiver using the port. |
| No decodable controller packet within 10 seconds | The program exits before arm initialization. Check Start XR Stream, the WebSocket connection and the UDP destination `127.0.0.1:5005`. Separately verify that both controllers show Tracking before launch. |
| One arm stops following | During tracking, the program requests a position hold if the latest packet is over 250 ms old or the pose is invalid. Release Squeeze immediately. If you keep holding it, motion may resume automatically when tracking recovers. |
| Connection mode changes after resetting settings | Reset Defaults or deleting the saved configuration restores WiFi / 8080. Set the mode and ports in the selected tab again; switching modes does not reset ports automatically. |

</section>

<section className="section-card">

## Desktop UI (Optional)

The desktop UI (`Quest_controller_stream/quest_stream_ui.py`) uses `PyQt5`, included in `requirements.txt`, and saves its own `.quest_stream_ui.json`. Configure the same USB or WiFi protocols and addresses separately in the desktop UI.

</section>

</div>
