---
title: reBot Arm T701 HT ROS 2 SDK
sidebar_label: ROS 2 SDK
toc_max_heading_level: 2
description: Install the T701 HT ROS 2 SDK on Ubuntu 22.04 with ROS 2 Humble, move the simulated left arm in RViz2, then connect the robot, read feedback, and control the joints and gripper.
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

import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT ROS 2 SDK

The [T701 ROS 2 SDK](https://github.com/Welt-liu/T701_ROS2_SDK) lets you visualize the robot in RViz2 and control one or both arms through ROS 2. Start by moving the first joint (J1) of the simulated left arm. Then connect the robot, read motor feedback, and control the gripper.

<GitHubStarButton
  owner="Welt-liu"
  repo="T701_ROS2_SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT ROS 2 SDK on GitHub"
/>

| Mode | Hardware | Motion on startup | Default ROS domain |
| --- | --- | --- | --- |
| `sim` | Computer only | Enabled | `20` |
| `real` | Robot, communication board, and power supply | Disabled until you enable it | `21` |

## Install the SDK

Use **Ubuntu 22.04, ROS 2 Humble, and system Python 3.10**. Configure the package repositories in the [ROS 2 Humble installation guide](https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debs.html). Open a Bash terminal with Conda deactivated and install the dependencies.

```bash
sudo apt update
sudo apt install git python3-venv python3-pip python3-pytest \
  python3-colcon-common-extensions python3-numpy python3-scipy python3-yaml \
  python3-jinja2 python3-joblib \
  ros-humble-desktop ros-humble-control-msgs ros-humble-diagnostic-msgs \
  ros-humble-pinocchio ros-humble-hpp-fcl
```

Clone the repository and build both ROS 2 packages. The `--system-site-packages` option gives the virtual environment access to ROS 2, Pinocchio, and FCL.

```bash
git clone https://github.com/Welt-liu/T701_ROS2_SDK.git
cd T701_ROS2_SDK
python3.10 -m venv --system-site-packages .venv
.venv/bin/python -m pip install \
  'numpy>=1.23,<2' 'scipy>=1.9,<2' 'PyYAML>=6,<7' 'osqp>=1,<2' pytest
./build.sh
```

When you see `Build complete`, open two terminals in the directory containing `start.sh`. **Run the driver in terminal A and send commands from terminal B.** The script loads the ROS 2 workspace for you.

## Move the left arm in RViz2

You can run the simulation without the robot or motor library. Start the left arm with the V2 movable fingers in **terminal A** and leave it running.

```bash
./start.sh sim arms:=left gripper_model:=true
```

Look for `SIMULATION` in the terminal. In RViz2, set **Fixed Frame** to `base_link`. On a headless computer, append `rviz:=false` to the launch command and follow joint positions in the terminal.

![T701 HT model and coordinate frames in RViz2](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/rviz_overview.png)

In **terminal B**, read the seven left arm joint angles. Then move J1 by `0.05 rad` (about 3°) and back to its starting position.

```bash
./start.sh sim demo --mode state --duration 3
./start.sh sim demo --mode joint --duration 5 --amplitude 0.05
```

Look for a value close to `left_joint1=0.0500` in `Measured peaks`. The unit is radians. The demo reports `Home reached` when homing finishes. The driver disables motion after homing.

To stay in simulation, leave terminal A running and skip to [More motion examples](#more-motion-examples). The simulation updates joint positions without modeling contact, grasping forces, or falling under gravity.

## Connect the robot

Press `Ctrl+C` in terminal A to exit the simulation. Follow the [getting started guide](https://wiki.seeedstudio.com/rebot_t701_ht_getting_started/) to assemble and wire the robot and verify its zero positions. Use communication board firmware 6.0.0 or later. Close any other programs using the board.

:::warning[Before powering on]

Secure the base, remove the payload, and empty the grippers. Stay outside the robot’s reach with the hardware emergency stop accessible. Check clearance from the table, cables, and the other arm throughout motion, homing, and any drop if holding torque is lost.

**Even the gripper demo homes every joint and gripper on the selected arms when it finishes normally.** If the robot starts away from its [zero pose](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/model_zero_pose.png), homing can move it much farther than the demo itself. Limit the session to reading feedback if clearance is uncertain.

:::

### Install the motor library

Run `uname -m` to check the computer architecture. On `x86_64`, install the patched HighTorque 6.1.1 package included with the SDK.

```bash
.venv/bin/python -m pip install --no-index --no-deps hardware_wheels/hightorque_robot-6.1.1+ros2.1-cp310-cp310-linux_x86_64.whl
.venv/bin/python -I -c 'from importlib.metadata import version; import hightorque_robot as h; print(h.__version__, version("hightorque-robot"))'
```

Expect `6.1.1 6.1.1+ros2.1`. The second number identifies the build with the serial shutdown fix.

On `aarch64`, follow the [ARM64 instructions](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/hardware_wheels/README.md) to rebuild the library and verify communication and shutdown. The bundled ARM64 wheel lacks this fix and has not been verified on hardware.

### Identify the communication board

Check the CAN connections against the [wiring diagram](https://raw.githubusercontent.com/Welt-liu/T701_ROS2_SDK/main/assets/docs/board_wiring.png) and connect the board to the computer over USB.

| Arm | Board connector | USB interface | Launch option |
| --- | --- | --- | --- |
| Left | CAN1 | `00` | `arms:=left` |
| Right | CAN2 | `02` | `arms:=right` |

```bash
for port in /dev/ttyACM* /dev/ttyUSB*; do
  [ -c "$port" ] || continue
  udevadm info -q property -n "$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
id -nG
```

Find the device with `ID_VENDOR_ID=caf1` and `ID_MODEL_ID=ffff`. Match the arms using `ID_USB_INTERFACE_NUM`. Device names can change when you reconnect the board.

Copy the board’s `ID_SERIAL_SHORT` into the `board_serial` field in `src/t701_ht_description/config/serial_binding.yaml`. Keep the quotes, save the file, and rebuild.

```bash
./build.sh
```

If `id -nG` does not list `dialout`, run `sudo usermod -aG dialout "$USER"`, log out, and log back in.

## Control the left arm

### Read motor feedback

Start the left arm driver in **terminal A**. Look for `HARDWARE` and `left`. Check the board serial number, interface, and device path under `V6 ports` against the previous step.

```bash
./start.sh real arms:=left
```

Check the joint readings and driver status in **terminal B**.

```bash
./start.sh real demo --mode state --duration 3
./start.sh real topic echo /diagnostics --once
```

Check that all seven joint readings update and match the physical arm. Motor ID 8 controls the gripper separately. Startup angles can be nonzero. Homing leaves the calibration unchanged.

In `/diagnostics`, verify that `backend=real`, `enabled=False`, `collision_blocked=False`, and `last_error` is empty. You may see `WARN` while motion is disabled. If you only need feedback, press `Ctrl+C` in terminal A to exit here.

### Stop motion

**If anyone is at risk, use the hardware emergency stop immediately.** Pressing `Ctrl+C` can trigger homing. During normal operation, use the following command in another terminal to stop without homing.

```bash
./start.sh real demo --mode stop
```

The `stop` command requires communication. It disables motion and requests damping. The `brake_requested` state confirms only that the driver sent the request. Joints can still move under gravity.

### Move the first joint

:::warning[When to stop testing]

Stop testing if movement falls short, homing times out, a joint keeps moving after shutdown, or you see `Excursion unconfirmed`, `ik_hold`, or `fault`. Save the first error. Avoid increasing the amplitude or repeating the command.

:::

Once feedback is valid and the motion and homing paths are clear, enable the left arm in terminal B.

```bash
./start.sh real demo --mode enable
```

Check that the arm holds its current pose steadily before running a small joint movement.

```bash
./start.sh real demo --mode joint --duration 5 --amplitude 0.05
```

The driver requests a five-second J1 movement out and back, then homes the entire left arm and gripper. Check `Measured peaks` and wait for `Home reached`. Read `/diagnostics` again for `home_phase=complete`, `enabled=False`, and `mode=brake_requested`. Observe the arm from outside its reach to confirm it stays still.

## More motion examples

Keep terminal A running. In terminal B, select the mode that matches the driver. Enable motion, then choose one example. Re-enable motion after each return to zero.

<Tabs defaultValue="sim">
<TabItem value="sim" label="Simulation">

```bash
./start.sh sim demo --mode enable
```

**Multipoint trajectory**

J1 moves `0.05 rad` to either side of its starting position and returns.

```bash
./start.sh sim demo --mode trajectory --duration 8 --amplitude 0.05
```

**Inverse kinematics (IK)**

Solve for a nearby tool target and watch the left wrist move in RViz2.

```bash
./start.sh sim demo --mode ik --side left
```

**Gripper**

Set the motor target to `0.4 rad` and watch the fingers move in RViz2.

```bash
./start.sh sim demo --mode gripper --side left --gripper 0.4
```

**Home the arm**

```bash
./start.sh sim demo --mode home
```

</TabItem>
<TabItem value="real" label="Hardware">

Continue only after the single-arm check passes. Check diagnostics and the homing path before each enable command. Wait for the arm to hold steady, then choose one example below.

```bash
./start.sh real demo --mode enable
```

**Multipoint trajectory**

Check clearance in both directions and review both measured J1 peaks.

```bash
./start.sh real demo --mode trajectory --duration 8 --amplitude 0.05
```

**Inverse kinematics (IK)**

The driver solves for a nearby tool target and checks measured feedback for arrival.

```bash
./start.sh real demo --mode ik --side left
```

**Unloaded gripper**

The value `0.4` is the motor angle in radians. RViz2 estimates the finger opening. The entire arm and gripper return to zero after the demo.

```bash
./start.sh real demo --mode gripper --side left --gripper 0.4
```

**Home the arm**

Check the full return path of the selected arms and grippers before homing.

```bash
./start.sh real demo --mode home
```

</TabItem>
</Tabs>

### Exit the driver or switch arms

After the demo finishes and the robot is stable, press `Ctrl+C` in terminal A to exit. Restart the driver with `arms:=right` or `arms:=dual` instead of `arms:=left`. [Dual-arm hardware tests](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/VALIDATION.md) showed insufficient J1 travel and a timeout returning to the starting pose. Verify feedback, movement, and homing on each arm separately before using both.

- With `arms:=dual`, you get 14 joint readings. Joint and trajectory demos move both arms together, reversing the sign of right J1.
- `--side right` selects the right arm for IK or gripper commands. **In dual-arm mode, both arms and both grippers still return to zero.**
- Single-arm mode cannot check the other arm. Dual-arm collision checks cover both arms but exclude the movable fingers, cables, and external obstacles.

## Send a joint target over ROS 2

Use **left arm simulation only** for this example. Close any other driver and run `./start.sh sim arms:=left gripper_model:=true` in terminal A. Publish a complete seven-joint target from terminal B.

```bash
./start.sh sim demo --mode enable
./start.sh sim topic pub --once /t701_ht/joint_command sensor_msgs/msg/JointState \
  '{name: [left_joint1, left_joint2, left_joint3, left_joint4, left_joint5, left_joint6, left_joint7], position: [0.05, 0, 0, 0, 0, 0, 0]}'
```

A direct command holds the final position. Wait about two seconds, check that the first value in `position` is close to `0.05`, then request homing.

```bash
./start.sh sim topic echo /t701_ht/motor_states --once
./start.sh sim demo --mode home
```

Motor feedback on `/t701_ht/motor_states` and joint commands use motor coordinates (`left_joint1` through `left_joint7`). RViz2 reads V2 model coordinates (`l_joint1` through `l_joint7`) from `/joint_states`. Some joint directions differ, so avoid sending model positions directly as motor commands.

See the [SDK reference](https://github.com/Welt-liu/T701_ROS2_SDK/blob/main/README_EN.md) for dual-arm targets, `FollowJointTrajectory`, tool poses, and gripper control.

## Troubleshooting

### No feedback in terminal B

Check that the driver is still running in terminal A. Use the same SDK directory and the same `sim` or `real` prefix in both terminals. If you set `T701_HT_SIM_DOMAIN_ID` or `T701_HT_REAL_DOMAIN_ID`, check that both terminals use the same settings.

### Communication board not found

Check `dialout` permissions, the board serial number, and USB interface numbers. Rebuild after editing `serial_binding.yaml` and restart the driver after reconnecting USB.

### Motion disabled after the first demo

Homing disables motion. Check feedback and clearance before running `demo --mode enable` in the matching mode. Resolve any error in `last_error` first.

### Fingers do not move in RViz2

Single-arm simulation uses fixed fingers by default. Stop the driver and restart it with `gripper_model:=true`. Dual-arm simulation and hardware use movable fingers by default.
