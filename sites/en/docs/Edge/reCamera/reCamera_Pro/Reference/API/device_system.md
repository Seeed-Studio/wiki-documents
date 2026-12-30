---
description: Introduce the basic APIs of the equipment and systems.
title: Device and System
keywords:
  - Edge AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_device-and-system
sku: 10003420
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/recamera_pro_api_device-and-system/
---

# Device & System

## Endpoint Overview

| Method | Path | Purpose |
|---|---|---|
| GET | `/system/device-info` | Get device serial number, firmware version, sensor and base board model |
| GET | `/system/resource-info` | Get CPU, NPU, memory, and storage usage |
| GET | `/system/time` | Get system time, timezone, and NTP configuration |
| PUT | `/system/time` | Set system time |
| GET | `/system/battery` | Get battery status |
| GET | `/system/check` | Check if first-time login |
| GET | `/system/ssh` | Query SSH running status |
| POST | `/system/ssh` | Start or stop SSH |
| GET | `/system/secure` | Query HTTPS status |
| POST | `/system/secure` | Enable or disable HTTPS |
| GET | `/system/adb` | Query ADB status |
| POST | `/system/adb` | Enable or disable ADB |
| POST | `/system/firmware-upgrade` | Start a firmware update (local upload or network download) |
| GET | `/system/firmware-download-progress` | Query network firmware download progress |
| POST | `/system/firmware-download-cancel` | Cancel an in-progress firmware download |
| GET | `/system/update-status` | Query whether the firmware update succeeded |
| POST | `/system/recovery` | Reboot into recovery (OTA upgrade only) |
| GET | `/api/v1/device/serial-port` | Get serial port configuration (direct path, no CGI) |
| POST | `/api/v1/device/serial-port` | Set serial port configuration (direct path, no CGI) |
| GET | `/config/export` | Export device configuration |
| POST | `/config/upload` | Import device configuration |
| POST | `/system/reboot` | Reboot the device |
| POST | `/system/factory-reset` | Restore factory settings |

## Get Device Information

```text
GET /system/device-info
```

Response:

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10",
  "sSensorModel": "SC850SL",
  "sBasePlateModel": "Base Board-V1.0,Expand Board-V1.0"
}
```

| Field | Description |
|---|---|
| `sSerialNumber` | Device serial number |
| `sFirmwareVersion` | Firmware version |
| `sSensorModel` | Sensor board model |
| `sBasePlateModel` | Base board model |

## Get System Resource Status

```text
GET /system/resource-info
```

Response:

```json
{
  "iCpuUsage": 12,
  "iNpuUsage": 69,
  "sMem": {
    "iMemTotal": 1.94,
    "iMemUsage": 33,
    "iMemUsed": 0.65
  },
  "sStorage": {
    "iStorageTotal": 11.29,
    "iStorageUsage": 37,
    "iStorageUsed": 4.22
  }
}
```

| Field | Description |
|---|---|
| `iCpuUsage` | CPU usage percentage |
| `iNpuUsage` | NPU usage percentage |
| `sMem.iMemTotal` | Total memory |
| `sMem.iMemUsed` | Used memory |
| `sMem.iMemUsage` | Memory usage percentage |
| `sStorage.iStorageTotal` | Total storage |
| `sStorage.iStorageUsed` | Used storage |
| `sStorage.iStorageUsage` | Storage usage percentage |

## System Time

### Get System Time

```text
GET /system/time
```

Response:

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123",
    "status": 0
  },
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

| Field | Description |
|---|---|
| `sMethod` | Time source, `ntp` or `manual` |
| `dNtpConfig.sAddress` | NTP server address |
| `dNtpConfig.sPort` | NTP port |
| `dNtpConfig.status` | NTP status, `0` means success |
| `iTimestamp` | Unix timestamp in seconds |
| `sTimezone` | Timezone city |
| `sTz` | Timezone, e.g. `UTC+8` |

### Set System Time

```text
PUT /system/time
```

NTP mode request body:

```json
{
  "sMethod": "ntp",
  "dNtpConfig": {
    "sAddress": "pool.ntp.org",
    "sPort": "123"
  },
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

Manual mode request body:

```json
{
  "sMethod": "manual",
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

Response:

```json
{
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

## Battery Status

```text
GET /system/battery
```

Response:

```json
{
  "isAttached": true,
  "displaySteps": 0,
  "totalSteps": 5,
  "isCharging": false
}
```

| Field | Description |
|---|---|
| `isAttached` | Whether a battery is attached |
| `displaySteps` | Current battery level steps |
| `totalSteps` | Total battery level steps |
| `isCharging` | Whether the battery is charging |

## Check First-Time Login

```text
GET /system/check
```

Response:

```json
{
  "bFirst": false
}
```

`bFirst=true` indicates the device is in the first-time login flow and the default password should be changed.

## SSH

### Query SSH Status

```text
GET /system/ssh
```

Response:

```json
{
  "bRunning": true
}
```

### Start or Stop SSH

```text
POST /system/ssh
```

Request body:

```json
{
  "bRunning": true
}
```

| Field | Description |
|---|---|
| `bRunning` | `true` to start SSH, `false` to stop |

## HTTPS

### Query HTTPS Status

```text
GET /system/secure
```

Response:

```json
{
  "sEnable": true
}
```

### Enable or Disable HTTPS

```text
POST /system/secure
```

Request body:

```json
{
  "sEnable": true
}
```

Response:

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

After enabling HTTPS, use `https://<DEVICE_IP>` for subsequent access.

## ADB

### Query ADB Status

```text
GET /system/adb
```

Response:

```json
{
  "bEnable": true
}
```

### Enable or Disable ADB

```text
POST /system/adb
```

Request body:

```json
{
  "bEnable": true
}
```

Response:

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

## Serial Port Configuration

The serial port endpoints do **not** go through the CGI base path. They are accessed directly and still require the JWT Token in the Cookie header.

### Get Serial Port Configuration

```text
GET /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
```

Response:

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

| Field | Description |
|---|---|
| `iBaudrate` | Baud rate. Options: `9600`, `19200`, `38400`, `57600`, `115200`, `230400`, `460800`, `500000`, `576000`, `921600` |
| `sParity` | Parity, e.g. `N` (none) |
| `iStopbits` | Stop bits |
| `iBytesize` | Data bits |

### Set Serial Port Configuration

```text
POST /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
Content-Type: application/json
```

Request body:

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

:::note
For configuration (POST), the supported baud rates are `115200`, `500000`, `1000000`, and `1500000`.
:::

## Firmware Management

### Network Firmware Update

Step 1 — request a network firmware check/download:

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

Request body:

```json
{
  "sReleaseURL": "http://github.com"
}
```

Response:

```json
{
  "code": 0,
  "iUpdateAvailable": true,
  "sCurrentVersion": "V1.0.0",
  "sLatestVersion": "V1.1.0",
  "sConfirmToken": "xxxxxxxxxx",
  "sUpdating": true
}
```

| Field | Description |
|---|---|
| `iUpdateAvailable` | Whether an update is available |
| `sCurrentVersion` | Current firmware version |
| `sLatestVersion` | Latest firmware version |
| `sConfirmToken` | Short-lived confirmation token for the next step |
| `sUpdating` | Whether an update is in progress |

Step 2 — confirm the remote update with the token:

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

Request body:

```json
{
  "sConfirmToken": "xxxxxxxxxx"
}
```

Response:

```json
{
  "code": 0,
  "message": "success"
}
```

If a download is already in progress, the device returns error code `10003`.

### Download Progress

```text
GET /system/firmware-download-progress
```

Response:

```json
{
  "iCurrent": 589431.0,
  "iPercent": 1,
  "sStatus": "downloading",
  "iTotal": 49219701.0
}
```

| Field | Description |
|---|---|
| `iCurrent` | Bytes downloaded so far |
| `iPercent` | Download progress percentage |
| `sStatus` | `downloading` or `idle` |
| `iTotal` | Total bytes to download |

### Cancel Download

```text
POST /system/firmware-download-cancel
```

Response:

```json
{
  "code": 0,
  "message": "Download cancelled"
}
```

### Update Result

```text
GET /system/update-status
```

Response:

```json
{
  "sStatus": "success",
  "sCurrentVersion": "V1.0.5"
}
```

| Field | Description |
|---|---|
| `sStatus` | Whether the upgrade succeeded |
| `sCurrentVersion` | Current firmware version after the update |

### Local Firmware Upload (Resumable)

Local uploads use `upload-type=resumable` and a three-step chunked flow.

Step 1 — create an upload session:

```text
POST /system/firmware-upgrade?upload-type=resumable
Content-Type: text/plain
Content-Length: 0
```

The response carries a `File-Id` header, e.g. `File-Id: 123`.

Step 2 — upload the firmware content in chunks (repeat with advancing ranges until the whole file is sent):

```text
POST /system/firmware-upgrade?id=123
Content-Type: text/plain
Content-Range: bytes 0-524288

<firmware binary chunk>
```

Step 3 — finish the upload, providing the file ID and the MD5 checksum of the complete firmware file:

```text
POST /system/firmware-upgrade?start=123&md5sum=b3312af49a5d59a2533c973695a2267a
Content-Type: text/plain
```

Response:

```json
{
  "code": 0,
  "message": "success"
}
```

## Recovery (OTA Only)

```text
POST /system/recovery
```

Reboots the device into recovery mode. This endpoint is reserved for the OTA upgrade flow and returns no response body. Do not call it during normal operation.

## Configuration Management

### Export Configuration

```text
GET /config/export
```

Response:

```json
{
  "size": 35116544,
  "url": "/download/config.tar"
}
```

| Field | Description |
|---|---|
| `size` | Configuration file size |
| `url` | Download path; prepend the device IP for a full URL |

Download URL:

```text
http://<DEVICE_IP>/download/config.tar
```

### Import Configuration

```text
POST /config/upload
```

Importing configuration overwrites the current device settings. Export the current configuration first as a backup.

## Reboot

```text
POST /system/reboot
```

Response:

```json
{
  "code": 0,
  "message": "success"
}
```

The device will reboot and the current connection will be lost. Wait for the device to come back online before continuing.

## Factory Reset

Factory reset requires two-stage confirmation.

Stage 1:

```text
POST /system/factory-reset
```

Response:

```json
{
  "code": 0,
  "sConfirmToken": "adfagghvshf"
}
```

Stage 2, submit the confirmation token within its validity period:

```text
POST /system/factory-reset
```

Request body:

```json
{
  "sConfirmToken": "adfagghvshf"
}
```

Response:

```json
{
  "code": 0,
  "message": "success"
}
```

Factory reset erases all device configuration. Ensure you have a backup before proceeding.

## Q&A

### Firmware update returns code 10003, what should I do?

A firmware download is already in progress. Check `GET /system/firmware-download-progress`; wait for it to finish, or cancel it with `POST /system/firmware-download-cancel` before starting a new update.

### How do I verify that a firmware update succeeded?

After the device reboots, call `GET /system/update-status` and check `sStatus` and `sCurrentVersion`. You can also compare `sFirmwareVersion` from `GET /system/device-info`.

### Why does /api/v1/device/serial-port return 404 under /cgi-bin/entry.cgi?

Serial port endpoints are direct paths and must not be prefixed with `/cgi-bin/entry.cgi`. Call `http://<DEVICE_IP>/api/v1/device/serial-port` with the Token cookie.

### How to export logs for support

If a system operation fails unexpectedly, collect the device logs and send them to technical support:

1. Make sure SSH is enabled (`POST /system/ssh` with `{"bRunning": true}`, or via the Web UI), then pack the logs on the device:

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

Send the log archive, a problem description (what you did / what happened / what you expected), and the hardware model and firmware version to **techsupport@seeed.io**. See [Collect Logs for Support](/recamera_pro_qa/#collect-logs-for-support) for more ways to gather logs.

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