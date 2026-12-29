---
description: 将 reCamera Pro 连接到 Frigate
title: 将 reCamera Pro 连接到 Frigate
keywords:
  - 边缘 AI
  - reCamera
  - Frigate
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate
sidebar_position: 5
last_update:
  date: 12/28/2026
  author: yylin
createdAt: 2026-10-22T00:00:00.000Z
updatedAt: '2026-10-23'
url: https://wiki.seeedstudio.com/cn/recamera_pro_frigate/
---

# 将 reCamera Pro 集成到 Frigate

Frigate 是一个开源网络视频录像和视频分析平台，可以拉取标准 RTSP 视频流，用于目标检测、录像和告警。reCamera Pro 可以直接通过其网页界面发布 RTSP 流，因此只需两步即可将其集成到 Frigate：在 reCamera Pro 上启用 RTSP 推流，然后在 Frigate 中将该流添加为摄像头。

:::tip
本指南适用于 **reCamera Pro**。reCamera 2002 系列使用不同的连接方法；请参阅 reCamera 2002 连接文档。
:::

整个集成过程包含两个步骤：

1. 在 reCamera Pro 网页界面中启用 RTSP 流；
2. 在 Frigate 网页界面中将该 RTSP 流添加为摄像头。

## 前提条件

- 一台已开机并连接到局域网的 reCamera Pro 设备，且已知其 IP 地址（本指南以 `192.168.3.207` 为例）。
- 设备网页界面的登录凭据（默认用户名为 `admin`；密码为设备上设置的密码，本指南中为 `recamera.1`）。
- 一台与设备处于同一局域网、已安装 Frigate 的主机（使用 Docker 部署也可以），且能够访问其网页界面。
- 一台安装了 `ffprobe` / `ffplay` 或 VLC 的计算机，用于验证视频流（可选）。

## 在 reCamera Pro 上启用 RTSP 推流

1. 在浏览器中打开 reCamera Pro 网页界面，例如 `https://192.168.42.1/`，然后使用设备用户名和密码登录。
2. 从左侧导航栏打开 **Live View**。
3. 在右侧设置面板中，选择 **Stream Settings** 选项卡。
4. 打开 **Streaming Settings** 开关。面板随后会显示推流协议（**RTSP**）、**Stream URL** 和 **Authentication** 凭据。保留默认设置或进行调整，然后点击 **Apply Settings**。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/pro_stream_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

5. 复制面板中显示的 **Stream URL**；这是 Frigate 将要拉取的地址。使用默认设置时，地址为：

```
rtsp://admin:admin@<device-ip>:554/main
```

:::note
Stream Settings 面板中的 RTSP 用户名和密码与网页界面的登录凭据相互独立。本指南中，网页界面使用 `admin` / `recamera.1`，而 RTSP 流使用 `admin` / `admin`。如果在此处更改 RTSP 凭据，请在 Frigate 中使用新凭据。
:::

reCamera Pro 提供两路视频流：

| 视频流 | URL | 默认格式 |
| --- | --- | --- |
| 主码流 | `rtsp://<user>:<password>@<device-ip>:554/main` | 3840x2160（4K），30 帧/秒，H.264，G.711A 音频 |
| 子码流 | `rtsp://<user>:<password>@<device-ip>:554/sub` | 640x480，H.265 |

对于 Frigate，主码流是合适的选择：可同时用于检测和录像。配置 Frigate 之前，请先通过计算机验证：

```bash
# Inspect codec / resolution / frame rate
ffprobe -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"

# Play it directly
ffplay  -rtsp_transport tcp "rtsp://admin:admin@192.168.3.207:554/main"
```

您应该能看到一个 `h264`、`3840x2160`、30 帧/秒的视频流，以及一个 `pcm_alaw` 音轨。

## 在 Frigate 界面中添加摄像头

1. 打开 Frigate 网页界面并登录。如果尚未配置摄像头，仪表板会显示 "No Cameras Configured"；点击 **Add Camera** 打开向导。您也可以通过 **Settings → Global configuration → Camera management** 进入，然后点击 **Add New Camera**。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_no_camera.png" alt="reCamera Pro Development Skill workflow" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_management.png" alt="reCamera Pro Development Skill workflow" /></div>

2. 在 "Add Camera" 向导中输入摄像头名称和设备 IP。将 **Stream Detection Method** 设为 **Manual selection**，将 **Camera Brand** 设为 **Other**，然后将 reCamera Pro 主码流 URL（包括 RTSP 凭据）粘贴到 **Custom Stream URL** 中。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_add_camera_rtsp.png" alt="reCamera Pro Development Skill workflow" /></div>

3. 点击 **Continue**。Frigate 会连接该地址并测试视频流。成功后，界面会显示一帧画面以及分辨率、帧率、编解码器和音频信息（3840x2160、30 帧/秒、h264、pcm_alaw）；确认后再次点击 **Continue**。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_test_ok.png" alt="reCamera Pro Development Skill workflow" /></div>

4. 在视频流配置页面，为该视频流启用所需的角色：打开 **detect**（目标检测）和 **record**（录像）。保持 **audio** 关闭（参见下方说明）。然后点击 **Next**。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_roles.png" alt="reCamera Pro Development Skill workflow" /></div>

5. 最后一步会在保存前验证视频流。界面会显示估算带宽（4K 主码流约为每小时 3.4 GB）以及两条可以放心确认的提示：
   - *录像中支持音频需要 AAC 音频编解码器*：Pro 主码流包含 G.711A（`pcm_alaw`）音频，Frigate 无法将其存入录像。由于 **audio** 角色已关闭，录像只是没有声音；其他功能不受影响。
   - *3840x2160 的分辨率可能导致资源占用增加*：这是 4K 视频流的正常情况。检测在缩小至 1280x720 的画面上运行（见下文），硬件加速解码可使主机负载保持在适中水平。

   状态显示为 **Connected** 后，点击 **Save New Camera**。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_stream_validate.png" alt="reCamera Pro Development Skill workflow" /></div>

6. 保存后，摄像头会出现在摄像头管理列表中，状态为 **On**。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_saved.png" alt="reCamera Pro Development Skill workflow" /></div>

7. 返回仪表板即可查看 reCamera Pro 的实时画面；Frigate 现在会对该视频流进行目标检测和录像。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_live_view.png" alt="reCamera Pro Development Skill workflow" /></div>

### 可选：调整检测参数

在 **Settings → Camera configuration → `<camera name>` → Object detection** 中，您可以调整检测分辨率和帧率。Pro 输出 4K 视频，但检测不需要完整分辨率：保持 1280x720、5 帧/秒的默认设置，即可在大多数场景中实现稳定检测，同时降低主机 CPU / GPU 占用率。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/guides/frigate/frigate_camera_detect_settings.png" alt="reCamera Pro Development Skill workflow" /></div>

:::tip
如果主机难以处理 4K 解码，可以在 reCamera Pro 网页界面中降低主码流分辨率（Live View → Basic Settings），也可以将子码流（`rtsp://<user>:<password>@<device-ip>:554/sub`）添加为第二路输入，专门用于 **detect** 角色，同时保留主码流用于 **record**。
:::

上述界面操作等同于将以下内容写入 `config.yaml`，熟悉配置文件的用户可以直接编辑：

```yaml
go2rtc:
  streams:
    recamera_pro:
      - rtsp://admin:admin@192.168.3.207:554/main

cameras:
  recamera_pro:
    enabled: true
    ffmpeg:
      inputs:
        - path: rtsp://admin:admin@192.168.3.207:554/main
          roles:
            - detect
            - record
    detect:
      width: 1280
      height: 720
```

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
