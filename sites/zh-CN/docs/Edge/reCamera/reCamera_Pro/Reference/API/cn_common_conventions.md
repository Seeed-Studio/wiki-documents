---
description: 本页面介绍适用于所有接口的通用规则，包括响应格式、字段命名规范和 URL 拼接方法。建议先阅读本页面，这样在之后查看具体接口时，就无需频繁返回本页面查阅。
title: 通用约定
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_common_conventions
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_common_conventions/
---

# 通用约定

## 响应格式

### 读取接口

读取接口（GET）通常直接返回业务数据对象，不包含 `code` 字段。例如：

```json
{
  "sSerialNumber": "RC1126B-20240101-001",
  "sFirmwareVersion": "V1.0.10"
}
```

### 操作接口

操作接口（POST、PUT、DELETE）返回包含 `code` 和 `message` 的对象：

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` 表示成功。非零的 `code` 表示发生错误，`message` 提供错误描述。

### 由 Nginx 提供服务的接口

文件和存储中继接口（`/api/v1/file`、`/storage/relay/...`）由内部的 Nginx 提供服务。它们**不遵循** `code`/`message` 约定或带类型前缀的字段命名规则。对于这些接口，请检查 HTTP 状态码；错误响应的响应体为空，详细信息位于 `X-Error` 响应头中。

### 错误响应

请求失败时，设备返回：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## 字段命名

JSON 字段名使用小驼峰命名法。首字母表示数据类型：

| 前缀 | 类型 | 示例 |
|---|---|---|
| `i` | 整数 | `iCpuUsage` |
| `f` | 浮点数 | `fTemperature` |
| `s` | 字符串 | `sSerialNumber` |
| `b` | 布尔值 | `bRunning` |
| `l` | 列表 | `lDetection` |
| `d` | 对象 | `dIpv4` |

## URL 构造

### CGI 接口

大多数接口需要使用 CGI 基础路径：

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<API_PATH>
```

### 直接路径接口

部分接口绕过 CGI 层，可直接访问：

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## 身份验证

除少数接口（`/system/key`、`/system/login`、`/system/check`）外，所有接口都要求在请求头中携带令牌：

```text
Cookie: token=<JWT_TOKEN>
```

有关如何获取令牌，请参阅[身份验证](https://wiki.seeedstudio.com/cn/recamera_pro_api_authentication)。

## 错误码

错误码按功能模块划分：

| 前缀 | 模块 |
|---|---|
| `100xx` | 设备与系统 |
| `200xx` | 实时预览 |
| `300xx` | 录像 |
| `400xx` | AI 推理 |
| `500xx` | 终端与日志 |

常见错误码：

| 代码 | 描述 |
|---:|---|
| `10001` | 密码强度过低 |
| `10002` | 令牌已过期 |
| `10003` | 固件下载已在进行中 |
| `10004` | 端口号超出范围 |
| `10005` | 端口号已被占用 |

完整列表请参阅[错误码](https://wiki.seeedstudio.com/cn/recamera_pro_api_error_codes)。

## 常见问题

### 为什么文件接口不返回代码字段？

文件和存储中继接口由 Nginx 提供服务，使用 HTTP 状态码而非 `code`/`message` 约定。请检查 HTTP 状态码和 `X-Error` 响应头以获取错误详情。

### 字段名的首字母表示什么？

它表示值的类型：`i` 为整数，`f` 为浮点数，`s` 为字符串，`b` 为布尔值，`l` 为列表，`d` 为对象（字典）。字段名使用小驼峰命名法，例如 `iCpuUsage`、`sSerialNumber`、`dIpv4`。

### 如何导出日志以获取支持

如果 API 的行为不符合预期，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过网页界面连接设置，或使用 `POST /system/ssh` 并传入 `{"bRunning": true}`），然后在设备上打包日志：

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

请将日志压缩包、问题描述（您执行了什么操作 / 发生了什么 / 您期望的结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)。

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
