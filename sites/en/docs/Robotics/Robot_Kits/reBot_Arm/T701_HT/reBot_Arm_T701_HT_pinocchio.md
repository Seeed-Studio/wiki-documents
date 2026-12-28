---
title: reBot Arm T701 HT with Pinocchio
sidebar_label: Pinocchio
description: Verify forward and inverse kinematics and run gravity compensation, Cartesian trajectory, and keyboard control examples on the reBot Arm T701 HT.
keywords:
  - reBot
  - T701 HT
  - Pinocchio
  - Kinematics
  - Gravity Compensation
slug: /rebot_t701_ht_pinocchio
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-17'
url: https://wiki.seeedstudio.com/rebot_t701_ht_pinocchio/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# reBot Arm T701 HT with Pinocchio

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
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="Star T701-HT SDK on GitHub"
/>

The T701-HT SDK uses Pinocchio to load the URDF model and compute end-effector poses and joint torques due to gravity. Use the forward kinematics (FK) and inverse kinematics (IK) examples to check joint feedback from the robot before running the gravity compensation, Cartesian trajectory, and keyboard control examples.

<section className="section-card">

## Prepare the Robot

Follow the [Quick Start](https://wiki.seeedstudio.com/rebot_t701_ht_getting_started/#install-the-sdk) to install the SDK, check joint and gripper feedback, and verify the zero positions.

:::warning[Before running the examples on the robot]

- Make sure the arms are securely mounted and remove any payload. Use one arm for the first run.
- The arms may start moving as soon as you select them in a motion example. Clear the entire range of motion, including the space overhead and the path back to zero. Stay with the robot throughout the run and keep clear of pinch points at the joints and grippers.

:::

In a new terminal, run these commands from the SDK root.

```bash
conda activate t701-ht
cd scripts
```

When prompted after launching an example, enter `1` for the left arm, `2` for the right arm, or `3` for both arms.

</section>

<section className="section-card">

## Verify Forward and Inverse Kinematics

FK computes the end-effector pose from the current joint angles. The IK check uses the measured angles as its initial guess, solves for the same pose and compares the result with the measurements. Neither example sends motion targets. Both request braking on `Ctrl+C`.

Motor feedback and commands use motor coordinates. Explicit joint angles for FK, IK and dynamics use URDF coordinates. Convert them with `q_urdf = arm.joint_signs * q_motor`. Multiply IK solutions and model gravity torques by `arm.joint_signs` to return to motor coordinates. The examples already do this.

| Example | Command | Expected output |
| --- | --- | --- |
| Live forward kinematics (FK) | `python t701_ht_forward_kinematics_test.py` | Prints the end-effector position in meters and roll, pitch, and yaw (RPY) in degrees about once per second. |
| FK to IK check at the current pose | `python t701_ht_inverse_kinematics_test.py` | Prints the maximum and mean absolute errors between the computed and measured joint angles in radians. |

</section>

<section className="section-card">

## Gravity Compensation

`G(q)` is the gravity torque the model computes from the joint angles `q`. Gravity compensation makes it easier to move the arms by hand.

| Example | Command | Expected behavior |
| --- | --- | --- |
| Gravity compensation | `python t701_ht_gravity_compensation.py` | Applies `G(q)` within the torque limits and prints the compensation torque. |
| Gravity compensation with FK output | `python t701_ht_gravity_compensation_with_fk.py` | Applies `G(q)` subject to the torque limits and prints the joint angles, compensation torque, and end-effector pose. |

Support the arms at startup and exit. Torque commands begin as soon as the selected arms pass the feedback checks. Pressing `Ctrl+C` requests braking. The driver does not confirm that the arms have stopped.

</section>

<section className="section-card">

## Cartesian Control

On normal completion, the examples below return to zero and request braking. **During motion, the first `Ctrl+C` requests braking in the QP circle demo but starts a return to zero in the IK point-to-point and MoveL demos.** Press `Ctrl+C` again during the return to interrupt it and request braking.

### IK point-to-point motion with gripper control

After arm selection, the joints first return to zero. The demo verifies each IK solution and uses `moveJ` to reach the starting pose, raise the wrist and extend the arm. It opens and closes the gripper at all three poses before retracting and returning to zero. Leave room for the gripper to open and close.

```bash
python t701_ht_inv_posvel_control.py
```

### Quadratic programming (QP) inverse kinematics

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

The arm moves close to zero with the elbow slightly bent, then rises and traces a circle overhead.

```bash
python t701_ht_qp_ik.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![QP inverse kinematics overhead circle demo](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-qp-ik-circle.gif)

</div>
</div>
</div>

### MoveL translation

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Both MoveL demos move directly from the measured pose to the VR starting pose without homing first. The translation demo keeps the end-effector orientation fixed and follows straight, diagonal and square paths in 5 seconds, excluding initial positioning and homing.

On exit, the joints and connected grippers return to zero. For each arm, the program allows up to 5 extra seconds to reach zero after both planned trajectories end. On timeout it reports which joints or gripper missed the target and attempts to brake that arm. The other arm completes its own checks.

```bash
python t701_ht_moveL_pos_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![MoveL translation demo](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-movel-translation.gif)

</div>
</div>
</div>

### MoveL rotation

The demo keeps the target midpoint between the fingertips fixed. It rotates about local axes for 5 seconds, then follows a conical motion for another 5 seconds.

```bash
python t701_ht_moveL_rotate_control.py
```

</section>

<section className="section-card">

## Keyboard Control

- **Translate.** Use `W` / `S`, `A` / `D`, and `Q` / `E` to move along the X, Y, and Z axes, respectively.
- **Rotate.** Use `1` / `2`, `3` / `4`, and `5` / `6` to rotate about the X, Y, and Z axes, respectively.
- **Reset the reference posture.** In the null-space posture lock example, press `R` to set the current joint posture as the reference.
- **Exit.** During keyboard control, press `Esc` or `Ctrl+C` to attempt a return to zero followed by braking.

<div className="row row--align-top">
<div className="col col--8" style={{minWidth: 0}}>

Run these examples in a local desktop terminal so `pynput` can read keystrokes. After selection, the arms return to zero and move to the starting pose before accepting keyboard input.

**End-effector pose**

Each key press changes the target end-effector pose by one step. If IK fails, the example retains the previous joint target.

```bash
python t701_ht_keyboard_cartesian_pos_control.py
```

**End-effector velocity**

Hold a key to translate or rotate the end effector continuously. Release it to ramp the commanded velocity down to zero.

```bash
python t701_ht_keyboard_cartesian_vel_control.py
```

**End-effector velocity with collision prediction**

Use the keys to control end-effector velocity. If the example predicts a collision or joint limit violation, it commands zero velocity and displays a message.

```bash
python t701_ht_keyboard_cartesian_vel_collision_control.py
```

**Null-space posture lock**

Tracks the target end-effector pose while keeping the joint posture as close as possible to the reference posture.

```bash
python t701_ht_keyboard_cartesian_pd_nullspace_lock_control.py
```

</div>
<div className="col col--4">
<div className="image-frame" style={{marginTop: 0}}>

![Keyboard control demos](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/T701_HT/pinocchio/rebot-t701-ht-keyboard-control.gif)

</div>
</div>
</div>

:::warning[Scope of collision prediction]

After initial positioning, the collision demo samples the next 0.20 seconds to check joint limits and collisions between nonadjacent URDF meshes. Dual-arm mode checks for collisions between arms. Single-arm mode excludes the other arm. The model uses fixed fingers and excludes external obstacles. Allow room for motion and braking during startup and homing.

:::

</section>

</div>
