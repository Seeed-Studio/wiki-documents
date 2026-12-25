---
description: 通过三个步骤快速开始调用您的第一个 reCamera Pro API：登录、获取令牌并发起 API 调用。
title: 您的第一次 API 调用
keywords:
  - reCamera
  - reCamera Pro
  - API
  - 快速入门
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_quick_start
sku: 10003420
sidebar_position: 14
last_update:
  date: 12/25/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_quick_start/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# 快速入门

本页面将引导您从零开始完成登录并调用您的第一个 API。

## 前提条件

* 设备已通电并连接到您的网络
* 您知道设备的 IP 地址（本指南以 `192.168.7.200` 为例）
* 您知道登录用户名和密码（默认用户名为 `admin`）

## 第 1 步：验证设备是否可访问

在网页浏览器中打开以下 URL：

```text
https://192.168.7.200
```

如果设备启用了 HTTPS 并使用自签名证书，浏览器会警告该证书不受信任。进行本地测试时，您可以忽略警告并继续。

## 第 2 步：登录以获取令牌

登录端点不需要身份验证。向设备发送登录请求：

```text
POST https://192.168.7.200/cgi-bin/entry.cgi/system/login
Content-Type: application/json
```

请求体：

```json
{
  "sUserName": "admin",
  "sPassword": "your_password"
}
```

:::note
如果启用了 HTTPS，密码在传输过程中会受到 TLS 保护。设备还通过 `GET /system/key` 提供 RSA 公钥，用于加密登录密码以及更改密码时提交的密码。详情请参阅[身份验证](https://wiki.seeedstudio.com/cn/recamera_pro_api_authentication)。
:::

成功时，响应如下：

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
| `iStatus` | `0` = 密码正确，`-1` = 密码错误，`-3` = 多次失败后暂时锁定 |
| `iAuth` | `1` = 登录成功，`0` = 登录失败，`2` = 需要更改密码 |
| `sWaittime` | 锁定时的等待时间，单位为秒 |
| `iLoginAttempts` | 当前连续登录失败次数；失败 5 次后将限制登录 |

响应头还将包含：

```text
Set-Cookie: token=<JWT_TOKEN>; Max-Age=86400; Path=/
```

此 `token` 是后续所有 API 请求的身份验证凭据。

## 第 3 步：使用令牌调用 API

获取设备信息：

```text
GET https://192.168.7.200/cgi-bin/entry.cgi/system/device-info
Cookie: token=<JWT_TOKEN>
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

如果请求未携带令牌或令牌已过期，设备将返回：

```json
{
  "code": 401,
  "message": "Unauthorized: Invalid token or NO token provided"
}
```

## 令牌有效期

令牌默认有效期为 24 小时（`Max-Age=86400`）。过期后，请重新登录以获取新令牌。

## 后续步骤

* 请参阅[身份验证](https://wiki.seeedstudio.com/cn/recamera_pro_api_authentication)，了解完整的登录、退出登录和更改密码参考信息
* 请参阅[通用约定](https://wiki.seeedstudio.com/cn/recamera_pro_api_common_conventions)，了解响应格式和字段命名规则
* 请参阅[设备与系统](https://wiki.seeedstudio.com/cn/recamera_pro_api_device-and-system)及其他 API 参考页面，了解按功能分类的端点说明

## 常见问题

### 登录请求失败并返回 iStatus=-3，该怎么办？

连续失败五次会触发基于 IP 的锁定。请等待 `sWaittime` 秒后重试。

### 如何导出日志以获取支持

如果您的第一次 API 调用持续失败，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过网页界面连接设置，或使用 `POST /system/ssh` 并提交 `{"bRunning": true}`），然后在设备上打包日志：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. 将压缩包拉取到您的计算机：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. 记录固件版本和设备型号：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

请将日志压缩包、问题描述（您执行了什么操作 / 发生了什么 / 您期望发生什么）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)。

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
