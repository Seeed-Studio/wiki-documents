---
title: "Mobile Robot Full-Stack Development in Practice"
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

| `SIM` **[VLN sofa search](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md)** | `REAL` **[SO-101 pick and place](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md)** |
| :---: | :---: |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/01-vln-sofa.webp" alt="A simulated robot crosses the doorway and approaches the white sofa. Sped up." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M09-Robot-Arms/07-so101-grasp.gif" alt="One SO-101 arm lifts a toy banana over the fence and places it in the tray." /> |
| `REAL` **[LiDAR mapping](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md)** | `REAL` **[Gimbal tracking](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/03-lidar-mapping.webp" alt="The occupancy grid updates as the robot drives between desks." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/04-gimbal-tracking.webp" alt="A pan-tilt camera tracks a moving banana. The inset shows the detection box." /> |
| `REPLAY` **[Stereo matching](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md)** | `REAL` **[Surround view](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/05-stereo-matches.webp" alt="Two detectors match 13 and 28 shared corners on the same pair of front camera images." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/06-surround-view.webp" alt="A person passes a parked robot. Two stitching versions use the same four camera feeds." /> |
| `3D` **[J501 assembly](#robot-updates)** | `REAL` **[Vision-guided reversing](M10-Integrated-Projects/10.2_Vision_Based_Parking.md)** |
| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/assets/showcase/02-j501-assembly.webp" alt="The J501, chassis, battery, sensors and two optional SO-101 arms come together." /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M10-Integrated-Projects/08-visual-parking.gif" alt="Supervised reversing next to a BEV replay from a separate run." /> |

## Project Overview

Build a mobile robot with **reComputer J501 and ROS 2**. Start by connecting a camera and a LiDAR sensor. Then teach the robot to recognize objects and map a room as it moves.

In simulation, pick a destination on the map and watch the robot navigate around obstacles to get there. Then try giving it just one instruction, "Find the refrigerator." This time, the robot uses its camera to choose a route as it goes.

## Getting Started

The course has **10 modules**. You can get started before you finish building the robot.

- **No robot yet?** Open a [recorded navigation run](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/code/evidence/README.md). The model proposed five paths, but the controller accepted only the first four. Compare the camera frames and path checks to see why it rejected the fifth.

- **Try navigation on your computer.** Follow [lesson 6.1](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) to map a room in Gazebo Fortress using ROS 2 Humble on Ubuntu 22.04. Save the map, restart the simulation and see if the robot can find its position on the map.

- **Just got a J501?** [Install JetPack](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) and [run your first ROS 2 node](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md). If the chassis is assembled, use the [SDK guide](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/README_EN.md) to check the wiring and CAN interface. Then [read the motor status](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/hardware/robot_drivers/examples/read_status.py) without turning the wheels.

- **Give the robot a task in plain language.** See [how LightNav uses camera images and instructions to choose a route](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md). Follow the [lab guide](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control/LAB_GUIDE.md) to set up the model weights and scene, then try "Find the refrigerator" in the [lesson 7.3 simulation](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md).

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
| **[M1 · Jetson setup](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md)** | Set up JetPack and run a ROS 2 node. [1.1 Hardware](M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview.md) · [1.2 Flashing](M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration.md) · [1.3 Tools](M01-Platform-and-Dev-Environment/1.3_Installation_of_Common_Tools.md) · [1.4 ROS 2 nodes](M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md) | Ready |
| **[M2 · Camera systems](M02-Fundamentals-of-Vision-Systems/M02-Fundamentals-of-Vision-Systems_index.md)** | Synchronize cameras and stitch a bird's-eye view. [2.1 GMSL2](M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration.md) · [2.2 Depth](M02-Fundamentals-of-Vision-Systems/2.2_Depth_Cameras_and_3D_Visual_Perception.md) · [2.3 Calibration](M02-Fundamentals-of-Vision-Systems/2.3_Camera_Calibration.md) · [2.4 BEV stitching](M02-Fundamentals-of-Vision-Systems/2.4_Multi-Camera_BEV_Stitching.md) | Ready |
| **[M3 · Sensor fusion](M03-LiDAR-and-Multi-Sensor-Fusion/M03-LiDAR-and-Multi-Sensor-Fusion_index.md)** | Combine LiDAR, IMU and wheel data. [3.1 Point clouds](M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md) · [3.2 IMU and CAN-FD](M03-LiDAR-and-Multi-Sensor-Fusion/3.2_IMU_GNSS_and_CAN-FD_Integration.md) · [3.3 Alignment](M03-LiDAR-and-Multi-Sensor-Fusion/3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment.md) · [3.4 EKF](M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md) | Ready |
| **[M4 · AI vision](M04-AI-Vision-And-Edge-Acceleration/M04-AI-Vision-And-Edge-Acceleration_index.md)** | Deploy detection, tracking and segmentation models. [4.1 YOLO and TensorRT](M04-AI-Vision-And-Edge-Acceleration/4.1_YOLO_Object_Detection_and_TensorRT_Deployment.md) · [4.2 Tracking](M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md) · [4.3 Pixel masks](M04-AI-Vision-And-Edge-Acceleration/4.3_Semantic_Segmentation_and_Drivable_Area_Analysis.md) · [4.4 Isaac ROS pose](M04-AI-Vision-And-Edge-Acceleration/4.4_Isaac_ROS_FoundationPose_and_Acceleration.md) · [4.5 Native 6D pose](M04-AI-Vision-And-Edge-Acceleration/4.5_Native_FoundationPose_6D_Pose.md) | Ready |
| **[M5 · 3D mapping and SLAM](M05-3D-Reconstruction-and-SLAM/M05-3D-Reconstruction-and-SLAM_index.md)** | Correct drift with loop closure and build a 3D map. [5.1 Odometry](M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md) · [5.2 Loop closure](M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md) · [5.3 3D geometry](M05-3D-Reconstruction-and-SLAM/5.3_3D_Geometric_Mapping_Point_Cloud_to_Dense_Reconstruction.md) · [5.4 Semantic maps](M05-3D-Reconstruction-and-SLAM/5.4_Semantic_Mapping_From_Geometry_to_Scene_Understanding.md) · [5.5 Map reuse](M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md) | Ready |
| **[M6 · Navigation](M06-Localization-Navigation-and-Path-Planning/M06-Localization-Navigation-and-Path-Planning_index.md)** | Map, localize and avoid obstacles with Nav2. [6.1 Nav2 setup](M06-Localization-Navigation-and-Path-Planning/6.1_Nav2_Setup_and_Configuration.md) · [6.2 Path planning](M06-Localization-Navigation-and-Path-Planning/6.2_Global_and_Local_Path_Planning.md) · [6.3 Dynamic obstacles](M06-Localization-Navigation-and-Path-Planning/6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) · [6.4 Multi-robot teams](M06-Localization-Navigation-and-Path-Planning/6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | Ready |
| **[M7 · Vision-language navigation](M07-Vision-Language-Navigation/M07-Vision-Language-Navigation_index.md)** | Run a LightNav control loop in MuJoCo. [7.1 VLN basics](M07-Vision-Language-Navigation/7.1_VLN_Fundamentals.md) · [7.2 LightNav](M07-Vision-Language-Navigation/7.2_Semantic_Grounding_and_Learned_VLN.md) · [7.3 Closed-loop control](M07-Vision-Language-Navigation/7.3_From_Navigation_Prediction_to_Closed_Loop_Control.md) | Ready |
| **[M8 · Active vision](M08-PTZ-and-Active-Vision/M08-PTZ-and-Active-Vision_index.md)** | Use image error to steer the gimbal. [8.1 Gimbal tracking](M08-PTZ-and-Active-Vision/8.1_Gimbal_Motor_Control_and_Active_Target_Tracking.md) · 8.2 Gimbal and base control (in progress) | Ready |
| **[M9 · Robot arms](M09-Robot-Arms/M09-Robot-Arms_index.md)** | Locate a grasp point from depth and check gripper reach. [9.1 SO-101 pick and place](M09-Robot-Arms/9.1_SO101_Pick_and_Place.md) | Ready |
| **[M10 · Capstone projects](M10-Integrated-Projects/M10-Integrated-Projects_index.md)** | [10.1 Mobile manipulation](M10-Integrated-Projects/10.1_Mobile_Manipulation.md) · [10.2 Vision-guided reverse parking](M10-Integrated-Projects/10.2_Vision_Based_Parking.md) | Ready |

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

**Hardware.** The base moves within reach of the target, then one of the two SO-101 arms places it in the tray. For reversing, the robot uses a stitched view from four fisheye cameras to line up with the bay. [Explore both projects](M10-Integrated-Projects/M10-Integrated-Projects_index.md).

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
