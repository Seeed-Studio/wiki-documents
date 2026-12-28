---
description: Frequently asked questions about reCamera Pro — system restart, firmware update, USB NCM driver, Wi-Fi, SDK download, lens replacement, static IP configuration, model conversion, 3D/CAD files and RTSP streaming.
title: reCamera Pro FAQ
sidebar_label: Q&A
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - Q&A
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
aliases:
  - /recamera_pro_faqs
  - /recamera_pro_collect_logs
  - /recamera_pro_api_faq
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/recamera_pro_qa/
---

# reCamera Pro FAQ

Frequently asked questions about reCamera Pro. If your question is not covered here, see [Collect Logs & Contact Support](#collect-logs--contact-support) at the bottom of this page.

## Frequently Asked Questions

### 1. How do I reset the device?

See https://wiki.seeedstudio.com/recamera_pro_firmware_update/#restart-the-system

### 2. How do I upgrade the firmware?

See https://wiki.seeedstudio.com/recamera_pro_firmware_update/#update-the-firmware

### 3. What should I do if the NCM driver is not recognized?

First make sure your firmware has been upgraded to the latest version. If it still does not work, refer to https://wiki.seeedstudio.com/recamera_network_connection/#usb-net-setup

### 4. Why can't I connect to Wi-Fi?

Check whether your firmware version is already the latest. If the problem still is not resolved, contact us for after-sales service.

### 5. Where can I get the SDK?

The SDK link is here: https://wiki.seeedstudio.com/recamera_pro_bsp_download/

### 6. Can I replace the lens?

Yes. reCamera Pro uses a replaceable-lens design. The front lens panel is magnetic — remove the front cover, then twist the lens to replace it.

### 7. How do I set a static IP?

<details>
<summary>Show the solution</summary>

1. Open a browser and enter the camera's current IP address in the address bar. (If you don't know it, connect the camera to your computer with a USB cable and enter `192.168.42.1`.) Press Enter and log in — the username is `admin`, and the password is the one you set on your first login.
2. Go to **Device Info** → **Network Settings** → **Wired Network Settings**.
3. Find **IP Assignment** and change it from **Automatic** to **Manual**.
4. Fill in the three fields below:
   - **IP address**: an address in the same subnet as your router that no other device is using. For example, if your router is `192.168.1.1`, use `192.168.1.200` (keep the first three segments the same as the router, and pick an uncommon last segment such as 200).
   - **Subnet mask**: `255.255.255.0`
   - **Gateway**: your router's address, e.g. `192.168.1.1`.
5. Leave DNS on automatic. If you prefer to fill it in manually, use `223.5.5.5` as the primary DNS and `8.8.8.8` as the secondary DNS.
6. Click **Save**. Afterwards, access the camera in your browser using the new IP you just set — if the page opens, the configuration succeeded.

:::warning
⚠️ The one thing to watch out for: the first three segments of the IP must match your router, otherwise the camera will become unreachable. If that happens, don't panic — connect the camera to your computer with a USB cable and visit `192.168.42.1` to change it back.
:::

</details>

### 8. How do I convert a model?

See https://wiki.seeedstudio.com/recamera_pro_sensecraft/

### 9. Where are the 3D files / CAD files?

We are still organizing the related files.

### 10. How do I use RTSP?

In the WebUI, find the video/display settings area and open **Streaming Settings**. Select the streaming protocol you need (for example, RTSP), then configure the stream address and the account username and password. Once configured, you can use VLC media player to receive the video stream.

## Troubleshoot by Symptom

This page groups common reCamera Pro issues by **what you see**, so you can jump straight to the fix. If none of these match, [collect logs](#collect-logs-for-support) and share them with support.

| Symptom | Section |
| --- | --- |
| WebUI repeatedly shows Wi-Fi errors / cannot preview | [1. Wi-Fi errors and no preview](#1-wi-fi-errors-and-no-preview) |
| Uploading an FP16 model freezes the WebUI | [2. FP16 model upload freezes the WebUI](#2-fp16-model-upload-freezes-the-webui) |
| Windows cannot reach `192.168.42.1` over USB | [3. Windows USB connection fails](#3-windows-usb-connection-fails) |
| macOS cannot reach `192.168.42.1` over USB | [4. macOS USB connection fails](#4-macos-usb-connection-fails) |
| Internet access lost after plugging in USB | [5. Host computer loses Internet over USB](#5-host-computer-loses-internet-over-usb) |
| Device needs a full reset | [6. Factory reset](#6-factory-reset) |

### 1. Wi-Fi errors and no preview

**Symptom**: the WebUI repeatedly prompts Wi-Fi connection errors and cannot show the live preview.

**Solution**:

- Check whether the device is powered properly — unstable power is the most common cause.
- If powering over the Type-C interface, make sure the adapter supports the **PD protocol**.
- For reliable operation, use the factory-supplied DC power cable (12 V, 3 A).
- After fixing power, verify the Wi-Fi connection in **Device Info → Network Settings** and confirm the green LED is solid before re-opening the preview.

### 2. FP16 model upload freezes the WebUI

**Symptom**: on firmware **V1.1.1 and earlier**, uploading an FP16 precision model causes the main system process to freeze and the WebUI becomes unresponsive.

:::note Terminology
This issue applies to **FP16** (16-bit floating point) model quantization. Some older documentation used the abbreviation "FB16" — both refer to the same quantization format.
:::

**Solution** — use whichever method is available:

<details>
<summary>Show the solution</summary>

#### Option A: Factory reset

Press and **hold the button on the side of the device for 15 seconds** to restore factory settings. The device will reboot with a clean configuration and the offending model removed. See [Firmware update and recovery](/recamera_pro_firmware_update/) for the full reset flow.

#### Option B: Edit the configuration file over SSH

1. Connect to the device via USB and log in over SSH.
2. Open `/userdata/config/rkipc.ini` for editing.
3. In the `[rc_model.0]` section, change the `model` field to `yolox_s.rknn`.
4. Save and restart the device.

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

</details>

### 3. Windows USB connection fails

**Symptom**: after connecting the Type-C cable, `http://192.168.42.1` does not load in the browser on Windows.

**Solution**: the Windows virtual network adapter usually did not obtain an IP address automatically.

<details>
<summary>Show the solution</summary>

1. Open **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings**.
2. Find the adapter named something like `Remote NDIS based Internet Sharing Device` or related to reCamera (unplug/replug to see which adapter disappears and reappears — that is the reCamera Pro interface).
3. Right-click → **Properties**.
4. Double-click **Internet Protocol Version 4 (TCP/IPv4)**.
5. Select **Obtain an IP address automatically** and **Obtain DNS server address automatically**.
6. Click OK and try `http://192.168.42.1` again.

<video
  src="https://raw.githubusercontent.com/6zsz6/seeed_wiki_video/main/reCamera-Pro-network_config.mp4"
  controls
  width="100%"
  preload="metadata">
  Your browser does not support playing this video.
</video>

</details>

### 4. macOS USB connection fails

**Symptom**: after connecting reCamera Pro to your Mac over USB, `http://192.168.42.1` does not load in the browser.

**Solution**: macOS usually did not give the reCamera Pro USB network service a usable IP address. Assign a manual address on the `192.168.42.x` subnet.

<details>
<summary>Show the solution</summary>

1. Connect reCamera Pro to your Mac with a USB-C cable that supports data transfer. If macOS asks whether to allow the accessory to connect, unlock your Mac and click **Allow**.
2. Open **Apple menu → System Settings → Network**. On older versions of macOS, open **System Preferences → Network**.
3. Select **reCamera Pro** in the network service list. If the name differs, unplug and reconnect the USB cable to identify the service that appears when the camera is connected.
4. On newer versions of macOS, click **Details → TCP/IP**. If **Configure IPv4** is already visible in the Network pane, change it there. Set **Configure IPv4** to **Using DHCP with manual address**, then enter `192.168.42.2` in **IP Address**. Click **OK** or **Apply**.
5. Open `http://192.168.42.1` in your browser — type the `http://` prefix explicitly, since the browser may otherwise upgrade the request to `https://` and fail. The reCamera Pro System login page confirms that the USB connection is working.

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**If the login page still does not open:**

- **Verify reachability first.** In Terminal, run `ping 192.168.42.1`. If the ping succeeds but the page does not load, the problem is in the browser; if the ping fails, the problem is in the network configuration.
- **The reCamera Pro network service is missing.** Reconnect the camera directly to your Mac and try another USB port or a known-working data cable. Hold **Option** while opening the Apple menu, choose **System Information**, and check **Hardware → USB** to see whether macOS detects the camera.
- **The service shows "Not Connected" or a self-assigned IP (`169.254.x.x`).** In the **TCP/IP** pane, click **Renew DHCP Lease**, or disable and re-enable the reCamera Pro network service.

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

</details>

### 5. Host computer loses Internet over USB

**Symptom**: after connecting the reCamera to the computer via USB, the host computer cannot reach the Internet.

This happens because the USB network adapter takes priority in the OS routing table. See the [network connection troubleshooting diagram](https://wiki.seeedstudio.com/recamera_network_connection/#computer-network-error) for the fix.

### 6. Factory reset

If none of the above apply and the device is still misbehaving, restore factory settings:

- **Hardware**: press and hold the side button for **~15 seconds** until a prompt sound is heard. Wait for the green LED to stay on continuously.
- **WebUI**: **Device Info → System Settings → Factory Reset**.

See [Firmware update and recovery](/recamera_pro_firmware_update/) for what is preserved and what is wiped.

### Other issues

- RTSP, recording, or storage problems → [Event recording configuration](/recamera_pro_record_settings/) and [Find recordings and storage](/recamera_pro_storage/).
- Model conversion or inference problems → [AI Inference configuration](/recamera_pro_ai_inference/); for custom models see [Choose a model deployment path](/recamera_pro_model_path/).
- API call failures → [API troubleshooting](#troubleshoot-api-calls) (B4 / T3 placeholder).
- Anything else → [collect logs](#collect-logs-for-support), then email the log package, a description of the problem (what you did / what happened / what you expected), and your hardware and firmware versions to **techsupport@seeed.io**.

{/* TODO(verify): cross-reference RTSP/recording/storage and API troubleshooting issues from real support tickets once T3 (api_troubleshooting.md) lands. */}

## Troubleshoot API Calls

### Login

#### Login returns iStatus=-1, what should I do?

The password is incorrect. Verify that the username and password are correct. The default username is `admin`.

#### Login returns iStatus=-3, what should I do?

Repeated failed logins have triggered an IP-based lockout. Wait for `sWaittime` seconds for the lockout to expire, then try again.

#### Login succeeds but subsequent APIs return 401, what should I do?

The Token is missing or expired. Ensure the request header includes `Cookie: token=<JWT_TOKEN>` and that the Token has not exceeded its 24-hour lifetime. If expired, log in again.

#### How long is the Token valid?

The Token is valid for 24 hours by default (`Max-Age=86400`). After it expires, log in again to obtain a new one.

### Network

#### The device becomes inaccessible after changing network settings, what should I do?

Changing the IP address, gateway, or Wi-Fi parameters may cause the device address to change. Access the device via the new address, or recover via a direct network connection.

#### What is the difference between /network/wlan and /network/wifi?

`/network/wlan` is for wireless IPv4 configuration (address, gateway, mask, DNS). `/network/wifi` is for current Wi-Fi connection info, connecting, and disconnecting.

#### What should I put in sSsid when connecting to Wi-Fi?

`sSsid` is the unique identifier of the Wi-Fi network. Call `/network/wifi-list` first, then use the `sBssid` value from the list to connect.

### HTTPS

#### The browser warns about an untrusted certificate when accessing HTTPS, what should I do?

The device uses a self-signed certificate. For local testing, you can proceed past the warning. For production deployment, install a trusted certificate.

#### Cannot access the device via HTTP after enabling HTTPS, what should I do?

After enabling HTTPS, use `https://<DEVICE_IP>` for all subsequent access.

### API Paths

#### Why do some paths start with /api/v1/ and others with /cgi-bin/?

Most endpoints require the CGI base path `/cgi-bin/entry.cgi`. Serial port (`/api/v1/device/serial-port`), basic file (`/api/v1/file`), and storage relay (`/storage/relay/...`) endpoints are direct paths that bypass the CGI layer.

#### Why does an endpoint return 404?

The current firmware version may not implement that endpoint, or the path may be constructed incorrectly. Verify whether the path needs `/cgi-bin/entry.cgi` and check the firmware version.

### Storage and Capture

#### My /storage/relay/... URL stopped working, why?

Relay directories are temporary and expire after inactivity (default 300 seconds). Request `RELAY` again via `POST /record/storage/control` to refresh the timeout, and check `iRelayTimeoutRemain` in `dRelayStatus`. The slot must be in `CONFIGURED` state or higher.

#### Capture start returned success but the file is missing, what should I check?

Capture is asynchronous. Poll `GET /record/capture/status` and watch `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Make sure `sOutput` is an absolute path under `/mnt` and the storage slot is `READY`.

#### Firmware update returns code 10003, what should I do?

A firmware download is already in progress. Check `GET /system/firmware-download-progress`, wait for it to finish, or cancel it with `POST /system/firmware-download-cancel`.

### Exporting Logs

#### How to export logs for support

If the steps above do not resolve the issue, collect the device logs and send them to technical support:

1. Make sure SSH is enabled on the device (Web UI connection settings, or `POST /system/ssh` with `{"bRunning": true}`), then pack the logs on the device:

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. Pull the archive back to your computer:

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. Record the firmware version and device model:

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

Send the log archive, a problem description (what you did / what happened / what you expected), and the hardware model and firmware version to **techsupport@seeed.io**. See [Collect Logs for Support](#collect-logs-for-support) for more ways to gather logs, including the Web UI System Log download.

For the full list of response status codes, see [API Error Codes](/recamera_pro_api_error_codes/). For general API usage, start with the [API Introduction](/recamera_pro_api_introduction/).

## Collect Logs for Support

When [troubleshooting by symptom](#troubleshoot-by-symptom) does not resolve an issue, the next step is to collect logs and device information. Support will ask for:

1. **Firmware version and basic device info** — what the device is running.
2. **System logs** — what the device was doing when the problem occurred.
3. **Steps to reproduce** — how to trigger the problem reliably.

{/* TODO(verify): confirm whether the device or WebUI offers a one-click "export support bundle" feature on current firmware, and document it here if available. */}

### 1. Firmware version and basic device info

Open **Device Info** in the left navigation bar:

- **Basic Information** — hardware/software version information and system resource usage.
- **System Settings** — current firmware version.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

Record the following and include them in your support request:

| Item | Where to find it |
| --- | --- |
| Firmware version | Device Info → System Settings |
| Hardware model / SKU | Basic Information |
| Software versions | Basic Information |
| System resource usage (CPU, memory, storage) | Basic Information |

### 2. System logs

Open **Terminal** in the left navigation bar, then switch to the **System Log** area.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/20260708190224_6_2.png" />

From here you can:

- View system log output in real time.
- Filter logs by log level or keywords.
- Clear the current display.
- **Download the log files** — this is what support needs.

#### What to capture in the logs

- Reproduce the problem while the system log is streaming.
- Download the log **immediately after** the problem occurs, so the relevant entries are still in the buffer.
- If the problem is intermittent, download logs after each occurrence and note the timestamp of each event.

### 3. Terminal console (optional, for advanced users)

The **Terminal console** within Terminal lets you log in to the reCamera Pro system shell directly from the Web UI, without a separate SSH tool.

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

Default credentials for the terminal console:

```
Username: root
Password: recamera
```

:::caution
The terminal console gives full system access. Only run commands you understand, and do not modify system files unless instructed by support.

{/* TODO(verify): confirm whether the default terminal password is still `recamera` on current firmware, and whether changing the WebUI admin password also changes the terminal root password. */}
:::

If you have [enabled SSH](/recamera_pro_device_info/) in Connection Settings, you can also connect over SSH to collect logs — useful if the WebUI itself is unresponsive.

### 4. Steps to reproduce

Support will ask how to trigger the problem. Write down:

- What you were doing when the problem appeared (e.g. uploading a model, starting recording, connecting to Wi-Fi).
- What you expected to happen vs what actually happened.
- Whether the problem is reproducible, intermittent, or one-time.
- The firmware version and any recent changes (model upload, configuration import, firmware update).

### Submitting to support

A complete support request includes:

| Item | Source |
| --- | --- |
| Firmware version | Step 1 |
| Basic device info screenshot | Step 1 |
| Downloaded system log file | Step 2 |
| Steps to reproduce | Step 4 |

Attach these when opening a ticket. The more complete the initial information, the faster the resolution.

## Collect Logs & Contact Support

If none of the answers above resolve your issue, collect logs from the device and contact our technical support team.

The recommended way is through the WebUI: open **Terminal** → **System Log** and download the log files immediately after the problem occurs. See [Collect Logs for Support](#collect-logs-for-support) for the full walkthrough, including where to find the firmware version and device information.

You can also collect logs over SSH (replace `<device-ip>` with your device's IP address; SSH must be enabled in Connection Settings):

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Email the log archives to **techsupport@seeed.io** together with:

- A description of the problem: what you did, what happened, and what you expected to happen.
- Your hardware model and firmware version.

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
