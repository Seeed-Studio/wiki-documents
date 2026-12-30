---
description: 在您自己的 reCamera Pro 应用中开发摄像头采集、音频采集与播放、RKNN 推理和 RTSP 流媒体管线。
title: 摄像头、音频与推理开发
keywords:
  - reCamera
  - reCamera Pro
  - RV1126B
  - GStreamer
  - RKNN
  - ALSA
  - RTSP
  - 边缘 AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_media_dev
sku: 10003420
sidebar_position: 4
sidebar_label: '使用摄像头、音频与推理'
last_update:
  date: '2026-12-28'
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_media_dev/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# 摄像头、音频与推理开发

本页面介绍原生 reCamera Pro 应用的基本组成部分：使用 GStreamer 采集摄像头画面、使用 ALSA 采集和播放音频、RKNN 推理以及 RTSP 视频输出。此处的所有信息均来自可在设备上运行的项目，大多数示例来自[视觉唤醒与离线语音识别](/cn/recamera_pro_visual_wake_stt/)应用。

有关环境设置和部署，请参阅 [SDK 与最小应用](/cn/recamera_pro_sdk_setup/)。

## 参考管线

完整的设备端 AI 应用会将以下阶段串联起来。这是视觉唤醒项目的实际管线：

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

开发自己的应用时，关键在于：摄像头帧通过 GStreamer 传输，每一帧（或其缩小后的副本）被送入一个或多个 RKNN 模型，应用逻辑再使用模型输出。只有当应用逻辑发出请求时才会开始采集音频，应用不会持续录音。

## 摄像头采集

- 摄像头设备：`/dev/video13`，由 GStreamer（`v4l2src`）读取
- 默认采集格式：`1920x1080`，最高 30 帧/秒；实际处理速率取决于推理时间
- 可运行项目使用的固件 GStreamer 元素：`appsrc`、`videoconvert`、`jpegenc`、`rtpjpegpay`

在应用中通过 GStreamer 管线采集帧，然后严格按照模型要求进行预处理。

:::warning
不要将摄像头的 NV12 字节数据直接输入 RGB 或 BGR 模型。管线或应用必须执行模型所需的 NV12 到 RGB/BGR 转换和归一化；颜色通道顺序或归一化不匹配会导致颜色和推理结果错误。
:::

## 音频采集与播放

### 麦克风输入

固件为应用提供了专用的 PCM 音频设备：

- 设备名称：`ai_asr` — 16 kHz、S16_LE、四通道；通常选择通道 0
- 使用 `ai_asr` 可避免与占用 `hw:0,0` 的厂商进程争用资源

直接在设备上录制一段测试音频，以验证音频输入路径：

```bash
arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav
```

### 扬声器输出

板载扬声器通过标准 Linux ALSA 接口驱动。使用以下命令播放 WAV 文件：

```bash
aplay test.wav
```

`aplay` 是 ALSA PCM 播放器：它只能播放 PCM/WAV 数据，无法解码 MP3。如有需要，请先进行转换：

```bash
ffmpeg -i test.mp3 test.wav
```

有关音量控制和设备列表（`aplay -l`、`amixer`），请参阅[播放音频和控制音量](/cn/recamera_pro_speaker_usage/)。

{/* TODO(verify): document how the vendor audio service coexists with user applications — which processes hold hw:0,0, how to release audio/camera resources safely, and how to restore vendor services after stopping them */}

## RKNN 推理

- 原生 C/C++ 应用使用 **RKNN Runtime C API**；此工作流程不使用 `rknn-toolkit-lite2`
- 工具包和运行时版本：**RKNN-Toolkit2 2.3.2 / RKNN Runtime 2.3.2**，目标平台为 `rv1126b`
- 链接与开发板兼容的 RKNN Runtime，并使用设备上已安装的运行时；应用不应替换它
- 模型转换成功并不保证推理正确：请将 RKNN 数值输出与源 ONNX 模型进行比较，并明确预处理步骤

有关从 ONNX 转换模型（包括使用校准图像进行 FP16 和 INT8 量化），请参阅[使用技能（Python SDK）](/cn/recamera_pro_python_sdk_skill/)以及本 Wiki 的模型部署部分。

## RTSP 视频输出

应用可以通过 RTSP 发布带标注的视频流，以便远程监控。视觉唤醒项目运行的 RTSP 服务器使用以下默认设置：

| 项目 | 默认值 |
| --- | --- |
| 端口 | `8554` |
| 挂载路径 | `/visual-wake` |
| 输出分辨率 | `960x540` |
| 声明帧率 | 15 帧/秒（实际速率取决于推理吞吐量） |

在主机上使用 TCP 传输播放视频流：

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

原厂固件还为通过 WebUI 配置的管线提供了自己的 RTSP 视频流，请参阅“构建自己的应用”部分中的 RTSP 文档。

{/* TODO(verify): document whether a user application's RTSP server can run at the same time as the stock firmware's RTSP service, and which ports each uses by default */}

## 监控与调试工具

可运行的应用通过多个渠道提供状态信息；请选择适合您项目的方式：

- **终端事件** — 将可供操作的事件（例如 `VISUAL_WAKE track=1`、`STT_RESULT ...`）输出到标准输出
- **调试日志** — 通过 `--debug` 标志启用启动、逐帧姿态、音频电平、RTSP 和推理性能日志
- **网页仪表板** — 不依赖云端的 HTTP/WebSocket 服务（默认端口 `8080`，健康检查端点 `/health`）
- **终端仪表板** — 终端内的交互式视图（最小尺寸为 80×18 个字符）

## 快速故障排查

| 问题 | 可能原因 | 解决方法 |
| --- | --- | --- |
| 没有摄像头帧 | 视频设备错误 | 确认 `/dev/video13` 存在且未被其他进程占用 |
| 颜色错误或检测效果不佳 | NV12 到 RGB/BGR 转换或归一化不匹配 | 重新检查模型要求；明确预处理步骤 |
| 音频采集失败 | `ai_asr` 不可用或格式不匹配 | 在设备上运行上面的 `arecord` 测试命令 |
| 无法播放 RTSP 视频流 | 网络、端口或 GStreamer 插件问题 | 使用 TCP 播放并检查所需的固件 GStreamer 元素 |

有关设备整体问题，请参阅[故障排查](/cn/recamera_pro_qa/#按症状排查故障)。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
