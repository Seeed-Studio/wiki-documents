---
title: "M6 Decision Layer: Localization, Navigation, and Path Planning"
description: "Mobile robot full-stack course: M6 Decision Layer: Localization, Navigation, and Path Planning (4 Class Hours)"
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_localization_navigation_and_path_planning_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M6 Decision Layer: Localization, Navigation, and Path Planning

M3 supplies sensors and continuous odometry; M5 establishes maps; M6 uses them for navigation decisions. Follow **start source → record rosbag → LiDAR mapping → saving → relocalization → global planning → obstacle detection/local avoidance → multi-robot foundations** with the course chassis simulation, then prepare for later J501 hardware work.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png" alt="Navigation architecture" /></div>

*Figure M6-1: sensing, estimation, localization, planning, and control have distinct interfaces and acceptance criteria.*

## Lessons and Objectives

| Lesson | Principles | Practice/deliverables |
| --- | --- | --- |
| [6.1 Nav2 setup](6.1_Nav2_Setup_and_Configuration.md) | TF, EKF, AMCL, lifecycle, behavior trees | Live mapping, saving/reload, relocalization-gated navigation |
| [6.2 Planning algorithms](6.2_Global_and_Local_Path_Planning.md) | Dijkstra/A*/Theta*, DWB/MPPI/RPP, costmaps | Fixed-scene comparison, isolated local control, failures |
| [6.3 Obstacles and prediction](6.3_Dynamic_Obstacle_Avoidance_and_Pedestrian_Prediction.md) | Ground RANSAC, clustering, tracking/prediction theory | Detected points/boxes and trajectory visualization; prediction extensions |
| [6.4 Multi-robot foundations](6.4_Multi-Robot_Collaboration_and_Formation_Navigation.md) | DDS, namespaces/TF, Leader-Follower, failure handling | Communication and offline goal geometry; dual-robot integration pending |

One prepared hour per lesson. Downloads, repeated tuning, full prediction evaluation, and hardware work belong before/after class. All four lesson texts contain principles, formulas, illustrations, instructions, and evaluation criteria without presenting planned integration as a measured result.

## Prerequisites and Environment

- [M1.4 ROS 2](../M01-Platform-and-Dev-Environment/1.4_Getting_Started_with_ROS2_Humble.md): nodes/topics/actions/launch.
- [M3.1 LiDAR](../M03-LiDAR-and-Multi-Sensor-Fusion/3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md): point formats/extrinsics.
- [M3.4 EKF](../M03-LiDAR-and-Multi-Sensor-Fusion/3.4_EKF_and_State_Estimation.md): wheel/IMU fusion.
- [M5.1 motion estimation](../M05-3D-Reconstruction-and-SLAM/5.1_Motion_Estimation_VO_VIO_LIO.md): VO/VIO/LIO, Fast-LIO2, and odometry; Fast-LIO2 is not running here.
- [M5.2 complete SLAM](../M05-3D-Reconstruction-and-SLAM/5.2_Complete_SLAM_Loop_Closure_and_Optimization.md): loop closure, pose graphs, and global optimization.
- [M5.5 map management and navigation interfaces](../M05-3D-Reconstruction-and-SLAM/5.5_Map_Management_Relocalization_and_Navigation_Interface.md): reserved course handoff chapter, with lesson text pending; this module supplies the runnable 2D workflow.
- [M4.2 tracking](../M04-AI-Vision-And-Edge-Acceleration/4.2_Multi-Object_Tracking.md): optional visual/multi-object extensions.

| Item | Course baseline |
| --- | --- |
| OS/ROS | Ubuntu 22.04 / Humble |
| Simulation | Fortress 6.16.0 / STEP-derived differential chassis |
| Navigation | Nav2 1.1.20 recorded environment; AMCL + MPPI baseline |
| Odometry | `robot_localization`, forward encoder velocity and IMU yaw rate |
| LiDAR | Regular-ray 3D sensor approximating MID-360 FOV, not native Livox scanning |
| Maps | Live SLAM observations; prebuilt fixture only for explicit comparisons |
| Hardware | Development PC for simulation; J501/chassis/LiDAR later, two sets for formation |

ROS 2 is not a physics simulator. The course uses Fortress and `ros_gz_bridge`; Classic example commands are not drop-in replacements. Real Livox CustomMsg/per-point timing/Fast-LIO require separate adaptation.

## Simulation Interface and What to Observe

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png" alt="J501 chassis, multi-room Gazebo world, and entity tree" /></div>

*Figure M6-2: the actual Gazebo interface. The 3D viewport shows the chassis, walls, doorways, and shelves; the Entity Tree lists scene entities. This screenshot uses the navigation world. Mapping uses the same static layout without the cone added for later avoidance.*

After starting the workflow below, use these views together:

| View | What to observe | Experiment |
| --- | --- | --- |
| Gazebo, shown above | Physical chassis motion, doorways, obstacles, and contacts; check walls and shelves in the entity tree | 6.1 mapping survey, 6.2 room detours, 6.3 cone avoidance |
| RViz2 | `/map`, scans, TF, global path, local costmap, and cluster boxes | Align sensing and planning output with the physical scene |
| Exported algorithm figure | Initial reference path, estimated trace, and one timestamped detection frame | Save comparisons and inspect failures |

Keep the Gazebo simulation running: pausing stops `/clock` and prevents mapping/navigation from progressing normally. Check that a visible object also produces the expected scan and costmap response in RViz. The 3D world itself is not the SLAM map.

## Shared Prerequisite: Record First

Follow the [rosbag lab](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) for simulated and physical inputs: inspect sources, record before motion, inspect after stopping, then replay. Use separate mapping/navigation bags. The lab provides clock/QoS settings and separate raw-input and recorded-output replay commands. Historical figures and validation JSON do not include original bags; preserve them with future captures.

**Already have a recorded bag?** Follow the [two-terminal commands in section 0](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md). A starts `replay.launch.py`; B sets `BAG="/your/data/path/bag"`, then runs `ros2 bag info "$BAG"` and `ros2 bag play "$BAG"` with the input allowlist. Supply the directory containing `metadata.yaml` and all data segments. `replay.launch.py` has no `bag:=` argument. Offline mapping/detection can use existing inputs directly; live navigation uses the resulting saved map.

## Main Workflow

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png" alt="Mapping-to-navigation phases" /></div>

*Figure M6-3: saving does not automatically stop SLAM or start AMCL.*

Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

First start recording in a separate terminal C; wait for input subscriptions before surveying in B:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
ros2 run j501_navigation save_map --output build/m06_maps/office
```

First Ctrl+C C to close/inspect the mapping bag, then stop A and start navigation:

```bash
# C
ros2 bag info build/m06_sessions/mapping_sim_01/bag
# A: Ctrl+C, then
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

After navigation starts, record a new bag in C and confirm inputs before relocalization/navigation in B:

```bash
# C
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

In B:

```bash
ros2 run j501_navigation relocalize --pose 0 0 0
# Wait for succeeded=true before navigation
ros2 run j501_navigation navigate --planner astar --controller MPPI --goal 9 5.7 0
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

See 6.1 for checks, frames, and troubleshooting. `build/m06_maps/` is local output; fresh clones must survey. An existing local EKF map can be selected with `map:="$PWD/build/m06_maps/ekf/office.yaml"`. Fixture goal `(4.5,2.7)` differs from measured-map `(9,5.7)`.

After navigation, stop motion and export results, then Ctrl+C C and run `ros2 bag info build/m06_sessions/navigation_sim_01/bag`.

## Shared Interfaces

| Interface | Ownership |
| --- | --- |
| `/wheel/odometry`, `/imu/data` | Simulated inputs; replace with M3 hardware drivers |
| `/odom`, `odom → base_footprint` | EKF, unique TF publisher |
| `/livox/lidar` | PointCloud2; name does not imply native MID-360 simulation |
| `/scan` | Height projection for SLAM/AMCL/clearing |
| `/perception/obstacles` | Non-ground points that mark the local costmap |
| `/perception/boxes`, `/perception/detections` | Geometry, not persistent IDs or semantic classes |
| `/map`, `map → odom` | SLAM during mapping; Map Server/AMCL afterward |
| `/cmd_vel` | Controller-to-drive Twist in this Humble baseline |
| `/clock` | Simulation time; hardware uses system time |

## Evidence and Remaining Work

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/algorithm_view.png" alt="Measured trajectory and LiDAR cluster output" /></div>

*Figure M6-4: estimated trace plus one timestamped detection frame, with an orthographic 3D-cluster projection.*

Programs, configurations, and independent records are in the [navigation package](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/README.md) and [validation directory](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation). Different scenarios/configuration versions must be assessed separately, not combined into a universal performance ranking.

Pending: native MID-360/Fast-LIO adaptation, multi-frame tracking, two-second prediction, predictive control, online multi-robot coordination, and physical experiments. Lessons 6.3/6.4 provide theory/interfaces/exercises while leaving results pending.

Hardware tables await measured models, extrinsics, covariance, site, speed, traces, photos, videos, and failures. Simulated mass/friction/suspension remain estimates. Submit maps/graphs, versions/settings, localization, planning/control records, detector figures, and failure analysis. Mark unperformed hardware work accordingly.

The [image directory](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/images/README.md) includes editable draw.io sources, SVG/PNG illustrations, and regeneration code; measured screenshots remain in the companion package.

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
