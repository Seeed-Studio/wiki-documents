---
title: "NVIDIA Jetson 动态避障与行人预测"
description: "移动机器人全栈课程：6.3 动态避障与行人预测"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.3 动态避障与行人预测

[上一节：路径规划](/cn/jetson_mobile_robot_global_local_path_planning) | [下一节：多机器人系统](/cn/jetson_mobile_robot_multi_robot_collaboration_formation_navigation)

地图描述的是采集时的环境。新出现的锥桶、推车和行人需要实时感知。本节实现基于激光雷达的几何检测，并介绍跟踪和预测所需的额外关联、运动补偿和不确定性处理。

地面分离、聚类、包围框、局部代价地图集成和锥桶避障均可执行。持久 ID、行人预测和考虑预测的控制仍是扩展内容，并非已完成的实验。

## 目标与准备

理解点云变换、ROI/体素滤波、RANSAC、欧氏聚类、代价地图集成和可视化。推导基本的卡尔曼/恒速预测以及 VO/ORCA 概念。前置知识包括 M3 感知与时间同步、M6.1 定位和 M6.2 控制；视觉融合还需参考 [M4.2](/cn/jetson_mobile_robot_multi_object_tracking)。

一个备课课时重点讲解检测和一次闭环绕行。跟踪与预测属于推导和后续工作。

## A 部分：几何障碍物检测

### 6.3.1 检测不等于跟踪

| 阶段 | 输出 | 状态 |
| --- | --- | --- |
| 检测 | 当前聚类/中心/尺寸/时间戳 | 已实现 |
| 跟踪 | 持久 ID、速度、协方差 | 扩展设计 |
| 预测 | 未来位置分布 | 理论/扩展 |
| 预测式规划 | 随时间变化的碰撞代价/约束 | 接口待实现 |

一个聚类可能是墙壁、人、货架或锥桶的一部分。单个包围框无法确定语义类别或运动状态。`C15` 等标签仅在当前帧内有效。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/lidar_detection.png" alt="LiDAR processing pipeline" /></div>

*图 6.3-1：投影扫描数据支持 SLAM、AMCL 和清除操作；非地面点用于标记障碍物；聚类用于识别候选物体。*

### 6.3.2 坐标变换与 ROI

使用采集时刻的坐标变换处理传感器点：

```math
\mathbf p_B(t)=R_{BL}(t)\mathbf p_L(t)+\mathbf t_{BL}(t).
```

等待有效的 TF，而不是使用错误的时间戳。移除 NaN/Inf、机器人自身附近的回波以及 ROI 之外的点：平面距离约为 0.35–10 m，高度约为 −0.15–1.5 m。处理范围并非传感器的物理极限。

### 6.3.3 体素降采样

```math
\mathbf v_i=\lfloor\mathbf p_i/l\rfloor,\qquad
\overline{\mathbf p}_{v}=\frac{1}{N_v}\sum_{i\in v}\mathbf p_i.
```

基线配置使用 0.06 m 的体素。较小的体素能保留更多细节，但计算量更大；较大的体素可能合并或抹去小物体。应根据目标尺寸和回波密度进行选择。

### 6.3.4 受约束的地面 RANSAC

```math
\mathbf n^T\mathbf p+d=0,\quad\|\mathbf n\|=1,\qquad
|\mathbf n^T\mathbf p_i+d|\lt \tau.
```

采样三个不共线的点，拟合候选平面并统计内点。本课程将法线与竖直方向的夹角限制在 15° 以内，并将地面高度限制在标定基准平面附近，内点容差为 0.04 m。使用较低的候选点可减少误选桌面的情况。

对于内点比例为 $w$ 的独立采样，理想迭代次数估计为：

```math
N\ge\frac{\log(1-p)}{\log(1-w^3)}.
```

该实现最多使用 45 个受约束的候选平面；它不会动态保证这一成功概率。地面回波稀疏时会明确报告 `ground_fitted=false`，并回退到标定的水平面。平坦地面假设不适用于斜坡、楼梯或坑洞。

### 6.3.5 欧氏聚类与包围框

连接半径范围内的点：

```math
\|\mathbf p_i-\mathbf p_j\|_2\le r_c.
```

通过 KD 树半径查询和连通扩展生成聚类。基线容差为 0.18 m，生成检测框至少需要五个点。计算：

```math
\mathbf c=(\mathbf p_{max}+\mathbf p_{min})/2,\qquad
\mathbf s=\mathbf p_{max}-\mathbf p_{min}.
```

包围框与 `base_footprint` 坐标轴对齐，因此在 `map` 中显示时可能发生旋转。相连的墙壁可能合并；遮挡或稀疏射线可能导致物体被拆分。最小聚类大小仅影响包围框：所有被接受的非地面点仍会参与障碍物标记。

参见[算法](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/lidar_algorithms.py)和 [ROS 节点](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/perception.py)。

### 6.3.6 控制接口

| 话题 | 内容 | 使用方 |
| --- | --- | --- |
| `/livox/lidar` | 原始 `PointCloud2` | MID-360 视场近似输入 |
| `/scan` | 0.12–0.42 m 高度切片 | SLAM、AMCL、清除操作 |
| `/perception/ground` | 地面点云 | 拟合检查 |
| `/perception/obstacles` | 非地面点云 | 局部障碍物标记 |
| `/perception/boxes` | 所有聚类标记 | 原始可视化 |
| `/perception/detections` | JSON 几何信息/计数/耗时 | 记录与调参 |
| `/lab/algorithm_markers` | 精简包围框/标签 | 课堂展示，非控制输入 |

在 3D 模式下，点云使用 `marking=true, clearing=false` 进行标记；扫描数据使用 `clearing=true, marking=false` 进行清除，随后执行膨胀。控制器使用代价地图，而非 RViz 包围框。

投影时取每条射线上的最近点，空区间使用 Inf。真实的非重复扫描 Livox 数据在复用清除规则前，必须区分未扫描方向和已观测但无回波的方向。遮挡、高度差和延迟可能导致残留。

## B 部分：可执行的检测与避障

要从现有点云数据包重新计算检测结果，请参照[数据包实验第 0 节和第 5 节](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)：A 运行 `replay.launch.py mode:=perception lidar:=3d`，B 将 `BAG` 设为实际目录并播放原始输入白名单中的话题。通过 `perception_params:=/absolute/path/lidar_perception.yaml` 单独提供检测设置。后续观测仍由数据包固定；请使用下方实时实验验证避障。

### 6.3.7 启动与重定位

首先完成 [6.1](/cn/jetson_mobile_robot_nav_setup_configuration)。在已有 EKF 地图的机器上，使用终端 A：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  map:="$PWD/build/m06_maps/ekf/office.yaml" algorithm_view:=true
```

新克隆的仓库不包含生成在 `build/` 中的地图。保存自己的 6.1 地图后，使用默认辅助工具。

在 B 执行重定位、随后插入或移动障碍物以及导航之前，先在 C 中开始录制并确认输入：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/lidar_avoidance_01/bag"
```

保留原始点云、TF、扫描数据、包围框、检测 JSON 和代价地图。使用[共享实验](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)中的 `replay.launch.py mode:=perception` 及其原始输入白名单进行参数比较，排除旧的扫描数据和检测结果。实时避障结束后，停止运动，导出结果，然后关闭数据包并使用 `ros2 bag info` 检查。

终端 B：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation relocalize --pose 0 0 0
```

等待操作成功。启动文件已启动感知和算法视图；不要重复启动。

### 6.3.8 检查输出

```bash
ros2 topic info /perception/obstacles --verbose
ros2 topic echo /perception/detections --once
ros2 topic hz /perception/obstacles
```

使用 Ctrl+C 停止连续频率测量。处理频率在仿真时间中限制为约 5 Hz；请测量实际频率和延迟。`processing_ms` 是节点工作时间，而非从感知到控制的端到端延迟。

仅当兼容驱动程序已独立运行时，才单独启动检测器：

```bash
ros2 run j501_navigation lidar_perception --ros-args \
  --params-file docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml
```

确保话题和坐标系参数匹配。不支持未经适配的 Livox `CustomMsg`。

### 6.3.9 导航绕过新锥桶

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/lidar_avoidance.json
```

建图时未包含锥桶；导航时将其恢复。“未建图”不代表正在移动。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/arrival_cone.png" alt="Actual Gazebo cone" /></div>

*图 6.3-2：可见表面和碰撞几何体产生实际的激光回波。*

沿因果链观察：回波 → 非地面点 → 包围框 → 局部代价/膨胀 → 速度/路线改变。全局地图仍反映先前的自由空间。

### 6.3.10 查看并导出算法视图

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Navigation and actual cluster detections" /></div>

*图 6.3-3：记录的仿真输出。完整的估计轨迹、局部绕行路径，以及带有三维框投影的一个带时间戳的聚类帧。*

- 绿色虚线：初始全局参考路径；实时 `/plan` 可能发生变化。
- 蓝色：AMCL/EKF 定位轨迹，并非仿真器真值。
- 橙色：所选帧中的非地面点。
- 彩色框：紧凑的几何候选目标；没有语义类别或跟踪 ID。

启用 `LiDAR detected boxes` 可显示所有原始聚类，包括大型墙面点群。显示过滤不会改变碰撞观测结果。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view_rviz.png" alt="Actual RViz view" /></div>

*图 6.3-4：导航结束后轨迹仍然保留。*

保持终端 A 运行并执行导出：

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

输出文件：`build/m06_results/algorithm_view.png` 和 `.json`。离线重新绘制提供的记录：

```bash
/usr/bin/python3 docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/plot_algorithm_view.py \
  docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json \
  --output build/m06_results/replot.png
```

参见[快照](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/snapshot.json)和[导航结果](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/algorithm_view/navigation.json)。将完整运行轨迹与单帧叠加并不等同于累积检测地图。

### 6.3.11 可选的移动物体观测

在同一仿真世界运行期间，在另一个已加载环境的终端中执行：

```bash
ros2 run j501_navigation obstacle --name crossing_box \
  --x 4.0 --y 1.0 --size 0.35 0.35 --crossing --duration 20
```

服务使用的位置采用 Gazebo 世界坐标，而非首次扫描的 SLAM 坐标系。请通过目视确认放置位置。此受限工具以离散方式更新位姿，并非行人动力学模型。之后模型会保持在最终位姿：

```bash
ros2 run j501_navigation obstacle --name crossing_box --remove
```

在同时进行机器人运动测试之前，检查检测、清除和残留情况。工具功能正常并不代表所有动态避障场景均已通过验收；请记录停止、停滞和失败情况。

## C 部分：跟踪与预测扩展

### 6.3.12 自身运动补偿

机器人转弯时，静止的墙壁在机器人坐标系中会发生移动。在进行关联或速度估计之前，应将采集时的观测转换到连续的里程计坐标系：

```math
\mathbf p_{O,k}=R_{OB}(t_k)\mathbf p_{B,k}+\mathbf t_{OB}(t_k).
```

AMCL 地图校正可能发生跳变；先进行连续局部跟踪，再转换到地图坐标系，可以避免将校正误认为物体运动。

### 6.3.13 匀速卡尔曼模型

```math
\mathbf x=[p_x,p_y,v_x,v_y]^T,\quad
F=\begin{bmatrix}1&0&\Delta t&0\\0&1&0&\Delta t\\0&0&1&0\\0&0&0&1\end{bmatrix},\quad
H=\begin{bmatrix}1&0&0&0\\0&1&0&0\end{bmatrix}.
```

```math
\hat{\mathbf x}_k^-=F\hat{\mathbf x}_{k-1},\quad P_k^-=FP_{k-1}F^T+Q,
```

```math
K_k=P_k^-H^T(HP_k^-H^T+R)^{-1},\quad
\hat{\mathbf x}_k=\hat{\mathbf x}_k^-+K_k(\mathbf z_k-H\hat{\mathbf x}_k^-).
```

首先进行关联：使用距离或马氏距离门控和一对一分配，并进行轨迹确认、漏检存续期管理和删除。仅靠帧内聚类编号是不够的。

### 6.3.14 两秒预测

```math
\hat{\mathbf p}(t+\tau)=\hat{\mathbf p}(t)+\hat{\mathbf v}(t)\tau,\quad\tau=2\ s,
```

```math
P(t+\tau)=F(\tau)P(t)F(\tau)^T+Q(\tau).
```

转弯、加速和遮挡会使匀速假设失效；应扩大不确定性范围或使预测过期。可视化和规划集成需要单独验收。标准障碍物层不会自动使用未来点话题。

```mermaid
flowchart LR
  D[Clusters] --> T[Transform to odom at acquisition time]
  T --> A[Association and track lifecycle]
  A --> K[Kalman state and covariance]
  K --> P[Two-second position distribution]
  P --> V[Visualization and offline evaluation]
  P --> C[Pending time-dependent planning interface]
```

### 6.3.15 VO 和 ORCA

设 $\mathbf p=\mathbf p_o-\mathbf p_r$ 为障碍物相对于机器人的位置，合并半径为 $R$。在同一坐标系中表示候选机器人速度 $\mathbf v_r$ 和障碍物速度 $\mathbf v_o$。对于预测时域 $T>0$：

```math
\mathrm{VO}_{T}=
\left\{
\mathbf{v}_{r}\in\mathbb{R}^{2}
\;\middle|\;
\exists t\in(0,T],\quad
\left\lVert\mathbf{p}-(\mathbf{v}_{r}-\mathbf{v}_{o})t\right\rVert_{2}\lt R
\right\}.
```

VO 排除会导致碰撞的候选速度。ORCA 在相互协作的假设下分担避障修正，并构造允许速度的半平面。行人不一定会配合；差速驱动机器人也无法瞬间执行任意平面速度。加速度、跟踪和运动学仍然很重要。

此处未集成 VO/ORCA 控制器；这只是理论，并非参数开关。

## D 部分：评估与待完成的硬件工作

| 现象 | 排查内容 |
| --- | --- |
| 地面被标记为障碍物 | 外参高度、地面模型、`ground_fitted` |
| 没有检测框但机器人减速 | 点数过少，无法生成检测框；检查非地面点云 |
| 聚类框过大 | 相连的墙壁或货架以及聚类容差 |
| 移动物体残留 | 清除射线、遮挡、高度、延迟 |
| 检测框跳动 | TF 时间、定位校正、聚类成员变化 |
| 导出数据缺失 | 需要路径、运动以及附近的紧凑检测目标 |

提交检测器参数、带时间戳的 JSON 帧、可视化结果、局部代价地图证据和任务结果。分别调整体素大小、聚类半径和地面阈值。记录误检、漏检、聚类合并与分裂以及耗时。

跟踪扩展需单独评估 ID 连续性、速度、遮挡行为和两秒预测误差。真值仅用于独立评估。如果没有定义标签、匹配规则和统计方法，匹配的检测帧数量不能代表整个场景的准确率。

硬件外参、点数据格式、地形样本、吞吐量与延迟、推车和行人穿行测试、照片及视频仍待完成。跟踪、预测和预测控制需要各自实现并验收。

## 参考资料

- [PCL 欧氏聚类](https://pointclouds.org/documentation/tutorials/cluster_extraction.html)
- [PCL 平面分割](https://pointclouds.org/documentation/tutorials/planar_segmentation.html)
- [Nav2 障碍物层](https://docs.nav2.org/rolling/configuration_and_development/configuration_guide/core_servers/costmap_2d/costmap_plugins/obstacle/)：在线页面针对 Rolling 版本；参数名称和类型请以本仓库的 Humble 配置和源代码为准。
- [ORCA](https://gamma-web.iacs.umd.edu/ORCA/)
- [检测器配置](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/lidar_perception.yaml)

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
