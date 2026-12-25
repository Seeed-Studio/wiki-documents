---
description: Diagnose and fix common reCamera Pro Web API failures — login errors, token expiry, network changes, HTTPS certificates, and API path issues.
title: Troubleshoot API Calls
keywords:
  - Edge AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_faq
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/25/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/recamera_pro_api_faq/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# Troubleshoot API Calls

## Login

### Login returns iStatus=-1, what should I do?

The password is incorrect. Verify that the username and password are correct. The default username is `admin`.

### Login returns iStatus=-3, what should I do?

Repeated failed logins have triggered an IP-based lockout. Wait for `sWaittime` seconds for the lockout to expire, then try again.

### Login succeeds but subsequent APIs return 401, what should I do?

The Token is missing or expired. Ensure the request header includes `Cookie: token=<JWT_TOKEN>` and that the Token has not exceeded its 24-hour lifetime. If expired, log in again.

### How long is the Token valid?

The Token is valid for 24 hours by default (`Max-Age=86400`). After it expires, log in again to obtain a new one.

## Network

### The device becomes inaccessible after changing network settings, what should I do?

Changing the IP address, gateway, or Wi-Fi parameters may cause the device address to change. Access the device via the new address, or recover via a direct network connection.

### What is the difference between /network/wlan and /network/wifi?

`/network/wlan` is for wireless IPv4 configuration (address, gateway, mask, DNS). `/network/wifi` is for current Wi-Fi connection info, connecting, and disconnecting.

### What should I put in sSsid when connecting to Wi-Fi?

`sSsid` is the unique identifier of the Wi-Fi network. Call `/network/wifi-list` first, then use the `sBssid` value from the list to connect.

## HTTPS

### The browser warns about an untrusted certificate when accessing HTTPS, what should I do?

The device uses a self-signed certificate. For local testing, you can proceed past the warning. For production deployment, install a trusted certificate.

### Cannot access the device via HTTP after enabling HTTPS, what should I do?

After enabling HTTPS, use `https://<DEVICE_IP>` for all subsequent access.

## API Paths

### Why do some paths start with /api/v1/ and others with /cgi-bin/?

Most endpoints require the CGI base path `/cgi-bin/entry.cgi`. Serial port (`/api/v1/device/serial-port`), basic file (`/api/v1/file`), and storage relay (`/storage/relay/...`) endpoints are direct paths that bypass the CGI layer.

### Why does an endpoint return 404?

The current firmware version may not implement that endpoint, or the path may be constructed incorrectly. Verify whether the path needs `/cgi-bin/entry.cgi` and check the firmware version.

## Storage and Capture

### My /storage/relay/... URL stopped working, why?

Relay directories are temporary and expire after inactivity (default 300 seconds). Request `RELAY` again via `POST /record/storage/control` to refresh the timeout, and check `iRelayTimeoutRemain` in `dRelayStatus`. The slot must be in `CONFIGURED` state or higher.

### Capture start returned success but the file is missing, what should I check?

Capture is asynchronous. Poll `GET /record/capture/status` and watch `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Make sure `sOutput` is an absolute path under `/mnt` and the storage slot is `READY`.

### Firmware update returns code 10003, what should I do?

A firmware download is already in progress. Check `GET /system/firmware-download-progress`, wait for it to finish, or cancel it with `POST /system/firmware-download-cancel`.

## Exporting Logs

### How to export logs for support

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

Send the log archive, a problem description (what you did / what happened / what you expected), and the hardware model and firmware version to **techsupport@seeed.io**. See [Collect Logs for Support](/recamera_pro_collect_logs/) for more ways to gather logs, including the Web UI System Log download.

For the full list of response status codes, see [API Error Codes](/recamera_pro_api_error_codes/). For general API usage, start with the [API Introduction](/recamera_pro_api_introduction/).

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
