---
description: 诊断并解决常见的 reCamera Pro Web API 故障，包括登录错误、令牌过期、网络变更、HTTPS 证书和 API 路径问题。
title: 排查 API 调用问题
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_faq
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/25/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_faq/
createdAt: '2026-07-15'
updatedAt: '2026-12-03'
---

# 排查 API 调用问题

## 登录

### 登录返回 iStatus=-1，该怎么办？

密码不正确。请确认用户名和密码是否正确。默认用户名为 `admin`。

### 登录返回 iStatus=-3，该怎么办？

多次登录失败触发了基于 IP 的锁定。请等待 `sWaittime` 秒，待锁定解除后重试。

### 登录成功，但后续 API 返回 401，该怎么办？

令牌缺失或已过期。请确保请求头包含 `Cookie: token=<JWT_TOKEN>`，且令牌未超过 24 小时的有效期。如果已过期，请重新登录。

### 令牌的有效期是多久？

令牌默认有效期为 24 小时（`Max-Age=86400`）。过期后，请重新登录以获取新令牌。

## 网络

### 更改网络设置后无法访问设备，该怎么办？

更改 IP 地址、网关或 Wi-Fi 参数可能导致设备地址发生变化。请通过新地址访问设备，或通过直接网络连接恢复访问。

### /network/wlan 和 /network/wifi 有什么区别？

`/network/wlan` 用于无线 IPv4 配置（地址、网关、掩码、DNS）。`/network/wifi` 用于查看当前 Wi-Fi 连接信息、连接和断开连接。

### 连接 Wi-Fi 时，sSsid 应填写什么？

`sSsid` 是 Wi-Fi 网络的唯一标识符。请先调用 `/network/wifi-list`，然后使用列表中的 `sBssid` 值进行连接。

## HTTPS

### 通过 HTTPS 访问时浏览器提示证书不受信任，该怎么办？

设备使用自签名证书。本地测试时，可以忽略警告并继续访问。生产环境部署时，请安装受信任的证书。

### 启用 HTTPS 后无法通过 HTTP 访问设备，该怎么办？

启用 HTTPS 后，所有后续访问都应使用 `https://<DEVICE_IP>`。

## API 路径

### 为什么有些路径以 /api/v1/ 开头，而另一些以 /cgi-bin/ 开头？

大多数端点需要使用 CGI 基础路径 `/cgi-bin/entry.cgi`。串口（`/api/v1/device/serial-port`）、基本文件（`/api/v1/file`）和存储中继（`/storage/relay/...`）端点使用绕过 CGI 层的直接路径。

### 为什么端点返回 404？

当前固件版本可能未实现该端点，或者路径构造不正确。请确认路径是否需要 `/cgi-bin/entry.cgi`，并检查固件版本。

## 存储与采集

### 我的 /storage/relay/... URL 无法使用了，为什么？

中继目录是临时目录，在一段时间未活动后会过期（默认为 300 秒）。请通过 `POST /record/storage/control` 再次请求 `RELAY` 以刷新超时时间，并检查 `dRelayStatus` 中的 `iRelayTimeoutRemain`。槽位必须处于 `CONFIGURED` 或更高状态。

### 启动采集返回成功，但文件不存在，应检查什么？

采集是异步进行的。请轮询 `GET /record/capture/status` 并关注 `dLastCapture.sStatus`（`PENDING` → `WRITING` → `COMPLETED`）。确保 `sOutput` 是 `/mnt` 下的绝对路径，且存储槽位处于 `READY` 状态。

### 固件更新返回代码 10003，该怎么办？

已有固件下载正在进行。请检查 `GET /system/firmware-download-progress`，等待下载完成，或使用 `POST /system/firmware-download-cancel` 取消下载。

## 导出日志

### 如何导出日志以获取支持

如果上述步骤无法解决问题，请收集设备日志并发送给技术支持：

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

请将日志压缩包、问题描述（您执行了什么操作 / 发生了什么 / 您期望的结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关更多日志收集方法，包括通过 Web 界面下载系统日志，请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)。

有关完整的响应状态代码列表，请参阅 [API 错误代码](/cn/recamera_pro_api_error_codes/)。有关 API 的一般用法，请从 [API 简介](/cn/recamera_pro_api_introduction/)开始。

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
