---
title: reBot-RS Ping-Pong
sidebar_label: reBot-RS Ping-Pong
description: Run ball balancing, bouncing, and lob return on the reBot Arm B601-RS with MuJoCo simulation, optional Isaac Lab training, and real hardware.
slug: /rebot_arm_b601_rs_ping_pong
image: https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png
keywords:
  - reBot Arm B601-RS
  - ping-pong
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
  - PPO
createdAt: '2026-12-15'
url: https://wiki.seeedstudio.com/rebot_arm_b601_rs_ping_pong/
updatedAt: '2026-12-15'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/banner.png" width={800} alt="reBot Arm B601-RS ping-pong project" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-RS-Disassembly-Kit-Version-with-Power-Supply-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

Run ball balancing, bouncing, and lob return in MuJoCo and on the reBot Arm B601-RS. The real robot uses a 3D-printed paddle and an Intel RealSense D435i.

:::tip Coding Agent Guide

Clone the project locally, open the folder in a coding agent such as Codex, Claude Code, or Cursor, and ask it to help you reproduce the project by following [`AGENTS.md`](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md).

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
```

:::

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## Demos

### Browser simulation

Click the circle above the paddle to drop a ball. Click again to replace it, or drag the scene to rotate the view.

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-RS ball-bouncing simulation"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">Open the simulation in a new tab <span aria-hidden="true">↗</span></a>
</div>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Ball balancing">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/balance_real.png" width={760} loading="lazy" alt="Real-robot ball-balancing logs showing ball displacement and paddle tilt over time" />
</p>

Place the ball anywhere on the paddle or drop it from 10–30 cm above it. The arm tilts the paddle to roll the ball back to the center. [Ball balancing guide](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

</TabItem>

<TabItem value="bounce" label="Ball bouncing">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_bounce_mujoco.gif" width={760} loading="lazy" alt="The robot repeatedly bounces a ping-pong ball in MuJoCo" />
</p>

The arm bounces the ball to about 20 cm above the paddle. Start with the ball on the paddle or drop it from 10–45 cm above it. [Ball bouncing and retraining guide](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

</TabItem>

<TabItem value="rally" label="Lob return (in development)">

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/demo_return_mujoco.gif" width={760} loading="lazy" alt="The robot returns a lob in MuJoCo at half speed" />
</p>

Lob the ball from 1.0–1.4 m directly in front of the arm. The arm swings upward to return it. Train the return policy with your own camera calibration for your setup. [Lob return guide](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

</TabItem>

</Tabs>

## Prerequisites

| Use | Requirements |
| --- | --- |
| MuJoCo simulation | Linux and Python 3.10 or 3.11. A dedicated GPU is optional. |
| Isaac Lab training | NVIDIA RTX GPU, Isaac Sim 6.2, and Isaac Lab 3.0 |
| Real-robot deployment | The MuJoCo Python environment, reBot Arm B601-RS, USB-CAN adapter, printed paddle, and D435i |

| Equipment | Specification | Use | Notes |
| --- | --- | --- | --- |
| Robot arm | reBot Arm B601-RS | Remove the stock gripper fingertips and install the ping-pong paddle. | |
| Main camera | Intel RealSense D435i, 90 fps global-shutter stereo infrared | Tracks the ball. Calibration uses its color image. | |
| Overhead camera | USB camera. The reference setup uses a 5 MP, 30 fps camera. | Records the paddle during calibration and ball tracking setup. | Alternative setup<br />[720p USB camera](https://www.seeedstudio.com/Camera-Module-OV9732-1MP-100-USB2-0-USB2-0-L38-W38-H16-05mm-p-6982.html) + [Third-person camera mount](https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10-reBot-B601-p-7003.html)<span style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem'}}><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/1/0/100079619-gallery_img_1_1.png" width={96} height={72} loading="lazy" alt="Seeed Studio 720p USB camera" /><img src="https://media-cdn.seeedstudio.com/cdn-cgi/image/format%3Dauto%2Cwidth%3D828%2Cquality%3D75/media/catalog/product/t/h/third_person_camera_mount.png" width={96} height={72} loading="lazy" alt="Seeed Studio third-person camera mount" /></span> |
| Wrist camera (optional) | 720p, 30 fps USB camera | Mount beside the paddle for ball balancing. | |
| Ping-pong ball | Orange | Demos and camera extrinsic calibration. | |
| Lighting | White LED lighting, with a halogen lamp or daylight for infrared illumination | Keep the lamps out of the camera's field of view. | |
| Calibration board (as needed) | [A4 ChArUco board](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/calibration/charuco_A4.pdf) | Print on paper at 100% scale to calibrate the overhead camera intrinsics. | |

### Print files

Print the Ø150 mm one-piece paddle face down in white PLA. Install it between the two gripper TCP bases. [Print settings and assembly instructions](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/README.md)

<figure className="text--center">
  <a href="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png">
    <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle assembly and cross-sections showing the two stock TCP bases and four sets of fasteners" />
  </a>
  <figcaption>Gray shows the stock TCP bases. Red shows the fasteners.</figcaption>
</figure>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Ball balancing">

| Preview | Print file | Use |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [Paddle STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Required.** Keep the paddle face white.<br /><mark><strong>Standard assembly uses four M2.5 × 12 socket-head screws with matching nuts and flat washers.</strong></mark><br />If you use self-tapping screws, match the pilot holes to the screws and verify the joint strength on a test print. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [TCP base STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Required.** Print two per arm. PETG is recommended. |

</TabItem>

<TabItem value="bounce" label="Ball bouncing">

| Preview | Print file | Use |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [Paddle STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Required.**<br /><mark><strong>Standard assembly uses four M2.5 × 12 socket-head screws with matching nuts and flat washers.</strong></mark><br />If you use self-tapping screws, match the pilot holes to the screws and verify the joint strength on a test print. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [TCP base STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Required.** Print two per arm. PETG is recommended. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [Face sheet STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **Recommended.** Print in matte black PLA at 0.8 mm thickness to improve contrast with the ball. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [Calibration probe STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **Optional.** Holds the calibration ball. You can also tape the ball to the center of the paddle. |

</TabItem>

<TabItem value="rally" label="Lob return (in development)">

| Preview | Print file | Use |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [Paddle STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp.stl) · [Bambu Lab A1 3MF](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_tcp_A1_PLA.3mf) | **Required.**<br /><mark><strong>Standard assembly uses four M2.5 × 12 socket-head screws with matching nuts and flat washers.</strong></mark><br />If you use self-tapping screws, match the pilot holes to the screws and verify the joint strength on a test print. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} loading="lazy" alt="TCP base with triangular reinforcement" /> | [TCP base STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/soft_gripper_base_DM.stl) | **Required.** Print two per arm. PETG is recommended. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/face_sheet_D149_T0.8.png" width={168} loading="lazy" alt="Black circular paddle face sheet, 149 mm in diameter" /> | [Face sheet STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/face_sheet_D149_T0.8.stl) | **Recommended.** Print in matte black PLA at 0.8 mm thickness to improve contrast with the ball. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/ball_probe_tcp.png" width={168} loading="lazy" alt="Calibration probe with a ball cup" /> | [Calibration probe STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/ball_probe_tcp.stl) | **Optional.** Holds the calibration ball. You can also tape the ball to the center of the paddle. |

</TabItem>

</Tabs>

<details className="rebot-demo-details">
<summary>Test print and alternative model</summary>

| Preview | Print file | Use |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} loading="lazy" alt="Sample of the paddle mounting block" /> | [Test-fit sample STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/fit_sample.stl) | Check the fit between the paddle and both TCP bases before printing the whole paddle. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_fwd.png" width={168} loading="lazy" alt="Alternative paddle with a forward-facing playing surface" /> | [Forward-facing paddle STL](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/out/paddle_fwd.stl) | Alternative design for flat shots. |

</details>

## 1. Test the demos in MuJoCo

:::tip Tested dependency versions
If the latest dependencies fail, clone their full histories and check out the tested commits. Use `131dcf2` for `reBotArm_control_py` and `f1b95a6` for `ReBot_Arm_DigitalTwin_RS`.
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Set up the Python environment</h3>

Use Python 3.10 or 3.11 for the virtual environment.

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
mkdir -p external
git clone --depth 1 https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py
git clone --depth 1 https://github.com/Yang-Ci/ReBot_Arm_DigitalTwin_RS.git external/ReBot_Arm_DigitalTwin_RS
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pyyaml mujoco opencv-python
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Run a demo</h3>

<Tabs defaultValue="balance">

<TabItem value="balance" label="Ball balancing">

The first command places the ball at random. The second drops it from 20 cm. The terminal reports whether the ball stabilized in each episode.

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
python real/balance_ball.py --backend mujoco --yes --episodes 3 --sim-drop-height 0.2
```

</TabItem>

<TabItem value="bounce" label="Ball bouncing">

By default the simulation runs five balls for up to 30 s apiece. The terminal reports each ball's duration, hit count, and peak height.

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/bounce_v10_it7996.npz --yes
```

</TabItem>

<TabItem value="rally" label="Lob return (in development)">

The example extrinsics simulate the D435i field of view. The copy command preserves an existing calibration file. `skipped (path outside the hit zone)` means the projected path misses the hit zone.

```bash
mkdir -p logs/calib
cp -n config/calib_example/cams_to_base.json logs/calib/
python real/deploy_return.py --backend mujoco --policy deploy/policies/return_lob_v4_explore_it4500.npz --yes
```

:::caution Example camera calibration
If you copied the example, delete that copy of `logs/calib/cams_to_base.json` before calibrating the real cameras. Use measured extrinsics for the real setup.
:::

To record the simulation, install `imageio` and `imageio-ffmpeg` and add `--video logs/return.mp4`.

</TabItem>

</Tabs>

Add `--viewer` to any simulation command to open MuJoCo. Run logs go to `logs/`.

  </div>
</section>

</div>

## 2. Set up the robot and cameras

:::warning Real-robot safety
Joint speeds can reach 6 rad/s during bouncing and lob return. Before each motion, clear the arm's full range of motion, secure the arm, lock the gripper, and confirm the physical emergency stop is within reach. Start with all joints within 0.15 rad of the folded zero pose. Keep J7 locked with the paddle installed. Run the arm in a foreground terminal where you can press **Ctrl+C** and confirm each movement when prompted. Keep joint limits, motion zones, and the watchdog enabled. Keep bouncing sessions short and monitor J3 temperature.
:::

### Arrange the scene

Use the center of the arm base as the origin. Forward points toward the player. Measure heights from the tabletop.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/scene-layout-en.png" width="100%" loading="lazy" alt="3D, top and right-side views. The D435i left infrared lens sits 530 mm forward, 770 mm right and 510 mm high. The reference overhead lens sits 540 mm forward, 40 mm right and 1280 mm high." />
</a>

**Alternative overhead camera.** The reference setup places the 5 MP lens **1280 mm** above the table. For the 720p USB camera, use the [upper mounting plate at **592 mm**](https://files.seeedstudio.com/Bazaar/product_pdf/100006505.pdf#page=3). The lens height depends on how you attach the camera.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/top-camera-height-en.png" width="100%" loading="lazy" alt="Both setups share the same tabletop. The upper plate of the third-person camera mount is 688 mm below the reference lens." />
</a>

**The 592 mm plate sits within the bounce height range.** Keep the camera and stand clear of the arm, paddle and ball path. Angle the camera down from the side to see the paddle and all calibration points. Recalibrate both intrinsics and extrinsics after changing cameras.

<details>
<summary>Reference coordinates, lob trajectory and stereo depth</summary>

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/scene_layout.png" width={800} loading="lazy" alt="Positions of the robot arm, D435i, overhead camera, and operator" />
</p>

| Object | Position in the robot base frame (m) | Orientation |
| --- | --- | --- |
| Paddle center (balancing and bouncing) | (0.44, 0.00, 0.36) | Horizontal, face up |
| Paddle center (lob return ready pose) | (0.45, 0.10, 0.35) | Tilted about 30° toward the operator |
| D435i left infrared camera | (0.53, −0.77, 0.51) | Front right of the arm, landscape, nearly level along +y, about 0.79 m from the paddle |
| Reference overhead lens | (0.54, −0.04, 1.28) | Looking down at the paddle |
| Alternative upper plate | z = 0.592 | Adjust the horizontal position for full coverage |
| Operator (lob return) | x 1.0–1.4, y −0.3–0.4 | In front of the robot |

<p className="text--center">
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/d52aa43e73bc6508ad958b45ccb4dba98395eecc/docs/images/stereo_principle.png" width={800} loading="lazy" alt="Stereo depth measurements have greater error along the viewing axis than in the image plane" />
</p>

</details>

For bouncing, place the D435i about 0.6–1.0 m from the paddle with a near-level view. Keep the space from 5 cm below to 70 cm above the paddle in view and unobstructed, run the infrared stream at 90 fps, and verify calibration. The lob return policy is more sensitive to camera placement. [Camera setup, lighting, and backgrounds](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/02_scene_and_cameras.md)

### Install the real-robot dependencies and bring up CAN

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Install the packages</h4>

```bash
source .venv/bin/activate
pip install matplotlib pillow imageio imageio-ffmpeg pyrealsense2 "motorbridge>=0.4.9"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Enable and verify CAN</h4>

Bring up `can0` after each boot or USB-CAN reconnection. Stop any other process using the interface before running a demo.

```bash
sudo ip link set can0 up type can bitrate 1000000 restart-ms 100
```

Confirm that the interface is up and the bitrate is 1,000,000 bit/s.

```bash
ip -details link show can0
```

  </div>
</section>

</div>

### Check the camera view, calibrate, and level the paddle

For balancing, complete only step 1 after [setting up the scene](#arrange-the-scene). Bouncing and lob return require an overhead camera and all four steps.

**Before confirming any motion**, clear the work area and keep a hand on the emergency stop. At a `[type yes]` prompt, type `yes` yourself and press **Enter**.

Steps 2 and 3 look for `5MP USB Camera`. For another model, find its device number in `/sys/class/video4linux/*/name` and replace `N` below with the number from `/dev/videoN`.

```bash
export REBOT_TOP_CAMERA=N
```

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Check the camera view</h4>

Start with the arm folded at zero and the paddle empty. Run this in the arm terminal.

```bash
python real/goto_pose.py --backend real
```

Type `yes` to move slowly to the bounce pose. **Do not press Enter again yet.** While the arm holds still, run this in a second terminal.

```bash
python tools/view_check.py
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/check-view-en.png" width="100%" loading="lazy" alt="The arm unfolds from zero and holds the empty paddle still. The D435i should see the full 50 cm column above the paddle." />
</a>

Open `logs/camera/view_check.png`. Check that the full 0–50 cm column is visible with no bright spots behind it. Clear the area, then press **Enter in the arm terminal** to fold the arm back to zero.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Calibrate camera extrinsics</h4>

With the arm folded and the motors off, tape the orange ball to the paddle center. Turn off the halogen lamp and use white room lighting. Choose the command for your paddle.

<Tabs defaultValue="no-face-sheet">

<TabItem value="no-face-sheet" label="Without a face sheet">

```bash
python real/calibrate_cams.py
```

</TabItem>

<TabItem value="black-face-sheet" label="0.8 mm black face sheet">

```bash
python real/calibrate_cams.py --face-layer-mm 0.8
```

</TabItem>

</Tabs>

1. Check that the ball is secure. Type `yes` to move the arm to the bounce pose.
2. Click the ball once in each image in the **top row**. When both show `ONE ball - ok`, press **Enter in the image window**. The arm immediately starts moving through about 20 calibration points. Press `q` to exit before confirming.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/calibrate-ball-en.png" width="100%" loading="lazy" alt="Tape the ball in place before startup. Once the arm is in position, click the ball in the upper left D435i image and the upper right overhead image." />
</a>

Continue only if the median two-camera localization error is under 5 mm and the maximum is under 10 mm. [Camera calibration guide](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/03_calibration.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Record ball-tracking samples</h4>

After calibration, wait for the arm to fold and the motors to switch off. Remove the ball and tape. Record again if the lighting or camera position changes.

```bash
python real/goto_pose.py --backend real --record 25
```

Type `yes` and wait for the arm to level the paddle. Follow the three prompts in the arm terminal.

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/record-ball-en.png" width="100%" loading="lazy" alt="Leave the paddle empty for the first Enter press. Keep the ball still at the center for the next two presses. Wait two seconds after recording starts before lifting the ball." />
</a>

1. **First prompt.** Leave the paddle empty, move out of both camera views and press **Enter**.
2. **Second and third prompts.** Place the ball at the center and take your hand away. Once the ball is still, press **Enter**. Leave it there and press **Enter** again at the next prompt.
3. When `【开始】` (start) appears, **wait 2 seconds** before picking up the ball. Drop it from about 30 cm above the center and catch it after a few bounces. Aim for at least five drops in 25 seconds.

At the retry prompt, type `y` and press **Enter** to record again. To finish, remove the ball, clear the area and press **Enter** without typing anything. The arm folds back to zero.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Fine-tune the paddle level</h4>

Stand behind the base facing the paddle. Forward points away from the base.

```bash
python real/goto_pose.py --backend real --target bounce --level-check
```

1. Type `yes` and wait for automatic leveling. Click the **arm terminal**, then gently place the ball at the center.
2. Press the arrow key that matches the direction the ball rolls (1° per press). For 0.2° adjustments, use lowercase `w` (forward), `s` (back), `a` (left) or `d` (right). **Do not press Enter while adjusting.**

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width="100%" loading="lazy" alt="Looking down from behind the base, press w for forward, s for back, a for left or d for right. Each key raises the edge the ball rolls toward." />
</a>

Once the ball stays still, remove it and clear the area. Press **q** or **Enter** to save the result. The arm folds immediately. Wait for it to stop before running the next command.

```bash
python tools/apply_level_check.py
```

Review the old and new J4 and J6 offsets. If they look correct, type `yes` at `write it?` to save them.

  </div>
</section>

</div>

## 3. Run the real-robot demos

Use two terminals. Start the camera before the arm controller. For the first three seconds of camera startup, keep the paddle empty and your hands out of view. In shadow mode the arm moves slowly to the ready pose and holds there.

<Tabs defaultValue="balance">

<TabItem value="balance" label="Ball balancing">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Start the camera</h3>

```bash
python tools/d435_ball_tracker.py --udp 127.0.0.1:9870
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Start ball balancing</h3>

```bash
python real/balance_ball.py --backend real
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/balance-start-en.png" width="100%" loading="lazy" alt="Keep the white paddle empty until you confirm start balancing. Then place the ball on it or drop it from 10–30 cm above the center." />
</a>

1. Keep the white paddle empty and type `yes` when prompted to move to the catch pose. Wait for the D435i to detect the paddle, even with `--ball-source wrist`.
2. At `calibration`, keep the paddle empty and type `yes`. J4 and J6 each rotate 3° and return, then the arm levels the paddle.
3. At `start balancing?`, type `yes` before placing the ball on the paddle or dropping it from 10–30 cm above the center.

[Real-robot balancing procedure](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo1_ball_balance.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="bounce" label="Ball bouncing">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Start the camera</h3>

```bash
python tools/ball_stream.py --show
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Run shadow mode</h3>

```bash
python real/deploy_bounce.py --backend real --policy deploy/policies/bounce_v10_it7996.npz --no-wrist --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/bounce-start-en.png" width="100%" loading="lazy" alt="Bounce shadow mode. Keep the paddle empty for 3 seconds. At ball 1, release the ball 15–30 cm above the center." />
</a>

1. When safe, type `yes` to move to the bounce pose. At `EMPTY`, keep the paddle empty and your hands out of view for 3 seconds.
2. At `SHADOW mode`, confirm that the arm will hold still and type `yes`. Wait for `ball 1`, then drop the ball from 15–30 cm above the paddle center. Compare the reported hits and peak heights with what you see.

Once the check passes, remove `--mode shadow`. For a first real run, use `--max-s 60 --episodes 3`. [Real-robot bouncing and logs](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo2_ball_bounce.md)

  </div>
</section>

</div>

</TabItem>

<TabItem value="rally" label="Lob return (in development)">

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Validate the simulation and phantom run</h3>

Rerun MuJoCo with measured camera extrinsics, then follow the project guide to test phantom balls. The arm swings during a `--phantom` run. Check the log after each stage. If it reports `WARNING`, stop testing and inspect the joint logs. [Lob return validation stages](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/demo3_table_tennis.md)

```bash
python tools/check_return_log.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Start the camera</h3>

```bash
python tools/ball_stream.py --show --volume return
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>Run shadow mode</h3>

```bash
python real/deploy_return.py --backend real --policy deploy/policies/return_lob_v4_explore_it4500.npz --mode shadow
```

<a href="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" target="_blank" rel="noopener noreferrer">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/rally-shadow-en.png" width="100%" loading="lazy" alt="Lob return shadow mode. The empty paddle tilts 30 degrees toward the player. At ball 1, lob the ball from 1.0–1.4 m in front of the base." />
</a>

1. When safe, type `yes` to move to the ready pose. At `EMPTY`, keep the paddle empty and your hands out of view for 3 seconds.
2. At `SHADOW`, type `yes`. Wait for `ball 1`, then gently lob the ball toward the paddle from 1.0–1.4 m in front of the arm. The arm holds still.

Check the log again after the shadow run.

  </div>
</section>

</div>

</TabItem>

</Tabs>

For bouncing and lob return, check the status from `ball_stream.py`. With a ball in view, most frames should detect exactly one ball. Processing should take under 11 ms, with about 10–20 ms from exposure to send. If tracking frequently loses the ball, check lighting, the ball recording, and calibration. After a power cut, a moved camera, or a paddle change, check the relevant zero offsets, camera extrinsics, and leveling. [Troubleshooting](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/troubleshooting.md)

## Resources

| Resource | Contents |
| --- | --- |
| [Project README](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/README.md) | Project overview, repository structure, and deployment |
| [Hardware and assembly](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/01_hardware.md) | Arm, cameras, CAN, paddle assembly, gripper lock, and mass properties |
| [Vision and filtering](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/04_vision_and_ekf.md) | Infrared stereo tracking, triangulation, latency, and filtering |
| [Trained policies](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/deploy/policies/README.md) | Bounce and return models and file formats |
| [PPO notes](https://github.com/Yakamoz-27/rebot-b601-pingpong/tree/main/docs/ppo_notes) | Policy gradients, advantage estimation, and PPO derivations (Chinese) |
| [Real-robot deployment notes for coding agents](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) | Deployment steps and rules for operating the real arm |

### Repository structure

| Path | Contents |
| --- | --- |
| `source/rebot_lab/` | Parameters in `spec.py`, training tasks, rewards, and vision |
| `scripts/` | Isaac Lab training entry point `train.py` |
| `real/` | Drivers, deployment scripts, and camera calibration |
| `tools/`, `tools_docs/` | Camera streaming, calibration, policy export, and documentation media tools |
| `assets/b601_rs/` | Training URDFs and meshes |
| `deploy/policies/` | Trained policies and checkpoints |
| `hardware/` | CAD scripts, models, and print files |
| `config/calib_example/` | Example camera extrinsics for lob return simulation |
| `docs/` | Project documentation, images, and PPO notes |
| `external/` | External dependencies cloned in step 1 |

After changing the robot or paddle geometry in `spec.py`, use `python3 tools/make_urdf.py --task bounce` to regenerate the bounce URDF. For lob return, run the same script with `--task return` followed by `--task return_v4`. Retrain the affected policy after rebuilding its URDF.

This is a community project by Yakamoz-27. The code uses [Apache-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/LICENSE). The print files use [CERN-OHL-W-2.0](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/hardware/LICENSE). The arm meshes and gripper-base models are from [reBot-DevArm](https://github.com/Seeed-Projects/reBot-DevArm). [Attribution and licenses](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/NOTICE)

## Appendix: Train a policy in Isaac Lab (optional)

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h3>Set up Isaac Lab</h3>

Use a separate Python 3.12 environment to change the bounce height or train a lob return policy.

```bash
conda create -n env_isaaclab3 python=3.12 -y
conda activate env_isaaclab3
pip install --upgrade pip
pip install "isaacsim[all,extscache]==6.2.0.0" --extra-index-url https://pypi.nvidia.com
pip install -U torch==2.11.0 torchvision==0.26.0 --index-url https://download.pytorch.org/whl/cu130
git clone --branch v3.0.0 --depth 1 https://github.com/isaac-sim/IsaacLab.git ~/IsaacLab3
cd ~/IsaacLab3 && ./isaaclab.sh -i 'rl[rsl-rl],visualizer[kit]' && cd -
```

`il.sh` uses `~/miniforge3/envs/env_isaaclab3` and `~/IsaacLab3` by default. Override them with `ISAACLAB_ENV` and `ISAACLAB_DIR` as needed. The first launch compiles shaders.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h3>Train a policy</h3>

```bash
OMNI_KIT_ACCEPT_EULA=YES bash il.sh scripts/train.py --task Rebot-B601-Bounce-v10 --max_iterations 2000
```

Append Hydra overrides such as `env.rewards.apex_event.params.target=0.30` to the training command. The `Rebot-B601-Return-v4` task reads `logs/calib/cams_to_base.json`, so [calibrate the cameras](#check-the-camera-view-calibrate-and-level-the-paddle) before training. Include `v4` in the exported return policy filename so the deployment script selects the correct safety zones. [Training environment, rewards, and PPO settings](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/docs/en/05_training.md)

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h3>Export the policy</h3>

Replace `RUN_DIR` with your training run directory to export ONNX and NPZ files.

```bash
python tools/export_actor.py logs/rsl_rl/rebot_b601_bounce/RUN_DIR/model_1999.pt deploy/policies/my_bounce_v10
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h3>Test in MuJoCo</h3>

Switch back to the Python environment from step 1 of the tutorial.

```bash
python real/deploy_bounce.py --backend mujoco --policy deploy/policies/my_bounce_v10.npz --yes
```

  </div>
</section>

</div>
