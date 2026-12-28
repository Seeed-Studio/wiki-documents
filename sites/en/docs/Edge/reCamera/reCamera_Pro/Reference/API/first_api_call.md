---
description: Three-step quick start to calling your first reCamera Pro API — log in, obtain a token, and make an API call.
title: Your First API Call
keywords:
  - reCamera
  - reCamera Pro
  - API
  - quick start
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_quick_start
sku: 10003420
sidebar_position: 1.5
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# Quick Start

This page guides you from zero to completing a login and calling your first API.

## Prerequisites

* The device is powered on and connected to your network
* You know the device IP address (this guide uses `192.168.7.200` as an example)
* You know the login username and password (default username is `admin`)

## Step 1: Verify Device Accessibility

Open this URL in a web browser:

```text
https://192.168.7.200
```

If the device has HTTPS enabled with a self-signed certificate, the browser will warn that the certificate is not trusted. For local testing, you can proceed past the warning.

## Step 2: Log In to Get a Token

The login endpoint does not require authentication. Send a login request to the device:

```text
POST https://192.168.7.200/cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

Request body:

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

:::note
If HTTPS is enabled, the password is protected by TLS during transmission. The device also provides an RSA public key via `GET /system/key`, which is used to encrypt the login password and the passwords submitted during password change — see [Authentication](https://wiki.seeedstudio.com/recamera_pro_api_authentication) for details.
:::

On success, the response is:

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0,
  "iLoginAttempts": 1
}
```

| Field | Description |
|---|---|
| `iStatus` | `0` = correct password, `-1` = wrong password, `-3` = temporarily locked after repeated failures |
| `iAuth` | `1` = login successful, `0` = login failed, `2` = password change required |
| `sWaittime` | Wait time in seconds when locked |
| `iLoginAttempts` | Current consecutive failed login attempts; login is restricted after 5 failed attempts |

The response headers will also contain:

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

This `token` is the authentication credential for all subsequent API requests.

## Step 3: Call an API with the Token

Retrieve device information:

```text
GET https://192.168.7.200/cgi-bin/entry.cgi/system/device-info
Cookie: token=<JWT_TOKEN>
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

If the request does not carry a Token or the Token has expired, the device returns:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Token Lifetime

The Token is valid for 24 hours by default (`Max-Age=86400`). After it expires, log in again to obtain a new Token.

## Next Steps

* See [Authentication](https://wiki.seeedstudio.com/recamera_pro_api_authentication) for the full login, logout, and password change reference
* See [Common Conventions](https://wiki.seeedstudio.com/recamera_pro_api_common_conventions) for response formats and field naming rules
* See [Device & System](https://wiki.seeedstudio.com/recamera_pro_api_device-and-system) and the other API Reference pages for endpoint descriptions organized by function

## Q&A

### The login request fails with iStatus=-3, what should I do?

Five consecutive failed attempts trigger an IP-based lockout. Wait for `sWaittime` seconds before trying again.

### How to export logs for support

If your first API call keeps failing, collect the device logs and send them to technical support:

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
