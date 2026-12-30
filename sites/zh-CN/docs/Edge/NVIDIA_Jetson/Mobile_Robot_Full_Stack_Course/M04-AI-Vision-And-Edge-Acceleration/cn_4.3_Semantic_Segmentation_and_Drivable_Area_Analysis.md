---
title: "用于可行驶区域分析的 Jetson 语义分割"
description: "移动机器人全栈课程：4.3 语义分割：从像素类别到地面候选区域"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_segmentation_drivable_area_analysis
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.3 语义分割：从像素类别到地面候选区域

## 本章内容

### 课程代码入口

在克隆的课程源码中，从 M4 的 `code/` 目录运行本章代码：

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

目标检测使用边界框圈出物体。语义分割则为图像中的**每个像素**预测一个类别。它显示哪些区域看起来像道路、墙壁或车辆，而类别映射可以将选定区域转换为地面候选掩码。预测类别回答的是“这个像素看起来像什么？”，但它本身并不能回答“机器人能否安全通过这里？”

本章使用包含 19 个 Cityscapes 类别的 SegFormer-B0 模型来解释两种输出。`/perception/semantic_mask` 为每个像素存储一个类别 ID。`/perception/drivable_mask` 在预测类别被配置选中的位置写入 255，在其他位置写入 0。第二个话题保留原有名称，但应将其理解为**地面候选区域**。

学完本章后，你应该能够区分三种分割任务、理解分割指标和逻辑值、解释为什么要在确定最终类别之前恢复几何尺寸，并正确解读这两种掩码。

### 运行预览

在 Jetson 上的 `$M4_CODE_ROOT` 目录中，运行独立的分割演示：

```bash
./scripts/m4/run_m4_3_demo.sh
```

如需在浏览器中切换模块，请改为运行 `./scripts/m4/run_m4_web_hub.sh`，然后打开 `http://<Jetson-IP>:8080/m4/3`。选择“4.3 Segmentation”以查看原始图像、语义视图和地面候选区域视图。每次只运行一种模式。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/m4_runtime_m43_segmentation.png" alt="M4.3 semantic segmentation and ground-candidate view in the Jetson Hub" /></div>

*一段室外道路视频。绿色标记模型预测为道路且映射将其纳入地面候选掩码的像素。*

## 1. 像素类别与物体实例

假设一帧画面中有两辆车、一段道路和一面墙。不同分割任务的区别在于是否需要区分这两辆车：

| 任务 | 输出 | 能否区分两辆车？ |
| --- | --- | --- |
| 语义分割 | 每个像素一个类别 ID | 不能；两辆车的像素都标记为汽车 |
| 实例分割 | 每个物体一个掩码和实例 ID | 能；每辆车都有自己的掩码 |
| 全景分割 | 将道路、墙壁等区域与可识别的物体实例统一输出 | 能，同时保留道路区域的类别 |

本章使用**语义分割**将像素归入道路、墙壁和汽车等类别。语义掩码不包含目标 ID、距离或高度。要跨帧跟踪某一辆特定的车，还需要物体身份信息。

## 2. 图像如何转换为类别图

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/6a769168c7fb4465ce536068fb66a385a2afde28.png" alt="Segmentation pipeline: source image → letterbox → SegFormer-B0 logits → restore to the original size → semantic mask and ground candidates" /></div>

一帧图像依次经过以下步骤：

```text
Original image → aspect-preserving resize and letterbox padding → normalized input
               → SegFormer-B0 → class logits
               → restore logits to the original image geometry → pixelwise argmax
               → semantic mask → configured class mapping → ground-candidate mask
```

**缩放与填充。**模型接受固定尺寸的输入，而相机图像有其自身的宽高比。不拉伸地缩放可以保留物体形状；信箱式填充则用于填满剩余区域。处理流程会记录缩放比例和填充量，以便将输出与原始图像对齐。当前实现使用双线性采样缩放图像，然后将颜色转换为模型所需的通道顺序和归一化数值。如果丢失记录的几何信息，掩码边界在原始帧中就会发生偏移。

对于尺寸为 `W×H` 的原始图像和尺寸为 `Wm×Hm` 的模型输入，缩放比例为 `min(Wm/W, Hm/H)`。缩放后的尺寸会被取整，剩余的宽度或高度则用于填充。恢复时必须使用**实际取整后的尺寸和填充位置**；直接将填充后的模型画布拉伸到原始图像尺寸会导致区域错位。

**逻辑值。**该模型接受形状为 `[1,3,512,1024]` 的输入，并输出形状为 `[1,19,128,256]` 的逻辑值：依次为批次大小、19 个类别，以及输入分辨率四分之一的高度和宽度。每个输出位置都有 19 个分数。这些分数称为逻辑值，尚不是概率。结果恢复到原始图像尺寸后，得分最高的类别可能成为最终类别。

**先恢复，再分类。**该实现使用保存的缩放比例和填充信息，通过双线性插值将每个类别的逻辑值恢复到原始图像中的对应位置。填充部分不属于真实场景。随后，它在每个像素处选择得分最高的类别（argmax）。这些类别 ID 构成 `/perception/semantic_mask`。

考虑一个只有道路和墙壁的教学示例。左侧输出位置的逻辑值为 `road=4, wall=0`；右侧为 `road=0, wall=2`。在从左向右 60% 的位置，线性插值得到 `road=1.6, wall=1.2`，因此道路仍然胜出。如果先对两个端点分类，再使用最近邻采样放大类别图，该点就会继承右侧的墙壁类别。**先对分数插值，再选择类别**，才能保留边界附近各类别之间的竞争关系。

几何位置正确并不保证类别正确。几何信息决定预测结果绘制在哪里；模型权重决定预测的内容。室内家具和线缆不同于道路数据集中的场景和类别，因此仅靠几何信息无法消除这种场景差异。

## 3. 解读分割指标

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/9cdd9d6e2fa9a2e0ee913415eb2c10e57ebf6560.png" alt="TP / FP / FN and the IoU convention" /></div>

评估类别图需要一张带有像素级标注的参考图像。对于某一个类别，例如道路：

- **TP：**参考标注和预测结果中，该像素均为道路。
- **FP：**参考标注中该像素不是道路，但被预测为道路。
- **FN：**道路像素被预测为其他类别。

该类别的 `IoU = TP / (TP + FP + FN)`。**mIoU** 是各类别 IoU 的平均值。**像素准确率**是所有像素中分类正确的比例。**FW-IoU** 根据各类别在参考标注像素中所占的比例，对类别 IoU 进行加权平均：`Σ(class frequency × class IoU)`。

对于一张包含 100 个像素的教学图像，假设参考标注中有 80 个地面像素、15 个墙壁像素和 5 个人物像素。如果模型将所有位置都预测为地面，像素准确率仍为 80%。地面的 IoU 为 80%，而墙壁和人物的 IoU 均为零，因此 mIoU 约为 26.7%，FW-IoU 为 64%。同一预测会产生不同的数值，因为这些指标关注的问题不同：总体上有多少像素正确、各类别的表现如何，以及常见类别的贡献有多大。

还应查看**各类别 IoU 和混淆矩阵**。将大量人物像素误分类为墙壁可能几乎不会改变总体准确率，却可能对任务产生重大影响。这些指标描述的是类别预测质量；即使地面类别预测正确，也不能证明可以安全通行。

## 4. 本章为何使用 SegFormer-B0

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis/images/aa16630b65003953c2aa5276a7a7bb82b2b29244.png" alt="SegFormer versus DeepLabV3+ architecture" /></div>

语义分割模型提取图像特征，并将其组合成类别分数图。两种常见架构以不同方式获取上下文信息：

| 架构 | 如何获取上下文信息 | 如何生成分割结果 |
| --- | --- | --- |
| SegFormer | 分层 MiT Transformer 提取多个尺度的特征 | 轻量级全 MLP 解码器将这些特征组合成逻辑值 |
| DeepLabV3+ | 卷积主干网络使用空洞卷积和 ASPP 组合不同感受野的信息 | 解码器结合较浅层的特征来细化物体边界 |

为什么要使用多个尺度？宽阔的道路区域需要更大范围的上下文信息，而细杆或物体边界则需要局部细节。SegFormer 从多个分辨率的特征中收集信息。DeepLabV3+ 使用不同膨胀率的空洞卷积分支观察不同范围，再结合较浅层的特征来恢复边界。

这里运行的处理流程使用 SegFormer-B0，因此关键思路是**多尺度特征 → 逻辑值 → 原始图像类别图**。表格描述的是架构，而不是通用的速度或精度排名。模型选择取决于目标场景的标注数据和部署条件。

延伸阅读：[SegFormer 论文](https://arxiv.org/abs/2105.15203)、[DeepLabV3+ 论文](https://arxiv.org/abs/1802.02611)和 [SegFormer 模型文档](https://huggingface.co/docs/transformers/model_doc/segformer)。

## 5. 从语义掩码到地面候选区域

当前模型的类别 ID 来自 Cityscapes。设置 `drivable_class_ids: [0]` 会选择 ID 0，即 `road`。实现过程首先根据配置构建查找表，然后检查每个像素的预测类别。选中的 ID 在候选掩码中对应 255，其他 ID 则对应 0。因此，道路像素变为 255，而人行道像素（ID 1）仍为 0。将 1 添加到列表中会改变映射关系，但不会改变模型原始的类别预测。

| 话题 | 像素含义 | 需要考虑的问题 |
| --- | --- | --- |
| `/perception/semantic_mask` | 0 到 18 的类别 ID | 模型预测此处属于什么类别？ |
| `/perception/drivable_mask` | 0 或 255 | 该预测类别是否被选为地面候选区域？ |

话题名称中的“可通行”并不意味着可以安全通过。掩码无法判断地面是否能承载机器人、是否存在细电缆或上方障碍物，也无法判断机器人机身能否通过该空间。它提供的是一种**语义线索**；安全运动还需要几何信息、障碍物信息和机器人的尺寸。

## 6. 检查两个输出

独立演示运行时，使用另一个已加载 ROS 2 环境的终端，检查两个话题的示例消息头：

```bash
source "$M4_CODE_ROOT/ros2_ws/install/setup.bash"
ros2 topic echo /perception/semantic_mask --once --field header
ros2 topic echo /perception/drivable_mask --once --field header
```

在浏览器中，在源图像、语义图和地面候选区域视图之间切换。找到道路与另一类别之间的边界：先观察模型如何分配类别，再观察映射是否只选择了配置的类别。如果室内地板被预测为道路，应将其理解为**预测的道路候选区域**，而不是机器人获准通行的路线。

### 检查你的理解

1. 语义掩码中相邻的两辆车是否具有不同的 ID？需要什么额外信息才能在不同帧之间区分它们？
2. 为什么要在执行 argmax 之前将 logits 恢复到原始图像尺寸？如果先对边界示例进行分类，会有什么变化？
3. 当每个像素都被预测为最常见的类别时，哪个指标仍可能看起来很高？还应该检查什么？
4. 如果将人行道添加到 `drivable_class_ids`，语义掩码和地面候选掩码会发生什么变化？

**答案：** 1. 两辆车都属于汽车类别；需要实例 ID 或跟踪 ID 才能在不同时间区分它们。2. 先分类会使示例中的中间点继承墙壁类别，并丢失仍然倾向于道路的分数信息。3. 像素准确率可能仍然很高；应检查各类别的 IoU、mIoU 和混淆矩阵。4. 语义掩码不变；被预测为人行道的像素在候选掩码中变为 255。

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
