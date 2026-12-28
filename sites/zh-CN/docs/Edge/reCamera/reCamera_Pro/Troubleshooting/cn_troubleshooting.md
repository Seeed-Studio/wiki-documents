---
description: 按症状整理的 reCamera Pro 常见问题及解决方案，涵盖 Wi-Fi 错误、视频预览失败、FP16 模型导致系统卡死、USB 网络连接和恢复出厂设置。
title: 按症状排查问题
keywords:
  - reCamera
  - reCamera Pro
  - FAQ
  - 故障排查
  - FP16
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_faqs
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/18/2026
  author: Sizhaozhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_faqs/
createdAt: '2026-09-21'
updatedAt: '2026-09-21'
---

# 按症状排查问题

本页面根据**您遇到的现象**对 reCamera Pro 常见问题进行分类，方便您直接找到解决方法。如果以下情况均不匹配，请[收集日志](/cn/recamera_pro_collect_logs/)并发送给技术支持。

| 症状 | 章节 |
| --- | --- |
| WebUI 反复显示 Wi-Fi 错误 / 无法预览 | [1. Wi-Fi 错误且无法预览](#1-Wi-Fi-错误且无法预览) |
| 上传 FP16 模型导致 WebUI 卡死 | [2. 上传 FP16 模型导致 WebUI 卡死](#2-FP16-模型上传导致-WebUI-卡死) |
| Windows 无法通过 USB 访问 `192.168.42.1` | [3. Windows USB 连接失败](#3-Windows-USB-连接失败) |
| macOS 无法通过 USB 访问 `192.168.42.1` | [4. macOS USB 连接失败](#4-macOS-USB-连接失败) |
| 插入 USB 后无法访问互联网 | [5. 主机通过 USB 连接后无法访问互联网](#5-主机通过-USB-连接后无法访问互联网) |
| 设备需要完全重置 | [6. 恢复出厂设置](#6-恢复出厂设置) |

---

## 1. Wi-Fi 错误且无法预览

**症状**：WebUI 反复提示 Wi-Fi 连接错误，无法显示实时预览。

**解决方法**：

- 检查设备供电是否正常，供电不稳定是最常见的原因。
- 如果通过 Type-C 接口供电，请确保适配器支持 **PD 协议**。
- 为确保稳定运行，请使用原厂提供的直流电源线（12 V，3 A）。
- 解决供电问题后，在 **Device Info → Network Settings** 中检查 Wi-Fi 连接，并确认绿色 LED 常亮，然后重新打开预览。

## 2. 上传 FP16 模型导致 WebUI 卡死

**症状**：在固件 **V1.1.1 及更早版本**上，上传 FP16 精度模型会导致系统主进程卡死，WebUI 无响应。

:::note 术语说明
此问题涉及 **FP16**（16 位浮点）模型量化。部分旧文档使用了缩写“FB16”，两者指的是同一种量化格式。
:::

**解决方法**：选择可用的方法：

### 方案 A：恢复出厂设置

**按住设备侧面的按钮 15 秒**，恢复出厂设置。设备将以全新配置重启，导致问题的模型也会被移除。完整的重置流程请参阅[固件更新与恢复](/cn/recamera_pro_firmware_update/)。

### 方案 B：通过 SSH 编辑配置文件

1. 通过 USB 连接设备，并通过 SSH 登录。
2. 打开 `/userdata/config/rkipc.ini` 进行编辑。
3. 在 `[rc_model.0]` 部分，将 `model` 字段改为 `yolox_s.rknn`。
4. 保存并重启设备。

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

## 3. Windows USB 连接失败

**症状**：连接 Type-C 线缆后，Windows 浏览器无法加载 `http://192.168.42.1`。

**解决方法**：通常是 Windows 虚拟网络适配器未自动获取 IP 地址。

1. 打开 **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings**。
2. 找到名称类似 `Remote NDIS based Internet Sharing Device` 或与 reCamera 相关的适配器（拔下并重新插入线缆，观察哪个适配器消失后又重新出现，即为 reCamera Pro 接口）。
3. 右键点击 → **Properties**。
4. 双击 **Internet Protocol Version 4 (TCP/IPv4)**。
5. 选择 **Obtain an IP address automatically** 和 **Obtain DNS server address automatically**。
6. 点击 OK，然后再次尝试访问 `http://192.168.42.1`。

<video
  src="https://raw.githubusercontent.com/6zsz6/seeed_wiki_video/main/reCamera-Pro-network_config.mp4"
  controls
  width="100%"
  preload="metadata">
  您的浏览器不支持播放此视频。
</video>

## 4. macOS USB 连接失败

**症状**：通过 USB 将 reCamera Pro 连接到 Mac 后，浏览器无法加载 `http://192.168.42.1`。

**解决方法**：通常是 macOS 未为 reCamera Pro USB 网络服务分配可用的 IP 地址。请在 `192.168.42.x` 子网上手动分配地址。

1. 使用支持数据传输的 USB-C 线缆将 reCamera Pro 连接到 Mac。如果 macOS 询问是否允许配件连接，请解锁 Mac 并点击 **Allow**。
2. 打开 **Apple menu → System Settings → Network**。在较旧版本的 macOS 上，打开 **System Preferences → Network**。
3. 在网络服务列表中选择 **reCamera Pro**。如果名称不同，请拔下并重新连接 USB 线缆，找出摄像头连接时出现的服务。
4. 在较新版本的 macOS 上，点击 **Details → TCP/IP**。如果网络面板中已显示 **Configure IPv4**，请直接在那里修改。将 **Configure IPv4** 设置为 **Using DHCP with manual address**，然后在 **IP Address** 中输入 `192.168.42.2`。点击 **OK** 或 **Apply**。
5. 在浏览器中打开 `http://192.168.42.1`，请明确输入 `http://` 前缀，否则浏览器可能会将请求升级为 `https://`，导致访问失败。如果出现 reCamera Pro 系统登录页面，即表示 USB 连接正常。

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**如果登录页面仍无法打开：**

- **首先检查连通性。**在终端中运行 `ping 192.168.42.1`。如果 ping 成功但页面无法加载，问题出在浏览器；如果 ping 失败，问题出在网络配置。
- **找不到 reCamera Pro 网络服务。**将摄像头重新直接连接到 Mac，并尝试其他 USB 端口或确认可用的数据线。打开 Apple 菜单时按住 **Option**，选择 **System Information**，然后检查 **Hardware → USB**，查看 macOS 是否检测到摄像头。
- **服务显示“Not Connected”或自分配 IP（`169.254.x.x`）。**在 **TCP/IP** 面板中点击 **Renew DHCP Lease**，或禁用后重新启用 reCamera Pro 网络服务。

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

## 5. 主机通过 USB 连接后无法访问互联网

**症状**：通过 USB 将 reCamera 连接到计算机后，主机无法访问互联网。

这是因为 USB 网络适配器在操作系统路由表中具有更高优先级。解决方法请参阅[网络连接故障排查图](https://wiki.seeedstudio.com/cn/recamera_network_connection/#计算机网络错误)。

## 6. 恢复出厂设置

如果以上情况均不适用且设备仍然运行异常，请恢复出厂设置：

- **硬件**：按住侧面按钮**约 15 秒**，直到听到提示音。等待绿色 LED 持续常亮。
- **WebUI**：**Device Info → System Settings → Factory Reset**。

有关哪些内容会保留、哪些内容会被清除，请参阅[固件更新与恢复](/cn/recamera_pro_firmware_update/)。

## 其他问题

- RTSP、录像或存储问题 → [事件录像配置](/cn/recamera_pro_record_settings/)和[查找录像与存储](/cn/recamera_pro_storage/)。
- 模型转换或推理问题 → [AI 推理配置](/cn/recamera_pro_ai_inference/)；自定义模型请参阅[选择模型部署路径](/cn/recamera_pro_model_path/)。
- API 调用失败 → [API 故障排查](/cn/recamera_pro_api_faq/)（B4 / T3 占位符）。
- 其他问题 → [收集日志](/cn/recamera_pro_collect_logs/)，然后将日志包、问题描述（您的操作 / 实际发生的情况 / 预期结果）以及硬件和固件版本通过电子邮件发送至 **techsupport@seeed.io**。

{/* TODO(verify): cross-reference RTSP/recording/storage and API troubleshooting issues from real support tickets once T3 (api_troubleshooting.md) lands. */}

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
