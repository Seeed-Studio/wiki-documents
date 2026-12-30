---
title: "Jetson 原生 NVlabs FoundationPose：从 RGB-D 到 6D 位姿估计"
description: "移动机器人全栈课程：4.5 原生 NVlabs FoundationPose：从 RGB-D 到 6D 位姿"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_native_foundationpose_d_pose
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 4.5 原生 NVlabs FoundationPose：从 RGB-D 到 6D 位姿

## 本章目标

### 课程代码入口

从克隆的课程源码中运行本章代码；将外部 FoundationPose 检出目录指向你自己的路径：

```bash
export M4_CODE_ROOT="$HOME/mobile-robot-full-stack-course/docs/M04-AI-Vision-And-Edge-Acceleration/code"
export FOUNDATIONPOSE_DIR="$HOME/third_party/FoundationPose"
export PYTHON=python3
cd "$M4_CODE_ROOT"
./scripts/setup_workspace.sh
```

本章直接使用 NVlabs/PyTorch FoundationPose，将 RGB-D 图像、相机内参、实例掩码和已知物体的 CAD 网格转换为该物体在相机坐标系中的 6D 位姿。课程保留了 `bev_pose` ROS 2 封装，同时提供了更易复现的独立 MVP，让你在连接 ROS 话题之前先了解算法。

完成本章后，你应该能够：

- 使用平移、旋转、齐次矩阵和四元数解释 6D 位姿。
- 描述 RGB、深度、CameraInfo、实例掩码和 CAD 网格的作用。
- 区分 FoundationPose 的首帧 `register` 初始化和后续的 `track_one` 跟踪。
- 在 Jetson 上准备 NVlabs 检出代码、权重、CUDA 扩展和 Mustard 示例数据。
- 运行最小 MVP，并查看其 `report.json` 和首尾帧位姿图像。
- 了解 `bev_pose` 如何将模型结果发布为 `PoseStamped`、`Detection3DArray` 和 TF。

## 1. 6D 位姿基础

刚体的 6D 位姿由三维平移和三维旋转组成：

```text
t = (x, y, z)
R = 3×3 rotation matrix
T_cam_obj = [[R, t], [0, 0, 0, 1]]
```

物体坐标系中的点 `p_obj` 经过位姿变换后，在相机坐标系中的位置为：

```text
p_cam = R · p_obj + t
```

ROS 2 通常使用 `geometry_msgs/Pose` 表示位姿，其中旋转以 `x,y,z,w` 顺序存储为四元数。四元数应为有限值且经过归一化；`q` 和 `-q` 表示相同的旋转。位姿消息的 `header.frame_id` 同样重要：相机坐标系中的位置必须通过 TF 和标定后的相机外参进行变换，才能用于机器人底座或机械臂规划。

### 边界框、语义掩码和实例掩码

| 输入 | 表示的内容 | 在 FoundationPose 中的作用 |
| --- | --- | --- |
| 边界框 | 目标在图像中的矩形区域 | 提供搜索区域或初始化提示 |
| 语义掩码 | 每个像素所属的类别 | 描述道路、墙壁或桌子等类别 |
| 实例掩码 | 属于某个特定物体的像素 | 提取目标深度，并作为 `register` 的 `ob_mask` |

第 4.3 章的道路语义掩码不能直接用作路由器或瓶子的实例掩码。目标实例掩码应仅覆盖一个物体，并且必须与 RGB 和深度图具有相同的分辨率和对齐方式。

### RGB、深度和 CameraInfo 的作用

- RGB 提供纹理和外观信息，用于比较观测图像与渲染模型。
- 深度提供每个像素的距离，使二维区域能够重建为三维点。
- `CameraInfo.K` 提供焦距和主点，定义像素如何反投影到相机坐标系。
- CAD 网格提供物体几何形状、表面法线、物理尺度和可渲染模型。

没有深度信息，就很难从单个二维区域确定尺度和距离。没有内参，就无法将深度像素正确变换到相机坐标系。没有实例掩码，背景和相邻物体就会干扰配准。

## 2. FoundationPose 算法

FoundationPose 在结合几何方法与学习方法的流程中融合物体模型和当前观测。论文讨论了基于模型和无模型两种输入方式：基于模型的方式使用已知的 CAD 模型或网格，而无模型方式可以从参考图像构建物体表示。课程 MVP 采用基于模型的方式，并使用预先准备的 `textured_simple.obj` 网格。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration/images/foundationpose_paper_pipeline.png" alt="FoundationPose paper Figure 2: pose hypotheses, refinement, scoring, and tracking" /></div>

*图：FoundationPose 的统一估计与跟踪流程。来源：[FoundationPose 论文，arXiv 2312.08344](https://arxiv.org/abs/2312.08344)，图 2。首帧从全局候选位姿开始；后续帧从上一帧位姿开始。*

### 首帧 `register`

`register` 接收：

```text
RGB + aligned depth + camera K + object instance mask + mesh
```

核心步骤如下：

1. 根据实例掩码和深度估计目标的大致三维中心。
2. 根据二十面体球上采样的视点和平面内旋转生成位姿假设。
3. 使用精化网络比较渲染模型与真实 RGB-D 观测，并迭代更新平移和旋转。
4. 使用评分网络对候选位姿排序，选出当前帧的结果。

因此，边界框只是二维提示；最终输出是包含以米为单位的距离、尺度和朝向的 `T_cam_obj`。

### 后续 `track_one`

跟踪不再从完整的全局位姿网格开始，而是以上一帧的位姿作为热启动，并专注于局部更新。首帧配准通常会评估更多候选位姿并执行更多精化迭代，而后续跟踪所需的计算量较少。课程脚本分别记录 `register_ms` 和 `track_ms`，以免将两个阶段混为一个帧率指标。

可以在 [NVlabs `estimater.py`](https://github.com/NVlabs/FoundationPose/blob/main/estimater.py) 和[官方 `run_demo.py`](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py) 中查看官方接口：

```python
pose = est.register(K=K, rgb=rgb, depth=depth, ob_mask=mask, iteration=5)
pose = est.track_one(rgb=rgb, depth=depth, K=K, iteration=2)
```

### 常见误差来源

- 对称物体在多个旋转角度下可能呈现相似的外观。
- 遮挡或包含背景的掩码会降低候选位姿排序的可靠性。
- RGB 与深度未对齐、深度单位错误或 CameraInfo 不匹配会造成系统性的三维偏移。
- 如果 CAD 网格的单位或朝向与真实物体不一致，位姿方向可能看似合理，但距离和尺度仍会整体出错。

## 3. Jetson MVP 环境

课程目标设备是 Seeed reComputer Robotics J501，配备 Jetson AGX Orin 32 GB，运行 JetPack 6.2.1 / L4T R36.4.4、CUDA 12.6 和 Python 3.10。NVlabs 检出代码固定在课程验证过的提交版本：

```text
a1b694b83e633c2cb6115b9063d940a687759392
```

MVP 使用以下目录结构：

```text
$FOUNDATIONPOSE_DIR/
├── demo_data/mustard0/
├── weights/2023-10-28-18-33-37/model_best.pth
├── weights/2024-01-11-20-02-45/model_best.pth
└── mycpp/build/mycpp*.so
```

精化网络和评分网络分别加载各自的 `config.yml` 和 `model_best.pth` 文件。`mycpp` 对候选位姿进行聚类，`nvdiffrast` 执行 GPU 光栅化，PyTorch 运行网络和张量计算。

## 4. 运行最小 MVP

课程脚本位于 `code/scripts/m4/`。在 Jetson 上从 M4 模块根目录运行以下命令：

```bash
cd "$M4_CODE_ROOT"

# Compatibility entry point; forwards to the MVP runner
bash scripts/m4/phase0_foundationpose_verify.sh --frames 8

# Recommended entry point
bash scripts/m4/run_m4_5_native_mvp.sh --frames 8
```

脚本默认使用 NVlabs 官方录制的 Mustard 序列。它先执行一次 `register`，然后多次调用 `track_one`。输出目录如下：

```text
output/m4/m45_native_mvp/
├── report.json
├── pose_0000.txt
├── pose_0001.txt
├── ...
├── frame_0000_pose.png
├── frame_0007_pose.png
└── debug/
```

`report.json` 中的重要字段如下：

| 字段 | 含义 |
| --- | --- |
| `register_ms` | 首帧全局位姿初始化时间 |
| `track_ms` | 逐帧跟踪延迟值 |
| `track_fps` | 仅根据平均跟踪延迟计算的参考帧率 |
| `first_pose` / `last_pose` | 首帧和末帧的 4×4 相机到物体变换矩阵 |

MVP 将算法生命周期及其结果记录在一条可复现的流程中：先观察配准如何选择候选位姿，再了解跟踪如何沿用上一帧的结果。

### Jetson 上的 Mustard 运行结果

在运行 JetPack 6.2.1 和 CUDA 12.6 的 J501 / AGX Orin 32 GB 上，对官方 `mustard0` RGB-D 序列运行了 8 帧，结果如下：

| 项目 | 实测结果 |
| --- | --- |
| 首帧 `register` | 11050.90 毫秒 |
| 后续 `track_one` | 89.37–237.11 毫秒/帧，平均约 120.43 毫秒/帧 |
| 跟踪参考帧率换算 | 8.30 帧/秒，仅反映该跟踪阶段的平均延迟 |
| 输出 | 8 个元素均为有限值的 4×4 位姿矩阵、`report.json` 和带标注的首尾帧图像 |

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_register.png" alt="Mustard first-frame register result" /></div>

*图：官方 Mustard 序列首帧的配准结果。来源：NVlabs FoundationPose `demo_data/mustard0`，由 Jetson 上的课程脚本生成。*

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose/images/m45_native_mustard_tracking.png" alt="Mustard subsequent tracking result" /></div>

*图：同一序列第 8 帧的跟踪结果。首帧配准延迟和后续跟踪延迟应分别看待；8.30 FPS 不能被理解为完整的实时 RGB-D 相机帧率。*

脚本默认导出 `PYTHONNOUSERSITE=1`，以防止用户站点目录中的 NumPy 覆盖 conda 环境中的版本。在 JetPack 6.2.1 上，CUDA 12.6 和当前 PyTorch wheel 提供的 3×3 矩阵求逆符号有所不同，因此运行脚本对 FoundationPose 使用的相机和裁剪 3×3 矩阵采用本地解析求逆兼容方案；上游 FoundationPose 检出代码保持不变。

## 5. CAD 网格与尺度

本课程的实际目标模型来自 GL.iNet GL-SFT1200 Opal CAD 模型。源 STEP 文件使用毫米作为单位。预处理脚本将网格缩放为米，并在 `object.yaml` 中记录其来源和尺寸。运行时不需要 CAD 内核；它会加载已经三角化的 OBJ 或 `.npz` 文件。

```bash
python3 scripts/m4/step_to_foundationpose_mesh.py models/m4/pose
bash scripts/m4/preprocess_mesh.sh
```

至少检查以下属性：

1. 顶点和法线数组的形状均为 `(N,3)`。
2. 面索引均在顶点数组的有效范围内。
3. 包围盒尺寸与实物尺寸的数量级一致。
4. 网格中的天线、端口和外壳轴线与实物的坐标系一致。

## 6. `bev_pose` ROS 2 封装

独立运行的最小可行产品用于验证原生 FoundationPose 能否接收 RGB-D 数据并返回位姿。ROS 2 封装则解决如何将其接入移动机器人感知图的问题。其主要节点关系如下：

```text
RGB ───────────────┐
aligned depth ─────┼─> foundationpose_node ─> PoseStamped
CameraInfo ────────┤                         ├─> Detection3DArray
object instance mask┘                         └─> camera_front → object TF
```

### 话题约定

| 方向 | 话题 | 类型 |
| --- | --- | --- |
| 输入 | `/perception/cameras/front/image` | `sensor_msgs/Image` |
| 输入 | `/perception/cameras/front/depth` | `sensor_msgs/Image`，以米为单位的深度 |
| 输入 | `/perception/cameras/front/camera_info` | `sensor_msgs/CameraInfo` |
| 输入 | `/perception/object_mask` | `sensor_msgs/Image`，单对象二值掩码 |
| 输出 | `/perception/object_pose` | `geometry_msgs/PoseStamped` |
| 输出 | `/perception/object_poses_3d` | `vision_msgs/Detection3DArray` |
| 输出 | `/tf` | `camera_front → object` |

`foundationpose_engine.py` 将生命周期划分为 `load_object_model`、`register` 和 `track`。`foundationpose_node.py` 负责消息同步、图像转换、内参提取和位姿发布。这样可以分别测试算法、输入验证和 ROS 通信，而不必将所有功能都放在一个回调中。

## 7. 应用

| 场景 | 所需输入 | 位姿的作用 |
| --- | --- | --- |
| 机器人抓取 | RGB-D、目标实例掩码、CAD 网格、手眼标定 | 将 `T_cam_obj` 转换为 `T_base_obj` 并生成抓取位姿 |
| 移动机器人 | 对齐后的深度、CameraInfo、目标网格 | 确定目标距离、朝向及其与机器人底座的空间关系 |
| AR/MR 叠加 | RGB、相机内参、目标网格 | 在实物上叠加坐标轴或虚拟模型 |
| 库存管理与检测 | 目标实例掩码、参考网格、持续跟踪 | 检测物体是否存在、位姿变化和视角覆盖情况 |

这四种应用都依赖同一条处理链：正确的 RGB-D 数据、可靠的实例掩码、尺度正确的模型以及坐标标定。相机坐标系下的位姿不能绕过 TF 直接供机器人底座使用。

## 8. 思考题与延伸阅读

1. 为什么首帧需要使用二十面体球位姿假设，而后续跟踪可以使用上一帧的结果？
2. 如果将以米为单位的深度误认为以毫米为单位，平移向量会发生什么变化？
3. 为什么语义分割图不能直接替代单对象实例掩码？
4. 在 `T_base_obj = T_base_cam · T_cam_obj` 中，哪个变换来自标定，哪个来自 FoundationPose？

参考资料：

- [FoundationPose 论文，arXiv 2312.08344](https://arxiv.org/abs/2312.08344)
- [NVlabs FoundationPose](https://github.com/NVlabs/FoundationPose)
- [Isaac ROS FoundationPose](https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_pose_estimation)
- [FoundationPose 官方 `run_demo.py`](https://github.com/NVlabs/FoundationPose/blob/main/run_demo.py)

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时拥有尽可能顺畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
