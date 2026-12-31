---
description: 'Exercise repetition counting and movement hints on reCamera Pro: supported exercises, camera placement, deployment, counting check, WebSocket and MQTT data'
title: 'Exercise Repetition Counting and Movement Hints on reCamera Pro'
sidebar_label: 'Exercise Counting and Hints'
keywords:
  - Exercise Repetition Counting
  - Pose Estimation
  - MediaPipe Pose
  - Joint Angle
  - Movement Hints
  - solution-cli
  - reCamera Pro
  - RV1126B
image: https://sensecraft-statics.seeed.cc/solution-app/recamera_pro/icons/rehab-posture-analysis.png
slug: /solutions/rehab-posture-analysis
sidebar_position: 3
last_update:
  date: 12/31/2026
  author: seeed-solutions-hub
createdAt: '2026-10-30'
updatedAt: '2026-12-31'
url: https://wiki.seeedstudio.com/solutions/rehab-posture-analysis/
generated_from: sensecraft-solutions@rehab_posture_analysis
---

:::caution[Usage Notice]
Repetitions, angles and hints are for exercise guidance only, not a medical diagnosis. One person at a time, with head and feet in view.

Squat counting has been checked with videos, not with a person in front of the camera. Raising a hand while sitting close to the camera can be counted by mistake.
:::

## What this solution does

reCamera Pro runs MediaPipe Pose locally, follows one person with 33 landmarks, measures joint angles and counts repetitions. Results are drawn over the live view and are available over WebSocket and MQTT. Pose analysis needs no cloud.

| Exercise | Counted when | Movement hints |
|---|---|---|
| Shoulder abduction | arm raised to 140° (adjustable) and lowered | shrug, trunk leaning sideways |
| Bicep curl | elbow bent below 75° and straightened past 140° | elbow moving outwards, leaning back |
| Seated knee extension | knee straightened, then lowered below 110° | extension stopping below 150°, leaning back |
| Squat / sit-to-stand | knee bent to 120° and straightened past 148°, measured in 3D | leaning too far forward (front and side view) |

Left and right are counted separately; both sides together count once. A movement does not count if the person walks, stands up or sits down during it.

- App source: [github.com/Seeed-Studio/recamera-pro-ext-api](https://github.com/Seeed-Studio/recamera-pro-ext-api)
- Sizing and deployment: [Reference design deployment guide](https://www.seeed.cc/solutions/reference-designs/rehab_posture_analysis/deploy)

<div align="center">
  <img class='img-responsive' width={680} src="https://files.seeedstudio.com/ReferenceDesign/landpage_asset/rehab_posture_analysis/features-rom-1c741f39.gif" alt="Skeleton, joint angle and repetition count on the live view"/>
</div>

---

## Hardware

| | Device | Configuration |
|---|---|---|
| <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/961a49e1875f8c1f40e5990d74e68365/g/a/gallery_img_1_1.png" alt="reCamera Pro" width="110" /> | [reCamera Pro (2GB)](https://www.seeedstudio.com/reCamera-Pro-2GB.html) | Rockchip RV1126B · 3 TOPS NPU<br/>2GB LPDDR4 |

---

## Deployment

### 1. Camera placement

- **Height**: about 1 m, level; do not film down from the ceiling;
- **Distance**: 2.5–3 m;
- **View**: head and feet in frame, no table in front of the knees or feet, no strong backlight;
- **Direction**: squats can be filmed from the front, the side, at an angle or from behind. Face the camera for curls; the elbow hint is not reliable from the side;
- **Several people**: the app starts with the person who looks largest. A new person is shown after about 2 seconds, and movements made in that time still count. The count is kept while that person is briefly hidden; after they leave, the next person starts from 0.

### 2. Install the app

<div class="get_one_now_container" style="text-align: center; margin: 24px 0;">
    <a class="get_one_now_item" href="https://www.seeed.cc/solutions/reference-designs/rehab_posture_analysis/deploy" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; background: #8fc31f; color: #ffffff !important; padding: 12px 28px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 15px; box-shadow: 0 4px 12px rgba(143,195,31,0.35); line-height: 1.4;">
        <span style="color: #ffffff !important;">View Field Deployment Guide 🖱️</span>
    </a>
</div><br />

```bash
npm install -g @seeed-studio/solution-cli
solution-cli doctor
solution-cli device scan
solution-cli hub get rehab_posture_analysis --locale en
```

Follow the [deployment guide](https://www.seeed.cc/solutions/reference-designs/rehab_posture_analysis/deploy):

1. Sign in to the camera's web page and install **Rehab Posture Analysis** from **App Center → App Store**. The camera needs internet access for this.
2. Run the deployment step to select the exercise and start the app. This stops any other app running on the camera.
3. Click **Configure** on the app card, turn on **Browser rendering** under **Result display** and save. It is off after installation.
4. Open `https://<camera_ip>/preview` to see the skeleton, repetitions and angles.

---

## Counting check

Recorded videos of real people were fed to the app and compared with a manual count.

| Video | Manual count | App count |
|---|---|---|
| Alternating dumbbell curl | 19 | 19 |
| Barbell curl, other people behind | 4 | 4 |
| Dumbbell curl, 10 people (MM-Fit) | 104 | 106 |
| Squat, front view (MM-Fit) | 10 | 10 |
| Squat, at an angle, clip 1 | 4 | 4 |
| Squat, at an angle, clip 2 | 2 | 2 |
| Squat, side view | 6 | 7 |
| Squat, rear view | 2 | 2 |

- Videos were replayed on a host computer with app version 0.4.1. The extra counts are weights being picked up or put down.
- The same videos fed to a reCamera Pro (firmware V1.3.4): 19 alternating curls, 10 front-view squats, and 6 and 7 side-view squats in two runs.
- Frame rate with the real camera: about 19 fps with nobody in view, about 15–16.5 fps with a person.
- Not verified: squats done by a person in front of the camera.
- The MM-Fit dataset is on [Zenodo](https://zenodo.org/records/7672767), CC BY 4.0.
- Counting needs about 8 frames per second. Below that, set "Debounce Frames" to 2 in the app settings.
- A slight shrug, with the shoulders tilted by less than about 25°, usually gives no hint.

## Model

MediaPipe Pose Landmarker (Full), official Google weights, Apache-2.0, not retrained, converted to RKNN FP16. See the [model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20BlazePose%20GHUM%203D.pdf).

---

## Data interfaces

| Interface | Address | Notes |
|---|---|---|
| WebSocket | `wss://<camera_ip>/ws/ai/results/v2` | Requires the camera's web login |
| RTSP | `rtsp://<camera_ip>:554/main` | Camera video without the skeleton; requires a user name and password |
| MQTT | Your own broker | See below |

The app outputs skeleton primitives and one `rehab` event per frame:

```json
{
  "kind": "rehab",
  "exercise": "bicep_curl",
  "reps": 11,
  "phase": "peak",
  "status": "COMPENSATION DETECTED",
  "valid": true,
  "rom_deg": 43.0,
  "peak_rom_deg": 71.0,
  "score": 85.0,
  "compensations": ["elbow_flare"],
  "edge": false
}
```

- `phase` and `status` give the current stage and state. For squats `score` is always `null`. Seen from behind, a squat is not judged: `status` is `COUNTING` and `compensations` is empty.
- `edge` is `true` on the frame where the count or the active hints change.

### MQTT

MQTT is off by default. Enable it in the app's output settings and enter the address of your own MQTT broker.

- **Topic**: `recamera/rehab-posture-analysis/state`; `recamera` is the base topic and can be changed;
- **Content**: the default raw format sends the full JSON with the `rehab` event in the `events` array. With a custom mapping, only the exercise, repetitions, phase, status, angle, score and hints are sent.
