---
description: Add local firearm detection to existing RTSP IP cameras with Frigate NVR on Jetson (J30 / J40 / J50), Hailo-8 (reComputer R2000 / R21), RK3588, or RK3576 — hardware selection, RTSP codec requirements, interfaces, and measured performance.
title: 'Edge AI Gun Detection with Frigate NVR: Selection, Interfaces and Measured Data'
sidebar_label: Edge AI Gun Detection (Frigate)
keywords:
  - gun detection
  - firearm detection
  - Frigate NVR
  - edge AI
  - RTSP
  - Uniview RTSP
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
url: https://wiki.seeedstudio.com/solutions/gun-detection-frigate/
generated_from: sensecraft-solutions@gun_detection_frigate
---

:::caution[Before you rely on this]
Assistive alert only. Not a certified security or weapons-screening product, and not a replacement for security personnel. Detection depends on firearm size, visibility, lighting, and camera angle; validate with footage from your own cameras before connecting alerts to a response workflow.
:::

## What this solution does

Connect existing RTSP IP cameras to one edge AI host running Frigate NVR. The host inspects incoming frames locally, flags detections with bounding boxes and confidence scores, saves an event clip and snapshot for each detection, and publishes alerts over MQTT. All video processing and recording stays on the local host inside your network.

Two looping built-in demo feeds (including `handgun.mp4`) ship with the deployment, so you can verify detection, event playback, and MQTT alerts in the browser before connecting live cameras.

By default, the shipped configuration tracks the **`gun` class only** (default threshold `0.3` on Jetson, `0.25` on Hailo). The Hailo YOLO11s model also outputs `person`, which can be enabled in `config/config.yml` alongside custom tracked objects if needed.

- Open-source implementation: [github.com/Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson)
- Hardware selection and deployment: [reference design page](https://www.seeed.cc/solutions/reference-designs/gun_detection_frigate)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>On-premise inference and recording</h3>
                <p>Detection, snapshot capture, clip storage, and MQTT brokering run on the local host. No camera video leaves your LAN.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Built-in demo video out of the box</h3>
                <p>Ships with looping demo video streams so operators can test the dashboard, detection overlays, and MQTT events before wiring cameras.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Standard RTSP, MQTT and restream</h3>
                <p>Ingests existing Hikvision, Dahua, Uniview, and ONVIF RTSP cameras, publishes MQTT alerts, and restreams feeds over RTSP 8554.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Multi-platform hardware support</h3>
                <p>Runs on Jetson Orin (J30 / J40 / J50), Hailo-8 (reComputer R2000 / R21), RK3588, and RK3576 with open compose templates.</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-live-machinegun-6128286f.png" alt="Frigate live view showing gun detection bounding box and alert border" />
</div>

*Demo capture: playback from the bundled demo video stream in Frigate live view.*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/gun_detection_frigate/frigate-explore-2demos-ccdfd312.png" alt="Frigate Explore grid with saved snapshots and confidence scores" />
</div>

*Demo capture: saved event snapshots and confidence badges from the bundled demo feeds.*

## What hardware you need

### The camera

Any IP camera exposing a standard RTSP stream works (Hikvision, Dahua, Uniview, and generic ONVIF). Use a low-resolution sub-stream (for example 720p) for detection and the main stream for recording to keep host load predictable.

:::caution[Uniview cameras: disable Ultra 265 / H.265 and use H.264]
Uniview IP cameras often enable **Ultra 265 / H.265** by default. Switch the target stream codec to **H.264** in the camera web UI before deploying (especially important for reliable decoding and Hailo CPU decode), and test the RTSP URL in VLC first.

Common Uniview RTSP URLs:
- Direct camera: `rtsp://<user>:<pass>@<ip>:554/media/video1` (main stream) / `rtsp://<user>:<pass>@<ip>:554/media/video2` (sub-stream)
- Uniview NVR: `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s0/live` (main stream) / `rtsp://<user>:<pass>@<nvr-ip>:554/unicast/c<ch>/s1/live` (sub-stream)
:::

### The host

One edge box runs Frigate NVR, the firearm detection model, and the local MQTT broker.

| | Host | Accelerator | Video decode | Model (default tracked: `gun`) | Free disk | When to pick it |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer J30 Series (J3011)](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano 8GB | Jetson GPU (TensorRT) | NVDEC hardware decode | YOLOv4-tiny (`yolov4-tiny-288_gun_v3.trt`) | **≥ 15 GB** | Entry-level GPU box; 7.0 ms TensorRT inference |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer J40 / J50 Series](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Orin NX / AGX Orin | Jetson GPU (TensorRT) | NVDEC hardware decode | YOLOv4-tiny (`yolov4-tiny-288_gun_v3.trt`) | **≥ 15 GB** | Higher stream counts or headroom for extra workloads |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/i/m/image-_r235.jpeg" alt="reComputer AI Industrial R2135-12" width="110" /> | [reComputer AI Industrial R21 / R2000 + Hailo-8](https://www.seeedstudio.com/reComputer-AI-Industrial-R2135-12-p-6432.html)<br/>Fanless industrial box | Hailo-8 NPU (HailoRT 4.21.0) | CPU software decode | YOLO11s (`yolov11s.hef`, also outputs `person`) | ≥ 4 GB | Compact industrial box for 1–2 sub-streams |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Series](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>Rockchip NPU | Rockchip NPU (RKNN) | MPP hardware decode | RKNN gun model | ≥ 6 GB | Sites standardized on Rockchip ARM64 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Series](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>Rockchip NPU | Rockchip NPU (RKNN) | MPP hardware decode | RKNN gun model | ≥ 6 GB | Cost-sensitive Rockchip deployments |

Platform-specific prerequisites:

- **Jetson (J30 / J40 / J50)**: Requires JetPack 6 / L4T R36, Docker with NVIDIA Container Toolkit, and **at least 15 GB of free disk space** (the unpacked `frigate:0.16.0-beta4-tensorrt-jp6` image alone uses 12.7 GB). On first launch, the container compiles the TensorRT engine (`yolov4-tiny-288_gun_v3.trt`, 12 MiB) on-device — allow **4–10 minutes** without interrupting startup.
- **Hailo-8 (reComputer R2000 / R21)**: Requires HailoRT **4.21.0** matching the kernel driver and exclusive access to `/dev/hailo0`. Because the reComputer R2000 / R21 Series has no H.264 hardware decoder, video decoding runs on CPU; keep to 1–2 streams at 720p / sub-stream.
- **RK3588 / RK3576**: Requires a vendor/factory OS image with `librknnrt.so` (2.3.2), `rknn_toolkit_lite2`, and `gstreamer1.0-rockchip1` / `/dev/mpp_service` pre-installed (generic Armbian images missing these components will not run the RKNN/MPP pipeline).

## How to deploy on site

Mount cameras at entrances, corridors, or lobby choke points with clear lighting and unobstructed views. Put cameras and the edge host on the same wired Gigabit LAN, and verify ports `5000`, `1883`, and `8554` are free on the host.

The deploy form configures up to two live RTSP cameras alongside the bundled demo feeds; additional cameras can be added later in `config/config.yml` followed by `docker compose restart`.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/gun_detection_frigate" target="_blank">
        <strong>View Full Selection and Deployment Steps on Reference Design Page</strong>
    </a>
</div>

1. Verify each camera RTSP URL in VLC (and confirm H.264 codec on Uniview devices).
2. Run the platform deployment package from the reference design page to pull the Frigate image, fetch the model weights and demo video, and start the stack.
3. On Jetson, wait 4–10 minutes on first boot while the TensorRT `.trt` engine compiles automatically.
4. Open `http://<host>:5000` to confirm the live dashboard and demo detections, then switch to your live RTSP camera feeds.

> Looking for a custom Node-RED + optional LLM alert review workflow on top of Frigate? See the companion tutorial [AI Gun Detection Solution for Real-Time Edge Alerts](https://wiki.seeedstudio.com/solutions/frigate-on-jetson-nodered-gun-alerts/).

## Which interfaces it exposes

Three integration paths:

- **Operator dashboard (`HTTP 5000`)**: Live camera grid, Birdseye view, event history with bounding-box snapshots and MP4 clip playback, and system health stats (`/api/version`, `/api/stats`).
- **Alarm / VMS / automation alerts (`MQTT 1883`)**: Frigate publishes structured JSON event messages on `frigate/events` (type `new` / `update` / `end`) whenever a tracked object (`gun` by default) crosses the configured confidence threshold.
- **NVR / video wall restream (`RTSP 8554`)**: Re-serves ingested streams via go2rtc so downstream VMS players or monitors do not open redundant connections to the camera.

| Port | Protocol | Purpose |
|---|---|---|
| `5000` | HTTP | Frigate web UI, event playback, `/api/version`, `/api/stats`, `/api/events` |
| `1883` | MQTT | Local Mosquitto broker publishing Frigate detection events (`frigate/events`) |
| `8554` | RTSP | Camera stream restream for NVRs and external players |

Example `frigate/events` payload fields used by downstream alarm systems: `after.camera`, `after.label` (`"gun"`), `after.top_score`, `after.box`, `after.has_clip`, `after.has_snapshot`, and `after.start_time`.

## Performance and measured data

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/frigate-on-jetson" target="_blank">
        <strong>View Source Code and Model Scripts on GitHub</strong>
    </a>
</div>

### Single-stream detection throughput

| Detection host | Runtime / Image | Model | Inference speed | Camera / Process FPS | Skipped FPS | Detection FPS | Notes |
|---|---|---|---:|---:|---:|---:|---|
| reComputer J30 Series (Orin Nano 8GB) | TensorRT (`frigate:0.16.0-beta4-tensorrt-jp6`) | `yolov4-tiny-288_gun_v3.trt` | **7.0 ms** (measured) | 5.1 / 5.0 fps (measured) | 0.0 fps (measured) | 24.3 fps (measured) | First-start TRT build measured at 3m35s; unpacked image 12.7 GB |
| reComputer R2000 / R21 Series (Hailo-8) | HailoRT 4.21.0 (`frigate:0.16.0-standard-arm64`) | `yolov11s.hef` | **25.18 ms** (measured) | 5.1 / 5.1 fps (measured) | 0.0 fps (measured) | 5.2 fps (measured) | CPU software H.264 decode; container ready in ~20 s |

Conditions: measured via Frigate `/api/stats` against the bundled `handgun.mp4` demo stream at 5 fps detection rate; Jetson J30 ran JetPack 6.2 / L4T R36.4.3 with NVDEC hardware decode, and Hailo-8 ran HailoRT 4.21.0 with CPU software H.264 decode.

Reproduce: [Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson) with bundled `handgun.mp4` and `/api/stats`.

### Key parameters that affect deployment

Configuration lives in `config/config.yml` on the host (restart with `docker compose restart` after editing):

- `objects.track`: defaults to `["gun"]`. Add `"person"` on the Hailo YOLO11s preset if you also want person tracking.
- `objects.filters.gun.min_score` / `threshold`: defaults to `0.3` (Jetson) and `0.25` (Hailo). Raise to cut false alarms on tools or umbrellas; lower only after checking scene lighting.
- `record.retain.days` and `snapshots.retain.days`: default to 3 days for recordings and 14 days for snapshots; size local storage accordingly when adding cameras.

### Known degradation

- Small, occluded, or motion-blurred firearms in wide-angle or low-light views drop detection confidence sharply; position cameras to cover entrances and choke points rather than wide parking lots.
- On Hailo-8 hosts (reComputer R2000 / R21), H.264 decode runs on CPU; adding high-resolution streams (1080p+ main streams) increases CPU load and can cause skipped frames. Always feed sub-streams to the `detect` role.

## Data and asset sources

- Frigate NVR is licensed under the **MIT License** ([blakeblackshear/frigate](https://github.com/blakeblackshear/frigate)).
- Reference compose files and model build scripts: [Seeed-Studio/frigate-on-jetson](https://github.com/Seeed-Studio/frigate-on-jetson).
- Detection weights carry their own licenses: the Hailo preset uses a YOLO11s-based model (Ultralytics YOLO models are **AGPL-3.0** unless commercially licensed). Confirm model license terms before commercial redistribution.
- Screenshots above are captured from the bundled looping demo video streams in Frigate.
