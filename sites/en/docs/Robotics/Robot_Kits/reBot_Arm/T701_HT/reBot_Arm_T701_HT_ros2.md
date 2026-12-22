---
title: reBot Arm T701 HT ROS 2 SDK
sidebar_label: ROS 2 SDK
toc_max_heading_level: 2
description: Install the T701-HT ROS 2 SDK on Ubuntu 22.04 with ROS 2 Humble, use RViz2 and kinematic simulation or hardware examples, and control the arms through topics, services, and a trajectory action.
keywords:
  - reBot
  - T701 HT
  - ROS 2
  - Humble
  - RViz2
  - QP IK
slug: /rebot_t701_ht_ros2
image: https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-27'
url: https://wiki.seeedstudio.com/rebot_t701_ht_ros2/
updatedAt: '2026-12-22'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT ROS 2 SDK

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

The T701-HT ROS 2 SDK provides joint control, multipoint trajectories, QP inverse kinematics, gripper control, homing, and damping brake. Start with RViz2 and the examples without connecting a robot, then switch to hardware and send commands from your own ROS 2 nodes.

This guide uses the V2 models and HighTorque 6.1.1 interface in the [T701 ROS 2 SDK](https://github.com/Welt-liu/T701_ROS2_SDK). See the [English README](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) for the full reference. After cloning, open each terminal in the **T701_ROS2_SDK root directory** containing `start.sh`.

:::note[Install separately from the Python SDK]

This chapter uses system Python 3.10 and the SDK's `.venv`; you do not need to activate the `t701-ht` Conda environment from the Quick Start. Run only one SDK against a communication board at a time. The existing [Pinocchio](https://wiki.seeedstudio.com/rebot_t701_ht_pinocchio/) and [VR Teleoperation](https://wiki.seeedstudio.com/rebot_t701_ht_vr/) pages describe Python SDK examples. This ROS 2 package does not include a VR input receiver, MoveIt, a `ros2_control` plugin, or Gazebo physics simulation.

:::

<section className="section-card">

## Install and Build

### Install system dependencies

| Environment item | Requirement |
| --- | --- |
| Operating system | Ubuntu 22.04 |
| ROS version | ROS 2 Humble |
| Python | System Python 3.10 with the SDK's `.venv` |
| Processor architecture | Linux x86_64 or ARM64 |
| Model and numerical libraries | Pinocchio and FCL from apt, plus NumPy 1.x; required for both simulation and hardware |

Configure the ROS repository using the [official ROS 2 Humble installation instructions](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html), then install the dependencies:

```bash
sudo apt update
sudo apt install python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Pinocchio and FCL provide kinematics, gravity computation, and mesh collision checks. Both simulation and hardware need them. Use the apt model libraries and NumPy 1.x described here rather than reusing the Python SDK's Conda environment.

### Get the SDK

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
```

### Create the environment and build

```bash
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

`build.sh` and `start.sh` load ROS 2 Humble and this workspace. After the initial setup, use `start.sh` for daily operation. Recreate `.venv` and rebuild after moving the directory or copying it to another computer. Simulation does not need the motor SDK; see the **Connect hardware** tab below for its installation.

</section>

<section className="section-card">

## Choose a Run Mode

| Comparison | Simulation `sim` | Hardware `real` |
| --- | --- | --- |
| Robot connection | No robot or communication board needed | Power the robot and connect the communication board |
| Motor SDK | Not required | Install the wheel for your computer's architecture |
| Motion enabled at startup | Enabled automatically | Disabled by default; check feedback before enabling |
| Default communication domain | `20` | `21` |

Open two terminals: **keep the driver running in terminal A and run examples in terminal B**. Both terminals must be in the SDK root and use the same `sim` or `real` prefix. Choose the examples you need and run one at a time.

<Tabs defaultValue="sim" groupId="t701-ros2-mode">
<TabItem value="sim" label="Simulation and RViz2">

No robot connection is required. Simulation updates joint states from commands for model display and ROS interface practice. It does not simulate dynamics, contact, or falling under gravity.

### Terminal A: start simulation

```bash
./start.sh sim arms:=dual
```

Keep this terminal running. Set the RViz2 Fixed Frame to `base_link`; the model should update during the examples. To use one arm, close the current driver and replace `arms:=dual` with `arms:=left` or `arms:=right`.

Dual-arm simulation defaults to the V2 movable-finger model, `T701-HT-gripper.urdf`. Single-arm simulation uses the V2 fixed-finger model, `T701-HT.urdf`. Run `./start.sh sim arms:=left gripper_model:=true` to see the left fingers move. Use `gripper_model:=false` for fixed fingers.

### Terminal B: read state

```bash
./start.sh sim demo --mode state --duration 5
```

Read joint position, velocity, torque, and the left tool pose once:

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim topic echo /t701_ht/left_tool_pose --once
```

### Terminal B: run motion examples

| Example | Expected behavior | Parameters and arm selection |
| --- | --- | --- |
| Joint motion | J1 of each selected arm moves back and forth from its current position | `0.10 rad` amplitude over `5 s` |
| Multipoint trajectory | Execute four small trajectory segments from the current position | `8 s` motion time |
| QP inverse kinematics | Generate a nearby tool target from the current pose, solve it, and check measured arrival | The example uses the left arm; use `--side right` with the right arm or both arms selected by the driver |
| Gripper control | Set a gripper motor target; the movable-finger model displays opening and closing in RViz2 | Left target `0.4 rad`, observed for `5 s` by default; use `--side right` for the right gripper |

Each command block below runs one example.

**Joint motion**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode joint --duration 5 --amplitude 0.10
```

**Multipoint trajectory**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.10
```

**QP inverse kinematics**

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode ik --side left
```

**Gripper control**

:::info[Finger visualization and simulation scope]

Dual-arm simulation displays finger motion in RViz2 by default. Finger joint positions are also available on `/joint_states`. The display linearly maps gripper motor angles of `0–2.2 rad` to `0–50 mm` travel per finger; use `--gripper 2.2` to demonstrate full opening. The four movable fingers are for display only and are excluded from collision checks. Simulation does not model contact or grasping, so it cannot verify real grasping performance.

:::

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

The gripper example observes state for 5 seconds by default before requesting home; use `--duration` to change the observation time. These motion examples return the seven joints and gripper of each arm selected by the driver to zero, then apply damping brake. Enable control before each new example. Joint and trajectory `--duration` values exclude the final homing time.

### Terminal B: home and stop

To request a separate return to zero:

```bash
./start.sh sim demo --mode enable
./start.sh sim demo --mode home
```

To stop simulated motion immediately and disable control:

```bash
./start.sh sim demo --mode stop
```

</TabItem>
<TabItem value="real" label="Connect hardware">

Follow the [Quick Start](https://wiki.seeedstudio.com/rebot_t701_ht_getting_started/) to assemble and power the robot and verify its zero positions. This chapter uses the separate ROS 2 SDK directory and configuration.

:::warning[First hardware run]

Secure the base, remove the payload, and empty the grippers. Test one arm first. Keep a trained operator within reach of the hardware emergency stop. Keep people, tables, cables, and other obstacles clear of both arms during motion, homing, and any movement after damping. The model cannot detect obstacles in the room.

Nonzero angles at startup are expected. Check feedback first. Enabling attempts to hold the current pose. **Even the gripper demo returns all selected arms and grippers to zero when it finishes.** Homing preserves calibration. Ctrl+C may trigger homing. Use the hardware emergency stop in an emergency.

:::

### Install the motor SDK

Run `uname -m` and choose one installation block for your architecture. Simulation needs no motor wheel.

**Linux x86_64 · Python 3.10**. Use the build with the serial shutdown fix. The check prints `6.1.1+ros2.1`. The native API version remains `6.1.1`.

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; print(version("hightorque-robot"))'
```

**Linux ARM64 · Python 3.10**. The upstream wheel lacks the shutdown fix. ARM64 hardware operation remains unverified. These commands install and check the import only. Before motion tests, [build the patched wheel](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md) and verify serial feedback and shutdown on the target device.

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1-cp310-cp310-linux_aarch64.whl
.venv/bin/python -I -c 'import hightorque_robot as h; print(h.__version__)'
```

### Check wiring and serial ports

| Connection | Port |
| --- | --- |
| Left arm | CAN1 on the communication board |
| Right arm | CAN2 on the communication board |
| Computer | USB connection to the communication board |

The board requires firmware 6.0.0 or later. Find the board with USB ID `caf1:ffff`. Match left CAN1 to interface `00` and right CAN2 to `02`.

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

Set `board_serial` in `src/t701_ht_description/config/serial_binding.yaml` to the quoted `ID_SERIAL_SHORT` of your board. Run `./build.sh` after editing. Restart the driver after reconnecting USB and check `V6 ports` in the startup log. The ttyACM suffix can change.

If your user is not in the `dialout` group, run the following command, then log out of the desktop and log in again:

```bash
sudo usermod -aG dialout "$USER"
```

### Terminal A: start the hardware driver

Use the left arm for the first run:

```bash
./start.sh real arms:=left
```

Use `arms:=right` for the right arm or `arms:=dual` for both. Close the current driver before changing the arm selection. Startup reads feedback with motion disabled by default; keep terminal A running.

Hardware defaults to the V2 movable-finger model `T701-HT-gripper.urdf`. RViz2 estimates finger travel from gripper motor feedback using an uncalibrated display mapping; it is not a measurement of the physical opening width. Add `gripper_model:=false` to the launch command to select the V2 fixed-finger model.

### Terminal B: check feedback

```bash
./start.sh real demo --mode state --duration 5
./start.sh real topic echo /t701_ht/motor_states --once
./start.sh real topic echo /diagnostics --once
```

Expect 7 joint readings for one arm or 14 for both. Motor ID 8 on each side controls its gripper separately. In `/diagnostics`, check for `backend=real`, `enabled=False`, `collision_blocked=False`, and an empty `last_error`. WARN can appear when disabled. Stop if feedback stalls, the side mapping is wrong, or a fault appears.

:::warning[Hardware test results]

In the [recorded tests](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md), both unloaded grippers cycled successfully. In the mirrored J1 test, the right arm undershot and the left arm timed out returning to its starting position. The operator accepted the 6.04 mm left IK error for this demo. The automatic check still failed against the 2 mm threshold. Verify feedback, motion, and homing on each arm before trying both together. If you see `Excursion unconfirmed`, `ik_hold`, or `fault`, stop testing and save the first error. Avoid increasing the amplitude or retrying automatically.

:::

### Terminal B: run motion examples

| Example | Expected behavior | Parameters and arm selection |
| --- | --- | --- |
| Joint motion | J1 of each selected arm moves back and forth from its current position | `0.05 rad` amplitude over `5 s` |
| Multipoint trajectory | Execute four small trajectory segments from the current position | `8 s` motion time |
| QP inverse kinematics | Generate a nearby tool target from the current pose, solve it, and check measured arrival | The example uses the left arm; use `--side right` with the right arm or both arms selected by the driver |
| Gripper control | Set a gripper motor target and observe its response | Left target `0.4 rad`, observed for `5 s` by default; use `--side right` for the right gripper |

Choose one example and run each command separately. Enable the arm first. Check that it holds its current pose and that the motion and homing paths are clear before running the second command.

**Joint motion**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

**Multipoint trajectory**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**QP inverse kinematics**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode ik --side left
```

**Gripper control**

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

Check the recorded amplitude in `Measured peaks`. On normal completion the driver homes all selected arms and grippers, disables motion, and requests damping. Joint and trajectory durations exclude homing. Check the workspace and diagnostics before re-enabling.

### Terminal B: home and stop

To request a separate return to zero:

```bash
./start.sh real demo --mode enable
```

```bash
./start.sh real demo --mode home
```

To request motor damping brake immediately and disable control without following the homing path:

```bash
./start.sh real demo --mode stop
```

</TabItem>
</Tabs>

| Parameter | Purpose | Range or behavior |
| --- | --- | --- |
| `arms` | Select arms at driver startup for joint motion, multipoint trajectories, and homing | `left`, `right`, or `dual` |
| `--side` | Select the IK or gripper side | `left` or `right`; the driver must have started that side |
| `--amplitude` | Joint and trajectory example amplitude | `(0, 0.20]` rad |
| `--gripper` | Gripper motor angle target | `[-0.2, 2.2]` rad |
| `--duration` | Joint and trajectory motion time, or state and gripper observation time | Joint and trajectory times exclude final homing. IK ends based on arrival checks rather than this duration |

In dual-arm mode, joint and trajectory examples move both arms with opposite J1 signs. `--side` selects the IK or gripper action only. Both arms and grippers return to zero at the end.

</section>

<section className="section-card">

## RViz2 and Headless Operation

<div className="image-frame">

![T701-HT ROS 2 SDK model and coordinate frames in RViz2](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

</div>

| RViz2 setting | Value or action | Purpose |
| --- | --- | --- |
| Fixed Frame | `base_link` | Use the robot base as the display reference frame |
| TF | Enable | Display coordinate frames |
| RobotModel → Collision Enabled | Enable | Display collision meshes |

Hardware mode uses measured joint feedback; simulation uses simulated joint states.

On a computer without a graphical desktop, start the driver in terminal A without RViz2:

```bash
./start.sh sim arms:=dual rviz:=false
```

For hardware, use `./start.sh real arms:=left rviz:=false`. With the driver already running, open RViz2 separately in another terminal:

```bash
./start.sh sim run rviz2 rviz2 -d src/t701_ht_ros2/config/t701_ht.rviz
```

Use the `real` prefix for hardware. If GLX/OpenGL fails, close the original driver and restart with `T701_HT_SOFTWARE_RENDERING=1 ./start.sh sim` or the corresponding `real` command.

When the driver and RViz2 run on separate computers, use the same SDK mode and communication domain on both. Set `export ROS_LOCALHOST_ONLY=0` before startup and allow LAN DDS communication. Start only one driver.

</section>

<section className="section-card">

## Connect Your ROS 2 Program

### Common interfaces

| Interface | Message type | Purpose |
| --- | --- | --- |
| `/joint_states` | `sensor_msgs/msg/JointState` | URDF-coordinate state for TF and RViz2 |
| `/t701_ht/motor_states` | `sensor_msgs/msg/JointState` | Joint position, velocity, and torque in motor coordinates |
| `/t701_ht/joint_command` | `sensor_msgs/msg/JointState` | Complete joint targets for the selected arms |
| `/t701_ht/follow_joint_trajectory` | `control_msgs/action/FollowJointTrajectory` | Multipoint trajectories, feedback, results, and cancellation |
| `/t701_ht/left_tool_pose`, `/t701_ht/right_tool_pose` | `geometry_msgs/msg/PoseStamped` | Measured tool poses |
| `/t701_ht/left_target_pose`, `/t701_ht/right_target_pose` | `geometry_msgs/msg/PoseStamped` | QP tool targets |
| `/t701_ht/left_gripper`, `/t701_ht/right_gripper` | `std_msgs/msg/Float64` | Gripper motor angle targets |
| `/t701_ht/home`, `/t701_ht/stop` | `std_srvs/srv/Trigger` | Request homing or immediate damping brake |
| `/t701_ht/set_enabled` | `std_srvs/srv/SetBool` | Enable or disable motion |
| `/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Mode, enable state, active goal, and errors |

Single-arm mode creates only the selected side's tool and gripper interfaces. Motor position, velocity, and torque use rad, rad/s, and N·m; tool positions use meters.

:::note[Motor and model coordinates]

Motor commands use `left_joint1` through `left_joint7` and `right_joint1` through `right_joint7`. Include every selected joint, 14 for both arms. V2 `/joint_states` uses `l_joint1` through `l_joint7` and `r_joint1` through `r_joint7`. Tool frames are `l_link7` and `r_link7`. Both sides use the sign conversion `[1, -1, -1, 1, -1, -1, 1]`. Do not send model states directly as motor commands.

:::

### Send a joint target

This example requires a **left-arm simulation driver**. Close the current driver, then run in terminal A:

```bash
./start.sh sim arms:=left
```

Send a seven-axis target from terminal B. The default smooth transition time is 2 seconds:

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.10, 0, 0, 0, 0, 0, 0]}'
```

Direct topic targets and trajectory actions hold their endpoints after completion. Run `./start.sh sim demo --mode home` when you want to return to zero. See the [SDK README standard ROS commands](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) for full dual-arm, trajectory action, and QP pose-message examples.

Pose targets are expressed in `base_link`, with normalized quaternions in x, y, z, w order. Only one motion task runs at a time; this interface is not a direct receiver for high-rate continuous teleoperation targets.

</section>

<section className="section-card">

## Startup Parameters and Shutdown

| Parameter | Default | Description |
| --- | --- | --- |
| `arms` | `dual` | `left`, `right`, or `dual` |
| `gripper_model` | `auto` | Use movable fingers by default on hardware and in dual-arm simulation; `true` explicitly enables them, and `false` selects the V2 fixed-finger model |
| `gravity_model` | `auto` | Hardware gravity feedforward follows the control model by default; explicitly select `standard` or `gripper` to override |
| `rviz` | `true` | Start RViz2 |
| `state_rate` | `50.0` | Control and state publication rate, from 5 to 100 Hz |
| `enable_on_start` | `false` | Enable motion at hardware startup; simulation enables automatically |

Restart the driver after changing parameters. Running `./start.sh` without arguments starts simulation, and examples check the driver's mode.

| Mode | Default communication domain | Environment variable for customization |
| --- | --- | --- |
| Simulation | `20` | `T701_HT_SIM_DOMAIN_ID` |
| Hardware | `21` | `T701_HT_REAL_DOMAIN_ID` |

For multiple robots, set matching environment variable values in the relevant terminals. Simulation and hardware values must differ and be in the range 0–232.

| Trigger | Driver behavior | Notes |
| --- | --- | --- |
| Joint, trajectory, IK, or gripper example completes | Return home, disable motion and request damping | Re-enable before the next motion |
| First Ctrl+C in terminal B | Request the current motion to end and return home | Keep terminal A running until shutdown actions finish |
| Ctrl+C in terminal A | Return home and request damping before exiting when conditions permit | Control must be enabled, feedback valid, and the homing path checked |
| Second interrupt | Request damping brake immediately | Stop waiting for homing |
| Explicit stop or disable | Request damping brake immediately | Do not follow the homing path |
| Trajectory cancellation | End the original trajectory and request homing | Confirm homing completion from actual state |

A home response of `success: true` means the request was accepted. Match the `home_id` in `/diagnostics` and wait for `home_phase=complete`, or use `demo --mode home`. Simulation can report `braked`. A normal hardware stop reports `brake_requested`. Stopping after a fault preserves `fault` and its cause.

For homing, each arm joint must be within `0.040 rad` of zero and at or below `0.080 rad/s` in absolute speed. The grippers must settle too. After requesting damping, the hardware driver requires fresh feedback from all selected motors within `0.30 s`. Version 6.1.1 provides no write acknowledgement. Fresh feedback cannot confirm braking or standstill. Observe from a safe distance because gravity can still move the joints.

Default geometry checks cover self-collision of selected arms, collisions with the body, and inter-arm collisions in dual-arm mode. With the gripper model, checks cover the body, arms, and wrist housings, excluding the four movable fingers. Single-arm mode does not check the other arm. Cables and external obstacles are also outside the checks, and discrete mesh checks do not represent a measured stopping distance. Invalid feedback, a rejected homing path, or failure to reach zero reports an error and attempts brake rather than reporting successful homing.

</section>

<section className="section-card">

## Troubleshooting

| Symptom | Action |
| --- | --- |
| `ros2` or `rclpy` is missing | Check the ROS 2 Humble installation and rebuild using this chapter's system Python 3.10 environment |
| NumPy or Python extension import error | Use NumPy 1.x, keep Conda separate from ROS native libraries, and recreate `.venv` in the SDK root |
| `control is disabled` | Run `demo --mode enable` in terminal B using the same mode. Re-enable after every example that homes and brakes |
| Driver missing or example reports a mode mismatch | Keep terminal A running and match the `sim` / `real` prefix and communication domain in both terminals |
| Motor SDK, serial port, or USB identity error | Install the wheel for your architecture and check wiring, `board_serial`, and `dialout` permissions |
| RViz2 has no model or reports a TF error | Check `/joint_states` and `/robot_description`, and use `base_link` as Fixed Frame |
| Trajectory rejected or QP does not converge | Check joint names, complete joint count, timing, limits, pose frame, and diagnostics. Start with the small examples on this page |

</section>

</div>
