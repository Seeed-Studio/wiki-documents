---
description: 配置 reCamera Pro 在日常运行中与网络相关的行为，包括系统时间、SSH/HTTP 访问、串口波特率和管理员密码。
title: 网络、时间和访问控制
keywords:
  - reCamera
  - reCamera Pro
  - 网络设置
  - SSH
  - 时间设置
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_device_info
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_device_info/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 网络、时间和访问控制

Web 界面的 **Device Info** 区域包含决定已部署的 reCamera Pro 在网络中如何运行的设置：设备时钟、开放的远程访问服务以及允许登录的用户。首次连接 Wi-Fi 的方法请参阅[通过 Wi-Fi 访问设备](/cn/recamera_pro_wifi_access/)；本页面介绍设备接入网络后的**长期配置**。

Device Info 还会显示硬件和软件版本以及资源使用情况，请参阅页面底部的[基本信息](#基本信息)。有关 System Settings 中的其他项目，请参阅[备份与恢复](/cn/recamera_pro_backup_restore/)和[固件更新与恢复](/cn/recamera_pro_firmware_update/)。

## 时间设置

系统时间决定录制计划、文件时间戳和日志条目的时间。在 **Device Info → Time Settings** 中进行设置。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_F3jLNlVu0W.png" />

- 每次重启后，以及将设备移至无法访问互联网的网络后，请检查时钟。
- 如果计划任务或录制目录对应的时间不正确，请先检查时间——时钟错误是最常见的原因。

{/* TODO(verify): document whether the device syncs time via NTP automatically when connected to the Internet, which NTP servers/regions are used, and how time behaves after reboot without network. */}

## 网络设置（长期）

**Device Info → Network Settings** 显示 Wi-Fi 模块状态、已连接的网络和详细网络信息（点击已连接网络旁边的感叹号可查看 IP/MAC 详情）。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_GJspvgAFdl.png" />
<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png" />

对于长期安装：

- 在路由器上为设备的 MAC 地址预留固定 IP（DHCP 地址预留），或在资产清单中记录分配的地址。
- 将设备置于仅允许指定客户端访问 Web 界面和开放服务的网段中。

## 连接设置：SSH、HTTP、串口

**Device Info → Connection Settings** 用于控制连接设备的方式：

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZH9JMcsCen.png" />

| 设置 | 作用 | 部署建议 |
| --- | --- | --- |
| SSH 远程连接 | 启用或禁用对系统的 SSH 访问 | 开发和维护时启用；对于不需要 Shell 访问的生产设备，请禁用 |
| HTTP 设置 | 配置设备的 HTTP 服务 | 将访问范围限制在可信网络内 |
| 串口波特率 | 设置串口的波特率 | 必须与集成的外部控制器或 MCU 匹配 |

:::caution 访问设置的更改会立即生效
禁用 SSH 或更改 HTTP 设置可能导致当前远程会话无法访问设备。更改连接设置时，请确保 Web 界面或 `192.168.42.1` 处的 USB 直连可用，以便作为备用访问方式。
:::

{/* TODO(verify): confirm exact HTTP settings fields exposed in Connection Settings on current firmware (port, enable switch, TLS) and document them here. */}

## 密码管理

管理员密码在 **Device Info → System Settings** 中更改。登录 Web 界面使用的用户名为 `admin`；新设备的初始密码为 `recamera`（首次登录时会提示设置新密码）。

- **部署前请更改默认密码**——否则，任何知道默认密码的人都可以访问 Web 界面；[网页终端](/cn/recamera_pro_terminal/)和 SSH 的 root 登录（默认为 `root` / `recamera`）共享设备的凭据状态。
- 更改密码会影响 Web 界面登录；请记录新密码的存放位置。

{/* TODO(verify): confirm the exact relationship between the Web UI admin password, the root SSH/terminal password, and whether changing one changes the other, on current firmware. */}

## 基本信息

**Device Info → Basic Information** 显示硬件和软件版本以及实时系统资源使用情况——这些是技术支持人员首先会询问的信息。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

[更新固件](/cn/recamera_pro_firmware_update/)或[收集日志以供技术支持使用](/cn/recamera_pro_qa/#收集日志以供技术支持使用)时，请提供此页面上的固件版本。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
