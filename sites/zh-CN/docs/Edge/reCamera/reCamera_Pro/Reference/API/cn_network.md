---
description: 介绍网络的基本 API。
title: 网络
keywords:
  - 边缘 AI
  - reCamera Pro
  - API
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_api_network
sku: 10003420
sidebar_position: 6
last_update:
  date: 12/25/2026
  author: Sizhao zhou
createdAt: '2026-07-15'
updatedAt: '2026-09-21'
url: https://wiki.seeedstudio.com/cn/recamera_pro_api_network/
---

# 网络

## 端点概览

| 方法 | 路径 | 用途 |
|---|---|---|
| GET | `/network/lan` | 获取有线网络配置 |
| PUT | `/network/lan` | 设置有线网络配置 |
| GET | `/network/wlan` | 获取无线 IPv4 配置 |
| PUT | `/network/wlan` | 设置无线 IPv4 配置 |
| GET | `/network/wifi` | 获取当前 Wi-Fi 连接信息 |
| GET | `/network/wifi-status` | 查询 Wi-Fi 电源状态 |
| POST | `/network/wifi-status?power=on/off` | 切换 Wi-Fi 电源状态 |
| GET | `/network/wifi-list` | 扫描附近的 Wi-Fi 网络 |
| POST | `/network/wifi` | 连接 Wi-Fi |
| DELETE | `/network/wifi` | 断开或忘记 Wi-Fi |
| POST | `/network/wifi-internet` | 检查通过 Wi-Fi 访问互联网的连通性 |
| GET | `/web/setting` | 查询 HTTP API 设置 |
| POST | `/web/setting` | 配置 HTTP API 设置 |
| GET | `/ftp/setting` | 查询 FTP 服务设置 |
| POST | `/ftp/setting` | 配置 FTP 服务设置 |

## LAN 和 WLAN 配置

### 获取配置

```text
GET /network/lan
GET /network/wlan
```

响应：

```json
{
  "dIpv4": {
    "sV4Address": "192.168.7.200",
    "sV4Gateway": "192.168.6.2",
    "sV4Method": "static",
    "sV4Netmask": "255.255.254.0"
  },
  "dLink": {
    "bEnableMethod": true,
    "iPower": 1,
    "sAddress": "40:FD:F3:25:1A:8E",
    "sDNS1": "202.96.134.133",
    "sDNS2": "223.5.5.5",
    "sInterface": "wlan0",
    "sNicSpeed": "100baseT/Full"
  }
}
```

| 字段 | 说明 |
|---|---|
| `dIpv4.sV4Address` | IPv4 地址 |
| `dIpv4.sV4Gateway` | IPv4 网关 |
| `dIpv4.sV4Method` | IP 分配方式，`dhcp` 或 `static`（手动） |
| `dIpv4.sV4Netmask` | IPv4 子网掩码 |
| `dLink.sDNS1` / `dLink.sDNS2` | DNS 服务器 |
| `dLink.sAddress` | MAC 地址 |
| `dLink.sInterface` | 网络接口名称，例如 `eth0` 或 `wlan0` |
| `dLink.iPower` | 接口电源状态 |
| `dLink.sNicSpeed` | 链路速率，例如 `100baseT/Full` |
| `dLink.bEnableMethod` | 是否启用手动配置 |

### 设置配置

```text
PUT /network/lan
PUT /network/wlan
```

这些端点也接受 POST 请求。

请求体：

```json
{
  "dIpv4": {
    "sV4Address": "192.168.1.123",
    "sV4Gateway": "192.168.1.1",
    "sV4Method": "dhcp",
    "sV4Netmask": "255.255.255.0"
  },
  "dLink": {
    "sDNS1": "8.8.8.8",
    "sDNS2": "8.8.4.4",
    "bEnableMethod": true
  }
}
```

响应：

```json
{
  "code": 0,
  "message": "SUCCESS TO SET IP",
  "sExpectedIp": "192.168.8.123",
  "sDnsPending": true
}
```

| 字段 | 说明 |
|---|---|
| `sExpectedIp` | 切换到 DHCP 时的预期 IP 地址；手动（静态）配置时不存在此字段 |
| `sDnsPending` | `true` 表示 DNS 尚未分配；请等待后再次查询 |

## 当前 Wi-Fi 信息

```text
GET /network/wifi
```

响应结构与 LAN/WLAN 配置相同。

## Wi-Fi 电源

### 查询 Wi-Fi 电源状态

```text
GET /network/wifi-status
```

响应：

```json
{
  "iPower": 1,
  "iId": 1,
  "sType": "wifi"
}
```

| 字段 | 说明 |
|---|---|
| `iPower` | Wi-Fi 电源状态，`1` 表示开启，`0` 表示关闭 |
| `iId` | 接口 ID |
| `sType` | 接口类型 |

### 切换 Wi-Fi 电源状态

```text
POST /network/wifi-status?power=on
POST /network/wifi-status?power=off
```

| 参数 | 值 | 说明 |
|---|---|---|
| `power` | `on`, `off` | 开启或关闭 Wi-Fi |

## Wi-Fi 扫描与连接

### 扫描 Wi-Fi 列表

```text
GET /network/wifi-list
```

响应：

```json
[
  {
    "sBssid": "58:b4:bb:93:b8:e3",
    "sSsid": "SEEED-MKT",
    "iFrequency": 5180,
    "iRssi": -44,
    "sFlags": "[WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]",
    "sConnected": true,
    "sReserved": true
  }
]
```

| 字段 | 说明 |
|---|---|
| `sBssid` | Wi-Fi BSSID，用作连接的唯一标识符 |
| `sSsid` | Wi-Fi 网络名称 |
| `iFrequency` | 频率信道 |
| `iRssi` | 信号强度 |
| `sFlags` | 安全类型 |
| `sConnected` | 当前是否已连接 |
| `sReserved` | 是否已保存密码 |

### 连接 Wi-Fi

```text
POST /network/wifi
```

请求体：

```json
{
  "sSsid": "58:b4:bb:93:b8:e3",
  "sPassword": "your_wifi_password"
}
```

| 字段 | 说明 |
|---|---|
| `sSsid` | Wi-Fi 唯一标识符；使用 `/network/wifi-list` 中的 `sBssid` 值 |
| `sPassword` | Wi-Fi 密码 |

响应：

```json
{
  "code": 0,
  "message": ""
}
```

### 断开或忘记 Wi-Fi

```text
DELETE /network/wifi?disconnect=<ssid>
DELETE /network/wifi?Ignore=<ssid>
```

| 参数 | 说明 |
|---|---|
| `disconnect` | 断开指定的 Wi-Fi |
| `Ignore` | 忘记指定的 Wi-Fi |

响应：

```json
{
  "code": 0,
  "message": "",
  "status": 0
}
```

| `status` | 说明 |
|---:|---|
| `0` | 成功 |
| `-1` | 超时 |
| `-2` | 密码错误 |

## Wi-Fi 互联网连通性

检查设备能否通过当前 Wi-Fi 连接访问互联网：

```text
POST /network/wifi-internet
```

响应：

```json
{
  "code": 0,
  "iAgeSec": 0,
  "sDetail": "223.5.5.5:53",
  "sState": "reachable"
}
```

| 字段 | 说明 |
|---|---|
| `iAgeSec` | 连通性结果的距今时间，单位为秒 |
| `sDetail` | 探测详情，例如检查时使用的 DNS 服务器 |
| `sState` | 连通性状态，例如 `reachable` |

## HTTP API 设置

### 查询设置

```text
GET /web/setting
```

响应：

```json
{
  "sEnable": true,
  "sApiKey": "M8RZVF3hXrVDk*%2%LlN*^7nuCRHPiIT"
}
```

| 字段 | 说明 |
|---|---|
| `sEnable` | 是否启用 HTTP API |
| `sApiKey` | API 密钥 |

### 配置设置

```text
POST /web/setting
```

请求体：

```json
{
  "sEnable": true,
  "sApiKey": "your_api_key"
}
```

## FTP 服务设置

### 查询设置

```text
GET /ftp/setting
```

响应：

```json
{
  "sEnable": false,
  "sFtpPassword": "Seeed123.",
  "sFtpPort": "21",
  "sFtpUser": "ftpuser"
}
```

| 字段 | 说明 |
|---|---|
| `sEnable` | 是否启用 FTP 服务 |
| `sFtpPort` | FTP 端口 |
| `sFtpUser` | FTP 用户名 |
| `sFtpPassword` | FTP 密码 |

### 配置设置

```text
POST /ftp/setting
```

请求体：

```json
{
  "sEnable": true,
  "sFtpPort": "21",
  "sFtpUser": "ftpuser",
  "sFtpPassword": "StrongPassword123!"
}
```


## 组播

```text
GET /network/muticast
```

:::note
此端点列在设备 API 表中。如果当前固件不支持该端点，设备可能返回 404 或 API 未找到的响应。
:::

错误代码：

| 代码 | 说明 |
|---:|---|
| `10001` | FTP 密码过弱 |
| `10004` | FTP 端口超出范围 |
| `10005` | FTP 端口已被占用 |

## 常见问题

### 更改网络设置后无法访问设备，该怎么办？

IP 地址可能已更改。切换到 DHCP 时，请检查响应中的 `sExpectedIp`，等待 `sDnsPending` 状态清除，然后通过新地址查询 `GET /network/lan` 或 `GET /network/wifi`。如果无法找到设备，请通过直接网络连接或默认 AP 地址 `192.168.42.1` 恢复访问。

### Wi-Fi 已连接但无法访问互联网，如何检查？

调用 `POST /network/wifi-internet` 并检查 `sState`。如果其值不是 `reachable`，请检查上游路由器、DNS 设置（`dLink.sDNS1` / `sDNS2`）和信号强度（`/network/wifi-list` 中的 `iRssi`）。

### 如何导出日志以获取支持

如果网络问题持续存在，请收集设备日志并发送给技术支持：

1. 确保已启用 SSH（通过 Web 界面连接设置，或使用 `{"bRunning": true}` 调用 `POST /system/ssh`），然后在设备上打包日志：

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

将日志压缩包、问题描述（您执行了什么操作 / 发生了什么 / 您期望的结果）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关更多日志收集方法，请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)。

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