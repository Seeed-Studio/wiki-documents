---
title: "NVIDIA Jetson PTZ 云台电机控制与主动目标跟踪"
description: "移动机器人全栈课程：8.1 云台电机控制与主动目标跟踪"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gimbal_motor_control_active_target
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 8.1 云台电机控制与主动目标跟踪

[英文](/cn/jetson_mobile_robot_gimbal_motor_control_active_target)

在移动机器人中，摄像头通常用于环境感知、目标检测和自主导航。然而，固定摄像头只能观察某个特定方向的环境。一旦目标离开摄像头的视野，机器人就可能无法继续感知该目标。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/01-gimbal-hardware.png" alt="A dual-axis motorized gimbal carrying a camera" /></div>


通过增加电动云台，机器人可以根据感知结果主动调整摄像头的观察方向，从而实时跟踪目标。以这种方式将视觉感知与运动控制相结合，是主动视觉的核心应用之一。

## 学习目标与前置要求

- 解释被动视觉与主动视觉的区别，以及云台在两者中的作用。
- 描述双轴云台的水平旋转轴和俯仰轴，并解释位置反馈的重要性。
- 使用检测框中心与图像中心之间的偏移量表示跟踪误差。
- 解释 P、I 和 D 各自的作用，以及为什么从单独使用 P 开始是合理的。
- 描述死区、滤波、系统延迟和速度限制如何影响跟踪行为。

本章在实验之前介绍相关概念和控制原理，不要求掌握 M6 的建图与导航内容。实验需要在 Jetson 上运行终端命令和 Python 程序，因此需要具备基本的 Linux 命令行使用经验。

## 8.1.1 从被动视觉到主动视觉

**被动视觉**是指机器人通过固定摄像头获取环境信息。**主动视觉**则允许机器人根据感知结果调整摄像头的位置、姿态或观察方向，从而获取更有用的信息。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/02-passive-vs-active.png" alt="Field of view in passive and active vision" /></div>


两者的区别不仅仅在于摄像头能否转动。在被动视觉中，视野是一个固定的锥形区域，位于该区域之外的目标无法被观察到。主动视觉使这个锥形区域可以移动，从而为系统增加了一个可控自由度：观察方向。

## 8.1.2 云台的结构与工作原理

云台是一种用于调整设备空间姿态的机械执行机构，广泛应用于机器人、无人机、安防摄像头和摄影设备。移动机器人通常使用**水平旋转-俯仰云台**，通过两个独立的旋转轴控制摄像头的水平和垂直观察方向。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/03-dual-axis-gimbal.png" alt="Mechanical structure of a dual-axis gimbal" /></div>


- 水平旋转 / 偏航：水平转动
- 俯仰 / 俯仰角：垂直转动
- 摄像头：视觉传感器
- 电机：驱动执行机构
- 编码器：位置反馈

使用具有位置反馈功能的总线舵机构建双轴云台，可以简化硬件控制。云台需要知道当前的指向，才能从该角度执行下一步动作。如果没有位置反馈，控制器只能通过计时估算角度，累积误差会直接表现为指向偏差。

## 8.1.3 图像坐标中的目标定位

使用 OpenCV 或目标检测模型获取目标的边界框，然后计算目标中心。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/04-yolo-detection.png" alt="Detection boxes and confidence scores" /></div>

*图片来源：[YOLO 在线演示](https://labs.itsyall.com/demos/yolo)。*

给定检测框 $(x_1,y_1,x_2,y_2)$，目标中心为：

$$
u=\frac{x_1+x_2}{2},\quad v=\frac{y_1+y_2}{2}.
$$

图像中心为 $(c_x,c_y)$ 时，跟踪误差为：

$$
e_x=u-c_x,\quad e_y=v-c_y.
$$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/05-tracking-error.png" alt="Offset between the image center and the target center" /></div>


计算目标中心与图像中心之间的偏移量，可以确定云台应向哪个方向转动以及转动多少。主动目标跟踪的基本目标是持续调整云台姿态，直到该偏移量接近零。

**思考：**误差的正负号说明了什么？如果 $e_x>0$，目标位于图像中心的哪一侧，水平旋转轴应该向哪个方向转动？

## 8.1.4 基于 PID 的主动目标跟踪

在实际应用中，目标会持续移动，因此云台不能只调整一次就停止。它必须反复获取图像、计算误差并更新运动。这一过程构成了典型的**闭环控制系统**。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/06-pid-loop.png" alt="PID-based active tracking loop" /></div>


### PID 控制基础

PID（比例-积分-微分）是一种经典的反馈控制算法，由比例、积分和微分三项组成。其基本形式为：

$$
U(t)=\underbrace{K_p e(t)}_{\text{比例}}+\underbrace{K_i\int_0^t e(\tau)\,\mathrm{d}\tau}_{\text{积分}}+\underbrace{K_d\frac{\mathrm{d}e(t)}{\mathrm{d}t}}_{\text{微分}}.
$$

在云台跟踪系统中，偏航轴和俯仰轴可以各自使用独立的控制器。这三项可以理解为：

| 项 | 作用 | 直观理解 |
| --- | --- | --- |
| P：比例 | 根据当前误差产生控制输出 | 偏离目标越远，转动越快 |
| I：积分 | 累积过去的误差以消除稳态偏差 | 如果持续偏离目标，就继续修正 |
| D：微分 | 根据误差的变化情况调整输出 | 接近目标时减速 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/07-pid-response.png" alt="System response under different damping" /></div>

*图片来源：[PID 控制器详解](https://electrical-world.com/posts/pid-controller-explained-loop-tunning-and-formulas)。*

如果比例增益过小，云台对目标运动的响应会很慢。如果比例增益过大，视觉处理延迟和电机延迟可能导致超调或持续振荡。合理的控制参数可以让云台快速捕获目标，同时保持运动稳定、平滑。

对于简单的跟踪任务，可以从 P 控制开始，再根据观察到的行为逐步引入 I 和 D。没有必要从一开始就使用完整的 PID 控制器。

## 8.1.5 主动视觉中的工程问题

理论上，持续计算视觉误差并驱动电机就足以跟踪目标。实际机器人应用还必须处理检测噪声、系统延迟、电机限制和目标丢失等问题。

1. **死区**

   检测结果来自估计模型，因此存在一定误差。即使目标静止，检测框的中心也可能不断偏移。如果云台对每一个像素的变化都作出反应，就会持续发生小幅抖动。

   在图像中心周围设置一个容差范围，即死区，可以解决这个问题。当误差低于阈值时，云台停止调整，从而避免不必要的电机运动。

2. **对检测结果进行滤波**

   为了降低检测噪声对电机控制的影响，可以使用低通滤波器平滑目标中心位置。一种简单的选择是指数移动平均：

   $$
   \hat e_t=\alpha e_t+(1-\alpha)\hat e_{t-1}.
   $$

   其中，$\alpha$ 是滤波系数，大于 0 且不大于 1。

   <div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/08-filter-compare.png" alt="Visual error before and after filtering" /></div>


   滤波可以提高平滑度，但更强的滤波也会增加延迟。因此必须在响应速度和稳定性之间取得平衡。

3. **系统延迟与控制频率**

   主动视觉系统的响应速度不仅取决于电机，还取决于图像采集、AI 推理、数据传输和命令下发。当视觉处理速度较慢时，传递给控制器的目标位置可能已经过时，导致云台跟踪滞后。通常，视觉控制环路和底层电机控制环路以不同的频率运行。

## 8.1.6 实践：在 Jetson 上使用双轴云台进行主动目标跟踪

本实验以 RGB 图像作为输入，使用 YOLO26 检测香蕉，并根据香蕉中心与图像中心之间的偏移量驱动双轴云台，使摄像头主动跟踪目标。

### 实验目标

1. 控制云台的水平和俯仰角度。
2. 使用 YOLO26 检测香蕉，并在预览画面中显示检测框和置信度。
3. 根据图像误差调整云台方向，并观察跟踪行为。
4. 了解死区、滤波和非线性比例控制对运动平滑度的影响。

### 设备

- reComputer Robotics J5012
- Orbbec Gemini 335Lg USB 深度相机
- WHEELTEC C06 双轴舵机云台，配备 12 V 外部电源
- 一根香蕉作为跟踪目标

注意：这些设备可以替换为其他型号。

### 工作原理

YOLO26 检测到香蕉后，目标中心和图像中心分别为：

```text
target center: (u, v)
image center:  (cx, cy)
```

图像的水平和垂直误差分别为：

```text
horizontal error: ex = u - cx
vertical error:   ey = v - cy
```

程序根据 `ex` 驱动水平轴，根据 `ey` 驱动俯仰轴，使香蕉向画面中心移动。

为减少振荡，参考程序采用了以下措施：

1. **目标位置滤波**：对检测中心进行指数移动平均，减小检测框抖动的影响。
2. **中心死区**：当某个轴的误差小于 30 像素时，停止调整该轴。
3. **非线性比例控制**：误差较大时快速移动，接近目标时减速。
4. **速度限制**：默认最大指令速度为 45°/s。
5. **目标丢失保护**：未检测到香蕉时，保持最后一次已知的目标位置。

默认积分增益 `Ki` 和微分增益 `Kd` 均为 0，因此这是**非线性 P 控制**，而不是完整的 PID 控制器。

### 操作步骤

**步骤 1.** 通过 USB 将相机和云台控制板连接到 Jetson，并将 12 V 外部电源连接到控制板。

**步骤 2.** 短按控制板上的 **User** 按钮，切换到串口控制模式。

确认设备节点：

```bash
ls /dev/video*
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/09-device-nodes.png" alt="Confirming video and serial device nodes" /></div>


> 请按照实际使用的相机云台手册完成此配置。

**步骤 3.** 将云台移动到初始位置。

进入实验目录，将水平角度设为 40°，俯仰角度设为 120°：

```bash
cd ~/active-gimbal-lab
python3 gimbal_move.py 40 120
```

**步骤 4.** 测试香蕉检测。

在图形桌面或支持 X11 转发的终端中运行以下命令：

```bash
python3 active_gimbal_tracking.py --confidence 0.25
```

将香蕉放入相机视野。检测成功后，画面中会显示边界框，程序保持在预览模式，不会控制云台。按 `q` 或 `Esc` 退出。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/10-preview-detection.png" alt="Banana detection in preview mode" /></div>


**步骤 5.** 启动主动跟踪。

在 Jetson 的终端中运行以下命令：

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25
```

缓慢移动香蕉，观察云台是否将其保持在画面中心附近。在终端中按 `q`、`Esc` 或 `Ctrl+C` 停止程序。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking/assets/images/11-tracking-run.gif" alt="Active tracking in operation" /></div>


**步骤 6.** 调整参数。

如果云台发生振荡，请降低增益和最大速度：

```bash
python3 active_gimbal_tracking.py \
  --actuate \
  --port /dev/ttyACM0 \
  --confidence 0.25 \
  --kp 0.18 \
  --max-speed 25
```

## 8.1.7 总结

本章介绍了主动视觉的基本概念、双轴云台的机械结构、电机控制方法以及基于视觉反馈的目标跟踪。闭合这一控制环路后，机器人不再只是被动接收视觉信息，还能根据感知结果主动调整自身的观察方向。

仅使用云台跟踪目标仍有局限。当目标持续移动时，云台可能达到机械旋转极限；当目标距离发生变化时，云台无法调整机器人与目标之间的距离。

因此，下一章“8.2 云台与底盘协同及视觉伺服”将引入移动底盘，使机器人不仅能够观察目标，还能向目标移动。这将使其能力从目标跟踪升级为目标跟随。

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

