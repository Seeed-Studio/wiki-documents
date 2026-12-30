---
description: reCamera Pro 存储槽管理、通过中继机制和基本文件 API 访问文件，以及手动 HTTP 拍摄（照片/视频）端点的参考文档。
title: 存储、文件与拍摄
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
  - 存储
  - 拍摄
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_storage-files-capture
sku: 10003420
sidebar_position: 7
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-25'
updatedAt: '2026-12-25'
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_storage-files-capture/
---

# 存储、文件与拍摄

本页面介绍三组相关端点：

- **存储 API** — 选择和配置存储槽（SD 卡/内部分区）、查询存储槽状态，以及执行格式化、释放空间、弹出、删除文件和中继等存储操作。
- **文件 API** — 通过临时中继目录列出和下载录像文件，或通过基本文件 API 获取或删除单个文件。
- **HTTP 拍摄** — 手动拍摄视频片段或照片，不依赖基于规则的录像系统。

除非另有说明，端点使用 CGI 基础路径 `http://<DEVICE_IP>/cgi-bin/entry.cgi`，并且需要 Token Cookie（参见[身份验证](/cn/recamera_pro_api_authentication/)）。

## 端点概览

| 方法 | 路径 | 用途 |
|---|---|---|
| GET | `/record/storage/config` | 查询目标存储槽配置 |
| POST | `/record/storage/config` | 选择并配置要启用的存储槽 |
| GET | `/record/storage/status` | 查询所有存储槽的状态 |
| POST | `/record/storage/control` | 执行存储操作（格式化、释放空间、弹出、删除文件、配置、中继） |
| GET | `/storage/relay/<relay_uuid>` | 列出中继目录中的文件（直接路径，Nginx 自动索引） |
| GET | `/storage/relay/<relay_uuid>/<file_path>` | 通过中继下载文件（直接路径） |
| GET | `/api/v1/file?path=...` | 获取单个文件（直接路径） |
| DELETE | `/api/v1/file?path=...` | 删除单个文件（直接路径） |
| GET | `/record/capture/status` | 查询手动拍摄状态 |
| POST | `/record/capture/start` | 开始手动拍摄（MP4 / JPG / RAW） |
| POST | `/record/capture/stop` | 停止正在进行的视频拍摄 |

## 存储配置

### 查询配置

```text
GET /record/storage/config
```

响应：

```json
{
  "dSelectSlotToEnable": {
    "sByDevPath": "/dev/sda1",
    "sByUUID": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

### 设置配置

```text
POST /record/storage/config
Content-Type: application/json
```

请求体（结构与 GET 响应相同）。将 `dSelectSlotToEnable` 设为 `null` 可禁用当前已启用的存储槽。

| 字段 | 说明 |
|---|---|
| `sByDevPath` | 要启用的存储槽的设备路径筛选条件；空字符串表示跳过此筛选条件 |
| `sByUUID` | 要启用的存储槽的 UUID 筛选条件；空字符串表示跳过此筛选条件 |

:::note
- `sByDevPath` 和 `sByUUID` 不能同时为空。对于内部分区（存储状态中 `bInternal=true`），建议按设备路径筛选，因为系统分区更新后 UUID 可能发生变化。对于可移动存储，建议按 UUID 筛选。
- 可以配置当前不存在的存储槽；插入匹配的设备后，后端会自动将其初始化。
- 这是一个**异步配置**操作：成功仅表示配置已通过验证并保存。存储槽是否实际启用由存储状态中的 `bEnabled` 决定。轮询 `/record/storage/status` 以跟踪切换过程（通常在 30 秒内完成）。切换失败后不会自动回滚。
- 启用存储槽不会格式化设备。如果存储槽未格式化或使用不受支持的文件系统，请先调用格式化操作（需用户确认）。
:::

## 存储状态

```text
GET /record/storage/status
```

响应（已精简；`lSlots` 中每个存储槽对应一个条目）：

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

| 字段 | 说明 |
|---|---|
| `sDevPath` | 分区/卷的设备路径（在控制操作中用作 `sSlotDevPath`） |
| `sMountPath` | 挂载路径；始终非空，但当 `eState < MOUNTED` 时挂载点可能不存在 |
| `bRemovable` | 介质是否可从读卡器/驱动器中分离 |
| `bInternal` | 是否为内部分区 |
| `sLabel` / `sUUID` / `sType` | 卷标、UUID 和文件系统类型（不可用或未格式化时为 `null`） |
| `bSelected` | 存储槽已被选中以启用（如果 `bSelected=true` 但 `bEnabled=false`，则表示正在启用） |
| `bEnabled` | 存储槽已启用 |
| `bDirty` | 文件系统脏标志（`null` = 未检查）；建议在计算机上修复或格式化 |
| `bSyncing` | 正在同步索引（例如文件通过其他方式被删除后） |
| `bWriting` | 正在执行写入任务（录制视频、写入图像） |
| `bRotating` | 正在回收空间（循环覆盖） |
| `eState` / `sState` | 存储槽状态枚举值/字符串，参见下表 |
| `iStatsSizeBytes` / `iStatsFreeBytes` | 分区总字节数/可用字节数（当 `eState < MOUNTED` 时不准确） |
| `iQuotaMinimumRecommendBytes` | 建议的最小配额；低于此值可能影响功能 |
| `iQuotaPreservedBytes` | 为系统保留的空间；超出 `size - preserved` 的配额可能无法完全使用 |
| `iQuotaUsedBytes` | 配额内已使用的字节数（当 `eState < CONFIGURED` 时为 `null`） |
| `iQuotaLimitBytes` | 配置的配额上限，单位为字节；`0` = 不限 |
| `bQuotaRotate` | 是否启用循环覆盖（空间满时删除最旧的文件） |
| `sDataDirPath` | 录像数据目录相对于挂载路径的位置（例如 `/mnt/sda1/DCIM/100RECAM`）；应提醒用户，启用存储槽时此目录可能被覆盖或删除 |

存储槽状态（`eState` / `sState`）：

| 值 | 状态 | 含义 |
|---:|---|---|
| `-1` | `ERROR` | 错误 |
| `1` | `NOT_FORMATTED_OR_FORMAT_UNSUPPORTED` | 未格式化或文件系统不受支持 |
| `2` | `FORMATTING` | 正在格式化 |
| `3` | `NOT_MOUNTED` | 已格式化但未挂载 |
| `4` | `FILESYSTEM_CHECKING` | 正在检查文件系统 |
| `5` | `MOUNTED` | 已挂载 |
| `6` | `CONFIGURED` | 已配置（配额设置从此状态开始生效） |
| `7` | `INDEXING` | 正在为文件建立索引 |
| `8` | `READY` | 可以使用 |
| `9` | `SATURATED` | 配额或物理空间已耗尽；无法继续写入 |

:::note
- 存储状态会动态变化；请定期轮询。
- 同一时间只能启用一个存储槽；启用新存储槽会自动禁用之前的存储槽。
- 配额上限和循环覆盖设置按存储槽分别保存，仅在 `CONFIGURED` 或更高状态下生效。
- 避免直接修改已启用存储槽的录像数据目录下的文件（尤其是批量修改）；请改用存储控制 API 删除文件。
- 在当前固件中，由于内核限制，exFAT 格式的 SD 卡会被报告为未格式化或不受支持；格式化会将其转换为 FAT32（vFAT）。
:::

## 存储控制

```text
POST /record/storage/control
Content-Type: application/json
```

请求体：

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

| 字段 | 说明 |
|---|---|
| `sTask` | 可选任务模式：`SYNC`（默认）、`ASYNC_SUBMIT`、`ASYNC_STATUS`、`ASYNC_CANCEL` |
| `sAction` | 操作：`FORMAT`、`FREE_UP`、`EJECT`、`REMOVE_FILES_OR_DIRECTORIES`、`CONFIG`、`RELAY`、`RELAY_STATUS`、`UNRELAY` |
| `sSlotDevPath` | 目标存储槽的设备路径（所有操作均必填） |
| `sTaskUID` | `ASYNC_STATUS` / `ASYNC_CANCEL` 的可选筛选条件 |
| `dSlotConfig` | 仅同步 `CONFIG` 操作需要：以字节为单位的配额上限（`-1` = 不限）和循环覆盖开关 |
| `lFilesOrDirectoriesToRemove` | 仅在 `REMOVE_FILES_OR_DIRECTORIES` 使用 `SYNC` / `ASYNC_SUBMIT` 时需要：要删除的文件/目录的相对路径 |

任务模式规则：

- `ASYNC_*` 模式仅支持 `FORMAT`、`FREE_UP`、`EJECT` 和 `REMOVE_FILES_OR_DIRECTORIES`。
- `CONFIG`、`RELAY`、`RELAY_STATUS` 和 `UNRELAY` 仅支持同步模式。
- `RELAY` 要求存储槽状态为 `CONFIGURED` 或更高。
- 全局同时只能运行一个异步任务；队列最多容纳 6 个待处理任务，每个 `{sAction, sSlotDevPath}` 保留 3 个已完成任务。
- `FORMAT` 和 `EJECT` 只能在排队时取消；`FREE_UP` 和 `REMOVE_FILES_OR_DIRECTORIES` 也可以在运行时取消。取消请求被接受后，首先报告 `CANCEL_REQUESTED`；最终的 `CANCELED` 状态会在后续的 `ASYNC_STATUS` 查询中显示。

### 同步响应（RELAY / RELAY_STATUS）

```json
{
  "dRelayStatus": {
    "iRelayTimeoutRemain": 25,
    "iRelayTimeout": 300,
    "sRelayDirectory": "550e8400-e29b-41d4-a716-446655440000"
  }
}
```

| 字段 | 说明 |
|---|---|
| `iRelayTimeoutRemain` | 中继过期前剩余的秒数 |
| `iRelayTimeout` | 中继超时总时长，单位为秒（默认 300） |
| `sRelayDirectory` | 中继目录名称（文件 URL 中使用的 `<relay_uuid>`） |

### 异步提交响应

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

`sStatus` 的值：`QUEUED`、`RUNNING`、`SUCCEEDED`、`FAILED`、`CANCEL_REQUESTED`、`CANCELED`。终态（`SUCCEEDED`、`FAILED`、`CANCELED`）下 `bDone=true`。

### 异步状态响应

`ASYNC_STATUS` 返回 `lTasks`，这是一个任务对象数组，包含与上述相同的字段，以及：

| 字段 | 说明 |
|---|---|
| `dResult` | 操作特定的详细信息，例如文件操作的 `sFileOpsType`（`FREE_UP`/`REMOVE`）、`iRequestedCount`、`iProcessedCount`、`iSuccessCount`、`iFailedCount`、`iCode`、`sMessage` |
| `iQueuePosition` | `0` = 正在运行，`1..N` = 排队中，`null` = 已完成 |

如果没有匹配的任务，则省略 `lTasks`，响应可能只有 `{ "code": 0 }`。`ASYNC_CANCEL` 同样会返回 `lCancelledTasks`。

## 通过中继访问文件

中继机制通过 Nginx 暴露已启用存储槽位的临时目录（符号链接）。这些路径**不**经过 CGI，响应遵循 Nginx 约定（检查 HTTP 状态码，而不是 `code`/`message`）。

1. 通过存储控制请求 `RELAY`；UUID 在 `dRelayStatus.sRelayDirectory` 中返回（也可在存储状态的 `RelayStatus` 中查看）。
2. 访问 `/storage/relay/<relay_uuid>` 下的文件。
3. 中继在一段时间无活动后超时（默认为 300 秒；剩余时间和总时间在 `dRelayStatus` 中报告）。再次请求 `RELAY` 可刷新超时时间；`UNRELAY` 可显式关闭中继。

### 列出文件

```text
GET /storage/relay/<relay_uuid>
GET /storage/relay/<relay_uuid>/<subdirectory>
```

响应（Nginx 自动索引 JSON）：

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

`type` 的值为 `directory`、`file`、`other` 之一（参见 Nginx 自动索引模块文档）。

### 下载文件

```text
GET /storage/relay/<relay_uuid>/<file_path>
```

响应为二进制文件流，带有 `Content-Type: video/mp4`（图片则为 `image/jpeg`）。状态码为 `200`，范围请求则为 `206`。可以发送 `Range: bytes=0-1023` 仅获取视频的开头部分（适用于缩略图）；详情参见 `ngx_http_mp4_module` 文档。

:::tip 视频缩略图
预生成的缩略图遵循 `/path/to/video.mp4` → `/path/to/.thumb/video.mp4.thumb.jpg` 的映射关系。优先请求缩略图可大幅缩短加载时间。缩略图可能不存在，因此务必实现回退到视频本身的机制。
:::

## 基础文件 API

用于获取或删除单个文件的直接路径端点。身份验证使用 JWT 令牌 Cookie。发生错误时返回空响应体，详细信息位于 `X-Error` 响应头中。

### 获取文件

```text
GET /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

| 参数 | 类型 | 描述 |
|---|---|---|
| `path` | 字符串 | 必填。以 `/mnt` 开头的绝对路径（安全限制） |

可选请求头：`Range: bytes=start-end`，用于获取部分内容。

常见响应头：

- 根据扩展名推断的 `Content-Type`：`.jpg/.jpeg` → `image/jpeg`，`.png` → `image/png`，`.gif` → `image/gif`，`.mp4` → `video/mp4`，`.json` → `application/json`，`.txt` → `text/plain`，其他 → `application/octet-stream`
- `Accept-Ranges: bytes`、`Content-Length` 和 `Content-Range`（在 `206` 响应中）

### 删除文件

```text
DELETE /api/v1/file?path=/mnt/sdcard/test.mp4
Cookie: token=<JWT_TOKEN>
```

成功时返回 HTTP `204` 或 `200`。`path` 同样受 `/mnt` 限制。

:::caution
对于已启用存储槽位的录像数据目录中的文件，建议优先通过存储控制 API 使用 `REMOVE_FILES_OR_DIRECTORIES`，以保持存储索引一致。
:::

## HTTP 拍摄

手动拍摄端点经过 CGI，并在 IPC 中实现。它们提供独立于基于规则的录像系统的照片和视频拍摄功能。所有拍摄操作都是**异步的**：成功响应仅表示拍摄事件已创建（或停止请求已接受）；请通过状态端点跟踪进度。

### 查询拍摄状态

```text
GET /record/capture/status
```

响应：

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

| 字段 | 描述 |
|---|---|
| `dLastCapture` | 如果拍摄正在进行，则为当前拍摄；否则为上一次完成的拍摄；如果没有则为 `null` |
| `dLastCapture.sID` | 唯一的拍摄事件 ID |
| `dLastCapture.sOutputDirectory` | 输出目录路径 |
| `dLastCapture.sFormat` | 拍摄格式：`MP4`、`JPG` 或 `RAW` |
| `dLastCapture.iVideoLengthSeconds` | 仅在有固定时长的视频拍摄中出现 |
| `dLastCapture.sStatus` | 写入事件状态：`PENDING`、`WRITING`、`COMPLETED`、`FAILED`、`INTERRUPTED`、`CANCELED`、`UNKNOWN` |
| `dLastCapture.iTimestamp` | 以毫秒为单位的 Unix 时间戳 |
| `dLastCapture.sFileName` | 生成的文件名 |
| `bReadyToStartNew` | 是否可以开始新的拍摄（拍摄进行中为 `false`） |
| `bStopRequested` | 是否有待处理的停止请求 |

### 开始拍摄

```text
POST /record/capture/start
Content-Type: application/json
```

请求体：

```json
{
  "sOutput": "/mnt/sdcard/DCIM/20260114",
  "sFormat": "MP4",
  "iVideoLengthSeconds": 60
}
```

| 字段 | 描述 |
|---|---|
| `sOutput` | 必填，`/mnt` 下非空的绝对路径。可以是目录或完整文件路径 |
| `sFormat` | `MP4`（视频）、`JPG`（图片）或 `RAW`（图片） |
| `iVideoLengthSeconds` | 可选的视频时长，单位为秒；省略则持续录像（需手动停止） |

响应：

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

输出路径规则：

- 如果 `sOutput` 是目录，文件将自动命名为 `Capture YYYY-MM-DD HH.MM.SS XXXX.XXX`。不存在的目录会自动创建；已有文件会被覆盖。
- 如果 `sOutput` 以匹配拍摄格式的扩展名结尾（例如 `MP4` 对应 `.mp4`），则将其视为文件路径；必要时会创建父目录，已有文件会被覆盖。否则，该路径将被视为目录。
- 强烈不建议将拍摄文件存储在基于规则的录像数据目录中。
- 设置 `iVideoLengthSeconds` 后，录像将在达到该时长时自动停止（等待下一个 I 帧的时间计入时长）。时长过短可能导致视频空白。

### 停止拍摄

```text
POST /record/capture/stop
```

- 仅适用于视频（`MP4`）拍摄；也可提前结束有时长限制的拍摄。
- 仅当有正在进行的拍摄且没有待处理的停止请求时才会成功。
- 异步操作：轮询 `/record/capture/status`，直到拍摄报告终止状态。

## 常见问题

### 为什么中继 URL 返回 404 或停止工作？

中继目录是临时的，在一段时间无活动后会过期（默认为 300 秒）。通过 `/record/storage/control` 再次请求 `RELAY` 以刷新中继，并检查 `dRelayStatus` 中的 `iRelayTimeoutRemain`。同时确认槽位状态为 `CONFIGURED` 或更高。

### 拍摄启动成功但没有出现文件，应该检查什么？

拍摄是异步的。轮询 `GET /record/capture/status` 并检查 `dLastCapture.sStatus`（`PENDING` → `WRITING` → `COMPLETED`）。确认 `sOutput` 是 `/mnt` 下的绝对路径，且存储槽位处于 `READY` 状态并有可用配额。`iVideoLengthSeconds` 的值过小可能导致视频空白。

### 为什么 /api/v1/file 返回空的错误响应体？

基础文件 API 由 Nginx 提供：发生错误时响应体为空，详细信息位于 `X-Error` 响应头中。请检查 HTTP 状态码和该响应头。`path` 必须是以 `/mnt` 开头的绝对路径。

### 如何导出日志以获取支持

如果存储或拍摄操作持续失败，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过 Web 界面连接设置，或使用 `POST /system/ssh` 并传入 `{"bRunning": true}`），然后在设备上打包日志：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. 将压缩包拉取到计算机：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. 记录固件版本和设备型号：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

将日志压缩包、问题描述（您执行了什么操作 / 发生了什么 / 您期望的结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_qa/#收集日志以获取支持)。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
