---
title: "面向移动机器人的 Jetson YOLO 目标检测与 TensorRT 部署"
description: "移动机器人全栈课程：4.1 YOLO 目标检测：从预训练模型到 TensorRT"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_yolo_object_detection_tensorrt_deployment
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.1 YOLO 目标检测：从预训练模型到 TensorRT

## 概述

### 课程代码入口

在克隆的课程源码目录中运行以下命令。根据你的本地仓库路径修改一次 `M4_CODE_ROOT`：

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

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/ZDIIbrRovoXY93x5OKAczK2NnNd.png" alt="Course Overview" /></div>

摄像头可以提供一整幅由像素组成的图像，却不会告诉你画面中有什么、它们在哪里。目标检测恰好回答这两个问题：每个目标属于什么类别，以及它在像素坐标中的位置。完成 2.4 后，你已经获得了实时刷新的鸟瞰图；这幅图像回答了“地面如何延伸”，却无法回答“路上有什么”。M4 从目标检测入手，补充这一层信息，本章则以广泛使用的 YOLO 目标检测器为切入点。

### 本课内容

| 阶段     | 你将理解的内容                                                                              | 最终能够做到的事                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 读取      | 模型的 `[1, 84, 8400]` 输出是什么，以及置信度、IoU 和 mAP 分别回答什么问题    | 读懂检测结果，不再将后处理视为黑盒                                |
| 部署    | PyTorch → ONNX → TensorRT 三阶段导出，以及引擎如何与硬件和版本绑定 | 清楚说明一个引擎能否在另一台机器上使用，并了解输入形状为何固定 |
| 集成 | 检测结果如何转换为 ROS 2 话题：消息类型、QoS、时间戳和空帧                 | 读懂 `/perception/detections` 的各项关键设计，了解下游依赖哪些信息                     |
| 验证    | 如何测量检测流水线的性能，以及需要记录哪些条件            | 生成可复现、可比较的测量记录                                                    |

### 学习成果

- 解释 YOLO 输出张量 `[1, 84, 8400]` 中每个维度的含义，以及数字 8400 的推导过程。

- 理解 Letterbox 缩放和填充，以及逆变换为何必须复用相同的 `s`、`dw` 和 `dh`。

- 解释 IoU、mAP@0.5、mAP@0.5:0.95 和精确率 / 召回率之间的定义差异，并了解报告 mAP 时必须附带哪些条件。

- 解释 PyTorch → ONNX → TensorRT 三个阶段各自解决的问题，以及引擎为何与 GPU 架构和 TensorRT 版本绑定。

- 在 J501 上运行 `bev_detection` 检测流水线，并使用 `ros2 topic` 验证输出消息类型、QoS 和时间戳。

- 解释 M4.1 和 M4.2 之间的职责边界：检测节点为何不填写 `id`，以及为何也必须发布空帧。

- 使用设备端脚本生成包含测量条件的性能记录，而不是只给出一个帧率数字。

### 硬件和软件清单

- 平台：reComputer Robotics J501（Jetson AGX Orin 32GB）
- JetPack 6.2.1
- ROS 2 Humble
- GMSL 或 USB 摄像头

### 前提条件

- 系统已完成烧录：请参阅 [1.2 JetPack 6.2 系统烧录与基本配置](https://seeedstudio.feishu.cn/docx/UweQdPUKYobmfMxYjZkcy1ZpnNh)
- 你可以使用 `ros2 topic list` / `ros2 topic echo` / `ros2 topic info -v` 查看话题和 QoS。本章不要求你编写 ROS 2 节点。
- 基础知识：Python 3 的基本用法（读取张量形状、查看数组切片）。

### 运行预览

在 Jetson 上，从 `$M4_CODE_ROOT` 运行 `./scripts/m4/run_m4_1_demo.sh`，即可独立运行检测。要在浏览器中切换模块，请运行 `./scripts/m4/run_m4_web_hub.sh`，打开 `http://<Jetson-IP>:8080/m4/1`，然后选择“4.1 Detection”。两个入口都会发布 `/perception/detections`，因此不要同时启动两条摄像头流水线。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_runtime_m41_detection.png" alt="M4.1 running on the Jetson's physical indoor camera, with detection labels and scores" /></div>

## 首先了解：从图像到检测框

### 模型输出：中心点、宽高和置信度

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/X0IebHJTPocTj3x7x0LcxEgRnHh.gif" alt="What the Model Outputs: Center Point, Width and Height, and Confidence" /></div>

YOLO 不会直接输出少量最终检测框，而是先在多个尺度上生成大量候选预测。以 **YOLO11、640×640 输入和 COCO 的 80 个类别**为例，原始推理输出张量通常具有以下形状：

`[1, 84, 8400]`

三个维度的含义如下：

- `1`：批次大小；

- `84 = 4 + 80`：4 个边界框参数 + 80 个类别分数；

- `8400`：预测位置的总数。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/yolo11.png" alt="YOLO11 output layout" /></div>

8400 个预测位置来自三个不同的尺度：`80×80 + 40×40 + 20×20 = 8400`，分别对应步长为 8、16 和 32 的特征层。换句话说，YOLO 同时在不同分辨率的特征图上进行预测：分辨率较高的层更擅长发现小目标，而分辨率较低的层具有更大的感受野。对于每个预测位置，模型最终给出：

`[cx, cy, w, h, class_0, class_1, ..., class_79]`

其中，`cx` 和 `cy` 是预测框的中心点，`w` 和 `h` 是其宽度和高度。在常见的 YOLO11 推理输出中，这些边界框参数已经解码，通常对应网络输入图像的坐标系，例如 640×640 输入下的像素坐标。后面的 80 个值是**模型对每个类别预测的分数**。对于一个候选框，通常取最高的类别分数作为该框的置信度，并将对应类别作为预测类别。如果该分数低于配置的 `conf` 阈值，就可以直接丢弃该候选框。因此，8400 个候选框并不会全部进入最终结果。典型的后处理流程如下：

`8400 candidates → confidence filtering → NMS → final detection boxes`

### 指标定义：IoU、mAP、精确率 / 召回率、混淆矩阵

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/THqIbcVPuovArkxO4VAcgyhdngh.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

交并比（IoU）衡量预测框与真实标注框之间的重叠程度；它是判断“检测正确 / 检测错误”的阈值依据，也是各项 mAP 指标中阈值的来源。

$\mathrm{IoU} = \frac{|A \cap B|}{|A \cup B|}$，**其中 A 是预测框，B 是真实标注框**；分子是两者的交集面积，分母是两者的并集面积。IoU 越接近 1，两个框的重合程度越高。mAP@0.5 使用的 IoU 匹配阈值为 0.5。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/MTT0bEIBdoVIKuxTsMccUISwnPb.png" alt="Metric Definitions: IoU, mAP, Precision / Recall, Confusion Matrix" /></div>

- **mAP@0.5**：将 IoU 阈值固定为 0.5，计算每个类别的精确率–召回率曲线下面积（平均精度，AP），然后对所有类别的 AP 求平均值。

- **mAP@0.5:0.95**：对从 0.5 到 0.95、步长为 0.05 的十个 IoU 阈值下的结果求平均值。它对边界框定位精度更敏感，是 COCO 常用的核心指标。

- **精确率**：P = TP / (TP + FP)，回答“报告的检测框中有多少是真实目标”。它会随着 `conf` 阈值的提高而上升。

- **召回率**：R = TP / (TP + FN)，回答“画面中真实存在的目标有多少被找到了”。它会随着 `conf` 阈值的提高而下降。

### 从 PyTorch 到 TensorRT：三阶段导出

首先回答一个自然的问题：模型从哪里来？本页使用的 `yolo11n` 是 Ultralytics 发布的 COCO 预训练权重，无需自行训练。如果你的场景类别与 COCO 差异很大（例如识别工作站上的特定零件），则必须先使用自己的数据进行微调。这是一个独立的训练流程，与本章介绍的部署流水线没有交集。本章从“你已经有了一个模型”开始。

部署分为三个阶段，每个阶段都可以单独验证；出现问题时，先定位问题所在的阶段，再修改参数。

1. **PyTorch → ONNX**：

```bash
yolo export model=yolo11n.pt format=onnx simplify=True dynamic=False
```

- **simplify=True** 会合并冗余节点，降低构建时遇到不受支持算子的概率；
- **dynamic=False** 固定输入形状，从而生成静态引擎，其内存分配可在构建时确定。

2. **ONNX → TensorRT 引擎**：

```bash
trtexec --onnx=yolo11n.onnx --saveEngine=yolo11n_fp16.engine --fp16 --memPoolSize=workspace:4096
```

此阶段会进行算子融合、层选择和内核自动调优，因此同一个 ONNX 在不同 TensorRT 版本和**不同 GPU 上构建的引擎不可移植！**

3. **确定输出约定**：本机引擎的输出为 `output0: float32[1, 84, 8400]`，即一对多路径，因此后处理必须包含 NMS。导出时的选择会固化到计算图中；加载时再次传入参数不会重建计算图。

**引擎与 GPU 架构和 TensorRT 版本绑定**，因此更换设备后需要重新构建。这不是配置问题，而是序列化引擎的本质：它存储的是编译后的内核和调度计划，而不是可移植的中间表示。

导出完成后，先检查 ONNX 本身是否有效，再将其交给 trtexec：

```bash
python3 -c "import onnx; m=onnx.load('yolo11n.onnx'); onnx.checker.check_model(m); print(len(m.graph.node))"
```

如果节点数量与预期相差过大，说明 `simplify` 合并了不该合并的算子；返回并使用 `simplify=False` 重新导出。

**一句话记忆**：ONNX 回答“**算子是如何编写的**”；引擎回答“**如何在这块 GPU 上最快地执行**”。

### 精度模式：FP32 和 FP16

| 精度模式 | 构建方式                     | 代价                                                                                                                                                                                                                   |
| -------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FP32           | 运行 trtexec 时不指定精度标志 | 精度基准，延迟最高；用作精度比较的参考值                                                                                                                  |
| FP16           | 添加 `--fp16`                     | AGX Orin 的 Tensor Core 原生支持半精度，可同时将内存访问量和计算量减半；实际收益取决于层结构，因此应在相同条件下测量并填入表格 |

### 预处理与后处理：Letterbox 和坐标还原

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/resize.png" alt="Letterbox scaling" /></div>

预处理必须解决一个矛盾：网络只接受固定尺寸的正方形输入，而摄像头提供的帧具有任意宽高比。直接拉伸会改变目标的宽高比，使边界框回归学到错误的形状，因此采用 Letterbox（保持宽高比缩放 + 灰色填充）。

先计算缩放比例，再计算边距；这两步决定了后处理能否还原原图坐标。

$s = \min\left(\frac{640}{W_{src}},\ \frac{640}{H_{src}}\right)$

其中，$W_{src}$ / $H_{src}$ 分别是原图的宽度和高度，$s$ 是缩放比例。缩放后的新尺寸为 $(\mathrm{round}(W_{src}\cdot s),\ \mathrm{round}(H_{src}\cdot s))$，剩余部分在左右和上下均匀填充灰度值 114，边距分别记为 $d_w$ 和 $d_h$。逆变换只需从模型输出的边界框坐标中减去边距，再除以缩放比例：

$x_{src} = \frac{x_{model} - d_w}{s}, \quad y_{src} = \frac{y_{model} - d_h}{s}$

这里最常见的错误是将 `dw` / `dh` 当作缩放后的尺寸，或者忘记网络输入采用 CHW 布局，直接传入 HWC。编写代码时，将这些步骤封装成函数，让逆变换复用相同的 `s`、`dw` 和 `dh`；这样误差就会缩小到整数舍入造成的 1 像素以内。

```python
import cv2
import numpy as np

def letterbox(img, new_shape=640, color=114):
    h, w = img.shape[:2]
    s = min(new_shape / w, new_shape / h)
    nw, nh = int(round(w * s)), int(round(h * s))
    resized = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_LINEAR)
    canvas = np.full((new_shape, new_shape, 3), color, dtype=np.uint8)
    dw, dh = (new_shape - nw) // 2, (new_shape - nh) // 2
    canvas[dh:dh + nh, dw:dw + nw] = resized
    return canvas, s, dw, dh

def to_nchw_bgr2rgb(canvas):
    x = canvas[:, :, ::-1].astype(np.float32) / 255.0        # BGR -> RGB, normalized to 0-1
    return np.ascontiguousarray(x.transpose(2, 0, 1))[None]  # HWC -> 1CHW
```

后处理分为四步，设备端的 `bev_detection` 完全遵循这一流程：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/nms.png" alt="Non-maximum suppression (NMS)" /></div>

1. **置信度过滤**：在 8400 个预测点中，第 i 个点的类别分数位于 `output[4 + c][i]`，而不是“第 i 行的第 5 到 84 列”。按照这一布局取每个点的最大类别分数，若低于 `conf` 阈值，则丢弃整个点。本机的 `confidence_threshold` 默认为 0.25。如果漏检较多，可将其降至 0.1 后再次观察。

2. **坐标转换**：将 (cx, cy, w, h) 转换为左上角 / 右下角坐标 (x1, y1, x2, y2)。

3. **非极大值抑制**：在同一类别内按分数排序，抑制与已保留边界框的 IoU 超过 `iou` 阈值的边界框。本机的 `nms_threshold` 默认为 0.45。此步骤是单线程 O(n²) 操作；对于 8400 个候选点，最坏情况下需要约 3500 万次 IoU 计算，是此流程中最值得关注的开销。

4. **坐标还原与裁剪**：使用上述两个公式转换回原图坐标，再裁剪到图像边界内，避免边界框画到画面之外。

NMS 按类别分别执行，因此两个重叠但类别不同的目标都会被保留；反过来，如果同一个目标被分配了两个类别，就会有两个边界框叠在一起。如果希望不同类别之间也相互抑制，可以切换到类别无关的 NMS，本页不涉及此内容。

### 全貌：此流程如何运行

了解理论后，先不要急着输入命令。下图展示了 `bev_detection` 流程的全貌：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment/images/m4_1_detection_pipeline.png" alt="Detection pipeline overview: the journey of one frame and model preparation" /></div>

**1. 摄像头生成图像。** GMSL 摄像头持续从 `/dev/video0` 输出原始 YUY2 格式的帧。

**2. 解码并发布。** `csi_camera_publisher.py` 使用 GStreamer 将 YUY2 解码为 BGR 彩色图像，封装为 `sensor_msgs/Image`，并发布到 `/perception/cameras/front/image`。从此，任何节点都可以订阅此图像流。如果上游不是此脚本（例如，另一个模块在不同的图像命名空间下发布），可以在中间加入 `camera_adapter_node`，它只负责转发，不参与推理。

**3. 检测节点接收任务。** `yolo_trt_node` 每收到一帧，就会执行三项操作：

- **预处理（CPU）**：通过 Letterbox 缩放至 640×640、灰色填充、BGR 转 RGB——相当于将一张大照片放入正方形画框，并记住缩放比例和边距，以便后续还原；
- **推理（GPU）**：TensorRT 引擎接收 `1×3×640×640` 并输出 `1×84×8400`——8400 个候选位置，每个位置提供边界框坐标和 80 个类别分数；
- **后处理（CPU）**：置信度过滤（默认 0.25）、NMS 去重（默认 0.45），然后使用预处理时记录的缩放比例和边距将边界框还原到原图坐标。

**4. 发布结果。** 检测到的边界框被封装为 `vision_msgs/Detection2DArray` 并发布到 `/perception/detections`，这是下游可以直接使用的标准 ROS 2 二维检测消息。此消息有三项特意设计：时间戳继承自源图像，而不是重新生成；即使没有目标也会发布空数组；`id` 留空。前两项容易理解；`id` 为 4.2 节中的跟踪器的跟踪 ID 保留——如果检测节点填入该字段，跟踪器就无法区分“上一帧的旧目标”和“检测器自行编造的编号”。

**5. 交由跟踪处理（虚线）。** 检测节点的职责到此结束：它只回答“这一帧中看到了什么”。“这是否与上一帧是同一个目标”由 4.2 的 ByteTrack 接管，它会为每个检测框填入稳定的跟踪 `id`。

右侧分支展示了引擎的来源：`yolo11n.pt → yolo11n.onnx → trtexec --fp16 → yolo11n_fp16.engine`。该引擎是针对当前 GPU 编译的产物；更换设备或 TensorRT 版本后需要重新构建。在主路径中，每一帧都使用该引擎，不再使用原始模型。

最后说明一下 QoS：图像话题都使用 `SensorDataQoS`（尽力而为）——丢失一帧无关紧要，而重传旧帧只会导致延迟累积；订阅端也必须使用它，否则 DDS 不会建立连接，表现为“发布端有数据，订阅端却收不到任何数据”。故障排查部分有专门的条目介绍这一问题。

了解全貌后，下一步是运行流水线，并使用 `ros2 topic` 验证各项设计。

## 动手实践：运行检测模型并发布到 ROS 2 话题

共四个步骤，每一步都有可验证的输出。所有命令均在 J501 上执行，工作目录为 `$M4_CODE_ROOT`。运行前，先确认电源模式为 MAXN，否则后续测得的数据无法比较。

### 第 1 步：确认环境、模型产物和节点

首先确认模型、标签和节点均已就绪，以免之后将环境问题误认为操作错误。

```bash
cd "$M4_CODE_ROOT"

# Model artifacts
ls -l models/m4/detection/engines/yolo11n_fp16.engine
ls -l models/m4/detection/labels/coco.names

# Installed executable
ls -l install/bev_detection/lib/bev_detection/yolo_trt_node

# Check the installed version
python3 -c "import tensorrt as trt; print('trt', trt.__version__)"   # 10.3.0
```

引擎、标签和可执行文件缺一不可。配置文件 `4.1-yolo-object-detection/ros2/bev_detection/config/yolo.yaml` 中还声明了 `expected_trt_version: "10.3"`；如果版本不匹配，请在目标设备上重新构建引擎。

### 第 2 步：启动现有演示

这一步将实际运行检测流水线。

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_demo.sh
```

脚本默认使用 `CAMERA_SOURCE=csi`，读取 `/dev/video0`，并默认发布 1920×1080@30 的图像。随后将图像送入 `yolo_trt_node`，并在 `/perception/demo/m4_1` 上发布调试图像。

可选开关（均为环境变量）：`CAMERA_SOURCE`、`CAMERA_DEVICE`、`CAMERA_WIDTH` / `CAMERA_HEIGHT` / `CAMERA_FPS`、`VIEWER`、`DURATION`。

### 第 3 步：验证 `/perception/detections` 消息

接下来，不要只看话题是否存在；还要逐一验证全貌中介绍的三项设计。

```bash
ros2 topic list | grep perception
ros2 topic info -v /perception/detections
ros2 topic hz /perception/detections
ros2 topic echo /perception/detections --once
```

逐项检查：

- **消息类型**为 `vision_msgs/msg/Detection2DArray`；

- **QoS** 为 `BEST_EFFORT` / `KEEP_LAST`（深度为 10）/ `VOLATILE`，对应订阅端的 `SensorDataQoS`；

- **时间戳和 frame_id** 与源图像一致，而不是当前时间。将 `/perception/cameras/front/image` 和 `/perception/detections` 的 `header.stamp` 并排比较，两者应完全相同；

- **空帧也会发布消息**：将摄像头对准没有可检测目标的场景，确认 `/perception/detections` 仍持续发布消息，且 `detections` 为空数组。拔掉摄像头无法测试这一设计，因为其前提是“完成推理的输入帧”。如需严格检查，请使用 `./scripts/m4/test_empty_frame_contract.sh`；

- **`id` 字段为空**：`ros2 topic echo /perception/detections --field detections[0].id` 不应有有效值。填充该字段是 4.2 的职责。

### 第 4 步：性能测量方法

最终需要的是一份完整记录测量条件的结果，而不是一个孤立的帧率数值。

```bash
cd "$M4_CODE_ROOT"
./scripts/m4/run_m4_1_benchmark.sh 30
```

该脚本使用真实摄像头输入测量此流水线的帧率和延迟，结果保存在 `output/m4/4.1` 中。

**本页面不提供目标帧率数值。** 原因有两方面：首先，仓库中的两份设计文档对同一引擎给出了相互矛盾的读数，且均未注明测量条件；其次，帧率本身高度依赖电源模式、摄像头分辨率和场景。你需要完整记录条件，然后自行测量。

### 验收标准

| 检查项                      | 通过标准                                                                                                                             | 未通过时首先检查                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| 环境自检     | 引擎、`coco.names` 和 `yolo_trt_node` 三者均存在；TensorRT 版本为 10.3.x                                           | 是否已运行 `colcon build`；引擎是否被替换为使用其他 TensorRT 版本构建的引擎 |
| 消息和 QoS            | `/perception/detections` 的类型为 `vision_msgs/msg/Detection2DArray`；QoS 为 `BEST_EFFORT` / `KEEP_LAST`（深度为 10）/ `VOLATILE` | 订阅端是否也使用 `SensorDataQoS`（参见故障排查中的“下游收不到任何数据”）                  |
| 时间戳继承      | 检测消息的 `header.stamp` 与源图像一致                                                                            | 是否有人使用 `now()` 重新设置了时间戳                                                                    |
| 空帧行为       | 在没有目标的场景中，话题仍在发布消息，且 `detections` 为空数组                                                 | 节点是否在检测框集合为空时提前返回                                                                       |
| 职责边界 | `detections[i].id` 为空                                                                                                                | 是否误将跟踪的 ID 逻辑写入了检测节点                                               |
| 坐标还原     | 使用位于已知像素位置的目标进行验证；还原误差在 1 像素以内                                                       | `dw` / `dh` 是否使用了缩放后的尺寸；是否重新计算了 `s`                                                     |
| 测量记录         | 七项条件均已列明，并附有脚本的原始输出                                                                       | 是否只复制了帧率而遗漏了条件                                                        |

## 常见问题与故障排查

### 检测框整体偏移或缩放比例错误

- **现象**：检测框位置系统性地偏向一侧，或检测框比目标大一圈或小一圈，而类别和置信度均正常。

- **原因**：Letterbox 逆变换使用了错误的 `dw` / `dh`，或者图像直接以 HWC 格式送入网络，或者使用拉伸后的尺寸重新计算了缩放比例。

- **解决方法**：首先打印模型输入和输出张量的形状，确认其布局；然后绘制一张已知尺寸的方形图像（例如 100×100 像素的直角标记），让它经过整个流水线，检查还原后的检测框是否回到原始位置，误差是否在 1 像素以内。修复时，让预处理和后处理共用相同的 `s`、`dw` 和 `dh`。

### 帧率远低于预期

- **现象**：使用其他来源的引擎或在另一台机器上运行时，相同输入的帧率差异很大。

- **原因**：瓶颈很可能不在推理。常见情况包括预处理在 CPU 上逐帧调整尺寸、每帧同步等待 GPU、实际加载了 FP32 引擎，或后处理在 Python 中循环处理 8400 个预测点。

- **解决方法**：使用 `jtop` 查看 GPU 利用率；如果低于 50%，基本可以断定瓶颈在 CPU 或同步等待。逐帧测量预处理、推理和后处理三个阶段的耗时，优先修复耗时最长的阶段。确认节点加载的是 `yolo11n_fp16.engine`，而不是自行替换的 FP32 引擎。

### 摄像头流水线丢帧

- **现象**：视频能够输出，但偶尔卡顿，或者读取到的帧的时间戳跳动很大。

- **原因**：摄像头缓冲过多、格式转换在 CPU 上执行，或者实际可达到的帧率低于配置值。

- **解决方法**：首先分别验证摄像头流水线和推理：只运行摄像头发布节点，确认它能稳定达到目标帧率，然后再加入检测。如果将两者混在一起排查，就无法判断是摄像头问题还是推理问题。

### `/perception/detections` 有数据，但下游收不到任何数据

- **现象**：`ros2 topic hz /perception/detections` 看起来正常，但自行编写的订阅端一条消息也收不到，也没有报错。

- **原因**：**QoS 不兼容**。发布者使用 `SensorDataQoS`（尽力而为）；如果订阅者使用默认的可靠模式，DDS 会判定两者无法连接，直接不建立连接，也不报告错误。

- **解决方法**：使用 `ros2 topic info -v /perception/detections` 确认发布者的 QoS，并将订阅者改为使用 `rclcpp::SensorDataQoS()`（C++）或 `qos_profile_sensor_data`（Python）。这是订阅实时传感器话题时最常见的陷阱。

### 空检测帧导致下游轨迹计数异常

- **现象**：将检测结果接入 4.2 后，目标被遮挡时轨迹立即中断，仿佛 `lost_track_buffer` 没有生效。

- **原因**：检测节点选择不发布 `detections` 为空的帧，或者下游将“空数组”视为“未收到消息”。

- **解决方法**：确认检测节点**发布每一帧**，且空帧发布空数组；下游也必须将空数组视为有效观测，以递增丢失计数。M4.1 的验收标准中对此设计有专门的检查；修改检测节点时，不要随意添加“检测框集合为空时提前返回”的逻辑。

> **下一步：**将本页的 `/perception/detections` 交给 4.2 多目标跟踪模块。跟踪模块不会重新训练检测器，也不会改变检测结果；它只负责为同一目标的检测框分配稳定的 ID。检测侧有三项因素直接影响跟踪性能：检测框的坐标精度、`iou` 阈值，以及是否仍然发布空帧。整体方案中已经划清了边界：检测节点不填写 `id`，这是跟踪模块的职责。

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
