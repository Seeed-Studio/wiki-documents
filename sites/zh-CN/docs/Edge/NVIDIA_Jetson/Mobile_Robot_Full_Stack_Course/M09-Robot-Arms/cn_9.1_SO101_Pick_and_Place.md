---
title: "9.1 使用 SO-101 抓取和放置"
description: "移动机器人全栈课程：9.1 使用 SO-101 抓取和放置"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_so101_pick_and_place
last_update:
  date: 12/24/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 9.1 使用 SO-101 抓取和放置

[M9 机械臂](M09-Robot-Arms_index.md) · [10.1 移动操作](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

观察夹爪下降时的爪指。它们需要落在玩具香蕉的两侧。闭合后，机械臂必须将香蕉抬得足够高，以越过围栏。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="An SO-101 lifts the banana over the fence and places it in the tray" /></div>

*图 9.1-1. 相机位于两个 SO-101 机械臂之间。其中一个机械臂从固定安装位置执行抓取。*

## 学习目标和前置知识

- 使用彩色图像和深度图像定位物体。
- 检查夹爪能否悬停、下降和抬升。
- 利用录像找出抓取可能失败的环节。

[相机标定](../M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md)和 [M4 物体检测](../M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md)提供了有用的背景知识。第 3 节无需机器人即可运行。

## 1. 定位抓取点

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/rgbd.jpg" alt="A Gemini 2 color image and its aligned depth view" /></div>

*图 9.1-2. Gemini 2 采集的彩色图像位于左侧，深度图像位于右侧。部分像素没有可用的深度值。*

边界框可能包含稻草、围栏立柱和空隙。我们使用 YOLO 对香蕉进行分割，并在其轮廓内查找深度读数。

| 相机画面 | YOLO 分割结果 |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/banana.png" alt="RGB crop from the camera recording" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/annotated.png" alt="The segmented banana above the fence" /> |

*图 9.1-3. 我们使用机器人的 YOLO26n-seg 权重对左侧图像进行了离线推理。0.93 的分数表示该帧的检测置信度，并不能反映抓取稳定性。*

[视觉代码](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/yolo_grasp.py)首先检查目标中心周围的 5 × 5 窗口，优先使用掩膜内有效深度读数的中位数。如果有效读数太少，则检查附近像素，将窗口扩大到 9 × 9，再扩大到 15 × 15，最后回退到使用整个目标区域的深度中位数。

对于校正后的图像，设 `(u, v)` 为目标像素，`fx, fy, cx, cy` 为相机内参。该点在相机坐标系中的坐标为

```text
X = (u - cx) × Z / fx
Y = (v - cy) × Z / fy
Z = depth in metres
```

相机位于两个机械臂之间。[URDF](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/models/dual_so101_gemini2_20mm.urdf) 描述了相机相对于安装平面 `mount_plane` 的位置。如果移动了相机支架，请检查此变换。即使掩膜准确，安装位置发生偏移也可能导致持续抓偏。

## 2. 夹爪必须到达哪些位置？

在安装坐标系中，`x` 指向前方，`y` 指向左侧，`z` 指向上方。相机测量的是物体表面上的一个点。为了让爪指下降到物体两侧，[控制器](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/robot_controller.py)使用所选机械臂的偏移量调整该点。

假设修正后的抓取点位于安装平面上方 5 厘米处。张开的夹爪在该点上方 6 厘米处悬停，下降并闭合以抓住物体，然后将其抬升 8 厘米。这三个高度分别为 **11、5 和 13 厘米**。

[逆运动学求解器](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/src/kinematics.py)计算每个位置的关节角度，并将其用作下一个位置的求解起点。在运动前检查全部三个位置，可以发现机械臂能够到达物体却无法将其抬起的情况。

## 3. 离线练习：将香蕉移得更远

从[课程仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course)的根目录开始。本练习使用左侧机械臂模型，无需相机、串口设备或运行中的服务。

```bash
cd projects/mobile_manipulation
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python scripts/arm_only.py
```

默认目标 `(0.18, 0.14, 0.05)` 是一个教学示例，单位为米，且已应用偏移量。这些坐标与录像无关。

| 输出 | 高度 | 待检查的动作 |
| --- | ---: | --- |
| `hover` | 11 厘米 | 将张开的夹爪保持在物体上方 |
| `grasp` | 5 厘米 | 下降并闭合爪指 |
| `lift` | 13 厘米 | 抬起物体 |

三项检查都应报告 `OK`。将目标移至前方 90 厘米处，保持其横向位置和高度不变。

```bash
python scripts/arm_only.py --xyz 0.90 0.14 0.05
```

第一行现在显示 `hover` 和 `UNREACHABLE`。机械臂无法到达香蕉上方的起始位置，因此练习停止。尝试几个中间距离。在这些高度下，机械臂最远能在多远处到达全部三个位置？

完整的练习脚本可在 GitHub 上获取：[arm_only.py](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/projects/mobile_manipulation/scripts/arm_only.py)。

## 4. 通过视频检查抓取和放置

| 接近 | 放置 |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/grip.jpg" alt="Gripper descending toward the banana" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/9.1_SO101_Pick_and_Place/place.jpg" alt="Arm carrying the banana back over the tray" /> |

抬起物体后，机械臂移动到托盘上方的预设姿态，张开夹爪并收回。练习会检查三个位置的关节角度。观看视频，确认香蕉始终位于爪指之间、越过围栏并落入托盘。

| 现象 | 首先检查 |
| --- | --- |
| 检测到物体但没有抓取点 | 检查深度覆盖范围以及 RGB 与深度图像的对齐情况。 |
| 反复向同一方向抓偏 | 检查相机变换、关节零位和各机械臂的偏移量。 |
| 夹爪闭合时没有抓住物体 | 从侧面检查下降高度、腕部朝向和爪指间距。 |

[下一节 · 10.1 移动操作](../M10-Integrated-Projects/10.1_Mobile_Manipulation.md)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
