---
description: 配置主码流和子码流编码，调整亮度、曝光和日夜切换，以便在 reCamera Pro 上获得可用的低光图像。
title: 图像质量与低光成像
keywords:
  - reCamera
  - reCamera Pro
  - 图像质量
  - 低光
  - 曝光
  - 日夜
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_image_quality
sku: 10003420
sidebar_position: 2
sidebar_label: '调整图像质量并测试低光成像'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_image_quality/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 图像质量与低光成像

使用 Web 界面调整 reCamera Pro 的视频编码方式和图像效果，包括低光及日夜模式的表现。所有设置均位于实时预览页面：左侧是预览窗口，右侧是配置区域。

## 基本设置：视频编码

在 **Basic Settings** 中，您可以分别配置主码流和子码流的编码参数。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_5SsPulbjjc.jpg" />

| 参数 | 说明 |
|---|---|
| 分辨率 | 视频输出分辨率，例如 1920×1080（1080P） |
| 编码格式 | 视频编解码格式，例如 H.264 |
| 帧率（FPS） | 视频帧率，例如 30 FPS |
| GOP | 关键帧间隔，即生成关键帧的频率 |
| 码率控制模式 | 码率控制方法，例如 VBR（可变码率） |
| 最大码率 | 视频流的最大码率，单位为 Kbps |
| 码率质量 | 编码质量等级 |

根据使用场景选择要配置的码流：

- **主码流** — 用于高清预览、视频存储和 AI 分析。
- **子码流** — 用于低带宽预览、远程观看或多通道访问。

更改后，点击 **Save Video Settings** 以应用设置。点击 **Reset** 可恢复或重新输入参数。

页面还提供 **Audio Settings** 和 **Audio Storage Settings** 开关，您可以根据需要启用或禁用音频采集和音频存储。

## 显示设置：方向和日夜模式

**Display Settings** 用于调整摄像头的图像呈现方式。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_B1NHc7CXGa.jpg" />

| 参数 | 说明 |
|---|---|
| 翻转 | 镜像或翻转图像，以匹配安装方向 |
| 旋转 | 旋转角度，例如 0° |
| 视频制式 | 视频制式，例如 PAL（50HZ） |

日夜切换也在同一页面配置：

| 参数 | 说明 |
|---|---|
| 切换模式 | 日夜模式的切换方式，例如自动切换 |
| 切换阈值灵敏度 | 触发切换的光照强度灵敏度 |
| 切换滞后时间 | 切换回原模式前的延迟时间，用于避免频繁切换 |

## 低光图像调整

在基本图像调整区域，您可以选择配置方案并调整：

- 亮度
- 对比度
- 饱和度
- 锐度
- 色调
- 曝光模式
- 增益模式

实用低光设置建议：

1. 设置 **Exposure Mode**，使摄像头能够在昏暗场景中延长曝光时间；注意观察运动物体是否出现运动模糊。
2. 仅按需提高 **Gain** — 高增益会增加噪声，也会降低 AI 检测精度。
3. 对于全天候运行的设备，使用**自动**日夜切换，并设置适中的阈值和足够长的滞后时间。
4. 在实际场景的光照条件下（室内、室外、逆光、夜间）重新检查图像，而不是仅凭默认测试场景判断。

{/* TODO(verify): add a 0.3 lux sample frame (no fill light) captured on production firmware, and confirm recommended exposure/gain values and minimum firmware version for low-light scenes */}

更改后，点击 **Save Display Settings** / **Save Configuration** 以应用设置。

## 相关页面

- [预览、抓拍和手动录像](/cn/recamera_pro_live_preview/)
- [配置检测：类别、阈值和速率](/cn/recamera_pro_ai_inference/)
- [在外部播放器中观看视频流（RTSP）](/cn/recamera_pro_rtsp/)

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
