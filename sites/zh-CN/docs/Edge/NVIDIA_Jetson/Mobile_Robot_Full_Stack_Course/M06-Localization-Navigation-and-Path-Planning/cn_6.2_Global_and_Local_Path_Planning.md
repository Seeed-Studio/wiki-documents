---
title: "面向移动机器人的 Jetson 全局与局部路径规划算法"
description: "移动机器人全栈课程：6.2 全局与局部路径规划算法"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_global_local_path_planning
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 6.2 全局与局部路径规划算法

[上一节：Nav2 设置](/cn/jetson_mobile_robot_nav_setup_configuration) | [下一节：激光雷达障碍物](/cn/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction)

全局规划在已知地图中选择通行路线。局部控制根据当前状态、参考路径和附近观测结果反复选择可执行的速度。本课使用多房间地图和未标注的障碍物，分别研究这两个过程。

## 目标与实验场景

了解 Dijkstra/A*/Theta*、DWA/DWB/MPPI/RPP、代价地图调优和可复现评估。请先完成 6.1。一个准备充分的课时可完成一次全局规划对比和一项局部避障任务；重复参数扫描属于后续工作。

| 方案 | 目的 | 坐标 |
| --- | --- | --- |
| 实测地图 + AMCL | 完整课程工作流程 | 目标约为 `(9,5.7,0)` |
| 显式指定的预构建测试场景 | 复现固定地图算法记录 | `(-4.5,-3)` → `(4.5,2.7)` |

B 部分有意使用该测试场景，不能替代建图和重定位验收。

## A 部分：原理与实现

### 6.2.1 路线、预测与实际轨迹

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_loop.png" alt="Global and local navigation loop" /></div>

*图 6.2-1：路线描述空间路径；控制器预测短期运动并反复执行速度指令。*

路径通常是一个序列：

```math
\mathcal P=\{(x_0,y_0,\theta_0),\ldots,(x_N,y_N,\theta_N)\}.
```

路径不会自动包含时间参数。控制过程寻找有限时域内的速度序列，执行第一步后重新观测。

本课程的全局代价地图包含静态层和膨胀层；局部代价地图还会接收当前障碍物信息。其他系统可能使用观测结果更新全局地图；这种分离方式是本实验的配置。

### 6.2.2 Dijkstra

将可通行栅格表示为边代价非负的图。对相邻节点进行松弛：

```math
g_{new}(v)=\min\{g(v),g(u)+c(u,v)\}.
```

在标准假设下，扩展累计代价最小的节点可得到图代价最短路径，但可能探索无关区域。代价可以结合几何距离和占用惩罚：

```math
c(u,v)=\ell(u,v)+\lambda_c C(v).
```

改变代价模型会改变优化问题；“最短”不一定意味着几何长度最小。

### 6.2.3 A*

```math
f(n)=g(n)+h(n),\qquad h(n)=\sqrt{(x_n-x_g)^2+(y_n-y_g)^2}.
```

在适当的搜索条件下，可采纳的启发函数能够保持最优性；一致性有助于避免不必要的重复扩展。启发函数的单位和尺度必须与边代价模型匹配。

Nav2 Navfn 使用势场传播和路径提取。`use_astar` 会改变传播策略；提取方式的差异可能导致 A* 和 Dijkstra 的路径长度略有不同。它与独立的教学用优先队列实现并不完全相同。

### 6.2.4 Theta*

当后继节点与当前节点的父节点之间存在无碰撞视线时，尝试：

```math
g(s')\leftarrow g(parent(s))+\|parent(s)-s'\|.
```

这减少了栅格方向的限制并支持任意角度路径，但不保证得到精确的连续空间最短路径。可见性检查必须检查线段沿途的栅格和被阻挡的拐角，而不只是端点。

[教学实现](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/j501_navigation/grid_search.py)包含这三种搜索算法、膨胀和对角拐角检查。实际导航使用原生 Nav2 C++ 插件。

### 6.2.5 Hybrid A* 扩展

具有转弯半径约束的车辆可能需要状态 `(x,y,theta)` 和运动学上可行的扩展，例如：

```math
\dot x=v\cos\theta,\quad\dot y=v\sin\theta,\quad\dot\theta=\frac{v}{L}\tan\delta.
```

此处的 Hybrid A* 是一项 Smac 扩展练习，不属于三个经过验证的规划器。差速和全向底盘需要适当的运动模型。

### 6.2.6 DWA 与 Nav2 DWB

以当前速度为中心的概念性动态窗口为：

```math
V_d=[v_k-a_v\Delta t,v_k+a_v\Delta t]\times
[\omega_k-a_\omega\Delta t,\omega_k+a_\omega\Delta t].
```

将其与速度和停车约束取交集，模拟候选轨迹，剔除碰撞轨迹并评分：

```math
x_{k+1}=x_k+v\cos\theta_k\Delta t,\quad
y_{k+1}=y_k+v\sin\theta_k\Delta t,\quad
\theta_{k+1}=\theta_k+\omega\Delta t,\qquad J=\sum_jw_jJ_j.
```

DWB 将轨迹生成和评分器模块化。其具体的可达性和制动行为取决于所配置的组件；并非所有 DWB 配置都能保证相同的动态窗口特性。

本课程使用 `ObstacleFootprint` 和 Rotation Shim 进行初始朝向对齐。DWB 和通用目标检查器均使用 0.18 米的位置容差，以避免完成条件不一致。

### 6.2.7 MPPI

对控制序列施加扰动，模拟每个样本，计算代价并进行加权更新：

```math
\tilde w_i=\exp[-(S_i-S_{min})/\lambda],\qquad
u_k^{new}=u_k+\frac{\sum_i\tilde w_i\epsilon_k^{(i)}}{\sum_i\tilde w_i}.
```

这体现了核心直觉；完整的 MPPI 还包括采样分布、控制代价的细节和约束。执行第一个控制指令，然后向前滚动时域。

基准配置使用 80 个步长，每步约 0.0667 秒，时域约为 5.33 秒，采样 1,000 次并迭代两次。更长的时域和更多样本会增加计算量，可能有助于避障，但不能消除局部极小值。保持模型步长与控制器频率一致。

### 6.2.8 RPP 与 TEB

纯跟踪算法使用机器人坐标系中的前瞻点：

```math
\kappa=2y_L/L_d^2,\qquad\omega=v\kappa.
```

RPP 根据曲率、障碍物代价和碰撞预测调节速度。它可能选择停车而不是寻找侧向绕行路线，此时需要等待或更新全局路线。

TEB 在平滑性、障碍物、时间和运动学目标的约束下，联合优化路径位姿和时间间隔。它仍是一项理论和移植验证练习；此处未提供经过验证的 Nav2 TEB 移植版本。

### 6.2.9 膨胀

内切区域之外的衰减示例如下：

```math
C(d)\approx252\exp[-k(d-r_{inscribed})],\quad
r_{inscribed}\lt d\le r_{inflation}.
```

致命、内切和未知栅格各有独立规则。`inflation_radius` 设置影响范围；增大 `cost_scaling_factor` 会使代价衰减得更快，而不会自动使路径远离障碍物。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/planning_principles.png" alt="Inflation and sampled local motion illustrations" /></div>

*图 6.2-2：基于公式的示意图，并非控制器测量结果。采样曲线省略了完整的机器人轮廓可行性检查。*

## B 部分：可执行对比

### 6.2.10 启动测试场景

停止之前的仿真。在终端 A 中：

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh \
  demo_map:=true lidar:=2d odometry_source:=wheel
```

这会显式加载预构建地图并使用预设初始位姿进行定位。在终端 B 中：

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/office_map.png" alt="Fixture and goals" /></div>

*图 6.2-3：场景约为 12.4 × 10.4 米，栅格大小为 0.05 米。橙色标注表示未在地图中标出的实验障碍物，而非测试场景中被占用的栅格。*

在规划或运动之前，在终端 C 中加载同一工作空间的环境，并开始记录本次试验：

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/planning_mppi_01/bag"
```

使用 [bag 实验指南](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md)归档地图、初始位姿、运行时设置和路径 JSON。每次重启场景或更换控制器后，关闭旧的 bag 并使用新目录。独立运行的 `grid_plan` 没有 ROS 数据源，无需创建空 bag。离线控制输出不能证明实时反馈闭环运行成功。

### 6.2.11 原生全局规划器

```bash
ros2 run j501_navigation global_plan --planner astar \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/astar.json
ros2 run j501_navigation global_plan --planner dijkstra \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/dijkstra.json
ros2 run j501_navigation global_plan --planner theta_star \
  --start -4.5 -3 0 --goal 4.5 2.7 0 --output build/m06_results/theta_star.json
ros2 run j501_navigation benchmark --trials 3
```

`ComputePathToPose` 不会移动底盘。检查 `/plan`、路径点、长度和服务器报告的耗时；仿真时钟计时不能作为 CPU 性能基准。

| 规划器 | Humble 实现 |
| --- | --- |
| A* | `nav2_navfn_planner/NavfnPlanner`，`use_astar=true` |
| Dijkstra | 相同插件，`use_astar=false` |
| Theta* | `nav2_theta_star_planner/ThetaStarPlanner` |

[历史记录](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/nav2_global_planners.json)中，每种方法各进行了三次试验，路径长度分别约为 12.709 米、12.584 米和 12.373 米。这些结果不能确定算法的普遍排名。

### 6.2.12 独立教学搜索

构建并加载环境后，无需运行 ROS 节点或 Gazebo：

```bash
ros2 run j501_navigation grid_plan --algorithm astar --output build/m06_results/grid_astar.json
ros2 run j501_navigation grid_plan --algorithm dijkstra --output build/m06_results/grid_dijkstra.json
ros2 run j501_navigation grid_plan --algorithm theta_star --output build/m06_results/grid_theta.json
```

学习坐标到栅格的转换、膨胀、邻居生成、可见性、优先队列和路径提取。其代价计算和路径提取方式与原生插件不同；请分别比较结果。

### 6.2.13 组合导航

```bash
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 4.5 2.7 0 --output build/m06_results/fixture_navigation.json
```

`NavigateToPose` 选择算法并运行行为树。恢复相同的初始生成位置后，分别使用 DWB 和 RPP 重复试验。仅加载插件并不能证明任务成功；已有 DWB 在拐角处停滞的记录。

在实测地图上，请改用 6.1 节的重定位流程，以及该地图中 `(9,5.7)` 附近的目标点。

### 6.2.14 独立局部避障

将测试场景重置到初始位姿。保存一条直线参考路径，然后添加一个地图中未标注的箱子：

```bash
ros2 run j501_navigation global_plan --planner astar \
  --goal -2 -3 0 --output build/m06_results/local_path.json
ros2 run j501_navigation obstacle
ros2 run j501_navigation local_follow --controller MPPI \
  --path build/m06_results/local_path.json \
  --obstacle -3.3 -3.15 0.35 0.35 --timeout 90 \
  --output build/m06_results/local_mppi.json
ros2 run j501_navigation obstacle --remove
```

`FollowPath` 使用固定参考路径，不进行全局重规划。`--obstacle` 仅向独立评估提供几何信息；感知和控制使用激光雷达。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/planning_results.png" alt="Native global paths and a separate MPPI local task" /></div>

*图 6.2-4：不同任务，并非控制器速度比较。*

[局部任务记录](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/local_mppi_obstacle.json)显示任务成功，实际路径长约 2.596 米，采样得到的最小净空约为 0.148 米。局部障碍物代价峰值为 99，而全局点处为零。这是在起始房间内进行的箱子避障任务，与到达锥桶任务不同。

## C 部分：调参与评估

### 6.2.15 每次更改一个因素

编辑[源参数](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/nav2_params.yaml)，然后重启；`/tmp` 中由启动过程生成的参数文件不是持久配置。

| 因素 | 观察内容 | 权衡 |
| --- | --- | --- |
| 机器人轮廓/填充 | 通道和拐角的通行可行性 | 过小会漏检碰撞；过大会阻塞路线 |
| DWB 速度/预测时域 | 停车、转弯和振荡 | 更长或更快并不总能改善通行效果 |
| MPPI 预测时域/采样数 | 绕行成功率和周期时间 | 计算量增加 |
| 路径对齐权重 | 绕过障碍时的偏离程度 | 权重过高可能使控制陷在受阻路线附近 |
| 膨胀半径/衰减 | 净空和路线形状 | 可能改变走廊选择 |
| 目标容差 | 完成行为 | 不匹配可能导致旋转或超时 |

### 6.2.16 指标

```math
L=\sum_i\|\mathbf p_i-\mathbf p_{i-1}\|,\qquad
S=\sum_i|\mathrm{wrap}(\psi_{i+1}-\psi_i)|.
```

按相同距离间隔重采样后比较角度平滑度。净空计算使用完整的机器人轮廓多边形：

```math
d_{min}=\min_{k,j}\mathrm{dist}(\mathcal F(x_k,y_k,\theta_k),\mathcal O_j).
```

还应报告完成情况、耗时、位置和偏航角误差、恢复次数以及周期时间。离散采样中接触次数为零，并不能证明连续运动过程中没有碰撞。

### 6.2.17 失败也是结果

- [MPPI 对称障碍导致的停滞](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/mppi_initial_symmetric.json)：局部极小值、预测时域或采样问题。
- [DWB 容差不匹配](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_tolerance_timeout.json)：到达检查不一致。
- [DWB 在锥桶前的拐角处停滞](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/failures/dwb_arrival_cone_stagnation.json)：在到达锥桶前失败，并非锥桶检测失败的证据。

选择一个案例，记录触发条件、观察结果、假设和单因素测试，而不是对算法作出无法验证的判断。

### 6.2.18 交付内容与待完成的硬件工作

提交三份同场景全局规划 JSON 记录、一项局部控制任务、参数设置以及代价地图和轨迹图像。实体机器人轮廓和制动校准、狭窄通道测试、动态障碍物测试、最终设置及视频仍待完成。不要填写未经测量的硬件结果。

## 参考资料

- [Navfn](https://github.com/ros-navigation/navigation2/tree/humble/nav2_navfn_planner)
- [Theta*](https://github.com/ros-navigation/navigation2/tree/humble/nav2_theta_star_planner)
- [DWB](https://github.com/ros-navigation/navigation2/tree/humble/nav2_dwb_controller)
- [MPPI](https://github.com/ros-navigation/navigation2/tree/humble/nav2_mppi_controller)
- [RPP](https://github.com/ros-navigation/navigation2/tree/humble/nav2_regulated_pure_pursuit_controller)
- [Nav2 调优](https://docs.nav2.org/rolling/configuration_and_development/tuning_guide/)：以实际的 Humble 配置为参数依据。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
