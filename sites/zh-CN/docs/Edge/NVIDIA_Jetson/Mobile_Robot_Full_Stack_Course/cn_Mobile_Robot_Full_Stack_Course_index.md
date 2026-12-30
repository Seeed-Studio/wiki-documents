---
title: "NVIDIA Jetson 移动机器人全栈开发课程"
description: "移动机器人全栈课程：基于 reComputer J501 构建移动机器人，涵盖传感器、AI 感知、SLAM、Nav2、视觉语言导航和操作"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/25/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/cn/jetson_mobile_robot_course_overview/
updatedAt: '2026-12-15'
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

<div align="center">

# 移动机器人全栈开发实战
</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/banner-en.png" alt="The J501 dual-arm robot with cameras, LiDAR, SLAM, Nav2, VLN and active vision" /></div>

## 机器人展示

| `SIM` **[VLN 沙发搜索](/jetson_mobile_robot_navigation_prediction_closed_loop_control)** | `REAL` **[SO-101 抓取与放置](/jetson_mobile_robot_so101_pick_and_place)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[激光雷达建图](/jetson_mobile_robot_nav_setup_configuration)** | `REAL` **[云台跟踪](/jetson_mobile_robot_gimbal_motor_control_active_target)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[立体匹配](/jetson_mobile_robot_camera_calibration)** | `REAL` **[环视](/jetson_mobile_robot_multi_camera_bev_stitching)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[J501 组装](#机器人更新)** | `REAL` **[视觉引导倒车](/jetson_mobile_robot_vision_guided_reverse_parking)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## 项目概述

使用 **reComputer J501 和 ROS 2** 构建移动机器人。首先连接摄像头和激光雷达传感器，然后让机器人在移动过程中识别物体并为房间建图。

在仿真中，选择地图上的目的地，观察机器人如何绕过障碍物到达那里。然后尝试只给它一条指令：“找到冰箱。”这一次，机器人会在行进过程中利用摄像头选择路线。

## 入门指南

本课程包含 **10 个模块**。无需等到机器人组装完成，即可开始学习。

- **还没有机器人？** 打开一段[已录制的导航过程](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md)。模型提出了五条路径，但控制器只接受了前四条。对比摄像头画面和路径检查结果，了解它为何拒绝第五条路径。

- **在电脑上尝试导航。** 按照[第 6.1 课](/jetson_mobile_robot_nav_setup_configuration)，在 Ubuntu 22.04 上使用 ROS 2 Humble 在 Gazebo Fortress 中为房间建图。保存地图，重新启动仿真，看看机器人能否在地图上确定自己的位置。

- **刚拿到 J501？** [安装 JetPack](/jetson_mobile_robot_system_flashing_basic_configuration)并[运行第一个 ROS 2 节点](/jetson_mobile_robot_getting_started_ros_humble)。如果底盘已组装完成，请使用 [SDK 指南](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md)检查接线和 CAN 接口。然后在不转动车轮的情况下[读取电机状态](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py)。

- **用自然语言给机器人下达任务。** 了解 [LightNav 如何利用摄像头图像和指令选择路线](/jetson_mobile_robot_semantic_grounding_learned_vln)。按照[实验指南](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md)设置模型权重和场景，然后在[第 7.3 课的仿真](/jetson_mobile_robot_navigation_prediction_closed_loop_control)中尝试“找到冰箱”。

## 课程亮点

| 主题 | 动手实践 |
| --- | --- |
| **摄像头时序** | 在四个鱼眼视图中读取同一个时钟，检查摄像头是否同步。 |
| **边缘 AI** | 在 Jetson 上使用 TensorRT 运行 YOLO，并通过跟踪 ID 跟踪每个检测到的物体。 |
| **建图** | 返回起点，观察回环闭合如何修正地图。 |
| **导航** | 在机器人路径上放置一个地图中未标记的锥桶，比较 DWB 和 MPPI。 |
| **语言** | 追踪 LightNav 如何根据摄像头画面和指令预测一组路径点。 |
| **执行控制** | 将图像误差转换为水平和俯仰控制指令，使移动目标重新回到画面中心。 |

## 课程路线图

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/roadmap-en.png" alt="Course roadmap: M9 covers pick and place, M10 covers mobile manipulation and reverse parking" /></div>

如果你是移动机器人领域的新手，请从 M1 开始，沿实线箭头学习。

**完成 M4 后，你可以直接进入 M7 的“找到冰箱”仿真实验。** M6 涵盖导航和避障。你可以在学习 M7 之前学习 M6，也可以在实验结束后再回来学习。这就是从 M6 指向 M7 的虚线箭头的含义。

## 课程模块

**33 节课均提供中英文入口。** 点击课程编号即可打开相应指南。第 1.3 课链接至 Jetson 入门课程，介绍工具安装。

| 模块 | 学习成果与课程 | 状态 |
| --- | --- | --- |
| **[M1 · Jetson 配置](/jetson_mobile_robot_hardware_platform_overview)** | 配置 JetPack 并运行 ROS 2 节点。[1.1 硬件](/jetson_mobile_robot_hardware_platform_overview) · [1.2 烧录](/jetson_mobile_robot_system_flashing_basic_configuration) · [1.3 工具](/jetson_mobile_robot_installation_common_tools) · [1.4 ROS 2 节点](/jetson_mobile_robot_getting_started_ros_humble) | 已就绪 |
| **[M2 · 摄像头系统](/jetson_mobile_robot_m_fundamentals_of_vision_systems_overview)** | 同步摄像头并拼接鸟瞰图。[2.1 GMSL2](/jetson_mobile_robot_gmsl_automotive_grade_multi_camera) · [2.2 深度](/jetson_mobile_robot_depth_cameras_d_visual_perception) · [2.3 标定](/jetson_mobile_robot_camera_calibration) · [2.4 BEV 拼接](/jetson_mobile_robot_multi_camera_bev_stitching) | 已就绪 |
| **[M3 · 传感器融合](/jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview)** | 融合激光雷达、IMU 和车轮数据。[3.1 点云](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing) · [3.2 IMU 和 CAN-FD](/jetson_mobile_robot_imu_gnss_can_fd_integration) · [3.3 对齐](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial) · [3.4 EKF](/jetson_mobile_robot_ekf_state_estimation) | 已就绪 |
| **[M4 · AI 视觉](/jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview)** | 部署检测、跟踪和分割模型。[4.1 YOLO 和 TensorRT](/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment) · [4.2 跟踪](/jetson_mobile_robot_multi_object_tracking) · [4.3 像素掩码](/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis) · [4.4 Isaac ROS 位姿](/jetson_mobile_robot_isaac_ros_foundationpose_acceleration) · [4.5 原生 6D 位姿](/jetson_mobile_robot_native_foundationpose_d_pose) | 已就绪 |
| **[M5 · 3D 建图与 SLAM](/jetson_mobile_robot_m_d_reconstruction_and_slam_overview)** | 利用回环闭合修正漂移并构建 3D 地图。[5.1 里程计](/jetson_mobile_robot_motion_estimation_vo_vio_lio) · [5.2 回环闭合](/jetson_mobile_robot_complete_slam_loop_closure_optimization) · [5.3 3D 几何](/jetson_mobile_robot_d_geometric_mapping_point_cloud) · [5.4 语义地图](/jetson_mobile_robot_semantic_mapping_geometry_scene_understanding) · [5.5 地图复用](/jetson_mobile_robot_map_management_relocalization_navigation_interface) | 已就绪 |
| **[M6 · 导航](/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)** | 使用 Nav2 建图、定位和避障。[6.1 Nav2 配置](/jetson_mobile_robot_nav_setup_configuration) · [6.2 路径规划](/jetson_mobile_robot_global_local_path_planning) · [6.3 动态障碍物](/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) · [6.4 多机器人协作](/jetson_mobile_robot_multi_robot_collaboration_formation_navigation) | 已就绪 |
| **[M7 · 视觉语言导航](/jetson_mobile_robot_vision_language_navigation_overview)** | 在 MuJoCo 中运行 LightNav 控制闭环。[7.1 VLN 基础](/jetson_mobile_robot_vln_fundamentals) · [7.2 LightNav](/jetson_mobile_robot_semantic_grounding_learned_vln) · [7.3 闭环控制](/jetson_mobile_robot_navigation_prediction_closed_loop_control) | 已就绪 |
| **[M8 · 主动视觉](/jetson_mobile_robot_m_ptz_and_active_vision_overview)** | 利用图像误差控制云台。[8.1 云台跟踪](/jetson_mobile_robot_gimbal_motor_control_active_target) · 8.2 云台与底盘控制（进行中） | 已就绪 |
| **[M9 · 机械臂](/jetson_mobile_robot_m_robot_arms_overview)** | 根据深度确定抓取点并检查夹爪的可达范围。[9.1 SO-101 抓取与放置](/jetson_mobile_robot_so101_pick_and_place) | 已就绪 |
| **[M10 · 综合项目](/jetson_mobile_robot_m_integrated_projects_overview)** | [10.1 移动操作](/jetson_mobile_robot_mobile_manipulation_so101) · [10.2 视觉引导倒车入位](/jetson_mobile_robot_vision_guided_reverse_parking) | 已就绪 |

## 核心硬件

根据实验选择设备。M6 在仿真中运行，第 8.1 课无需移动底盘，底盘组装无需机械臂。

| 部件 | 课程配置 |
| --- | --- |
| 计算 | 搭载 Jetson AGX Orin、JetPack 6.2 和 ROS 2 Humble 的 reComputer Robotics J5012 |
| 视觉 | 从一个摄像头开始。根据所选实验选择 CSI、GMSL2 或 RGB-D 摄像头。 |
| 定位 | LiDAR、IMU 和轮式里程计，户外作业还需 GNSS。 |
| 驱动 | DM-H65 差速驱动和云台。两个 SO-101 机械臂为可选配置。 |
| 接口 | 传感器使用 CAN-FD、UART 或以太网。底盘驱动器使用经典 CAN。 |
| 电源 | 底盘电池以及适合各设备的电源。检查每个设备的额定输入参数。 |

### 底盘物料清单

以下价格为源文档中的参考价格，不包括运费、税费、进口关税和价格波动。

#### 机械和电气组件

| 组件 | 型号 / 规格 | 数量 | 参考单价 | 参考总价 | 购买链接 |
| --- | --- | ---: | ---: | ---: | --- |
| 轮毂电机（含驱动器） | DM-H65 | 2 | 102.00 美元 | 204.00 美元 | [淘宝](https://item.taobao.com/item.htm?id=1002963236796) |
| 万向轮 | 2 英寸 | 4 | 1.25 美元 | 5.00 美元 | [淘宝](https://item.taobao.com/item.htm?id=983591596145) |
| 直线光轴导轨 | 10 × 100 mm | 4 | 1.65 美元 | 6.60 美元 | [天猫](https://detail.tmall.com/item.htm?id=1059125228704&skuId=6265384679529) |
| SCS 箱式直线轴承座 | 10 mm | 4 | 1.20 美元 | 4.80 美元 | [天猫](https://detail.tmall.com/item.htm?id=768281961318&skuId=5270283392468) |
| 压缩弹簧 | 1 × 12 × 90 mm | 4 | 0.80 美元 | 3.20 美元 | [天猫](https://detail.tmall.com/item.htm?id=681532707350&skuId=5054730067587) |
| 锂电池 | 48 V，20 Ah | 1 | 45.00 美元 | 45.00 美元 | [淘宝](https://item.taobao.com/item.htm?id=742408712433) |
| 螺丝螺母套装 | M5 × 8 | 50 | -- | 3.69 元人民币 | [天猫](https://detail.tmall.com/item.htm?id=733911022247) |
| 螺丝螺母套装 | M5 × 16 | 20 | -- | 3.42 元人民币 | [天猫](https://detail.tmall.com/item.htm?id=670156781468) |

**参考小计：269.60 美元 + 7.11 元人民币**

#### 铝型材和连接件

源文档仅提供以下参考总价，未提供各项单价。

| 组件 | 长度 | 数量 | 参考总价 | 购买链接 |
| --- | ---: | ---: | ---: | --- |
| 欧标 20 系列银色阳极氧化铝型材 | 450 mm | 8 | 50.00 元人民币 | [淘宝](https://item.taobao.com/item.htm?id=758268175413) |
| 欧标 20 系列银色阳极氧化铝型材 | 490 mm | 4 | 27.00 元人民币 | [淘宝](https://item.taobao.com/item.htm?id=758268175413) |
| 欧标 20 系列银色阳极氧化铝型材 | 116 mm | 8 | 13.00 元人民币 | [淘宝](https://item.taobao.com/item.htm?id=758268175413) |
| 欧标 20 系列角码 | 未指定 | 50 | 35.00 元人民币 | [淘宝](https://item.taobao.com/item.htm?id=758268175413) |

**参考小计：125.00 元人民币**

> 注意：这些费用仅供参考。实际采购成本取决于购买时的价格、运费和适用税费。

#### 底盘布局

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/chassis-cad.jpg" alt="Chassis CAD with front and side views on the left and top view on the right" /></div>

底盘采用 20 系列铝型材和角码。两侧各由一个 DM-H65 轮毂电机驱动。机器人通过改变车轮速度转向。四个万向轮支撑车架，48 V 电池为底盘供电。

<a id="robot-updates"></a>

### 机器人更新

| 双臂仿真模型 | 侧视图 |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-assembly.png" alt="VLN model with cameras, LiDAR and two SO-101 arms" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-side.png" alt="Side view of the upper deck and folded arms" /> |

**硬件。** 底盘移动至目标物体可触及的范围内，然后由两个 SO-101 机械臂中的一个将其放入托盘。倒车时，机器人使用四个鱼眼摄像头拼接的画面对准停靠位。[了解这两个项目](/jetson_mobile_robot_m_integrated_projects_overview)。

### DM-H65 底盘 Python SDK

Python SDK 使用 SocketCAN 实现差速驱动，包含命令行诊断工具、WebUI 和 ROS 2 速度桥接。请根据实际接线配置示例中的 CAN 接口。WebUI 和 ROS 2 速度控制不能同时使用。

[安装](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) · [只读示例](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) · [Python API](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/PYTHON_API.md) · [ROS 2 桥接](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/ROS2.md)


## 安全注意事项

> 硬件通电前，请检查电源、接线和急停装置。清空车轮和机械臂整个运动范围内的障碍物。新策略应先在仿真中测试，再在有人监督的情况下低速测试。未经验证的策略不得在人群附近使用。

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
