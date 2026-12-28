---
description: 介绍 API 返回的错误代码。
title: 错误代码
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_error_codes
sku: 10003420
sidebar_position: 4
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_error_codes/
---

# 错误代码

## 错误代码分段

错误代码按功能模块分段：

| 前缀 | 模块 |
|---|---|
| `100xx` | 设备与系统 |
| `200xx` | 实时预览 |
| `300xx` | 录像 |
| `400xx` | AI 推理 |
| `500xx` | 终端与日志 |

## 设备与系统（100xx）

| 代码 | 描述 |
|---:|---|
| `10001` | 密码强度过低 |
| `10002` | 令牌已过期 |
| `10003` | 固件下载已在进行中 |
| `10004` | 端口号超出范围 |
| `10005` | 端口号已被占用 |

## HTTP 状态码

| HTTP 状态码 | 描述 |
|---:|---|
| `200` | 请求成功 |
| `401` | 未通过身份验证或令牌无效 |
| `404` | 未找到端点 |
| `405` | 不允许使用该方法 |
| `500` | 服务器内部错误 |

## 身份验证错误

当请求未携带令牌或令牌已过期时，设备会返回：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

解决方法：重新登录以获取新令牌，并在后续请求中包含 `Cookie: token=<JWT_TOKEN>`。

## 由 Nginx 提供服务的端点

文件和存储中继端点（`/api/v1/file`、`/storage/relay/...`）由 Nginx 在内部提供服务，不使用上述业务错误代码。对于这些端点，请检查 HTTP 状态码；错误响应的响应体为空，详细信息位于 `X-Error` 响应头中。

## 常见问题

### 端点返回了此处未列出的代码，该怎么办？

后端模块可能在其代码段内定义额外的模块专用代码（例如实时预览的 `200xx`）。请查看 `message` 字段中的描述，并确保固件为最新版本——新端点和代码会随固件版本发布而添加。

### 如何导出日志以获取支持

如果持续遇到无法解释的错误，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过 Web 界面连接设置，或使用 `POST /system/ssh` 并传入 `{"bRunning": true}`），然后在设备上打包日志：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. 将归档文件拉取到计算机：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. 记录固件版本和设备型号：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

将日志归档文件、问题描述（您的操作、实际发生的情况和预期结果，包括请求及确切的错误代码或消息），以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
