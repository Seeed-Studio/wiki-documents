---
description: 本页面概述了 API，介绍其基础地址、协议和身份验证方法。请先阅读本页面，以获得全面了解。
title: 简介
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_introduction
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_introduction/
---

# 简介

reCamera RV1126B 提供一组基于 HTTP 的 Web API，可用于获取设备信息、配置系统参数、管理网络、控制音视频、运行 AI 推理、管理文件以及执行固件更新。

## 基本信息

| 项目 | 说明 |
|---|---|
| 设备 IP | 默认为 `192.168.42.1`；实际地址取决于您的网络 |
| 协议 | HTTP 或 HTTPS |
| 基础路径 | `/cgi-bin/entry.cgi` |
| 内容类型 | `application/json` |
| 身份验证 | 通过 Cookie 传递 JWT 令牌 |

## URL 结构

所有 CGI API 端点均遵循以下结构：

```text
http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>/<sub_resource>
```

例如，获取设备信息：

```text
http://192.168.42.1/cgi-bin/entry.cgi/system/device-info
```

部分端点不经过 CGI 基础路径，而是直接访问，例如串口、文件和存储中继 API：

```text
http://<DEVICE_IP>/api/v1/device/serial-port
http://<DEVICE_IP>/api/v1/file?path=/mnt/sdcard/test.mp4
http://<DEVICE_IP>/storage/relay/<relay_uuid>
```

## 文档概览

| 文档 | 内容 |
|---|---|
| 快速入门 | 从零开始登录并调用您的第一个 API |
| 身份验证 | 登录流程、令牌使用和密码修改 |
| 通用约定 | 响应格式、字段命名、错误代码 |
| API 参考 | 按功能组织的端点详细说明 |
| 错误代码 | 错误代码参考 |
| 常见问题 | 常见问题解答 |

## 问答

### 哪些端点需要 CGI 基础路径？

大多数端点使用 `http://<DEVICE_IP>/cgi-bin/entry.cgi/<api_category>/<resource>`。串口（`/api/v1/device/serial-port`）、基本文件（`/api/v1/file`）和存储中继（`/storage/relay/...`）端点使用不带 CGI 前缀的直接路径。除非明确标记为无需身份验证，否则所有端点仍需要包含令牌的 Cookie。

### 如果我从未调用过 API，该从哪里开始？

按照[您的第一次 API 调用](/cn/recamera_pro_api_quick_start/)登录并发出第一个请求，然后阅读[身份验证](/cn/recamera_pro_api_authentication)和[通用约定](/cn/recamera_pro_api_common_conventions)。

### 如何导出日志以获取支持

如果 API 调用失败且您无法确定原因，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过 Web 界面连接设置，或使用 `POST /system/ssh` 并传入 `{"bRunning": true}`），然后在设备上打包日志：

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

将日志压缩包、问题描述（您的操作 / 实际发生的情况 / 您期望的结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关收集日志的更多方法，请参阅[收集日志以获取支持](/cn/recamera_pro_qa/#收集日志以获取支持)。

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
