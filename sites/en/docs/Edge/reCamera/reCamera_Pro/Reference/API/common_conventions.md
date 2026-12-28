---
description: This page covers the common rules applicable to all interfaces, including response formats, field naming conventions, and URL concatenation methods. It is recommended that you read this page first. Then, when looking at specific interfaces later, you won't need to frequently return to this page for reference.
title: Common Conventions
keywords:
  - Edge AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_common_conventions
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/recamera_pro_api_common_conventions/
---

# Common Conventions

## Response Format

### Read Endpoints

Read endpoints (GET) typically return the business data object directly, without a `code` field. For example:

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10"
}
```

### Operation Endpoints

Operation endpoints (POST, PUT, DELETE) return an object containing `code` and `message`:

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` means success. A non-zero `code` indicates an error, and `message` provides a description.

### Nginx-Served Endpoints

File and storage relay endpoints (`/api/v1/file`, `/storage/relay/...`) are served internally by Nginx. They do **not** follow the `code`/`message` convention or the typed field naming rules. For these endpoints, check the HTTP status code instead; error responses have an empty body with details in the `X-Error` response header.

### Error Response

When a request fails, the device returns:

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## Field Naming

JSON field names use camelCase. The first letter indicates the data type:

| Prefix | Type | Example |
|---|---|---|
| `i` | Integer | `iCpuUsage` |
| `f` | Float | `fTemperature` |
| `s` | String | `sSerialNumber` |
| `b` | Boolean | `bRunning` |
| `l` | List | `lDetection` |
| `d` | Object | `dIpv4` |

## URL Construction

### CGI Endpoints

Most endpoints require the CGI base path:

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<API_PATH>
```

### Direct Path Endpoints

Some endpoints bypass the CGI layer and are accessed directly:

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## Authentication

With few exceptions (`/system/key`, `/system/login`, `/system/check`), all endpoints require the Token in the request header:

```text
Cookie: token=<JWT_TOKEN>
```

See [Authentication](https://wiki.seeedstudio.com/recamera_pro_api_authentication) for how to obtain a Token.

## Error Codes

Error codes are segmented by functional module:

| Prefix | Module |
|---|---|
| `100xx` | Device & System |
| `200xx` | Live View |
| `300xx` | Recording |
| `400xx` | AI Inference |
| `500xx` | Terminal & Logs |

Common error codes:

| Code | Description |
|---:|---|
| `10001` | Password too weak |
| `10002` | Token expired |
| `10003` | A firmware download is already in progress |
| `10004` | Port number out of range |
| `10005` | Port number already in use |

See [Error Codes](https://wiki.seeedstudio.com/recamera_pro_api_error_codes) for the full list.

## Q&A

### Why does a file endpoint not return a code field?

File and storage relay endpoints are served by Nginx and use HTTP status codes instead of the `code`/`message` convention. Check the HTTP status and the `X-Error` response header for error details.

### What does the first letter of a field name mean?

It indicates the value type: `i` integer, `f` float, `s` string, `b` boolean, `l` list, `d` object (dictionary). Field names use camelCase, e.g. `iCpuUsage`, `sSerialNumber`, `dIpv4`.

### How to export logs for support

If an API behaves unexpectedly, collect the device logs and send them to technical support:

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
