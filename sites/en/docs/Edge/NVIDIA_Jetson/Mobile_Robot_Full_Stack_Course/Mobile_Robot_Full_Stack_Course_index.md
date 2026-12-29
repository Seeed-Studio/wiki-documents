---
title: "NVIDIA Jetson Mobile Robot Full-Stack Development Course"
description: "Mobile robot full-stack course: build a mobile robot from sensors and AI perception to SLAM, Nav2, vision-language navigation and manipulation on reComputer J501"
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_course_overview
last_update:
  date: 12/25/2026
  author: Youjiang
createdAt: '2026-12-11'
url: https://wiki.seeedstudio.com/jetson_mobile_robot_course_overview/
updatedAt: '2026-12-15'
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

<div align="center">

# Mobile Robot Full-Stack Development in Practice
</div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/banner-en.png" alt="The J501 dual-arm robot with cameras, LiDAR, SLAM, Nav2, VLN and active vision" /></div>

## Robot Showcase

| `SIM` **[VLN sofa search](/jetson_mobile_robot_navigation_prediction_closed_loop_control)** | `REAL` **[SO-101 pick and place](/jetson_mobile_robot_so101_pick_and_place)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[LiDAR mapping](/jetson_mobile_robot_nav_setup_configuration)** | `REAL` **[Gimbal tracking](/jetson_mobile_robot_gimbal_motor_control_active_target)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[Stereo matching](/jetson_mobile_robot_camera_calibration)** | `REAL` **[Surround view](/jetson_mobile_robot_multi_camera_bev_stitching)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[J501 assembly](#robot-updates)** | `REAL` **[Vision-guided reversing](/jetson_mobile_robot_vision_guided_reverse_parking)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## Project Overview

Build a mobile robot with **reComputer J501 and ROS 2**. Start by connecting a camera and a LiDAR sensor. Then teach the robot to recognize objects and map a room as it moves.

In simulation, pick a destination on the map and watch the robot navigate around obstacles to get there. Then try giving it just one instruction, "Find the refrigerator." This time, the robot uses its camera to choose a route as it goes.

## Getting Started

The course has **10 modules**. You can get started before you finish building the robot.

- **No robot yet?** Open a [recorded navigation run](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md). The model proposed five paths, but the controller accepted only the first four. Compare the camera frames and path checks to see why it rejected the fifth.

- **Try navigation on your computer.** Follow [lesson 6.1](/jetson_mobile_robot_nav_setup_configuration) to map a room in Gazebo Fortress using ROS 2 Humble on Ubuntu 22.04. Save the map, restart the simulation and see if the robot can find its position on the map.

- **Just got a J501?** [Install JetPack](/jetson_mobile_robot_system_flashing_basic_configuration) and [run your first ROS 2 node](/jetson_mobile_robot_getting_started_ros_humble). If the chassis is assembled, use the [SDK guide](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) to check the wiring and CAN interface. Then [read the motor status](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) without turning the wheels.

- **Give the robot a task in plain language.** See [how LightNav uses camera images and instructions to choose a route](/jetson_mobile_robot_semantic_grounding_learned_vln). Follow the [lab guide](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) to set up the model weights and scene, then try "Find the refrigerator" in the [lesson 7.3 simulation](/jetson_mobile_robot_navigation_prediction_closed_loop_control).

## Course Highlights

| Topic | Try it yourself |
| --- | --- |
| **Camera timing** | Read one clock in four fisheye views to check that the cameras agree. |
| **Edge AI** | Run YOLO with TensorRT on Jetson and follow each detected object by its track ID. |
| **Mapping** | Return to the starting point and see how loop closure corrects a map. |
| **Navigation** | Put an unmapped cone in the robot's path and compare DWB with MPPI. |
| **Language** | Trace a LightNav prediction from a camera frame and an instruction to a set of waypoints. |
| **Actuation** | Turn image error into pan and tilt commands that bring a moving target back to center. |

## Course Roadmap

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/course/roadmap-en.png" alt="Course roadmap: M9 covers pick and place, M10 covers mobile manipulation and reverse parking" /></div>

If you're new to mobile robotics, start with M1 and follow the solid arrows.

**After M4, you can go straight to the "Find the refrigerator" simulation in M7.** M6 covers navigation and obstacle avoidance. You can take it before M7 or come back to it after the experiment. That's what the dashed arrow from M6 to M7 means.

## Course Modules

**33 lessons have English and Chinese entry points.** Open a lesson number for its guide. Lesson 1.3 points to the Jetson introductory course for tool installation.

| Module | Outcomes and lessons | Status |
| --- | --- | --- |
| **[M1 · Jetson setup](/jetson_mobile_robot_hardware_platform_overview)** | Set up JetPack and run a ROS 2 node. [1.1 Hardware](/jetson_mobile_robot_hardware_platform_overview) · [1.2 Flashing](/jetson_mobile_robot_system_flashing_basic_configuration) · [1.3 Tools](/jetson_mobile_robot_installation_common_tools) · [1.4 ROS 2 nodes](/jetson_mobile_robot_getting_started_ros_humble) | Ready |
| **[M2 · Camera systems](/jetson_mobile_robot_m_fundamentals_of_vision_systems_overview)** | Synchronize cameras and stitch a bird's-eye view. [2.1 GMSL2](/jetson_mobile_robot_gmsl_automotive_grade_multi_camera) · [2.2 Depth](/jetson_mobile_robot_depth_cameras_d_visual_perception) · [2.3 Calibration](/jetson_mobile_robot_camera_calibration) · [2.4 BEV stitching](/jetson_mobile_robot_multi_camera_bev_stitching) | Ready |
| **[M3 · Sensor fusion](/jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview)** | Combine LiDAR, IMU and wheel data. [3.1 Point clouds](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing) · [3.2 IMU and CAN-FD](/jetson_mobile_robot_imu_gnss_can_fd_integration) · [3.3 Alignment](/jetson_mobile_robot_multi_sensor_time_synchronization_spatial) · [3.4 EKF](/jetson_mobile_robot_ekf_state_estimation) | Ready |
| **[M4 · AI vision](/jetson_mobile_robot_m_ai_vision_and_edge_acceleration_overview)** | Deploy detection, tracking and segmentation models. [4.1 YOLO and TensorRT](/jetson_mobile_robot_yolo_object_detection_tensorrt_deployment) · [4.2 Tracking](/jetson_mobile_robot_multi_object_tracking) · [4.3 Pixel masks](/jetson_mobile_robot_semantic_segmentation_drivable_area_analysis) · [4.4 Isaac ROS pose](/jetson_mobile_robot_isaac_ros_foundationpose_acceleration) · [4.5 Native 6D pose](/jetson_mobile_robot_native_foundationpose_d_pose) | Ready |
| **[M5 · 3D mapping and SLAM](/jetson_mobile_robot_m_d_reconstruction_and_slam_overview)** | Correct drift with loop closure and build a 3D map. [5.1 Odometry](/jetson_mobile_robot_motion_estimation_vo_vio_lio) · [5.2 Loop closure](/jetson_mobile_robot_complete_slam_loop_closure_optimization) · [5.3 3D geometry](/jetson_mobile_robot_d_geometric_mapping_point_cloud) · [5.4 Semantic maps](/jetson_mobile_robot_semantic_mapping_geometry_scene_understanding) · [5.5 Map reuse](/jetson_mobile_robot_map_management_relocalization_navigation_interface) | Ready |
| **[M6 · Navigation](/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview)** | Map, localize and avoid obstacles with Nav2. [6.1 Nav2 setup](/jetson_mobile_robot_nav_setup_configuration) · [6.2 Path planning](/jetson_mobile_robot_global_local_path_planning) · [6.3 Dynamic obstacles](/jetson_mobile_robot_dynamic_obstacle_avoidance_pedestrian_prediction) · [6.4 Multi-robot teams](/jetson_mobile_robot_multi_robot_collaboration_formation_navigation) | Ready |
| **[M7 · Vision-language navigation](/jetson_mobile_robot_vision_language_navigation_overview)** | Run a LightNav control loop in MuJoCo. [7.1 VLN basics](/jetson_mobile_robot_vln_fundamentals) · [7.2 LightNav](/jetson_mobile_robot_semantic_grounding_learned_vln) · [7.3 Closed-loop control](/jetson_mobile_robot_navigation_prediction_closed_loop_control) | Ready |
| **[M8 · Active vision](/jetson_mobile_robot_m_ptz_and_active_vision_overview)** | Use image error to steer the gimbal. [8.1 Gimbal tracking](/jetson_mobile_robot_gimbal_motor_control_active_target) · 8.2 Gimbal and base control (in progress) | Ready |
| **[M9 · Robot arms](/jetson_mobile_robot_m_robot_arms_overview)** | Locate a grasp point from depth and check gripper reach. [9.1 SO-101 pick and place](/jetson_mobile_robot_so101_pick_and_place) | Ready |
| **[M10 · Capstone projects](/jetson_mobile_robot_m_integrated_projects_overview)** | [10.1 Mobile manipulation](/jetson_mobile_robot_mobile_manipulation_so101) · [10.2 Vision-guided reverse parking](/jetson_mobile_robot_vision_guided_reverse_parking) | Ready |

## Core Hardware

Choose equipment by lab. M6 runs in simulation, lesson 8.1 works without a mobile base, and chassis assembly works without arms.

| Part | Course setup |
| --- | --- |
| Compute | reComputer Robotics J5012 with Jetson AGX Orin, JetPack 6.2 and ROS 2 Humble |
| Vision | Start with one camera. Choose CSI, GMSL2 or RGB-D for the selected lab. |
| Localization | LiDAR, IMU and wheel odometry, with GNSS for outdoor work. |
| Actuation | DM-H65 differential drive and a pan-tilt unit. The two SO-101 arms are optional. |
| Interfaces | CAN-FD, UART or Ethernet for sensors. The chassis driver uses Classic CAN. |
| Power | Chassis battery and suitable power supplies for each device. Check each input rating. |

### Chassis BOM

The following prices are reference prices from the source document. They exclude shipping, taxes, import duties, and price fluctuations.

#### Mechanical and Electrical Components

| Component | Model / Specification | Quantity | Reference Unit Price | Reference Total | Purchase Link |
| --- | --- | ---: | ---: | ---: | --- |
| Hub motor (with driver) | DM-H65 | 2 | USD 102.00 | USD 204.00 | [Taobao](https://item.taobao.com/item.htm?id=1002963236796) |
| Caster wheel | 2 in | 4 | USD 1.25 | USD 5.00 | [Taobao](https://item.taobao.com/item.htm?id=983591596145) |
| Linear shaft guide rail | 10 × 100 mm | 4 | USD 1.65 | USD 6.60 | [Tmall](https://detail.tmall.com/item.htm?id=1059125228704&skuId=6265384679529) |
| SCS box-type linear bearing block | 10 mm | 4 | USD 1.20 | USD 4.80 | [Tmall](https://detail.tmall.com/item.htm?id=768281961318&skuId=5270283392468) |
| Compression spring | 1 × 12 × 90 mm | 4 | USD 0.80 | USD 3.20 | [Tmall](https://detail.tmall.com/item.htm?id=681532707350&skuId=5054730067587) |
| Lithium battery | 48 V, 20 Ah | 1 | USD 45.00 | USD 45.00 | [Taobao](https://item.taobao.com/item.htm?id=742408712433) |
| Screw and nut set | M5 × 8 | 50 | -- | CNY 3.69 | [Tmall](https://detail.tmall.com/item.htm?id=733911022247) |
| Screw and nut set | M5 × 16 | 20 | -- | CNY 3.42 | [Tmall](https://detail.tmall.com/item.htm?id=670156781468) |

**Reference subtotal: USD 269.60 + CNY 7.11**

#### Aluminum Extrusions and Connectors

The source document provides only the following reference totals, not individual unit prices.

| Component | Length | Quantity | Reference Total | Purchase Link |
| --- | ---: | ---: | ---: | --- |
| European-standard 20-series silver anodized aluminum extrusion | 450 mm | 8 | CNY 50.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| European-standard 20-series silver anodized aluminum extrusion | 490 mm | 4 | CNY 27.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| European-standard 20-series silver anodized aluminum extrusion | 116 mm | 8 | CNY 13.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |
| European-standard 20-series corner bracket | Not specified | 50 | CNY 35.00 | [Taobao](https://item.taobao.com/item.htm?id=758268175413) |

**Reference subtotal: CNY 125.00**

> Note: These costs are for reference only. Actual procurement costs depend on purchase-time prices, shipping, and applicable taxes.

#### Chassis Layout

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/chassis-cad.jpg" alt="Chassis CAD with front and side views on the left and top view on the right" /></div>

The chassis uses 20-series aluminum profiles and corner brackets. A DM-H65 hub motor drives each side. The robot turns by varying the wheel speeds. Four casters support the frame, and a 48 V battery powers the base.

<a id="robot-updates"></a>

### Robot Updates

| Dual-arm simulation model | Side view |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-assembly.png" alt="VLN model with cameras, LiDAR and two SO-101 arms" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/hardware/vln-side.png" alt="Side view of the upper deck and folded arms" /> |

**Hardware.** The base moves within reach of the target, then one of the two SO-101 arms places it in the tray. For reversing, the robot uses a stitched view from four fisheye cameras to line up with the bay. [Explore both projects](/jetson_mobile_robot_m_integrated_projects_overview).

### DM-H65 Chassis Python SDK

The Python SDK uses SocketCAN for differential drive. It includes CLI diagnostics, a WebUI and a ROS 2 velocity bridge. Match the example's CAN interface to your wiring. WebUI and ROS 2 velocity control are mutually exclusive.

[Installation](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) · [Read-only example](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) · [Python API](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/PYTHON_API.md) · [ROS 2 bridge](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/docs/ROS2.md)


## Safety Notes

> Before powering hardware, check power, wiring and the emergency stop. Clear the full range of wheel and arm motion. Test new policies in simulation first, then at low speed under supervision. Keep unverified policies away from crowds.

---

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
