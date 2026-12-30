---
title: "面向学习型 VLN 的 Jetson LightNav-0 语义接地"
description: "移动机器人全栈课程：7.2 理解 LightNav-0"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_semantic_grounding_learned_vln
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 7.2 理解 LightNav-0

[英文](/cn/jetson_mobile_robot_semantic_grounding_learned_vln)

第 7.1 章通过“找到房间里的冰箱并停在它旁边”这一指令介绍了 VLN。本章将解释 LightNav-0 如何将摄像头图像和语言转换为机器人可以跟随的局部路径。

请记住一个核心概念：**模型读取指令和视觉历史，生成两个图像指向符号和三个动作代码，解码器再根据这些代码重建十个路径点。**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/13-lightnav-pipeline-v1.png" alt="LightNav-0 pipeline: instruction and visual history to ten local waypoints" /></div>

*LightNav-0 的核心流程。APOS 和 OPOS 表示动作指向和目标指向；RVQ 解码将三个动作代码转换为十个局部累积位姿。*

## 学习目标

- 解释 LightNav 如何使用视觉语言模型生成导航输出。
- 描述 SlowFast、APOS/OPOS 和 RVQ 的作用。
- 区分预测路径、控制器执行过程和最终任务结果。

## 7.2.1 语言模型如何生成导航路径？

语言模型每次生成一个 **token（词元）**，即其词汇表中的符号。词元可以是文本片段，也可以是专门定义的标记。**视觉语言模型（VLM）**还会将图像转换为数值特征，并与文本一起处理。因此，它可以回答“图像中有什么？”或“冰箱在哪一侧？”等问题。

仅仅说“朝冰箱走”仍不足以实现控制。执行层需要移动方向、距离和转向行为。LightNav 在模型的词汇表中添加了**具有明确空间含义的导航专用符号**。

其输出包含五个任务词元：

| 输出 | 所回答的问题 |
| --- | --- |
| APOS：动作指向 | 下一步动作应指向图像中的哪里？ |
| OPOS：物体/目标指向 | 指令中的目标位于图像中的哪里？ |
| 三个动作代码 | 本次决策提出了什么局部路径？ |

两个指向符号表达图像空间中的意图，而三个动作代码共同表示一条几何路径。模型按顺序生成符号；解码器将它们转换为图像位置和运动数据。

假设冰箱在隔壁房间。OPOS 可以指向冰箱，APOS 指向门口，动作代码则表示一条通向门口的路径。这使空间意图可以被检查，并提供比“前进”或“向左”更具体的运动信息。

## 7.2.2 整体架构

LightNav-0 基于 Qwen3-VL-4B-Instruct。它保留了共享的模型主干和自回归词元生成机制，通过训练学习导航符号，而不是添加独立的连续轨迹预测头。

一次请求可以分为五个步骤：

1. **选择观测图像。** 从任务按时间排序的历史记录中选择当前和部分较早的摄像头图像。
2. **提取视觉特征。** 将这些图像编码为数值特征，然后根据其历史时间层级压缩空间细节。
3. **联合理解输入。** 将图像特征、时间信息和指令提供给语言模型，使其能够关联目标、场景和先前的视图。
4. **生成导航符号。** 按顺序生成 APOS、OPOS 和三个动作代码。先生成的符号也会影响后续预测。
5. **解码路径。** 查找运动特征，并组合出十个相对于图像采集时机器人坐标系的累积位姿。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/01-decision-loop.gif" alt="One LightNav decision" /></div>

*图 7.2-1. 一次 LightNav 决策的输入、五个导航词元和十个路径点的输出。*

视觉历史是本次导航任务中采集的图像序列。它使模型既能参考当前视图，也能参考之前看到的家具、门口和目标。

**为什么生成五个符号仍可能需要数秒？** 模型在生成符号之前必须处理图像和完整的输入上下文。缓存可以复用符合条件的计算结果。SlowFast 减少了每次请求需要处理的视觉信息量。应测量完整请求的实际延迟。

## 7.2.3 SlowFast：为近期视图保留更多细节

在冰箱附近，机器人需要了解门口、地面和障碍物的细节。较早的视图仍可能有助于推断目标方向。如果以完整细节输入每张图像，计算量就会随着任务时长增加。

**SlowFast 以不同的时间和空间分辨率处理视觉历史。** 近期视图的采样更密集，保留的细节更多；较早视图的采样更稀疏，表示也更粗略。这个名称并不描述机器人的行驶速度。

### 时间压缩：为本次预测选择更少的图像

在 4 Hz 的频率下，摄像头每 0.25 秒提供一张图像。大约一分钟后，缓冲区中会有 240 帧。SlowFast 根据帧的时间远近进行选择，而不是将全部 240 帧发送给当前预测。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/slowfast/time-selection.gif" alt="SlowFast temporal selection" /></div>

*图 7.2-2. SlowFast 根据观测图像的时间远近，选择当前、近期、中期、长期和初始观测图像。*

其原则是**保留连续的当前和近期视图，在中期历史中按间隔采样图像组，在更早的历史中分散选择图像，并保留初始观测图像作为锚点。**

在此示例中，其余 158 帧未被选入本次预测；它们可以保留在原始历史记录中。下一次选择会相对于新的当前帧重新进行。选择遵循时间规则，而不是先识别哪张图像包含冰箱，因此仍可能遗漏有用信息。

### 空间压缩：从较早视图中保留更少的特征

选择完成后，视觉编码器会生成按空间位置排列的特征。可以想象图像上覆盖着一个网格，每个单元格都包含描述局部外观和上下文的数值。**空间池化**将相邻单元格汇总为更少的单元格。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/slowfast/spatial-pooling.gif" alt="SlowFast spatial pooling" /></div>

*图 7.2-3. 空间池化将 8×8 特征网格汇总为 4×4 或 2×2 网格。*

对于同一个 8×8 示例网格：

| 池化因子 | 操作 | 保留的空间位置数 |
| --- | --- | ---: |
| 1 | 保持单元格不变 | 8×8 = 64 |
| 2 | 将每个 2×2 区域汇总为一个单元格 | 4×4 = 16 |
| 4 | 将每个 4×4 区域汇总为一个单元格 | 2×2 = 4 |

因子 2 会缩减两个维度，使空间位置数减少到原来的四分之一。

### 结合两种压缩方式

| 观测时间范围 | 时间处理 | 空间处理 |
| --- | --- | --- |
| 当前 | 保留最新视图 | 保留精细特征 |
| 近期 | 密集采样 | 适度池化 |
| 中期和长期 | 按间隔或在整个范围内采样 | 对较早视图使用更粗略的表示 |
| 初始锚点 | 保留起始观测图像 | 使用更少的特征进行汇总 |

时间压缩减少**进入请求的图像数量**。空间压缩减少**每张选中图像保留的特征位置数量**。处理顺序为**帧选择 → 视觉编码 → 对编码后的特征进行空间池化**。原文将最后一步称为 `post-ViT pooling`，即在视觉 Transformer（ViT）编码器之后进行池化。

有关具体的时间层级和选择规则，请参阅[进阶阅读](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md#slowfast-configuration-and-time-representation)。

## 7.2.4 APOS 和 OPOS：目标与下一步动作

看到冰箱并不意味着机器人可以直接朝它行驶。门口或桌子可能要求机器人采取不同的即时行进方式。LightNav 使用两个图像指向通道来表达这一区别：

- **OPOS 指向目标：**冰箱在图像中出现的位置。
- **APOS 指向动作方向：**例如门口可通行的地面。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/02-pointing-grid.gif" alt="APOS and OPOS pointing grid" /></div>

*图 7.2-4. 橙色 APOS 表示动作方向；绿色 OPOS 表示目标位置。*

为了用一个符号表示指向，该实现将图像划分为 **48 列和 27 行**，为每个单元格分配一个代码，并将预测代码映射回对应单元格的中心。

在一张 480×270 的图像中，每个单元格为 10×10 像素。行列索引从零开始时，第 10 行、第 24 列的代码为 `1 + 10×48 + 24 = 505`，对应的中心像素为 `(245,105)`。代码 0 保留用于特殊情况。

像素不提供距离信息，因此不能简单地将 OPOS 像素坐标按比例转换为以米为单位的距离。

当目标不在视野内时，OPOS 可以指示未提供普通目标点。APOS 还支持表示左转、右转和停止的特殊值。解读输出之前，应先判断它是网格点还是特殊状态。

在我们的示例中，**冰箱上的 OPOS 和门口地面上的 APOS 都可能是合适的**。地面上的动作点并不能保证整个底盘都能通过。应检查路径是否存在碰撞，并在对应的拍摄图像上检查指向位置：转向后，不能将旧的像素位置直接套用到新视图上。

## 7.2.5 RVQ：三个编码如何描述一条路径？

一条包含十个航点的路径有十组位置和朝向，共 30 个数值。LightNav 不会逐一写出这 30 个数值，而是**预测三个编码，供解码器查表并重建运动特征**。

### 想象一幅基础草图和两次修正

绘制一条曲线路径时，可以先勾勒大致形状，修正最大的差异，再细化剩余部分。RVQ 的工作方式与此类似：第一级表示主要部分，第二级提供修正，第三级处理剩余差异。它们组合成一条路径。

在程序中，“草图”和“修正”都是运动特征数组。它们的数值先相加，再转换为路径。机器人不会先沿基础路径行驶，再依次沿两条修正路径行驶。

### 编码是地址；相加的是存储的内容

先从一个数值而不是 30 个数值开始。假设我们要用三个预先准备好的表表示 `1.00`。模型预测出编码 `12, 7, 25`，解码器查表得到：

| 表 | 预测编码 | 存储值 | 累计和 |
| --- | ---: | ---: | ---: |
| 基础表 | 12 | 0.80 | 0.80 |
| 第一次修正表 | 7 | 0.15 | 0.95 |
| 第二次修正表 | 25 | 0.05 | 1.00 |

这些编码和值是为教学构造的示例，没有距离单位。编码 12 的意思是“读取基础表中的第 12 项”，既不表示 12 米，也不表示数值 0.80 本身。**解码器相加的是查得的内容，而不是编码索引 `12 + 7 + 25`。**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/14-rvq-three-codes-v1.png" alt="RVQ: Three Codes, One Path" /></div>

*图 7.2-5. 三个编码选出表项，其运动特征相加后解码为一条包含十个航点的路径。*

### 残差是仍然缺少的部分

为了表示 1.00，第一级提供 0.80，剩余 0.20。第二级加上 0.15，剩余 0.05。第三级再加上 0.05。目标值减去当前近似值的结果就是**残差**。

现在这些术语有了具体含义：查找表称为**码本**，表项中存储的向量称为**码字**，依次逼近剩余差异的多个表构成**残差向量量化（RVQ）**。这个示例精确重建了该数值；实际量化通常会留下一些误差。

### 回到十航点路径

这里实际使用的模型包中，每个表有 256 个表项，每项包含 30 个运动特征值。模型为每个表预测一个索引。解码器取出三个向量，将对应元素相加，并按照模型包中的规则还原运动单位：

**三个编码 → 查找并求和码字 → 恢复十个运动增量 → 组合成十个累积位姿。**

增量描述一步中移动和转向的幅度。累积位姿描述该步结束时相对于起始坐标系的位置和朝向。第 7.2.6 节将解释这一转换。

训练时，可以将已知的示范路径编码为三个编码，作为学习目标。导航时，模型根据语言和图像预测编码，解码器重建候选路径。码本随模型预先准备，不会在每次请求时重新构建。查表结果是确定的；路径是否适合场景仍取决于预测结果和执行检查。

## 7.2.6 十个航点：转向后，哪个方向是前方？

解码器已经恢复了十个运动增量，例如“向前移动一点”和“向左转一点”。要将它们转换为路径，需要问：**每一步之后，机器人相对于起始位置在哪里，朝向哪个方向？**

### 机器人会转向；起始坐标系不会

想象自己站在机器人的出发点。将它初始的前方称为 X 方向，初始的左方称为 Y 方向，并保持这两个坐标轴固定。机器人转向后，它自身的“前方”会改变，但你用于记录的坐标轴不会改变。

位置和朝向共同构成一个**位姿**，记作 `(x, y, θ)`。前两个数值确定机器人相对于起点的位置；第三个数值记录它相对于初始朝向的角度。

### 跟随三个动作

从 `(0, 0)` 出发，面向 X 方向：

1. **向前移动 0.5 米。**机器人到达 `(0.5, 0)`，仍面向 X 方向。
2. **原地左转 90°。**位置仍为 `(0.5, 0)`，朝向变为 Y 方向。
3. **沿新朝向再向前移动 0.5 米。**机器人沿 Y 方向移动，最终到达 `(0.5, 0.5)`，仍面向 Y 方向。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/images/15-waypoints-turning-v1.png" alt="The robot turns while the starting axes stay fixed" /></div>

*图 7.2-6. 起始状态和随后的三个位姿。X 始终表示初始前方，Y 始终表示初始左方；左转后向前移动会使 Y 增大。*

关键在于第 3 步：**“前方”指机器人当时的朝向。**左转后，向前移动不再使原来的 X 坐标增大。原地转向不会改变位置，但会影响下一次移动的方向。

### 增量表示“再移动多少”；航点表示“现在在哪里”

“再向前移动 0.5 米”是一个**增量**。“机器人现在位于 `(0.5, 0.5)`，朝向相对于初始朝向左转了 90°”是一个**累积位姿**。

直线运动能特别清楚地说明两者的区别。连续两次移动 0.15 米的增量相同，但累积位置分别为 0.15 米和 0.30 米。第二个位置已经包含第一次移动；再加上 0.15 米就会重复计算。

对于转向运动，解码器在累积平移量之前会考虑先前的朝向。这种平面位置和朝向的组合在数学上用 **SE(2)** 描述。三个动作的示例足以说明主要思想；公式见进阶阅读。

### LightNav 返回的十个位姿已经是累积位姿

每个返回点都指定了**相对于输入图像拍摄时机器人坐标系的候选位置和朝向**。解码器已经组合了各个增量。执行层不得再次累加返回的十个位姿。

执行层使用拍摄时机器人在房间中的位置和朝向，将这条局部路径转换到仿真环境的世界坐标系中，然后将结果交给控制器。第 7.3 章将展示如何运行这一集成流程。

这十个点指定的是空间顺序，而不是截止时间。它们没有将每个点分配到特定的秒数。控制器选择行驶速度，实际行驶情况必须单独记录。

## 7.2.7 模型如何学习导航？

向词汇表添加符号并不能教会模型何时使用它们。论文描述了三个训练阶段，使模型的视觉语言能力适用于导航。

### 第一阶段：增强空间和动作理解能力

识别冰箱与理解如何到达冰箱旁边的地面是不同的。具身推理中期训练使用涉及空间关系、图像指点、视频问答和跨视角关联的任务。例如，判断哪个开口通向另一个房间，就将视觉理解与可能的动作联系起来。

### 第二阶段：从示范中学习导航输出

监督微调将指令和观测与参考 APOS、OPOS 和轨迹配对。参考轨迹被编码为 RVQ 编码，模型学习预测这些符号。这将视觉理解与动作表示联系起来。

仅从专家路线学习仍有不足：模型在自主运行时可能偏离路线，遇到示范中没有出现过的视图。**DAgger（数据集聚合）**会添加来自此类状态的样本。运行当前策略，在其实际到达的状态下从参考策略获取纠正标签，并将这些样本加入训练。其目的是既覆盖理想路线，也覆盖模型自身可能遇到的状态。

### 第三阶段：利用完整运行过程改进决策

在某一次决策中与示范一致，并不能保证整个任务成功。在线强化学习在仿真中执行任务，并利用所得回报更新策略。论文使用 **GRPO（组相对策略优化）**，通过比较同一任务多次尝试的回报，鼓励更好的行为。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/assets/lightnav/05-training-stages.gif" alt="LightNav training stages" /></div>

*图 7.2-7. 具身推理、监督微调和在线强化学习共同构建 LightNav 的导航能力。*

这些阶段依次增强空间和动作理解能力、教授参考输出，并通过完整运行过程的反馈改进决策。训练数据和奖励提供学习信号；部署时，模型根据图像和语言进行预测，不会将目标的真实世界坐标作为隐藏提示接收。

新房间、摄像头或底盘仍可能与训练时不同。模型可能正确指向冰箱，却提出一条无法通过门口的路径，或者决定过早停止。应结合输入、预测和实际执行情况进行综合评估。

## 理解停止状态与任务结果

APOS STOP 是指向通道的一种特殊状态。动作停止由动作解码结果和响应的顶层 `stop` 字段表示，应分别解读。如果 APOS STOP 与非零运动同时出现，本地集成模块会拒绝这种不一致，并应将其记录为语义冲突，而不是将每次此类事件都标记为解码失败。

模型停止、用户停止和碰撞保护停止的原因各不相同。**完成冰箱任务仍需检查实际位置、速度、碰撞情况以及任务定义的停止条件。**模型停止是一项可观察的决策，而不是任务成功评分。

## 回顾与自检

该算法将以下环节连接起来：**指令和视觉历史 → SlowFast 选择与压缩 → 两个指向符号和三个动作代码 → RVQ 解码 → 十个局部累积位姿**。执行层将它们转换为世界坐标系中的路径，跟踪该路径，并提供新图像。

1. LightNav 如何利用语言模型的词元生成进行导航？两个指向符号和三个动作代码分别代表什么？
2. 时间压缩和空间压缩分别减少了什么？为什么因子为 2 的池化会将 64 个空间位置变为 16 个？
3. 为什么指向冰箱的 OPOS 和指向门口的 APOS 都可能是合理的？
4. 使用残差示例解释三级 RVQ。对训练轨迹进行编码与导航时预测代码有何不同？
5. 为什么前进 0.5 米、左转 90°、再前进 0.5 米后会到达 `(0.5, 0.5)`？为什么不应再次累加返回的位姿？
6. 每个训练阶段分别有什么作用？为什么模型停止后需要进行独立评估？

无需记忆配置字段。有关公式、精确设置、源码位置和离线检查，请参阅[进阶阅读](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md)。要将真实图像、词元和全部十个位姿关联起来，请按照[实验 2：解读一次真实预测](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md#lab-2-interpret-a-real-prediction)操作。

## 参考资料与后续步骤

论文、固定源码版本、模型修订版本和教学资源检查均列于[版本与源码](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN/ADVANCED_READING.md#versions-and-source)。动画时序用于说明机制，而非衡量推理延迟或任务性能。

[7.1 VLN 简介](/cn/jetson_mobile_robot_vln_fundamentals) · [返回 M7](/cn/jetson_mobile_robot_vision_language_navigation_overview) · [7.3 运行演示](/cn/jetson_mobile_robot_navigation_prediction_closed_loop_control)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时拥有尽可能顺畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
