---
description: Frequently asked questions about reCamera Pro — system restart, firmware update, USB NCM driver, Wi-Fi, SDK download, lens replacement, static IP configuration, model conversion, 3D/CAD files and RTSP streaming.
title: reCamera Pro FAQ
sidebar_label: FAQ
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - Q&A
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
sku: 10003420
sidebar_position: 8
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/recamera_pro_qa/
---

# reCamera Pro FAQ

Frequently asked questions about reCamera Pro. If your question is not covered here, see [Collect Logs & Contact Support](#collect-logs--contact-support) at the bottom of this page.

## 1. How do I reset the device?

See https://wiki.seeedstudio.com/recamera_pro_firmware_update/#restart-the-system

## 2. How do I upgrade the firmware?

See https://wiki.seeedstudio.com/recamera_pro_firmware_update/#update-the-firmware

## 3. What should I do if the NCM driver is not recognized?

First make sure your firmware has been upgraded to the latest version. If it still does not work, refer to https://wiki.seeedstudio.com/recamera_network_connection/#usb-net-setup

## 4. Why can't I connect to Wi-Fi?

Check whether your firmware version is already the latest. If the problem still is not resolved, contact us for after-sales service.

## 5. Where can I get the SDK?

The SDK link is here: https://wiki.seeedstudio.com/recamera_pro_bsp_download/

## 6. Can I replace the lens?

Yes. reCamera Pro uses a replaceable-lens design. The front lens panel is magnetic — remove the front cover, then twist the lens to replace it.

## 7. How do I set a static IP?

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

## 8. How do I convert a model?

See https://wiki.seeedstudio.com/recamera_pro_sensecraft/

## 9. Where are the 3D files / CAD files?

We are still organizing the related files.

## 10. How do I use RTSP?

In the WebUI, find the video/display settings area and open **Streaming Settings**. Select the streaming protocol you need (for example, RTSP), then configure the stream address and the account username and password. Once configured, you can use VLC media player to receive the video stream.

## Collect Logs & Contact Support

If none of the answers above resolve your issue, collect logs from the device and contact our technical support team.

The recommended way is through the WebUI: open **Terminal** → **System Log** and download the log files immediately after the problem occurs. See [Collect Logs for Support](/recamera_pro_collect_logs/) for the full walkthrough, including where to find the firmware version and device information.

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
