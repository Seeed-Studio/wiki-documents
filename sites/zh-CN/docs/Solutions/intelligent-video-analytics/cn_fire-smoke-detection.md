---
description: 为现有 RTSP 监控摄像头接入本地明火与烟雾边缘检测，支持 reComputer RK3576、RK3588、Jetson Orin（J40 / J30）及 reCamera Pro / reCamera 2002 一体机：硬件选型、滑窗防抖、MQTT 接口、部署步骤与实测数据。
title: 户外与园区明火烟雾边缘检测方案：选型、接口、部署与实测数据
sidebar_label: 明火烟雾边缘检测
keywords:
  - 明火检测
  - 烟雾检测
  - 边缘 AI
  - RTSP
  - MQTT
  - YOLO11
  - 滑窗防抖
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
url: https://wiki.seeedstudio.com/cn/solutions/fire-smoke-detection/
generated_from: sensecraft-solutions@fire_smoke_detection
---

:::caution[使用须知 —— 非认证消防辅助告警边界]
**本方案仅为视觉辅助告警参考设计，不是经认证的消防报警或人身安全设备，绝不可替代符合 UL / EN / GB 等强制标准的物理烟感、温感探测器、消防主机或自动灭火联动系统。**

视觉明火与烟雾检测受火焰/烟羽像素尺寸、距离、遮挡、光照、风速扩散、水雾/蒸汽及强逆光/车灯眩光等因素影响，客观存在**漏报（漏检）与误报（误检）风险**。现场必须保留合规物理消防设施；在将 MQTT 告警接入值班或联动流程前，请先使用现场真实摄像头录像验证并调优阈值（`conf_threshold`、`min_hits`、`window_size`）。
:::

## 这套方案是干什么的

将现有局域网 RTSP 监控摄像头接入一台边缘 AI 主机（或直接使用一体化 reCamera AI 摄像头），在本地实时识别初期**烟雾（`smoke`）**与**明火（`fire`）**。模型推理结果经过滑动窗口时间防抖（默认在 `window_size=8` 帧窗口内命中至少 `min_hits=5` 帧触发告警，并保持 `cooldown_s=5.0` 秒冷却）以抑制夜间路灯、车灯等瞬时强光误报，随后通过 MQTT 推送结构化 `fire_smoke.alert/1` JSON 告警载荷，并在 HTTP `8082` 端口提供中英双语 SenseCraft Web 监控面板。

围绕最新 **`0.1.0-ippfix`** 容器镜像（以及摄像头端 `vision-generic` `0.1.1` / `vision-edge` `0.1.0` 运行时），方案提供两条部署路径：

- **IP 摄像头 + 边缘 AI 主机（`ip_camera_box`）**：在 `reComputer RK3576`、`reComputer RK3588`、`reComputer J40`（Jetson Orin NX）或 `reComputer J30`（Jetson Orin Nano 8GB）上运行 Docker Compose（`fire-smoke-vision` + 本地 `eclipse-mosquitto:2.0`）。
  - **留空回退内置演示视频**：部署表单中将 `RTSP_URL` 留空时，容器自动循环播放镜像内置演示片段（`fire_smoke_alert.mp4` 与 `normal_scene.mp4`），未接现场摄像头即可验证画面叠框、滑窗防抖与 MQTT 告警链路。
  - **接入真实 RTSP 摄像头**：在部署表单填写摄像头 `RTSP_URL`——或在 Web 监控面板运行时更新（`POST /api/rtsp`，经 `./data:/app/data` 持久化写入 `./data/rtsp_source.json`，重启不丢失）——即可切换为实时监控流。
- **边缘 AI 摄像头（`ai_camera`）**：直接在 **reCamera Pro**（RV1126B NPU，`vision-generic` `0.1.1`）或 **reCamera 2002**（SG2002 TPU，`vision-edge` `0.1.0`）上运行 INT8 明火烟雾检测与 `temporal_debounce` 防抖，无需外接计算主机，按相同 `fire_smoke.alert/1` 契约输出 MQTT 告警。

- 硬件选型与一键部署：[可部署方案页](https://www.seeedstudio.com.cn/solutions/reference-designs/fire_smoke_detection)

<div class="info-section">
    <ul class="info-list">
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
            </div>
            <div class="info-content">
                <h3>直接复用现有 RTSP 监控，视频不出局域网</h3>
                <p>面向园区、仓储堆场、地下车库与隧道出入口的既有 IP 摄像头，端侧本地完成推理与告警。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="info-content">
                <h3>夜间强光误报抑制</h3>
                <p>基于 D-Fire 含强负样本训练，叠加滑动窗口多帧确认（默认 8 帧命中 5 帧），降低路灯与车灯眩光误报。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>
            </div>
            <div class="info-content">
                <h3>跨平台统一 MQTT 告警契约</h3>
                <p>所有硬件形态统一以 1 Hz 发布 <code>fire_smoke.alert/1</code> JSON 批量载荷，含防抖告警状态与归一化百分比坐标。</p>
            </div>
        </li>
        <li class="info-item">
            <div class="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" /></svg>
            </div>
            <div class="info-content">
                <h3>中英双语监控面板与演示回退</h3>
                <p>内置 SenseCraft Web 控制台，展示 4 项核心指标卡与检测明细；<code>RTSP_URL</code> 留空即可直接回放演示视频验证。</p>
            </div>
        </li>
    </ul>
</div>

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/fire_smoke_detection/architecture-zh-0e54888a.png" alt="明火与烟雾边缘视觉检测系统架构图" />
</div>

*系统架构：现有 RTSP 监控摄像头经局域网接入边缘 AI 主机，本地推理并提供 SenseCraft 监控面板（`HTTP 8082`）与 `fire_smoke.alert/1` 告警输出（`MQTT 1883`）。*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-alert-zh-bb10f737.png" alt="SenseCraft 中文监控面板展示夜间明火与烟雾实时检测框与告警指标" />
</div>

*SenseCraft 监控面板（中文界面）：夜间监控画面同时检出明火（`0.86`）与烟雾（`0.79`），实时更新防抖告警状态与归一化坐标。*

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/Solution/landpage_asset/fire-smoke-detection/panel-dashboard-normal-zh-b0497e1c.png" alt="SenseCraft 监控面板在夜间强路灯眩光场景下保持正常状态零误报" />
</div>

*SenseCraft 监控面板：夜间强路灯眩光场景保持正常监测，零误报。*

## 需要哪些硬件

### 套餐 A：IP 摄像头 + 边缘 AI 主机（`ip_camera_box`）

#### 摄像头

任意输出标准 RTSP 流的固定机位 IP 摄像头均可接入（海康、大华、宇视及通用 ONVIF）。建议固定安装支架并优先使用 H.264 编码以确保跨平台解码稳定。

:::caution[摄像头码流建议]
- 若摄像头（如宇视）默认启用 **Ultra 265 / H.265**，建议先在摄像头 Web 管理页切换为 **H.264**，减少 OpenCV/FFmpeg 解码兼容问题。
- 部署前请先在同局域网机器用 VLC 验证 `rtsp://<user>:<pass>@<ip>:554/...` 可正常播放。
- 避免机位正对强逆光或近距离车辆远光灯；如现场强眩光难以规避，可适当调高 `conf_threshold` 与 `min_hits`。
:::

#### 边缘计算主机

| | 主机 | 加速后端与运行时 | 模型与精度 | 镜像版本（`0.1.0-ippfix`） | 空闲磁盘 | 验证状态 |
|---|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/3/5/3576_gif_26__3_1.gif" alt="reComputer RK3576" width="110" /> | [reComputer RK3576 系列](https://www.seeedstudio.com/reComputer-RK3576-30-p-6815.html)<br />瑞芯微 NPU（6 TOPS） | RKNN Lite（宿主只读挂载 `librknnrt.so` `2.3.2`） | `fire_smoke_yolo11n.rk3576.rknn`<br />FP16，640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | 已完成 `0.1.0-ippfix` 端到端真机验收 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/3/5/3588_26__1.png" alt="reComputer RK3588" width="110" /> | [reComputer RK3588 系列](https://www.seeedstudio.com/reComputer-RK3588-30-p-6817.html)<br />瑞芯微 NPU | RKNN Lite（宿主只读挂载 `librknnrt.so` `2.3.2`） | `fire_smoke_yolo11n.rk3588.rknn`<br />FP16，640×640 | `fire-smoke-vision-rk:0.1.0-ippfix` | ≥ 4 GB | 已完成三端同帧一致性真机实测 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010_1.jpg" alt="reComputer J40 系列" width="110" /> | [reComputer J40 系列](https://www.seeedstudio.com/reComputer-Super-J4012-p-6443.html)<br />Jetson Orin NX（8GB / 16GB） | TensorRT 10.3 + 宿主 `libcudart`（JetPack 6.x） | `fire_smoke_yolo11n.onnx` → 本机自动构建 FP16 `.engine`（640×640） | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | 已完成 `0.1.0-ippfix` 端到端真机验收 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/-/1-114110311-recomputer-super-j3010-nano-8g.jpg" alt="reComputer J30 系列" width="110" /> | [reComputer J30 系列](https://www.seeedstudio.com/reComputer-Super-J3011-p-6444.html)<br />Jetson Orin Nano 8GB | TensorRT 10.3 + 宿主 `libcudart`（JetPack 6.x） | `fire_smoke_yolo11n.onnx` → 本机自动构建 FP16 `.engine`（640×640） | `fire-smoke-vision-jetson:0.1.0-ippfix` | ≥ 8 GB | 复用 Jetson 容器栈，JetPack 6.2 CUDA/TRT/cuDLA 包已核实与 J40 一致（`0.1.0-ippfix` 独立吞吐待补测） |

### 套餐 B：边缘 AI 摄像头（`ai_camera`，独立一体机）

| | 摄像头 | 加速后端与运行时 | 模型与精度 | 输出接口 | 验证状态 |
|---|---|---|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/1/0/100021896main_4.jpg" alt="reCamera Pro" width="110" /> | [reCamera Pro](https://www.seeedstudio.com/reCamera-Pro-p-5984.html)<br />RV1126B NPU | `vision-generic` `0.1.1`（应用中心，HTTPS 443） | `fire_smoke_yolo11n.rv1126b.int8.rknn`（INT8） | 机内应用中心 OSD（`https://<camera-ip>/`）、可选 MQTT（`1883`） | 端到端实机验证进行中 |
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/2/-/2-102991894.jpg" alt="reCamera 2002" width="110" /> | [reCamera 2002](https://www.seeedstudio.com/reCamera-2002-8GB-p-6251.html)<br />SG2002 TPU | `vision-edge` `0.1.0`（SSH `.deb` 安装） | `fire_smoke_yolo11n_cv181x_int8.cvimodel`（INT8） | 本机回环 `/healthz` 与 `/snapshot.jpg`（`127.0.0.1:8099`）、可选 MQTT（`1883`） | 已完成真机部署验证（`vision-edge`） |

### 平台前置条件

- **边缘计算主机（`ip_camera_box`）**：
  - 宿主机已安装 Docker 与 `docker compose` v2。
  - 服务使用 `network_mode: host`，请确保宿主机 `8082`（Web 监控面板）与 `1883`（本地 Mosquitto）端口未被占用（若宿主机已运行 Mosquitto 请先停用）。
  - **reComputer RK3576 / RK3588**：宿主机需具备与内核 NPU 驱动匹配的 `/usr/lib/librknnrt.so`（`2.3.2`）供只读挂载（镜像内不打包 `librknnrt.so`）。RK3588 请确保 `./models` 目录仅保留对应的 `.rknn` 模型。
  - **reComputer J40 / J30（Jetson Orin）**：需 JetPack 6.x（L4T R36.x）、NVIDIA 容器运行时（`runtime: nvidia`）、宿主 CUDA（`/usr/local/cuda`，含 `libcudla-12-6` 提供的 `libcudart.so.12` 与 `libcudla.so.1`）、TensorRT 10.3 动态库（`libnvinfer10`：`libnvinfer.so.10`、`libnvinfer_plugin.so.10`、`libnvonnxparser.so.10`）及 Python 绑定（`python3-libnvinfer`，位于 `/usr/lib/python3.10/dist-packages/tensorrt`）。容器首次启动时会通过 Python `tensorrt.Builder` 自动将下载的 `.onnx` 编译为本机 FP16 `/app/models/fire_smoke_yolo11n.engine`（约 8.5 MB），需等待约 **3 分钟**请勿中断（reComputer J40 Orin NX 16GB 实测首启 **174 秒**；后续重启直接复用缓存引擎，约 12 秒就绪）。

## 现场怎么部署

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com.cn/solutions/reference-designs/fire_smoke_detection" target="_blank">
        <strong>在可部署方案页查看完整选型与一键部署步骤</strong>
    </a>
</div>

### 锁定镜像版本（`0.1.0-ippfix`）

| 平台 | 镜像与摘要（Digest） |
|---|---|
| Jetson（J40 / J30） | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-jetson:0.1.0-ippfix@sha256:336b5566f13c95781c8b2aec0355173b410cfacb5ad1918face5878d1014c74f` |
| Rockchip（RK3576 / RK3588） | `sensecraft-missionpack.seeed.cn/solution/fire-smoke-vision-rk:0.1.0-ippfix@sha256:8d6aebcd593e11bb9cc3ced304df97c0e5f8fedfe9a6cffbfece066b4235347a` |
| 本地 MQTT Broker | `eclipse-mosquitto:2.0` |

### 路径一：边缘 AI 主机（`reComputer RK3576 / RK3588 / J40 / J30`）

1. **选择目标与填写 SSH 凭据**：在可部署方案页选择 **IP 摄像头 + 边缘 AI 主机**，按设备选择 `rk3576_remote`、`rk3588_remote`、`jetson_remote` 或 `j30_remote`（本机直装选对应 `*_local`），填写主机 IP、SSH 用户名（默认 `recomputer`，如系统镜像为 `nvidia` 或其他用户请按实际修改）与密码。
2. **选择视频输入路径（`RTSP_URL`）**：
   - **演示模式（推荐首次验证）**：将表单中的 `rtsp_url` **留空**，容器自动回退播放内置演示视频（`fire_smoke_alert.mp4` 与 `normal_scene.mp4`）。
   - **真实摄像头 RTSP 模式**：填入局域网摄像头 RTSP 地址，例如 `rtsp://user:pass@192.168.1.64:554/media/video1`。
   - 启动后在 Web 监控面板修改 RTSP 地址（`POST /api/rtsp`）时，配置会通过 `./data:/app/data` 持久化写入 `./data/rtsp_source.json`，容器重启不丢失。
3. **等待服务就绪**：
   - **reComputer RK3576 / RK3588**：自动下载对应 `.rknn` 模型，约 5 秒启动就绪。
   - **reComputer J40 / J30**：自动下载 `fire_smoke_yolo11n.onnx` 至 `./models`，通过私有只读路径挂载宿主机 JetPack 6 CUDA 与 TensorRT 10.3（`/usr/local/cuda`、`/host-trt`、`/host-python/tensorrt`、`/host-arch-libs`），首次启动在 `./models` 内自动生成 FP16 `fire_smoke_yolo11n.engine`（J40 约 3 分钟），后续重启直接复用缓存引擎。
4. **打开 SenseCraft Web 监控面板**：浏览器访问 `http://<主机地址>:8082/?lang=zh`（英文界面 `?lang=en`），确认实时画面叠框、4 项核心指标卡与检测明细正常刷新。
5. **验证 MQTT 告警接收**：在主机或同局域网设备订阅 `1883` 端口：
   ```bash
   mosquitto_sub -h <主机地址> -p 1883 -t 'vision/fire-smoke/#' -v
   ```
   确认每秒收到 `fire_smoke.alert/1` JSON 载荷，且连续命中达到 `min_hits` 时 `alarm.active` 变为 `true`。

### 路径二：独立边缘 AI 摄像头（`reCamera Pro` / `reCamera 2002`）

- **reCamera Pro**：先在摄像头应用中心（`https://<camera-ip>/`）预装 `vision-generic`（`0.1.1`），随后在部署步骤 1 选择 **reCamera Pro** 模式，填写摄像头 IP、`admin` 密码、阈值/防抖参数与可选 `mqtt_host`，激活后在 `https://<camera-ip>/` 确认实时 OSD 检测框。
- **reCamera 2002**：通过 USB（`192.168.42.1`）或以太网/PoE 连接，在部署步骤 1 选择 **reCamera 2002** 模式并通过 SSH（用户 `recamera`）安装 `vision-edge_0.1.0_riscv64.deb` 与 `fire_smoke_yolo11n_cv181x_int8.cvimodel`。部署完成后通过 SSH 检查健康接口：
  ```bash
  curl -fsS http://127.0.0.1:8099/healthz
  ```
  确认返回 `"status": "ok"`、`"infer_failed": false`、`"frame_stale": false` 且 `"frames"` 持续增长。

## 有哪些接口

| 接口 | 适用套餐 | 地址 / Topic | 协议 / 契约 | 说明 |
|---|---|---|---|---|
| SenseCraft Web 监控面板 | `ip_camera_box` | `http://<host>:8082/`（`?lang=zh` / `?lang=en`） | HTTP（`GET` / `POST /api/rtsp`） | 实时视频叠框、4 项 KPI 指标卡、归一化坐标明细表、运行时 RTSP 切换 |
| MQTT 告警流 | `ip_camera_box` / `ai_camera` | `vision/fire-smoke/<device_id>/<stream_id>`（端口 `1883`） | MQTT JSON（`fire_smoke.alert/1`） | 默认 1 Hz 发布；本地 Mosquitto 默认匿名接入仅适用于 PoC，生产环境请启用鉴权 ACL/TLS |
| 摄像头本地 OSD | `ai_camera`（`reCamera Pro`） | `https://<camera-ip>/` | HTTPS | 机内应用中心状态与实时检测框叠加 |
| 健康检查与抓图 | `ai_camera`（`reCamera 2002`） | `http://127.0.0.1:8099/healthz`、`/snapshot.jpg` | HTTP（本机回环） | 运行时 JSON 就绪状态（`status`、`frames`、`infer_failed`、`mqtt_connected`）与 JPEG 抓图 |

### `fire_smoke.alert/1` MQTT 载荷示例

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

### 持久化与配置文件路径（`ip_camera_box`）

远端部署目录位于 `/home/<user>/fire-smoke-vision/`：

| 宿主机路径 | 容器内路径 | 挂载权限 | 用途 |
|---|---|---|---|
| `./config/config.yaml` | `/app/config.yaml` | `ro` | `device_id`、`stream_id`、`conf_threshold`、`nms_threshold`、`publish_hz`、`debouncer`（`window_size`、`min_hits`、`cooldown_s`）、`mqtt` |
| `./config/mosquitto.conf` | `/mosquitto/config/mosquitto.conf` | `ro` | 本地 Mosquitto 配置（`listener 1883`、`allow_anonymous true`） |
| `./models` | `/app/models` | `rw`（Jetson）/ `ro`（RK） | 下载的 `.onnx`/`.rknn` 模型与 Jetson 本机编译缓存的 `.engine` |
| `./data` | `/app/data` | `rw` | 运行时 `rtsp_source.json` 持久化目录，容器重启后保留 |

## 性能与实测数据

### 模型评估与跨平台同帧一致性（已实测）

| 指标 | 数值 | 测试条件 | 来源 |
|---|---|---|---|
| 验证集 mAP@50（all） | **0.786** | D-Fire val（`1,722` 张，80 epochs，640×640，YOLO11n） | 已有实测 |
| 验证集 Precision / Recall | **0.807 / 0.706** | D-Fire val（`1,722` 张，80 epochs，640×640） | 已有实测 |
| 三端同帧检测一致性（`RK3576` / `RK3588` / `Orin NX`） | **5 fire + 1 smoke** | 同一张 D-Fire val 正样本（`smoke` 置信度 `0.874` / `0.874` / `0.873`） | 真机实测 |

### 运行时吞吐与启动耗时（`0.1.0-ippfix`）

测试条件：`1280×720` 视频源（内置 `fire_smoke_alert.mp4` 演示流及本地 RTSP 流），SenseCraft 监控面板采用默认循环上限（`--fps 5.0`）、开启 1 Hz MQTT 推送、`640×640` FP16 推理：

| 检测主机 | 运行时 / 镜像 | 单帧推理耗时（`ms`） | 有效循环帧率（FPS） | 首次启动 / 热重启耗时 | 说明 |
|---|---|---|---|---|---|
| reComputer J40 系列（Orin NX 16GB，JetPack 6.2 / R36.4.3） | TensorRT 10.3（`0.1.0-ippfix`） | **9.9 ms** 均值（中位 `9.35 ms`，区间 `8.3–12.4 ms`，n=10） | **约 4.5 fps**（面板上限 `5.0 fps`） | 首启 **174 秒**（含 8.5 MB FP16 `.engine` 编译）/ 热重启 **12 秒** | 端到端实测通过：演示流回退、`normal_scene` 防抖抑制、实时 RTSP、`./data` 持久化、MQTT |
| reComputer RK3576 系列（Linux `6.1.99`，NPU 驱动 `0.9.8`） | RKNN 2.3.2（`0.1.0-ippfix`） | **96.0 ms** 均值（中位 `94.6 ms`，区间 `68.4–126.7 ms`，n=10） | **约 3.0–3.1 fps** | 首启 **5 秒** | 端到端实测通过：演示流回退、`normal_scene` 零误报、实时 RTSP、`./data` 持久化、MQTT（宿主机并行运行后台语音容器） |
| reComputer J30 系列（Orin Nano 8GB，JetPack 6.2 / R36.4.3） | TensorRT 10.3（`0.1.0-ippfix`） | 暂无 `0.1.0-ippfix` 独立吞吐数据 | 暂无 `0.1.0-ippfix` 独立吞吐数据 | 暂无 `0.1.0-ippfix` 独立吞吐数据 | 已核实 JetPack 6.2 / TRT 10.3 / `libcudla-12-6` 包版本与 J40 一致，复用同一 Jetson 容器栈 |

### 影响部署效果的关键参数

编辑 `config/config.yaml` 后执行 `docker compose restart` 生效：

- `conf_threshold`（默认 `0.35`）：单帧最低置信度阈值。若现场存在强逆光、工业蒸汽或橙色钠灯干扰，可适当上调（如 `0.45`–`0.55`）。
- `debouncer.window_size`（默认 `8`）与 `debouncer.min_hits`（默认 `5`）：滑动窗口内至少命中 `min_hits` 帧（满足 `1 <= min_hits <= window_size`）才置位 `alarm.active = true`。调高 `min_hits` 可进一步压低瞬时误报，但会略微增加告警触发延迟。
- `debouncer.cooldown_s`（默认 `5.0`）：检测消失后保持告警状态的冷却秒数，防止告警状态抖动。
- `device_id` 与 `stream_id`：决定 MQTT 发布主题 `vision/fire-smoke/<device_id>/<stream_id>`。默认配置中 Jetson 使用 `orin-nx-fire-smoke`、RK 使用 `rk-fire-smoke`，多机部署时建议按设备编号区分。

### 已知退化边界

- **远距小目标与稀薄烟羽**：大广角远景中的极小火苗或初期稀薄烟雾可能因像素占比过低导致置信度不足，部署时应保证重点防护区域具有足够像素密度。
- **水雾、蒸汽、扬尘与橙色强光**：低温车辆尾气、工业水汽、大雾或日落/车灯直射可能被误判为烟雾或明火，务必用现场录像调优 `conf_threshold` 与 `min_hits`。

## 常见问题与排障

| 问题现象 | 常见原因 | 处理方式 |
|---|---|---|
| 找不到 `librknnrt.so` 或 ABI 版本不匹配（reComputer RK3576 / RK3588） | 宿主机缺少 `/usr/lib/librknnrt.so` 或版本非 `2.3.2` | 确认使用出厂系统镜像且宿主机 `/usr/lib/librknnrt.so`（`2.3.2`）与内核 NPU 驱动匹配。 |
| Web 面板（`:8082`）或 MQTT（`:1883`）端口冲突 | 服务使用 `network_mode: host`，宿主机已有进程占用端口 | 运行 `ss -tulpn \| grep -E '8082\|1883'` 排查并停用冲突服务（如宿主机原生 Mosquitto）。 |
| 容器无法拉取 RTSP 视频流 | 网络/防火墙拦截、鉴权失败或 H.265/Ultra 265 编码不兼容 | 先在同一局域网用 VLC 测试该 RTSP 地址，核对账号密码 URL 编码，并将摄像头码流切为 **H.264**。 |
| 国内环境拉取 `eclipse-mosquitto:2.0` 被镜像源限流 | 部分第三方免费源（如 `docker.xuanyuan.me`）限制匿名拉取 | 使用 SenseCraft 部署工具自动重写至 `docker.m.daocloud.io`，或在 `/etc/docker/daemon.json` 将 `https://docker.m.daocloud.io` 置于首位。 |
| Jetson 报 CUDA error 999 或缺少 `libnvinfer.so.10` / `tensorrt` 模块 | 宿主机未安装 JetPack 6 TensorRT 运行时或未启用 `runtime: nvidia` | 核对 `dpkg -l libnvinfer10 python3-libnvinfer`、`runtime: nvidia` 与 `NVIDIA_VISIBLE_DEVICES=all`。 |
| 更换 Jetson 型号或升级 JetPack 后 `.engine` 反序列化失败 | TensorRT `.engine` 与芯片架构（SM）及 TRT 版本强绑定 | 删除 `./models/fire_smoke_yolo11n.engine` 并重启容器，触发从 `fire_smoke_yolo11n.onnx` 重新编译。 |
| Jetson（`reComputer J30` / J40）报 `libcudla.so.1` 空目录 / `Is a directory` | 历史容器错误将不存在的 `/usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` 作为文件挂载源，导致 Docker 在宿主机自动创建了无包归属的空目录（`libcudla.so.1` 实际位于 `/usr/local/cuda/targets/aarch64-linux/lib/libcudla.so.1`，由 `libcudla-12-6` 提供） | 执行 `ls -ld /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` 与 `dpkg -S /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1` 核查；确认系无归属空目录后执行 `sudo rmdir /usr/lib/aarch64-linux-gnu/nvidia/libcudla.so.1`，并确保使用 `0.1.0-ippfix`（`LD_LIBRARY_PATH` 将 `/usr/local/cuda/lib64` 置于最前）。 |
| 留空演示流与真实 RTSP 切换异常 | `RTSP_URL` 指向不可达地址，或 `./data/rtsp_source.json` 持久化了旧 RTSP 配置 | 核对容器日志（`docker logs`）及 `./data/rtsp_source.json`；需回退演示模式时清空配置并重启。 |

## 数据与素材出处

- **训练数据集**：`Stevebirth/fire-ulm-dfire`（原 `gaia-solutions-on-demand/DFireDataset`，`CC0-1.0` 协议，含第三方原始图片免责声明）。
- **模型架构**：YOLO11n（类别 `0: smoke`、`1: fire`）。Ultralytics YOLO 权重默认遵循 **AGPL-3.0** 许可（除非获得商业授权），商业分发前请确认许可条款。
- **界面截图**：取自 SenseCraft Web 监控面板在 D-Fire `Camera0002` 夜间真实监控序列上的 ONNX/RKNN/TensorRT 实际推理输出。
