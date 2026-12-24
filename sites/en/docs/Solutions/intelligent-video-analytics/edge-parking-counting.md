---
description: Count car-park entries and exits with your existing gate cameras and publish live free spaces — hardware, deployment, interfaces and measured data on Jetson and RK hosts
title: Parking Entry/Exit Vehicle Counting — Selection, Deployment and Measured Data
sidebar_label: Parking Vehicle Counting
keywords:
  - parking vehicle counting
  - entry exit counting
  - free parking spaces
  - parking guidance sign
  - line crossing counter
  - Jetson Orin Nano
  - RK3588
  - RK3576
  - YOLOX
  - MQTT
image: https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg
slug: /solutions/edge-parking-counting
sidebar_position: 21
last_update:
  date: 12/24/2026
  author: seeed-solutions-hub
createdAt: '2026-10-09'
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/solutions/edge-parking-counting/
generated_from: sensecraft-solutions@76f6c0f
---

:::caution[Before you use it]
One set takes one camera, covering one entrance. Counting relies on vehicles crossing a line drawn on the picture; vehicles that are hidden or do not cross the line are not counted.
:::

## What this solution does

Know how many spaces are left without burying loops in every lane or fitting barrier counters. After deployment you drag a counting line onto the picture in a browser; each vehicle crossing it counts as an entry or exit, and vehicles inside and free spaces go live to your MQTT broker, ready to drive a free-space sign or a parking system. It fits mall and office car parks as well as campus and factory gates.

- Deployment package (Docker Compose and configuration): [github.com/suharvest/sensecraft-solutions](https://github.com/suharvest/sensecraft-solutions/tree/main/solutions/parking-entry-exit-counting)
- Selection and deployment: [reference design page](https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>Video stays on site</h3>
                <p>The picture is analysed on the host next to the gate; only counts leave it.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>Counts on the crossing</h3>
                <p>On a reComputer J30 Series all 41 crossings were counted in the right direction; see "Performance and measured data".</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>Use the cameras you have</h3>
                <p>Existing RTSP network cameras at the gate connect directly; no loops, no barrier changes.</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>In and out, by vehicle type</h3>
                <p>Each crossing record carries the direction and the vehicle type (car, motorcycle, bus, truck).</p>
            </div>
        </li>
    </ul>
</div>

### On a real device

The counting host's browser counting-line editor (`/counting/editor`, default English with an EN/ZH language toggle) and live preview: the yellow line is the counting line, each vehicle carries a track ID and confidence, and the right panel shows vehicles inside, free spaces and today's totals.

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-1-crossing-20261222-4b2c7038.jpg" alt="Entry/exit counting: minivan #114 crossing the line inbound; 5/120 inside, 115 free, 7 in and 2 out today"/>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/wiki/reference-design/edge_parking_counting/panel-counting-2-totals-20261222-b42343b1.jpg" alt="Later in the same clip: red car #174 heading out; 7/120 inside, 113 free, 11 in and 4 out today"/>
</div>

The input for both screenshots is public parking-lot footage (Pixabay video 29947, Pixabay Content License), not footage from a customer site.

## Hardware you need

Two deployment presets are available:

- **IP Camera + Edge Compute Box (`ip_camera_box`)**: Keep your existing entrance RTSP camera and add one counting host plus an MQTT broker (an existing broker or Mosquitto).
- **Smart AI Camera (`ai_camera`)**: Run vehicle line-crossing counting directly on a **reCamera Pro** (`vision-generic` 0.1.1, RV1126B NPU) or **reCamera 2002** (`vision-edge` 0.2.0, SG2002 TPU) without an external compute host, publishing the same `parking.crossing/1` and `parking.occupancy/1` MQTT topics (hardware end-to-end verification on `reCamera Pro` and `reCamera 2002` is pending).

**① Gate camera (`ip_camera_box`)**: an existing network camera with an RTSP stream in H.264 or H.265 (recommended keyframe/GOP interval ≤ 2 s), fixed on the lane.

**② Counting host (`ip_camera_box`)**: pick one; one host per camera.

| | Counting host | Measured speed | Choose it when |
|---|---|---:|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer Super J3011" width="110" /> | [reComputer Super J3011](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br/>Jetson Orin Nano, JetPack 6.2 | 30 fps | Vehicles drive through at normal speed |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer Super J4012" width="110" /> | [reComputer Super J4012](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br/>Jetson Orin NX, JetPack 6.2 | Same package as J30 | The host also runs other models |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 Series](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br/>On-board NPU | 30 fps | Normal-speed traffic, cost comes first |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 Series](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br/>On-board NPU | about 3 fps | Barrier gates where vehicles slow down or stop |

J30 and RK3576 speeds were measured with 640×360 input at 30 fps; RK3588 with 1280×720 input at 5 fps.

The counting host, camera and MQTT broker share a LAN or can reach each other. The first deployment downloads the app (about 0.5–0.7 GB) and models; after that it runs offline.

## Deploying on site

### 1. Mount the camera

:::tip[Vehicles must pass fully across the line]
Fix the camera on the lane so vehicles enter on one side of the picture and leave on the other. On an RK3588 host a vehicle has to stay in view for about 1 s or longer around the line to be counted reliably, which suits gates with a barrier.
:::

### 2. Install the software: three steps

Device-by-device steps are on the reference design page; this is the outline.

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/parking-entry-exit-counting" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}>Choose a setup and deploy 🖱️</font></span></strong>
    </a>
</div><br />

1. **Deploy the counting host**: enter the camera's RTSP address (recommended GOP / keyframe interval ≤ 2 s), the MQTT broker and the total number of spaces; deployment checks the board's runtime libraries and, on RK3576 / RK3588 Debian 12 boards whose kernel lacks `nf_tables`, switches Docker to `iptables-legacy` automatically when `sudo` is available.
2. **Draw the counting line**: open `http://<device-ip>:8080/counting/editor` (defaults to English with an EN/ZH toggle), drag the line across the lane, pick which side means "IN", click **Save** (persisted in `data/app-options.override.json`), and set **Vehicles inside now**.
3. **Check**: after a vehicle crosses, the in or out count on `/counting/editor` goes up by one and a `.../crossing` + `.../occupancy` pair arrives over MQTT.

### 3. Bench testing without a physical camera or broker (optional)

- **Temporary anonymous MQTT broker**:

```bash
printf 'listener 1883 0.0.0.0\nallow_anonymous true\n' > /tmp/mosquitto.conf
docker run -d --rm --name mosquitto -p 1883:1883 \
  -v /tmp/mosquitto.conf:/mosquitto/config/mosquitto.conf:ro eclipse-mosquitto:2
```

- **Local RTSP test stream from an MP4 clip**: start a local RTSP server (such as MediaMTX listening on port `8554`) on a LAN host and loop the clip with a short keyframe interval so startup does not hit `open_timeout_s = 8.0 s`:

```bash
ffmpeg -re -stream_loop -1 -i <video.mp4> \
  -c:v libx264 -preset veryfast -g 15 -bf 0 -an \
  -f rtsp -rtsp_transport tcp rtsp://<host-ip>:8554/gate
```

### Troubleshooting notes

- **`HTTP 503` on `/healthz` or `add timed out after 8.0s` in container logs**: verify RTSP reachability and H.264/H.265 codec match, and ensure the camera or test stream keyframe/GOP interval is ≤ 2 s (re-encode MP4 bench clips with `-g 15 -bf 0`).
- **`iptables: Failed to initialize nft` on RK3576 / RK3588**: switch to legacy iptables (`sudo update-alternatives --set iptables /usr/sbin/iptables-legacy && sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy && sudo systemctl restart docker`).
- **Port conflict on `8080` or `8099`**: change **Counter service port** (`http_port`) or **Status port** (`health_port`, supported on Jetson, RK3588, and RK3576) in Step 1.
- **`Permission denied` accessing `data/`**: the container runs as `root` and sets `data/` (`state_dir`) to `0700`; use `sudo` when inspecting `data/app-options.override.json` or cleaning up the deployment directory.
- **`HTTP 429` on `/preview.jpg` in browser console**: benign rate limit (1 frame/s per stream) when reloading within 1 s; the next snapshot loads normally.

## Interfaces

Counts go over MQTT to your broker; configuration and status use HTTP.

- **Free-space sign / parking system**: subscribe to the lot-status topic and read free spaces; switch to "Full" at zero.
- **Traffic statistics**: subscribe to the crossing topic and count by direction and vehicle type.
- **Several entrances**: deploy one set per entrance and sum them by site ID upstream.

| Topic / port | Content |
|---|---|
| MQTT `<site>/parking/<entrance>/crossing` | One per crossing: direction (in / out), vehicle type, confidence, vehicles inside and free spaces after the crossing |
| MQTT `<site>/parking/<entrance>/occupancy` | Vehicles inside, total spaces, free spaces, today's entries and exits; sent after every crossing |
| HTTP `8080` (configurable) `/counting/editor` | Bilingual counting-line editor (defaults to English with EN/ZH toggle): draw/save line, swap IN/OUT, set vehicles inside, live counts |
| HTTP `8080` (configurable) `/preview` | Legacy read-only browser preview page (picture, bounding boxes, counts) |
| HTTP `8099` (configurable via `health_port`) `/healthz` | Service readiness, decode backend, and processing rate |

## Performance and measured data

### Counts and processing speed

| Device | Input | Processing speed | Count result |
|---|---|---|---|
| reComputer J30 Series (Orin Nano) | 640×360, 30 fps | 29.98 fps, per-frame analysis p50 3.6 ms (measured) | All 41 crossings counted, every direction correct (measured) |
| reComputer RK3576 Series | 640×360, 30 fps | 30.0 fps, container CPU 14.9%, memory 95 MiB (measured) | 19 crossing events: 9 in, 10 out (measured) |
| reComputer RK3588 Series | 1280×720, 5 fps | 3.0 fps, per-frame analysis p50 17.8 ms (measured) | 107 crossing events (measured) |

All inputs are a synthetic test clip: one vehicle image crossing back and forth on a grey background. The RK3588 processes about 3 fps, below the 5 fps input, so a vehicle has to stay near the line for about 1 s or longer.

Reproduce: `sensecraft-solutions/solutions/parking-entry-exit-counting` (deployment package) with the synthetic clip `count-synthetic-120s.mp4`

### Models and runtimes

| Device | Vehicle detection | Runtime |
|---|---|---|
| reComputer J30 / J40 Series | YOLOX, 416×416, FP16 | TensorRT, NVDEC hardware decode |
| reComputer RK3588 / RK3576 Series | YOLOX, 416×416, INT8 (w8a8) | RKNN, MPP hardware decode |
| reCamera Pro (`ai_camera` preset) | YOLOv8n (`yolo8n_rawhead_int8.rknn`) | `vision-generic` 0.1.1, RV1126B NPU |
| reCamera 2002 (`ai_camera` preset) | YOLO11n (`yolo11n_detection_cv181x_int8.cvimodel`) | `vision-edge` 0.2.0, SG2002 TPU |

Parameters that affect counting (deployment package `config/counting*.json`):

- `counting.line` / `in_side`: line position and which side counts as "in"; change them on the preview page after deployment.
- `counting.min_track_frames`: a vehicle must be tracked for at least 3 consecutive frames before it counts, so at low frame rates it needs to stay in view longer.
- `counting.capacity`: total spaces; free spaces = total − vehicles inside.

### Known degradation

- **Tailgating and parallel occlusion**: When following distances are under 1 m or two vehicles cross simultaneously side by side, bounding boxes can merge or occlude, causing undercounts or flipped direction vectors. Physical lane dividers are recommended.
- **Pedestrian and bike interference**: The model is trained on motor vehicles. Dense pedestrian crossings or motorbikes passing tightly beside a car can fragment tracking IDs.
- **Speed and tracking frames**: Crossing the counting line requires at least 3 tracked frames. Gate lanes should have an advisory speed limit ≤ 15 km/h; high-speed drive-throughs can cause missed counts.

## Data and asset sources

- Preview screenshots use public parking-lot footage (Pixabay video 29947, Pixabay Content License).
- The benchmark table uses a synthetic test clip (`count-synthetic-120s.mp4`); the original source of its vehicle cutout is still to be confirmed.
- Detection model code YOLOX: Apache-2.0.
