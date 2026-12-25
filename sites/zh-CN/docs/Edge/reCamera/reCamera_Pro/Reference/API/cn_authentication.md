---
description: 介绍如何通过 API 登录设备。
title: 身份验证
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_authentication
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_authentication/
---

# 身份验证

reCamera 使用 JWT 令牌进行身份验证。登录成功后，设备通过 `Set-Cookie` 响应头返回令牌。后续请求必须携带此令牌。

## 端点概览

| 方法 | 路径 | 用途 | 需要登录 |
|---|---|---|---|
| GET | `/system/key` | 获取 RSA 公钥（用于加密登录密码和修改密码） | 否 |
| POST | `/system/login` | 登录并获取令牌 | 否 |
| POST | `/system/logout` | 退出登录并使当前会话失效 | 是 |
| GET | `/system/check` | 检查是否为首次登录 | 否 |
| PUT | `/system/password` | 修改管理员密码 | 是 |

## 登录

### 请求

```text
POST /cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

请求体：

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

| 字段 | 说明 |
|---|---|
| `sUserName` | 登录用户名，默认为 `admin` |
| `sPassword` | 登录密码 |

:::note
`/system/key` 返回的 RSA 公钥用于加密登录密码以及修改密码时提交的密码。请尽可能使用 HTTPS，以便通过 TLS 保护传输中的凭据。
:::

### 响应

```json
{
  "iStatus": 0,
  "iAuth": 1,
  "sWaittime": 0,
  "iLoginAttempts": 1
}
```

| 字段 | 说明 |
|---|---|
| `iStatus` | `0` = 密码正确，`-1` = 密码错误，`-3` = 暂时锁定 |
| `iAuth` | `1` = 登录成功，`0` = 登录失败，`2` = 需要修改密码 |
| `sWaittime` | 锁定时的等待时间，单位为秒 |
| `iLoginAttempts` | 当前连续登录失败次数；失败 5 次后将限制登录 |

### 获取令牌

登录成功后，响应头中包含 `Set-Cookie`：

```text
Set-Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...; Max-Age=86400; Path=/
```

令牌的有效期由 `Max-Age` 决定，默认为 86400 秒（24 小时）。

### 使用令牌

所有需要身份验证的请求都必须在 Cookie 请求头中包含令牌：

```text
Cookie: token=<JWT_TOKEN>
```

例如，获取设备信息：

```text
GET /cgi-bin/entry.cgi/system/device-info
Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXUyJ9...
```

如果令牌缺失或已过期，设备将返回：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

### 登录锁定

设备会根据 IP 限制登录失败次数。多次输入错误密码后，`iLoginAttempts` 会递增。达到限制（5 次）时，设备返回 `iStatus=-3` 和 `sWaittime` 值。必须等待锁定期结束后才能重试。

## 退出登录

```text
POST /cgi-bin/entry.cgi/system/logout
Cookie: token=<JWT_TOKEN>
```

响应：

```json
{
  "code": 0,
  "message": "success"
}
```

`code=0` 表示成功；其他值表示失败。退出登录后，不应再使用当前令牌；请重新登录以获取新令牌。

## 检查是否为首次登录

```text
GET /cgi-bin/entry.cgi/system/check
```

响应：

```json
{
  "bFirst": false
}
```

`bFirst=true` 表示设备处于首次登录流程中，应修改默认密码。

## 修改密码

修改密码时，需要先获取 RSA 公钥，然后加密旧密码和新密码，再提交。

### 获取公钥

```text
GET /cgi-bin/entry.cgi/system/key
```

响应：

```json
{
  "sPublicKey": "-----BEGIN RSA PUBLIC KEY-----\nMIIBCgKCAQEA...\n-----END RSA PUBLIC KEY-----"
}
```

| 字段 | 说明 |
|---|---|
| `sPublicKey` | RSA 公钥，用于修改密码时加密密码 |

### 密码加密

计算密码的 SHA256 哈希值并表示为十六进制字符串，然后使用 RSA PKCS1v15 填充和公钥对其加密，最后对结果进行 Base64 编码。

### 提交修改

```text
PUT /cgi-bin/entry.cgi/system/password
Content-Type: application/json
```

请求体：

```json
{
  "sUserName": "admin",
  "sOldPassword": "<encrypted_old_password>",
  "sNewPassword": "<encrypted_new_password>"
}
```

| 字段 | 说明 |
|---|---|
| `sUserName` | 用户名 |
| `sOldPassword` | 加密后的旧密码 |
| `sNewPassword` | 加密后的新密码 |

成功响应：

```json
{
  "code": 0,
  "message": "success"
}
```

错误代码：

| 代码 | 说明 |
|---:|---|
| `10001` | 新密码强度过低 |
| `10002` | 令牌已过期，请重新登录 |

修改密码后，当前令牌可能失效。请重新登录以获取新令牌。

## 常见问题

### 登录返回 iStatus=-3，该怎么办？

多次登录失败触发了基于 IP 的锁定（失败 5 次）。请等待 `sWaittime` 秒，然后使用正确的密码重试。

### 是否需要主动退出登录？

对于共享或临时客户端，使用完毕后请调用 `POST /system/logout`，使会话令牌失效。令牌也会在其 `Max-Age` 到期后自动失效（默认为 24 小时）。

### 如何导出日志以获取支持

如果身份验证问题持续存在，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过 Web 界面连接设置，或使用 `{"bRunning": true}` 调用 `POST /system/ssh`），然后在设备上打包日志：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. 将压缩包下载到计算机：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. 记录固件版本和设备型号：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

请将日志压缩包、问题描述（您的操作 / 实际发生的情况 / 预期结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>