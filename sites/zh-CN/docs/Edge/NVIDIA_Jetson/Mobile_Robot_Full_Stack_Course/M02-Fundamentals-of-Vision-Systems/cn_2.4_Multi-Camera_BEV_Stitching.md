---
title: "2.4 多摄像头 BEV 拼接与环视感知基础"
description: "移动机器人全栈课程：2.4 多摄像头 BEV 拼接与环视感知基础"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_multi_camera_bev_stitching
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.4 多摄像头 BEV 拼接与环视感知基础

## 课程概述

标定回答的是“每个摄像头如何成像、安装在哪里、朝向哪个方向”；拼接回答的是“如何将四个摄像头看到的内容铺到同一张地图上”。完成 2.3 后，`calib_results/` 中已经保存了四个方向的内参文件和一个 `extrinsics.json`。本章将实际使用这些参数：首先详细讲解投影和拼接的几何原理，然后在 Jetson 上运行实时鸟瞰图。

### 开始之前：本课将带你了解什么

| 阶段 | 你将理解什么 | 你最终能够做什么 |
| --- | --- | --- |
| 阅读 | 单应矩阵 $H$ 如何将“地面上的点”映射到“图像中的像素” | 理解 BEV 投影的每一步，不再将拼接视为黑盒 |
| 看透 | 为什么四个摄像头的画面可以在同一画布上共存而不冲突 | 诊断接缝错位、亮度不匹配和覆盖盲区 |
| 运行 | `avm_ros2` 如何使用标定结果以及发布哪些话题 | 在 RViz2 中获得实时 BEV 并逐项验证 |

整个环视感知流程可分为六个阶段：4 路鱼眼输入 → 摄像头标定 → 鱼眼去畸变 → 透视变换 / BEV 投影 → 图像拼接与融合 → 输出 360° 环视图。**2.3 进阶部分已经生成了** `calib_results/{front,back,left,right}.json`、`extrinsics.json` 和 4 个 `equidistant` YAML 文件。本章不再重新标定，而是直接使用这些文件，运行后四个阶段以生成实时 BEV。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/SadCb2VUrocSAPxunAKcS5b1nNV.png" alt="Six-stage pipeline" /></div>

### 学习目标

- 理解单应矩阵 $H$ 的几何意义，并说明它与 2.3 中求得的内参和外参之间的关系。
- 理解逆透视映射（IPM）中的“逆”体现在哪里：从 BEV 画布上的每个像素出发，一路反向追溯到鱼眼源图像中的采样位置。
- 理解多摄像头融合策略：硬归属选择、窄过渡带、亮度增益对齐和接缝优化，以及每种策略所防范的问题。
- 在 Jetson 上运行 `avm_ros2` 实时 BEV 流程，并在 RViz2 中查看和验证其输出。
- 了解平面假设的失效边界，判断 BEV 图像中哪些内容可信，哪些只是投影伪影。
- 区分度量 BEV、`valid_mask` 和环视/碗状观察视图，并解释为什么不能用颜色填充未知区域。

### 硬件和软件清单

| 类别 | 说明 |
| --- | --- |
| 计算平台 | reComputer J501（Jetson AGX Orin 32GB、JetPack 6.2.1、ROS 2 Humble） |
| 摄像头 | 4 个 GMSL 3G 鱼眼摄像头（Hov 198），以 90° 间隔安装在固定支架上，已按照 2.3 完成内参和外参标定 |
| 标定板 | A4 棋盘格（8×6 个内角点，方格边长 25 mm；用于 2.3 中的外参标定摆放） |
| ROS 2 功能包 | `avm_ros2`（BEV 渲染和话题输出）、`j501_avm_calib`（摄像头驱动和标定配置）、RViz2 |
| 标定结果 | `calib_results/` 下四个方向的内参 JSON 文件和 `extrinsics.json`（2.3 的输出，本章的直接输入） |

### 前置条件

完成 2.3 进阶部分：`~/workspace/ros2_bev/calib_results/` 中应已包含四个方向的 JSON 文件和 `extrinsics.json`，以及 `camera_info/<dir>.yaml`（`distortion_model: equidistant`）。主线部分的 `plumb_bob` YAML 文件不能用作本章的输入。

- 齐次坐标和矩阵乘法（延续 2.3 的前置知识；本章还会大量使用矩阵求逆）。
- ROS 2 基础：启动、话题订阅、RViz2 显示配置。

## 阅读入门：从标定结果到鸟瞰图

### 为什么需要 BEV？

BEV（鸟瞰图）将摄像头看到的世界转换为俯视地图。普通摄像头拍摄的是透视图像——近大远小——很难直接从中判断物体之间的实际位置；相比之下，BEV 利用标定信息将路面内容投影到同一平面上，使车辆、行人和障碍物看起来都像是在地图上一样。这不仅对人来说更加直观，也便于机器计算距离、判断相对位置和规划运动。因此，无论是汽车的 360° 环视、自动泊车，还是机器人的环境感知，BEV 的核心作用都是：将“看到的图像”转化为“可理解的空间地图”。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/E657bSIT5oAl7jxX2VjcOAWYnNg.png" alt="The role of BEV" /></div>

### 从标定结果到地图：单应矩阵 H

BEV 拼接的几何原理几乎完全建立在一个假设之上：**车辆周围的地面近似为一个平面**。在这一假设下，三维世界简化为二维，地面上的每个点只需两个坐标 $(X, Y)$ 即可描述（坐标系沿用 2.3 中的车体坐标系，以 `base_link` 为原点）。

对于每个摄像头，2.3 外参标定求得的 $H$ 精确描述了“地面点”与“图像像素”之间的对应关系：

$s \begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = H \begin{bmatrix} X \\ Y \\ 1 \end{bmatrix}$

其中，$(X, Y)$ 是地面点在车体坐标系中的位置，$(u, v)$ 是该点在对应摄像头图像中的像素坐标，$s$ 是每个点各自的缩放因子；“乘以同一个矩阵，再做一次除法”是投影变换的典型特征。$H$ 是一个具有 8 个自由度的 3×3 矩阵，因此 4 对“地面点 ↔ 像素点”对应关系就足以求解它。

$H$ 并不是什么新的神奇参数——它是将 2.3 中的整个成像链压缩到地面平面上的结果。对于针孔模型，如果将地面设为 $Z=0$，完整的投影公式就可以简化为一个矩阵：

$H = K \begin{bmatrix} r_1 & r_2 & t \end{bmatrix}$

也就是内参矩阵 $K$ 乘以由外参旋转矩阵的前两列和位移向量组成的矩阵。但本项目并不从 $K, R, t$ 推导 $H$，而是采用**直接测量**：在 2.3 的外参标定过程中，将棋盘格平放在地面上，并用卷尺测量其摆放位置（近边距车辆中心 0.35 m）；测量角点的地面坐标，检测其像素坐标，然后由 `findHomography` 根据这些对应关系直接求解 $H$。这样可以绕过模型误差：$H$ 将“这个摄像头如何看到这块地面”作为一个整体封装起来——标定时是什么样，运行时就按什么样使用。

**一句话记忆：** $T_{base_camera}$ 回答“摄像头安装在车辆的什么位置、朝向哪个方向”；$H$ 回答“地面上的一个点落在图像的什么位置”。前者用于 RViz 的 TF；后者用于 BEV 投影。

### 逆透视映射：BEV 画布上的每个像素从哪里采样颜色

有了 $H$，最直接的理解方式是“将源图像投影到地面上”。但实际实现是反过来问：**BEV 画布上的这个像素对应源图像中的哪个像素？** 逐像素回答“你从哪里来”，就能一次遍历填满整个画布——既没有空洞，也无需处理一对多的情况。这就是逆透视映射（IPM）中“逆”的含义。

教科书中的方法分为两步：先将鱼眼图像去畸变为普通透视图像，再对去畸变后的图像进行透视变换。这种方法直观，且可以在中间步骤进行检查，但去畸变画布的尺寸有限，大视场角鱼眼图像的边缘会丢失。本项目采用**直接反向映射**：跳过中间画布，从 BEV 像素一路反向追溯到原始鱼眼图像的像素。以默认参数（600×600 画布、4×4 m 地面范围）为例，每个像素都要经过五个步骤：

**步骤 1：画布像素 → 地面坐标。** 画布中心即车辆中心；比例为 $s_{px} = \text{canvas_px} / \text{view_m} = 600 / 4 = 150$ 像素/米：

$X = \frac{u - c}{s_{px}}, \qquad Y = -\frac{v - c}{s_{px}}$

$Y$ 带有负号，是因为图像坐标向下增大，而画布顶部是车辆的前进方向。

**步骤 2：地面 → 去畸变图像坐标。** 标定时保存的 $H$ 将去畸变图像的像素映射到标定画布（1000×1000，100 像素/米）上。将其与视图变换 $T_{view}$（把标定画布坐标缩放和平移到当前画布）组合为 $H_s = T_{view} \cdot H$，再对其求逆，即可将当前画布像素反向映射到去畸变图像中：

$\begin{bmatrix} u_d \\ v_d \\ 1 \end{bmatrix} \sim H_s^{-1} \begin{bmatrix} u \\ v \\ 1 \end{bmatrix}$

**步骤 3：去畸变坐标 → 归一化坐标。** 用去畸变内参矩阵的逆 $K_{new}^{-1}$ 左乘齐次坐标，再除以第三个分量，得到 $(x, y)$。这正是 2.3 中“归一化图像坐标”一节所描述的内容。$K_{new}$ 在标定时以 balance=0.8 生成（0 = 裁剪所有无效区域，1 = 保留完整视场，0.8 倾向于保留）。

**步骤 4：归一化坐标 → 鱼眼源图像像素。** 这一步最违反直觉，也最巧妙：在 2.3 节中，畸变 $D$ 是需要消除的误差，而在这里却要**正向使用**它。`cv2.fisheye.distortPoints` 使用鱼眼模型对理想光线位置 $(x, y)$ 进行畸变，得到真实镜头实际捕获该光线的位置 $(u_{raw}, v_{raw})$。

2.3 节的成像链沿“世界 → 像素”正向运行；本章的链路则沿同一条路径**反向行进**：

$(u, v)_{bev} \xrightarrow{\ \div s_{px}\ } (X, Y) \xrightarrow{\ H_s^{-1}\ } (u, v)_d \xrightarrow{\ K_{new}^{-1}\ } (x, y) \xrightarrow{\ \text{fisheye } D\ } (u, v)_{raw}$

**步骤 5：查找表采样。** 这五个步骤共同为每个画布像素计算一个源图像采样坐标。整个查找表（mapx / mapy）只需构建一次；运行时，`cv2.remap` 通过插值进行采样，无需逐帧求解矩阵——这正是本章末尾“实时”验证项得以实现的原因。

这条链路的完整流程是：主链从左到右依次经过五次变换，只有同时通过下述三个关卡的像素才算作有效支持区域——这才能确保采样真正可信。

### 一次映射，三个关卡

反向映射计算出的坐标在数学上有效，但在物理意义上未必值得采样。直接采样会引入三类“假像素”，因此代码分别设置了三个关卡：

| 关卡 | 阻止的内容 | 判定标准 |
| --- | --- | --- |
| 边界检查 | 落在源图像之外的采样坐标 | $0 \le u_{raw} < w$ 且 $0 \le v_{raw} < h$ |
| 地面前向分支 | 单应性逆映射有两个分支：相机前方的真实地面，以及相机后方的折叠图像（后者会将视图翻转到车辆的另一侧） | 与标定时保存的棋盘格参考点进行同侧测试（不受 $H$ 整体符号翻转的影响） |
| 角度扇区 | 单应性外推：将某个相机的视图延伸到其视线扇区之外 | 每个相机在自身视线周围设置软扇区：半角 50° 以内为满权重，超过 75° 为零 |

三个关卡各有分工：边界检查阻止“在图像外采样”；单应性前向分支阻止“折叠到车辆另一侧”；角度扇区阻止“将某个相机的视图外推到其无法看到的扇区”。三者的交集就是该相机的**有效支持区域**。四个相机有效支持区域的并集是实际观测到的像素集合，通过 `/avm/bev/valid_mask` 发布。没有相机支持的像素保持未知：`owner` 只在前向扇区的得分中进行选择，绝不借用相邻相机的数据填补。一旦未知区域被填色，局部地图就会将该空洞视为可通行地面。车辆本体区域（0.46×0.46 m）之外的未观测比例低于 5%，是该流程的健康标准。

### 多相机拼接与融合

四个相机相隔 90° 安装，而鱼眼视场角远大于 90°，因此相邻视图必然重叠。重叠区域是拼接质量的关键（2.3 节的接缝优化就在重叠带中进行），但也带来一个问题：在重叠区域中，每个像素归谁所有？

最简单的答案是加权平均。但平均会带来**重影**：同一物体在两个相邻视图中的投影总会相差几个像素，在大范围内取平均会将这种差异扩散成模糊的双重影像。

本项目采用“先硬后软”的方法：

**硬归属选择（owner）**：每个画布像素只属于一个相机，即“角度扇区权重 × 有效支持”得分最高的相机。没有相机支持的像素保持未知，不借用相邻相机的数据填补。

1. **窄过渡带**：仅在归属边界两侧各 4 cm（`transition_m` = 0.04）的范围内应用高斯平滑。硬边界会在帧间闪烁，过宽的过渡带会产生重影；4 cm 是两者之间的折中。
2. **亮度增益对齐**：将每个相机的图像乘以一个标量增益，该增益根据重叠区域的亮度中位数比值估计（在对数域中使用最小二乘法，前方相机固定为 1.0，增益限制在 0.85–1.15），以消除四个相机之间的曝光差异。
3. **接缝优化（可选）**：在场景静止时运行一次：在稳定归属边界两侧约 6 cm 的带状区域内使用图割，将接缝调整到图像差异最小的路径上，使其“绕过”差异较大的内容。

完整的融合流程中，主链是逐帧渲染路径；增益和接缝优化是标定后运行一次的优化支路。

最终合成可用一行加权叠加公式表示：

$I_{bev} = \frac{\sum_{d} g_d \, w_d \, \mathcal{W}_d(I_d)}{\sum_{d} w_d}$

其中，$\mathcal{W}_d$ 是第 $d$ 个相机的查找表投影，$w_d$ 是过渡带权重，$g_d$ 是增益。车辆本体覆盖的 0.46×0.46 m 区域会被遮罩——四个相机都无法看到自身底盘下方。

**一句话记忆：** 拼接的矛盾在于“接缝必须平滑”与“物体不能被切成两半”；解决方法是使用窄过渡带，并让接缝沿低差异路径绕行，而不是大范围取平均。

### BEV 与 AVM

BEV（鸟瞰视图）是一张“俯视空间地图”，而 AVM（全景环视系统）是“面向人的 360° 环视功能”。BEV 的重点是将多个相机的视图统一到同一坐标系中，使系统能够理解物体的位置、距离和运动关系；**AVM 在此基础上将这些视图拼接融合成直观的鸟瞰图像**，供驾驶员观察车辆周围环境。**BEV 侧重“理解空间”，AVM 侧重“呈现空间”**——前者偏向机器感知，后者偏向人机交互，现代汽车环视系统通常基于 BEV 技术构建。

实时系统将两者分开：`/avm/bev/metric/image` 是 4×4 m 的可测量地面地图，只有与 `valid_mask` 一起使用时才能进入局部地图；`/avm/bev/surround/image` 是供人观察的碗状视图，其几何形状不能用于测量。覆盖范围的正式名称是 `valid_mask`：未知区域始终保持未知。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/DKD5b3gWZo4ozaxLxcoch6L3nuf.png" alt="BEV and AVM" /></div>

### 平面假设的局限

单应性成立的唯一前提是“点位于地面上”。对于离开地面的内容，BEV 图像显示的并非其真实形状，而是其与地面接触关系的投影：

- **离地物体被拉伸**：行人、桌椅在 BEV 中表现为指向相机的拖影：接触点是正确的，但“高度”变成了沿视线方向的条纹。判断障碍物时，应相信接触点，而不是拖影轮廓。
- **地面起伏**：坡道和路缘会破坏平面假设，投影也会随之偏移；本课程使用的平坦室内地面可以满足要求。
- **光照差异**：增益对齐可以补偿小幅差异；当四个相机的自动曝光差异较大时，应在源头固定曝光和白平衡（与 2.3 节的标定前检查相呼应）。
- **时间相位**：`avm_bev` 独立获取每个相机的最新帧（超时 0.7 秒则标记为无效），不进行硬件同步。车辆静止时难以察觉；行驶时，拼接结果会出现瞬时错位。

再次提醒，与 2.3 节末尾相呼应：本节的 BEV 是**地面平面**投影，而不是三维重建。它为占据栅格和导航提供“可靠的地面视图输入”，但不预测离地物体的形状。项目另有一条神经网络 BEV 主线（BEVDet 直接从多相机图像回归三维感知结果）；它与本章的经典几何拼接是不同的技术路线，此处不再展开。

## 动手实践：利用标定结果生成实时鸟瞰图

步骤编号延续 2.3 节进阶部分：标定站已经交付了文件。本章**不重新标定**。开始前，先停止标定站（V4L2 互斥），然后在 Jetson 上运行 `avm_ros2`。网页 `/bev` 仅供预览；正式验收以 ROS 话题为准。

### 步骤 5：构建 AVM ROS 2 功能包

`avm_ros2` 只订阅 ROS 2 图像话题、渲染 BEV 并发布结果；它不直接打开 `/dev/video*`——相机设备仍由驱动和标定站管理。

```bash
cd /home/seeed/workspace/ros2_bev/ros2_ws
source /opt/ros/humble/setup.bash
source /home/seeed/ros2_ws/install/setup.bash
colcon build --packages-select avm_ros2 --symlink-install
source install/setup.bash
```

### 步骤 6：启动实时 BEV 拼接

```bash
ros2 launch avm_ros2 avm_rviz.launch.py start_camera_driver:=true
```

如果四个 `/cameras/{front,back,left,right}/image_raw` 话题已经有发布者（例如播放数据包时），可以去掉 `start_camera_driver`，仅启动渲染。课程动手实践默认同时启动驱动。如果未停止标定站，将遇到设备忙的问题，无法采集任何帧。

```bash
ros2 launch avm_ros2 avm_rviz.launch.py
```

> **提示：**标定站 `calib_web.py` 和相机驱动不能同时使用 V4L2 设备：启动 `start_camera_driver` 前请先停止标定站，否则会遇到设备忙的问题，无法采集图像帧。

RViz2 会自动打开预配置视图，默认显示 `/avm/bev/image_annotated`（叠加健康状态）。进行测量时，请勾选 `/avm/bev/metric/image` 和 `/avm/bev/valid_mask`；`/avm/bev/surround/image` 仅供观察，其几何形状不能用于测量。旧名称 `/avm/bev/image` 和 `/avm/bev/coverage` 仅用于兼容。BEV 渲染节点 `avm_bev` 的常用参数：

| 参数 | 默认值 | 含义 |
| --- | --- | --- |
| `view_m` | 4.0 | 地面覆盖范围（米）；画布中心为车辆中心 |
| `canvas_px` | 600 | 画布边长（像素），可设为 400–1000；需权衡细节与延迟 |
| `rate_hz` | 5.0 | 渲染频率 |
| `transition_m` | 0.04 | 拼接缝过渡带宽度（米） |
| `require_all_cameras` | true | 四个相机中任意一个缺失时不生成图像（排障时可关闭） |

主要输出话题：

| 话题 | 内容 |
| --- | --- |
| `/avm/bev/metric/image` | 4×4 米可测量地面地图。只能与 `valid_mask` 一起进入局部地图 |
| `/avm/bev/surround/image` | 供人观察的碗状视图；其几何形状不能用于测量 |
| `/avm/bev/valid_mask` | mono8 可信地面像素；未知区域保持未知，禁止填充 |
| `/avm/bev/camera_mask` | mono8 最终归属：0 = 未知，1–4 = 四个相机 |
| `/avm/local_costmap` | 4×4 米、每格 5 厘米的占据栅格（-1 未知 / 0 空闲 / 50 候选 / 100 持续候选） |
| `/avm/bev/diagnostics` | 渲染后端（cuda/cpu）、覆盖率、四个相机的在线状态 |

RViz 还会显示 `/avm/bev/image_annotated`（叠加健康状态；不能用于测量）。旧名称 `/avm/bev/image` 和 `/avm/bev/coverage` 只是度量图像和有效掩码的兼容别名。输入可以是 1920×1536 的标定分辨率，也可以是驱动的 960×768 DDS 数据流；渲染器会按相同比例缩放采样表，因此几何形状不会失真。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching/images/XcDkb0TrxoTVGTx64agcUG4rnkg.png" alt="Real-time BEV" /></div>

### 步骤 7：验证与调优

- **拼接缝对齐**：观察相邻相机的重叠区域——棋盘格在拼接缝处应连续且无错位；如果存在明显错位，请重新标定对应相机的外参。
- **距离精度**：将已知尺寸的物体放在不同位置，在 `/avm/bev/metric/image` 上测量，同时检查 `/avm/bev/valid_mask` 以确认观测覆盖情况。环视或碗状视图不能用于测量。
- **亮度一致性**：当相机的曝光或白平衡差异较大时，先固定曝光和白平衡（参见 2.3 的标定前检查），再依靠增益对齐。
- **实时性能**：优先使用重映射查找表，而不是逐帧计算矩阵。本项目已采用这种实现方式；检查 `/avm/bev/diagnostics`，确认渲染后端和覆盖情况正常。未知像素必须保持未知，不要在图像上填充。

### 运行代码

> **注意**：将 `<Jetson IP>` 替换为 Jetson 的实际 IP。在 Jetson 上运行 `hostname -I` 即可查找；不要重复使用固定地址。

本章代码位于本仓库的 `code/2.4_bev_avm/` 中，核心是 `ros2_ws/src/avm_ros2`。`ros2_ws/src/` 下其余的 `bev_*` 和 `bevdet_vendor` 软件包属于神经网络 BEV 主线；其推理依赖 CUDA/TensorRT 和未提交到仓库的模型文件，因此仅供源码参考。标定工具与 2.3 共用，此处不再重复提供：有关 `j501_avm_calib` 和 `calib_web.py`，请参见 [2.3](/cn/jetson_mobile_robot_camera_calibration) 和 `code/2.3_camera_calibration/`。

**克隆或获取代码**（从本仓库的检出副本推送到 Jetson）

```bash
scp -r code/2.4_bev_avm/ros2_ws/src/avm_ros2 \
      seeed@<Jetson IP>:~/workspace/ros2_bev/ros2_ws/src/
```

`avm_ros2` 依赖已在 2.3 中构建的 `j501_avm_calib`：启动文件中的 `start_camera_driver:=true` 会启动其 `camera_driver` 节点。部署前，请完成 2.3 的“运行代码”部分，并确保可以从 `~/ros2_ws` 加载该软件包。

**配置（构建）**

```bash
cd ~/workspace/ros2_bev/ros2_ws
source /opt/ros/humble/setup.bash
source ~/ros2_ws/install/setup.bash        # 提供 j501_avm_calib 的接口与驱动
colcon build --packages-select avm_ros2 --symlink-install
source install/setup.bash
```

**运行（启动）**

```bash
# 标定台 calib_web.py 与相机驱动互斥占用 V4L2，先停掉
pkill -f calib_web.py || true
ros2 launch avm_ros2 avm_rviz.launch.py start_camera_driver:=true
```

**验证话题**：确认 `/avm/bev/metric/image`、`/avm/bev/valid_mask`、`/avm/bev/surround/image` 和 `/avm/bev/diagnostics` 持续发布；在 RViz 中查看 `/avm/bev/image_annotated`。

## 交付物与验收标准

### 交付物清单

1. 正在运行的实时 BEV 流水线：`/avm/bev/metric/image` 和 `/avm/bev/valid_mask` 持续发布。
2. RViz2 截图：度量 BEV 和有效掩码，拼接缝处放置棋盘格或已知尺寸的物体。可附上一张环视图像，但不能作为测量依据。
3. （进阶）一次拼接缝优化前后的截图（标定站网页提供前后对比）。

### 验收标准

| 检查项 | 通过标准 | 未通过时首先检查 |
| --- | --- | --- |
| 拼接几何 | 地面线条在拼接缝处连续，无明显错位 | 外参位置测量、内参是否已失效、四个相机是否全部在线。拼接缝错位时，返回 2.3 的 `/extrinsics` 中对应方向，而不是内参页面，除非内参本身已失效 |
| 覆盖情况 | 车身区域外的未观测比例 < 5%；未知区域保持未知，不从相邻区域填充 | 相机掉线情况（诊断信息）、扇区和分支门限 |
| 亮度 | 重叠区域无可见的亮度突变 | 四个相机的曝光是否固定、增益对齐是否有效 |
| 实时性 | `/avm/bev/metric/image` 持续发布，诊断信息中无错误 | 渲染后端、`canvas_px`、输入分辨率 |

## 常见问题与故障排除

### BEV 完全不生成图像

- **原因**：`require_all_cameras` 为 true，且某个方向的话题缺失或超时（0.7 秒）。
- **解决方法**：使用 `ros2 topic hz /cameras/front/image_raw` 检查各个方向；排障时可以暂时关闭 `require_all_cameras`，利用部分拼接结果定位有问题的方向。

### 拼接缝错位

- **原因**：外参位置测量错误、棋盘格规格不匹配或相机支架变形。
- **解决方法**：停止 `avm_ros2`，返回 2.3 进阶部分的 `/extrinsics`，重新标定对应方向。不要先返回内参页面，除非该方向的内参已被标记为失效。当错位始终出现在同一对相邻相机之间时，首先检查该方向的近端距离参数和 180° 角点顺序。

### 重叠区域亮度突变

- **原因**：四个相机的自动曝光不一致，超出了增益对齐的 0.85–1.15 限幅范围。
- **解决方法**：固定曝光和白平衡，然后重新标定外参，以便根据新的重叠区域估算增益。

### 启动时报设备忙

- **原因**：`calib_web.py` 和相机驱动不能同时使用 V4L2 设备。
- **解决方法**：停止标定站，然后使用 `start_camera_driver:=true`；或者保持默认模式，由现有话题源提供图像。

> **下一步：**完成本节后，360° 环视图可作为上层算法的输入：接入车道线或障碍物检测（M4）或视觉 SLAM（M3）时，将 2.3 进阶部分的标定结果（`equidistant` 相机信息、单应矩阵 H）与本章的 BEV 话题（`/avm/bev/metric/image`、`/avm/bev/valid_mask`、`/avm/local_costmap`）一起输入对应节点。环视或碗状视图仅供人观察。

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
