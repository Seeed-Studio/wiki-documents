---
description: 了解如何在 reCamera Pro 上部署由注视触发的设备端双语流式语音识别系统，并通过终端、网页和 RTSP 查看状态。
title: 视觉唤醒与离线语音识别
keywords:
  - reCamera Pro
  - RV1126B
  - RKNN
  - 视觉唤醒
  - 语音识别
  - Zipformer
  - 边缘 AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png
slug: /recamera_pro_visual_wake_stt
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_visual_wake_stt/
createdAt: '2026-08-24'
updatedAt: '2026-12-03'
---

# 使用 reCamera Pro 构建视觉唤醒与离线语音识别系统

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/gpt_images.png" /></div>

## 简介

本项目为 reCamera Pro（RV1126B）实现了一套自然、完全在设备端运行的交互流程。摄像头检测人脸并估计头部姿态。只有当用户持续注视摄像头一段时间后，应用才会开启麦克风并启动流式语音识别。随后，系统会进入短暂的冷却期，以防止重复触发。

该项目适用于语音助手、展览自助终端以及注重隐私的边缘语音交互入口。视觉处理、姿态评估、语音特征提取和 Zipformer 推理均在本地运行。网页仪表板无需云服务、Node.js 进程、CDN 或外部字体。

源代码和后续版本可在 [recamera_pro_face_stt GitHub 仓库](https://github.com/yyling0101-a11y/recamera_pro_face_stt)中获取。此目录推送后，仓库将包含完整项目。

## 功能与处理流程

```text
GStreamer camera
  -> SCRFD face detection (RKNN)
  -> IoU tracking + PFLD 98-point landmarks (RKNN)
  -> OpenCV solvePnP head-pose estimation
  -> EMA smoothing, hysteresis, and continuous-look timer
  -> visual-wake event
  -> bilingual streaming Zipformer STT (RKNN)
```

默认状态包括 `IDLE`、`FACE_DETECTED`、`ATTENTION_PENDING`、`LISTENING` 和 `COOLDOWN`。当偏航角绝对值不超过 18° 且俯仰角绝对值不超过 13° 时，系统判定用户正在注视摄像头。保持该姿态 700 毫秒后触发 `LISTENING`。音频采集仅在聆听状态下启动，因此应用不会持续录音。

## 硬件要求

- 一台 reCamera Pro（RV1126B，aarch64）
- 一台可通过 USB 虚拟以太网或局域网连接设备的计算机
- 可正常使用的 reCamera Pro SDK
- 固件中的 GStreamer 元素：`appsrc`、`videoconvert`、`jpegenc` 和 `rtpjpegpay`
- 固件提供的 `ai_asr` PCM 音频设备

:::note
默认音频输入为 `ai_asr`：16 kHz、S16_LE、四通道，选用通道 0。这样可以避免与占用 `hw:0,0` 的厂商进程争用设备。
:::

## 获取项目

项目发布后，在开发主机上克隆仓库：

```bash
git clone https://github.com/yyling0101-a11y/recamera_pro_face_stt.git
cd recamera_pro_face_stt
```

仓库包含视觉模型、Zipformer 模型、网页仪表板和交叉编译脚本。请勿随意混用不同版本的 RKNN 运行时：本项目使用 **RKNN 2.3.2**，目标平台为 `rv1126b`。

## 构建与部署

### 1. 配置 reCamera Pro SDK

构建脚本默认在 `/home/yylin/recamera_pro/recamera-pro-sdk` 查找 SDK。如果你的 SDK 位于其他位置，请设置此变量：

```bash
export RECAMERA_PRO_SDK=/absolute/path/to/recamera-pro-sdk
```

`scripts/build_recamera.sh` 还会验证 `librknnrt.so`。如果你的 SDK 或运行时位于其他位置，请将脚本中的 `qualified_rknnrt` 更新为经过验证的 RKNN 2.3.2 运行时，同时保留校验和验证步骤。

### 2. 交叉编译

在项目根目录下运行：

```bash
bash scripts/build_recamera.sh
```

脚本会验证 SDK、加载其构建环境并创建 `build-recamera/deploy/`：

```text
deploy/
├── visual_wake_app
├── models/
│   ├── scrfd_500m_640_fp16.rknn
│   ├── pfld_98_112_fp16.rknn
│   └── stt/                         # encoder, decoder, joiner, and vocabulary
└── web/dashboard.html
```

### 3. 将部署包复制到设备

将部署目录的**内容**复制到 reCamera Pro 上的同一个目录中。对于地址为 `192.168.42.1` 的设备：

```bash
scp -r build-recamera/deploy/* root@192.168.42.1:/userdata/visual-wake/
ssh root@192.168.42.1
cd /userdata/visual-wake
chmod +x visual_wake_app
```

:::tip
请保持 `models/` 和 `web/` 目录位于所示的相对路径。应用使用这些默认相对路径加载资源。
:::

## 运行应用

在部署目录中运行应用：

```bash
./visual_wake_app
```

正常运行期间，终端会显示需要关注的事件：

```text
VISUAL_WAKE track=1
STT_RESULT 打开灯
```

### 启动选项

使用以下命令查看设备上可执行文件支持的所有选项：

```bash
./visual_wake_app --help
```

选项可以组合使用。例如，以下命令仅验证视觉处理流程并禁用网络服务：

```bash
./visual_wake_app --no-stt --no-rtsp --no-web --debug
```

#### 摄像头与视觉唤醒

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| `--detector FILE` | `models/scrfd_500m_640_fp16.rknn` | SCRFD 人脸检测 RKNN 模型的路径。 |
| `--landmark FILE` | `models/pfld_98_112_fp16.rknn` | PFLD 98 关键点 RKNN 模型的路径。 |
| `--camera DEVICE` | `/dev/video13` | GStreamer 读取的摄像头设备。 |
| `--width N` | `1920` | 请求的摄像头采集宽度。 |
| `--height N` | `1080` | 请求的摄像头采集高度。 |
| `--fps N` | `30` | 请求的摄像头帧率；处理帧率取决于推理时间。 |
| `--attention-dropout-ms N` | `250` | 开始注视后，允许姿态短暂无效的宽限时间，单位为毫秒。设为 `0` 可禁用。 |
| `--no-stt` | 已启用 STT | 不启动语音识别；仅测试视觉唤醒状态机。 |

#### 语音识别与端点检测

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| `--stt-encoder FILE` | `models/stt/encoder-epoch-99-avg-1-rv1126b.rknn` | Zipformer 编码器模型路径。 |
| `--stt-decoder FILE` | `models/stt/decoder-epoch-99-avg-1-rv1126b.rknn` | Zipformer 解码器模型路径。 |
| `--stt-joiner FILE` | `models/stt/joiner-epoch-99-avg-1-rv1126b.rknn` | Zipformer 联合网络模型路径。 |
| `--stt-vocab FILE` | `models/stt/vocab.txt` | 词表路径。必须与所选模型集匹配。 |
| `--audio-device NAME` | `ai_asr` | ALSA/`arecord` 音频设备名称。 |
| `--audio-channels N` | `4` | 输入 PCM 的通道总数。 |
| `--audio-channel N` | `0` | 要使用的通道；设为 `-1` 可对所有通道取平均值。 |
| `--stt-chunk-ms N` | `160` | 传递给 STT 的每个音频块的时长，单位为毫秒。 |
| `--speech-rms-threshold F` | `0.006` | 检测语音开始的 RMS 阈值；在噪声较大的房间中应调高此值。 |
| `--stt-min-speech-ms N` | `160` | 一次识别会话中接受的最短语音时长，单位为毫秒。 |
| `--stt-end-silence-ms N` | `2500` | 语音开始后，触发识别结束的静音时长，单位为毫秒。 |
| `--stt-start-timeout-ms N` | `4000` | 视觉唤醒后等待语音开始的超时时间，单位为毫秒。 |
| `--stt-max-ms N` | `30000` | 单次聆听或识别会话的最长时长，单位为毫秒。 |

#### RTSP、网页与终端显示

| 选项 | 默认值 | 说明 |
| --- | --- | --- |
| `--no-rtsp` | 已启用 RTSP | 禁用带有人脸框、关键点和姿态标注的 RTSP 流。 |
| `--rtsp-port PORT` | `8554` | RTSP 服务器端口。 |
| `--rtsp-mount PATH` | `/visual-wake` | RTSP 挂载路径；例如，`/demo` 对应 `rtsp://DEVICE_IP:8554/demo`。 |
| `--rtsp-width N` | `960` | RTSP 输出宽度。 |
| `--rtsp-height N` | `540` | RTSP 输出高度。 |
| `--rtsp-fps N` | `15` | 声明的 RTSP 输出帧率；实际帧率取决于推理吞吐量。 |
| `--no-web` | 已启用网页服务 | 禁用 HTTP 和 WebSocket 仪表板。 |
| `--web-port PORT` | `8080` | 网页仪表板和健康检查端点使用的端口。 |
| `--web-page PATH` | `web/dashboard.html` | 自定义仪表板页面的路径。 |
| `--dashboard` | 关闭 | 在本地交互式终端中显示仪表板。不能与 `--debug` 同时使用。 |
| `--debug` | 关闭 | 输出启动、逐帧姿态、音频电平、RTSP、张量约定和 STT 性能日志。不能与 `--dashboard` 同时使用。 |

## 监控系统的两种方式

### 终端仪表板

在交互式终端中使用 `--dashboard`：

```bash
./visual_wake_app --dashboard
```

终端大小至少为 80×18 个字符。左侧窗格显示 STT 状态、部分识别文本和最终结果；右侧窗格显示人脸数量、是否面向摄像头、姿态角度、RTSP 客户端状态和视觉处理延迟。按 `Ctrl-C` 恢复普通终端。`--dashboard` 不能与 `--debug` 同时使用。

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/dashboard.png" /></div>

### 网页仪表板

默认情况下，应用会在所有网络接口上启动 HTTP/WebSocket 服务。在计算机或手机上打开以下地址：

```text
http://DEVICE_IP:8080/
```

例如，对于 USB 虚拟网络连接：

```text
http://192.168.42.1:8080/
```

页面会自动连接到 `ws://DEVICE_IP:8080/ws`，并在连接中断后重新连接。页面显示部分和最终转录文本、视觉状态、人脸数量、偏航角/俯仰角/横滚角、RTSP 状态以及延迟图表。健康检查端点为 `http://DEVICE_IP:8080/health`。使用 `--web-port 8081` 可更换端口，使用 `--web-page PATH` 可指定自定义页面。

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/recamera_pro_visual_wake_stt/web.png" /></div>

## 查看带标注的视频流

应用默认启动 RTSP 服务器：

```text
rtsp://DEVICE_IP:8554/visual-wake
```

在主机上使用：

```bash
ffplay -rtsp_transport tcp rtsp://192.168.42.1:8554/visual-wake
```

叠加层显示人脸框、全部 98 个关键点、原始偏航角/俯仰角、`facing=YES/NO` 和当前状态。绿色表示姿态处于进入阈值范围内，橙色表示姿态有效但超出阈值范围，红色表示姿态无效。

## 调优

摄像头位置、镜头特性和室内噪声都会影响使用体验。请按以下顺序调优：

1. 使用 `--debug` 观察面向摄像头时的偏航角/俯仰角，然后调整进入阈值。
2. 针对短暂遮挡调整 `--attention-dropout-ms`；设为 `0` 可禁用宽限时间。
3. 观察目标环境中的音频 RMS，并调整 `--speech-rms-threshold`。
4. 使用 `--stt-end-silence-ms`、`--stt-start-timeout-ms` 和 `--stt-max-ms`，在响应速度与支持较长指令之间取得平衡。

控制器使用 EMA 平滑和进入/离开滞回机制。单次无效姿态不会触发监听，也不会立即清除正在运行的注意力计时器；而人脸跟踪丢失会立即重置状态。

## 故障排除

| 问题 | 可能原因 | 解决方法 |
| --- | --- | --- |
| 构建时找不到 OpenCV 或 RKNN | 缺少 SDK 环境或运行时不兼容 | 检查 `RECAMERA_PRO_SDK`，加载 SDK 的 `env.sh`，并使用 RKNN 2.3.2。 |
| 找不到模型文件 | 未保留部署目录结构 | 确认执行目录中存在 `models/` 和 `web/dashboard.html`。 |
| 视觉唤醒始终无法触发 | 摄像头不正确、阈值过于严格或人脸过小 | 使用 `--debug` 和 RTSP 叠加画面检查 `/dev/video13`、人脸关键点以及偏航角和俯仰角。 |
| STT 报告音频错误 | `ai_asr` 不可用或其格式不匹配 | 在设备上运行 `arecord -D ai_asr -f S16_LE -r 16000 -c 4 -d 5 /tmp/test.wav` 进行测试。 |
| 无法访问网页 | 端口无法访问或已禁用网页服务 | 不要使用 `--no-web`；测试 `http://DEVICE_IP:8080/health`。 |
| 无法播放 RTSP | 网络、端口或 GStreamer 插件问题 | 使用 TCP 播放，并检查固件中所需的 GStreamer 元件。 |

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供不同级别的支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
