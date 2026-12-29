---
description: 使用一台 reCamera Pro 驱动完整的多摄像头 Frigate NVR 安防系统——主机端无需 AI 算力，支持开放词汇自定义标签搜索、跨摄像头联动和一键取证导出。
title: 使用 reCamera Pro 和 Frigate Link 构建多摄像头安防系统
keywords:
  - 边缘 AI
  - reCamera
  - Frigate
  - NVR
  - Frigate Link
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate_link
sidebar_position: 6
last_update:
  date: 12/28/2026
  author: Rick
createdAt: 2026-12-15T00:00:00.000Z
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/cn/recamera_pro_frigate_link/
---

# 使用 reCamera Pro 和 Frigate Link 构建多摄像头安防系统

在传统的开源安防系统中，所有摄像头的 RTSP 视频流汇聚到 Frigate NVR 主机，由主机解码每一路视频流，并使用 CPU、独立 GPU 或 Coral TPU 运行目标检测。随着摄像头数量增加，通常会出现三个问题：

- **主机算力需求和硬件成本高。** 摄像头越多，实时推理任务就越多。普通迷你电脑、NAS 或 Raspberry Pi 可能难以同时运行多个 YOLO 检测流水线。
- **检测类别受限于固定模型。** Frigate 的内置模型通常只支持固定的 COCO 类别，例如 `person` 和 `car`。识别安全帽、火焰、工作服或其他特定物品通常需要单独训练和部署模型。
- **跨摄像头联动和证据收集繁琐。** 主摄像头发现异常后，仍需在走廊、仓库等相关摄像头中查找同一时段的画面，再逐一导出录像。

借助 Seeed Studio reCamera Pro 的设备端 NPU（RV1126B）和 App Center v2，我们推出了轻量级桥接应用 **Frigate Link**（`frigate-link`）。reCamera Pro 在本地对自身视频流运行 AI 检测。Frigate Link 将检测结果转发给 Frigate，并在其他已配置的 RTSP 摄像头上触发联动事件，实现同步录像和多摄像头导出。

您将获得：

- **主机端无需 AI 推理（`detection_fps = 0.0`）。** 目标检测在 reCamera Pro 的边缘 NPU 上运行。Frigate 主机禁用检测（`detect.enabled: false`），仅负责视频转发和录像留存。
- **订阅多个检测源。** Frigate Link 连接到 reCamera Pro 本地的 Result Hub v2。它支持内置 RKNN 检测模型（例如 `yolox_s`），以及 App Center 中的开放词汇检测、跌倒检测、个人防护装备检测、目标检测和声音检测等应用。
- **一台摄像头触发，多台摄像头联动，一键取证。** 当 reCamera Pro 主通道发出警报时，Frigate 会保存带有边缘端绘制的检测框的快照，并可在普通 RTSP 摄像头（海康威视、大华等）上触发联动事件，保留同一时段的录像。事件结束后，相关录像会自动打包为多摄像头导出案件。
- **轻量运行，支持离线重试。** `frigate-link` 使用 Python 标准库实现，在 CPU 上接收检测结果并发送联动请求。它支持局域网 HTTP（`:5000`）和使用 JWT 身份验证的 HTTPS（`:8971`），内置离线重试队列（RetrySpool），并可实时应用配置更改。

## 架构与工作原理

联动流程分为三个阶段：

1. **视频流与 AI 解耦。** reCamera Pro 和其他摄像头将各自的 RTSP 视频流接入 Frigate 的 go2rtc。Frigate 主机禁用目标检测（`detect.enabled: false`），仅保留录像缓冲和低帧率快照（`fps: 2`）。
2. **多帧去抖确认。** `frigate-link` 订阅本地 Result Hub v2 的检测结果，根据配置筛选来源和类别，并在滑动窗口内确认命中情况。例如，置信度不低于 0.5 的检测结果必须在 3 秒内至少命中 3 帧，才会触发警报。
3. **跨摄像头联动与取证归档。**
   - 警报触发时，Frigate Link 为主摄像头创建手动事件，通过 `draw.boxes` 将边缘端检测框绘制到快照上，并为关联的普通摄像头创建联动事件。
   - 当目标消失且静默冷却时间（`cooldown_sec`）结束，或事件达到最长持续时间（`max_event_sec`）时，Frigate Link 关闭所有通道上的事件，并写入带有来源标记（`sub_label`）的事件摘要。
   - 等待录像片段写入磁盘（`export_post_sec`）后，Frigate Link 调用 `POST /api/exports/batch`，将多个摄像头的录像归入同一个取证案件。

## 前提条件

### 硬件

| 设备 | 说明 |
| --- | --- |
| Seeed Studio reCamera Pro | 主边缘 AI 摄像头（RV1126B，内置 NPU） |
| Frigate NVR 主机 | 任何支持 Docker 的 Linux 主机、迷你电脑或 NAS（无需独立 GPU 或 TPU） |
| 联动普通摄像头（可选） | 任何用于演示跨摄像头联动录像的传统 RTSP 网络摄像头（例如海康威视、大华） |

### 软件

- **reCamera Pro 固件：** V1.3.x 或更高版本（App Center v2 和 Result Hub v2 所必需）。
- **Frigate NVR：** 建议使用 0.18.3 或更高版本（`POST /api/exports/batch` 多摄像头取证导出和配置热更新所必需）。
- **App Center 应用：** `frigate-link`。

## 第 1 步：启用 RTSP 推流和边缘检测

### 1.1 获取 RTSP 视频流 URL 并将摄像头添加到 Frigate

按照 Seeed Studio Wiki 指南[将 reCamera Pro 连接到 Frigate](https://wiki.seeedstudio.com/cn/recamera_pro_frigate/)，在 reCamera Pro 上启用 RTSP 推流，并将该视频流作为摄像头添加到 Frigate。

### 1.2 启用设备端检测应用

启用您的场景所需的检测应用。`frigate-link` 可以同时订阅多个来源，并为每个来源设置独立的触发规则。

- **内置 AI 模型推理（`builtin`）：** 检测 `person` 和 `car` 等 80 个常见 COCO 类别。确保应用正在运行且已加载模型（例如 `yolox_s.rknn`），并根据需要在 **Inference Configuration** 中调整推理频率。

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-model-inference-card.png" alt="AI Model Inference app card running with yolox_s.rknn" /></div>

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-inference-config.png" alt="Inference Configuration dialog: enable inference, running model and inference FPS" /></div>

- **开放词汇检测（`open-vocabulary`）：** 在 App Center 中启动 Open Vocabulary Detection，并按需输入自定义词汇，例如 `helmet`、`cup`、`person`，或 `fire`、`smoking`。

  如果尚未安装该应用，请在 App Center 中打开 **App Store**，找到 **Open Vocabulary Detection** 并点击 **Install**：

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-install.png" alt="Open Vocabulary Detection card in the App Store with Install button" /></div>

  查看所请求的权限，勾选 **I reviewed and approve these permissions**，然后点击 **Confirm install**：

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-install-permissions.png" alt="Install store app dialog: review and approve permissions before Confirm install" /></div>

  等待卡片显示 **Installed**，然后从 App Center 启动该应用：

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-installed.png" alt="App Store showing Open Vocabulary Detection installed" /></div>

  在应用卡片上打开 **Application configuration**，在 **Detection vocabulary** 中输入词汇（以逗号分隔的英文名称），然后点击 **Save**。正在运行的应用会实时重新加载新词汇：

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/open-vocabulary-config.png" alt="Open Vocabulary Detection configuration: detection vocabulary helmet, cup, fire saved and reloaded live" /></div>

- **AcousticsLab：** 收集自己的声音样本并训练模型；应用会为每种识别出的声音生成相应标签。

App Center 商店还提供更多应用。按联动方式可分为三类：**事件型**应用（例如跌倒检测）、**目标类别型**应用（例如 YOLO 目标检测）和**属性条件型**应用（例如客户人脸分析）。
## 第 2 步：安装和配置 Frigate Link

### 2.1 上传并启动应用

1. 打开 reCamera Pro 网页界面，进入 **App Center**。
2. 点击 **Upload app**，在 **Upload and install an app** 对话框中选择 `frigate-link-0.3.10-arm64.tar.gz` 安装包，查看应用信息和所需权限，然后确认安装。

   <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-upload-dialog.png" alt="Upload and install an app dialog: choose a tar.gz application package" /></div>

3. 在应用列表中找到 **Frigate Link**（Frigate 多摄像头联动桥接应用），然后点击 **Start**。

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-start.png" alt="Frigate Link app card in Stopped state with Start button" /></div>

   启动后，卡片显示 **Running**：

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-running.png" alt="Frigate Link app card running after start" /></div>

4. 点击应用卡片上的 **Application configuration**，打开配置窗口。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-center-config.png" alt="Frigate Link application configuration window in App Center" /></div>

### 2.2 配置参考

配置窗口分为三组。标记为 **Live** 的参数在保存后立即自动生效；标记为 **Restart** 的参数需要重启应用。

**（1）Frigate VMS 连接**

| 参数 | 说明 | 推荐值 / 示例 | 生效方式 |
| --- | --- | --- | --- |
| Frigate 服务器 URL（`frigate_url`） | Frigate 服务的根地址（HTTP `:5000` 或 HTTPS `:8971`） | `http://<FRIGATE_HOST>:5000` 或 `https://<FRIGATE_HOST>:8971` | 实时生效 |
| Frigate 用户名 / 密码 | 仅在连接需要身份验证的 HTTPS `:8971` 时需要；使用局域网 `:5000` 时留空 | `admin` / `<password>` | 实时生效 |
| 验证 HTTPS TLS 证书（`verify_tls`） | 验证 TLS 证书；如果 `:8971` 使用自签名证书，请保持关闭 | `false` | 实时生效 |
| HTTP 请求超时（秒） | API 请求的超时时间 | `5.0` | 实时生效 |
| 离线重试队列容量上限（MiB） | Frigate 离线或重启时使用的重试队列的最大本地磁盘容量 | `32` | 重启后生效 |

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-vms-connection.png" alt="Frigate Link configuration: Frigate VMS Connection group" /></div>

**（2）摄像头联动与取证导出**

| 参数 | 说明 | 推荐值 / 示例 | 生效方式 |
| --- | --- | --- | --- |
| Frigate 中的主摄像头名称（`self_camera_name`） | 此 reCamera Pro 在 Frigate 的 `config.yml` 中的通道名称 | `entrance_recam` | 实时生效 |
| 联动摄像头名称（`linked_cameras`） | 用于联动录像和取证导出的其他 Frigate 通道名称（以逗号分隔；可为空） | `corridor_ipc` | 实时生效 |
| 预录时长（秒）（`pre_capture_sec`） | 事件开始前需要包含的录像时长 | `5` | 实时生效 |
| 自动导出多摄像头取证案例（`auto_export_case`） | 事件结束后自动打包多摄像头取证案例 | `true` | 实时生效 |
| 事件后导出写盘延迟（秒）（`export_post_sec`） | 事件结束后的缓冲时间，等待录像片段写入磁盘后再触发导出 | `6.0` | 实时生效 |

**（3）Result Hub 与触发规则**

| 参数 | 说明 | 推荐值 / 示例 | 生效方式 |
| --- | --- | --- | --- |
| Result Hub v2 WebSocket URL | 本地 Result Hub v2 订阅地址（保持默认值） | `ws://127.0.0.1:8125` | 重启后生效 |
| 来源筛选（运行中的应用）（`source_filter`） | 原生多选复选框：自动列出当前运行的 AI 应用（例如 AI Model Inference、Open Vocabulary Detection）。勾选要订阅的来源；如果未勾选任何来源，默认接收所有来源 | 勾选 AI Model Inference 和 Open Vocabulary Detection | 实时生效 |
| 目标标签（`target_labels`） | 联动上游类别选择器：自动为每个勾选的应用显示一行，并获取上游模型当前支持的类别供二级选择（例如开放词汇模型的 `helmet`、`cup`、`person`，或内置模型的 80 个 COCO 类别）。也可以勾选 `All (*)` 以接受该应用的所有类别 | 例如，AI Model Inference 选择 `person`；Open Vocabulary Detection 选择 `helmet`、`cup` | 实时生效 |
| 最低置信度分数（`min_score`） | 触发告警的最低置信度阈值 | `0.45` ~ `0.55` | 实时生效 |
| 确认命中次数 / 滑动窗口（秒） | 防抖确认：滑动窗口内必须有指定数量的帧命中，才会正式触发告警 | 3 帧 / `3.0` 秒 | 实时生效 |
| 事件关闭前的静默冷却时间（秒） | 目标持续消失多长时间后自动关闭事件 | `8.0` ~ `10.0` 秒 | 实时生效 |
| 单次事件最长持续时间（秒） | 当静止目标长时间停留时，对单个事件设置的时长上限（防止事件永不结束） | `60` ~ `90` 秒 | 实时生效 |

点击右下角的 **Save** 保存配置。

### 2.3 联动规则示例

**目标类别应用。** 勾选一个或多个目标类别。当检测结果命中所选类别时，系统会根据规则生成告警和快照。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-target-class.png" alt="Target-class linkage rule: selecting object classes such as person or helmet" /></div>

**事件类型应用。** 以运动检测和跌倒检测为例：事件由应用自身判定。Frigate Link 收到选定的边缘事件后，会直接根据该事件触发。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-event.png" alt="Event-type linkage rule: motion and fall edge events" /></div>

**属性条件应用。** 以顾客人脸分析为例：可以组合年龄范围、性别等属性，并输入要发送给 Frigate 的事件标签。当单条结果满足所有选定条件时，就会触发告警并生成快照。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-attribute.png" alt="Attribute-condition linkage rule: combining age and gender attributes with a custom Frigate event label" /></div>

随后可以在 Frigate 中通过自定义事件标签搜索相应的事件和快照。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-label-search.png" alt="Searching Frigate events by a custom label" /></div>

## 步骤 3：验证并按标签搜索

配置完成后，让一个人或自定义目标（例如头盔或杯子）在 reCamera Pro 镜头前停留几秒钟，然后打开 Frigate 网页界面检查联动结果。

### 3.1 Review：按自定义标签筛选告警录像

在 Frigate 左侧导航栏中打开 **Review** 页面。时间线以红色标记告警；在主通道 `entrance_recam` 和联动通道 `corridor_ipc` 上都可以看到同一时段的告警。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-timeline.png" alt="Frigate Review timeline with red alert markers on primary and linked channels" /></div>

点击右上角的 **Filter** 打开标签筛选器。

- 在 reCamera Pro 上配置的开放词汇标签（例如 `helmet`、`cup`、`fire`）首次成功触发后，Frigate Link 会在后台动态注册该标签，使其自动出现在筛选列表中。
- 选择 `helmet` 或其他自定义标签，即可筛选出该标签对应的告警录像。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-filter.png" alt="Frigate Review label filter with custom open-vocabulary labels" /></div>

### 3.2 Explore：浏览快照及其录像

在 Frigate 左侧导航栏中打开 **Explore** 页面，查看带标签的快照及对应的录像片段。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore.png" alt="Frigate Explore page with labeled snapshots" /></div>

在页面顶部按 **Label**（例如 `helmet`、`person`）或 **Sub Label** 筛选事件。

- 主通道上的事件会显示类似 `Helmet (open-vocabulary: Helmet)` 的标签，快照上会叠加 reCamera Pro 输出的检测框。
- 联动摄像头上的事件会显示类似 `Helmet (open-vocabulary: helmet (linked:entrance_recam))` 的标签。打开事件即可查看同一时段的录像和快照。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore-linked-events.png" alt="Explore page showing linked-camera events with sub labels" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/linked-event-recording.png" alt="Linked camera event with recording and snapshot from the same period" /></div>

展开事件详情，可以查看来源应用、峰值置信度、持续时间、命中帧数、联动通道等信息。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/event-details.png" alt="Event details: source app, peak confidence, duration, hit frames and linked channels" /></div>

在事件详情中选择 **View in History**，即可跳转到录像中告警发生的位置，查看告警前后的画面。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/view-in-history.png" alt="View in History jumps to the alert position in the recording" /></div>

在 **History** 页面上，拖动时间线可以查看更完整的录像上下文。在本示例中，告警和检测事件录像保留 30 天，连续录像保留 3 天。Frigate 会自动清理过期录像；保留期限可在 Frigate 中配置。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/history-timeline.png" alt="Frigate History timeline with alert and continuous recording retention" /></div>

### 3.3 Export：下载多摄像头取证录像

事件结束且写盘缓冲时间过去后（默认为 6 秒），在 Frigate 左侧导航栏中打开 **Export** 页面。

每段导出录像的时长由事件持续时间、预录时长和事件后导出写盘延迟共同决定。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/export.png" alt="Frigate Export page listing multi-camera forensic cases" /></div>

自动生成的案例会将同一时间窗口内 reCamera Pro 主视角和所有联动摄像头的 MP4 录像整理在一起，例如 `Edge helmet @ entrance_recam (20261203-120000Z)`。

点击案例上的下载按钮，即可导出这组跨摄像头取证录像。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/case-download.png" alt="Downloading a multi-camera forensic Case" /></div>

### 3.4 系统指标：观察主机计算资源使用情况

打开 Frigate 的 **System Metrics** 页面，检查主机负载。

- 主机的 **Detection FPS 为 0.0**，表明目标检测完全由边缘设备执行。
- 在本示例的多通道 4K / 1080p 录像场景中，低功耗主机的 CPU 和内存使用率仍然较低。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/system-metrics.png" alt="Frigate System Metrics showing Detection FPS 0.0 and low host CPU and memory usage" /></div>

## 常见问题

### 问题 1：Frigate 中有快照，但没有 Review 告警或可导出的录像。为什么？

首先确认已在 Frigate 中为该摄像头启用录像（`record.enabled: true`）。在 Frigate 0.18 及更高版本中，ReviewSegmentMaintainer 要求通道启用录像后才能生成告警和视频片段。如果只想保留事件录像，请保持 `record.enabled: true`，将 `record.continuous.days` 和 `record.motion.days` 设为 `0`，并保留事件的 5 秒预录设置。

### Q2：添加新的开放词汇（例如叉车、吸烟）后，是否需要手动编辑 Frigate 配置？

不需要。

- 新词首次触发后，可以在 Explore 页面或通过 `/api/events?label=<custom-word>` 查询相应事件。
- 要让新标签出现在 Review 筛选器中，Frigate Link 连接需要具有配置权限，例如使用局域网的 `:5000` 端口，或在 `:8971` 端口使用 `admin` 账户。`frigate-link` v0.3.10 会在后台注册并缓存新标签。使用受限账户时，告警上报和 Explore 搜索仍可正常工作。

### Q3：Frigate 在 HTTPS :8971 端口使用自签名证书。如何连接？

在 `frigate-link` 的 **Frigate VMS Connection** 分组中：

1. 将 Frigate 服务器 URL 设置为 `https://<FRIGATE_HOST>:8971`。
2. 填写 Frigate 用户名和密码。客户端会调用 `/api/login` 获取 JWT，并在令牌过期或收到 401 响应时自动续期。
3. 如果 Frigate 使用默认的自签名证书，请关闭 **Verify HTTPS TLS certificate**。

### Q4：Frigate 重启或网络短暂中断时，告警和导出任务会怎样？

遇到 503 响应或连接超时等暂时性故障时，`frigate-link` 会通过离线重试队列（RetrySpool）将待处理事件或导出请求写入本地应用数据目录。Frigate 恢复后，应用会重新发送这些请求。

### Q5：Frigate Link 会占用 reCamera Pro 的 NPU 或影响推理帧率吗？

`frigate-link` 在其清单中声明了 `needs_model: false` 和 `needs_frames: false`。它是一个轻量级 WebSocket/HTTP 桥接程序，在 CPU 上处理检测结果和联动请求，对边缘 AI 推理帧率的影响可以忽略不计。

### Q6：为什么跌倒检测只提供“跌倒”选项？跌倒是否需要多帧确认？

跌倒检测应用使用 `person` 结果定位人体并分析姿态，确认后发出 `fall` 边缘事件。Frigate Link 在 "Events & other results" 下提供 `fall` 选项，收到匹配的边缘事件时直接触发。运动检测的 `motion` 事件遵循相同流程。

### Q7：顾客人脸分析是否需要填写所有属性？

只需添加您关心的条件。例如，可以单独保存“年龄范围等于 20–29”这一条件。在同一条规则中，所有选定条件必须由同一个检测结果满足。如果希望两个条件中的任意一个触发，请分别创建两条规则，并为它们设置相同的 Frigate 事件标签。

### Q8：自动导出的多摄像头录像有多长？

导出时间窗口从告警开始前的预录时间延伸至告警结束后的缓冲时间。默认预录 5 秒，结束后保留 6 秒。如果一个事件从触发到结束持续 20 秒，每个摄像头都会请求相同的约 31 秒时间窗口。实际时长取决于各摄像头存储的录像片段。

### Q9：连续录像、Review 事件录像和导出文件的保留规则是什么？

连续录像和 Review 事件录像分别按照 Frigate 的录像保留设置进行清理。事件录像包含告警或检测时间窗口，以及配置的预录和后录时间。导出文件会一直保留，直到您在 Export 页面将其删除。

### Q10：缩短录像保留天数后，为什么仍然可以观看旧录像？

首先检查录像是否与 Review 事件的时间重叠，此类片段仍受事件保留期限保护。在本次测试使用的 Frigate 0.18.3-a19e23a 中，更改保留天数后还需要重启 Frigate，后台清理任务才会采用新设置。过期的连续录像随后会在后续清理周期中删除。

### 导出日志并联系支持

如果遇到无法解决的问题，请从 reCamera Pro 收集 `frigate-link` 日志和应用数据，并将其发送给 Seeed 技术支持。

<!-- TODO: confirm frigate-link log path -->

```bash
# 1) Pack the frigate-link app data directory and logs on the device
#    (adjust the path if your firmware stores app data elsewhere)
ssh recamera@<device-ip> \
  "tar -czf /tmp/frigate-link-logs.tar.gz -C /userdata/frigate-link logs data"

# 2) Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/frigate-link-logs.tar.gz .
```

请通过电子邮件发送压缩包，并附上：

- 问题描述：您执行了什么操作、发生了什么以及您的预期结果；
- 您的硬件型号和固件版本（reCamera Pro 固件、Frigate 版本、`frigate-link` 版本）。

请将所有内容发送至 **techsupport@seeed.io**。

## 资源

- [Frigate NVR 官方文档](https://docs.frigate.video/)
- [Seeed Studio Wiki — reCamera 官方文档](https://wiki.seeedstudio.com/cn/)
- [将 reCamera Pro 连接到 Frigate](https://wiki.seeedstudio.com/cn/recamera_pro_frigate/)

如果您在使用过程中遇到问题，或有新的多摄像头联动场景想要分享，欢迎加入 Seeed Studio 社区论坛或 Discord 开发者社区参与讨论。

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
