---
description: Drive an entire multi-camera Frigate NVR security system with a single reCamera Pro — zero host-side AI compute, open-vocabulary custom label search, cross-camera linkage and one-click forensic export.
title: Multi-Camera Security with reCamera Pro and Frigate Link
keywords:
  - Edge AI
  - reCamera
  - Frigate
  - NVR
  - Frigate Link
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_pro_frigate_link
sidebar_position: 3
last_update:
  date: 12/15/2026
  author: Rick
createdAt: 2026-12-15T00:00:00.000Z
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/recamera_pro_frigate_link/
---

# Multi-Camera Security with reCamera Pro and Frigate Link

In a traditional open-source security setup, the RTSP video streams from all cameras converge on the Frigate NVR host, which decodes every stream and runs object detection on its CPU, a discrete GPU or a Coral TPU. As the number of cameras grows, three problems usually appear:

- **High host compute and hardware cost.** More cameras mean more real-time inference. An ordinary mini PC, NAS or Raspberry Pi may struggle to run several YOLO detection pipelines at the same time.
- **Detection classes limited to a fixed model.** Frigate's built-in models typically support a fixed set of COCO classes such as `person` and `car`. Recognizing a helmet, fire, work uniforms or other specific items usually requires training and deploying a separate model.
- **Cumbersome cross-camera linkage and evidence collection.** After the main camera spots an anomaly, you still have to search the corridor, warehouse and other related cameras for footage from the same period, then export each recording one by one.

With the on-device NPU (RV1126B) and App Center v2 of the Seeed Studio reCamera Pro, we introduce **Frigate Link** (`frigate-link`), a lightweight bridging app. The reCamera Pro runs AI detection locally on its own video stream. Frigate Link forwards the detection results to Frigate and triggers linked events on other configured RTSP cameras, enabling synchronized recording and multi-camera export.

What you get:

- **Zero host-side AI inference (`detection_fps = 0.0`).** Object detection runs on the reCamera Pro's edge NPU. The Frigate host disables detection (`detect.enabled: false`) and only handles video forwarding and recording retention.
- **Subscribe to multiple detection sources.** Frigate Link connects to the reCamera Pro's local Result Hub v2. It supports the built-in RKNN detection models (e.g. `yolox_s`) as well as App Center apps such as Open Vocabulary Detection, Fall Detection, PPE Detection, object detection and acoustic detection.
- **One camera triggers, multiple cameras follow, one-click evidence.** When the reCamera Pro main channel raises an alert, Frigate saves a snapshot with the edge-drawn detection boxes and can trigger linked events on ordinary RTSP cameras (Hikvision, Dahua, etc.) to keep recordings from the same period. After the event ends, the related recordings are automatically packaged into a multi-camera Export Case.
- **Lightweight operation with offline retry.** `frigate-link` is implemented with the Python standard library; it receives detection results and sends linkage requests on the CPU. It supports LAN HTTP (`:5000`) and HTTPS with JWT authentication (`:8971`), includes a built-in offline retry queue (RetrySpool), and applies configuration changes live.

## Architecture & How It Works

The linkage flow consists of three stages:

1. **Video streams decoupled from AI.** The reCamera Pro and the other cameras feed their RTSP streams into Frigate's go2rtc. The Frigate host disables object detection (`detect.enabled: false`) and keeps only the recording buffer and low-frame-rate snapshots (`fps: 2`).
2. **Multi-frame debounce confirmation.** `frigate-link` subscribes to detection results from the local Result Hub v2, filters sources and classes according to your configuration, and confirms hits within a sliding window. For example, results with a confidence of at least 0.5 must hit at least 3 frames within 3 seconds before an alert is triggered.
3. **Cross-camera linkage and forensic archiving.**
   - When an alert triggers, Frigate Link creates a manual event for the primary camera, draws the edge detection boxes onto the snapshot via `draw.boxes`, and creates linked events for the associated ordinary cameras.
   - When the target disappears and the quiet cooldown (`cooldown_sec`) elapses, or the event reaches its maximum duration (`max_event_sec`), Frigate Link closes the events on all channels and writes an event summary with a source marker (`sub_label`).
   - After waiting for the recording segments to flush to disk (`export_post_sec`), Frigate Link calls `POST /api/exports/batch` to group the recordings from multiple cameras into a single forensic Case.

## Prerequisites

### Hardware

| Device | Description |
| --- | --- |
| Seeed Studio reCamera Pro | The primary edge AI camera (RV1126B with built-in NPU) |
| Frigate NVR host | Any Docker-capable Linux host / mini PC / NAS (no discrete GPU or TPU required) |
| Linked ordinary cameras (optional) | Any traditional RTSP network camera (e.g. Hikvision, Dahua) used to demonstrate cross-camera linked recording |

### Software

- **reCamera Pro firmware:** V1.3.x or later (required for App Center v2 and Result Hub v2).
- **Frigate NVR:** 0.18.3 or later recommended (required for the `POST /api/exports/batch` multi-camera forensic export and hot configuration updates).
- **App Center app:** `frigate-link`.

## Step 1: Enable RTSP Streaming & Edge Detection

### 1.1 Get the RTSP stream URL and add the camera to Frigate

Enable RTSP streaming on the reCamera Pro and add the stream as a camera in Frigate by following the Seeed Studio Wiki guide: [Connect reCamera Pro to Frigate](https://wiki.seeedstudio.com/recamera_pro_frigate/).

### 1.2 Enable the on-device detection apps

Enable the detection apps your scenario needs. `frigate-link` can subscribe to multiple sources at the same time, with separate trigger rules for each source.

- **Built-in AI Model Inference (`builtin`):** detects the 80 common COCO classes such as `person` and `car`. Make sure the app is running with a model loaded (e.g. `yolox_s.rknn`), and tune the inference frequency in **Inference Configuration** if needed.

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-model-inference-card.png" alt="AI Model Inference app card running with yolox_s.rknn" /></div>

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ai-inference-config.png" alt="Inference Configuration dialog: enable inference, running model and inference FPS" /></div>

- **Open Vocabulary Detection (`open-vocabulary`):** start Open Vocabulary Detection in App Center and enter custom vocabulary on demand, e.g. `helmet`, `cup`, `person`, or `fire`, `smoking`.

  If the app is not installed yet, open **App Store** in App Center, find **Open Vocabulary Detection** and click **Install**:

  <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-install.png" alt="Open Vocabulary Detection card in the App Store with Install button" /></div>

  Review the requested permissions, check **I reviewed and approve these permissions**, then click **Confirm install**:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-install-permissions.png" alt="Install store app dialog: review and approve permissions before Confirm install" /></div>

  Wait until the card shows **Installed**, then start the app from App Center:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/ov-store-installed.png" alt="App Store showing Open Vocabulary Detection installed" /></div>

  Open **Application configuration** on the app card, enter your vocabulary in **Detection vocabulary** (comma-separated English names) and click **Save**. The running application reloads the new vocabulary live:

  <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/open-vocabulary-config.png" alt="Open Vocabulary Detection configuration: detection vocabulary helmet, cup, fire saved and reloaded live" /></div>

- **AcousticsLab:** collect your own sound samples and train a model; the app generates a corresponding label for each recognized sound.

The App Center store offers more apps. By linkage style they fall into three categories: **event-type** apps (e.g. Fall Detection), **target-class** apps (e.g. YOLO object detection), and **attribute-condition** apps (e.g. customer face analysis).
## Step 2: Install & Configure Frigate Link

### 2.1 Upload and start the app

1. Open the reCamera Pro web UI and go to **App Center**.
2. Click **Upload app**, choose the `frigate-link-0.3.10-arm64.tar.gz` package in the **Upload and install an app** dialog, review the app information and required permissions, then confirm the installation.

   <div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-upload-dialog.png" alt="Upload and install an app dialog: choose a tar.gz application package" /></div>

3. Find **Frigate Link** (Frigate multi-camera linkage bridge) in the app list and click **Start**.

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-start.png" alt="Frigate Link app card in Stopped state with Start button" /></div>

   Once started, the card shows **Running**:

   <div align="center"><img width={400} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-link-running.png" alt="Frigate Link app card running after start" /></div>

4. Click **Application configuration** on the app card to open the configuration window.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/app-center-config.png" alt="Frigate Link application configuration window in App Center" /></div>

### 2.2 Configuration reference

The configuration window is divided into three groups. Parameters marked **Live** are applied automatically as soon as you save; parameters marked **Restart** require an app restart.

**(1) Frigate VMS Connection**

| Parameter | Description | Recommended / Example | Applies |
| --- | --- | --- | --- |
| Frigate server URL (`frigate_url`) | Root address of the Frigate service (HTTP `:5000` or HTTPS `:8971`) | `http://<FRIGATE_HOST>:5000` or `https://<FRIGATE_HOST>:8971` | Live |
| Frigate username / password | Only needed when connecting to authenticated HTTPS `:8971`; leave empty for LAN `:5000` | `admin` / `<password>` | Live |
| Verify HTTPS TLS certificate (`verify_tls`) | Validate the TLS certificate; keep off if `:8971` uses a self-signed certificate | `false` | Live |
| HTTP request timeout (s) | Timeout for API requests | `5.0` | Live |
| Offline retry spool limit (MiB) | Maximum local disk capacity of the retry queue used when Frigate is offline or restarting | `32` | Restart |

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-vms-connection.png" alt="Frigate Link configuration: Frigate VMS Connection group" /></div>

**(2) Camera Linkage & Forensic Export**

| Parameter | Description | Recommended / Example | Applies |
| --- | --- | --- | --- |
| Primary camera name in Frigate (`self_camera_name`) | The channel name of this reCamera Pro in Frigate's `config.yml` | `entrance_recam` | Live |
| Linked camera names (`linked_cameras`) | Other Frigate channel names to link for recording and forensic export (comma-separated; may be empty) | `corridor_ipc` | Live |
| Pre-capture lead time (s) (`pre_capture_sec`) | How many seconds of recording to include before the event starts | `5` | Live |
| Auto-export multi-camera forensic Case (`auto_export_case`) | Automatically package a multi-camera forensic Case after the event ends | `true` | Live |
| Post-event export flush delay (s) (`export_post_sec`) | Buffer time after the event ends, waiting for recording segments to flush to disk before triggering the export | `6.0` | Live |

**(3) Result Hub & Trigger Rules**

| Parameter | Description | Recommended / Example | Applies |
| --- | --- | --- | --- |
| Result Hub v2 WebSocket URL | Local Result Hub v2 subscription address (keep the default) | `ws://127.0.0.1:8125` | Restart |
| Source filter (running apps) (`source_filter`) | Native multi-select checkboxes: automatically lists the AI apps currently running (e.g. AI Model Inference, Open Vocabulary Detection). Check the sources you want to subscribe to; if nothing is checked, all sources are received by default | Check AI Model Inference and Open Vocabulary Detection | Live |
| Target labels (`target_labels`) | Linked upstream class selector: automatically shows one row per checked app and pulls the classes currently supported by the upstream model for a second-level selection (e.g. `helmet`, `cup`, `person` for open vocabulary, or the 80 COCO classes for the built-in model). You can also check `All (*)` to accept every class of that app | e.g. `person` for AI Model Inference; `helmet`, `cup` for Open Vocabulary Detection | Live |
| Minimum confidence score (`min_score`) | Minimum confidence threshold to trigger an alert | `0.45` ~ `0.55` | Live |
| Confirmation hits / sliding window (s) | Debounce confirmation: the specified number of frames must hit within the sliding window before the alert officially triggers | 3 frames / `3.0` s | Live |
| Quiet cooldown before closing event (s) | How long the target must stay absent before the event closes automatically | `8.0` ~ `10.0` s | Live |
| Maximum single incident duration (s) | Hard cap on a single event when a stationary target lingers for a long time (prevents never-ending events) | `60` ~ `90` s | Live |

Click **Save** in the lower-right corner to save the configuration.

### 2.3 Linkage rule examples

**Target-class apps.** Check one or more target classes. When a detection result hits a selected class, alerts and snapshots are generated according to the rule.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-target-class.png" alt="Target-class linkage rule: selecting object classes such as person or helmet" /></div>

**Event-type apps.** Take Motion Detection and Fall Detection as examples: the event is decided by the app itself. Once Frigate Link receives a selected edge event, it triggers directly on that event.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-event.png" alt="Event-type linkage rule: motion and fall edge events" /></div>

**Attribute-condition apps.** Take customer face analysis as an example: you can combine attributes such as age range and gender, and enter the event label to send to Frigate. When a single result satisfies all selected conditions, the alert and snapshot are triggered.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/rule-attribute.png" alt="Attribute-condition linkage rule: combining age and gender attributes with a custom Frigate event label" /></div>

In Frigate you can then search for the corresponding events and snapshots by the custom event label.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/frigate-label-search.png" alt="Searching Frigate events by a custom label" /></div>

## Step 3: Verify & Search by Label

After configuration, have a person or a custom target (e.g. a helmet or a cup) stay in front of the reCamera Pro lens for a few seconds, then open the Frigate web UI to check the linkage results.

### 3.1 Review: filter alert recordings by custom label

Open the **Review** page in Frigate's left navigation. The timeline marks alerts in red; you can see alerts from the same period on both the primary channel `entrance_recam` and the linked channel `corridor_ipc`.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-timeline.png" alt="Frigate Review timeline with red alert markers on primary and linked channels" /></div>

Click **Filter** in the upper-right corner to open the label filter.

- After an open-vocabulary label configured on the reCamera Pro (e.g. `helmet`, `cup`, `fire`) triggers successfully for the first time, Frigate Link hot-registers the label in the background so it automatically appears in the filter list.
- Select `helmet` or another custom label to filter out the alert recordings for that label.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/review-filter.png" alt="Frigate Review label filter with custom open-vocabulary labels" /></div>

### 3.2 Explore: browse snapshots and their recordings

Open the **Explore** page in Frigate's left navigation to view labeled snapshots and the corresponding recording clips.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore.png" alt="Frigate Explore page with labeled snapshots" /></div>

Filter events at the top of the page by **Label** (e.g. `helmet`, `person`) or **Sub Label**.

- Events on the primary channel show a label like `Helmet (open-vocabulary: Helmet)`, and the snapshot is overlaid with the detection boxes output by the reCamera Pro.
- Events on linked cameras show a label like `Helmet (open-vocabulary: helmet (linked:entrance_recam))`. Open the event to view the recording and snapshot from the same period.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/explore-linked-events.png" alt="Explore page showing linked-camera events with sub labels" /></div>

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/linked-event-recording.png" alt="Linked camera event with recording and snapshot from the same period" /></div>

Expand the event details to see the source app, peak confidence, duration, hit frame count, linked channels and more.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/event-details.png" alt="Event details: source app, peak confidence, duration, hit frames and linked channels" /></div>

In the event details, select **View in History** to jump to the recording position where the alert occurred and review the footage before and after it.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/view-in-history.png" alt="View in History jumps to the alert position in the recording" /></div>

On the **History** page, drag the timeline to see more complete recording context. In this example, alert and detection event recordings are kept for 30 days while continuous recordings are kept for 3 days. Frigate automatically cleans up expired recordings; retention periods are configurable in Frigate.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/history-timeline.png" alt="Frigate History timeline with alert and continuous recording retention" /></div>

### 3.3 Export: download multi-camera forensic recordings

After the event ends and the flush buffer elapses (6 seconds by default), open the **Export** page in Frigate's left navigation.

The duration of each exported recording is determined by the event duration, the pre-capture lead time and the post-event export flush delay together.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/export.png" alt="Frigate Export page listing multi-camera forensic cases" /></div>

The automatically generated Case organizes the MP4 recordings from the reCamera Pro primary view and every linked camera within the same time window, e.g. `Edge helmet @ entrance_recam (20261203-120000Z)`.

Click the download button on the Case to export this set of cross-camera forensic recordings.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/case-download.png" alt="Downloading a multi-camera forensic Case" /></div>

### 3.4 System metrics: observe host compute usage

Open Frigate's **System Metrics** page to inspect the host load.

- The host's **Detection FPS is 0.0**, confirming that object detection is performed entirely on the edge device.
- In this example's multi-channel 4K / 1080p recording scenario, CPU and memory usage on the low-power host remain low.

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/frigate-link/system-metrics.png" alt="Frigate System Metrics showing Detection FPS 0.0 and low host CPU and memory usage" /></div>

## FAQ

### Q1: Frigate has snapshots, but no Review alerts or exportable recordings. Why?

First make sure recording is enabled for the camera in Frigate (`record.enabled: true`). In Frigate 0.18+, the ReviewSegmentMaintainer requires recording to be enabled on the channel before it can generate alerts and video clips. If you only want to keep event recordings, keep `record.enabled: true`, set `record.continuous.days` and `record.motion.days` to `0`, and keep the 5-second pre-capture setting for events.

### Q2: After adding new open-vocabulary words (e.g. forklift, smoking), do I need to edit Frigate's configuration manually?

No.

- After a new word triggers for the first time, you can query the corresponding events on the Explore page or via `/api/events?label=<custom-word>`.
- For the new label to appear in the Review filter, the Frigate Link connection needs configuration permissions — e.g. use the LAN `:5000` port or an `admin` account on `:8971`. `frigate-link` v0.3.10 registers new labels in the background and caches them. With a restricted account, alert reporting and Explore search still work.

### Q3: Frigate uses a self-signed certificate on HTTPS :8971. How do I connect?

In the **Frigate VMS Connection** group of `frigate-link`:

1. Set the Frigate server URL to `https://<FRIGATE_HOST>:8971`.
2. Fill in the Frigate username and password. The client calls `/api/login` to obtain a JWT and automatically renews it when the token expires or a 401 response is received.
3. If Frigate uses its default self-signed certificate, turn **Verify HTTPS TLS certificate** off.

### Q4: What happens to alerts and export jobs when Frigate restarts or the network drops briefly?

On transient failures such as 503 responses or connection timeouts, `frigate-link` writes the pending events or export requests into its local app data directory via the offline retry queue (RetrySpool). Once Frigate recovers, the app re-sends those requests.

### Q5: Does Frigate Link occupy the reCamera Pro's NPU or affect the inference frame rate?

`frigate-link` declares `needs_model: false` and `needs_frames: false` in its manifest. It is a lightweight WebSocket/HTTP bridge that processes detection results and linkage requests on the CPU, with negligible impact on the edge AI inference frame rate.

### Q6: Why does Fall Detection only offer "fall"? Does a fall need multi-frame confirmation?

The fall app uses `person` results to locate the body and analyze the pose, then emits a `fall` edge event once confirmed. Frigate Link offers the `fall` option under "Events & other results" and triggers directly when it receives the matching edge event. Motion Detection's `motion` events follow the same flow.

### Q7: Does customer face analysis require filling in every attribute?

Only add the conditions you care about. For example, a single condition "age range equals 20–29" can be saved on its own. Within one rule, all selected conditions must be satisfied by the same detection result. If you want either of two conditions to trigger, create two separate rules and give them the same Frigate event label.

### Q8: How long are the automatically exported multi-camera recordings?

The export window extends from the pre-capture time before the alert starts to the flush buffer after the alert closes. Defaults are 5 seconds of pre-capture and 6 seconds after the end. If an event lasts 20 seconds from trigger to close, every camera requests the same ~31-second window. The actual duration depends on the recording segments stored by each camera.

### Q9: What are the retention rules for continuous recordings, Review event recordings and Export files?

Continuous recordings and Review event recordings are each cleaned up according to Frigate's recording retention settings. Event recordings include the alert or detection window plus the configured pre- and post-capture time. Exported files are kept until you delete them on the Export page.

### Q10: After shortening the recording retention days, why can I still watch old recordings?

First check whether the recording overlaps a Review event — such clips are still protected by the event retention period. In Frigate 0.18.3-a19e23a used for this test, you also need to restart Frigate after changing retention days so the background cleanup task picks up the new settings. Expired continuous recordings are then deleted in subsequent cleanup cycles.

### Export logs and contact support

If you run into a problem you cannot resolve, collect the `frigate-link` logs and app data from the reCamera Pro and send them to Seeed technical support.

<!-- TODO: confirm frigate-link log path -->

```bash
# 1) Pack the frigate-link app data directory and logs on the device
#    (adjust the path if your firmware stores app data elsewhere)
ssh recamera@<device-ip> \
  "tar -czf /tmp/frigate-link-logs.tar.gz -C /userdata/frigate-link logs data"

# 2) Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/frigate-link-logs.tar.gz .
```

Email the archive together with:

- A description of the problem: what you did, what happened, and what you expected;
- Your hardware model and firmware version (reCamera Pro firmware, Frigate version, `frigate-link` version).

Send everything to **techsupport@seeed.io**.

## Resources

- [Frigate NVR official documentation](https://docs.frigate.video/)
- [Seeed Studio Wiki — official reCamera documentation](https://wiki.seeedstudio.com/)
- [Connect reCamera Pro to Frigate](https://wiki.seeedstudio.com/recamera_pro_frigate/)

If you encounter issues during use, or have new multi-camera linkage scenarios to share, you are welcome to join the discussion on the Seeed Studio community forum or the Discord developer community.

## Technical Support and Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" class="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
