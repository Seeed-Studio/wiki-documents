---
description: 介绍设备和系统的基本 API。
title: 设备与系统
keywords:
  - 边缘 AI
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
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_device-and-system/
---

# 设备与系统

## 端点概览

| 方法 | 路径 | 用途 |
|---|---|---|
| GET | `/system/device-info` | 获取设备序列号、固件版本、传感器和底板型号 |
| GET | `/system/resource-info` | 获取 CPU、NPU、内存和存储使用情况 |
| GET | `/system/time` | 获取系统时间、时区和 NTP 配置 |
| PUT | `/system/time` | 设置系统时间 |
| GET | `/system/battery` | 获取电池状态 |
| GET | `/system/check` | 检查是否为首次登录 |
| GET | `/system/ssh` | 查询 SSH 运行状态 |
| POST | `/system/ssh` | 启动或停止 SSH |
| GET | `/system/secure` | 查询 HTTPS 状态 |
| POST | `/system/secure` | 启用或禁用 HTTPS |
| GET | `/system/adb` | 查询 ADB 状态 |
| POST | `/system/adb` | 启用或禁用 ADB |
| POST | `/system/firmware-upgrade` | 启动固件更新（本地上传或网络下载） |
| GET | `/system/firmware-download-progress` | 查询网络固件下载进度 |
| POST | `/system/firmware-download-cancel` | 取消正在进行的固件下载 |
| GET | `/system/update-status` | 查询固件更新是否成功 |
| POST | `/system/recovery` | 重启进入恢复模式（仅用于 OTA 升级） |
| GET | `/api/v1/device/serial-port` | 获取串口配置（直接路径，不经过 CGI） |
| POST | `/api/v1/device/serial-port` | 设置串口配置（直接路径，不经过 CGI） |
| GET | `/config/export` | 导出设备配置 |
| POST | `/config/upload` | 导入设备配置 |
| POST | `/system/reboot` | 重启设备 |
| POST | `/system/factory-reset` | 恢复出厂设置 |

## 获取设备信息

```text
GET /system/device-info
```

响应：

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10",
  "sSensorModel": "SC850SL",
  "sBasePlateModel": "Base Board-V1.0,Expand Board-V1.0"
}
```

| 字段 | 说明 |
|---|---|
| `sSerialNumber` | 设备序列号 |
| `sFirmwareVersion` | 固件版本 |
| `sSensorModel` | 传感器板型号 |
| `sBasePlateModel` | 底板型号 |

## 获取系统资源状态

```text
GET /system/resource-info
```

响应：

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

| 字段 | 说明 |
|---|---|
| `iCpuUsage` | CPU 使用率百分比 |
| `iNpuUsage` | NPU 使用率百分比 |
| `sMem.iMemTotal` | 内存总量 |
| `sMem.iMemUsed` | 已用内存 |
| `sMem.iMemUsage` | 内存使用率百分比 |
| `sStorage.iStorageTotal` | 存储总量 |
| `sStorage.iStorageUsed` | 已用存储空间 |
| `sStorage.iStorageUsage` | 存储使用率百分比 |

## 系统时间

### 获取系统时间

```text
GET /system/time
```

响应：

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

| 字段 | 说明 |
|---|---|
| `sMethod` | 时间来源，`ntp` 或 `manual` |
| `dNtpConfig.sAddress` | NTP 服务器地址 |
| `dNtpConfig.sPort` | NTP 端口 |
| `dNtpConfig.status` | NTP 状态，`0` 表示成功 |
| `iTimestamp` | Unix 时间戳，单位为秒 |
| `sTimezone` | 时区城市 |
| `sTz` | 时区，例如 `UTC+8` |

### 设置系统时间

```text
PUT /system/time
```

NTP 模式请求体：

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

手动模式请求体：

```json
{
  "sMethod": "manual",
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

响应：

```json
{
  "iTimestamp": 1784083074,
  "sTimezone": "Asia/Shanghai",
  "sTz": "UTC+8"
}
```

## 电池状态

```text
GET /system/battery
```

响应：

```json
{
  "isAttached": true,
  "displaySteps": 0,
  "totalSteps": 5,
  "isCharging": false
}
```

| 字段 | 说明 |
|---|---|
| `isAttached` | 是否连接了电池 |
| `displaySteps` | 当前电量格数 |
| `totalSteps` | 电量总格数 |
| `isCharging` | 电池是否正在充电 |

## 检查是否为首次登录

```text
GET /system/check
```

响应：

```json
{
  "bFirst": false
}
```

`bFirst=true` 表示设备处于首次登录流程中，应修改默认密码。

## SSH

### 查询 SSH 状态

```text
GET /system/ssh
```

响应：

```json
{
  "bRunning": true
}
```

### 启动或停止 SSH

```text
POST /system/ssh
```

请求体：

```json
{
  "bRunning": true
}
```

| 字段 | 说明 |
|---|---|
| `bRunning` | `true` 表示启动 SSH，`false` 表示停止 |

## HTTPS

### 查询 HTTPS 状态

```text
GET /system/secure
```

响应：

```json
{
  "sEnable": true
}
```

### 启用或禁用 HTTPS

```text
POST /system/secure
```

请求体：

```json
{
  "sEnable": true
}
```

响应：

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

启用 HTTPS 后，后续访问请使用 `https://<DEVICE_IP>`。

## ADB

### 查询 ADB 状态

```text
GET /system/adb
```

响应：

```json
{
  "bEnable": true
}
```

### 启用或禁用 ADB

```text
POST /system/adb
```

请求体：

```json
{
  "bEnable": true
}
```

响应：

```json
{
  "code": 0,
  "message": "Settings applied successfully"
}
```

## 串口配置

串口端点**不**经过 CGI 基础路径。它们通过直接路径访问，且仍需要在 Cookie 请求头中提供 JWT 令牌。

### 获取串口配置

```text
GET /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
```

响应：

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

| 字段 | 说明 |
|---|---|
| `iBaudrate` | 波特率。选项：`9600`、`19200`、`38400`、`57600`、`115200`、`230400`、`460800`、`500000`、`576000`、`921600` |
| `sParity` | 校验方式，例如 `N`（无校验） |
| `iStopbits` | 停止位 |
| `iBytesize` | 数据位 |

### 设置串口配置

```text
POST /api/v1/device/serial-port
Cookie: token=<JWT_TOKEN>
Content-Type: application/json
```

请求体：

```json
{
  "iBaudrate": 115200,
  "sParity": "N",
  "iStopbits": 1,
  "iBytesize": 8
}
```

:::note
配置时（POST），支持的波特率为 `115200`、`500000`、`1000000` 和 `1500000`。
:::

## 固件管理

### 网络固件更新

步骤 1 — 请求通过网络检查或下载固件：

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

请求体：

```json
{
  "sReleaseURL": "http://github.com"
}
```

响应：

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

| 字段 | 说明 |
|---|---|
| `iUpdateAvailable` | 是否有可用更新 |
| `sCurrentVersion` | 当前固件版本 |
| `sLatestVersion` | 最新固件版本 |
| `sConfirmToken` | 用于下一步的短期有效确认令牌 |
| `sUpdating` | 是否正在更新 |

步骤 2 — 使用令牌确认远程更新：

```text
POST /system/firmware-upgrade?upload-type=network
Content-Type: application/json
```

请求体：

```json
{
  "sConfirmToken": "xxxxxxxxxx"
}
```

响应：

```json
{
  "code": 0,
  "message": "success"
}
```

如果已有下载任务正在进行，设备将返回错误代码 `10003`。

### 下载进度

```text
GET /system/firmware-download-progress
```

响应：

```json
{
  "iCurrent": 589431.0,
  "iPercent": 1,
  "sStatus": "downloading",
  "iTotal": 49219701.0
}
```

| 字段 | 说明 |
|---|---|
| `iCurrent` | 当前已下载的字节数 |
| `iPercent` | 下载进度百分比 |
| `sStatus` | `downloading` 或 `idle` |
| `iTotal` | 待下载的总字节数 |

### 取消下载

```text
POST /system/firmware-download-cancel
```

响应：

```json
{
  "code": 0,
  "message": "Download cancelled"
}
```

### 更新结果

```text
GET /system/update-status
```

响应：

```json
{
  "sStatus": "success",
  "sCurrentVersion": "V1.0.5"
}
```

| 字段 | 说明 |
|---|---|
| `sStatus` | 升级是否成功 |
| `sCurrentVersion` | 更新后的当前固件版本 |

### 本地固件上传（支持断点续传）

本地上传使用 `upload-type=resumable`，并采用三步分块上传流程。

步骤 1 — 创建上传会话：

```text
POST /system/firmware-upgrade?upload-type=resumable
Content-Type: text/plain
Content-Length: 0
```

响应中包含 `File-Id` 请求头，例如 `File-Id: 123`。

步骤 2 — 分块上传固件内容（依次推进上传范围，直至整个文件发送完毕）：

```text
POST /system/firmware-upgrade?id=123
Content-Type: text/plain
Content-Range: bytes 0-524288

<firmware binary chunk>
```

步骤 3 — 完成上传，提供文件 ID 和完整固件文件的 MD5 校验和：

```text
POST /system/firmware-upgrade?start=123&md5sum=b3312af49a5d59a2533c973695a2267a
Content-Type: text/plain
```

响应：

```json
{
  "code": 0,
  "message": "success"
}
```

## 恢复模式（仅限 OTA）

```text
POST /system/recovery
```

将设备重启至恢复模式。此端点专供 OTA 升级流程使用，不返回响应体。请勿在正常运行期间调用。

## 配置管理

### 导出配置

```text
GET /config/export
```

响应：

```json
{
  "size": 35116544,
  "url": "/download/config.tar"
}
```

| 字段 | 说明 |
|---|---|
| `size` | 配置文件大小 |
| `url` | 下载路径；在前面添加设备 IP 可构成完整 URL |

下载 URL：

```text
http://<DEVICE_IP>/download/config.tar
```

### 导入配置

```text
POST /config/upload
```

导入配置会覆盖当前设备设置。请先导出当前配置作为备份。

## 重启

```text
POST /system/reboot
```

响应：

```json
{
  "code": 0,
  "message": "success"
}
```

设备将重启，当前连接将断开。请等待设备重新上线后再继续。

## 恢复出厂设置

恢复出厂设置需要两阶段确认。

第一阶段：

```text
POST /system/factory-reset
```

响应：

```json
{
  "code": 0,
  "sConfirmToken": "adfagghvshf"
}
```

第二阶段，在确认令牌的有效期内提交该令牌：

```text
POST /system/factory-reset
```

请求体：

```json
{
  "sConfirmToken": "adfagghvshf"
}
```

响应：

```json
{
  "code": 0,
  "message": "success"
}
```

恢复出厂设置会清除所有设备配置。继续之前请确保已备份。

## 常见问题

### 固件更新返回代码 10003，该怎么办？

固件下载已在进行中。请检查 `GET /system/firmware-download-progress`；等待下载完成，或使用 `POST /system/firmware-download-cancel` 取消下载后再开始新的更新。

### 如何验证固件更新是否成功？

设备重启后，调用 `GET /system/update-status` 并检查 `sStatus` 和 `sCurrentVersion`。您也可以比较 `GET /system/device-info` 返回的 `sFirmwareVersion`。

### 为什么在 /cgi-bin/entry.cgi 下访问 /api/v1/device/serial-port 会返回 404？

串口端点使用直接路径，不得添加 `/cgi-bin/entry.cgi` 前缀。请携带 Token Cookie 调用 `http://<DEVICE_IP>/api/v1/device/serial-port`。

### 如何导出日志以获取支持

如果系统操作意外失败，请收集设备日志并发送给技术支持：

1. 确保已启用 SSH（使用 `POST /system/ssh` 并传入 `{"bRunning": true}`，或通过 Web 界面启用），然后在设备上打包日志：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. 将压缩包下载到您的计算机：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. 记录固件版本和设备型号：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

请将日志压缩包、问题描述（您执行了什么操作 / 发生了什么 / 您期望的结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_qa/#收集日志以获取支持)。

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>