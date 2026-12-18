---
title: Mobile Robot Full-Stack Development in Practice
description: 'Mobile robot full-stack course: Mobile Robot Full-Stack Development in Practice'
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/10/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/jetson_mobile_robot_course_overview/
updatedAt: '2026-12-15'
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

<div align="center">

# Mobile Robot Full-Stack Development in Practice

### An open-source embodied intelligence and autonomous systems course based on reComputer J501 (Jetson AGX Orin)

Build a complete mobile robotics development loop from sensor integration, AI perception, SLAM, and autonomous navigation to semantic understanding, active vision, and robotic grasping.

[![Status](https://img.shields.io/badge/Status-Work%20in%20Progress-orange)](#project-status)
[![Platform](https://img.shields.io/badge/Platform-reComputer%20J501-76B900)](#hardware-and-software)
[![JetPack](https://img.shields.io/badge/JetPack-6.2-76B900)](#hardware-and-software)
[![ROS](https://img.shields.io/badge/ROS%202-Humble-22314E)](#hardware-and-software)
[![License](https://img.shields.io/badge/License-TBD-lightgrey)](#open-source-license)

</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/readme_en.png" alt="image" /></div>

## Project Overview

This project is an open-source hands-on course for robotics developers, AI engineers, and university students. It uses **Seeed Studio reComputer J501 (Jetson AGX Orin 32GB/64GB)** as the core compute platform and covers:

```text
Perception -> Cognition -> Decision -> Actuation -> Deployment
```

The course emphasizes system integration on real robots rather than explaining only a single algorithm in isolation. The content will be opened progressively. If you are interested in this project, Star it and contribute with us.


## Course Highlights

- **Complete technology stack**: covers Jetson, ROS 2, vision, LiDAR, SLAM, Nav2, VLN, robotic arms, and deployment optimization.
- **Strict progression**: starts from sensors and coordinate-system fundamentals, then moves into navigation, semantic understanding, and grasping.
- **Real hardware practice**: uses J501, cameras, LiDAR, chassis, PTZ, and robotic arms as the main validation platform.
- **Verifiable chapter outputs**: each module provides code, configuration, experiment steps, expected results, and common issues.
- **Engineering-oriented**: the course ends with TensorRT, DeepStream, Isaac ROS, system monitoring, and OTA.


<a id="project-status"></a>

## Course Modules

The course is planned as **11 modules, about 43 class hours** in total. Starting from **July 22, 2026**, the plan is to complete one module every two weeks. If there are no major changes, all modules are planned to be completed before **December 22, 2026**.

| Module | Theme                                                                                                                                    | Main Content                                                                                   | Status                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| M1     | Platform Introduction and Development Environment                                                                                        | J501, JetPack, Docker, ROS 2                                                                   | ✅ Completed                                                          |
| M2     | Vision System Foundations                                                                                                                | CSI, GMSL2, RGB-D, calibration, BEV                                                            | ✅ Completed                                                          |
| M3     | LiDAR and Multi-Sensor Fusion                                                       | LiDAR, IMU, GNSS, CAN-FD, PTP, EKF                                                             | ✅ Completed                                                          |
| M4     | AI Vision and Edge Acceleration                                                                                                          | YOLO, tracking, segmentation, 6D pose, Isaac ROS                                               | ✅ Completed                                                          |
| M5     | 3D Reconstruction and SLAM                                                                                                               | ORB-SLAM3, Fast-LIO, R3LIVE, 3DGS, semantic maps                                               | ✅ Completed                                                      |
| M6     | [Decision Layer: Localization, Navigation, and Path Planning](/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview) | LiDAR mapping, map saving, AMCL relocalization, global/local planning, point-cloud obstacle detection | ✅ Completed |
| M7     | [Vision-Language Navigation](/jetson_mobile_robot_vision_language_navigation_overview) · [Code](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) | VLN fundamentals, LightNav principles, Jetson chassis simulation, refrigerator navigation demo | ✅ Completed |
| M8     | [Execution Layer: Gimbal and Active Vision](/jetson_mobile_robot_gimbal_motor_control_active_target) | PTZ control, target tracking, chassis coordination | ✅ Completed |
| M9     | Robotic Arm and Manipulation                                                                                                             | MoveIt 2, Pinocchio, hand-eye calibration, GraspNet                                            | ⏳ Planned                                                            |
| M10    | Integrated Projects                                                                                                                      | inspection, BEV+3DGS, VLN, semantic grasping                                                   | ⏳ Planned                                                            |

> The progress status will be updated to `✅ Completed` after each module is released, together with the corresponding documentation, code, configurations, test results, and demo videos.


<a id="hardware-and-software"></a>

## Core Hardware

| Category | Recommended Configuration |
|---|---|
| Main Controller | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |
| Vision | CSI / GMSL2 / RGB-D cameras |
| Localization | LiDAR, IMU, GNSS |
| Actuation | Mobile chassis, 2-axis PTZ, reBot or compatible robotic arm |
| Bus | CAN-FD, UART, Ethernet |
| Power | Mobile robot power supply system |

You do not need to purchase all hardware at once. Early modules can be completed with only the J501 and a single camera. Navigation- and robotic-arm-related hardware can be added gradually later.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/amr_structural_frame.jpg" alt="image" /></div>

### Chassis BOM

Visit [GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course) to get the latest BOM (Bill of Materials).

### DM-H65 Chassis Python SDK

The repository includes an installable [DM-H65 two-wheel chassis Python SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md) with SocketCAN communication, differential-drive control, CLI diagnostics, Jetson services, and a remote debugging WebUI. This integration is Python-only; no C++ implementation is included.


## Repository Layout

```text
mobile-robot-full-stack-course/
├── hardware/             # Hardware-related files
├── docs/                 # Course documentation
├── projects/             # Integrated projects
├── hardware/             # Mobile chassis Python drivers and WebUI
├── assets/               # Images and videos
├── README.md
├── README_CN.md
├── CONTRIBUTING.md
└── LICENSE
```


## Intended Audience and Prerequisites

Suitable for:

- beginners in ROS 2 and robotics development;
- AI, computer vision, and edge computing engineers;
- developers of AMR, AGV, inspection robots, and service robots;
- university students, instructors, and lab teams.

Basic knowledge of Linux, Python, Git, and linear algebra is recommended. ROS 2, Docker, and Jetson basics will be introduced in the course.


<a id="open-source-license"></a>

## Open-Source License

This project will be released in a fully open-source manner. All self-developed course content will be made public, including:

- course documentation and lab instructions;
- ROS 2 source code and configuration files;
- Dockerfiles, installation scripts, and deployment tools;
- model conversion, testing, and performance evaluation scripts;
- integrated project code and system integration solutions;
- publicly distributable sample data, images, and demo resources.

The specific license terms will be defined in the root `LICENSE` file and in any subdirectory-specific license notes. Code, documentation, data, and hardware design files may use different open-source licenses depending on content type.


## Safety Notes

Robotic systems involve batteries, motors, robotic arms, and high-speed moving parts. Before operating real hardware, make sure to:

- configure an emergency stop;
- limit chassis and robotic-arm speed;
- check power and wiring;
- clear the motion range;
- finish simulation or low-speed validation first;
- avoid running unverified policies in crowded environments.


## Community

Join the community to ask questions, share your projects, and connect with other developers:

- [Discord](https://discord.gg/9PQnDAHmkK)
- [Facebook group](https://www.facebook.com/groups/rebotarm)


## Acknowledgements

This course will use or reference open-source projects including ROS 2, NVIDIA Jetson, Isaac ROS, Nav2, MoveIt 2, OpenCV, PyTorch, Open3D, ORB-SLAM3, Fast-LIO, LIO-SAM, 3D Gaussian Splatting, GraspNet, and LeRobot.


<div align="center">

**From “seeing” to “understanding,” from “autonomous mobility” to “autonomous manipulation.”**

Star, Watch, Fork, and contribute.

</div>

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
