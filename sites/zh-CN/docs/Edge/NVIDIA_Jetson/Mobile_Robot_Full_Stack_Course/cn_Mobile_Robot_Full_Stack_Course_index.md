---
title: "移动机器人全栈开发实战"
description: "移动机器人全栈课程：移动机器人全栈开发实战"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

<div align="center">

# 移动机器人全栈开发实战

### 基于 reComputer J501（Jetson AGX Orin）的开源具身智能与自主系统课程

构建完整的移动机器人开发闭环，涵盖传感器集成、AI 感知、SLAM、自主导航、语义理解、主动视觉和机器人抓取。

[![状态](https://img.shields.io/badge/Status-Work%20in%20Progress-orange)](#project-status)
[![平台](https://img.shields.io/badge/Platform-reComputer%20J501-76B900)](#hardware-and-software)
[![JetPack](https://img.shields.io/badge/JetPack-6.2-76B900)](#hardware-and-software)
[![ROS](https://img.shields.io/badge/ROS%202-Humble-22314E)](#hardware-and-software)
[![许可证](https://img.shields.io/badge/License-TBD-lightgrey)](#open-source-license)

</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/readme_en.png" alt="image" /></div>

## 项目概述

本项目是一门面向机器人开发者、AI 工程师和大学生的开源实践课程。课程以 **Seeed Studio reComputer J501（Jetson AGX Orin 32GB/64GB）** 为核心计算平台，涵盖：

```text
Perception -> Cognition -> Decision -> Actuation -> Deployment
```

本课程侧重于真实机器人上的系统集成，而非孤立地讲解单一算法。课程内容将逐步开放。如果您对本项目感兴趣，欢迎为项目点星并与我们一起贡献。


## 课程亮点

- **完整的技术栈**：涵盖 Jetson、ROS 2、视觉、激光雷达、SLAM、Nav2、VLN、机械臂和部署优化。
- **循序渐进**：从传感器和坐标系基础开始，逐步深入导航、语义理解和抓取。
- **真实硬件实践**：以 J501、摄像头、激光雷达、底盘、云台和机械臂作为主要验证平台。
- **可验证的章节成果**：每个模块均提供代码、配置、实验步骤、预期结果和常见问题。
- **面向工程实践**：课程最后介绍 TensorRT、DeepStream、Isaac ROS、系统监控和 OTA。


<a id="project-status"></a>

## 课程模块

课程计划包含 **11 个模块，总计约 43 课时**。从 **2026 年 7 月 22 日**起，计划每两周完成一个模块。如无重大变动，计划在 **2026 年 12 月 22 日**前完成所有模块。

| 模块 | 主题                                                                                                                                    | 主要内容                                                                                   | 状态                                                               |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| M1     | 平台介绍与开发环境                                                                                        | J501、JetPack、Docker、ROS 2                                                                   | ✅ 已完成                                                          |
| M2     | 视觉系统基础                                                                                                                | CSI、GMSL2、RGB-D、标定、BEV                                                            | ✅ 已完成                                                          |
| M3     | 激光雷达与多传感器融合                                                       | 激光雷达、IMU、GNSS、CAN-FD、PTP、EKF                                                             | ✅ 已完成                                                          |
| M4     | AI 视觉与边缘加速                                                                                                          | YOLO、跟踪、分割、6D 位姿、Isaac ROS                                               | ✅ 已完成                                                          |
| M5     | 三维重建与 SLAM                                                                                                               | ORB-SLAM3、Fast-LIO、R3LIVE、3DGS、语义地图                                               | ✅ 已完成                                                      |
| M6     | [决策层：定位、导航与路径规划](/cn/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview) | 激光雷达建图、地图保存、AMCL 重定位、全局/局部规划、点云障碍物检测 | ✅ 已完成 |
| M7     | [视觉语言导航](/cn/jetson_mobile_robot_vision_language_navigation_overview) · [代码](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) | VLN 基础、LightNav 原理、Jetson 底盘仿真、冰箱导航演示 | ✅ 已完成 |
| M8     | [执行层：云台与主动视觉](/cn/jetson_mobile_robot_gimbal_motor_control_active_target) | 云台控制、目标跟踪、底盘协同 | ✅ 已完成 |
| M9     | 机械臂与操作                                                                                                             | MoveIt 2、Pinocchio、手眼标定、GraspNet                                            | ⏳ 计划中                                                            |
| M10    | 综合项目                                                                                                                      | 巡检、BEV+3DGS、VLN、语义抓取                                                   | ⏳ 计划中                                                            |

> 每个模块发布后，进度状态将更新为 `✅ Completed`，并同步提供相应的文档、代码、配置、测试结果和演示视频。


<a id="hardware-and-software"></a>

## 核心硬件

| 类别 | 推荐配置 |
|---|---|
| 主控制器 | [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) |
| 视觉 | CSI / GMSL2 / RGB-D 摄像头 |
| 定位 | 激光雷达、IMU、GNSS |
| 执行机构 | 移动底盘、双轴云台、reBot 或兼容机械臂 |
| 总线 | CAN-FD、UART、以太网 |
| 电源 | 移动机器人供电系统 |

您无需一次性购买所有硬件。前期模块仅需 J501 和一个摄像头即可完成。导航和机械臂相关硬件可在后续逐步添加。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/images/amr_structural_frame.jpg" alt="image" /></div>

### 底盘物料清单

访问 [GitHub](https://github.com/Seeed-Projects/mobile-robot-full-stack-course) 获取最新的物料清单（BOM）。

### DM-H65 底盘 Python SDK

仓库包含可安装的 [DM-H65 双轮底盘 Python SDK](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README.md)，支持 SocketCAN 通信、差速驱动控制、命令行诊断、Jetson 服务和远程调试 Web 界面。该集成仅使用 Python，不包含 C++ 实现。


## 仓库结构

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


## 适用人群与先修要求

适合：

- ROS 2 和机器人开发初学者；
- AI、计算机视觉和边缘计算工程师；
- AMR、AGV、巡检机器人和服务机器人开发者；
- 大学生、教师和实验室团队。

建议具备 Linux、Python、Git 和线性代数基础知识。课程将介绍 ROS 2、Docker 和 Jetson 的基础知识。


<a id="open-source-license"></a>

## 开源许可证

本项目将以完全开源的方式发布。所有自主开发的课程内容都将公开，包括：

- 课程文档和实验指南；
- ROS 2 源代码和配置文件；
- Dockerfile、安装脚本和部署工具；
- 模型转换、测试和性能评估脚本；
- 综合项目代码和系统集成方案；
- 可公开分发的示例数据、图像和演示资源。

具体许可条款将在根目录的 `LICENSE` 文件及各子目录的许可说明中定义。代码、文档、数据和硬件设计文件可能根据内容类型采用不同的开源许可证。


## 安全注意事项

机器人系统涉及电池、电机、机械臂和高速运动部件。操作真实硬件前，请务必：

- 配置紧急停止装置；
- 限制底盘和机械臂的速度；
- 检查电源和接线；
- 清空运动范围内的障碍物；
- 先完成仿真或低速验证；
- 避免在人群密集的环境中运行未经验证的策略。


## 社区

加入社区，提出问题、分享项目并与其他开发者交流：

- [Discord](https://discord.gg/9PQnDAHmkK)
- [Facebook 群组](https://www.facebook.com/groups/rebotarm)


## 致谢

本课程将使用或参考以下开源项目：ROS 2、NVIDIA Jetson、Isaac ROS、Nav2、MoveIt 2、OpenCV、PyTorch、Open3D、ORB-SLAM3、Fast-LIO、LIO-SAM、3D Gaussian Splatting、GraspNet 和 LeRobot。


<div align="center">

**从“看见”到“理解”，从“自主移动”到“自主操作”。**

欢迎加星、关注、复刻并参与贡献。

</div>

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
