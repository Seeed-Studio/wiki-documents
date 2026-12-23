---
title: reBot Arm T701 HT Quick Start
sidebar_label: Quick Start
description: Unbox and assemble the reBot Arm T701 HT, install the SDK on Ubuntu, check joint feedback, set zero positions, and run the demos.
keywords:
  - reBot
  - T701 HT
  - OpenArm-HT-A1
  - Bimanual Robot
  - Python SDK
slug: /rebot_t701_ht_getting_started
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp
translation:
  skip: [zh-CN]
last_update:
  date: 12/22/2026
  author: liujunjie
createdAt: '2026-11-14'
url: https://wiki.seeedstudio.com/rebot_t701_ht_getting_started/
updatedAt: '2026-12-17'
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT Quick Start

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT bimanual robot"
  />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-T701-HT-p-7044.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701"
  fallbackCount={35}
  ariaLabel="Star reBot Arm T701 on GitHub"
/>

## Project Introduction

The reBot Arm T701 is an open-source bimanual robotic platform from Seeed Studio for Physical AI, robot learning, and real-world data collection. It builds on the open-source design of the reBot Arm B601 and gives developers a single platform for collecting data and studying coordinated two-arm tasks.

- **Bimanual configuration.** Two 7-DOF arms mount to a single torso. CAN bus motors drive the joints, and each arm has its own gripper.
- **Vision and edge computing.** The platform has mounting points for RealSense D405 wrist cameras, a D435i head camera, and an NVIDIA Jetson Orin compute module. **The Basic version does not include cameras.**
- **Open-source resources.** CAD files, the bill of materials (BOM), assembly guides, and software are released in stages according to the project roadmap.

## Safety Disclaimer and Risk Notice

<div className="rebot-disclaimer-gallery">
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/Chinese%20version%20statement.png" alt="reBot Arm safety disclaimer and risk notice in Chinese" />
  </figure>
  <figure className="rebot-disclaimer-gallery-item">
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/English%20Version%20Statement.png" alt="reBot Arm safety disclaimer and risk notice in English" />
  </figure>
</div>

{/*
## About the Power Supply

- **TODO** Add the power supply model, rated output, connector specifications, and availability.
*/}

## Unbox and Assemble the Robot

Select your T701 model to watch the unboxing and assembly video.

<Tabs>
<TabItem value="basic" label="Basic">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/x3CkpDcxyFI"
    title="reBot Arm T701 Basic unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>

<TabItem value="pro" label="Pro">

<div className="video-container">
  <iframe
    src="https://www.youtube.com/embed/D7Cj482WSlQ"
    title="reBot Arm T701 Pro unboxing and assembly"
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    allow="encrypted-media; picture-in-picture"
    allowFullScreen
  />
</div>

</TabItem>
</Tabs>

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Check the Package Contents

Open the carrying case and check the robot parts and fasteners against the packing list.

:::note[The Basic version does not include cameras]
Refer to the packing list for the contents of your shipment.
:::

<div align="center">
  <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/10-unpacking.webp" alt="Open carrying case showing both arms, the torso column, the covers, and the cameras in the pictured configuration" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Mount Both Arms to the Torso Column

1. Take out the torso column and the right arm. Align the four mounting holes circled in red in both photos.
2. Secure the right arm to the column using four of the supplied **M6 screws**.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Mounting holes on the torso column</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-torso-holes.webp" alt="Four mounting holes circled in red on the side of the torso column" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Matching holes on the right arm mounting plate</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/11-arm-holes.webp" alt="Four mounting holes circled in red on the right arm's metal mounting plate" loading="lazy" />
  </figure>
</div>

Once the right arm is secured, check how it sits against the column from above and from the side.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Mounted right arm, top view</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-top.webp" alt="Top view of the right arm mounting plate and upper screws" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Mounted right arm, side view</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/12-arm-mounted-side.webp" alt="Side view of the right arm mounting plate and lower screws" loading="lazy" />
  </figure>
</div>

With power disconnected, plug the **XT30 2+2 cable harness** extending from the side of the torso column into the right arm connector shown below. Mount and connect the left arm the same way on the other side of the column.

<div align="center">
  <img width={680} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-arm-connector.webp" alt="Routing of the XT30 2+2 cable harness from the torso column to the arm connector" loading="lazy" />
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Install the Camera Brackets (Basic)

<section aria-labelledby="install-d405-wrist-camera-bracket">

#### Install the D405 Wrist Camera Bracket {#install-d405-wrist-camera-bracket}

| Item | Quantity (both arms) | Notes |
| --- | ---: | --- |
| [D405 wrist camera bracket (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D405_Wrist_Camera_Bracket.step) | 2 pcs (1 per arm) | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/camera-bracket-reference.png" width={240} alt="CAD rendering of the gripper-mounted bracket for the D405 wrist camera" /> |
| [RealSense D405 depth camera](https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html) | 2 pcs (1 per arm) | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/1/-/1-100000540-realsense-d405-3d-camera.jpg" width={240} alt="RealSense D405 depth camera" loading="lazy" /> |
| M3 × 8 socket head cap screw | 4 pcs (2 per arm) | Secures the printed bracket to the wrist assembly |
| M3 × 6 socket head cap screw | 4 pcs (2 per arm) | Secures the D405 camera to the printed bracket |

**Bracket installation steps**

The photos show one arm. Repeat these steps for the other arm.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>1. Loosen the screws on the green wrist cover of one arm.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-01-loosen-wrist-cover-screws.jpg" alt="Screws on both sides of the green wrist cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>2. Remove the green wrist cover.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-02-remove-wrist-cover.jpg" alt="Wrist assembly with both halves of the green cover removed" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>3. Secure the 3D-printed bracket to the wrist assembly with two M3 × 8 socket head cap screws.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-03-secure-wrist-camera-bracket.jpg" alt="White printed bracket mounted to the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>4. Refit the green wrist cover around the wrist assembly.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-04-refit-wrist-cover.jpg" alt="Fitting the green cover back around the wrist assembly" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>5. Tighten the green wrist cover screws.</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d405-05-tighten-wrist-cover-screws.jpg" alt="Green wrist cover secured with the white bracket protruding from it" loading="lazy" />
  </figure>
</div>

</section>

<section aria-labelledby="install-d435i-head-camera-bracket">

#### Install the D435i Head Camera Bracket {#install-d435i-head-camera-bracket}

| Item | Quantity | Notes |
| --- | ---: | --- |
| [D435i head camera bracket (STEP)](https://github.com/Seeed-Projects/reBot-Arm-T701/blob/main/hardware/reBot_T701/3D_Printed_Parts/Part_01_D435i_Head_Camera_Bracket.step) | 1 | <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435-bracket-preview.png" width={240} alt="CAD rendering of the D435i head camera bracket" /> |
| [Intel RealSense D435i depth camera](https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html) | 1 | <img src="https://media-cdn.seeedstudio.com/media/catalog/product/i/n/intel_realsense_d435i_34_1_1.jpg" width={240} alt="Intel RealSense D435i depth camera" loading="lazy" /> |
| M3 × 10 countersunk screw | 4 | Secures the printed bracket to the torso column |
| M3 × 8 countersunk screw | 2 | Secures the D435i camera to the printed bracket |

**Bracket mounting location**

First secure the D435i camera to the 3D-printed bracket. Then secure the assembled bracket and camera to the front of the torso column at the position shown below.

<div align="center">
  <img width={420} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/camera-bracket/d435i-head-camera-bracket-location.jpg" alt="D435i head camera bracket on the front of the torso column" loading="lazy" />
</div>

</section>

</div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Install the Shoulder Covers

1. Fit the upper and lower halves of each green cover together around the shoulder.
2. Insert the supplied **medium-short M3 screws** at the positions circled in red. Use four screws per side, eight in total.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Upper and lower halves of a shoulder cover</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/13-shoulder-cover-parts.webp" alt="Two green semicircular shoulder cover pieces" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Shoulder cover installed</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/14-shoulder-cover-fit.webp" alt="Red box marking the position of the assembled green shoulder cover" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Shoulder cover screw positions, top view</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-top.webp" alt="Two shoulder cover screws circled in red in the top view" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Shoulder cover screw position, side view</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/15-shoulder-cover-screws-side.webp" alt="Shoulder cover screw circled in red in the side view" loading="lazy" />
  </figure>
</div>

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Install the Torso Cover

1. Once both shoulder covers are secured, fit the torso cover and route the side cables through the corresponding cutouts. If your robot has the **RealSense D435i** camera shown below, align it with the opening in the front cover. **The Basic version does not include cameras.**

   <div className="rebot-power-gallery">
     <figure className="rebot-power-gallery-item">
       <figcaption>Camera opening in the front cover (the Basic version does not include cameras)</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-front.webp" alt="Red box marking where the D435i aligns with the opening in the front cover" loading="lazy" />
     </figure>
     <figure className="rebot-power-gallery-item">
       <figcaption>Side cable cutout</figcaption>
       <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/16-torso-cover-cable.webp" alt="Red circle marking the cable cutout on the side of the torso cover" loading="lazy" />
     </figure>
   </div>

2. Secure the torso cover by inserting the four **longest supplied M3 screws** into the holes circled in red on the back.

   <div align="center">
     <img width={760} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/17-torso-cover-screws-repaired.webp" alt="Four screw positions circled in red on the rear torso cover" loading="lazy" />
   </div>

  </div>
</div>

</div>

{/* - **TODO** Add instructions for securing the base and installing the grippers separately. */}

## Connect the Robot

:::warning
Disconnect power before wiring. Before turning the robot on, make sure it is securely mounted and keep the full range of motion of both arms clear.
:::

1. Connect the power supply as shown below.
2. Press the round power button to turn on the robot.
3. Connect the computer to the mainboard's USB-C port with a USB data cable.

<div className="rebot-power-gallery">
  <figure className="rebot-power-gallery-item">
    <figcaption>Power connection</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-power-connection.jpg" alt="Power connector and cable at the base of the T701 HT" loading="lazy" />
  </figure>
  <figure className="rebot-power-gallery-item">
    <figcaption>Round power button and mainboard USB-C port</figcaption>
    <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-type-c-mainboard.jpg" alt="Round power button next to the mainboard and a USB data cable plugged into the USB-C port" loading="lazy" />
  </figure>
</div>

## Calibrate and Run the Robot with the T701-HT SDK

<div className="rebot-step-flow" role="list">

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

### Install the SDK

We recommend **Ubuntu 22.04 (x86_64) and Python 3.10**. The `motor_whl/` directory contains `hightorque_robot` wheels for CPython 3.8–3.14 on Linux x86_64 and ARM64.

Clone the [T701-HT SDK repository](https://github.com/Seeed-Projects/reBot-Arm-T701-SDK) and enter the SDK root directory.

```bash
git clone https://github.com/Seeed-Projects/reBot-Arm-T701-SDK.git
cd reBot-Arm-T701-SDK
```

Run the SDK commands below from this directory unless instructed otherwise.

If you do not have Conda, install Miniforge.

```bash
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

Initialize Conda, open a new terminal and return to the SDK root. Run the following command only when creating the `t701-ht` environment for the first time.

```bash
conda create -n t701-ht python=3.10 pip
```

Activate the Python 3.10 environment and install the bundled 6.1.1 driver and dependencies.

```bash
conda activate t701-ht
python -I -m pip install --no-index --find-links=motor_whl hightorque_robot==6.1.1
python -I -m pip install -r requirements.txt
```

With the robot disconnected, check the dependencies, driver version and default URDF. The last line should read `hightorque-robot 6.1.1, URDF nq=14`.

```bash
python -I -m pip check
python -I - <<'PYTHON'
from importlib.metadata import version
import hightorque_robot, numpy, osqp, pinocchio, scipy, yaml

driver = version("hightorque-robot")
if driver != "6.1.1":
    raise SystemExit(f"Expected hightorque-robot 6.1.1, got {driver}")
model = pinocchio.buildModelFromUrdf("T701-HT_URDF/urdf/T701-HT.urdf")
print(f"hightorque-robot {driver}, URDF nq={model.nq}")
PYTHON
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

### Check the Communication Board

The board requires **firmware 6.0.0 or later**. Installing the Python driver does not update the firmware.

Connect the left arm to **CAN1** and the right arm to **CAN2**. Connect only one board for the first check. Look for `caf1:ffff` in the `lsusb` output, then inspect the serial port details.

```bash
lsusb -d caf1:ffff
for port in /dev/ttyACM* /dev/ttyUSB*; do
    [ -c "$port" ] || continue
    udevadm info --query=property --name="$port" | grep -E '^(DEVNAME|ID_VENDOR_ID|ID_MODEL_ID|ID_SERIAL_SHORT|ID_USB_INTERFACE_NUM)='
done
```

In the `udevadm` output, find the `DEVNAME` entries with `ID_VENDOR_ID=caf1` and `ID_MODEL_ID=ffff`. The driver assigns `canport_id` in the order it enumerates matching serial ports. The left arm uses the first port. The right arm needs the second port even when tested alone. Reconnecting a board or adding another one can change the order. Use the driver log in the next step to confirm the mapping. Device filenames alone do not establish port order.

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

### Read Joint and Gripper State

Enter `1` for the left arm, `2` for the right arm or `3` for both. The script opens the serial ports. Check the device paths next to `[CanPort1] serial ->` and `[CanPort2] serial ->` in the startup log. Verify that all seven joints and the gripper on each selected arm report fresh readings. Press `Ctrl+C` to exit and request braking. If the mapping is wrong or you see `无反馈` (no feedback), postpone calibration and motion tests. Power off before checking the wiring.

```bash
python scripts/t701_ht_read_state.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

### Set Zero Positions

<div align="center">
  <img width={520} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-zero-pose.png" alt="T701-HT zero pose" loading="lazy" />
</div>

:::warning[Set the pose before selecting an arm]

Position the joints and grippers as shown. Run the script and enter `1` for the left arm, `2` for the right arm or `3` for both. **Once you press Enter and the prechecks pass, the script immediately overwrites the saved zeros with the current positions. There is no second confirmation.** To read state only, use the previous step.

:::

In dual-arm mode the script checks both arms before writing. If either precheck fails, it cancels both writes. After the checks pass, the two writes run independently and only one may succeed. Verify the result for each arm. After success the script displays live feedback until you press `Ctrl+C`.

```bash
python scripts/t701_ht_set_zero.py
```

  </div>
</div>

<div className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">5</span>
  <div className="rebot-step-content">

### Run the Demos

:::warning[Before running the demos]
Verify the joint zero positions, remove any payload, and clear the arms' range of motion. Start with one arm on the first run. Support the arm when starting and stopping the gravity compensation demo.
:::

Enter the `scripts` directory. After starting a demo, enter `1` for the left arm, `2` for the right arm, or `3` for both.

```bash
cd scripts
```

#### Gravity Compensation

The demo sends gravity compensation torques as soon as the selected arms pass the feedback checks. Verify the motor and URDF joint directions before starting. The demo applies `joint_signs` to the measured angles, converts the model torques `G(q)` back to motor coordinates and limits them before sending.

```bash
python t701_ht_gravity_compensation.py
```

Support the arm, press `Ctrl+C` to request braking and check that the arm has stopped.

For more examples, see [Kinematics and Keyboard Control with Pinocchio](https://wiki.seeedstudio.com/rebot_t701_ht_pinocchio/) and [VR Teleoperation](https://wiki.seeedstudio.com/rebot_t701_ht_vr/).

For ROS 2 topics, services, trajectory actions, RViz2, and kinematic simulation, see [ROS 2 SDK](https://wiki.seeedstudio.com/rebot_t701_ht_ros2/). Install that SDK separately using its own instructions.

  </div>
</div>

</div>

## Troubleshooting

- **No output from `lsusb`**. Check the board power and USB-C data cable. Verify that the firmware is 6.0.0 or later.
- **Missing joint feedback**. Power off before checking the left and right arm connections to CAN1 and CAN2. Power on and read each arm separately.
- **Serial port permission denied**. Run `groups` to check your `dialout` membership. Log out and back in after joining the group.
