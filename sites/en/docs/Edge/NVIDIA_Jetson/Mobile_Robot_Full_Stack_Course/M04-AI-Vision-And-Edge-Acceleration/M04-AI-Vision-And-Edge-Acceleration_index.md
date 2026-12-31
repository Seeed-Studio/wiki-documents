---
title: "Jetson AI Vision and Edge Acceleration Mobile Robot Module"
description: 'Mobile robot full-stack course: M04 AI Vision and Edge Acceleration'
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview
last_update:
  date: 12/10/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview/
updatedAt: '2026-12-15'
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M04 AI Vision and Edge Acceleration

## Course Code

Run the following commands from a clone of the course repository. Set `M4_CODE_ROOT` to the corresponding path on your device:

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
source /opt/ros/humble/setup.bash
cd ros2_ws
colcon build --symlink-install --packages-select \
  bev_interfaces bev_detection bev_tracking bev_segmentation bev_pose m4_demo_bringup
source install/setup.bash
cd "$M4_CODE_ROOT"
```

M4 turns camera images into perception results a robot can act on. It follows M2, which
covers camera capture, calibration and BEV stitching. Here the same images pass through
detection, tracking, semantic segmentation and 6D object pose, with TensorRT and Isaac ROS
carrying the acceleration work on the J501. Each chapter takes one stage of that chain, from
the model export down to the ROS 2 topic the next stage consumes.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/assets/m4_perception_chain_dark.png" alt="M4 perception chain: four stages and their topic contracts" /></div>

*Figure: the four processing stages of the module and the topics between them. Chapter numbers
in the figure follow the tutorial sequence, where 4.4 is 6D pose; in this repository 4.4 is the
Isaac ROS FoundationPose route and the native NVlabs route is 4.5.*

## What You Will Learn

- Read a YOLO detection output: what the `[1, 84, 8400]` tensor holds, and which question confidence, IoU and mAP each answer.
- Explain the three-stage export from PyTorch to ONNX to a TensorRT engine, and why an engine is tied to the GPU architecture and the TensorRT version.
- Run the `bev_detection` pipeline on the J501 and check message type, QoS and timestamps on `/perception/detections`.
- Turn per-frame detection boxes into tracks with stable IDs using ByteTrack, and know which parameter to change for a given symptom.
- Read the two segmentation outputs and say what each one does and does not tell you about where the robot can drive.
- Describe how FoundationPose turns an RGB-D frame plus an object mask into a 6D pose, and how a camera-frame pose reaches the robot through TF.

## Chapters

1. [4.1 YOLO Object Detection: From a Pretrained Model to TensorRT](/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment)
2. [4.2 Multi-Object Tracking](/jetson_mobile_robot_multi_object_tracking)
3. [4.3 Semantic Segmentation: From Pixel Classes to Ground Candidates](/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis)
4. [4.4 Isaac ROS FoundationPose: From RGB-D to 6D Pose](/jetson_mobile_robot_isaac_ros_foundationpose_acceleration)
5. [4.5 Native NVlabs FoundationPose: From RGB-D to 6D Pose](/jetson_mobile_robot_native_foundationpose_d_pose)

## Prerequisites

- M2 Vision System Foundations: camera capture, calibration and BEV stitching.
- A flashed J501 running JetPack 6.2.1 and ROS 2 Humble.
- Basic ROS 2 command-line use: `ros2 topic list`, `ros2 topic echo`, `ros2 topic info -v`. No chapter asks you to write a ROS 2 node from scratch.
- For the pose chapters, basic linear algebra: reading a matrix product and a "state plus covariance" description is enough.

## Hardware and Software

- NVIDIA Jetson AGX Orin 32GB (Seeed reComputer J501)
- GMSL 1×4 camera board with the front camera exposed as a V4L2 node (`/dev/video0`), captured at 1920×1080@30
- Recorded RGB-D sequence for the pose MVP; an RGB-D camera is optional for live extensions

| Component     | Version         |
| ------------- | --------------- |
| JetPack / L4T | 6.2.1 / R36.4.4 |
| Ubuntu        | 22.04           |
| ROS 2         | Humble          |
| CUDA          | 12.6            |
| TensorRT      | 10.3.x          |
| Isaac ROS     | 3.2             |
| Python        | 3.10            |

## Code

- [M04 code — chapters 4.1 to 4.5 source and Isaac ROS quickstart](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M04-AI-Vision-And-Edge-Acceleration/code/README.md)

---

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
