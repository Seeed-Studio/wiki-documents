---
description: reCamera Pro 内置 Web UI 的字段级索引，涵盖各页面、关键设置及完整指南的位置。
title: Web UI 参考
keywords:
  - reCamera
  - reCamera Pro
  - Web UI
  - 实时预览
  - AI 推理
  - 录像设置
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_webui_reference
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_webui_reference/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# Web UI 参考

reCamera Pro 内置 Web UI。将设备连接到网络，在浏览器中打开其 IP 地址并登录（默认凭据：`root` / `recamera`——部署前请修改，参见[网络、时间和访问](/cn/recamera_pro_device_info/)）。

本页面是字段级索引：列出各 Web UI 模块中可配置的关键设置，并链接到说明何时以及如何使用这些设置的操作指南。

## 模块概览

| Web UI 模块 | 功能 | 完整指南 |
| --- | --- | --- |
| Live Preview | 实时视频、拍照、录像、主码流与子码流切换 | [预览、拍照和录像](/cn/recamera_pro_live_preview/) |
| Basic / Display Settings | 分辨率、编码、帧率、GOP、码率；翻转、旋转、日夜切换、图像调节 | [图像质量和低光照](/cn/recamera_pro_image_quality/) |
| OSD Settings | 通道名称、日期和时间、序列号叠加 | [OSD 和隐私遮罩](/cn/recamera_pro_osd_masks/) |
| Image Masking | 对敏感区域进行隐私遮挡 | [OSD 和隐私遮罩](/cn/recamera_pro_osd_masks/) |
| Streaming Settings | 为第三方平台和网络视频录像机提供 RTSP 视频流 | [通过 RTSP 传输视频流](/cn/recamera_pro_rtsp/) |
| AI Inference | 模型管理、上传、配置、推理控制、监控和输出 | [配置检测](/cn/recamera_pro_ai_inference/) |
| Record Settings | 触发规则（AI / 定时 / GPIO / 串口 / HTTPS / 循环 / 声音）、存储、文件预览 | [配置事件录像](/cn/recamera_pro_record_settings/) |
| Device Info | 系统信息、时间、网络（WiFi）、连接设置（SSH/HTTP/波特率）、固件、配置导出和导入 | [网络、时间和访问](/cn/recamera_pro_device_info/) |
| Terminal | 实时系统日志和浏览器终端控制台 | [终端、SSH 和调试 UART](/cn/recamera_pro_terminal/) |

## Live Preview

页面左侧显示实时视频预览，右侧显示配置面板。

- **Start/Stop Playback** — 在浏览器中播放当前摄像头画面
- **Main Stream / Sub-Stream** — 主码流用于高清预览、存储和 AI 分析；子码流用于低带宽或多通道观看
- **Take Photo / Record Video** — 从当前画面中拍摄照片或录制视频片段
- **Volume / Connection status** — 播放音量和实时连接状态；设备断开连接或视频流异常时会显示故障提示

## Basic Settings（视频编码）

分别配置主码流和子码流；点击 **Save Video Settings** 应用设置，点击 **Reset** 恢复设置。

| 参数 | 说明 |
| --- | --- |
| Resolution | 视频输出分辨率，例如 1920×1080（1080P） |
| Encoding Format | 视频编解码格式，例如 H.264 |
| Frame Rate (FPS) | 视频帧率，例如 30 FPS |
| GOP | 关键帧间隔 |
| Bitrate Control Mode | 例如 VBR（可变码率） |
| Max Bitrate | 最大码率，单位为 Kbps |
| Bitrate Quality | 编码质量等级 |

可在此启用或禁用音频采集和音频存储（**Audio Settings** / **Audio Storage Settings**）。

## Display Settings

| 分组 | 参数 |
| --- | --- |
| Orientation | Flip、Rotate（例如 0°）、Video Standard（例如 PAL 50Hz） |
| Day/Night | Switch Mode（例如自动）、Switch Threshold Sensitivity、Switch Hysteresis Time |
| Image tuning | Brightness、Contrast、Saturation、Sharpness、Hue、Exposure Mode、Gain Mode（基于配置方案） |

## OSD Settings

在视频画面上显示的叠加内容。坐标为相对位置，也可以直接拖动调整。

| 配置项 | 说明 |
| --- | --- |
| Font Size / Font Color / Color Mode | OSD 文本外观，支持自定义颜色 |
| Channel Name Overlay / Name / Coordinates | 例如“摄像头 01”，可在屏幕上定位 |
| Date and Time Overlay / Date Format / Time Format / Show Weekday / Coordinates | 时间叠加选项 |
| Serial Number Overlay | 显示或隐藏设备序列号 |

## Image Masking

手动或自动绘制隐私遮罩，以遮挡预览、录像和视频流中的敏感区域（办公室、住宅、门牌号、屏幕）。遮罩保存后立即生效。

## Streaming Settings

分别为每个码流（主码流/子码流）配置：

| 参数 | 说明 |
| --- | --- |
| Stream Setting Switch | 启用或禁用当前码流的推流功能 |
| Streaming Protocol | 例如 RTSP |
| Authentication Type | 例如无身份验证 |
| Apply Settings | 保存并应用配置 |

配置完成后，第三方客户端、平台或网络视频录像机可从流地址拉取视频画面。

## AI Inference

| 子模块 | 关键字段 |
| --- | --- |
| Model Management | Model File、Model Name、Framework（例如 RKNN）、Algorithm（例如 YOLO、nanodet）、Type（例如检测）、Version、Size、Operations（Configure / Delete） |
| Upload Model | 拖放或通过文件选择器选择 RKNN 模型文件 |
| SenseCraft Model Conversion | 入口 **View SenseCraft Models**；将 ONNX 转换为 RKNN（量化数据集可选） |
| Model Configuration | Model Name、Framework、Version、Type、Algorithm、Author、Description、Detection Categories（手动输入或导入 TXT）、Post-processing（IOU、Confidence、max_obj） |
| Inference Configuration | Inference Enable、Running Model、Inference Frequency (FPS)、Inference Status、Real-time Inference FPS |
| Real-time Monitoring | 日志字段：时间戳、task_type、class_id、class_name、score、bbox、detection_count；可禁用、暂停或清除 |
| Inference Output | 输出模板、任务类型和输出方式：HTTP、MQTT 或 UART |

字段详情和操作流程：[配置检测](/cn/recamera_pro_ai_inference/)。输出集成：[HTTP/UART](/cn/recamera_pro_http_uart/)、[MQTT](/cn/recamera_pro_mqtt/)。

## Record Settings

| 子模块 | 关键字段 |
| --- | --- |
| Recording Configuration | 录像格式、触发规则、计划 |
| Trigger Methods | AI Inference Trigger（类别、置信度范围、触发区域）、Scheduled Trigger（间隔）、GPIO Trigger（引脚、状态、信号、消抖）、Serial Trigger（端口、命令）、HTTPS Trigger（触发 URL）、Loop Trigger（连续）、Sound Event Trigger（Sound Lab 模型和声音类别） |
| Schedule Management | 录像规则的生效时段 |
| Storage Management | 查看和管理设备存储空间 |
| File Preview | 浏览已录制的视频文件 |

分步指南：[配置事件录像](/cn/recamera_pro_record_settings/)和[查找录像和存储](/cn/recamera_pro_storage/)。

## Device Info

| 子模块 | 关键字段 |
| --- | --- |
| Basic Information | 硬件和软件版本、系统资源使用情况 |
| Time Settings | 系统时间 |
| Network Settings | WiFi 状态；各已连接网络的详细信息 |
| Connection Settings | 启用 SSH 远程连接、HTTP 设置、串口波特率 |
| System Settings | 固件版本和更新、重启、修改密码、恢复出厂设置 |
| Export/Import Configuration | 导出会下载设置文件（tar）；导入会加载该文件并在重启后应用 |

详情：[网络、时间和访问](/cn/recamera_pro_device_info/)、[固件更新和恢复](/cn/recamera_pro_firmware_update/)、[备份和还原](/cn/recamera_pro_backup_restore/)。

## Terminal

- **System Log** — 实时运行日志；可按级别或关键词筛选、清除日志，或下载日志文件用于分析和技术支持
- **Terminal console** — 无需 SSH 工具即可从浏览器登录设备命令行（默认凭据为 `root` / `recamera`）

详情：[终端、SSH 和调试 UART](/cn/recamera_pro_terminal/)；为技术支持收集日志：[收集日志](/cn/recamera_pro_qa/#为支持收集日志)。

<!-- TODO(verify): 根据当前版本确认默认 Web UI 登录凭据和固件出厂默认设置；确认出厂固件界面中的确切模块名称。 -->


## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
