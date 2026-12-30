---
description: 在 reCamera Pro 上启用 RTSP 输出，并在 VLC 等外部播放器中观看视频流，或将其集成到 NVR 和视频管理系统中。
title: 在外部播放器中观看视频流（RTSP）
keywords:
  - reCamera
  - reCamera Pro
  - RTSP
  - 流媒体
  - VLC
  - NVR
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_rtsp
sku: 10003420
sidebar_position: 4
sidebar_label: '在外部播放器中观看 RTSP 视频流'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_rtsp/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 在外部播放器中观看视频流（RTSP）

Web 界面的 **Streaming Settings** 页面用于配置 reCamera Pro 的视频流输出方式，以便在第三方播放器（VLC、ffplay 等）中观看视频，或将摄像头集成到 NVR、视频管理系统或您自己的应用程序中。

## 1. 在设备上启用视频流

1. 登录 Web 界面并打开实时预览页面。
2. 前往右侧的 **Streaming Settings**。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_ZrIYeGVxqa.png" />

3. 配置以下项目：

| 参数 | 说明 |
|---|---|
| Stream Setting Switch | 启用或禁用当前视频流的输出 |
| Main Stream / Sub-Stream | 选择要配置的视频流 |
| Streaming Protocol | 流媒体协议，例如 RTSP |
| Authentication Type | 访问视频流所需的身份验证方式，例如无身份验证 |

4. 点击 **Apply Settings** 保存。

主码流和子码流分别配置，因此您可以将高清主码流发送到录像设备，同时将低码率子码流发送给远程观看者。

## 2. 获取视频流地址

{/* TODO(verify): document exactly where the RTSP URL (including port and stream path) is shown in the Web UI, and the default port/path for main stream and sub-stream */}

视频流地址基于设备 IP：`rtsp://<reCamera_IP>:<port>/<stream path>`。应用配置后，请在 Streaming Settings 页面查看各视频流的确切地址。

## 3. 在外部播放器中播放

**VLC**：Media → Open Network Stream → 粘贴 RTSP 地址 → Play。

**ffplay**（来自 FFmpeg）：

```bash
ffplay rtsp://<reCamera_IP>:<port>/<stream path>
```

如果您启用了非“无身份验证”的身份验证方式，请按播放器提示提供凭据。
{/* TODO(verify): confirm how credentials are passed in the RTSP URL / player dialog for each supported authentication type */}

**NVR / VMS**：使用相同地址将摄像头添加为 RTSP 设备；如果 NVR 管理多个通道，请选择子码流。

## 故障排除

- **播放器中没有画面** — 确认正在播放的视频流已开启 Stream Setting Switch，并且播放器与设备位于同一网络。
- **通过 Wi-Fi 播放时画面卡顿** — 切换到子码流，或在[基本设置](/cn/recamera_pro_image_quality/)中降低主码流码率。
- **视频流在浏览器预览中正常，但无法在外部播放** — 检查 Authentication Type 和网络访问控制设置（参见[网络、时间和访问控制](/cn/recamera_pro_device_info/)）。

## 相关页面

- [图像质量与低光照](/cn/recamera_pro_image_quality/)（各视频流的编码参数）
- [配置事件录像](/cn/recamera_pro_record_settings/)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
