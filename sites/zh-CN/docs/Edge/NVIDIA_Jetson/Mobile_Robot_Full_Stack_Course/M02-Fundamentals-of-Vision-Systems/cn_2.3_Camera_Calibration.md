---
title: "2.3 相机标定：从理解内参和外参到完成双目标定"
description: "移动机器人全栈课程：2.3 相机标定：从理解内参和外参到完成双目标定"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_camera_calibration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.3 相机标定：从理解内参和外参到完成双目标定

## 课程概述

相机可以捕获一帧图像，但它本身并不知道像素在现实世界中的位置。标定补全了这一缺失的几何关系：图像去畸变、SLAM 定位、双目测距、三维重建和机器人抓取都需要使用同一份标定结果。本课将把一组抽象参数转化为 ROS2 节点可以直接加载和验证的 `camera_info` 配置。

### 开始之前：本课将带你了解什么

| 阶段     | 你将理解的内容                                                | 你最终能够做到的事                                          |
| --------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 理解 | 像素如何映射到空间，以及内参和外参分别解决什么问题 | 读懂标定结果，不再将参数视为黑箱 |
| 采集   | 为什么棋盘格必须覆盖不同的位置、距离和倾斜角度 | 采集足够多样化的数据以完成求解                                |
| 验证  | 重投影误差和极线对齐分别说明什么            | 判断标定文件是否真正可用                 |

### 学习目标

- 理解针孔相机模型和畸变模型的物理意义，掌握内参矩阵 $K$ 和畸变系数 $(k_1, k_2, p_1, p_2, k_3)$ 的求解方法。
- 理解外参（旋转 $R$ 和平移 $t$）的几何意义，能够建立相机坐标系与世界坐标系之间的变换。
- 完成单目和双目相机标定，生成可用的 $camera\_info$ YAML 文件。
- 通过重投影误差定量评估标定精度，并识别和剔除低质量的标定数据。
- 理解手眼标定的基本概念（眼在手上 / 眼在手外），为 M9 机械臂视觉模块打下基础。
- 进阶路径：解释为什么 198° 鱼眼镜头不使用 `plumb_bob`、为什么数据多样性比堆叠帧数更重要、为什么更新内参后需要重新标定外参，以及为什么棋盘格存在 180° 歧义；并生成供 2.4 直接使用的 `equidistant` YAML 和 JSON 文件。

### 硬件和软件清单

| 类别           | 说明                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 计算平台   | J501 开发板（或运行 Ubuntu 22.04 的同等 x86/ARM 主机）                                                                                                                                                                                                                            |
| 相机            | 1–2 个相机（GMSL / USB / MIPI；本课程以 GMSL 相机为例）——单目标定使用 1 个相机，双目标定使用 2 个同步相机                                                                                                                          |
| 标定板 | 棋盘格或 ChArUco。主要的 ROS 示例使用 9×7 的 A4 标定板；**进阶四鱼眼工作流程必须使用间距为 25 mm 的 8×6 内角点标定板**，以匹配 2.4 的实时配置。方格尺寸必须已知且准确，打印时不得缩放，两种标定板不得混用。 |
| 标定工具  | 主要工具：ROS `camera_calibration` 或 Kalibr。进阶工具：`python3 tools/calib_web.py`（浏览器访问 `http://<jetson-ip>:8090`）。不要使用 `fisheye-avm-calib` 位于 `:8787` 的 GPU 中心。                                                                                                                |
| 配件        | 卷尺（用于测量标定板方格尺寸）、三脚架或刚性固定装置、均匀照明                                                                                                                                                                                                |

### 前置知识

- M2.1–M2.3：相机驱动正常工作，能够通过 ROS 话题或 SDK 稳定获取图像流。
- 线性代数基础：矩阵乘法、齐次坐标，以及旋转矩阵和平移向量的基本运算。
- ROS 基础：能够发布和订阅图像话题，并理解 $sensor\_msgs/Image$ 和 $sensor\_msgs/CameraInfo$ 消息格式。

> **标定前检查：**必须锁定焦点或关闭自动对焦；否则内参会在采集过程中发生变化，导致结果无法复用。镜头应保持清洁，标定板应保持平整。曝光和白平衡应以“角点清晰、不过曝、无强烈反光”为目标；是否关闭自动曝光取决于相机和现场光照，无需机械地套用固定规则。

## 阅读前须知：相机如何将世界转化为像素

首先，可以把相机看作一种“将三维世界压缩到二维照片上”的测量仪器。标定不要求你事先掌握复杂的数学知识；只需依次回答三个问题：

1. 这台相机如何将光线转化为像素？
2. 镜头会使直线弯曲多少？
3. 相机与另一个坐标系相距多远，方向关系如何？

下面的公式都是在回答这三个问题。

### 针孔相机模型与畸变

相机标定的核心是利用一组已知位置的点，反向推算**相机如何将三维世界投影到二维像素上**：同一个空间点落在哪里、看起来有多大、边缘偏移多少，都由这个模型决定。我们首先用针孔相机模型（最理想的情况）来描述这一过程。

#### 针孔成像：最简单的“相机”

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ILTUbTCaJo627QxZcM9cIPZKnie.gif" alt="Pinhole imaging illustration" /></div>

在深入公式之前，先直观地理解针孔成像会有所帮助。想象一个完全密封的暗箱，只有一面墙上开了一个针孔大小的小孔。物体表面的每个点都会向各个方向反射光线，但只有恰好穿过针孔的光线才能进入箱内。由于光沿直线传播，来自物体顶部的光线穿过针孔后落在箱内对面墙壁的**下方**，而来自底部的光线则落在**上方**。于是，对面墙壁上就出现了一个上下颠倒、左右反转的图像。这就是最原始的相机：暗箱——“相机”一词的英文源自拉丁语中的“房间”。

针孔大小带来了不可避免的权衡：孔越小，每个物点的光束越细，图像越清晰，但进入箱内的光越少，画面也就越暗；孔越大，画面越亮，但每个物点的光斑会扩散，图像变得模糊。真实相机通过镜头（凸透镜）解决这一权衡：大光圈收集更多光线以保证亮度，同时将光线重新聚焦到一点以保证清晰度。接收图像的“对面墙壁”则被图像传感器取代。

针孔相机模型将这一几何关系理想化：所有光线汇聚于一个体积为零的“光心”，沿直线穿过光心并投影到成像平面上。下面，我们利用相似三角形将空间点在相机坐标系中的位置转换到成像平面上；真实镜头与这一理想模型的偏差将在后面的“镜头畸变”一节中解释。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Uxllb8S0joMT8cxfzCmcHLsinqf.png" alt="Pinhole model and extrinsics" /></div>

设空间点 $P$ 在世界坐标系中的三维坐标为：

$P_w = \begin{bmatrix} X_w \\ Y_w \\ Z_w \end{bmatrix}$

首先，我们需要通过**相机外参**将该点从世界坐标系转换到相机坐标系：

$P_c = R P_w + t$

其中，**$R$ 表示两个坐标系之间的方向差异，$t$ 表示它们原点之间的差异**；二者合称为外参。重要的是，外参必须始终说明“相对于什么”。在单目采集中，通常估计的是相机相对于每次拍摄时标定板的临时位姿；在双目或多相机系统中，我们真正关心的是相机之间固定的相对位姿。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OGRrbXTGvoZ03Px04vxc9tIXnDe.png" alt="Normalized imaging plane" /></div>

在相机坐标系中，相机的光心位于原点：

$O_c = (0, 0, 0)$

在 OpenCV 常用的相机坐标系约定中，$X_c$ 轴指向图像右侧，$Y_c$ 轴指向下方，$Z_c$ 轴沿相机光轴指向前方。

从空间点 $P_c=(X_c, Y_c, Z_c)$ 发出的光线穿过相机光心并与成像平面相交。利用相似三角形关系，可以得到该点在归一化成像平面上的坐标：

$x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$

这里的 $(x, y)$ 称为**归一化图像坐标**。它们还不是图像中的最终像素坐标，而是描述空间点相对于相机光轴的位置。

---

### 相机内参与像素坐标

归一化图像坐标还需要通过相机内参转换为最终的像素坐标。

相机内参矩阵通常写作：

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

其中：

- $f_x$：水平方向的有效焦距，单位为像素；
- $f_y$：垂直方向的有效焦距，单位为像素；
- $(c_x, c_y)$：相机主点的像素坐标；
- $K$：相机内参矩阵。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Zh6UbJquxo3EzExc4GscxxTXn4d.png" alt="Intrinsic matrix" /></div>

在理想针孔模型下，归一化坐标与像素坐标满足：

$u = f_x x + c_x$

$v = f_y y + c_y$

因此：

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = K \begin{bmatrix} x \\ y \\ 1 \end{bmatrix}$

结合 $x = \frac{X_c}{Z_c}, \qquad y = \frac{Y_c}{Z_c}$，

可得到常见的针孔相机投影公式：

$\begin{bmatrix} u \\ v \\ 1 \end{bmatrix} = \frac{1}{Z_c} \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} X_c \\ Y_c \\ Z_c \end{bmatrix}$

镜头上标注的物理焦距 $f$ 以毫米为单位，而标定得到的 $(f_x, f_y)$ 以像素为单位；它们不是同一个物理量。

如果传感器在两个方向上的单个像素尺寸分别为 $s_x$ 和 $s_y$，则它们可以近似表示为：

$f_x = \frac{f}{s_x}, \qquad f_y = \frac{f}{s_y}$

因此，在实际应用中，我们通常直接使用 $f_x$ 和 $f_y$，而不是使用以毫米为单位的镜头焦距 $f$。

---

### 镜头畸变

理想针孔模型假设光线通过理想针孔完成投影，但真实镜头由多个光学元件组成，因此实际图像通常会出现一定的几何畸变。常见的镜头畸变主要包括**径向畸变**和**切向畸变**。畸变模型作用于归一化图像坐标 $(x, y)$，而不是最终的像素坐标 $(u, v)$。

定义：设归一化图像坐标为 $(x, y)$，$r$ 表示该点到图像中心（主点）的径向距离，满足：

$r^2 = x^2 + y^2$

在常见的 Brown–Conrady 畸变模型中，径向畸变将归一化坐标修正为：

$x_r = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

$y_r = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6)$

其中 $(k_1, k_2, k_3)$ 为径向畸变系数。

径向畸变通常有两种形式：

- **桶形畸变**：图像边缘向外凸出；
- **枕形畸变**：图像边缘向内收缩。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/PG2ibERDtot1aBx2JPIcclBEnif.png" alt="Radial distortion" /></div>

除了径向畸变，当镜头光轴无法与图像传感器平面完美对齐时，还会产生切向畸变，表示为：

$x_t = 2p_1 xy + p_2(r^2 + 2x^2)$

$y_t = p_1(r^2 + 2y^2) + 2p_2 xy$

其中 $(p_1, p_2)$ 为切向畸变系数。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/WcB3bPgN3oEttJxpKj8cdb8ZnRf.png" alt="Tangential distortion" /></div>

同时考虑径向畸变和切向畸变，可得到畸变后的归一化坐标：

$x_d = x(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + 2p_1 xy + p_2(r^2 + 2x^2)$

$y_d = y(1 + k_1 r^2 + k_2 r^4 + k_3 r^6) + p_1(r^2 + 2y^2) + 2p_2 xy$

随后，通过相机内参将畸变后的归一化坐标转换为像素坐标：

$u = f_x x_d + c_x$

$v = f_y y_d + c_y$

因此，真实相机的完整成像过程可以概括为：

**世界坐标 → 相机坐标 → 归一化图像坐标 → 镜头畸变 → 像素坐标**

即：

$P_w \xrightarrow{R,t} P_c \xrightarrow{\div Z_c} (x,y) \xrightarrow{\text{畸变}} (x_d,y_d) \xrightarrow{K} (u,v)$

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/GdNgbONSfoNdZYxxPyfcgvdCnHg.png" alt="Imaging pipeline" /></div>

---

### 相机标定实际求解的内容

现在可以将“标定”理解为一种反向测量：标定板上的角点位置已知，软件在图像中找到这些角点，然后调整模型参数，使“模型预测的像素位置”与“实际检测到的位置”尽可能吻合。最终得到的不是一组神秘的数字，而是一份说明相机如何成像、如何校正以及如何与其他坐标系对齐的手册。

需要求解的参数通常分为三类：

#### 相机内参

$K = \begin{bmatrix} f_x & 0 & c_x \\ 0 & f_y & c_y \\ 0 & 0 & 1 \end{bmatrix}$

描述相机自身的成像特性，包括焦距和主点位置。

#### 畸变参数

一种常见形式为：

$D = (k_1, k_2, p_1, p_2, k_3, \ldots)$

用于描述真实镜头相对于理想针孔模型的几何畸变。

#### 相机外参

$R, \quad t$

描述相机坐标系与世界坐标系、标定板坐标系或车体坐标系之间的位置和姿态关系。

因此，标定结果可以简单理解为：

$\{K, D, R, t\}$

**一句话记忆：**内参 $K$ 和畸变参数 $D$ 描述“这台相机如何看”；外参 $(R,t)$ 描述“它相对于某个参考坐标系位于何处、朝向哪里”。对于单目相机，参考对象通常是标定板；对于双目相机，参考对象是另一台相机；对于车辆或机器人系统，参考对象通常是车体或机械臂底座。

对于 AVM、BEV 和多相机拼接应用，仅获取相机内参是不够的。除了准确校正每台相机的镜头畸变，还必须获取每台相机相对于车体坐标系或统一世界坐标系的外参，才能将不同相机观测到的内容正确映射到同一个鸟瞰平面上。

> **补充说明：**对于普通透视镜头，可以使用上述针孔模型配合 Brown–Conrady 畸变模型。对于视场角非常大的超广角或鱼眼镜头，普通针孔模型可能无法准确描述其投影特性；此时通常需要使用 OpenCV Fisheye 或 Kannala–Brandt 等专用鱼眼相机模型，而不是简单地增加高阶径向畸变参数。

### 手眼标定基础（为 M9 做准备）

手眼标定用于求解相机坐标系与机械臂末端执行器（或底座）坐标系之间的变换，是视觉伺服和抓取规划的前提。根据相机安装位置的不同，通常有两种配置：

| 对比维度        | 眼在手上                                                                | 眼在手外                                                                                   |
| ---------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 安装方式         | 相机固定在机械臂末端执行器上，随机械臂移动              | 相机固定在工作空间外，不随机械臂移动                             |
| 标定目标 | 求解相机到末端法兰的变换 $T_{cam \to tool}$                | 求解相机到机械臂底座的变换 $T_{cam \to base}$                                     |
| 视野    | 随机械臂移动，可近距离观察目标，但存在运动模糊风险 | 视野固定，可全程观察机械臂和目标，但分辨率受工作距离限制 |
| 典型方程 | $AX = XB$                                                                  | $AX = ZB$                                                                                     |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/EXzwbTRkMoVNR3xl8ubcoQKDndf.png" alt="Two hand–eye configurations" /></div>

本课程不涉及手眼标定的实际求解，只要求理解两种配置的区别及其适用场景。表中的 $AX=XB$ 和 $AX=ZB$ 只是常见记法；不同参考资料对坐标系方向和变换命名采用不同约定，因此不能在缺少坐标系定义的情况下直接套用。M9 机械臂视觉模块将在讲解求解方法和动手实践之前完整定义各坐标系。

### 双目标定与极线校正

双目标定在单目标定的基础上，进一步求解左右相机之间的外参关系 $(R, t)$，即从左相机坐标系到右相机坐标系的旋转 $R$ 和平移 $t$。有了这些外参，就可以进一步对左右图像进行**极线校正**。

首先了解**极线几何**：对于任意空间点 $P$，若其在左图像中的投影为 $p_L$，则其在右图像中的对应点 $p_R$ 必定位于一条确定的直线上，这条直线就是**极线**。校正前，极线通常是倾斜的，因此立体匹配必须在二维区域内搜索对应点，计算开销大且容易出错。

**立体校正**利用双目标定得到的 $(R, t)$，分别对左右图像施加虚拟旋转，使两台相机的成像平面共面且行对齐。校正后，所有极线都变为水平线，同一空间点在左右图像中的投影严格位于同一水平行上，因此立体匹配从二维搜索简化为沿水平方向的一维搜索，大幅提高了效率和精度。

校正的核心步骤：

1. 分别标定左右相机的内参和畸变系数（单目标定）。
2. 根据同步采集的标定板图像对，求解左右相机之间的旋转 $R$ 和平移 $t$（双目标定的核心）。
3. 利用 $(R, t)$ 构造左右相机的虚拟旋转矩阵 $R_1, R_2$，使两个成像平面共面且行对齐。
4. 生成校正映射表，并对原始左右图像进行重映射，得到校正后的图像对。

校正后，同一空间点在左右图像中的投影严格位于同一水平行上，因此立体匹配只需沿水平方向进行一维搜索。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/O2pFbJn65ouMDwxJyn6cTuUQnwg.png" alt="Epipolar rectification" /></div>

## 标定实践：从图像到可用参数

### 开始之前：确认以下 4 项

| 检查项                  | 重要原因                                                                          | 通过标准                                                        |
| ---------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 图像稳定          | 模糊和丢帧会导致角点位置不可靠                                | 图像话题持续发布；棋盘格边缘清晰              |
| 镜头状态固定       | 自动对焦会改变有效焦距；自动曝光可能影响角点检测 | 锁定焦点；尽可能固定曝光和白平衡        |
| 标定板尺寸准确    | 错误的方格尺寸会导致整个距离尺度出错                                   | 测量一个方格的边长并换算为米                         |
| 双目同步 | 两台相机必须在同一时刻看到同一块标定板                                 | 优先使用硬件同步；否则记录并控制时间容差 |

> **注意：**本节使用 ROS2 进行相机标定。如果尚未安装 ROS2，请先参考 [1.4 机器人软件中间件：ROS2 Humble 快速入门](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md)。

### 环境配置与数据采集

**步骤 1：安装 ROS2 相机标定包**

```bash
sudo apt install ros-humble-camera-calibration
sudo apt install ros-${ROS_DISTRO}-v4l2-camera
```

**步骤 2：启动相机节点**

*终端 1*

```bash
ros2 run v4l2_camera v4l2_camera_node --ros-args \
    -r __node:=gmsl_cam0 \
    -r __ns:=/gmsl/cam0 \
    -p video_device:=/dev/video0 \
    -p image_size:="[1920,1536]" \
    -p pixel_format:=YUYV \
    -p output_encoding:=rgb8 \
    -p camera_frame_id:=gmsl_cam0_optical_frame \
    -p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml
```

**请先确认驱动版本：**上述参数适用于 `v4l2_camera` 的常见用法；不同的 GMSL / USB / MIPI 驱动可能使用不同的参数名称。启动后，运行 `ros2 param list /gmsl/cam0`，确认设备、分辨率、编码和 `camera_info_url` 参数存在且实际生效，然后再进行标定。

打开另一个终端，检查相机节点数据是否正常：

*终端 2*

```bash
#查看相机话题是否存在
ros2 topic list -t
#查看画面数据是否正常
ros2 topic hz /gmsl/cam0/image_raw
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/CjIybHUa9our1nxs7ZFcCTJjn5g.png" alt="Topic list" /></div>

看到上述结果，说明相机节点可以正常传输数据。

**步骤 3：准备标定板并启动标定工具**

本示例使用 [9×7 棋盘格](https://www.mrpt.org/downloads/camera-calibration-checker-board_9x7.pdf)：它有 9×7 个方格，因此可检测的内部角点为 8×6 个。用尺子测量一个方格的边长；如果测得 20 毫米，则在命令中将方格尺寸写为 `0.020`（单位：米）。打印时，务必禁用 "fit to page" 等缩放选项。

*启动单目标定*

```bash
ros2 run camera_calibration cameracalibrator \
  --no-service-check \
  --size 8x6 --square 0.020 \
  --ros-args -r image:=/gmsl/cam0/image_raw
```

> 参数与保存：
>
> - `--size 8x6` 表示内部角点数量：9×7 个方格对应 8×6 个内部角点。
> - `--square 0.020` 表示单个方格的边长，单位为米；必须与实际测量值一致。
> - `--no-service-check` 允许没有 `SetCameraInfo` 服务的驱动启动标定工具。求解完成后，点击 **SAVE** 保存结果；仅当驱动实际提供该服务时才使用 **COMMIT**。

**步骤 4：采集标定图像**

将标定板放入相机视野，改变其位置和朝向，覆盖视野的不同区域（中心、四角、边缘）和不同深度。采集建议：

- 单目标定采集 **20–40** 张有效图像；双目标定采集 **30–50** 对同步图像。
- 标定板应占据视野的 **1/3 至 2/3**，避免过小（角点检测精度低）或过大（超出视野）。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/VJetbzVdfoyMkWxA3qhcZDyHnGe.jpg" alt="Calibration board size comparison" /></div>

- 姿态应包括倾斜（绕 X/Y 轴旋转 30°–45°）和平面内旋转（绕光轴旋转），避免所有图像中的姿态相似。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZJvkbcxIMoI2ucxjUfGcL3N3nnb.png" alt="Capture coverage strategy" /></div>

- 确保标定板始终清晰、没有运动模糊，光照均匀且没有强烈反光。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/UOzBbirknoeGWyx3Zxcc6o3Dn7b.png" alt="Stereo calibration capture" /></div>

> **采集提示：**使用 $camera\_calibration$ 工具的实时预览窗口，仅在四个进度条（X/Y/Size/Skew）全部进入绿色区域时采集，这能有效确保数据的多样性。

采集足够的数据后，点击 **CALIBRATE** 求解参数。计算完成后，检查终端中输出的内参、畸变系数和重投影误差，然后点击 **SAVE** 保存结果；默认文件为 `/tmp/calibrationdata.tar.gz`。**COMMIT** 仅适用于提供 `SetCameraInfo` 服务的驱动；本教程保存 YAML 文件并在驱动启动时加载，因此不要求 COMMIT 成功。

**将结果转换为 YAML：**解压 `/tmp/calibrationdata.tar.gz`；单目输出包含 `ost.yaml`（即标准的 camera_info YAML 格式），双目输出包含 `left.yaml` / `right.yaml`。根据需要重命名并复制到步骤 2 中的 `camera_info_url` 路径（例如 `/home/seeed/.ros/camera_info/gmsl_cam0.yaml`），然后重启相机节点，使驱动加载新的标定结果。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/rectification.png" alt="rectification.png" /></div>

### 双目标定

双目标定需要同步采集左右相机的图像。使用 $camera\_calibration$ 时，启动命令必须同时指定左右话题：

```bash
ros2 run camera_calibration cameracalibrator \
  --size 8x6 \
  --square 0.020 \
  --no-service-check \
  --ros-args -r left:=/stereo/left/image_raw \
  -r right:=/stereo/right/image_raw
```

**同步原则：**优先使用硬件同步，因此上述标准命令未设置 `--approximate`。如果设备只能进行软件同步，应先检查左右图像的时间戳差，再从较小的容差开始（例如 `--approximate=0.01`）；不要默认使用 0.1 秒，因为移动中的标定板可能在 100 毫秒内就已改变姿态。标定后，除了各相机的内参和畸变参数，还会得到相机间的 $R$、$T$，以及用于校正的 $R_1/R_2$ 和 $P_1/P_2$。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ByPmbVDHRobNHfx0OhYcQdmAnfH.png" alt="Before/after epipolar rectification" /></div>

使用 Kalibr 进行双目标定时，只需在 `--topics` 中列出左右话题，并在 `--models` 中对应指定两个相机模型。

### 精度评估与重投影误差

重投影误差是衡量标定是否可信的首要指标。可以将其理解为“软件使用标定参数绘制的角点”与“图像中实际检测到的角点”之间的像素距离：差异越小，模型对这批图像的解释就越好。但它本身不能代表一切，判断时还应结合图像清晰度、角点覆盖范围和双目极线对齐情况。

$e_{rms} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} \| \hat{p}_i - p_i \|^2}$

其中，$\hat{p}_i$ 是投影点，$p_i$ 是实际检测到的角点，$N$ 是角点总数。

| 重投影误差（像素） | 精度等级 | 说明 |
| --------------------------- | -------------- | --------------------------------------------------------------------------------------- |
| < 0.5                       | 优秀      | 适用于高精度测量和三维重建 |
| 0.5 – 1.0                   | 良好           | 适用于大多数 SLAM 和检测应用 |
| 1.0 – 2.0                   | 可接受     | 可用于精度要求较低的场景；建议改善采集数据 |
| > 2.0                       | 不可接受   | 重新标定；检查镜头、标定板和采集质量 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/OAzGbzkpBoSutixCSFxcYUkLntc.png" alt="Reprojection error" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/RZLZbnjCioHYDSximPFc20vPnih.png" alt="Per-frame error" /></div>

表中的数值是普通透视相机的初步参考，并非适用于所有镜头和分辨率的通用阈值：对于超广角、鱼眼或低分辨率图像，应结合具体模型判断。无论数值如何，都应逐张检查误差分布；少数图像的误差明显高于平均值，通常表明存在运动模糊、角点误检或标定板翘曲，应将其剔除后重新求解。

### 导出 camera_info YAML

标定完成后，将参数保存为标准 YAML 格式，供后续模块使用。以下是单目 $camera\_info$ YAML 文件的标准格式：

```yaml
image_width: 1280
image_height: 720
camera_name: front_camera
camera_matrix:
  rows: 3
  cols: 3
  data: [640.5, 0.0, 640.0, 0.0, 640.5, 360.0, 0.0, 0.0, 1.0]
distortion_model: plumb_bob
distortion_coefficients:
  rows: 1
  cols: 5
  data: [0.05, -0.02, 0.001, -0.001, 0.0]
rectification_matrix:
  rows: 3
  cols: 3
  data: [1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0]
projection_matrix:
  rows: 3
  cols: 4
  data: [640.5, 0.0, 640.0, 0.0, 0.0, 640.5, 360.0, 0.0, 0.0, 0.0, 1.0, 0.0]
```

| 字段 | 含义 | 主要使用方 |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| `camera_matrix`           | 内参 K：相机将归一化坐标转换为像素时使用的尺度和中心 | 去畸变、PnP、SLAM、测量 |
| `distortion_coefficients` | 畸变参数 D：镜头使边缘像素偏离理想位置的规律 | 图像校正 |
| `rectification_matrix`    | 校正旋转矩阵 R：使双目图像对按行对齐的变换 | 双目匹配 |
| `projection_matrix`       | 校正后的投影矩阵 P；右相机的矩阵还包含基线信息 | 双目深度计算 |

对于双目相机，左右相机各保存一个 YAML 文件；右相机的 $projection\_matrix$ 包含基线信息（$P[0][3] = -f_x \cdot b$，其中 $b$ 是基线长度）。

在 ROS 系统中，建议通过相机驱动的 $camera\_info\_url$ 参数加载此 YAML 文件（与本课程第 2 步一致）：例如，$v4l2\_camera$ 指定 `-p camera_info_url:=file:///home/seeed/.ros/camera_info/gmsl_cam0.yaml`，驱动随后根据该标定结果发布 $sensor\_msgs/CameraInfo$ 话题，供图像校正、SLAM 等节点订阅。

### 进阶：四鱼眼相机标定（网页）及向 2.4 交付产物

**本节解决的问题：**主线已使用 ROS 标定针孔相机的 `K/D` 和 `(R,t)`。进阶路线将四个 198° 鱼眼相机标定为 2.4 可直接使用的文件：供 AVM 使用的 JSON 文件，以及供 ROS 驱动使用的 `equidistant` YAML 文件。实时拼接、`valid_mask` 和度量及环视验收留在 2.4 中进行——此处不启动 `avm_ros2`。

> **教学入口：**在浏览器中打开 `http://<jetson-ip>:8090`，按照现有页面操作：`/intrinsics` → `/extrinsics`（可选 `/seam`；网页上的 `/bev` 仅供预览）。使用**内角点为 8×6、方格边长为 25 毫米**的棋盘格标定板，与主线 ROS 示例标定板分开使用，不要混淆。主线的 `plumb_bob` YAML 文件不用于 2.4。

#### 请先阅读：什么是进阶外参

将车体中心定义为 `base_link`。对于每个相机，程序使用地面棋盘格求解 `T_base_camera`（相机相对于车体的位姿），以及将“这组 `K/D/balance` 去畸变坐标 → 地面”映射起来的平面单应矩阵 `H`。`T_base_camera` 用于 TF；`H` 才是后续 IPM 实际使用的矩阵。此处的 BEV 是**地平面**投影，而非任意高度的三维重建。

地平面坐标系遵循配套软件包的内部约定：`+X` 向右、`+Y` 向前、`+Z` 向上——与 ROS REP-103（`+X` 向前、`+Y` 向左）不同。阅读其他 ROS 资料或与其他模块对接时，应先转换坐标轴，不要直接照搬数值。

#### 为什么必须这样操作内参页面

对于 198° 鱼眼图像的边缘，“给 `plumb_bob` 的 `k` 多增加几阶”已无法补偿。针孔模型假设光线经过光心后仍可用平面透视描述；视场角过大时，边缘残差会被后续的 `H` 和 IPM 放大，因此应通过 `cv2.fisheye.calibrate` 使用 Kannala–Brandt / `equidistant` 四参数模型。

**重视多样性，而非堆叠帧数。**标定是一个逆问题：当姿态过于相似时，`K/D` 无法充分确定。该页面遵循 ROS `camera_calibration` 的 X/Y/尺寸/倾斜度覆盖原则，而不是“多拍几张就行”。至少采集 15 张图像；建议仅在四个维度均充分覆盖或数量达到约 40 张时点击 Calibrate。如果样本不足就点击求解，边缘可能看起来已去畸变，但外参拼接缝会发生漂移。

**先计算，再保存。**计算只会生成候选结果。先检查去畸变预览和质量报告：失败会阻止保存，警告需要确认，然后才能写入磁盘。一旦鱼眼边缘误差被写入正式内参，下游的整个 `H` 都会出错。

**`balance` 缩放的是去畸变后的 `K_new`，而非镜头。**`0` 裁剪无效区域，`1` 保留完整视场，默认值约为 `0.8`，倾向于保留更多视场。内参预览与外参/BEV 必须使用相同设置，否则 `H` 将不匹配。

**双格式写入产物：**YAML 供 ROS 驱动使用，JSON 供 AVM 使用。新内参会将旧外参标记为过期，因为 `H` 是基于“这组 `K/D/balance` 去畸变坐标”测得的。不要将主线的 `plumb_bob` YAML 文件用于此路线。

#### 第 1 步：启动标定站

标定站直接使用 V4L2 设备，与 ROS 相机驱动互斥。先停止所有 `camera_driver` / `avm_ros2`，然后在 Jetson 上启动：

```bash
python3 tools/calib_web.py
```

在外部计算机的浏览器中打开 `http://<jetson-ip>:8090`。不要使用 `:8787` 上的 `fisheye-avm-calib` GPU 中心——那不是本课程中的命令。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Lc1sbKOiVonIhtxGzoMcOzglnFg.png" alt="Four-fisheye interface" /></div>

#### 步骤 2：先完成 /intrinsics

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/KoFMbMvwgokPQ7xyQpEctsgRnQf.png" alt="Intrinsics calibration page" /></div>

1. 分别采集每个摄像头的图像：棋盘格应覆盖画面中的不同位置、距离和倾斜角度；关注 X/Y/尺寸/倾斜度，不要为了增加数量而对同一姿态连拍。
2. 样本充足后再进行标定。首先检查去畸变预览：直线应被校正为直线，边缘不应出现波纹。
3. 质量报告为失败时无法保存；为警告时，确认前应先阅读原因。保存后，应生成该方向的 JSON 文件和一个包含 `distortion_model: equidistant` 的 YAML 文件。

#### 为什么外参页面必须这样操作

**直接测量 `H`，而不是从 `K[r1 r2 t]` 推导。** 当地面近似为平面时，`H` 将“该摄像头如何看到这片地面”整合在一起，避免模型残差。关键公式：

$s\begin{bmatrix}u\\v\\1\end{bmatrix}=H\begin{bmatrix}X\\Y\\1\end{bmatrix}$

**卷尺测量与摆放：**世界坐标点通过测量获得，像素坐标点通过检测获得。如果近边距离测错，整个 BEV 的尺度都会随之偏移。

**连拍取平均：**单帧角点存在抖动和误检。稳定后连拍约 8 帧，对齐角点顺序，剔除异常值，对角点取平均，然后运行 `findHomography`。

**180° 歧义：**棋盘格旋转 180° 后看起来几乎相同。先利用长短边排除 90° 的错误解，再利用“近边看起来更大”的透视规律消除 180° 歧义。如果解反，该方向的图像会翻转到车辆的另一侧。

**网页 `/bev` 仅供预览。** 实时 ROS 拼接、掩膜以及尺度和环视验收留在 2.4 节进行。可选的 `/seam`：图割沿差异最小的路径确定接缝，而不是对大面积重叠区域取平均。

#### 步骤 3：接着完成 /extrinsics

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/ZpkCbeTqNowTyvxtqd1clvQvnog.png" alt="Extrinsics calibration page" /></div>

1. 每次只布置一个方向。将棋盘格平放在地面上，按照页面中的 `near_m` / `lateral_m`，用卷尺测量到车辆中心的距离；默认近边距离约为 0.35 米，长边横向放置。
2. 角点稳定后，连拍以锁定该方向的 `H`。四个方向全部锁定并保存后，外参标定才算完成。
3. 如果某个方向的图像翻转到另一侧，先检查 180° 角点顺序——不要急着返回修改内参。
4. 可选择进入 `/seam` 查看相邻两个方向之间的接缝；网页 `/bev` 只能确认“大致拼接在一起”，不能作为 2.4 节的验收依据。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration/images/Ry6mbg0uDoTOYPx2UyUcCKtSnyv.png" alt="Seam diagnosis page" /></div>

#### 步骤 4：只检查产物，不要启动 avm_ros2

进阶部分是否完成以磁盘上的文件为准，而不是以 RViz 为准。应具备以下所有文件：

- `calib_results/{front,back,left,right}.json`
- `calib_results/extrinsics.json`
- `camera_info/{front,back,left,right}.yaml`（`distortion_model: equidistant`）

默认结果目录为 `/home/seeed/workspace/ros2_bev/calib_results/`。新的内参会使旧外参被标记为过期：此时只需重新标定外参，无需重新运行主线 ROS 标定。2.4 节开头会直接使用这些文件，不会在那里重新标定。

#### 验收清单与调试方向

| 检查项               | 通过标准                                                                          | 失败时首先检查                                          |
| ------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 内参模型    | 四个方向的 YAML 均为 `equidistant`，而不是主线的 `plumb_bob`                  | 是否误将 ROS 单目标定文件输入 AVM |
| 多样性           | 每个方向至少 15 张图像，覆盖 X/Y/尺寸/倾斜度，而不是堆叠相同姿态 | 边缘去畸变偏移、外参拼接缝不稳定                 |
| 外参产物 | 四个 JSON 文件加 `extrinsics.json`，且未被标记为过期                                     | 近边距离、8×6/25 毫米棋盘格、180° 角点顺序                   |
| 网页预览         | `/bev` 显示四个方向大致环绕车辆                             | 仅供预览；正式的尺度验收在 2.4 节进行                 |

**边界提醒：**本节不控制底盘，也不将网页 BEV 视为激光雷达地图。它只交付 2.4 节所需的标定文件。

#### 运行代码

> **注意**：将 `<Jetson IP>` 替换为 Jetson 的实际 IP。在 Jetson 上运行 `hostname -I` 查找该地址；不要重复使用固定地址。

本节代码位于本仓库的 `code/2.3_camera_calibration/` 中。`run_calib_web.sh` 和 `calib_web.py` 默认使用以下 Jetson 路径；请按此布局部署：

| 仓库文件                             | Jetson 目标路径              |
| ------------------------------------- | ------------------------------- |
| `j501_avm_calib/`                     | `~/ros2_ws/src/j501_avm_calib`  |
| `calib_web.py`, `camera_probe_gui.py` | `~/workspace/ros2_bev/tools/`   |
| `run_calib_web.sh`                    | `~/workspace/ros2_bev/scripts/` |

**克隆 / 获取代码**（从本仓库的检出副本推送到 Jetson）

```bash
scp -r code/2.3_camera_calibration/j501_avm_calib \
      seeed@<Jetson IP>:~/ros2_ws/src/
scp code/2.3_camera_calibration/calib_web.py \
    code/2.3_camera_calibration/camera_probe_gui.py \
    seeed@<Jetson IP>:~/workspace/ros2_bev/tools/
scp code/2.3_camera_calibration/run_calib_web.sh \
    seeed@<Jetson IP>:~/workspace/ros2_bev/scripts/
```

`j501_avm_calib` 是 `calib_web.py` 导入的算法包（`config`、`fisheye_math`、`homography`、`detect_board` 等）。Python 依赖项为 `numpy` / `opencv-python`（cv2）/ `PyYAML`，使用系统 python3，无需虚拟环境。

**配置（构建）**

```bash
cd ~/ros2_ws
source /opt/ros/humble/setup.bash
colcon build --packages-select j501_avm_calib --symlink-install
source install/setup.bash
```

**运行（启动标定站）**

```bash
# 先确认 camera_driver / avm_ros2 已停（共享 V4L2 设备，否则 device busy）
pkill -x camera_driver || true
cd ~/workspace/ros2_bev
bash scripts/run_calib_web.sh        # 等价 python3 tools/calib_web.py --port 8090
```

在外部浏览器中打开 `http://<Jetson IP>:8090`，依次完成 `/intrinsics` → `/extrinsics`（可选 `/seam`；`/bev` 仅供预览）。

**产物位置**

- 内参 JSON 和外参：`~/workspace/ros2_bev/calib_results/{front,back,left,right}.json`、`~/workspace/ros2_bev/calib_results/extrinsics.json`
- 摄像头信息 YAML：`~/ros2_ws/src/j501_avm_calib/config/camera_info/{front,back,left,right}.yaml`（`distortion_model: equidistant`），镜像至 `~/ros2_ws/install/j501_avm_calib/share/j501_avm_calib/config/camera_info/`

## 交付物与验收标准

不要仅仅因为“工具显示成功”就结束。标定后，依次检查：参数文件能否被驱动加载、去畸变后直线是否更直、单目重投影误差是否合理，以及双目对应点是否位于同一水平行。只有四项全部通过，标定结果才能可靠地供下游系统使用。

### 交付物清单

1. **标定参数 YAML 文件**：单目 1 个，双目 2 个（left.yaml / right.yaml），采用上述标准格式。
2. **标定精度报告**：包括重投影误差（总体 RMS 和逐帧分布）、内参矩阵、畸变系数、双目外参（如有）、采集图像数量和有效帧数。
3. **原始数据**（可选但建议提供）：标定图像集或 ROS bag，用于后续复现和优化。
4. **进阶部分**（可选，但进入 2.4 节前必须完成）：`calib_results/{front,back,left,right}.json`、`extrinsics.json` 和 4 个 `camera_info/<dir>.yaml`（`distortion_model: equidistant`）。此时无需启动 `avm_ros2` 即可通过。主线的 `plumb_bob` YAML 不在此清单中。

### 验收标准

- 对于普通透视镜头，重投影 RMS ≤ 1.0 像素可作为初步参考；对于超广角、鱼眼和高精度测量任务，应结合镜头模型、分辨率、误差分布和实际应用进行评估，而不是仅依赖单一阈值。
- YAML 文件字段完整，可由 $image\_proc$ 或摄像头驱动（$camera\_info\_url$）正常加载。
- 双目校正后，极线水平对齐，左右图像中对应点的行坐标差 ≤ 1 像素。
- 精度报告数据完整，误差分布中没有异常离群帧。
- 进阶部分：能够口头回答为什么四个鱼眼摄像头不使用 `plumb_bob` 标定、为什么多样性比堆叠帧更重要、为什么更新内参后需要重新标定外参，以及为什么棋盘格存在 180° 歧义；磁盘上的产物完整，且 YAML 为 `equidistant`。

## 常见问题与故障排除

### 角点检测失败或不稳定

- **原因**：标定板太小、图像模糊、光照不足或过曝，或者棋盘格对比度不足。
- **解决方法**：增大标定板在视野中的占比，确保图像清晰，调整光照以避免反光，并使用高对比度的标定板。

### 重投影误差过高

- **原因**：采集姿态单一、图像帧存在运动模糊、自动对焦改变了焦距，或者标定板方格尺寸测量不准确。
- **解决方法**：增加姿态多样性，逐帧检查并移除误差较大的图像帧，锁定相机的焦点和曝光，并重新精确测量方格尺寸。

### 双目校正后极线未对齐

- **原因**：左右相机之间的时间同步误差较大、双目标定数据不足，或者相机之间存在柔性振动。
- **解决方法**：使用硬件同步触发或减小 `--approximate` 容差，增加双目标定图像对的数量，并确保相机刚性安装。

### Kalibr 报错或无法收敛

- **原因**：数据包文件中的图像话题不连续、标定板配置与实际情况不符，或者图像分辨率过高导致内存不足。
- **解决方法**：检查数据包中的话题和帧率，验证 `aprilgrid.yaml` 参数，降低图像分辨率，或使用 `--dont-show-extract` 选项。

### 进阶：四鱼眼标定失败或生成文件与 2.4 不匹配

- **内参边缘漂移 / 外参拼接缝不稳定**：问题不在于增加 `plumb_bob` 的阶数。请确认已使用 `/intrinsics` 的 `equidistant` 模型，并覆盖 X/Y/尺寸/倾斜度，而不是重复采集相同姿态。
- **更新内参后旧外参失效**：`H` 与当前的 `K/D/balance` 绑定。只需重新执行 `/extrinsics`；不要返回修改主线 ROS YAML。
- **某个方向翻转到车辆的另一侧**：首先检查角点顺序是否旋转了 180°（近边看起来应更大）；不要先重新标定内参。
- **2.4 无法读取文件**：确认磁盘上有 4 个 JSON 文件、`extrinsics.json` 和 4 个 `equidistant` YAML 文件；主线的 `plumb_bob` 不能输入 `avm_ros2`。

> **下一步：**完成本课的标定后，可以继续学习 M3（视觉 SLAM）或 M4（目标检测），将 $camera\_info$ YAML 配置到相应算法中。对于机械臂视觉，请继续学习 M9 手眼标定与视觉伺服。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
