---
title: Missing Screw Detection on Jetson Orin for Robotic Arm Assembly
description: "See how one PoE camera and NVIDIA Jetson Orin NX check 52 screw positions on a robotic arm using pose estimation, full-resolution crops and multi-frame voting."
keywords:
  - NVIDIA Jetson Orin NX
  - missing screw detection
  - industrial visual inspection
  - TensorRT
  - YOLOv8-Pose
  - reComputer Industrial J4012
tags:
  - Computer Vision
  - Industrial
  - TensorRT
  - Jetson
  - reComputer
slug: /jetson/industrial-screw-inspection
draft: false
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif
last_update:
  date: 12/09/2026
  author: zibo
createdAt: '2026-12-08'
updatedAt: '2026-12-08'
url: https://wiki.seeedstudio.com/jetson/industrial-screw-inspection/
---

# Missing Screw Detection on Jetson Orin for Robotic Arm Assembly

<img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif" alt="Animated inspection screen showing the live SO-ARM, a magnified screw position, and a prompt to tilt the arm for a clearer view." width={960} height={494} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />


## Introduction

Before a white SO-ARM robotic arm leaves our assembly bench, someone has to check 52 small screws, 26 on each side. Under bright shop lights, glare off the white plastic makes a missing screw easy to overlook after dozens of units. A large multi-camera inspection machine takes up too much space for a small-batch bench, so we added one PoE camera and a **reComputer Industrial J4012 powered by NVIDIA Jetson Orin NX** right onto the existing table.

An operator simply puts the arm on the table, lets the system check one side, and flips it over for the other. On the Jetson, our **AI-assisted visual inspection** pipeline finds each screw hole automatically and checks it at full resolution across several frames. In reference replays, the first hole is confirmed in about one second.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp" alt="Three views of the SO-ARM inspection: place the arm on the bench, check the first side with a screw close-up, then turn it over. The final panel shows 52/52." width={960} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
  </a>
</div>

## Prerequisites

- **[reComputer Industrial](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html)** with JetPack 6.2.1 (the version used for this case)
- One PoE industrial camera
- HDMI monitor for the live inspection UI

## Hardware Connection
:::note
`LAN1` on reComputer Industrial supplies native PoE power and video over one Ethernet cable, while `LAN2` connects to the local network.
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp" alt="SO-ARM inspection bench showing the camera’s PoE jack and the reComputer Industrial J4012 connections for LAN1 with PoE, HDMI display output and DC power input." width={960} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Technical Architecture

<figure style={{margin: '1.25rem 0', overflowX: 'auto'}}>
  <a style={{display: 'block', minWidth: 740}} href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg" alt="The PoE camera feeds a live preview and a Jetson Orin NX inspection path. YOLO locates holes, full-resolution crops are checked and classified, and votes across frames update the operator display." width={1040} height={310} style={{display: 'block', width: '100%', minWidth: 740, height: 'auto'}} /></a>
</figure>

One PoE camera feeds both the live preview and the inspection pipeline on Jetson Orin. The pipeline locates each screw hole, checks its image across several frames, and shows the result alongside the live view.

### 1. Frame Capture and Live Preview

A local frame service decodes the PoE camera’s H.265 RTSP stream (~20 fps) once and tags every frame with a sequence number. The preview path sends a scaled feed so hole markers track arm movement immediately. The verification path looks up the matching uncompressed **1440 × 2560** portrait frame by sequence ID when it needs to crop a hole.

### 2. Hole Localization by Local Part Group

**YOLOv8n-Pose** finds **9 small local hole groups per side** (1 to 5 holes per box) so each screw keeps a fixed ID. When the gripper turns, its holes move together without affecting the links or base, and long links split into tight end-plate boxes so predicted hole centers stay sharp. If tilt or occlusion hides a group, the Jetson runs a quick local fallback pass against reference views.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png" alt="Nine boxes labeled G1 through G9 group the marked hole centers on the gripper, link ends, brackets, and base of the SO-ARM." width={640} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 3. Native-Resolution Cropping and Quality Checks

The Jetson maps each hole center back to the **1440 × 2560** portrait frame and sizes the crop around the rim, using nearby holes to limit its extent. It checks exposure and sharpness, then resizes usable crops to **96 × 96** pixels for classification.

If a wire or reflection blocks the hole (such as `L20` on the left side), the system does not guess. It estimates the region from nearby holes inside a **dashed guide box** and disables manual confirmation until the operator turns the arm for a clear view.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png" alt="The screen flags L20 as unclear. A yellow dashed box below a servo wire marks the estimated area, and a prompt asks the operator to turn the hole toward the camera." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 4. Per-Hole Screw Classification

All usable `96 × 96` crops from one side (up to 26 holes) run together in a single batch through a lightweight **MobileNetV3-Small** classifier on TensorRT.

Because a few holes sit in deep pockets or right next to servo wires, one universal rule is not enough for every spot. During local training on the Jetson, the model combines a shared *installed vs. missing* decision with a small per-hole adjustment for harder positions, then merges both into a single layer at export so inference adds no extra cost. Low-confidence scores and awkward angles stay in review instead of guessing.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp" alt="The screen flags R22 as possibly missing a screw. A line connects its position on the arm to a close-up of the empty pocket beside two screw heads." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 5. Multi-Frame Confirmation and Operator Feedback

Each hole keeps a rolling vote history of up to **five distinct native frames within five seconds** (reusing the same exposure adds no vote). A hole confirms on the fourth agreeing vote once at least one comes from a full localization pass; any opposing vote keeps it open.

Confirmed green markers lock to the active arm so mild hand tremor does not flip them back to yellow. After the first 26 holes are confirmed, the operator turns the arm over. The station keeps the first-side results and shows **52/52** once all 26 holes on the second side are confirmed. Removing the arm triggers the calibrated empty-bench check and clears the session.

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp" alt="A green check beside the live arm view reads “52 holes confirmed.” The screen asks the operator to remove the arm to start the next check." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Jetson TensorRT Optimization & Benchmarks

To keep both localization and 26-hole classification fast enough for the 5-second voting window on **reComputer Industrial J4012 (Jetson Orin NX 16 GB, 40 W)**, the station runs both neural networks on the GPU.

1. Run the pose engine directly through **TensorRT 10 FP32** instead of a Python wrapper.
2. Batch up to 26 hole crops into one **TensorRT FP32** MobileNetV3 pass, and run brightness checks only inside each small hole crop instead of the full image.
3. Trigger SIFT refinement only when a hole group is missing or blocked, and run feature matching on the GPU.
4. Keep idle debug services off the production host so CPU cores stay free for frame decoding and UI streaming.

:::tip Avoid CPU Bottlenecks in Multi-Frame Pipelines
In the batch benchmark, the optimized pipeline classified 26 hole crops in a median of **17.2 ms**, down from **143.2 ms** in the baseline. A separate parity check found zero class flips across 5,256 saved field crops.
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg" alt="Median batch classification time rises from 2.7 ms for one hole to 17.2 ms for 26. A full pass takes 0.25–0.28 s. In replay, the first confirmation takes about 1 s and none of 36 missing-screw checks falsely passes." width={920} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

| Metric | Measured on reComputer Industrial J4012 (40 W, FP32) | Notes |
| --- | --- | --- |
| 26-hole batch classification (median) | **17.2 ms** | Single TensorRT GPU batch (~0.66 ms/hole) |
| Full verification pass (median) | **0.25–0.28 s** | Localization, native cropping, QC, and classification |
| First hole confirmed | **~1.0 s** | Four agreeing frames in a five-frame window, measured in reference replays |
| Missing-screw replay checks | **0 / 36 false greens** | No missing screw passed in these 36 replay checks. Production acceptance still requires independent physical checks. |


## Build & Adapt on Jetson

Source code, training scripts, and the camera riser CAD script are public in [zibochen6/soarm-hole-localization](https://github.com/zibochen6/soarm-hole-localization). To reproduce the workflow, supply your own reference images and model weights. The station launcher also expects a provisioned Jetson with the runtime assets listed in the [repository manifest](https://github.com/zibochen6/soarm-hole-localization/blob/main/station/runtime-assets.json). You can adapt the same workflow to other fixtureless checks such as PCBA components or wire-harness latches.

**Step 1. Clone the repo and verify the RTSP stream**

```bash
git clone https://github.com/zibochen6/soarm-hole-localization.git
cd soarm-hole-localization
export RTSP_URL="rtsp://<camera-ip>/<stream-path>"
./start-inspection.sh preview
```

For this setup, check that the stream decodes at `2560 × 1440` before rotation to the portrait inspection view and that the smallest target spans at least 48–96 raw pixels.

**Step 2. Map keypoints and compile the TensorRT pose engine**

Update `schema.json` with your part groups and keypoint slots, train a `YOLOv8n-Pose` checkpoint (`best.pt`), record its SHA-256 in `selection.json`, and build the dynamic FP32 engine on the target Jetson.

```bash
SOARM_TRT_PRECISION=fp32 python3 lowlatency/build_engine.py
```

The script outputs `lowlatency/engine/pose-fp32.engine` with the JSON metadata header expected by `DirectTRTPose`.

**Step 3. Capture per-hole crops and train the fused classifier**

Collect installed and missing placements under shift lighting. Supply a baseline classifier directory containing `model.onnx` and `model.json`, then train the `96×96` MobileNetV3-Small residual model on the Jetson GPU.

```bash
./start-inspection.sh sample-web --split train --placement train-01 --all-installed
./start-inspection.sh sample-web --split train --placement train-01 --hole R20:missing
python3 src/train_binary_collection.py /path/to/dataset --baseline /path/to/baseline-model --head per_hole_residual --delta-l2 0.001
```

This script runs cross-validation, fuses `PerHoleResidualHead` into one linear layer, and exports `model.onnx` alongside SHA-256 checksums.

**Step 4. Launch a provisioned inspection station**

```bash
./station/start.sh
```

The command above starts the default station on port 18781. Open `http://127.0.0.1:18781/` on the Jetson. For the 52-hole assisted workflow shown here, `station/start-desktop-18848.sh` opens the browser UI if the container is already running and starts it cleanly if stopped, without restarting an active inspection session.

## Resources

- [SOARM Screw Inspection Source Code](https://github.com/zibochen6/soarm-hole-localization)
- [reComputer Industrial Getting Started](/reComputer_Industrial_Getting_Started)
- [reComputer Industrial J40/J30 Hardware Interfaces Usage](/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage)
- [Industrial Vision Monitoring on Industrial](/industrial_vision_monitoring_on_industrial)
- [Deploy YOLOv8 with TensorRT on Jetson](/YOLOv8-TRT-Jetson)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio Forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki discussion on GitHub"></a>
</div>
