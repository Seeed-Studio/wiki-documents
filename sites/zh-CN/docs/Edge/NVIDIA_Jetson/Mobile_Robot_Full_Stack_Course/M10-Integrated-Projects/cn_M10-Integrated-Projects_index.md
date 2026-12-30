---
title: "Jetson 移动机器人 M10 综合结业项目"
description: "Jetson 移动机器人 M10 结业项目提供 GitHub 代码和配置，用于基于相机的香蕉检测、考虑围栏的导航以及受夹爪限制的拾取放置任务。"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_integrated_projects_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M10 综合项目

> 夹爪还远未够到围栏另一侧的玩具香蕉时，摄像头就已经能看到它了。

## 项目概述

夹爪还远未够到围栏另一侧的玩具香蕉时，摄像头就已经能看到它了。在停车位中，情况则恰恰相反。机器人越靠近，越多的胶带标线就会消失在底盘下方。

在第一个项目中，你需要决定底盘移动多远后由机械臂接手。在第二个项目中，你需要判断何时视觉信息不足以继续倒车。

| [10.1 移动操作](/jetson_mobile_robot_mobile_manipulation_so101) | [10.2 视觉引导倒车入位](/jetson_mobile_robot_vision_guided_reverse_parking) |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/10.1_Mobile_Manipulation/approach.gif" alt="The base approaches the fence before the arm reaches out" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing and a BEV replay from a separate run" /> |
| [抓取代码和示例](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/mobile_manipulation) | [停车代码和示例](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/projects/visual_parking) |

## 如何学习本模块

任选一个项目。完成 [9.1 抓取与放置](/jetson_mobile_robot_so101_pick_and_place)后，可以从 10.1 开始；如果你已经拼接了四摄像头环视图，则可以选择 10.2。两个离线练习都可在安装了 Python 3.10 的计算机上运行。

| 实验 | 在计算机上 | 在机器人上 |
| --- | --- | --- |
| 10.1 | 更改目标位置，观察机械臂何时能够到达 | J501、差速驱动、Gemini 2 和两台 SO-101 机械臂 |
| 10.2 | 根据车位角点预览路径并分析停车原因 | J501、带车轮反馈的差速驱动和四个经过标定的鱼眼摄像头 |

两个项目都使用现有的底盘服务。停车项目还需要鸟瞰图（BEV）服务。连接硬件前，请先完成离线练习。每次只运行一个项目，并确保有操作人员在场。

---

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
