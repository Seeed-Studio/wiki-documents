---
title: "M03 Perception Layer: LiDAR and Multi-Sensor Fusion"
description: "Mobile robot full-stack course: M03 Perception Layer: LiDAR and Multi-Sensor Fusion"
keywords:
  - reComputer
  - Jetson
  - Robotics
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_m_lidar_and_multi_sensor_fusion_overview
last_update:
  date: 12/24/2026
  author: Youjiang
---

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

# M03 Perception Layer: LiDAR and Multi-Sensor Fusion

This module targets the reComputer Robotics J501 with Ubuntu 22.04 and ROS 2 Humble, and uses four lessons to close the basic loop from sensor data acquisition to robot state estimation.

## Chapters

1. [3.1 LiDAR Integration and Point Cloud Preprocessing](3.1_LiDAR_Integration_and_Point_Cloud_Preprocessing.md)
2. [3.2 Integrating IMU, GPS, and CAN-FD Sensors](3.2_IMU_GNSS_and_CAN-FD_Integration.md)
3. [3.3 Multi-Sensor Time Synchronization and Spatial Alignment](3.3_Multi-Sensor_Time_Synchronization_and_Spatial_Alignment.md)
4. [3.4 Sensor Fusion: Introduction to EKF and State Estimation](3.4_EKF_and_State_Estimation.md)

## Learning Outcomes

After completing this module, you should be able to:

- identify and validate `LaserScan`, `PointCloud2`, `Imu`, `NavSatFix` and `Odometry` data in ROS 2;
- crop, downsample, remove outliers from and transform point clouds;
- connect IMU, GNSS/GPS and CAN-FD sensors, and judge whether data quality meets fusion requirements;
- establish a unified time base and TF tree, and identify timestamp and extrinsic errors;
- configure the EKF of `robot_localization` for a two-dimensional mobile robot, fusing wheel odometry and IMU;
- understand the roles of the `map`, `odom` and `base_link` frames when GNSS takes part in global localization.

> This module first builds a stable, diagnosable sensor data pipeline. LiDAR/visual SLAM and mapping algorithms are covered in M5.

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
