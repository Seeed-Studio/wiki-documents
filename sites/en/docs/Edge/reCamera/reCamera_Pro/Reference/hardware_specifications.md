---
description: This guide will introduce the hardware resources and interfaces on the device.
title: reCamera Pro Hardware Specifications
keywords:
  - reCamera
  - reCamera Pro
  - Edge AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_hardware_specifications
sku: 10003420
sidebar_position: 1
sidebar_label: 'Hardware Specifications and Pinout'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-06-01'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/recamera_pro_hardware_specifications/
---

# Hardware Specifications
| Parameter | Specification |
| --- | --- |
| Processor | RV1126B |
| CPU | 1.2GHz Quad-Core Cortex-A53 |
| NPU | 3 TOPS, supports mixed INT8/INT16 computation |
| Memory | LPDDR4 2GB / 4GB |
| Storage | 16GB eMMC, SD card slot (max 512GB) |
| Camera | SC850SL (4K@30FPS) |
| IMU | 6-axis IMU (ICM-42670-P) sensor (3-axis accelerometer + 3-axis gyroscope) |
| Audio Output | 8-ohm speaker with 1W rated power |
| Audio Input | Electret microphone x2 |
| Power Supply | Supports 7.4V lithium battery charge & discharge management, DC input (12V~24V, 5525 barrel connector), PoE power supply |
| Network & Wireless Connectivity | Wi-Fi 5.2, Bluetooth 5.2, 1000Mbps Ethernet |
| Interfaces | Full-function Type-C (OTG), Debug UART, CAN ×2, 22PIN MIPI DSI, GPIO ×2 |
| Operating Temperature | -20°C ~ 50°C |

# Hardware Interface Diagram

## back view
![Hardware Interface Diagram](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![Expansion CONN](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Expansion_CON.jpg)
![Debug UART](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Debug_Uart.jpg)

## side view
![Side View](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Side.png)


## front view
![Front View](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Front_cover.png)

## Q&A

### Q1: What is the operating temperature range of the reCamera Pro?

The reCamera Pro is rated for an operating temperature of **-20°C to 50°C**, so it can be deployed in unheated indoor spaces, sheltered outdoor enclosures and most industrial environments within that range. For outdoor use, install the device in a weatherproof enclosure and avoid direct sunlight heating the enclosure beyond the rating; condensation during rapid temperature swings should also be avoided.

### Q2: How do I export logs when something goes wrong?

The recommended way is the Web UI: open **Terminal → System Log** and download the log files right after the problem occurs — see [Collect Logs for Support](/recamera_pro_qa/#collect-logs-for-support) for the full procedure.

If you prefer SSH, replace `<device-ip>` with your device's IP address:

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your host
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

Email the log archives, a short problem description (what you did / what happened / what you expected), and your hardware model and firmware version to **techsupport@seeed.io**.

## Technical Support and Product Discussion

Thank you for choosing our products! We are here to provide you with various support to ensure your experience with our products is as smooth as possible. We offer multiple communication channels to meet different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>