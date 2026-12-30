---
title: "M09 机械臂：面向 Jetson 移动操作的全栈课程"
description: "Jetson 机械臂模块提供 GitHub 代码和配置，用于 M09 中的舵机驱动抓取、香蕉拾取和移动操作任务。"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_robot_arms_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M9 机械臂

> 夹爪闭合了，但玩具香蕉仍留在稻草上。

## [9.1 使用 SO-101 进行抓取与放置](/jetson_mobile_robot_so101_pick_and_place)

夹爪闭合了，但玩具香蕉仍留在稻草上。是深度读数有误，还是夹爪停得太高？比较彩色图像和深度图像，然后检查抓取过程中各个位置。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts a toy banana from the straw" /></div>

在计算机上尝试[离线练习](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py)。改变目标距离和高度，找出机械臂无法到达的第一个位姿。

计划涵盖的主题包括手眼标定、MoveIt 2、Pinocchio 和 GraspNet。

## 延伸阅读 · 从示范中学习抓取

在 9.1 节的离线练习中，你将香蕉移得更远，以观察夹爪是否仍能触及它。现在，假设操作员引导机械臂从几个不同的位置抓起香蕉。机器人如何从这些示范中学会抓取香蕉？

[Seeed Studio 的 reBot Arm 和 NVIDIA Isaac 实践课程](https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac)使用 reBot Arm B601 RS，展示如何通过 LeRobot 记录遥操作示范、训练视觉语言动作（VLA）模型并将其部署到 Jetson 上。

| 问题 | 从课程的哪里开始 |
| --- | --- |
| 抓取过程中应该记录什么？ | 从 3.1 节开始，了解如何将每一帧相机图像与同时记录的关节状态和操作员指令相匹配。 |
| 仿真如何补充真实世界的数据？ | 阅读 1.3 节和 3.4–3.5 节，探索将技能从仿真迁移到真实机器人的挑战。了解如何在 Isaac Sim 中收集示范，以及如何使用 Cosmos Transfer 改变场景的外观。 |
| 如何判断机械臂是否学会了抓取？ | 3.2–3.3 节介绍如何训练 GR00T 1.7 策略并在真实机械臂上进行测试。第 4 章展示如何使用 TensorRT 在 Jetson 上运行模型。 |

阅读 3.1 节后，重新播放上方动画，找到夹爪开始闭合的那一帧。仅凭该图像，你能判断夹爪距离稻草表面有多高吗？你会如何利用同一时刻的深度图像和关节角度，检查夹爪是否已下降到足以抓取香蕉的位置？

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
