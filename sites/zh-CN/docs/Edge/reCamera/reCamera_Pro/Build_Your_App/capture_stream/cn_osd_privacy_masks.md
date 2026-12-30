---
description: 在 reCamera Pro 的视频上叠加通道名称、日期、时间和序列号（OSD），并使用隐私遮罩隐藏敏感区域。
title: OSD 叠加与隐私遮罩
keywords:
  - reCamera
  - reCamera Pro
  - OSD
  - 隐私遮罩
  - 图像遮罩
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_osd_masks
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_osd_masks/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# OSD 叠加与隐私遮罩

这两项功能均可在 Web 界面的实时预览页面中配置：**OSD Settings** 用于在视频上叠加文本，**Image Masking** 用于隐藏敏感区域。

## OSD 设置

**OSD（屏幕显示）**可在视频画面上叠加通道名称、日期和时间以及设备序列号等信息，便于监控、回放查看和识别设备。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_bdTuIGi3cp.jpg" />

| 配置项 | 说明 |
|---|---|
| Font Size | OSD 文本大小 |
| Font Color | OSD 文本颜色 |
| Color Mode | OSD 颜色模式，支持自定义颜色 |
| Channel Name Overlay | 在屏幕上显示通道名称 |
| Channel Name | 自定义通道名称，例如 Camera 01 |
| Channel Name Coordinates | 通道名称在屏幕上的显示位置 |
| Date and Time Overlay | 在屏幕上显示日期和时间 |
| Date Format | 日期显示格式 |
| Time Format | 时间显示格式，例如 24 小时制 |
| Show Weekday | 是否显示星期 |
| Date and Time Coordinates | 日期和时间在屏幕上的显示位置 |
| Serial Number Overlay | 是否显示设备序列号 |

OSD 位置使用相对坐标，因此可以将文本放置在布局允许的任意位置，也可以直接在预览中**拖动文本**到所需位置。

配置完成后，点击 **Save Settings** 应用 OSD 参数。

## 图像遮罩（隐私遮罩）

**Image Masking** 用于配置隐私遮罩区域，遮挡画面中的敏感部分，确保隐私信息不会出现在实时预览、录像或视频流中。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_wj02u6saTl.jpg" />

可以手动添加遮罩，也可以让 Web 界面自动绘制。添加后保存设置，效果会立即显示在预览中。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_NtmxY1TDqE.png" />

典型应用场景：

- 遮挡办公区域中的敏感信息
- 遮挡住宅、门牌号和屏幕等隐私区域
- 满足公共或共享空间的视频隐私保护要求

## 验证结果

保存后，请检查图像可能出现的两个位置：

1. **实时预览**——确认 OSD 文本清晰可读，且遮罩在当前分辨率下完全覆盖目标区域。
2. **录像和视频流**——拍摄一张照片、录制一段短视频，并在启用 RTSP 视频流时观看该视频流，确认叠加内容和遮罩已嵌入输出画面，而不只是显示在浏览器中。

{/* TODO(verify): confirm whether privacy masks and OSD apply identically to snapshots, event recordings, and RTSP output on production firmware, and whether masks affect AI detection in masked areas */}

## 相关页面

- [预览、拍照和手动录像](/cn/recamera_pro_live_preview/)
- [图像质量与低光照](/cn/recamera_pro_image_quality/)
- [配置检测：类别、阈值和速率](/cn/recamera_pro_ai_inference/)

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
