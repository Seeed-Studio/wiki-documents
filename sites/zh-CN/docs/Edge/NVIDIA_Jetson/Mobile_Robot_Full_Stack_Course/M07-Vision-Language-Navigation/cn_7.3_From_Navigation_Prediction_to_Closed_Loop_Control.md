---
title: "7.3 在 Jetson 上运行 LightNav 导航演示"
description: "移动机器人全栈课程：7.3 在 Jetson 上运行 LightNav 导航演示"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_navigation_prediction_closed_loop_control
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 7.3 在 Jetson 上运行 LightNav 导航演示

[英文](/cn/jetson_mobile_robot_navigation_prediction_closed_loop_control)

前面的章节介绍了 LightNav 如何根据图像和指令生成路径。本章将在已准备好的 AGX Orin 上运行底盘仿真，让它寻找冰箱，并观察预测、移动和新的摄像头画面如何循环更新。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/assets/demo.gif" alt="LightNav chassis navigation demo" /></div>

*图 7.3-1. 底盘观察房间、预测路径，并根据语言指令移动。*

本章假设项目、模型权重、两个 Python 环境、场景和底盘资源均已准备就绪。首次安装时，请完成[实验指南，路线 B](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-b-prepare-a-new-device)。如需使用自己的 CAD 模型，请参阅[自定义底盘资料](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/examples/custom-chassis/README.md)。以下命令使用现有项目的默认资源。

## 7.3.1 检查并启动 Jetson 上的服务

通过 SSH 连接，并在 **Jetson 终端**中运行：

```bash
cd /home/seeed/workspace/LightNav-0
bash scripts/jetson_lightnav.sh status
python3 scripts/jetson_sim_demo.py status
```

端口 8050 上的模型服务执行 GPU 推理。端口 8091 上的演示服务提供仿真和网页界面。请复用已就绪的模型。使用现有演示前，请确认没有其他人正在控制它。

**仅启动未运行的服务。**如果模型已停止：

```bash
bash scripts/jetson_lightnav.sh start
bash scripts/jetson_lightnav.sh status
```

等待模型就绪。如果演示已停止，请启动它并检查运行状态：

```bash
python3 scripts/jetson_sim_demo.py start --host 127.0.0.1 --port 8091
curl -fsS http://127.0.0.1:8091/api/health
```

预期结果为 `ok=true`、`model_ready=true`，仿真字段 `physics_alive=true` 和 `render_alive=true`，以及 `frame_age_s` 小于 1。几秒后再次检查：仿真时间和帧数应持续增加。仅返回进程 ID 并不能证明服务已就绪。

这些命令使用原始部署的资源路径。如果您准备了重新放置的课程资源，请提供[实验指南，路线 A](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#route-a-use-an-already-deployed-device)中的配置参数。如果缺少文件，请在重新安装任何内容之前检查其资源路径。

## 7.3.2 从您的计算机打开网页演示

在**您自己的计算机**上运行以下命令。替换 `YOUR_JETSON_IP`，必要时也替换 SSH 用户名。使用两个终端建立两个独立连接。

终端 1：

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18091:127.0.0.1:8091 "$JETSON_HOST"
```

终端 2：

```bash
export JETSON_HOST=seeed@YOUR_JETSON_IP
ssh -N -o ControlMaster=no -o ControlPath=none \
  -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:18092:127.0.0.1:8091 "$JETSON_HOST"
```

保持两个终端打开，然后访问 **http://127.0.0.1:18091/**。

在此地址下，页面使用 18091 端口传输视频，使用 18092 端口进行控制，因此需要两条隧道。隧道等待时没有进一步输出是正常的。如果端口被占用，请检查现有的本地隧道。Jetson 后端连接到模型的 8050 端口；浏览器无需单独建立模型隧道。

## 7.3.3 使用一条指令启动导航

确认第一人称和第三人称视图正在更新，且模型已就绪。输入：

> 找到房间里的冰箱并停在它旁边。

您也可以尝试自己的指令。点击一次 **Start navigation**。系统会持续采集图像、请求预测并跟踪有效路径，无需为每次预测再次点击。

观察三个区域：

- **实时视图：**机器人当前看到的画面以及底盘是否正在移动。
- **最新预测：**用于该次决策的采集画面、目标指向和路径。
- **俯视轨迹：**参考路径和机器人的实际移动轨迹。

计算新预测时，机器人可以继续跟踪仍然有效的路径。路径走完、结果过期或检查失败会导致机器人等待或停止，页面上会显示原因。重新启动前请先阅读该原因。

**STOP** 会立即取消任务。**RESET** 会将已停止的仿真恢复到配置的起始状态。更改指令或重试之前，请按下 STOP 并确认机器人已停止。请分别记录模型停止、用户取消和路径检查导致的停止。

## 7.3.4 结束演示

按下页面上的 STOP。要关闭您所在小组的演示，请在 Jetson 上运行：

```bash
cd /home/seeed/workspace/LightNav-0
python3 scripts/jetson_sim_demo.py stop
```

在每个本地 SSH 终端中按 `Ctrl+C` 关闭隧道。共享模型服务请按照指导教师的安排处理，并使用启动器管理您自己的演示进程。

启动输出或 `status` 输出字段会标明日志目录。请保存指令、终止原因和观察结果。详细分析请参阅[实验指南](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)。

## 7.3.5 快速故障排查

| 现象 | 首先检查 |
| --- | --- |
| 页面无法打开 | Jetson 上的演示状态和本地 18091 隧道 |
| 视频正常但按钮无响应 | 18092 控制隧道以及是否有其他控制客户端争用 |
| 模型未就绪 | 8050 端口上的模型状态；就绪后，请负责人仅重启空闲的演示 |
| 机器人等待或停止 | 显示的原因：模型发出停止指令、参考路径过期或碰撞检查 |

请依次检查服务就绪状态、浏览器连接、模型响应和实际移动情况。首次部署、资源准备和进一步诊断请参阅[完整实验指南](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)。

[7.2 了解 LightNav-0](/cn/jetson_mobile_robot_semantic_grounding_learned_vln) · [返回 M7](/cn/jetson_mobile_robot_vision_language_navigation_overview)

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
