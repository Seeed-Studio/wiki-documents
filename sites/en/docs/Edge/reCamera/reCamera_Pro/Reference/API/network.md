---
description: Introduce the basic APIs of Network.
title: Network
keywords:
  - Edge AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_network
sku: 10003420
sidebar_position: 6
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/recamera_pro_api_network/
---

# Network

## Endpoint Overview

| Method | Path | Purpose |
|---|---|---|
| GET | `/network/lan` | Get wired network configuration |
| PUT | `/network/lan` | Set wired network configuration |
| GET | `/network/wlan` | Get wireless IPv4 configuration |
| PUT | `/network/wlan` | Set wireless IPv4 configuration |
| GET | `/network/wifi` | Get current Wi-Fi connection info |
| GET | `/network/wifi-status` | Query Wi-Fi power status |
| POST | `/network/wifi-status?power=on/off` | Toggle Wi-Fi power |
| GET | `/network/wifi-list` | Scan nearby Wi-Fi networks |
| POST | `/network/wifi` | Connect to Wi-Fi |
| DELETE | `/network/wifi` | Disconnect or forget Wi-Fi |
| POST | `/network/wifi-internet` | Check Internet reachability over Wi-Fi |
| GET | `/web/setting` | Query HTTP API settings |
| POST | `/web/setting` | Set HTTP API settings |
| GET | `/ftp/setting` | Query FTP service settings |
| POST | `/ftp/setting` | Set FTP service settings |

## LAN and WLAN Configuration

### Get Configuration

```text
GET /network/lan
GET /network/wlan
```

Response:

```json
{
  "dIpv4": {
    "sV4Address": "192.168.7.200",
    "sV4Gateway": "192.168.6.2",
    "sV4Method": "static",
    "sV4Netmask": "255.255.254.0"
  },
  "dLink": {
    "bEnableMethod": true,
    "iPower": 1,
    "sAddress": "40:FD:F3:25:1A:8E",
    "sDNS1": "202.96.134.133",
    "sDNS2": "223.5.5.5",
    "sInterface": "wlan0",
    "sNicSpeed": "100baseT/Full"
  }
}
```

| Field | Description |
|---|---|
| `dIpv4.sV4Address` | IPv4 address |
| `dIpv4.sV4Gateway` | IPv4 gateway |
| `dIpv4.sV4Method` | IP assignment method, `dhcp` or `static` (manual) |
| `dIpv4.sV4Netmask` | IPv4 subnet mask |
| `dLink.sDNS1` / `dLink.sDNS2` | DNS servers |
| `dLink.sAddress` | MAC address |
| `dLink.sInterface` | Network interface name, e.g. `eth0` or `wlan0` |
| `dLink.iPower` | Interface power state |
| `dLink.sNicSpeed` | Link speed, e.g. `100baseT/Full` |
| `dLink.bEnableMethod` | Whether manual configuration is enabled |

### Set Configuration

```text
PUT /network/lan
PUT /network/wlan
```

POST is also accepted for these endpoints.

Request body:

```json
{
  "dIpv4": {
    "sV4Address": "192.168.1.123",
    "sV4Gateway": "192.168.1.1",
    "sV4Method": "dhcp",
    "sV4Netmask": "255.255.255.0"
  },
  "dLink": {
    "sDNS1": "8.8.8.8",
    "sDNS2": "8.8.4.4",
    "bEnableMethod": true
  }
}
```

Response:

```json
{
  "code": 0,
  "message": "SUCCESS TO SET IP",
  "sExpectedIp": "192.168.8.123",
  "sDnsPending": true
}
```

| Field | Description |
|---|---|
| `sExpectedIp` | Expected IP address when switching to DHCP; not present for manual (static) configuration |
| `sDnsPending` | `true` means DNS has not been assigned yet; wait and query again |

## Current Wi-Fi Info

```text
GET /network/wifi
```

The response structure is the same as LAN/WLAN configuration.

## Wi-Fi Power

### Query Wi-Fi Power Status

```text
GET /network/wifi-status
```

Response:

```json
{
  "iPower": 1,
  "iId": 1,
  "sType": "wifi"
}
```

| Field | Description |
|---|---|
| `iPower` | Wi-Fi power state, `1` on, `0` off |
| `iId` | Interface ID |
| `sType` | Interface type |

### Toggle Wi-Fi Power

```text
POST /network/wifi-status?power=on
POST /network/wifi-status?power=off
```

| Parameter | Value | Description |
|---|---|---|
| `power` | `on`, `off` | Turn Wi-Fi on or off |

## Wi-Fi Scan and Connect

### Scan Wi-Fi List

```text
GET /network/wifi-list
```

Response:

```json
[
  {
    "sBssid": "58:b4:bb:93:b8:e3",
    "sSsid": "SEEED-MKT",
    "iFrequency": 5180,
    "iRssi": -44,
    "sFlags": "[WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]",
    "sConnected": true,
    "sReserved": true
  }
]
```

| Field | Description |
|---|---|
| `sBssid` | Wi-Fi BSSID, used as the unique identifier for connection |
| `sSsid` | Wi-Fi network name |
| `iFrequency` | Frequency channel |
| `iRssi` | Signal strength |
| `sFlags` | Security type |
| `sConnected` | Whether currently connected |
| `sReserved` | Whether the password is saved |

### Connect to Wi-Fi

```text
POST /network/wifi
```

Request body:

```json
{
  "sSsid": "58:b4:bb:93:b8:e3",
  "sPassword": "your_wifi_password"
}
```

| Field | Description |
|---|---|
| `sSsid` | Wi-Fi unique identifier; use the `sBssid` value from `/network/wifi-list` |
| `sPassword` | Wi-Fi password |

Response:

```json
{
  "code": 0,
  "message": ""
}
```

### Disconnect or Forget Wi-Fi

```text
DELETE /network/wifi?disconnect=<ssid>
DELETE /network/wifi?Ignore=<ssid>
```

| Parameter | Description |
|---|---|
| `disconnect` | Disconnect from the specified Wi-Fi |
| `Ignore` | Forget the specified Wi-Fi |

Response:

```json
{
  "code": 0,
  "message": "",
  "status": 0
}
```

| `status` | Description |
|---:|---|
| `0` | Success |
| `-1` | Timeout |
| `-2` | Wrong password |

## Wi-Fi Internet Connectivity

Check whether the device can reach the Internet through the current Wi-Fi connection:

```text
POST /network/wifi-internet
```

Response:

```json
{
  "code": 0,
  "iAgeSec": 0,
  "sDetail": "223.5.5.5:53",
  "sState": "reachable"
}
```

| Field | Description |
|---|---|
| `iAgeSec` | Age of the connectivity result in seconds |
| `sDetail` | Probe detail, e.g. the DNS server used for the check |
| `sState` | Connectivity state, e.g. `reachable` |

## HTTP API Settings

### Query Settings

```text
GET /web/setting
```

Response:

```json
{
  "sEnable": true,
  "sApiKey": "M8RZVF3hXrVDk*%2%LlN*^7nuCRHPiIT"
}
```

| Field | Description |
|---|---|
| `sEnable` | Whether HTTP API is enabled |
| `sApiKey` | API key |

### Set Settings

```text
POST /web/setting
```

Request body:

```json
{
  "sEnable": true,
  "sApiKey": "your_api_key"
}
```

## FTP Service Settings

### Query Settings

```text
GET /ftp/setting
```

Response:

```json
{
  "sEnable": false,
  "sFtpPassword": "Seeed123.",
  "sFtpPort": "21",
  "sFtpUser": "ftpuser"
}
```

| Field | Description |
|---|---|
| `sEnable` | Whether FTP service is enabled |
| `sFtpPort` | FTP port |
| `sFtpUser` | FTP username |
| `sFtpPassword` | FTP password |

### Set Settings

```text
POST /ftp/setting
```

Request body:

```json
{
  "sEnable": true,
  "sFtpPort": "21",
  "sFtpUser": "ftpuser",
  "sFtpPassword": "StrongPassword123!"
}
```


## Multicast

```text
GET /network/muticast
```

:::note
This endpoint is listed in the device API table. If the current firmware does not support it, the device may return a 404 or API Not Found response.
:::

Error codes:

| Code | Description |
|---:|---|
| `10001` | FTP password too weak |
| `10004` | FTP port out of range |
| `10005` | FTP port already in use |

## Q&A

### The device is unreachable after changing network settings, what should I do?

The IP address may have changed. When switching to DHCP, check `sExpectedIp` in the response and wait for `sDnsPending` to clear, then query `GET /network/lan` or `GET /network/wifi` from the new address. If the device is lost, recover via a direct network connection or the default AP address `192.168.42.1`.

### Wi-Fi connects but there is no Internet access, how do I check?

Call `POST /network/wifi-internet` and inspect `sState`. If it is not `reachable`, verify the upstream router, DNS settings (`dLink.sDNS1` / `sDNS2`), and signal strength (`iRssi` from `/network/wifi-list`).

### How to export logs for support

If a network problem persists, collect the device logs and send them to technical support:

1. Make sure SSH is enabled (Web UI connection settings, or `POST /system/ssh` with `{"bRunning": true}`), then pack the logs on the device:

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