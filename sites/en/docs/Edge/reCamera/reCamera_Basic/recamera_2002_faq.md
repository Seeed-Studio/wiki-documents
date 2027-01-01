---
description: Frequently asked questions about the reCamera 2002 series — factory reset, firmware upgrade, USB NCM driver, Wi-Fi, static IP, Node-RED, model conversion, SDK, lens replacement, PoE power, accessories, RTSP and camera detection issues.
title: reCamera 2002 Series FAQ
sidebar_label: FAQ
keywords:
  - Edge
  - reCamera
  - reCamera 2002
  - FAQ
  - Q&A
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_basic_qa
sku: 102991897,102991896,102991894,102991895,101991223,102991898,101991224,102991899
sidebar_position: 7
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/recamera_basic_qa/
---

# reCamera 2002 Series FAQ

Frequently asked questions about the reCamera 2002 series. If your question is not covered here, see [Collect Logs & Contact Support](#collect-logs--contact-support) at the bottom of this page.

## 1. How do I reset the device?

See the factory reset instructions: https://wiki.seeedstudio.com/recamera_getting_started/#factory-reset

## 2. How do I upgrade the firmware?

See https://wiki.seeedstudio.com/recamera_os_version_control/

## 3. What should I do if the NCM driver is not recognized?

First make sure your firmware has been upgraded to the latest version. If it still does not work, refer to https://wiki.seeedstudio.com/recamera_network_connection/#usb-net-setup

## 4. Why can't I connect to Wi-Fi?

First confirm that the reCamera version you purchased supports Wi-Fi. For example, "2002w" is the Wi-Fi version — the "w" stands for Wi-Fi. The regular 2002 and the HQ PoE version do not have Wi-Fi functionality. If you still cannot connect to Wi-Fi, please contact our technical support email **techsupport@seeed.io** with screenshots attached.

## 5. How do I set a static IP?

See https://wiki.seeedstudio.com/configure_static_ip_on_recamera/

## 6. What should I do if Node-RED crashes?

Try resetting the device: https://wiki.seeedstudio.com/recamera_getting_started/#factory-reset

If resetting does not help, check whether your Node-RED flow is too complex. Limited by the device's performance, an overly complex workflow can also cause Node-RED to crash.

## 7. How do I convert a model?

See https://wiki.seeedstudio.com/recamera_model_export_online/

## 8. Where can I get the SDK?

It is in this repository: https://github.com/Seeed-Studio/reCamera-OS

## 9. Where are the 3D files / CAD files?

They are all in this repository: https://github.com/xr686/OSHW-reCamera-Series

## 10. Can I replace the lens?

Only the reCamera HQ PoE version supports lens replacement. The lens uses a standard M12 mount.

## 11. What is the PoE power specification?

48V, 0.12A.

## 12. Can I buy accessories separately?

Yes. You can currently find all accessories for the reCamera series here: https://wiki.seeedstudio.com/recamera/

## 13. How do I use RTSP?

Use the RTSP node in Node-RED, then download VLC media player on your computer. Enter the RTSP address along with the username and password, and you will see the live RTSP stream.

## 14. The camera node shows "Not Found Camera Device"

The reCamera 2002 series uses a modular design: the three PCBs are connected entirely through BTB (board-to-board) connectors. If the device receives an external impact or severe vibration, a BTB connector may come loose. You can remove the front lens cover and check whether the BTB connectors are loose; if they are, press them firmly back into place. If the problem still is not resolved, contact us for after-sales service.

## Collect Logs & Contact Support

If none of the answers above resolve your issue, collect the device logs and send them to our technical support team.

Log in to the device over SSH (replace `<device-ip>` with your reCamera's IP address; the default password is `recamera`):

```bash
# Pack the available system logs into one archive
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; logread > /tmp/logread.log 2>/dev/null; tar -czf /tmp/recamera-2002-logs.tar.gz -C /var/log . /tmp/dmesg.log /tmp/logread.log 2>/dev/null"

# Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/recamera-2002-logs.tar.gz .
```

:::note
The exact log locations vary with the reCamera OS version. The command above combines the generic log sources — `dmesg`, `logread` (if available), and `/var/log` — and skips any that are missing.
:::

Email the log archive to **techsupport@seeed.io** together with:

- A description of the problem: what you did, what happened, and what you expected to happen.
- Your hardware model (e.g. reCamera 2002w / HQ PoE) and firmware (reCamera OS) version.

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
