---
description: Add real-time fire and smoke detection to existing RTSP IP cameras on reComputer RK3576, RK3588, Jetson Orin (J40 / J30), or standalone on reCamera Pro / reCamera 2002 — hardware selection, temporal debouncing, MQTT interfaces, deployment steps, and measured performance.
title: 'Edge AI Fire & Smoke Detection: Selection, Interfaces, Deployment and Measured Data'
sidebar_label: Edge AI Fire & Smoke Detection
keywords:
  - fire detection
  - smoke detection
  - edge AI
  - RTSP
  - MQTT
  - YOLO11
  - temporal debouncing
  - reComputer
  - RK3576
  - RK3588
  - Jetson Orin NX
  - Jetson Orin Nano
  - reCamera Pro
  - reCamera 2002
image: https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/fire_smoke_detection_cover-01de30ce.webp
slug: /solutions/fire-smoke-detection
aliases:
  - /solutions/fire-smoke-detection
sidebar_position: 5
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-12-24'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/solutions/fire-smoke-detection/
generated_from: sensecraft-solutions@fire_smoke_detection
---

:::caution[Before you rely on this — Non-certified assistive alert boundary]
**Assistive visual alert only.** This reference design is **not** a life-safety device or a certified fire-alarm system and **cannot replace** UL-, EN-, or GB-certified physical smoke/heat detectors, sprinkler panels, or mandatory fire-protection infrastructure.

Visual fire and smoke detection is subject to both **missed detections (false negatives)** and **false alarms (false positives)** depending on flame/smoke size, camera distance, occlusion, lighting, wind dispersion, steam/fog, or intense backlight/headlight glare. Always keep certified physical fire alarms in place, and validate thresholds (`conf_threshold`, `min_hits`, `window_size`) against footage from your own cameras before connecting MQTT alerts to any operational notification workflow.
:::

## What this solution does

Connect existing RTSP IP cameras to an edge AI box (or deploy directly on a standalone reCamera AI camera) to detect early-stage **`smoke`** and **`fire`** locally inside your LAN. Incoming frames pass through a YOLO11n detector and a sliding-window temporal debouncer (`min_hits=5` positive frames within `window_size=8` frames, with `cooldown_s=5.0` hold time) to suppress single-frame night-glare false positives, then emit structured `fire_smoke.alert/1` JSON alerts over MQTT while rendering a bilingual (`zh`/`en`) SenseCraft Web Monitor on HTTP port `8082`.

Two deployment paths are supported under the `0.1.0-ippfix` container release (and `vision-generic` `0.1.1` / `vision-edge` `0.1.0` camera runtimes):

- **IP Camera + Edge AI Box (`ip_camera_box`)**: Runs Docker Compose (`fire-smoke-vision` + local `eclipse-mosquitto:2.0`) on `reComputer RK3576`, `reComputer RK3588`, `reComputer J40` (Jetson Orin NX), or `reComputer J30` (Jetson Orin Nano 8GB).
  - **Built-in demo video fallback**: Leaving `RTSP_URL` empty at deploy time automatically plays the bundled looping demo clips (`fire_smoke_alert.mp4` and `normal_scene.mp4`), letting you verify overlays, debouncing, and MQTT alerts before connecting live cameras.
  - **Live RTSP mode**: Providing your camera's `RTSP_URL` in the deployment form — or updating it at runtime via the Web Monitor (`POST /api/rtsp`, persisted to `./data/rtsp_source.json` across container restarts via `./data:/app/data`) — switches the pipeline to live camera surveillance.
- **Smart AI Camera (`ai_camera`)**: Runs INT8 fire & smoke detection and `temporal_debounce` directly on **reCamera Pro** (RV1126B NPU via `vision-generic` `0.1.1`) or **reCamera 2002** (SG2002 TPU via `vision-edge` `0.1.0`) without an external compute box, publishing the same `fire_smoke.alert/1` MQTT schema.

- Hardware selection and one-click deployment: [Reference Design Page](https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>On-premise RTSP inference</h3>
                <p>Connects directly to existing outdoor, yard, warehouse, and garage RTSP cameras with zero cloud video uploads.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Night-glare suppression</h3>
                <p>Trained on D-Fire with hard negatives and gated by sliding-window temporal debouncing (default 5 hits in 8 frames) to suppress streetlamp and headlight false positives.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Unified MQTT alert contract</h3>
                <p>Publishes 1 Hz batched <code>fire_smoke.alert/1</code> JSON payloads with debounced alarm state and normalized percentage coordinates across all supported platforms.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>Bilingual Web Monitor &amp; built-in demo</h3>
                <p>Includes a live SenseCraft Web Monitor (<code>zh</code>/<code>en</code>) with 4 KPI cards, normalized detection table, and built-in demo playback when <code>RTSP_URL</code> is left empty.</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/architecture-en-1720952b.png" alt="Fire and smoke edge vision detection system architecture" />
</div>

*System architecture: existing RTSP IP cameras stream over LAN to an edge AI host serving the SenseCraft Web Monitor (`HTTP 8082`) and publishing `fire_smoke.alert/1` alerts (`MQTT 1883`).*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-alert-en-41163e5c.png" alt="SenseCraft Web Monitor showing active fire and smoke detection bounding boxes and normalized coordinates" />
</div>

*Live Web Monitor (English): active fire (`0.89`) and smoke (`0.79`) detection on night CCTV footage with debounced alarm KPI and normalized bounding coordinates.*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-normal-en-8eeed970.png" alt="SenseCraft Web Monitor showing normal night streetlamp glare scene with zero false alarms" />
</div>

*Live Web Monitor: night streetlamp glare scene maintaining normal status with zero false positives.*

## What hardware you need

### Option A: IP Camera + Edge AI Box (`ip_camera_box`)

#### The camera

Any fixed IP camera exposing a standard RTSP stream works (Hikvision, Dahua, Uniview, and generic ONVIF). Use a stable mounting bracket and H.264 stream encoding for broadest OpenCV/FFmpeg compatibility.

:::caution[Camera stream tips]
- If your camera (for example, Uniview) defaults to **Ultra 265 / H.265**, switch the target stream to **H.264** in the camera web UI for reliable decoding across platforms.
- Test the exact `rtsp://<user>:<pass>@<ip>:554/...` URL in VLC from the same LAN before deploying.
- Avoid pointing cameras directly into unshielded vehicle headlights or strong sunset glare; tune `conf_threshold` and `min_hits` if glare persists.
:::

#### The edge host

| | Host | Accelerator &amp; Runtime | Model &amp; Precision | Image (`0.1.0-ippfix`) | Free disk | Verification status |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Series](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br />Rockchip NPU (6 TOPS) | RKNN Lite (`librknnrt.so` `2.3.2` host bind-mount) | `fire_smoke_yolo11n.rk3576.rknn`<br />FP16, 640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | End-to-end verified on hardware (`0.1.0-ippfix`) |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Series](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br />Rockchip NPU | RKNN Lite (`librknnrt.so` `2.3.2` host bind-mount) | `fire_smoke_yolo11n.rk3588.rknn`<br />FP16, 640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | Single-frame parity verified on hardware |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer J40 Series" width="110" /> | [reComputer J40 Series](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br />Jetson Orin NX (8GB / 16GB) | TensorRT 10.3 + host `libcudart` (JetPack 6.x) | `fire_smoke_yolo11n.onnx` → on-device FP16 `.engine` (640×640) | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | End-to-end verified on hardware (`0.1.0-ippfix`) |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer J30 Series" width="110" /> | [reComputer J30 Series](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br />Jetson Orin Nano 8GB | TensorRT 10.3 + host `libcudart` (JetPack 6.x) | `fire_smoke_yolo11n.onnx` → on-device FP16 `.engine` (640×640) | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | Shares Jetson compose stack; JetPack 6.2 CUDA/TRT/cuDLA packages verified identical to J40 (independent `0.1.0-ippfix` throughput benchmark pending) |

### Option B: Smart AI Camera (`ai_camera`, standalone)

| | Camera | Accelerator &amp; Runtime | Model &amp; Precision | Interfaces | Verification status |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/0/100021896main_4.jpg" alt="reCamera Pro" width="110" /> | [reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-p-5984.html)<br />RV1126B NPU | `vision-generic` `0.1.1` (App Center, HTTPS 443) | `fire_smoke_yolo11n.rv1126b.int8.rknn` (INT8) | Local App Center OSD (`https://<camera-ip>/`), optional MQTT (`1883`) | End-to-end hardware verification in progress |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/2/-/2-102991894.jpg" alt="reCamera 2002" width="110" /> | [reCamera 2002](https://www.seeedstudio.com/reCamera-2002-8GB-p-6251.html)<br />SG2002 TPU | `vision-edge` `0.1.0` (`.deb` via SSH) | `fire_smoke_yolo11n_cv181x_int8.cvimodel` (INT8) | Loopback `/healthz` &amp; `/snapshot.jpg` (`127.0.0.1:8099`), optional MQTT (`1883`) | Hardware verified (`vision-edge` deployment) |

### Platform prerequisites

- **Docker hosts (`ip_camera_box`)**:
  - Docker and `docker compose` v2 installed on the edge host.
  - Host ports `8082` (Web Monitor) and `1883` (local Mosquitto broker) must be free (`network_mode: host` is used). Stop any conflicting host Mosquitto service before deploying.
  - **reComputer RK3576 / RK3588**: Host kernel NPU driver and `/usr/lib/librknnrt.so` (`2.3.2`) must be present for read-only bind-mount (never baked into the image). On RK3588, keep only the target `.rknn` file in `./models`.
  - **reComputer J40 / J30 (Jetson Orin)**: JetPack 6.x (L4T R36.x) with NVIDIA Container Runtime (`runtime: nvidia`), host CUDA (`/usr/local/cuda` including `libcudart.so.12` and `libcudla.so.1` from `libcudla-12-6`), TensorRT 10.3 shared libraries (`libnvinfer10`: `libnvinfer.so.10`, `libnvinfer_plugin.so.10`, `libnvonnxparser.so.10`), and Python bindings (`python3-libnvinfer` at `/usr/lib/python3.10/dist-packages/tensorrt`). On first boot, the container builds `/app/models/fire_smoke_yolo11n.engine` (FP16, ~8.5 MB) automatically from the downloaded `.onnx` file via Python `tensorrt.Builder` — allow **~3 minutes** without interrupting startup (measured **174 s** on reComputer J40 Orin NX 16GB; subsequent restarts reuse the cached `.engine` in ~12 s).

## How to deploy on site

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/fire_smoke_detection" target="_blank">
        <strong>View Full Selection and One-Click Deployment on Reference Design Page</strong>
    </a>
</div>

### Pinned container images (`0.1.0-ippfix`)

| Platform | Image &amp; Digest |
|---|---|
| Jetson (J40 / J30) | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-jetson:0.1.0-ippfix@sha256:336b5566f13c95781c8b2aec0355173b410cfacb5ad1918face5878d1014c74f` |
| Rockchip (RK3576 / RK3588) | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-rk:0.1.0-ippfix@sha256:8d6aebcd593e11bb9cc3ced304df97c0e5f8fedfe9a6cffbfece066b4235347a` |
| Local MQTT Broker | `eclipse-mosquitto:2.0` |

### Path 1: Edge AI Box (`reComputer RK3576 / RK3588 / J40 / J30`)

1. **Choose target and enter credentials**: Select **IP Camera + Edge AI Box** on the Reference Design page, choose your board (`rk3576_remote`, `rk3588_remote`, `jetson_remote`, or `j30_remote`, or the matching `*_local` target), and enter SSH host, username (default `recomputer`; adjust if your OS image uses `nvidia` or another user), and password.
2. **Choose video input path (`RTSP_URL`)**:
   - **Demo mode (recommended for first verification)**: Leave `rtsp_url` **empty**. The container falls back to its bundled looping demo clips (`fire_smoke_alert.mp4` and `normal_scene.mp4`).
   - **Live RTSP camera mode**: Enter your camera URL, for example `rtsp://user:pass@192.168.1.64:554/media/video1`.
   - Runtime changes made in the Web Monitor (`POST /api/rtsp`) are written to `./data/rtsp_source.json` and persist across container restarts via `./data:/app/data`.
3. **Wait for startup**:
   - **reComputer RK3576 / RK3588**: Downloads the `.rknn` model and starts in ~5 seconds.
   - **reComputer J40 / J30**: Downloads `fire_smoke_yolo11n.onnx` into `./models`, mounts JetPack 6 CUDA and TensorRT 10.3 read-only at private container paths (`/usr/local/cuda`, `/host-trt`, `/host-python/tensorrt`, `/host-arch-libs`), and compiles `fire_smoke_yolo11n.engine` into `./models` on first launch (~3 minutes on J40). Subsequent restarts reuse the cached `.engine`.
4. **Verify Web Monitor**: Open `http://<host>:8082/?lang=en` (or `?lang=zh` for Chinese) and confirm live video overlay, KPI cards, and detection rows.
5. **Verify MQTT alerts**: Subscribe on port `1883` from the host or another LAN machine:
   ```bash
   mosquitto_sub -h <host> -p 1883 -t 'vision/fire-smoke/#' -v
   ```
   Confirm `fire_smoke.alert/1` JSON messages arrive at 1 Hz and `alarm.active` transitions to `true` once `min_hits` detections accumulate within the sliding window.

### Path 2: Standalone Smart AI Camera (`reCamera Pro` / `reCamera 2002`)

- **reCamera Pro**: Pre-install `vision-generic` (`0.1.1`) in the reCamera Pro App Center (`https://<camera-ip>/`), then run the **reCamera Pro** mode in Step 1 with your camera IP, `admin` password, threshold/debounce parameters, and optional `mqtt_host`. Verify live OSD at `https://<camera-ip>/`.
- **reCamera 2002**: Connect over USB (`192.168.42.1`) or PoE/Ethernet LAN, run the **reCamera 2002** mode over SSH (`recamera` user) to install `vision-edge_0.1.0_riscv64.deb` and `fire_smoke_yolo11n_cv181x_int8.cvimodel`. Verify on-device health over SSH:
  ```bash
  curl -fsS http://127.0.0.1:8099/healthz
  ```
  Confirm `"status": "ok"`, `"infer_failed": false`, `"frame_stale": false`, and `"frames"` increasing.

## Which interfaces it exposes

| Interface | Preset | Endpoint / Topic | Protocol / Schema | Notes |
|---|---|---|---|---|
| SenseCraft Web Monitor | `ip_camera_box` | `http://<host>:8082/` (`?lang=en` or `?lang=zh`) | HTTP (`GET` / `POST /api/rtsp`) | Live video overlay, 4 KPI cards, normalized detection table, runtime RTSP switching |
| MQTT Alert Stream | `ip_camera_box` / `ai_camera` | `vision/fire-smoke/<device_id>/<stream_id>` (port `1883`) | MQTT JSON (`fire_smoke.alert/1`) | Published at `1 Hz`; local Mosquitto defaults to anonymous access for PoC — enable ACLs/TLS in production |
| Camera OSD | `ai_camera` (`reCamera Pro`) | `https://<camera-ip>/` | HTTPS | On-camera App Center status and bounding-box overlay |
| Health &amp; Snapshot | `ai_camera` (`reCamera 2002`) | `http://127.0.0.1:8099/healthz`, `/snapshot.jpg` | HTTP (loopback) | JSON readiness (`status`, `frames`, `infer_failed`, `mqtt_connected`) and JPEG snapshot |

### Example `fire_smoke.alert/1` MQTT payload

```json
{
  "schema": "fire_smoke.alert/1",
  "device_id": "rk-fire-smoke",
  "stream_id": "cam-01",
  "timestamp": 1733480001000,
  "frame_width": 1280,
  "frame_height": 720,
  "alarm": {
    "active": true,
    "fire_count": 1,
    "smoke_count": 1,
    "max_confidence": 0.87,
    "consecutive_hits": 5
  },
  "detections": [
    {
      "slot": 0,
      "label": "fire",
      "class_id": 1,
      "confidence": 0.87,
      "cx_pct": 56.8,
      "cy_pct": 41.7,
      "bbox": { "x": 680, "y": 260, "w": 90, "h": 80 }
    }
  ]
}
```

### Data persistence and configuration files (`ip_camera_box`)

Inside the remote deployment folder (`/home/<user>/fire-smoke-vision/`):

| Host path | Container path | Mode | Purpose |
|---|---|---|---|
| `./config/config.yaml` | `/app/config.yaml` | `ro` | `device_id`, `stream_id`, `conf_threshold`, `nms_threshold`, `publish_hz`, `debouncer` (`window_size`, `min_hits`, `cooldown_s`), `mqtt` |
| `./config/mosquitto.conf` | `/mosquitto/config/mosquitto.conf` | `ro` | Local Mosquitto broker configuration (`listener 1883`, `allow_anonymous true`) |
| `./models` | `/app/models` | `rw` (Jetson) / `ro` (RK) | Downloaded `.onnx`/`.rknn` model weights and Jetson on-device compiled `.engine` cache |
| `./data` | `/app/data` | `rw` | Persisted runtime `rtsp_source.json` across container restarts |

## Performance and measured data

### Model evaluation &amp; cross-platform parity (measured)

| Metric | Value | Conditions | Source |
|---|---|---|---|
| Validation mAP@50 (all) | **0.786** | D-Fire val (`1,722` images, 80 epochs, 640×640, YOLO11n) | Measured in this work |
| Validation Precision / Recall | **0.807 / 0.706** | D-Fire val (`1,722` images, 80 epochs, 640×640) | Measured in this work |
| Cross-platform single-frame parity (`RK3576` / `RK3588` / `Orin NX`) | **5 fire + 1 smoke** | Same D-Fire val frame (`smoke` confidence `0.874` / `0.874` / `0.873`) | Measured on hardware |

### Runtime throughput &amp; startup latency (`0.1.0-ippfix`)

Measured on `1280×720` video input (`fire_smoke_alert.mp4` demo stream and local RTSP stream) with the SenseCraft Web Monitor running at its default showcase loop cap (`--fps 5.0`), 1 Hz MQTT publishing enabled, and `640×640` FP16 inference:

| Host | Runtime / Image | Inference latency (`ms`) | Effective loop FPS | First-boot / Warm restart | Notes |
|---|---|---|---|---|---|
| reComputer J40 Series (Orin NX 16GB, JetPack 6.2 / R36.4.3) | TensorRT 10.3 (`0.1.0-ippfix`) | **9.9 ms** avg (median `9.35 ms`, range `8.3–12.4 ms`, n=10) | **~4.5 fps** (showcase cap `5.0 fps`) | **174 s** cold (incl. 8.5 MB FP16 `.engine` build) / **12 s** warm restart | Verified end-to-end: demo fallback, `normal_scene` debounce, live RTSP, `./data` persistence, MQTT |
| reComputer RK3576 Series (Linux `6.1.99`, NPU driver `0.9.8`) | RKNN 2.3.2 (`0.1.0-ippfix`) | **96.0 ms** avg (median `94.6 ms`, range `68.4–126.7 ms`, n=10) | **~3.0–3.1 fps** | **5 s** cold start | Verified end-to-end: demo fallback, `normal_scene` 0 FP, live RTSP, `./data` persistence, MQTT (measured alongside background voice containers) |
| reComputer J30 Series (Orin Nano 8GB, JetPack 6.2 / R36.4.3) | TensorRT 10.3 (`0.1.0-ippfix`) | Not yet benchmarked on `0.1.0-ippfix` | Not yet benchmarked on `0.1.0-ippfix` | Not yet benchmarked on `0.1.0-ippfix` | Identical JetPack 6.2 / TRT 10.3 / `libcudla-12-6` packages verified against J40; shares the same Jetson compose stack |

### Key parameters that affect deployment

Edit `config/config.yaml` and run `docker compose restart` to apply:

- `conf_threshold` (default `0.35`): Minimum per-box confidence score. Raise (e.g., `0.45`–`0.55`) in scenes with intense glare, steam, or orange sodium lamps.
- `debouncer.window_size` (default `8`) &amp; `debouncer.min_hits` (default `5`): Requires at least `min_hits` positive frames within the last `window_size` frames (`1 <= min_hits <= window_size`) before setting `alarm.active = true`. Increase `min_hits` to reduce transient false alarms at the cost of slightly higher trigger latency.
- `debouncer.cooldown_s` (default `5.0`): Seconds to hold `alarm.active = true` after detections clear so downstream alerts do not flap.
- `device_id` &amp; `stream_id`: Determine the MQTT topic `vision/fire-smoke/<device_id>/<stream_id>`. Note that the default Jetson `config.yaml` uses `device_id: orin-nx-fire-smoke` and RK uses `device_id: rk-fire-smoke` — customize them per host in multi-box deployments.

### Known degradation

- **Small or distant plumes**: Very small ignition sources or thin wisps of smoke in wide-angle views may fall below `conf_threshold`; mount cameras covering target bays/yards at practical pixel density.
- **Steam, fog, dust, and orange glare**: Dense industrial steam, vehicle exhaust in cold weather, or direct sunset/headlight glare can resemble smoke or flame. Validate on site footage and adjust `conf_threshold` / `min_hits`.

## Troubleshooting

| Issue | Likely cause | Solution |
|---|---|---|
| `librknnrt.so` not found or ABI mismatch (reComputer RK3576 / RK3588) | Host `/usr/lib/librknnrt.so` missing or wrong version | Verify host factory OS kernel NPU driver and `/usr/lib/librknnrt.so` (`2.3.2`) exist before starting compose. |
| Web Monitor (`:8082`) or MQTT (`:1883`) fails to bind | Host port already in use (`network_mode: host`) | Check `ss -tulpn \| grep -E '8082\|1883'`; stop any conflicting local Mosquitto service or free port `8082`. |
| Container cannot open RTSP stream | Firewall, wrong credentials, or H.265/Ultra 265 codec issue | Test the URL in VLC from the host LAN, verify credentials/special-character URL encoding, and switch camera sub-stream to **H.264**. |
| `eclipse-mosquitto:2.0` pull fails on rate-limited mirrors in Mainland China | Third-party free mirrors (such as `docker.xuanyuan.me`) rate-limiting anonymous pulls | Deploy via the SenseCraft deployment tool (auto-rewrites public images to `docker.m.daocloud.io`) or put `https://docker.m.daocloud.io` first in `/etc/docker/daemon.json`. |
| CUDA error 999 or `libnvinfer.so.10` / `tensorrt` import error (Jetson) | Missing NVIDIA runtime or JetPack 6 TensorRT host libraries | Confirm JetPack 6.x (`dpkg -l libnvinfer10 python3-libnvinfer`), `runtime: nvidia`, and `NVIDIA_VISIBLE_DEVICES=all`. |
| TensorRT `.engine` fails to deserialize after board swap or JetPack upgrade | `.engine` plans are specific to Jetson SoC SM architecture and TensorRT version | Delete `./models/fire_smoke_yolo11n.engine` and restart the container so it rebuilds from `fire_smoke_yolo11n.onnx`. |
| `libcudla.so.1` empty-directory / `Is a directory` error on Jetson (`reComputer J30` / J40) | A prior misconfigured Docker bind-mount pointing to a non-existent `/usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` auto-created an unowned empty directory on the host (`libcudla.so.1` actually lives in `/usr/local/cuda/targets/aarch64-linux/lib/libcudla.so.1`, provided by `libcudla-12-6`) | Verify with `ls -ld /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` and `dpkg -S /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1`. If it is an unowned empty directory, remove it with `sudo rmdir /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` and ensure `0.1.0-ippfix` (which places `/usr/local/cuda/lib64` first in `LD_LIBRARY_PATH`) is used. |
| No video in demo mode vs live RTSP | `RTSP_URL` set to unreachable stream or persisted state in `./data/rtsp_source.json` | Leave `RTSP_URL` empty to test bundled demo clips, or inspect `./data/rtsp_source.json` and `docker logs` for OpenCV stream errors. |

## Data and asset sources

- **Training dataset**: `Stevebirth/fire-ulm-dfire` (originally `gaia-solutions-on-demand/DFireDataset`, `CC0-1.0` with third-party image disclaimer).
- **Model architecture**: YOLO11n (`smoke` class `0`, `fire` class `1`). Ultralytics YOLO weights carry **AGPL-3.0** unless commercially licensed; confirm licensing terms before commercial redistribution.
- **Screenshots**: Captured from the live SenseCraft Web Monitor running real ONNX/RKNN/TensorRT inference on D-Fire `Camera0002` night surveillance sequences.
