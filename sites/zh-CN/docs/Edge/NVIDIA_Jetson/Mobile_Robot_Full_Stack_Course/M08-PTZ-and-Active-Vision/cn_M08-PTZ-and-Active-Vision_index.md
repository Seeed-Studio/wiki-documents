---
title: "NVIDIA Jetson 移动机器人 M08：PTZ 云台与主动视觉"
description: "移动机器人全栈课程：M8 执行层：云台与主动视觉"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ptz_and_active_vision_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M8 执行层：云台与主动视觉

[英文](/cn/jetson_mobile_robot_m_ptz_and_active_vision_overview)

> 不再只是接收图像，而是决定看向哪里。

感知和决策章节回答了环境是什么样的以及该去哪里。在执行层，机器人必须通过运动来获取信息。本模块以双轴云台为主线：首先介绍被动视觉与主动视觉的区别，然后讲解将图像误差转化为电机角度的控制闭环，最后在 Jetson 上搭建摄像头和舵机系统，使运动目标始终保持在视野中。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal" /></div>

*配备摄像头模块的双轴电动云台，通过水平和垂直旋转改变视野方向。*

## 如何学习本模块

| 章节 | 核心问题 | 成果 |
| --- | --- | --- |
| [8.1 云台电机控制与主动目标跟踪](/cn/jetson_mobile_robot_gimbal_motor_control_active_target) | 检测框偏移如何转化为云台角度指令？ | 一次香蕉跟踪实验的记录 |
| 8.2 云台与底盘协同及视觉伺服（编写中） | 底盘如何跟随目标，而不只是转向目标？ | 一次目标跟随实验 |

8.1 可独立学习：需要一台配备 USB 摄像头的 Jetson、一个带位置反馈的舵机云台，以及一个可被检测的目标。8.2 在此基础上增加移动底盘，将能力从目标跟踪升级为目标跟随。

## 目录结构

```text
M08-PTZ-and-Active-Vision/
├── README.md                        # this page
├── README_zh_CN.md
└── 8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/
    ├── README_en_US.md              # chapter text and lab procedure
    ├── README_zh_CN.md
    └── assets/images/               # figures
```

配套代码加入仓库后，将添加模块级校验和列表。

## 前置知识与硬件

学习 8.1 之前，熟悉摄像头成像和检测框会有所帮助（参见 M2 和 M4 的相关章节）。本章不依赖 M6 的建图和导航内容。实验要求具备基本的 Linux 终端和 Python 使用技能。

| 项目 | 8.1 中使用的设备 |
| --- | --- |
| 计算设备 | reComputer Robotics J5012 |
| 视觉设备 | Orbbec Gemini 335Lg USB 深度摄像头 |
| 执行设备 | WHEELTEC C06 双轴舵机云台 + 12 V 外部电源 |
| 目标 | 一根香蕉（易于检测且形状稳定） |

可以使用同类设备替代，但需要相应调整设备节点和云台控制程序。

## 当前状态

**8.1 文档：**中英文版本均已完成，涵盖主动视觉概念、云台结构、图像误差计算、PID 基础、工程问题和完整实验流程。

**8.2 云台与底盘协同：**编写中。本章引入移动底盘，涵盖视觉伺服、距离保持以及云台达到限位时的协同控制。

**代码：**尚未包含在本仓库中。实验命令引用实验机器上的 `~/active-gimbal-lab`，其中包含两个入口脚本 `gimbal_move.py` 和 `active_gimbal_tracking.py`。代码整理并加入仓库后，将在此处添加使用说明。

## 另请参阅

- [8.1 云台电机控制与主动目标跟踪](/cn/jetson_mobile_robot_gimbal_motor_control_active_target)
- [课程概览](/cn/jetson_mobile_robot_course_overview)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
