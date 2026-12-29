---
description: Introduce the error codes returned by the API.
title: Error Codes
keywords:
  - Edge AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_error_codes
sku: 10003420
sidebar_position: 4
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/recamera_pro_api_error_codes/
---

# Error Codes

## Error Code Segments

Error codes are segmented by functional module:

| Prefix | Module |
|---|---|
| `100xx` | Device & System |
| `200xx` | Live View |
| `300xx` | Recording |
| `400xx` | AI Inference |
| `500xx` | Terminal & Logs |

## Device & System (100xx)

| Code | Description |
|---:|---|
| `10001` | Password too weak |
| `10002` | Token expired |
| `10003` | A firmware download is already in progress |
| `10004` | Port number out of range |
| `10005` | Port number already in use |

## HTTP Status Codes

| HTTP Status | Description |
|---:|---|
| `200` | Request successful |
| `401` | Not authenticated or Token invalid |
| `404` | Endpoint not found |
| `405` | Method not allowed |
| `500` | Internal server error |

## Authentication Errors

When a request does not carry a Token or the Token has expired, the device returns:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

Resolution: Log in again to obtain a new Token, and include `Cookie: token=<JWT_TOKEN>` in subsequent requests.

## Nginx-Served Endpoints

File and storage relay endpoints (`/api/v1/file`, `/storage/relay/...`) are served internally by Nginx and do not use the business error codes above. For these endpoints, check the HTTP status code; error responses have an empty body with details in the `X-Error` response header.

## Q&A

### An endpoint returned a code that is not listed here, what should I do?

Backend modules may define additional module-specific codes within their segment (e.g. `200xx` for Live View). Read the `message` field for a description, and make sure your firmware is up to date — new endpoints and codes are added with firmware releases.

### How to export logs for support

If you keep getting errors you cannot explain, collect the device logs and send them to technical support:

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

Send the log archive, a problem description (what you did / what happened / what you expected, including the request and the exact error code/message), and the hardware model and firmware version to **techsupport@seeed.io**. See [Collect Logs for Support](/recamera_pro_qa/#collect-logs-for-support) for more ways to gather logs.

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
