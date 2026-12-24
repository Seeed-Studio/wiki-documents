---
description: 基于 Frigate NVR 为现有 RTSP 监控摄像头接入本地枪支检测，支持 Jetson（J30 / J40 / J50）、Hailo-8（reComputer R2000 / R21）、RK3588 与 RK3576：硬件选型、RTSP 编码要求、接口与实测数据。
title: 边缘 AI 枪支检测方案（Frigate NVR）：选型、接口与实测数据
sidebar_label: '边缘 AI 枪支检测（Frigate）'
keywords:
  - 枪支检测
  - 武器检测
  - Frigate NVR
  - 边缘 AI
  - RTSP
  - 宇视 RTSP
  - MQTT
  - reComputer
  - Jetson Orin Nano
  - Jetson Orin NX
  - AGX Orin
  - Hailo-8
  - RK3588
  - RK3576
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/gun_detection_frigate_cover-7ecde134.webp
slug: /solutions/gun-detection-frigate
aliases:
  - /solutions/gun_detection_frigate
sidebar_position: 4
last_update:
  date: 12/23/2026
  author: seeed-solutions-hub
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/cn/solutions/gun-detection-frigate/
generated_from: sensecraft-solutions@gun_detection_frigate
---

:::caution[使用须知]
辅助告警方案，不是认证过的安防或武器安检设备，不能替代安保人员。检出效果取决于枪支在画面里的大小、遮挡情况、光照与机位角度；接入应急处置流程前，请先用现场摄像头录像完成漏检与误报验证。
:::

## 这套方案是干什么的

把现有 RTSP 网络摄像头接入一台运行 Frigate NVR 的边缘 AI 主机。主机在本地逐帧分析画面，发现枪支即画框标出置信度，自动保存事件录像片段和截图，并通过 MQTT 发出告警。视频解析、存储与告警分发全部留在局域网主机内，不上云。

方案自带两路循环演示视频（含 `handgun.mp4`），还没接现场摄像头时就能在浏览器面板里直接验证检测框、事件回放和 MQTT 告警链路。

出厂配置**默认仅追踪 `gun` 类别**（Jetson 默认阈值 `0.3`，Hailo 默认阈值 `0.25`）。Hailo 套餐加载的 YOLO11s 模型同时输出 `person` 类别，如需跟踪可在 `config/config.yml` 中开启。

- 开源实现：[github.com/Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)
- 选型与部署：[可部署方案页](https://www.seeedstudio.com.cn/solutions/reference-designs/gun_detection_frigate)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>本地推理与录像存证，视频不出局域网</h3>
                <p>检测、抓图、事件录像与 MQTT broker 全部运行在现场主机上，无需云端订阅或上传原始视频。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>内置演示视频，部署完即可验证</h3>
                <p>自带循环演示视频流，未接真实摄像头前即可直接体验实时叠框、事件回放与告警输出。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>标准 RTSP 接入、MQTT 告警与转发</h3>
                <p>兼容海康、大华、宇视及通用 ONVIF RTSP 摄像头，输出标准 MQTT 事件并通过 8554 端口转发 RTSP。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>多算力平台覆盖与开源编排</h3>
                <p>支持 Jetson Orin（J30 / J40 / J50）、Hailo-8（reComputer R2000 / R21）、RK3588 与 RK3576，Compose 与脚本开源。</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-live-machinegun-6128286f.png" alt="Frigate 实时画面中的枪支检测框与告警边框" />
</div>

*演示画面：Frigate 实时页播放内置演示视频流的效果。*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-explore-2demos-ccdfd312.png" alt="Frigate 事件探索页保存的截图网格与置信度标签" />
</div>

*演示画面：内置演示视频生成的事件截图与置信度标签。*

## 需要哪些硬件

### 摄像头

任意支持标准 RTSP 流的 IP 摄像头均可接入（海康、大华、宇视与通用 ONVIF）。建议用低分辨率子码流（如 720p）做检测、主码流做录像，控制边缘主机负载。

:::caution[宇视（Uniview）摄像头须关闭 Ultra 265 / H.265 并切为 H.264]
宇视摄像头默认常开启 **Ultra 265 / H.265**。接入前请在摄像头 Web 端将对应码流切换为 **H.264**（对兼容性和 Hailo CPU 软解尤为关键），并先用 VLC 验证 RTSP 地址能正常播放。

常见宇视 RTSP 地址：
- 直连摄像头：`rtsp://<user>:<pass>@<ip>:554/media/video1`（主码流） / `rtsp://<user>:<pass>@<ip>:554/media/video2`（子码流）
- 经宇视 NVR：`rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live`（主码流） / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live`（子码流）
:::

### 主机

一台边缘主机即可运行 Frigate NVR、枪支检测模型与本地 MQTT broker。

| | 主机 | 加速方式 | 视频解码 | 模型（默认追踪 `gun`） | 空闲磁盘 | 什么时候选它 |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer J30 系列（J3011）](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano 8GB | Jetson GPU（TensorRT） | NVDEC 硬解 | YOLOv4-tiny（`yolov4-tiny-288_gun_v3.trt`） | **≥ 15 GB** | 入门级 GPU 主机，TensorRT 推理 7.0 ms |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer J40 / J50 系列](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Orin NX / AGX Orin | Jetson GPU（TensorRT） | NVDEC 硬解 | YOLOv4-tiny（`yolov4-tiny-288_gun_v3.trt`） | **≥ 15 GB** | 更多摄像头路数或预留扩展余量 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/i/m/image-_r235.jpeg" alt="reComputer AI Industrial R2135-12" width="110" /> | [reComputer AI Industrial R21 / R2000 + Hailo-8](https://www.seeedstudio.com/reComputer-AI-Industrial-R2135-12-p-6432.html)<br/>无风扇工业机箱 | Hailo-8 NPU（HailoRT 4.21.0） | CPU 软解 | YOLO11s（`yolov11s.hef`，同时输出 `person`） | ≥ 4 GB | 紧凑工业机箱，1–2 路子码流 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 系列](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>瑞芯微 NPU | 瑞芯微 NPU（RKNN） | MPP 硬解 | RKNN 枪支模型 | ≥ 6 GB | 现场已统一瑞芯微平台 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 系列](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>瑞芯微 NPU | 瑞芯微 NPU（RKNN） | MPP 硬解 | RKNN 枪支模型 | ≥ 6 GB | 成本优先的瑞芯微部署 |

各平台前置条件：

- **Jetson（J30 / J40 / J50）**：需要 JetPack 6 / L4T R36、Docker 与 NVIDIA Container Toolkit，以及**至少 15 GB 空闲磁盘空间**（`frigate:0.16.0-beta4-tensorrt-jp6` 镜像解压后即占 12.7 GB）。首次启动会在设备上自动编译 TensorRT 引擎（`yolov4-tiny-288_gun_v3.trt`，12 MiB），耗时约 **4–10 分钟**，期间勿中断。
- **Hailo-8（reComputer R2000 / R21）**：要求 HailoRT **4.21.0** 与内核驱动版本严格一致，且 `/dev/hailo0` 未被其他容器占用。该平台无 H.264 硬解，解码走 CPU，建议单盒接 1–2 路 720p / 子码流。
- **RK3588 / RK3576**：必须使用预装 `librknnrt.so`（2.3.2）、`rknn_toolkit_lite2` 与 `gstreamer1.0-rockchip1` / `/dev/mpp_service` 的出厂镜像（未预装上述组件的通用 Armbian 镜像无法直接运行 RKNN/MPP 管线）。

## 现场怎么部署

摄像头装在出入口、走廊或安检通道等视野清晰、光照稳定的位置；摄像头与边缘主机接在同一千兆有线局域网内，并确保主机 `5000`、`1883`、`8554` 端口未被占用。

部署表单默认可填 2 路实时 RTSP 摄像头（同时保留内置演示流）；后续新增路数在主机 `config/config.yml` 添加后执行 `docker compose restart` 即可。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com.cn/solutions/reference-designs/gun_detection_frigate" target="_blank">
        <strong>在可部署方案页查看完整选型与部署步骤</strong>
    </a>
</div>

1. 先用 VLC 测通每路摄像头的 RTSP 地址（宇视设备确认已切 H.264）。
2. 在可部署方案页按硬件平台启动部署，自动拉取 Frigate 镜像、模型权重与内置演示视频。
3. Jetson 首次启动等待 4–10 分钟完成 TensorRT `.trt` 引擎编译。
4. 浏览器打开 `http://<主机地址>:5000`，先确认演示流检测正常，再接入现场 RTSP 摄像头。

> 如需在 Frigate 之上叠加 Node-RED 编排与可选大模型复核工作流，可参考配套教程 [AI 枪支检测实时边缘告警方案](https://wiki.seeedstudio.com/cn/solutions/frigate-on-jetson-nodered-gun-alerts/)。

## 有哪些接口

三条接入路径：

- **值守面板（`HTTP 5000`）**：多路实时网格、Birdseye 视图、带检测框截图与 MP4 录像回放的事件列表，以及 `/api/version`、`/api/stats` 状态接口。
- **报警 / VMS / 自动化订阅（`MQTT 1883`）**：检测到目标（默认 `gun`）超过阈值时，Frigate 向 `frigate/events` 发布 JSON 事件消息（`new` / `update` / `end`）。
- **NVR / 电视墙转流（`RTSP 8554`）**：通过 go2rtc 转发已接入的视频流，避免多个播放器重复向摄像头取流。

| 端口 | 协议 | 用途 |
|---|---|---|
| `5000` | HTTP | Frigate Web 面板、事件回放、`/api/version`、`/api/stats`、`/api/events` |
| `1883` | MQTT | 本地 Mosquitto broker，发布 Frigate 检测事件（`frigate/events`） |
| `8554` | RTSP | 摄像头视频转发，供 NVR 或其他播放器拉取 |

下游告警系统常用 `frigate/events` 字段：`after.camera`、`after.label`（`"gun"`）、`after.top_score`、`after.box`、`after.has_clip`、`after.has_snapshot`、`after.start_time`。

## 性能与实测数据

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/frigate-on-jetson" target="_blank">
        <strong>在 GitHub 查看源代码与模型脚本</strong>
    </a>
</div>

### 单路检测吞吐

| 检测主机 | 运行时 / 镜像 | 模型 | 单帧推理 | 源帧率 / 处理帧率 | 丢帧率 | 检测帧率 | 说明 |
|---|---|---|---:|---:|---:|---:|---|
| reComputer J30 系列（Orin Nano 8GB） | TensorRT（`frigate:0.16.0-beta4-tensorrt-jp6`） | `yolov4-tiny-288_gun_v3.trt` | **7.0 ms**（实测） | 5.1 / 5.0 fps（实测） | 0.0 fps（实测） | 24.3 fps（实测） | 首次 TRT 引擎构建实测 3 分 35 秒；镜像解压 12.7 GB |
| reComputer R2000 / R21 系列（Hailo-8） | HailoRT 4.21.0（`frigate:0.16.0-standard-arm64`） | `yolov11s.hef` | **25.18 ms**（实测） | 5.1 / 5.1 fps（实测） | 0.0 fps（实测） | 5.2 fps（实测） | CPU 软解 H.264；容器约 20 秒就绪 |

条件：通过 Frigate `/api/stats` 对内置 `handgun.mp4` 演示流按 5 fps 检测速率采样；Jetson J30 运行 JetPack 6.2 / L4T R36.4.3 与 NVDEC 硬解，Hailo-8 运行 HailoRT 4.21.0 与 CPU 软解 H.264。

复现：[Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)（使用内置 `handgun.mp4` 与 `/api/stats`）。

### 影响部署效果的关键参数

配置文件位于主机 `config/config.yml`（修改后执行 `docker compose restart`）：

- `objects.track`：默认 `["gun"]`。使用 Hailo YOLO11s 套餐时，如需同时跟踪人员可加入 `"person"`。
- `objects.filters.gun.min_score` / `threshold`：默认 `0.3`（Jetson）与 `0.25`（Hailo）。若工具或雨伞触发误报可调高阈值。
- `record.retain.days` 与 `snapshots.retain.days`：出厂默认录像保留 3 天、截图保留 14 天，多路接入时按磁盘空间调整。

### 已知退化

- 在大广角远景、严重遮挡、运动模糊或低照度画面中，枪支目标像素过小会导致置信度显著下降；摄像头应优先对准出入口与通道咽喉位置。
- Hailo-8 主机（reComputer R2000 / R21）走 CPU 软解 H.264，直接用高码率 1080p+ 主码流做检测会拉高 CPU 占用并导致丢帧，检测角色务必配置子码流。

## 数据与素材出处

- Frigate NVR 采用 **MIT 许可**（[blakeblackshear/frigate](https://github.com/blakeblackshear/frigate)）。
- 参考 Compose 与模型构建脚本：[Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)。
- 检测模型权重各自遵循对应条款：Hailo 套餐使用基于 YOLO11s 的模型（Ultralytics YOLO 模型默认 **AGPL-3.0**，除非取得商业授权），商业分发前请核对模型许可。
- 上述界面截图取自 Frigate 播放内置循环演示视频流的画面。
