---
title: "Jetson 移动机器人 AI 视觉与边缘加速模块"
description: "移动机器人全栈课程：M04 AI 视觉与边缘加速"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# M04 AI 视觉与边缘加速

## 课程代码

在克隆的课程仓库中运行以下命令。将 `M4_CODE_ROOT` 设置为设备上的对应路径：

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

M4 将相机图像转换为机器人可用于行动的感知结果。本模块承接 M2，
后者涵盖相机采集、标定和 BEV 拼接。在本模块中，相同的图像将依次经过
检测、跟踪、语义分割和物体 6D 位姿估计，并由 TensorRT 和 Isaac ROS
在 J501 上完成加速。每章介绍该处理链的一个阶段，从
模型导出到下一阶段使用的 ROS 2 话题。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/assets/m4_perception_chain_dark.png" alt="M4 perception chain: four stages and their topic contracts" /></div>

*图：本模块的四个处理阶段及其之间的话题。图中的章节编号
遵循教程顺序，其中 4.4 为 6D 位姿；在本仓库中，4.4 是
Isaac ROS FoundationPose 方案，原生 NVlabs 方案则为 4.5。*

## 学习目标

- 读懂 YOLO 检测输出：`[1, 84, 8400]` 张量包含什么，以及置信度、IoU 和 mAP 分别回答什么问题。
- 解释从 PyTorch 到 ONNX 再到 TensorRT 引擎的三阶段导出过程，以及引擎为何与 GPU 架构和 TensorRT 版本绑定。
- 在 J501 上运行 `bev_detection` 流水线，并检查 `/perception/detections` 上的消息类型、QoS 和时间戳。
- 使用 ByteTrack 将逐帧检测框转换为具有稳定 ID 的轨迹，并了解针对不同现象应调整哪个参数。
- 读懂两种分割输出，说明它们各自能提供和不能提供哪些有关机器人可行驶区域的信息。
- 描述 FoundationPose 如何将 RGB-D 帧和物体掩码转换为 6D 位姿，以及相机坐标系下的位姿如何通过 TF 传递给机器人。

## 章节

1. [4.1 YOLO 目标检测：从预训练模型到 TensorRT](/cn/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment)
2. [4.2 多目标跟踪](/cn/jetson_mobile_robot_multi_object_tracking)
3. [4.3 语义分割：从像素类别到候选地面区域](/cn/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis)
4. [4.4 Isaac ROS FoundationPose：从 RGB-D 到 6D 位姿](/cn/jetson_mobile_robot_isaac_ros_foundationpose_acceleration)
5. [4.5 原生 NVlabs FoundationPose：从 RGB-D 到 6D 位姿](/cn/jetson_mobile_robot_native_foundationpose_d_pose)

## 前置条件

- M2 视觉系统基础：相机采集、标定和 BEV 拼接。
- 一台已烧录系统并运行 JetPack 6.2.1 和 ROS 2 Humble 的 J501。
- ROS 2 命令行基础：`ros2 topic list`、`ros2 topic echo`、`ros2 topic info -v`。各章节均不要求从头编写 ROS 2 节点。
- 对于位姿相关章节，需要具备线性代数基础：能够读懂矩阵乘积和“状态加协方差”的描述即可。

## 硬件和软件

- NVIDIA Jetson AGX Orin 32GB（Seeed reComputer J501）
- GMSL 1×4 相机板，前置相机以 V4L2 节点（`/dev/video0`）形式提供，采集规格为 1920×1080@30
- 用于位姿最小可行产品的已录制 RGB-D 序列；实时扩展可选用 RGB-D 相机

| 组件     | 版本         |
| ------------- | --------------- |
| JetPack / L4T | 6.2.1 / R36.4.4 |
| Ubuntu        | 22.04           |
| ROS 2         | Humble          |
| CUDA          | 12.6            |
| TensorRT      | 10.3.x          |
| Isaac ROS     | 3.2             |
| Python        | 3.10            |

## 代码

- [M04 代码——第 4.1 至 4.5 章源代码及 Isaac ROS 快速入门](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M04-AI-Vision-And-Edge-Acceleration/code/README.md)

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
