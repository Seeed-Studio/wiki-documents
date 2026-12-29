---
description: Reference for reCamera Pro storage slot management, file access via the relay mechanism and the basic file API, and manual HTTP capture (photo/video) endpoints.
title: Storage, Files and Capture
keywords:
  - Edge AI
  - reCamera Pro
  - API
  - storage
  - capture
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_storage-files-capture
sku: 10003420
sidebar_position: 7
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-25'
updatedAt: '2026-12-25'
url: https://wiki.seeedstudio.com/recamera_pro_api_storage-files-capture/
---

# Storage, Files and Capture

This page covers three related groups of endpoints:

- **Storage APIs** — select and configure the storage slot (SD card / internal partition), query slot states, and run storage operations such as format, free-up space, eject, file removal, and relay.
- **File APIs** — list and download recording files through the temporary relay directory, or fetch/delete individual files via the basic file API.
- **HTTP Capture** — manually capture video clips or photos, independent of the rule-based recording system.

Unless stated otherwise, endpoints use the CGI base path `http://<DEVICE_IP>/cgi-bin/entry.cgi` and require the Token cookie (see [Authentication](/recamera_pro_api_authentication/)).

## Endpoint Overview

| Method | Path | Purpose |
|---|---|---|
| GET | `/record/storage/config` | Query the target storage slot configuration |
| POST | `/record/storage/config` | Select/configure the storage slot to enable |
| GET | `/record/storage/status` | Query the state of all storage slots |
| POST | `/record/storage/control` | Run storage operations (format, free up, eject, remove files, config, relay) |
| GET | `/storage/relay/<relay_uuid>` | List files in a relay directory (direct path, Nginx autoindex) |
| GET | `/storage/relay/<relay_uuid>/<file_path>` | Download a file via relay (direct path) |
| GET | `/api/v1/file?path=...` | Fetch a single file (direct path) |
| DELETE | `/api/v1/file?path=...` | Delete a single file (direct path) |
| GET | `/record/capture/status` | Query manual capture status |
| POST | `/record/capture/start` | Start a manual capture (MP4 / JPG / RAW) |
| POST | `/record/capture/stop` | Stop the active video capture |

## Storage Configuration

### Query Configuration

```text
GET /record/storage/config
```

Response:

```json
{
  "dSelectSlotToEnable": {
    "sByDevPath": "/dev/sda1",
    "sByUUID": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

### Set Configuration

```text
POST /record/storage/config
Content-Type: application/json
```

Request body (same structure as the GET response). Set `dSelectSlotToEnable` to `null` to disable the currently enabled slot.

| Field | Description |
|---|---|
| `sByDevPath` | Device path filter for the slot to enable; empty string skips this filter |
| `sByUUID` | UUID filter for the slot to enable; empty string skips this filter |

:::note
- `sByDevPath` and `sByUUID` must not both be empty. For internal partitions (`bInternal=true` in storage status), prefer filtering by device path, because the UUID may change after a system partition update. For removable storage, prefer filtering by UUID.
- You may configure a slot that is not currently present; when a matching device is inserted, the backend initializes it automatically.
- This is an **asynchronous configuration** operation: success only means the configuration was validated and saved. Whether the slot is actually enabled is determined by `bEnabled` in the storage status. Poll `/record/storage/status` to track the switch (usually within 30 seconds). A failed switch does not roll back automatically.
- Enabling a slot does not format the device. If the slot is unformatted or uses an unsupported filesystem, call the format operation first (with user confirmation).
:::

## Storage Status

```text
GET /record/storage/status
```

Response (abridged; one entry per slot in `lSlots`):

```json
{
  "lSlots": [
    {
      "sDevPath": "/dev/sda1",
      "sMountPath": "/mnt/sda1",
      "bRemovable": true,
      "bInternal": false,
      "sLabel": "MyDrive",
      "sUUID": "550e8400-e29b-41d4-a716-446655440000",
      "sType": "ext4",
      "bSelected": true,
      "bEnabled": true,
      "bDirty": false,
      "bSyncing": false,
      "bWriting": false,
      "bRotating": false,
      "eState": 8,
      "sState": "READY",
      "iStatsSizeBytes": 1000000000,
      "iStatsFreeBytes": 500000000,
      "iQuotaMinimumRecommendBytes": 200000000,
      "iQuotaPreservedBytes": 0,
      "iQuotaUsedBytes": 10000000,
      "iQuotaLimitBytes": 100000000,
      "bQuotaRotate": true
    }
  ],
  "sDataDirPath": "DCIM/100RECAM"
}
```

| Field | Description |
|---|---|
| `sDevPath` | Device path of the partition/volume (used as `sSlotDevPath` in control operations) |
| `sMountPath` | Mount path; always non-empty, but the mount point may not exist while `eState < MOUNTED` |
| `bRemovable` | Whether the medium can be separated from the reader/drive |
| `bInternal` | Whether this is an internal partition |
| `sLabel` / `sUUID` / `sType` | Volume label, UUID, and filesystem type (`null` if unavailable or not formatted) |
| `bSelected` | Slot is selected for enabling (if `bSelected=true` but `bEnabled=false`, enabling is in progress) |
| `bEnabled` | Slot is enabled |
| `bDirty` | Dirty filesystem flag (`null` = not checked); suggest repair/format on a computer |
| `bSyncing` | Index sync in progress (e.g. after files were deleted by other means) |
| `bWriting` | Active write tasks (recording video, writing images) |
| `bRotating` | Space reclamation (rotation) in progress |
| `eState` / `sState` | Slot state enum / string, see table below |
| `iStatsSizeBytes` / `iStatsFreeBytes` | Partition total / free bytes (inaccurate while `eState < MOUNTED`) |
| `iQuotaMinimumRecommendBytes` | Recommended minimum quota; lower values may degrade functionality |
| `iQuotaPreservedBytes` | Space reserved for the system; quota beyond `size - preserved` may not be fully usable |
| `iQuotaUsedBytes` | Used bytes under the quota (`null` while `eState < CONFIGURED`) |
| `iQuotaLimitBytes` | Configured quota limit in bytes; `0` = unlimited |
| `bQuotaRotate` | Whether circular overwrite (delete oldest files when full) is enabled |
| `sDataDirPath` | Recording data directory relative to the mount path (e.g. `/mnt/sda1/DCIM/100RECAM`); warn users that this directory may be overwritten or deleted when enabling a slot |

Slot states (`eState` / `sState`):

| Value | State | Meaning |
|---:|---|---|
| `-1` | `ERROR` | Error |
| `1` | `NOT_FORMATTED_OR_FORMAT_UNSUPPORTED` | Not formatted or unsupported filesystem |
| `2` | `FORMATTING` | Formatting in progress |
| `3` | `NOT_MOUNTED` | Formatted but not mounted |
| `4` | `FILESYSTEM_CHECKING` | Filesystem check in progress |
| `5` | `MOUNTED` | Mounted |
| `6` | `CONFIGURED` | Configured (quota settings take effect from this state) |
| `7` | `INDEXING` | Indexing files |
| `8` | `READY` | Ready for use |
| `9` | `SATURATED` | Quota or physical space exhausted; no new writes possible |

:::note
- Storage status is dynamic; poll it periodically.
- Only one slot can be enabled at a time; enabling a new slot automatically disables the previous one.
- Quota limit and rotation settings are stored per slot and only take effect at `CONFIGURED` or higher.
- Avoid modifying files directly under the recording data directory of an enabled slot (especially in bulk); use the storage control API for deletions instead.
- On current firmware, exFAT SD cards are reported as unformatted/unsupported due to a kernel limitation; formatting converts them to FAT32 (vFAT).
:::

## Storage Control

```text
POST /record/storage/control
Content-Type: application/json
```

Request body:

```json
{
  "sTask": "SYNC",
  "sAction": "FREE_UP",
  "sSlotDevPath": "/dev/sda1",
  "dSlotConfig": {
    "iQuotaLimitBytes": 1073741824,
    "bQuotaRotate": true
  },
  "lFilesOrDirectoriesToRemove": [
    "DCIM/20251016/event.mp4"
  ]
}
```

| Field | Description |
|---|---|
| `sTask` | Optional task mode: `SYNC` (default), `ASYNC_SUBMIT`, `ASYNC_STATUS`, `ASYNC_CANCEL` |
| `sAction` | Operation: `FORMAT`, `FREE_UP`, `EJECT`, `REMOVE_FILES_OR_DIRECTORIES`, `CONFIG`, `RELAY`, `RELAY_STATUS`, `UNRELAY` |
| `sSlotDevPath` | Target slot device path (required for every action) |
| `sTaskUID` | Optional filter for `ASYNC_STATUS` / `ASYNC_CANCEL` |
| `dSlotConfig` | Required only for synchronous `CONFIG`: quota limit in bytes (`-1` = unlimited) and rotation switch |
| `lFilesOrDirectoriesToRemove` | Required only for `REMOVE_FILES_OR_DIRECTORIES` with `SYNC` / `ASYNC_SUBMIT`: relative paths of files/directories to remove |

Task mode rules:

- `ASYNC_*` modes are supported only for `FORMAT`, `FREE_UP`, `EJECT`, and `REMOVE_FILES_OR_DIRECTORIES`.
- `CONFIG`, `RELAY`, `RELAY_STATUS`, and `UNRELAY` are synchronous-only.
- `RELAY` requires the slot state to be `CONFIGURED` or higher.
- Only one async task runs globally; the queue holds up to 6 pending tasks, and 3 finished tasks are kept per `{sAction, sSlotDevPath}`.
- `FORMAT` and `EJECT` can only be canceled while queued; `FREE_UP` and `REMOVE_FILES_OR_DIRECTORIES` can also be canceled while running. An accepted cancellation first reports `CANCEL_REQUESTED`; the final `CANCELED` state appears in a later `ASYNC_STATUS` query.

### Synchronous Response (RELAY / RELAY_STATUS)

```json
{
  "dRelayStatus": {
    "iRelayTimeoutRemain": 25,
    "iRelayTimeout": 300,
    "sRelayDirectory": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

| Field | Description |
|---|---|
| `iRelayTimeoutRemain` | Seconds remaining before the relay expires |
| `iRelayTimeout` | Total relay timeout in seconds (default 300) |
| `sRelayDirectory` | Relay directory name (the `<relay_uuid>` used in file URLs) |

### Async Submit Response

```json
{
  "sUID": "0-12345678901234567890",
  "iCreatedTimestamp": 1776353445000,
  "iUpdatedTimestamp": 1776353445000,
  "sAction": "FREE_UP",
  "sDevPath": "/dev/sda1",
  "sStatus": "QUEUED",
  "bDone": false,
  "bCancelable": true,
  "iProgressPercent": 0,
  "dResult": {}
}
```

`sStatus` values: `QUEUED`, `RUNNING`, `SUCCEEDED`, `FAILED`, `CANCEL_REQUESTED`, `CANCELED`. `bDone=true` for terminal states (`SUCCEEDED`, `FAILED`, `CANCELED`).

### Async Status Response

`ASYNC_STATUS` returns `lTasks`, an array of task objects with the same fields as above, plus:

| Field | Description |
|---|---|
| `dResult` | Action-specific details, e.g. for file operations: `sFileOpsType` (`FREE_UP`/`REMOVE`), `iRequestedCount`, `iProcessedCount`, `iSuccessCount`, `iFailedCount`, `iCode`, `sMessage` |
| `iQueuePosition` | `0` = running, `1..N` = queued, `null` = finished |

If no task matches, `lTasks` is omitted and the response may be just `{ "code": 0 }`. `ASYNC_CANCEL` similarly returns `lCancelledTasks`.

## File Access via Relay

The relay mechanism exposes a temporary directory (symlink) of an enabled storage slot through Nginx. These paths do **not** go through CGI, and responses follow Nginx conventions (check HTTP status codes, not `code`/`message`).

1. Request `RELAY` via storage control; the UUID is returned in `dRelayStatus.sRelayDirectory` (also visible in storage status `RelayStatus`).
2. Access files under `/storage/relay/<relay_uuid>`.
3. The relay times out after inactivity (default 300 seconds; remaining/total time is reported in `dRelayStatus`). Requesting `RELAY` again refreshes the timeout; `UNRELAY` closes it explicitly.

### List Files

```text
GET /storage/relay/<relay_uuid>
GET /storage/relay/<relay_uuid>/<subdirectory>
```

Response (Nginx autoindex JSON):

```json
[
  {
    "name": "2025-10-16",
    "type": "directory",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  },
  {
    "name": "2025-10-16 11-23-21 12345.mp4",
    "type": "file",
    "mtime": "Tue, 02 Dec 2025 03:31:20 GMT"
  }
]
```

`type` is one of `directory`, `file`, `other` (see the Nginx autoindex module documentation).

### Download a File

```text
GET /storage/relay/<relay_uuid>/<file_path>
```

The response is the binary file stream with `Content-Type: video/mp4` (or `image/jpeg` for images). Status is `200`, or `206` for range requests. You may send `Range: bytes=0-1023` to fetch only the beginning of a video (useful for thumbnails); see the `ngx_http_mp4_module` documentation for details.

:::tip Video thumbnails
Pre-generated thumbnails follow the mapping `/path/to/video.mp4` → `/path/to/.thumb/video.mp4.thumb.jpg`. Requesting the thumbnail first greatly reduces load time. A thumbnail may not exist, so always implement a fallback to the video itself.
:::

## Basic File API

Direct-path endpoints for fetching or deleting a single file. Authentication uses the JWT Token cookie. Errors return an empty body with details in the `X-Error` response header.

### Get a File

```text
GET /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

| Parameter | Type | Description |
|---|---|---|
| `path` | string | Required. Absolute path starting with `/mnt` (security restriction) |

Optional header: `Range: bytes=start-end` for partial content.

Common response headers:

- `Content-Type` inferred from the extension: `.jpg/.jpeg` → `image/jpeg`, `.png` → `image/png`, `.gif` → `image/gif`, `.mp4` → `video/mp4`, `.json` → `application/json`, `.txt` → `text/plain`, others → `application/octet-stream`
- `Accept-Ranges: bytes`, `Content-Length`, and `Content-Range` (on `206` responses)

### Delete a File

```text
DELETE /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

Returns HTTP `204` or `200` on success. `path` has the same `/mnt` restriction.

:::caution
For files inside the recording data directory of an enabled storage slot, prefer `REMOVE_FILES_OR_DIRECTORIES` via the storage control API so the storage index stays consistent.
:::

## HTTP Capture

Manual capture endpoints go through CGI and are implemented in the IPC. They provide photo/video capture independent of the rule-based recording system. All capture operations are **asynchronous**: a successful response only means the capture event was created (or the stop request was accepted); track progress via the status endpoint.

### Query Capture Status

```text
GET /record/capture/status
```

Response:

```json
{
  "dLastCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "WRITING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  },
  "bReadyToStartNew": true,
  "bStopRequested": false
}
```

| Field | Description |
|---|---|
| `dLastCapture` | Active capture if in progress, otherwise the last completed capture; `null` if none |
| `dLastCapture.sID` | Unique capture event ID |
| `dLastCapture.sOutputDirectory` | Output directory path |
| `dLastCapture.sFormat` | Capture format: `MP4`, `JPG`, or `RAW` |
| `dLastCapture.iVideoLengthSeconds` | Present only for video captures with a finite length |
| `dLastCapture.sStatus` | Write event status: `PENDING`, `WRITING`, `COMPLETED`, `FAILED`, `INTERRUPTED`, `CANCELED`, `UNKNOWN` |
| `dLastCapture.iTimestamp` | Unix timestamp in milliseconds |
| `dLastCapture.sFileName` | Generated file name |
| `bReadyToStartNew` | Whether a new capture can be started (`false` while a capture is active) |
| `bStopRequested` | Whether a stop request is pending |

### Start a Capture

```text
POST /record/capture/start
Content-Type: application/json
```

Request body:

```json
{
  "sOutput": "/mnt/sdcard/DCIM/20260114",
  "sFormat": "MP4",
  "iVideoLengthSeconds": 60
}
```

| Field | Description |
|---|---|
| `sOutput` | Required, non-empty absolute path under `/mnt`. A directory or a full file path |
| `sFormat` | `MP4` (video), `JPG` (image), or `RAW` (image) |
| `iVideoLengthSeconds` | Optional video length in seconds; omit for continuous recording (stop manually) |

Response:

```json
{
  "dCapture": {
    "sID": "194e8b2c0000194e8b2c0001",
    "sOutputDirectory": "/mnt/sdcard/DCIM/20260114",
    "sFormat": "MP4",
    "iVideoLengthSeconds": 60,
    "sStatus": "PENDING",
    "iTimestamp": 1736870400000,
    "sFileName": "Capture 20260114 143000 123456.mp4"
  }
}
```

Output path rules:

- If `sOutput` is a directory, the file is named automatically as `Capture YYYY-MM-DD HH.MM.SS XXXX.XXX`. Missing directories are created; existing files are overwritten.
- If `sOutput` ends with an extension matching the capture format (e.g. `.mp4` for `MP4`), it is treated as a file path; parent directories are created if needed, and an existing file is overwritten. Otherwise the path is treated as a directory.
- Storing captures inside the rule-recording data directory is strongly discouraged.
- With `iVideoLengthSeconds` set, recording stops automatically at that length (the wait for the next I-frame counts toward the duration). Very short lengths may produce blank video.

### Stop a Capture

```text
POST /record/capture/stop
```

- Only valid for video (`MP4`) captures; also ends a length-limited capture early.
- Succeeds only when there is an active capture and no pending stop request.
- Asynchronous: poll `/record/capture/status` until the capture reports a terminal state.

## Q&A

### The relay URL returns 404 or stops working, why?

The relay directory is temporary and expires after inactivity (default 300 seconds). Request `RELAY` again via `/record/storage/control` to refresh it, and check `iRelayTimeoutRemain` in `dRelayStatus`. Also verify the slot state is `CONFIGURED` or higher.

### Capture start succeeded but no file appears, what should I check?

Capture is asynchronous. Poll `GET /record/capture/status` and inspect `dLastCapture.sStatus` (`PENDING` → `WRITING` → `COMPLETED`). Verify `sOutput` is an absolute path under `/mnt` and that the storage slot is `READY` with free quota. Very short `iVideoLengthSeconds` values may produce blank video.

### Why does /api/v1/file return an empty error body?

The basic file API is served by Nginx: errors carry an empty body with details in the `X-Error` response header. Check the HTTP status code and that header. The `path` must be an absolute path starting with `/mnt`.

### How to export logs for support

If storage or capture operations keep failing, collect the device logs and send them to technical support:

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
