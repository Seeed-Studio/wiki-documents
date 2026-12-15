---
title: "M7 视觉语言导航：从 LightNav 到 Jetson 演示"
description: "移动机器人全栈课程：M7 视觉语言导航：从 LightNav 到 Jetson 演示"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_vision_language_navigation_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M7 视觉语言导航：从 LightNav 到 Jetson 演示

> 找到房间里的冰箱并停在它旁边。

了解语言和摄像头观测如何转化为局部路径，然后在 AGX Orin 上的 MuJoCo 中运行真实的 LightNav-0 GPU 模型和 DM-H65 底盘。跟随一个任务，从视觉语言导航概念出发，逐步理解算法并运行网页演示。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav refrigerator navigation demo" /></div>

*底盘观察房间，沿预测路径行驶并靠近冰箱。*

## 章节

| 章节 | 核心问题 | 交付成果 |
| --- | --- | --- |
| [7.1 视觉语言导航简介](/cn/jetson_mobile_robot_vln_fundamentals) | 语言、观测、动作和反馈如何构成导航任务？ | 指令分析和评估标准 |
| [7.2 理解 LightNav-0](/cn/jetson_mobile_robot_semantic_grounding_learned_vln) | SlowFast、APOS/OPOS 和 RVQ 如何生成十个航点？ | 对一次预测的解释 |
| [7.3 在 Jetson 上运行 LightNav 导航演示](/cn/jetson_mobile_robot_navigation_prediction_closed_loop_control) | 如何启动服务、打开页面并执行指令？ | 一段演示过程录像 |

先学习概念，再了解算法，最后运行准备好的演示。ROS 2、SLAM 和 Nav2 不是本 MuJoCo 练习的安装前提。三个章节、实验指南、进阶阅读和代码入口均提供中英文版本。历史记录保留其原始语言。

## 代码与实践

- **代码：** 从 [code/README.md](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/README.md) 开始，了解软件包布局、固定版本、检查项和准备工具。
- **已准备好的设备：** 按照 [7.3](/cn/jetson_mobile_robot_navigation_prediction_closed_loop_control) 和[实验指南，路线 A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device) 操作，复用服务前先检查当前状态。
- **新设备：** 按照[路线 B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device) 准备固定版本的源码、两个环境、模型、场景和外部 CAD 资源包。
- **自有底盘：** 使用[自定义底盘资料](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md)检查组件，并在后端适配前构建独立预览。
- **没有硬件：** 观看演示并分析[归档的真实记录](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md)。
- **更多算法细节：** 参阅[进阶阅读](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md)。

## 进展与实验结果

**课程资料：** 此处整理了中英文版章节、配套实践指南、代码和运行演示录像。

**已验证的实现：** 现有证据表明，LightNav 在 GPU 上进行了真实推理，底盘在仿真中持续运动。演示采用简化的差速驱动运动学、几何前瞻跟踪和快速碰撞检查，并分别记录模型原始路径、有限的局部修复以及实际轨迹。本演示不涉及真实轮胎和脚轮动力学及制动标定。

**冰箱案例：** 提供的视频标注为 3 倍速，展示了 17 次预测、靠近冰箱的过程以及模型发出的停止指令。这是一项自定义任务，未注册独立的成功评分。因此，视频结尾仅是对行为的观察，而非测得的成功率。

**归档样本：** 较早的门框记录包含五次预测，最终因路径不安全而被拒绝，严格成功判定为否。它既不同于冰箱视频，也不同于另一次包含八次预测的冰箱任务失败运行。

**外部资料：** 权重、ARM wheel 安装包和讲师提供的 CAD 资源包必须单独获取。CAD 资源包没有公开下载链接，因此在新设备上复现需要从讲师处获取。参见[实验指南](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)和[校验和](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/SHA256SUMS.txt)。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
