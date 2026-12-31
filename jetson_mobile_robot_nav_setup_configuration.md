# 6.1 ROS 2 Nav2 Setup and Configuration

URL: https://wiki.seeedstudio.com/jetson_mobile_robot_nav_setup_configuration/

> Experiment code and configurations: [GitHub repository](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main).

[M6 overview](/jetson_mobile_robot_m_localization_navigation_and_path_planning_overview/) | [Next: path planning](/jetson_mobile_robot_global_local_path_planning/)

M3 established sensors, transforms, and continuous odometry; M5 established SLAM. This lesson connects those results to navigation: acquire laser observations, build and save a map, restart, relocalize with AMCL, then let Nav2 plan and control the chassis.

Simulation programs and recorded results are supplied. Physical-robot experiments have not started; their record tables remain explicitly pending.

## Learning Objectives and Prerequisites

- Distinguish SLAM, localization, global planning, and local control.
- Identify the unique publisher of each TF edge and diagnose clock/transform errors.
- Complete mapping, saving, restart, relocalization, and navigation.
- Explain Nav2 lifecycle activation and behavior-tree recovery.
- Keep measured-map and fixture-map target coordinates separate.

| Prerequisite | Reused capability |
| --- | --- |
| [M3.1 LiDAR integration](/jetson_mobile_robot_lidar_integration_point_cloud_preprocessing/) | Point format, range, extrinsics |
| [M3.4 EKF](/jetson_mobile_robot_ekf_state_estimation/) | Wheel/IMU fusion and continuous odometry |
| [M5.1 motion estimation](/jetson_mobile_robot_motion_estimation_vo_vio_lio/) | VO/VIO/LIO, Fast-LIO2 input requirements, continuous odometry |
| [M5.2 complete SLAM](/jetson_mobile_robot_complete_slam_loop_closure_optimization/) | Loop closure, pose graphs, global map optimization |
| [M5.5 map management and navigation interfaces](/jetson_mobile_robot_map_management_relocalization_navigation_interface/) | Reserved handoff chapter, with lesson text pending; this lesson supplies a runnable 2D workflow |

One prepared class hour covers architecture, a mapping/navigation run, and review. Dependency downloads and repeated tuning belong before class or in follow-up work.

## Part A. State Estimation and Navigation

### 6.1.1 Architecture

 ![Sensors, localization, costmaps, and Nav2](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/navigation_architecture.png)

*Figure 6.1-1: course architecture. SLAM and AMCL run in separate phases; only one owns `map → odom` at a time.*

| Component | Role | Implementation |
| --- | --- | --- |
| Local estimation | Continuous pose/velocity | `robot_localization` EKF → `/odom` |
| SLAM | Scan and odometry → observed map | SLAM Toolbox, mapping only |
| Map Server | Saved occupancy → `/map` | `.yaml + .pgm` |
| AMCL | Map/scan/odometry → global localization | Publishes `map → odom` |
| Planner Server | Start/goal/global costmap → path | A*, Dijkstra, Theta* |
| Controller Server | Path/state/local costmap → velocity | MPPI default; DWB and RPP available |
| BT Navigator | Organize planning, tracking, recovery | `NavigateToPose` and behavior tree |
| Lifecycle Manager | Configuration/activation/health | Navigation activates after localization checks |

Nav2 is a navigation framework; Gazebo provides physics. Robot description, sensors, and bridges remain separate integration work. J501 is the computing platform, while this course models a particular differential-drive chassis.

### 6.1.2 Frames and Time

```text
map -- SLAM/AMCL --> odom -- EKF --> base_footprint -- URDF --> base_link --> laser_link
```

With A T B {}^{A}T_B A T B denoting a transform from B into A:

 m a p T b a s e = m a p T o d o m o d o m T b a s e. {}^{map}T_{base}={}^{map}T_{odom}\,{}^{odom}T_{base}. ma p T ba se = ma p T o d o m o d o m T ba se.

Odometry remains locally continuous; map localization may correct accumulated drift. SLAM/AMCL adjusts `map → odom` without redefining the short-term odometry frame.

Sensor points require calibrated extrinsics:

 b a s e p = b a s e R l a s e r l a s e r p + b a s e t l a s e r. {}^{base}\mathbf p={}^{base}R_{laser}\,{}^{laser}\mathbf p+{}^{base}\mathbf t_{laser}. ba se p = ba se R l a ser l a ser p + ba se t l a ser.

An incorrect transform biases every observation. A timestamp mismatch misaligns scans while moving. Check both before tuning SLAM around distorted walls.

### 6.1.3 Wheel/IMU EKF

For differential drive:

 x k + 1 = x k + v k cos ⁡ θ k Δ t, y k + 1 = y k + v k sin ⁡ θ k Δ t, θ k + 1 = θ k + ω k Δ t. x_{k+1}=x_k+v_k\cos\theta_k\Delta t,\quad y_{k+1}=y_k+v_k\sin\theta_k\Delta t,\quad \theta_{k+1}=\theta_k+\omega_k\Delta t. x k + 1 = x k + v k cos θ k Δ t, y k + 1 = y k + v k sin θ k Δ t, θ k + 1 = θ k + ω k Δ t.

Heading error accumulates into position error. Simulated casters and wheel slip can corrupt encoder-only heading too.

The [EKF configuration](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/config/ekf.yaml) fuses forward wheel velocity, zero lateral velocity, and IMU Z angular velocity. It excludes wheel-integrated position/yaw and absolute IMU orientation, avoiding duplicated source information and simulator-world heading initialization.

 P k − = F k P k − 1 F k T + Q k, K k = P k − H k T (H k P k − H k T + R k) − 1. P_k^-=F_kP_{k-1}F_k^T+Q_k,\qquad K_k=P_k^-H_k^T(H_kP_k^-H_k^T+R_k)^{-1}. P k − = F k P k − 1 F k T + Q k, K k = P k − H k T (H k P k − H k T + R k) − 1.

Default `odometry_source:=ekf` makes EKF the sole `odom → base_footprint` publisher. Raw wheel TF stays on unbridged `/wheel/tf`. `odometry_source:=wheel` is an explicit comparison mode.

### 6.1.4 AMCL Relocalization

AMCL approximates pose probability using particles. Odometry propagates samples; scan/map agreement changes their weights:

 x ‾ k (i) ∼ p (x k ∣ x k − 1 (i), u k), w k (i) ∝ p (z k ∣ x ‾ k (i), m) w k − 1 (i). \overline{x}_k^{(i)}\sim p(x_k\mid x_{k-1}^{(i)},u_k),\qquad w_k^{(i)}\propto p(z_k\mid\overline{x}_k^{(i)},m)w_{k-1}^{(i)}. x k (i) ∼ p (x k ∣ x k − 1 (i), u k), w k (i) ∝ p (z k ∣ x k (i), m) w k − 1 (i).

Normalize and resample. **2D Pose Estimate** supplies an approximate seed, not proof of localization success.

The course monitor requires position standard deviation below 0.20 m, yaw standard deviation below 0.30 rad, at least 55% scan-endpoint agreement with occupied cells, fresh observations, and five distinct passing AMCL updates. TF is queried at scan acquisition time. Only then is navigation activated.

These teaching thresholds cannot exclude a wrong low-covariance solution in a symmetric environment. Verify distinctive geometry and observations rather than bypassing checks.

### 6.1.5 Behavior Tree and Lifecycle

Behavior-tree nodes return `SUCCESS`, `FAILURE`, or `RUNNING`. Sequences advance through children; fallbacks select alternatives; recovery nodes organize retries.

The [course tree](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/behavior_trees/navigate.xml) selects planner/controller, periodically computes a path, and follows it. Its `RateController hz="0.5"` limits global replanning to 0.5 Hz, distinct from the 15 Hz controller. Launch replaces the XML template's default controller with the requested one. Recovery includes clearing costmaps, waiting, rotating, and backing up; recovery availability does not guarantee success.

Lifecycle states include `unconfigured`, `inactive`, and `active`. Mapping starts no Nav2 navigation nodes. In navigation mode, unconfigured nodes may be deliberately waiting for relocalization.

## Part B. Simulation Platform

### 6.1.6 Environment and Sensor Boundaries

| Item | Baseline |
| --- | --- |
| OS / ROS | Ubuntu 22.04 / ROS 2 Humble |
| Simulator / navigation | Fortress 6.16.0 / Nav2 1.1.20 in recorded runs |
| Chassis | STEP-derived differential drive; conservative footprint about 0.49 × 0.49 m |
| LiDAR | Fortress `gpu_lidar` , 720 × 32 regular rays, 10 Hz |
| Field of view | 360° horizontal, −7° to 52° vertical |
| Range | Sensor 12 m maximum; processing ROI 10 m |
| Mapping | 3D cloud height slice → LaserScan → SLAM Toolbox |

 ![Actual Gazebo course world](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/gazboo.png)

*Figure 6.1-2: walls, doorways, and shelves require a detour between start and goal.*

Keep this Gazebo interface open to observe physical chassis motion, alongside scans, maps, and paths in RViz2. Use the entity tree to identify walls and shelves. During mapping, watch the map expand as the chassis passes through doorways; during navigation, check that it follows the planned passages. Keep the simulation running because pausing Gazebo stops simulation time.

This is not the full MID-360 simulator. The supplied [Livox plugin](https://github.com/Livox-SDK/livox_laser_simulation/tree/main) targets ROS Melodic / Gazebo 9 and cannot directly load in Fortress. The course approximates its field of view, without native non-repetitive scanning, per-point timing, deskewing, or realistic noise. `/livox/lidar` is `PointCloud2`, not `CustomMsg`.

This lesson reuses the odometry and timing concepts from M5.1 and the mapping and loop-closure principles from M5.2, implementing the runnable 2D route with SLAM Toolbox in Fortress. Migrating M5.1 Fast-LIO2 additionally needs verified point types/timing, IMU synchronization, and extrinsics.

### 6.1.7 Files and Phases

`docs/M06-Localization-Navigation-and-Path-Planning/modules/` contains build/setup helpers, mapping/navigation launch helpers, the chassis description, and the navigation package. That package keeps configuration, algorithm clients, behavior trees, visualization, and validation records.

 ![Mapping and relocalization phase flow](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/images/mapping_workflow.png)

*Figure 6.1-3: saving a map does not change the running launch mode. Stop mapping before localization.*

## Part C. Executable Workflow

With an existing raw-sensor bag, follow [section 0 of the bag lab](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md): pass your bag directory to `ros2 bag play "$BAG"` and run `replay.launch.py mode:=mapping` for offline mapping. No Gazebo or `survey` is needed. Sections 6.1.8–6.1.10 below cover new online acquisition; bag-lab section 5 provides offline map-saving commands. Load the saved map afterward for live simulation/hardware navigation validation.

### 6.1.8 Build and Start Mapping

Stop previous same-domain simulations. Terminal A:

```bash
# Run from your course repository root / 在课程仓库根目录执行
./docs/M06-Localization-Navigation-and-Path-Planning/modules/build.sh
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_mapping.sh
```

Missing dependencies are downloaded/extracted into `build/m06_nav2_deps/` without changing system installation. Initial downloads require network access. Add `headless:=true rviz:=false` for server-only execution.

The mapping world omits the cone; navigation restores it as an obstacle absent from the saved map.

Terminal B:

```bash
# Run from your course repository root / 在课程仓库根目录执行
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
ros2 topic info /livox/lidar
ros2 topic info /wheel/odometry
ros2 topic info /imu/data
ros2 topic info /odom
ros2 topic info /scan
ros2 run tf2_ros tf2_echo odom base_footprint
```

Stop the continuous `tf2_echo` command with Ctrl+C after checking it. Source the workspace in every command terminal.

### Record the Mapping Bag Before Surveying

Follow the [recording lab](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/ROSBAG.md) for input/QoS checks. In a separate terminal C run:

```bash
source docs/M06-Localization-Navigation-and-Path-Planning/modules/setup.bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/mapping_sim_01/bag"
```

Confirm required input subscriptions before running `survey` in B. For hardware choose `real` with the M3 drivers, rather than this simulation launcher.

### 6.1.9 Survey and Loop Closure

```bash
ros2 run j501_navigation survey --output build/m06_results/survey.json
```

The manually chosen 14-waypoint route crosses the doorway, covers the goal region, and returns toward the start. Control uses online SLAM pose and live scans, not a prebuilt map or simulator truth. It is a teaching survey, not autonomous exploration.

Inspect map growth, wall continuity, and loop closure. Unknown gray regions may be occluded or inside objects; do not fill them as free space for appearance. Diagnose IMU, odometry, TF, and acquisition time before changing matching parameters.

### 6.1.10 Save Occupancy and Pose Graph

Keep A running and stop the robot. In B:

```bash
ros2 run j501_navigation save_map --output build/m06_maps/office
```

| Output | Purpose |
| --- | --- |
| `office.pgm` , `office.yaml` | Observed occupancy for Map Server, AMCL, Nav2 |
| `office_posegraph.posegraph` , `.data` | Serialized SLAM state |
| `office.metadata.json` | Simulation frame relationship, evaluation only |

The tool saves live `/map` and requests SLAM serialization; it does not rasterize scene YAML as a substitute for mapping. Copy `build/m06_maps/` outputs to a chosen persistent directory when sharing. Save before stopping SLAM.

After saving, Ctrl+C C and wait for recorder exit, then run `ros2 bag info build/m06_sessions/mapping_sim_01/bag`. Check nonzero odometry/IMU/LiDAR/static-TF input counts and full survey coverage. Archive parameters, map, and pose graph before restarting simulation.

### 6.1.11 Restart and Relocalize

Ctrl+C terminal A, then:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh
```

The default reads `build/m06_maps/office.yaml`; it does not silently replace a missing map. To use another existing measured map:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/run_navigation.sh map:="$PWD/build/m06_maps/ekf/office.yaml"
```

That path exists only on machines where the EKF map was saved. A fresh clone should perform this lesson's mapping workflow.

In C start a new navigation bag and confirm inputs before relocalizing in B:

```bash
./docs/M06-Localization-Navigation-and-Path-Planning/modules/record_bag.sh sim "$PWD/build/m06_sessions/navigation_sim_01/bag"
```

In B:

```bash
ros2 run j501_navigation relocalize --pose 0 0 0 \
  --output build/m06_results/relocalization.json
```

Wait for `"succeeded": true`. RViz **2D Pose Estimate** plus slow rotation is an alternative. `relocalize --global` requests global initialization but does not guarantee convergence.

```bash
ros2 topic echo /localization/metrics --once
ros2 topic echo /localization_ready --once
ros2 lifecycle get /bt_navigator
```

Navigation should become `active`. Do not activate it manually to bypass failed localization.

### 6.1.12 Navigate and Export a Figure

```bash
ros2 run j501_navigation global_plan --planner astar --goal 9 5.7 0
ros2 run j501_navigation navigate --planner astar --controller MPPI \
  --goal 9 5.7 0 --output build/m06_results/mapped_navigation.json
```

The first-scan map goal is approximately `(9,5.7)`, versus `(4.5,2.7)` in the fixture. Their relationship is:

 p w o r l d = R (θ 0) p m a p + t 0. \mathbf p_{world}=R(\theta_0)\mathbf p_{map}+\mathbf t_0. p w or l d = R (θ 0) p ma p + t 0.

The survey starts near world translation `(-4.5,-3)`. Changed first-scan pose or orientation requires selecting goals again in RViz.

The default algorithm view shows green initial reference, blue localized trajectory, and LiDAR points/boxes. After navigation, keep A running:

```bash
ros2 service call /algorithm_view/save std_srvs/srv/Trigger '{}'
```

Outputs are `build/m06_results/algorithm_view.png` and `.json`. The trace is estimated localization; points/boxes are one timestamped detection frame.

After navigation, stop motion, save the figure, then close/inspect C’s `navigation_sim_01/bag`. Submit both bag-info reports and settings. The shared lab’s `replay.launch.py` recomputes EKF, detection, and SLAM from raw mapping inputs without Gazebo.

## Part D. Results and Troubleshooting

### 6.1.13 Read the Evidence

 ![Encoder-only and EKF measured maps](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/mapping_drift_comparison.png)

*Figure 6.1-4: separate measured runs. EKF improved the turn prior and reduced slanted/duplicated walls.*

The [EKF mapping record](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/environment.json) reports p95 occupied-cell distance to known scene surfaces decreasing from about 0.400 m to 0.075 m. This offline, one-way metric does not measure unknown-area completeness or full-time pose accuracy. Scene geometry never feeds SLAM or EKF.

 ![Recorded mapping-to-navigation workflow](https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/assets/lidar_workflow.png)

*Figure 6.1-5: an earlier recorded pipeline run. Different map/configuration versions must retain their own measurements.*

The [EKF relocalization](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/relocalization.json) and [navigation](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/blob/main/docs/M06-Localization-Navigation-and-Path-Planning/modules/j501_navigation/validation/ekf_mapping/navigation.json) records provide status, errors, and sampled clearance. Zero contact samples are not a continuous safety proof or hardware acceptance.

### 6.1.14 Troubleshooting

| Symptom | First check | Response |
| --- | --- | --- |
| No navigator, SLAM present | Still in mapping mode? | Save, stop mapping, start navigation |
| Navigator unconfigured | AMCL seed/checks | Relocalize and inspect metrics |
| `actual_trajectory_map: null` | Evaluation metadata/mode | Not evidence of valid localization |
| Slanted or duplicated walls | IMU, odometry, TF, timestamps | Restore EKF baseline and remap |
| Goal outside map | Fixture/measured coordinates mixed | Select goal in current map |
| New map not loaded | Absolute map path and save time | Restart with explicit `map:=` |
| Blue trace absent | New launch/localization/motion | Inspect `/lab/estimated_path` |

### 6.1.15 Exercises and Pending Hardware

Draw the TF tree with unique publishers; inspect planner state before localization; save your own map/configuration; compare two seeds; test three reachable goals and record measured outcomes or “not tested.” Explain each error metric's frame and limits.

| Hardware record | Status |
| --- | --- |
| Chassis driver, LiDAR, extrinsics | Pending calibration |
| Wheel/IMU covariance and EKF | Pending acquisition |
| Site map and relocalization | Pending mapping |
| Trajectory, stopping, endpoint error | Pending low-speed tests |
| Photos, video, and failures | Add after experiments |

On hardware, disable simulation time, reuse M3 inputs, avoid duplicate TF, and calibrate footprint, speed, braking distance, and command timeout before navigation.

## References

- [Nav2 concepts](https://docs.nav2.org/rolling/getting_started/navigation_concepts/): check Humble compatibility.
- [Nav2 Humble bringup](https://github.com/ros-navigation/navigation2/tree/humble/nav2_bringup)
- [SLAM Toolbox](https://github.com/SteveMacenski/slam_toolbox)
- [robot_localization](https://docs.ros.org/en/humble/p/robot_localization/)
- [Livox simulation requirements](https://github.com/Livox-SDK/livox_laser_simulation/tree/main)

---

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
