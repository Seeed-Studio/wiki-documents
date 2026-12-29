---
description: Hardware for each stage of the Seeed Physical AI Beginner's Course, with purchase links for controllers, robotic arms, cameras, and mounts.
title: Chapter 3 - Hardware Selection for Courses
hide_title: true
keywords:
  - reBot
  - B601-DM
  - B601-RS
  - Robotic Arm
  - Hardware
  - Course
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/rebot_physical_ai_course_chapter_3
displayed_sidebar: RebotCourseSidebar
translation:
  skip: [zh-CN]
last_update:
  date: 2026-09-17
  author: ZhuYaoHui
createdAt: '2026-09-17'
updatedAt: '2026-10-09'
url: https://wiki.seeedstudio.com/robotics/rebot_physical_ai_course_chapter_3/
---

import '/src/css/rebot-wiki-style.css';

<div className="rebot-page rebot-course">

<section className="doc-hero doc-hero--single">
  <div>
    <span className="eyebrow">Stage 1 · Chapter 3</span>
    <h1>Hardware Selection for Subsequent Courses</h1>
    <p>Choose a host for the stages you plan to complete, then check which arm, cameras, and mounts you need.</p>
    <div className="hero-actions">
      <a href="#main-control-unit">Main control unit</a>
      <a href="#hardware-by-stage">Hardware by stage</a>
    </div>
  </div>
</section>

<a id="31-hardware-selection-for-subsequent-courses"></a>
<a id="hardware-selection"></a>

## Main Control Unit

Use a host computer to run the course software and deploy models. For a desktop or laptop, use a native Ubuntu installation. Check the individual chapters for macOS and Raspberry Pi support. We recommend avoiding Windows, WSL, and Ubuntu virtual machines for hands-on work.

| Host | Purchase link | Qty. | Configuration | Stages |
| --- | --- | :---: | --- | --- |
| Desktop or laptop | — | 1 | Native Ubuntu 22.04, GeForce RTX 4080 or higher, at least 12 GB of VRAM and 16 GB of RAM. Stage 8 requires at least 32 GB of RAM. | 2–8 |
| reComputer Super J4011 | [reComputer Super J4011][j4011] | 1 | NVIDIA Jetson Orin NX 8 GB in Super Mode | 2, 5, 6, 7 |
| reComputer Robotics J4012 | [reComputer Robotics J4012][j4012] | 1 | — | 2, 3, 5, 6, 7 |
| NVIDIA Jetson AGX Thor Developer Kit Bundle | [NVIDIA Jetson AGX Thor Developer Kit Bundle][jetson-thor] | 1 | 128 GB | 2–7 |

## Hardware by Stage

<a id="stage-2"></a>

### Stage 2: Robotic Arm Hardware and Basic Control

Choose **one reBot Arm B601**, either DM or RS.

| Model | Purchase link |
| --- | --- |
| reBot Arm B601 DM | [B601 DM bundle with power supply and wood clamp][b601-dm] |
| reBot Arm B601 RS | [B601 RS bundle with power supply and wood clamp][b601-rs] |

You can also buy the parts and follow the Seeed Studio assembly guide. If you source your own power supply, select a genuine Mean Well model that meets the arm's power requirements.

<a id="stage-3"></a>

### Stage 3: Imitation Learning and LeRobot

For the two-camera setup, use one wrist camera and one overhead camera. Choose either the 90° or the 120° lens for the overhead view.

| Hardware | Purchase link | Qty. |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | Choose DM or RS | 1 |
| reBot Arm 102 leader arm | [reBot Arm 102 leader arm][leader-arm] · [12 V power adapter][leader-power] | 1 |
| 720p USB wrist camera | [OV9732 100°][ov9732] | 1 |
| Overhead camera | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120] (choose one) | 1 |
| Wrist camera mount | [reBot UVC32 mount kit][uvc32-mount] | 1 |
| Third-person camera mount | [LeRobot camera mount for reBot B601][third-person-mount] | 1 |

<a id="stage-4"></a>

### Stage 4: VLA and Isaac GR00T {#stage-4-vla-and-isaac-groot}

You can reuse the Stage 3 hardware.

| Hardware | Purchase link | Qty. |
| --- | --- | :---: |
| [reBot Arm B601][stage-2] | Choose DM or RS | 1 |
| reBot Arm 102 leader arm | [reBot Arm 102 leader arm][leader-arm] · [12 V power adapter][leader-power] | 1 |
| 720p USB wrist camera | [OV9732 100°][ov9732] | 1 |
| Overhead camera | [ET-S231 90°][et-s231-90] · [ET-S231 120°][et-s231-120] (choose one) | 1 |
| Wrist camera mount | [reBot UVC32 mount kit][uvc32-mount] | 1 |
| Third-person camera mount | [LeRobot camera mount for reBot B601][third-person-mount] | 1 |

<a id="stage-5"></a>

### Stage 5: Robotic Arm Mathematics and Motion Control

Use one [reBot Arm B601][stage-2], either DM or RS.

<a id="stage-6"></a>

### Stage 6: Robotic Arm Vision and Autonomous Grasping

Use one [reBot Arm B601][stage-2]. Choose **one** depth camera and a matching [wrist mount](#wrist-camera-mounts).

| Depth camera | Purchase link | Compatible wrist mount |
| --- | --- | --- |
| Intel RealSense D435i | [Intel RealSense D435i][realsense-d435i] | [D435i / Gemini 2 kit][d435i-gemini-2-mount] |
| Orbbec Gemini 2 | [Orbbec Gemini 2][gemini-2] | [D435i / Gemini 2 kit][d435i-gemini-2-mount] |
| Orbbec Gemini 335Lg | [Orbbec Gemini 335Lg][gemini-335lg] | Comparison only for the wrist-camera follow application |
| Orbbec Gemini 336 | [Orbbec Gemini 336][gemini-336] | See the mounting notes in the camera guide |
| Orbbec Gemini 305 | [Orbbec Gemini 305][gemini-305] | [D405 / Gemini 305 kit][d405-gemini-305-mount] |
| Intel RealSense D405 | [Intel RealSense D405][realsense-d405] | [D405 / Gemini 305 kit][d405-gemini-305-mount] |

For more options and application-specific compatibility, see [Choose Your Camera][camera-guide].

<a id="stage-7-ros2-and-robot-system-integration"></a>

<a id="stage-7"></a>

### Stage 7: ROS 2 and Robot System Integration

Use one [reBot Arm B601][stage-2], either DM or RS.

<a id="stage-8"></a>

### Stage 8: MuJoCo and Isaac Sim Robotic Arm Simulation

Use a host running native Ubuntu 22.04 with at least 32 GB of RAM and a GeForce RTX 4080 or higher. The virtual reality synchronization exercise requires one [reBot Arm B601][stage-2].

## Voice Interaction Accessories {#voice-accessories}

Chapter 30 uses the [B601 DM](#stage-2). Check which accessories you already have before ordering.

| Accessory | Specification | Purchase link |
| --- | --- | --- |
| Microphone array | reSpeaker XVF3800 | [reSpeaker XVF3800][respeaker-xvf3800] |
| Woodworking clamps | 6-Inch G-Clamp | [6-Inch G-Clamp][g-clamp] |
| Power supply | 24 V DC, 14.6 A rated | [Power Adapter Kit for reBot Arm B601-DM][b601-dm-power] |

## Wrist Camera Mounts

Choose one mount that matches your wrist camera. You can buy a kit or download its STEP model for 3D printing.

| Compatible cameras | Purchase link | Printable model |
| --- | --- | --- |
| OV9732 720p USB camera or ET-S231 90° / 120° USB camera | [UVC32 mount kit][uvc32-mount] | [UVC32 STEP][uvc32-step] |
| Intel RealSense D435i or Orbbec Gemini 2 | [D435i / Gemini 2 mount kit][d435i-gemini-2-mount] | [D435i / Gemini 2 STEP][d435i-gemini-2-step] |
| Intel RealSense D405 or Orbbec Gemini 305 | [D405 / Gemini 305 mount kit][d405-gemini-305-mount] | [D405 / Gemini 305 STEP][d405-gemini-305-step] |

## Joint Actuators {#joint-actuators}

See the [B601 DM and RS comparison](/robotics/rebot_physical_ai_course_chapter_2/#parameter-comparison) for the differences between the actuator types.

| Actuator | Purchase link |
| --- | --- |
| Damiao DM4340P | [Damiao DM4340P][dm4340p] |
| RoboStride 00 | [RoboStride 00][robostride-00] |

</div>

[stage-2]: #stage-2-robotic-arm-hardware-and-basic-control
[j4011]: https://www.seeedstudio.com/reComputer-Super-J4011-p-6445.html
[j4012]: https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html
[jetson-thor]: https://www.seeedstudio.com/NVIDIAr-Jetson-AGX-Thortm-Developer-Kit-Bundle.html
[b601-dm]: https://www.seeedstudio.com/reBot-Arm-B601-DM-Assembled-Kit-with-Power-Supply-Bundle.html
[b601-rs]: https://www.seeedstudio.com/reBot-Arm-B601-RS-Bundle-p-6898.html
[leader-arm]: https://www.seeedstudio.com/Star-Arm-102-p-6765.html
[leader-power]: https://www.seeedstudio.com/AC-DC-Power-Adapter-DC5521-Male-12V-2A-1500mm-p-6839.html
[ov9732]: https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html
[et-s231-90]: https://www.seeedstudio.com/ET-S231-90-USB-Camera-p-6684.html
[et-s231-120]: https://www.seeedstudio.com/ET-S231-120-USB-Camera-p-6683.html
[third-person-mount]: https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html
[realsense-d435i]: https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html
[gemini-2]: https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html
[gemini-335lg]: https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html
[gemini-336]: https://www.seeedstudio.com/Orbbec-Gemini-336-3D-Camera-3D-p-6662.html
[gemini-305]: https://www.seeedstudio.com/Orbbec-Gemini-305-p-7053.html
[realsense-d405]: https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html
[uvc32-mount]: https://www.seeedstudio.com/reBot-UVC-32x32-Wrist-camera-bracket-kit-p-7043.html
[d435i-gemini-2-mount]: https://www.seeedstudio.com/reBot-Intel-D435i-Gemini-2-Wrist-camera-bracket-kit-p-7041.html
[d405-gemini-305-mount]: https://www.seeedstudio.com/reBot-Intel-D405-Gemini-D305-Wrist-camera-bracket-kit-p-7042.html
[uvc32-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/UVC32_mount.step
[d435i-gemini-2-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/D435_Gemini2_Mount.step
[d405-gemini-305-step]: https://github.com/Seeed-Projects/reBot-DevArm/blob/main/hardware/camera-mounts/b601-camera-mounts/D405_305_Mount.step
[camera-guide]: https://wiki.seeedstudio.com/rebot_arm_b601_rs_camera_follow/#choose-your-camera
[respeaker-xvf3800]: https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html
[g-clamp]: https://www.seeedstudio.com/6-Inch-G-Clamp-p-6912.html
[b601-dm-power]: https://www.seeedstudio.com/Power-Adapter-Kit-for-reBot-Arm-B601-DM-p-6874.html
[dm4340p]: https://www.seeedstudio.com/DM4340P-Actuator-p-6663.html
[robostride-00]: https://www.seeedstudio.com/Robostride-00-Actuator-p-6664.html
