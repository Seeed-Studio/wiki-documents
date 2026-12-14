---
description: This wiki provides a complete guide for reBot Arm B601-RS to implement data collection and training within the LeRobot framework.
title: B601-RS with LeRobot
keywords:
  - Lerobot
  - Huggingface
  - Robotic Arm
  - rebot arm
  - Robot
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
slug: /rebot_arm_b601_rs_lerobot
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-04-15
  author: LiuJunjie
translation:
  skip: [zh-CN]
createdAt: '2026-06-17'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/rebot_arm_b601_rs_lerobot/
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-RS in LeRobot

<div className="sensecraft-banner">
  <div className="sensecraft-banner__copy">
    <span className="sensecraft-banner__badge">⚡ No-code · No environment setup</span>
    <p className="sensecraft-banner__title">Skip the setup — run the reBot Arm and LeRobot from one app</p>
    <p className="sensecraft-banner__lead">SenseCraft Robotics is Seeed's no-code platform for the SO-ARM101, reBot Arm 102 + B601-RS and B601-DM. Connect the arms, calibrate, collect demonstrations, train and run inference from a guided interface — no Python environment, no terminal.</p>
    <ul className="sensecraft-banner__points">
      <li>✅ 6-step guided workflow</li>
      <li>✅ Cloud training — no local GPU</li>
      <li>✅ Windows / macOS client</li>
      <li>✅ SO-ARM101 · B601-RS · B601-DM</li>
    </ul>
  </div>
  <div className="sensecraft-banner__actions">
    <a className="sensecraft-banner__cta" href="https://sensecraft.seeed.cc/en/download?utm_source=rebot_wiki&utm_medium=wiki&utm_campaign=sensecraft_banner" target="_blank" rel="noopener noreferrer">Go to SenseCraft Robotics ↗</a>
    <a className="sensecraft-banner__link" href="/sensecraft_robotics/">Software guide</a>
  </div>
</div>

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" />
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

<p align="center">
    <a href="./LICENSE">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
    </a>
    <img src="https://img.shields.io/badge/Python-3.12+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20Ubuntu-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-Pinocchio-yellow.svg" alt="Pinocchio" />
</p>

<p align="center">
  <strong>6-DOF Robotic Arm · Multi-Motor Support · Kinematics Solver · Trajectory Planning · Fully Open Source</strong>
</p>

[reBot Arm B601-RS](https://wiki.seeedstudio.com/rebot_b601_rs_getting_started/) is an open-source robotic arm project launched by Seeed, dedicated to lowering the threshold for learning embodied intelligence. We open-source all structural designs and code without reservation, making robotics technology accessible to everyone.

[LeRobot](https://github.com/huggingface/lerobot/tree/main) is committed to providing models, datasets and tools for real-world robotics in PyTorch. Its aim is to reduce the entry barrier of robotics, enabling everyone to contribute and benefit from sharing datasets and pretrained models. LeRobot integrates cutting-edge methodologies validated for real-world application, centering on imitation learning and reinforcement learning. It has furnished a suite of pre-trained models, datasets featuring human-gathered demonstrations, and simulation environments, enabling users to commence without the necessity of robot assembly.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

This wiki provides debugging tutorials for reBot-DevArm and implements data collection and training within the LeRobot framework.

:::caution
Seeed Studio tutorials are strictly updated according to official documentation. If you encounter software or environmental issues that cannot be resolved, please check the FAQ at the end of the article first, or contact customer service to join the SeeedStudio LeRobot discussion group. You can also ask questions here: [LeRobot GitHub](https://github.com/huggingface/lerobot) or [Discord Channel](https://discord.gg/8TnwDdjFGU).
:::

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1mFo7BiEwX&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

## Initial System Environment

<Tabs groupId="lerobot-platform">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

- Ubuntu 22.04/Ubuntu 24.04
- NVIDIA GPU with CUDA 12+ (optional, for GPU-accelerated training and inference)
- Python 3.12
- Torch 2.6 (CPU builds can run basic workflows; CUDA builds are required for GPU acceleration)

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

- Jetson JetPack 6.0 and 6.1, 6.2 is not supported
- Python 3.12
- Torch 2.3+

</TabItem>
</Tabs>

## Install LeRobot

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV12Fo7BvE7G&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

LeRobot can be installed and run on CPU-only machines for basic workflows. If you need GPU-accelerated training or inference, confirm that your computer has an NVIDIA GPU, then install PyTorch and Torchvision versions matching your CUDA version.

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      #### 1. Install Miniforge

```bash
cd ~
wget "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh

~/miniforge3/bin/conda init bash
source ~/.bashrc
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      #### 2. Clone the LeRobot Repository

```bash
mkdir ~/rebot_lerobot
cd ~/rebot_lerobot
git clone https://github.com/Seeed-Projects/lerobot.git
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">3</span>
<div className="rebot-step-content">
      #### 3. Create a Conda Environment and Install LeRobot

:::tip
For details about the function packages, refer to:

- [lerobot-teleoperator-rebot-arm-102](https://github.com/Seeed-Projects/lerobot-teleoperator-rebot-arm-102)
- [lerobot-robot-seeed-b601](https://github.com/Seeed-Projects/lerobot-robot-seeed-b601)

:::

The LeRobot repository includes a `pyproject.toml`. Create a Conda environment and install all dependencies.

```bash
cd ~/rebot_lerobot

# Create the conda environment (Python 3.12)
conda create -y -n lerobot python=3.12

# Activate the environment
conda activate lerobot

# Install the main LeRobot project in editable mode
pip install -e ./lerobot

# Add the dependency packages
pip install lerobot-teleoperator-rebot-arm-102
pip install lerobot-robot-seeed-b601
pip install motorbridge
```

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      #### 4. Install Video Dependencies

ffmpeg is a video decoding dependency. Install it with Conda:

```bash
conda install ffmpeg -c conda-forge
```

:::tip
**Version Notes**:

- By default, ffmpeg 7.X will be installed, which supports the `libsvtav1` encoder.
- If you encounter version compatibility issues, install ffmpeg 7.1.1:

  ```bash
  conda install ffmpeg=7.1.1 -c conda-forge
  ```

- Check whether the `libsvtav1` encoder is supported with `ffmpeg -encoders | grep svtav1`.

:::

<Tabs groupId="lerobot-platform" className="rebot-linked-platform-content">
<TabItem value="ubuntu-x86" label="Ubuntu x86">

Ubuntu x86 requires no other video dependency configuration. Continue with step 5.

</TabItem>
<TabItem value="jetson-orin" label="Jetson Orin">

:::note Jetson JetPack 6.0+ Devices

On a Jetson JetPack 6.0+ device, make sure you have installed GPU-enabled PyTorch and Torchvision by following step 5 of [this tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) before running the following commands.

```bash
conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies via conda, for Jetson JetPack 6.0+ only
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Install the specified OpenCV version with pip3
conda uninstall numpy
pip3 install numpy==1.26.0  # This version must be compatible with torchvision
```

:::

</TabItem>
</Tabs>

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      #### 5. Check PyTorch and Torchvision

Installing the LeRobot environment with pip may replace the original PyTorch and Torchvision with CPU builds, so check the result in Python.

```bash
python3
```

```python
import torch
print(torch.cuda.is_available())
exit()
```

If the output is `False`, the current environment is using the CPU version of PyTorch. This is expected on computers without an NVIDIA GPU, and you can continue with CPU-based basic workflows, although training will be much slower. If your computer has an NVIDIA GPU and you need GPU acceleration, install PyTorch and Torchvision versions matching your CUDA version from the [official PyTorch guide](https://pytorch.org/index.html). In that case, the final check should return `True`.

:::tip
If you are using a Jetson device, install GPU-enabled PyTorch and Torchvision according to [this tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson).

NVIDIA RTX 50-series GPUs require the PyTorch preview version with CUDA 12.8 or later:

```bash
pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128
```

:::

</div>
</section>
</div>

## Connect the Arms

:::warning
**Safety notice:**
Disconnect the power before connecting or disconnecting JST, XT30, or other cables. Turn the power on only after confirming that all cables are connected correctly.
B601 RS and B601 DM look similar. Make sure you distinguish between them.
:::


### Mount and Connect the reBot Arm 102 (Leader Arm)

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-1-connect-leader-dm-en.webp" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">1</span>
<div className="rebot-step-content">
      <h4>Mount the reBot Arm 102</h4>
      <p className="rebot-step-label">Step 1</p>

Use woodworking clamps to secure the reBot Arm 102 to a flat tabletop. Gently push the base to confirm that it does not move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">2</span>
<div className="rebot-step-content">
      <h4>Connect the Cables</h4>
      <p className="rebot-step-label">Step 2</p>

The connections consist of two paths:

* **Signal path (arm -> USB-C cable -> computer)**
  1. Prepare a USB-C cable to connect the arm to the computer (**do not plug it into the computer yet; connect it when you reach serial-port binding and scan for devices**).

* **Power path (arm -> 12 V 2 A power supply -> power strip)**
  1. Connect the **12 V 2 A power adapter** to the arm's power connector.
  2. Connect the adapter to the power strip to power on the arm.



---

</div>
</section>

</div>

### Mount and Connect the B601 RS (Follower Arm)
<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-follower-wiring-overview-rs-en.png" />
</div>

<div className="rebot-step-flow">
<section className="rebot-step-item">
    <span className="rebot-step-number">4</span>
<div className="rebot-step-content">
      <h4>Mount the B601 RS</h4>
      <p className="rebot-step-label">Step 4</p>

Use G-clamps to secure the B601 RS to a flat tabletop. Gently rotate the arm left and right to confirm that the base does not move.

</div>
</section>

<section className="rebot-step-item">
    <span className="rebot-step-number">5</span>
<div className="rebot-step-content">
      <h4>Connect the Cables</h4>
      <p className="rebot-step-label">Step 5</p>

Make sure the power is disconnected before starting. The connections consist of two paths:

* **Signal path (arm -> signal separation board -> USB-CAN -> computer)**
  1. Use an XT30 2+2 cable to connect the arm base to the signal separation module.
  2. Cut the 2-pin cable. Connect one end to the signal separation module; connect the red wire on the other end to H on the USB-CAN and the black wire to L.
  3. Connect one end of the USB-CAN to the computer through the USB extension cable (**do not plug it into the computer yet; connect it when serial-port binding is ready and scan for devices**).

* **Power path (arm -> signal separation board -> 48 V 12.5 A power supply -> outlet)**
  1. Use an XT30 2+2 cable to connect the arm base to the signal separation module.
  2. Use the power XT30 cable to connect the signal separation module to the 48 V 12.5 A power supply.
  3. Connect the power supply to the outlet. After confirming that the arm is secured, the cables are correct, and the surrounding area is clear, turn on the power.

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-rs/02-2-connect-follower-rs-en.webp" />
</div>


---

</div>
</section>

</div>

## Calibrate the Robotic Arm

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1KFo7BiE1h&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

Next, you need to connect the power supply and data cable to your reBot B601-RS robot for calibration to ensure that the leader and follower arms have the same position values when they are in the same physical position. This calibration is essential because it allows a neural network trained on one reBot B601-RS robot to work on another. If you need to recalibrate the robotic arm, please completely delete the files under `~/.cache/huggingface/lerobot/calibration/robots` or `~/.cache/huggingface/lerobot/calibration/teleoperators` and recalibrate the robotic arm. Otherwise, an error prompt will appear. The calibration information for the robotic arm will be stored in the JSON files under this directory.

<Tabs>
<TabItem value="follower-arm" label="Follower Arm">

:::tip
If you cannot connect to the follower, please navigate to the getting started wiki and try using the motorbridge-provided interface to test whether the robotic arm is functioning properly.
:::

B601-RS only needs to be calibrated once after assembly. Here is the calibration command. Refer to the figure for the zero position (gripper fully closed).

```bash

# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up

lerobot-calibrate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan
```

  <div align="center">
      <img width={800}
      src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rs_0pos.jpg" />
  </div>

If you use Jetson (Jetpack 6.x), please use the following instructions to find the CAN port number corresponding to your Jetson.

```bash
for i in /sys/class/net/can*; do
    [ "$(basename "$(readlink -f "$i/device/driver" 2>/dev/null)")" = "pcan" ] && basename "$i"
done
```

output:

```
cam2  # also maybe can0,can1,can x
```

The port number for all subsequent follower commands must match the output here.

If your Jetson lacks the PCAN driver, communication will consistently fail. Refer to the Jetson PCAN driver installation guide in the [Quick Start](https://wiki.seeedstudio.com/rebot_b601_rs_getting_started/#3pcan-usb) section.

</TabItem>
<TabItem value="leader-arm" label="Leader Arm">

The calibration steps are crucial and will directly affect whether the robotic arm runs normally. Please follow the process strictly.

:::tip
**reBot 102 leader Calibration Notes**:

- When calibration starts, each servo's current position on reBot Arm 102 will be **reset to zero**
- `joint_ranges` (joint limits) are taken from the configuration file `config_rebot_arm_102_leader.py`, not from calibration data
- If a joint always seems stuck near a limit, check the `joint_ranges` configuration first
- Joint directions are defined in the configuration file. If directions don't match, modify the configuration rather than recalibrating
- reBot 102 leader uses a USB-to-UART module, typically mapped to `/dev/ttyUSB*`
- Use `ls /dev/ttyUSB*` to check the actual port number

If this is the first connection, you may get an error that `/dev/ttyACM0` cannot be found. This is because brltty is occupying the serial port. Please execute the following steps:

```bash
sudo dmesg | grep ttyUSB #Check the last line shows "disconnected"
sudo apt remove brltty #Remove brltty
```

:::

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/102_zeroposition.jpg" />
</div>

Following the prompts, move the leader arm to the zero position shown above,

```bash
sudo chmod 666 /dev/ttyUSB0

lerobot-calibrate \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```

Keep it still, then press Enter until calibration is complete.
After calibration, enter the following command to test the leader arm.

```bash
python ./lerobot-teleoperator-rebot-arm-102/examples/read_raw_angles.py \
      --port /dev/ttyUSB0

#If you observe terminal output similar to the following printing continuously, and when at the zero position shown above, all joint output values are 0, then leader calibration is complete.
#shoulder_pan=    0.00  shoulder_lift=    0.00  elbow_flex=    0.00  wrist_flex=    0.00  wrist_yaw=    0.00  wrist_roll=    0.00  gripper=    0.00
```

</TabItem>
</Tabs>

## Teleoperate

:::danger
**All robotic arm movement scenarios require the same attention!**

During teleoperation, if the master-slave robotic arm experiences power disconnection, poor power contact, or signal line detachment, you must first stop the program code and return the robotic arm to its home zero position. Only then reconnect the power supply and restart the program. This prevents data disorder from causing robotic arm runaway and potential safety hazards.

:::

First grant permissions to the serial ports:

```bash
# leader
sudo chmod 666 /dev/ttyUSB*
# follower
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

Run teleoperation:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader
```
<!-- <div class="video-container">
    <iframe
        width="900"
        height="600"
        src="https://player.bilibili.com/player.html?bvid=BV1A6JM62EeK&page=1&high_quality=1&danmaku=0&autoplay=0&muted=1"
        scrolling="no"
        border="0"
        frameborder="no"
        framespacing="0"
        allowfullscreen="true">
    </iframe>
</div> -->

## Add Cameras

<Tabs>
<TabItem value="realsense" label="RealSense D435i / D405">

RealSense depth cameras can provide RGB-D perception for LeRobot and are suitable for tasks such as object recognition, point cloud reconstruction, and tabletop manipulation. The recommended models here are **RealSense D405** and **RealSense D435i**.

**RealSense D405**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/RealSense-D405-3D-Camera-p-6758.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D405">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

The RealSense D405 is a short-range stereo depth camera designed for high-precision close-range tasks such as tabletop robotic manipulation, with a typical working range of **7 cm to 50 cm**.

**RealSense D435i**

<div align="center">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Intel-RealSense-Depth-Camera-D435i-p-4423.html" target="_blank" rel="noopener noreferrer" aria-label="Buy RealSense D435i">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

The RealSense D435i combines depth sensing, RGB imaging, and an IMU, making it suitable for mid- to close-range applications such as 3D reconstruction, SLAM, and robotic environment perception.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Switch to the Camera Branch</h4>
    <p className="rebot-step-label">Step 1</p>

Current camera support is available on the `DepthCameraSupport` branch:

```bash
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Confirm the current branch:

```bash
git branch --show-current
```

Expected output:

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Install RealSense</h4>
    <p className="rebot-step-label">Step 2</p>

If you only use RealSense:

```bash
pip install -e ".[realsense]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Grant USB Device Permissions</h4>
    <p className="rebot-step-label">Step 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Detect Cameras</h4>
    <p className="rebot-step-label">Step 4</p>

```bash
lerobot-find-cameras realsense
```

This step will output:

- Camera model
- Serial number
- USB information
- Default stream configuration

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Run the RealSense Example</h4>
    <p className="rebot-step-label">Step 5</p>

Dual RealSense test:

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    d435i_color: {
      type: realsense_d435i_color,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d435i_depth: {
      type: realsense_d435i_depth,
      serial_number_or_name: "419522072950",
      width: 640,
      height: 480,
      fps: 30,
      max_depth_m: 2.0,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    },
    d405_color: {
      type: realsense_d405_color,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      color_stream_format: rgb8,
      rotation: 0,
      warmup_s: 1
    },
    d405_depth: {
      type: realsense_d405_depth,
      serial_number_or_name: "409122273421",
      width: 640,
      height: 480,
      fps: 30,
      depth_alpha: 0.03,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Review the Parameter Settings</h4>
    <p className="rebot-step-label">Step 6</p>

- `depth_alpha` controls the scaling factor of the depth image and can be adjusted based on the display result and target distance range.
- If you connect three or more depth cameras, it is recommended to reduce `fps` to `15` to improve overall stability.
- It is recommended to keep the resolution at `640x480` for a better balance of stability and real-time performance.

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="orbbec-gemini2" label="Orbbec Gemini 2 / 305 / 336">

<div align="center">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" />
</div>
<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Orbbec-Gemini-2-3D-Camera-p-6464.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

providing synchronized RGB and depth streams with precise depth-to-color alignment. Combined with stereo depth sensing and a built-in 6-axis IMU, it is well suited for robotic tasks such as object detection, 3D perception, mapping, and navigation. Its compact design and full Orbbec SDK support make it suitable for both research and real-world deployment.

<div align="center">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" />
</div>

Gemini 336 is a new member of the Gemini 330 series. It inherits the strong depth performance of Gemini 335 and further improves depth imaging quality in reflective indoor areas, dark regions in high-dynamic scenes, and bright outdoor environments. For robotics applications, it can provide more stable, high-quality depth data for tasks such as perception, localization, and manipulation.

You can also try the Orbbec workflow below with Gemini 305. The Orbbec Python SDK supports this model, but this tutorial does not provide hardware validation of Gemini 305 with LeRobot. Detect the camera and confirm its color and depth stream profiles before teleoperation or data collection.

<div className="rebot-step-flow">
<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Switch to the Camera Branch</h4>
    <p className="rebot-step-label">Step 1</p>

Current camera support is available on the `DepthCameraSupport` branch:

```bash
cd ~/rebot_lerobot/lerobot
git checkout DepthCameraSupport
git pull origin DepthCameraSupport
```

Confirm the current branch:

```bash
git branch --show-current
```

Expected output:

```bash
DepthCameraSupport
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Install Orbbec</h4>
    <p className="rebot-step-label">Step 2</p>

```bash
pip install -e ".[orbbec]"
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Grant USB Device Permissions</h4>
    <p className="rebot-step-label">Step 3</p>

```bash
sudo chmod a+rw /dev/bus/usb/*/*
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Detect Cameras</h4>
    <p className="rebot-step-label">Step 4</p>

```bash
lerobot-find-cameras orbbec
```

This step will output:

- Camera model
- Serial number
- USB information
- Default stream configuration

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Run the Orbbec Example</h4>
    <p className="rebot-step-label">Step 5</p>

Single Orbbec test: replace both instances of `YOUR_CAMERA_SERIAL` with the detected serial number of the same camera. The resolutions and frame rate below are examples, not a validated Gemini 305 configuration. Change them to profiles supported by your camera, and use the same frame rate for both streams.

The later data collection and inference examples use OpenCV cameras by default. For Gemini 305, replace their `--robot.cameras` values with your verified Orbbec configuration and keep the camera keys consistent between collection and inference.

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras='{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "YOUR_CAMERA_SERIAL",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }' \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

  </div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Review the Parameter Settings</h4>
    <p className="rebot-step-label">Step 6</p>

- `depth_alpha` controls the scaling factor of the depth image. A good starting point is `0.2`, then you can fine-tune it based on the display result.
- If you connect three or more depth cameras, it is recommended to reduce `fps` to `15` for better stability.
- Color and depth may use different resolutions, but each resolution, frame rate, and format must be supported by the camera. The driver requests `RGB` for color and `Y16` for depth. The detection command reports default profiles, not the full list; see the [Orbbec Python SDK](https://github.com/orbbec/pyorbbecsdk) to query supported profiles.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number">7</span>
  <div className="rebot-step-content">
    <h4>Troubleshoot Common Issues</h4>
    <p className="rebot-step-label">Step 7</p>

If you see the following error:

```bash
No Orbbec camera found for 'XXXX'
```

it usually means the serial number in the configuration does not match the currently connected device. Run:

```bash
lerobot-find-cameras orbbec
```

Then confirm the actual `serial` and update `serial_number_or_name` in your command.

**💡 Author and Contribution**

- Author: Zhang Jiaquan, Wang Wenzhao - South China Normal University

</div>
</section>
</div>

</div>

</TabItem>

<TabItem value="generic-camera" label="Generic Camera">

To instantiate a camera, you need a camera identifier. This identifier might change if you reboot your computer or re-plug your camera, a behavior mostly dependant on your operating system.

To find the camera indices of the cameras plugged into your system, run the following script:

```bash
lerobot-find-cameras opencv # or realsense for Intel Realsense cameras
```

The terminal will print relevant camera information.

```markdown
--- Detected Cameras ---
Camera #0:
  Name: OpenCV Camera @ 0
  Type: OpenCV
  Id: 0
  Backend api: AVFOUNDATION
  Default stream profile:
    Format: 16.0
    Width: 1920
    Height: 1080
    Fps: 15.0
--------------------
(more cameras ...)
```

You can find the pictures taken by each camera in the `~/lerobot/outputs/captured_images` directory.

:::warning
When using Intel RealSense cameras in **macOS**, you could get this error: **"Error finding RealSense cameras: failed to set power state"**. This can be solved by running the same command with `sudo` permissions. Note that using RealSense cameras in **macOS** is unstable.
:::

After that, you will be able to display the cameras on your computer while you are teleoperating by running the following code. This is useful to prepare your setup before recording your first dataset.

```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

:::tip
Images in the `fourcc: "MJPG"` format are compressed. You can try higher resolutions, and you may also attempt the `YUYV` format. However, the latter will reduce the image resolution and FPS, leading to lag in the robotic arm's operation. Currently, under the `MJPG` format, it can support 3 cameras at a resolution of `1920*1080` while maintaining `30FPS`. However, connecting 2 cameras to a computer via the same USB HUB is still not recommended.
:::

If you have more cameras, you can change the `--robot.cameras` parameter to add them. You should note the format of the `index_or_path`, which is determined by the last digit of the camera ID output by `lerobot-find-cameras opencv`.

For example, if you want to add a camera:

<!-- TODO: reBot multi-camera configuration command -->
```bash
lerobot-teleoperate \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true
```

</TabItem>

<TabItem value="camera-mount" label="Camera Mount">

**Camera Mount Installation**

Fix the camera position for clean data collection. It supports free multi-angle adjustment, including top-down + wrist and top-down + side views. It works with regular USB cameras and depth cameras such as D435i, D405, and Gemini 2. Compatible with SO-ARM101 and reBot robotic arms. It can be used with the data collection experiment box, and you can reuse downloaded datasets and models out of the box.

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>Buy Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</TabItem>
</Tabs>

## Dataset Collection

<!-- <div class="video-container">
<iframe width="900" height="600" src="//player.bilibili.com/player.html?bvid=BV1W3okBNEAJ&autoplay=0&muted=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div> -->

<Tabs>
<TabItem value="local-dataset" label="Save Locally">

<!-- TODO: reBot local data collection command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=false \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

Among them, `repo_id` can be modified customarily, and `push_to_hub=false`. Finally, the dataset will be saved in the `~/.cache/huggingface/lerobot` directory in the home folder, where the aforementioned `seeed_rebot_b601_rs/test` folder will be created.

</TabItem>

<TabItem value="hugging-face-hub" label="Upload to Hugging Face Hub">

- If you want to use the Hugging Face Hub features for uploading your dataset and you haven't previously done it, make sure you've logged in using a write-access token, which can be generated from the [Hugging Face settings](https://huggingface.co/settings/tokens):

```bash
hf auth login --token ${HUGGINGFACE_TOKEN} --add-to-git-credential
```

Store your Hugging Face repository name in a variable to run these commands:

```bash
HF_USER=$(hf auth whoami --quiet)
echo $HF_USER
```

Record 5 episodes and upload your dataset to the Hub:

<!-- TODO: reBot data collection and upload to Hugging Face command -->
```bash
lerobot-record \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.id=follower1 \
    --robot.can_adapter=socketcan \
    --robot.cameras="{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}" \
    --teleop.type=rebot_arm_102_leader \
    --teleop.port=/dev/ttyUSB0 \
    --teleop.id=rebot_arm_102_leader \
    --display_data=true \
    --dataset.repo_id=${HF_USER}/record-test \
    --dataset.num_episodes=5 \
    --dataset.single_task="Grab the black cube" \
    --dataset.push_to_hub=true \
    --dataset.episode_time_s=30 \
    --dataset.reset_time_s=30
```

You will see a lot of lines appearing like this one:

```bash
INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)
```

</TabItem>
</Tabs>

**Record Function**

The **record** function provides a suite of tools for capturing and managing data during robot operation.

**1. Data Storage**

- Data is stored using the `LeRobotDataset` format and is stored on disk during recording.
- By default, the dataset is pushed to your Hugging Face page after recording.
- To disable uploading, use: `--dataset.push_to_hub=False`.

**2. Checkpointing and Resuming**

- Checkpoints are automatically created during recording.
- To resume after an interruption, re-run the same command with: `--resume=true`

⚠️ **Important Note**: When resuming, set `--dataset.num_episodes` to the number of additional episodes to record (not the targeted total number of episodes in the dataset).

- To start recording from scratch, **manually delete** the dataset directory.

**3. Recording Parameters**

Set the flow of data recording using command-line arguments:

| Parameter | Description | Default |
| ------ | ------ | -------- |
| --dataset.episode_time_s | Duration per data episode (seconds) | 60 |
| --dataset.reset_time_s | Environment reset time after each episode (seconds) | 60 |
| --dataset.num_episodes | Total episodes to record | 50 |

**4. Keyboard Controls During Recording**

Control the data recording flow using keyboard shortcuts:

| Key | Action |
| ---- | ------ |
| → (Right Arrow) | Early-stop current episode/reset; move to next. |
| ← (Left Arrow) | Cancel current episode; re-record it. |
| ESC | Stop session immediately, encode videos, and upload dataset. |

:::tip
If your keyboard presses are not responding, you may need to downgrade your pynput version, such as installing version 1.6.8.

```bash
pip install pynput==1.6.8
```

:::

**Tips for Gathering Data**

- **Task Suggestion**: Grasp objects at different locations and place them in a bin.
- **Scale**: Record ≥50 episodes (10 episodes per location).
- **Consistency**:
  - Keep cameras fixed.
  - Maintain identical grasping behavior.
  - Ensure manipulated objects are visible in camera feeds.
- **Progression**:
  - Start with reliable grasping before adding variations (new locations, grasping techniques, camera adjustments).
  - Avoid rapid complexity increases to prevent failures.

💡 **Rule of Thumb**: You should be able to do the task yourself by only looking at the camera images on the screen.

If you want to dive deeper into this important topic, you can check out the [blog post](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset) we wrote on what makes a good dataset.

**Troubleshooting**

Linux-specific Issue:
If Right Arrow/Left Arrow/ESC keys are unresponsive during recording:

- Verify the `$DISPLAY` environment variable is set (see [pynput limitations](https://pynput.readthedocs.io/en/latest/limitations.html)).

## Visualize the Dataset

```bash
echo ${HF_USER}/rebot_test
```

If you uploaded the data, you can also visualize it locally with the following command:

```bash
lerobot-dataset-viz \
  --repo-id ${HF_USER}/rebot_test \
  --episode-index 0 \
  --display-compressed-images=false
```

If you used `--dataset.push_to_hub=false` and didn't upload the data, you can also visualize it locally with:

```bash
lerobot-dataset-viz \
  --repo-id seeed_rebot_b601_rs/test \
  --episode-index 0 \
  --display-compressed-images=false
```

Here, `seeed_rebot_b601_rs/test` is the custom `repo_id` name defined during data collection.

## Replay an Episode

:::tip
Unstable, can be skipped or tried.
:::

Now, try replaying the first dataset on your robot:

<!-- TODO: reBot dataset replay command -->
```bash
lerobot-replay \
    --robot.type=seeed_b601_rs_follower \
    --robot.port=can0 \
    --robot.can_adapter=socketcan \
    --robot.id=follower1 \
    --dataset.repo_id=seeed_rebot_b601_rs/test \
    --dataset.episode=0
```

At this point, the robot should perform the same actions as when you teleoperated during recording.

## Training and Evaluation

<Tabs>
<TabItem value="act" label="ACT">

Refer to the official tutorial [ACT](https://huggingface.co/docs/lerobot/act)

**Training**

To train a policy to control your robot, use the `lerobot-train` command. Some parameters are required. Here is an example command:

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/rebot_test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --steps=300000
```

**If you want to train on a local dataset, make sure the `repo_id` matches the name used during data collection and add `--policy.push_to_hub=false`.**

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --job_name=act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::tip

If you are using an RTX 50 series GPU, you need to add `--dataset.video_backend=pyav` to bypass missing APIs in the preview version of torchvision. The training command becomes:

```bash
lerobot-train \
  --dataset.repo_id=seeed_rebot_b601_rs/test \
  --dataset.video_backend=pyav \
  --policy.type=act \
  --output_dir=outputs/train/act_rebot_test \
  --policy.device=cuda \
  --trackio.enable=false \
  --policy.push_to_hub=false \
  --steps=300000
```

:::

Command Explanation

- **Dataset specification**: We provide the dataset via the parameter `--dataset.repo_id=${HF_USER}/rebot_test`.
- **Training steps**: We modify the number of training steps using `--steps=300000`. The algorithm defaults to 800000 steps; adjust based on your task difficulty. You can set it higher if unsure, since checkpoints are generated during training and evaluation can resume from any checkpoint.
- **Policy type**: We provide the policy with `--policy.type=act`. Similarly, you can switch between policies such as [`act`, `diffusion`, `pi0`, `pi0fast`, `sac`, `smolvla`]. This will load the configuration from `configuration_act.py`. Importantly, this policy will automatically adapt to your robot's motor states, motor actions, and the number of cameras, as this information is already stored in your dataset.
- **Device selection**: We provide `--policy.device=cuda` because we are training on an Nvidia GPU, but you can use `--policy.device=mps` for training on Apple Silicon.
- **Visualization tool**: LeRobot v0.7.0 replaces Weights & Biases with **Trackio** (`--wandb.*` flags have been removed). Enable logging with `--trackio.enable=true` (view locally via `trackio show --project lerobot`), and optionally pass `--trackio.space_id=${HF_USER}/my_trackio_space` to sync runs to a Hugging Face Space.

**Evaluation**

In LeRobot v0.7.0, policy deployment and evaluation are unified under the `lerobot-rollout` command. For example, run the following command to load your trained checkpoint and perform autonomous evaluation on the real robot:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

1. The `--policy.path` parameter indicates the path to the weight file of your policy training results (e.g., `outputs/train/act_rebot_test/checkpoints/last/pretrained_model`). If you upload the model weights to the Hub, you can also use the model repository (e.g., `${HF_USER}/act_rebot_test`).
2. `--strategy.type=base` runs autonomous policy inference without recording data. If you want to record evaluation videos and trajectories as a dataset, use `--strategy.type=sentry` and add `--dataset.repo_id=seeed/eval_test123` and `--dataset.single_task="..."`.
3. If you encounter `File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'` when recording evaluation datasets, delete the corresponding `eval_` folder first and re-run the command.
4. When encountering `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, note that camera keys like `front` and `side` in `--robot.cameras` must strictly match those used when collecting the dataset.

</TabItem>

<TabItem value="smolvla" label="SmolVLA">

Refer to the official tutorial [SmolVLA](https://huggingface.co/docs/lerobot/smolvla).

SmolVLA is a **lightweight robot foundation model** provided by Hugging Face. It is designed to let you take your own recorded LeRobot dataset and **fine-tune it quickly** to get results on real robots.

Simply put, its inputs/outputs are:

- Input: multi-camera footage + robot's current state (sensors/joints, etc.) + a natural language task instruction
- Output: a continuous action chunk to drive the robotic arm to execute the task

```bash
pip install -e ".[smolvla]"
```

**Collecting Datasets (Recommended)**

SmolVLA is a "foundation model". To perform well on your tabletop, with your cameras, gripper, and objects, you typically need to fine-tune it with your own data.

- Start with ~50 episodes (too few may lead to poor learning/generalization).
- If your task has "variables" (e.g., different cube positions on the table), ensure each variation has enough demonstrations:
  - Example: 5 positions × 10 episodes each = 50 episodes
- Experience: Recording only 25 episodes is often insufficient. Both data quality and quantity matter.

**Training**

Use `smolvla_base` (the pretrained 450M model) as a starting point and fine-tune on your dataset. The official example trains for 20k steps; on a single A100 this takes about 4 hours (for reference only; actual time varies by hardware).

If you don't have a GPU available, consider training via a Colab notebook (see the official tutorial).

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --dataset.repo_id=${HF_USER}/mydataset \
  --batch_size=64 \
  --steps=20000 \
  --output_dir=outputs/train/my_smolvla \
  --job_name=my_smolvla_training \
  --policy.device=cuda \
  --trackio.enable=true
```

Tips:

- If you run out of memory, reduce `--batch_size` first. Once it runs, gradually increase it.
- For available parameters: `lerobot-train --help`

**Evaluation**

The evaluation phase uses `lerobot-rollout` to load your fine-tuned model and execute the task on the robot. To record evaluation episodes, switch `--strategy.type=base` to `--strategy.type=sentry` and specify `--dataset.repo_id`.

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/FINETUNE_MODEL_NAME \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Grasp a lego block and put it in the bin." \
  --display_data=false \
  --duration=60
```

How to fill in parameters:

- `--robot.port`: Change to the port recognized on your machine (commonly `can0` or `/dev/ttyACM0`).
- `--robot.id`: Your robot ID (must match what you used during calibration/recording).
- `--robot.cameras`: Change to your real camera `index_or_path`, and ensure camera keys (e.g., `front`, `side`) match exactly what you used when recording the dataset.
- `--task`: Should match the task description used when recording the dataset; you can also add `--interactive=true` to steer subtasks interactively from the CLI.
- `--policy.path`:
  - If the model is local: fill in the weight path under the training output directory (e.g., `outputs/train/my_smolvla/checkpoints/last/pretrained_model`)
  - If the model is on Hub: fill in `${HF_USER}/FINETUNE_MODEL_NAME`

Optional: If you want human-in-the-loop teleoperation intervention during evaluation (DAgger mode), set `--strategy.type=dagger` and add teleop parameters (configured for your device):

```bash
--strategy.type=dagger \
--teleop.type=rebot_arm_102_leader \
--teleop.port=/dev/ttyUSB0 \
--teleop.id=rebot_arm_102_leader
```

</TabItem>

<TabItem value="pi0" label="Pi0">

Refer to the official tutorial [Pi0](https://huggingface.co/docs/lerobot/pi0).

π₀ (Pi0) is a **Vision-Language-Action** model proposed by Physical Intelligence for more "general" robot control. You can think of it as: it can both see camera images and understand a natural language instruction, then output actions to control the robotic arm.

Using it in LeRobot is simply: just set the policy type to `--policy.type=pi0` during training (no need to repeat the general training/evaluation concepts covered in the ACT section).

```bash
pip install -e ".[pi]"
```

:::tip
If you are using an older version of LeRobot (e.g., 0.4.0), you may need to install the `pi` dependency from the GitHub source (the official documentation will fix this in a subsequent patch):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Training**

```bash
lerobot-train \
  --policy.type=pi0 \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --job_name=pi0_training \
  --output_dir=outputs/pi0_training \
  --policy.pretrained_path=lerobot/pi0_base \
  --policy.repo_id=${HF_USER}/my_pi0_policy \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --trackio.enable=false
```

Common parameters (only Pi0-specific / most frequently adjusted):

- `--policy.pretrained_path=lerobot/pi0_base`: Base model. Official also provides `lerobot/pi0_libero` (Libero dataset-oriented version), you can try switching based on your task.
- `--policy.compile_model=true`: Enables compilation optimization, training may be faster (first compilation is slower).
- `--policy.gradient_checkpointing=true`: Significantly saves VRAM, suitable when VRAM is tight.
- `--policy.dtype=bfloat16`: Mixed precision, more friendly for speed/VRAM (recommended when hardware supports it).
- `--policy.train_expert_only=true` (VRAM saving trick): Freezes the large model (VLM) part, only trains the "action expert" and projection layers; saves more VRAM but trainable capacity is more limited, suitable for getting started first or quick experiments with small data.

**Evaluation**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="pi05" label="Pi0.5">

Refer to the official tutorial [Pi0.5](https://huggingface.co/docs/lerobot/pi05).

π₀.₅ (Pi0.5) is also a **Vision-Language-Action** model proposed by Physical Intelligence, which can be understood as an "upgraded version" of π₀, with a focus on enhanced **open-world generalization** capability: not only performing well in fixed scenarios seen during training, but also completing tasks more reliably in new rooms, with new objects, and in new arrangements.

The "generalization" it addresses can be roughly divided into three levels (examples for understanding):

- **Physical layer**: Grasping an unfamiliar spoon/plate by knowing how to hold it (handle/edge), and operating in cluttered environments.
- **Semantic layer**: Understanding "where to put things / which tool to use", e.g., shoes should go in the shoe cabinet, clothes in the laundry basket.
- **Environmental layer**: Adapting to more realistic "messy" scenarios, such as homes, offices, hospitals, etc.

To use it in LeRobot: just set the policy type to `--policy.type=pi05`.

```bash
pip install -e ".[pi]"
```

:::tip
If you are using an older version of LeRobot (e.g., 0.4.0), you may need to install the `pi` dependency from the GitHub source (the official documentation will fix this in a subsequent patch):

```bash
pip install "lerobot[pi]@git+https://github.com/huggingface/lerobot.git"
```

:::

**Training**

```bash
lerobot-train \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=pi05 \
  --output_dir=outputs/pi05_training \
  --job_name=pi05_training \
  --policy.repo_id=${HF_USER}/my_pi05_policy \
  --policy.pretrained_path=lerobot/pi05_base \
  --policy.compile_model=true \
  --policy.gradient_checkpointing=true \
  --policy.dtype=bfloat16 \
  --policy.freeze_vision_encoder=false \
  --policy.train_expert_only=false \
  --steps=3000 \
  --policy.device=cuda \
  --batch_size=32 \
  --trackio.enable=false
```

Common parameters (Pi0.5 related):

- `--policy.pretrained_path=lerobot/pi05_base`: Base model. Official also provides `lerobot/pi05_libero`.
- `--policy.train_expert_only=true` (VRAM saving trick): Freezes the large model (VLM) part, only trains the "action expert" and projection layers.
- `--policy.normalization_mapping=...`: If your dataset normalization statistics don't match / are missing, you can use this mapping to force a normalization method.

If your dataset doesn't have quantile statistics (required by some versions/formats), the official also provides a conversion script approach: complete/convert the dataset statistics before training (refer to official docs for details).

**Evaluation**

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --task="Put lego brick into the transparent box" \
  --display_data=false \
  --duration=60
```

</TabItem>

<TabItem value="groot-n15" label="GR00T N1.5">

Please refer to the official tutorial [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 is an open foundation model provided by NVIDIA for more general robot reasoning and skill learning. It is a **cross-embodiment** model: it can take multimodal inputs such as **language** and **images**, and execute manipulation tasks across different environments.

The key to using it in LeRobot is setting the policy type to `--policy.type=groot`. Note: GR00T N1.5 currently has higher environment requirements (depends on FlashAttention and requires a CUDA GPU). It is recommended to get ACT / Pi0 working first before trying GR00T.

**Installation (Important)**

As per the official documentation, GR00T N1.5 requires **flash-attn** to work, and can only be used on **CUDA-capable devices**.

Recommended steps (execute in order):

1. Set up the base environment first (Python, CUDA, drivers, etc.) following the installation guide. **Do not install `lerobot` in this step**.
2. Install PyTorch (version range as per official requirements):

```bash
pip install "torch>=2.2.1,<2.8.0" "torchvision>=0.21.0,<0.23.0"
```

:::tip
If you are using RTX 50 series, you need: Python=3.10, CUDA=12.8, Torch=2.7.1

```bash
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128
```

:::

3. Install flash-attn dependency and flash-attn itself:

```bash
pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"
```

:::tip
If you are using RTX 50 series, you need: flash_attn=2.8.0

```bash
pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation
```

:::

4. Install LeRobot's groot dependency:

```bash
pip install "lerobot[groot]"
```

:::tip
If flash-attn installation fails, it's usually related to (1) PyTorch/CUDA version mismatch, (2) missing build dependencies, or (3) environment being too new/too old. In this case, refer to the official GR00T documentation and PyTorch installation guide first.
:::

**Training (Fine-tuning)**

The official provides a multi-GPU training example (`accelerate launch --multi_gpu ...`). If you only have one GPU, you can also try running it in single-process mode first (support / parameter details are subject to the official documentation).

Multi-GPU (variables need to be replaced):

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=$NUM_GPUS \
  $(which lerobot-train) \
  --output_dir=$OUTPUT_DIR \
  --save_checkpoint=true \
  --batch_size=$BATCH_SIZE \
  --steps=$NUM_STEPS \
  --save_freq=$SAVE_FREQ \
  --log_freq=$LOG_FREQ \
  --policy.push_to_hub=true \
  --policy.type=groot \
  --policy.repo_id=$REPO_ID \
  --policy.tune_diffusion_model=false \
  --dataset.repo_id=$DATASET_ID \
  --trackio.enable=true \
  --job_name=$JOB_NAME
```

Parameter explanation (most commonly modified):

- `--dataset.repo_id`: Your training dataset (`username/dataset_name` on Hub or local cache corresponding `repo_id`).
- `--output_dir`: Training output directory (weights/checkpoints will be placed here).
- `--steps`, `--batch_size`: Training steps and batch size. Large models are sensitive to VRAM; if it doesn't run, reduce `batch_size` first.
- `--policy.repo_id`: If you want to push the model to Hub, fill in the model repository name you want to create.

**Evaluation (Running on the Robot)**

After training, you can use `lerobot-rollout` for on-robot evaluation just like other policies. For reBot B601-RS single-arm users, refer to the following command:

```bash
lerobot-rollout \
  --strategy.type=base \
  --policy.path=${HF_USER}/groot-rebot \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30} }' \
  --task="Grab the black cube and put it in the box" \
  --display_data=true \
  --duration=60
```

License: This model follows the Apache 2.0 license (consistent with the original GR00T repository).

</TabItem>

<TabItem value="peft" label="PEFT (Optional)">

PEFT (Parameter-Efficient Fine-Tuning) is a set of "parameter-efficient adaptation" methods and tools for adapting large pretrained models to new tasks **without updating all model parameters**. For LeRobot's pretrained policies (e.g., SmolVLA, π₀, etc.), you can typically train only a small number of "adapter" parameters (e.g., LoRA) to achieve near full fine-tuning results while reducing VRAM usage and training cost.

**Installation**

Install LeRobot's optional `peft` dependency to use PEFT-related parameters:

```bash
# Method 1: Source installation (in the lerobot root directory)
pip install -e ".[peft]"
```

```bash
# Method 2: pip installation
pip install "lerobot[peft]"
```

For more adaptation methods and concept explanations, refer to the official documentation:
[🤗 PEFT Documentation](https://huggingface.co/docs/peft/index)

**Example: Fine-tuning SmolVLA with LoRA (Libero's libero_spatial subtask)**

The following example shows how to perform LoRA fine-tuning of `lerobot/smolvla_base` on the `HuggingFaceVLA/libero` dataset. Parameter names are based on the current LeRobot version; also refer to `lerobot-train --help`.

```bash
lerobot-train \
  --policy.path=lerobot/smolvla_base \
  --policy.repo_id=${HF_USER}/my_libero_smolvla_peft \
  --policy.use_peft=true \
  --dataset.repo_id=HuggingFaceVLA/libero \
  --env.type=libero \
  --env.task=libero_spatial \
  --output_dir=outputs/train/my_libero_smolvla_peft \
  --job_name=my_libero_smolvla_peft \
  --policy.device=cuda \
  --steps=10000 \
  --batch_size=32 \
  --optimizer.lr=1e-3 \
  --peft.method_type=LORA \
  --peft.r=64 \
  --peft.lora_alpha=64
```

**Key PEFT Parameters**

- `--policy.use_peft=true`: Explicitly enables LoRA / PEFT training in LeRobot v0.7.0 (instead of silently falling back to full fine-tuning).
- `--peft.method_type`: Select the PEFT method. LoRA (Low-Rank Adapter) is one of the most commonly used methods.
- `--peft.r`: LoRA rank. Generally, higher rank means stronger expressive capacity, but also more parameters and VRAM usage.
- `--peft.lora_alpha`: LoRA scaling factor (commonly set equal to `r`, e.g., `64`).

**Specifying Layers to Inject LoRA (Optional)**

By default, PEFT typically injects LoRA into the most critical projection layers of the model (e.g., attention's `q_proj`, `v_proj`, etc.), and may additionally cover state/action-related projection layers. If you need to target different layers, use `--peft.target_modules` to specify target layers.

Common patterns include:

1) By module name suffix list (example):

```bash
--peft.target_modules="['q_proj', 'v_proj']"
```

2) Using a regular expression (example, adjust according to actual module names):

```bash
--peft.target_modules='(model\\.vlm_with_expert\\.lm_expert\\..*\\.(down|gate|up)_proj|.*\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'
```

**Specifying Certain Layers for Full Training (Optional)**

If you want certain modules to be "fully trained" (instead of only injecting LoRA), use `--peft.full_training_modules` to specify them. For example, only fully train `state_proj`:

```bash
--peft.full_training_modules="['state_proj']"
```

**Learning Rate Recommendations (Experience Values)**

LoRA's learning rate can typically be an order of magnitude larger than full fine-tuning (common experience: ~10x). For example, full fine-tuning commonly uses `1e-4`, while LoRA can start from `1e-3`; if you have learning rate decay (scheduler) enabled, the final learning rate is also commonly set around `1e-4` as a reference.

</TabItem>

<TabItem value="multi-gpu" label="Multi-GPU (Optional)">

**1. Training Steps**

**Method One: Multi-GPU Training via Command-Line Arguments**

First, install the training acceleration system in your lerobot environment:

```bash
pip install accelerate
```

Then run the following command to start multi-GPU training:

```bash
accelerate launch \
  --multi_gpu \
  --num_processes=2 \
  $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --trackio.enable=true
```

Key parameter explanation:

- `--multi_gpu`: Enable multi-GPU training
- `--num_processes=2`: Number of GPUs to use (usually equals the number of GPUs)
- `--accelerator.mixed_precision=fp16`: Set mixed precision in `lerobot-train` (`fp16` or `bf16`); large-model distributed training also supports FSDP2/HSDP via `--parallelism.dp_shard` and `--parallelism.dp_replicate`

Note that **bf16 requires hardware support** and is not available on all GPUs.

| Precision Type | Hardware Support |
| -- | -- |
| fp16 | Supported by almost all NVIDIA GPUs |
| bf16 | Only supported on newer GPUs (Ampere architecture and newer) |

If your GPU does not support bf16, choose fp16 in your accelerate configuration, or explicitly specify fp16 on the command line.

**Method Two: Using an Accelerate Configuration File (Optional)**

If you frequently perform multi-GPU training, you can save the above training configuration to avoid repetitive command-line input.

> **Tip**: If you don't understand this section, or just want to get started quickly,
> **you can skip this section and use Method One (command-line arguments).**

The purpose of `accelerate config` is to:

**Save your hardware environment (GPU count, mixed precision, etc.) as a configuration file,
so you don't need to repeatedly fill in these parameters when running `accelerate launch` in the future.**

It does not change any LeRobot training logic; it just reduces repetitive parameter input.

If you only **occasionally use multi-GPU**, or this is your first attempt, **it's perfectly fine not to use it**.

---

Run:

```bash
accelerate config
```

In the interactive configuration process, for the common single-machine multi-GPU scenario, you can select as follows:

- Compute environment: This machine
- Number of machines: 1
- Number of processes: Number of GPUs to use (usually equals the number of GPUs)
- GPU ids to use: Press Enter directly (means use all GPUs)
- Mixed precision:
  - Prefer fp16
  - If you confirm the GPU supports bf16, you can also choose bf16

After configuration, you can train with:

```bash
accelerate launch $(which lerobot-train) \
  --dataset.repo_id=${HF_USER}/my_dataset \
  --policy.type=act \
  --policy.repo_id=${HF_USER}/my_trained_policy \
  --output_dir=outputs/train/act_multi_gpu \
  --job_name=act_multi_gpu \
  --trackio.enable=true
```

**Impact of Multi-GPU Training on Training Parameters and Adjustment Strategies**

LeRobot does not automatically adjust learning rate or training steps based on the number of GPUs, to avoid changing training behavior without the user's knowledge. This differs from other commonly used distributed training frameworks.

If you want to **adjust hyperparameters for multi-GPU training**, you need to do it manually following these steps.

**Impact on Steps and Adjustment Strategy**

Since multi-GPU increases the effective batch size (batch_size × num_gpus):

(To understand this intuitively: if training is like walking, one GPU takes one step of one meter, two GPUs take one step of two meters. To reach the same distance (total data learned by the model), dual-GPU training should halve the steps. Similarly, n GPUs = 1/n.)

Therefore, when training with multiple GPUs, you should appropriately reduce the number of training steps.

Single-GPU training:

- batch_size = 8
- steps = 100000

Dual-GPU training (effective batch size becomes 16):

- batch_size, if still set to 8
- steps can be reduced to 50000

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --batch_size=8 \
  --steps=50000 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

**Impact on Learning Rate and Adjustment Strategy**

When using multiple GPUs, each step update uses more samples.

If you want to keep the model's "learning speed" similar to single-GPU,
you typically need to increase the learning rate proportionally to the number of GPUs.

- New learning rate = single-GPU learning rate × number of GPUs

For example:

If the single-GPU learning rate (optimizer.lr) is 1e-4,
when using 2 GPUs, you can change it to 2e-4:

```bash
accelerate launch --num_processes=2 $(which lerobot-train) \
  --optimizer.lr=2e-4 \
  --dataset.repo_id=lerobot/pusht \
  --policy.type=act
```

Note:

These are not mandatory rules, but common best practices.

If you are unsure how to adjust, you can also:

- Keep the learning rate unchanged
- Keep the training steps unchanged

As long as the training process is stable, the results are still usable.

For more advanced configuration and troubleshooting, please refer to the [Accelerate](https://huggingface.co/docs/accelerate/index) documentation. If you want to learn more about training on large numbers of GPUs, check out this excellent guide: [Ultrascale Playbook](https://github.com/huggingface/ultrascale-playbook).
</TabItem>

<TabItem value="async-inference" label="Remote Inference (Optional)">

Without remote inference, LeRobot runs synchronous inference locally: the policy predicts an action chunk, executes it, and waits for the next prediction. For larger models (such as VLAs or world action models), this introduces noticeable pauses while waiting for new chunks. LeRobot v0.7.0 removes the legacy `lerobot.async_inference` module and `lerobot[async]` extra, replacing them with a **Zenoh**-based remote inference architecture (`lerobot[remote]` + `lerobot-policy-server` + `lerobot-rollout --inference.type=remote`). This lets a lightweight robot computer handle motors and cameras while a high-compute GPU server computes action chunks asynchronously.

Basic concepts:

- **Client (`lerobot-rollout --inference.type=remote`)**: Connects to the robotic arm and cameras, sends observations (images, robot state, etc.) to the policy server, and executes the returned action chunks smoothly.
- **Server (`lerobot-policy-server`)**: Runs on a GPU-equipped machine (local workstation, LAN server, or cloud GPU host), loads the policy checkpoint, and streams predicted action chunks back to the client.
- **Action chunk**: A sequence of robot action commands predicted by the policy server.

**Three Remote Inference Deployment Scenarios**

**1. Single-Machine Deployment**

Robot, cameras, client, and server all run on the same machine using the default local endpoint `tcp/127.0.0.1:7447`.

**2. LAN Deployment**

The robot and cameras connect to a lightweight machine while `lerobot-policy-server` runs on a GPU workstation on the same LAN. Configure the server listen address in `server.yaml` and point the client to `--inference.endpoint=tcp/<LAN_IP_address>:7447`.

**3. Cross-Network / Cloud Deployment**

The policy server runs on a cloud GPU host and the client connects via `tcp/<server_public_IP>:7447` (recommended over VPN or SSH tunnel).

> Security note: Avoid exposing inference ports directly to the public internet; use a VPN, SSH tunnel, or restrict security group rules to your client's IP.

**Starting Remote Inference Deployment**

**Step 1: Environment Configuration**

Install the `remote` optional extra on both client and server (and install any model-specific extras such as `pi` or `smolvla` on the server):

```bash
pip install -e ".[remote]"
```

**Step 2: Network Configuration and Check**

**1. Proxy Issues**

If your terminal has proxy environment variables configured and connection issues occur, temporarily unset them:

```bash
unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY
```

Note: This command only affects the current terminal session.

**2. Allow Ports in Firewall / Security Groups**

- Single-machine deployment: Usually can be skipped.
- LAN deployment: Allow the Zenoh listening port (default `7447`) on the server:

```bash
sudo ufw allow 7447/tcp
```

- Cloud deployment: Allow port `7447` (or your custom port configured in `server.yaml`) in the cloud security group and restrict source IPs.

**3. Connection Test**

- Single-machine deployment: Skip this step.
- LAN / Cloud deployment: Test connectivity from the client to the server port:

```bash
nc -vz <LAN_IP_address> 7447
```

```bash
nc -vz <server_public_IP> 7447
```

**Step 3: Start the Policy Server (`lerobot-policy-server`)**

Copy the official configuration template `server.yaml` and adjust model path, device, action FPS, and Zenoh listen endpoint as needed (for LAN/cloud deployment, set the listen address to an accessible IP or `0.0.0.0`):

```bash
cp examples/remote_inference/server.yaml server.yaml
```

Start the policy server (every YAML field accepts nested CLI overrides):

```bash
lerobot-policy-server \
  --config_path=server.yaml \
  --model.repo_or_path=outputs/train/act_rebot_test/checkpoints/last/pretrained_model \
  --model.device=cuda \
  --execution.idle_timeout_s=10
```

Keep this terminal open and open a new terminal for the robot client.

**Step 4: Start the Robot Client (`lerobot-rollout --inference.type=remote`)**

Run on the robot computer (use `tcp/127.0.0.1:7447` for single-machine, or `tcp/<server_IP>:7447` for LAN/cloud; omit `--policy.path` when using remote inference):

```bash
lerobot-rollout \
  --inference.type=remote \
  --inference.endpoint=tcp/127.0.0.1:7447 \
  --inference.mode=chunk \
  --inference.chunk_merge=aligned \
  --robot.type=seeed_b601_rs_follower \
  --robot.port=can0 \
  --robot.can_adapter=socketcan \
  --robot.id=follower1 \
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \
  --fps=30 \
  --task="Put lego brick into the transparent box" \
  --display_data=false
```

Key parameter explanation:

- `--inference.type=remote`: Enables remote inference using `lerobot-policy-server`.
- `--inference.endpoint`: Zenoh endpoint of the policy server (`tcp/127.0.0.1:7447` locally, or `tcp/<server_IP>:7447` over LAN/cloud).
- `--inference.mode=chunk`: Receives and executes action chunks from the server.
- `--inference.chunk_merge=aligned`: Aligns and blends overlapping action chunks smoothly.
- `--fps`: Client control loop frequency (should match your dataset FPS and `execution.action_fps` in `server.yaml`).

**Step 5: Tune Parameters Based on Robot Behavior**

The key balance in remote inference is ensuring the server generates action chunks at least as fast as the client consumes them. If motion stutters, check network latency, optimize server-side inference (e.g., GPU / `bfloat16`), or adjust `--inference.chunk_merge` and `--fps`.

</TabItem>
</Tabs>

## FAQ

- If you are following this documentation tutorial, please git clone the recommended GitHub repository `https://github.com/Seeed-Projects/lerobot.git`. The repository recommended in this documentation is a verified stable version; the official LeRobot repository is continuously updated to the latest version, which may cause unforeseen issues such as different dataset versions, different commands, etc.

- If you encounter:

  ```bash
  Could not connect on port "/dev/ttyUSB0" or "/dev/ttyACM0"
  ```

  And you can see the device exists when running `ls /dev/ttyUSB*` or `ls /dev/ttyACM*`, it means you forgot to grant serial port permissions. Enter `sudo chmod 666 /dev/ttyUSB* /dev/ttyACM*` in the terminal to fix it.

- If you encounter:

  ```bash
  No valid stream found in input file. Is -1 of the desired media type?
  ```

  Please install ffmpeg 7.1.1 using `conda install ffmpeg=7.1.1 -c conda-forge`.

- Training ACT on 50 sets of data takes approximately 6 hours on a laptop with an RTX 3060 (8GB), and about 2-3 hours on computers with RTX 4090 or A100 GPUs.

- During data collection, ensure the camera position, angle, and ambient lighting are stable. Reduce the amount of unstable background and pedestrians captured by the camera, as excessive changes in the deployment environment may cause the robotic arm to fail to grasp properly.

- For the data collection command, ensure the `num-episodes` parameter is set to collect sufficient data. Do not manually pause midway, as the mean and variance of the data are calculated only after data collection is complete, which are necessary for training.

- If the program indicates it cannot read image data from the USB camera, ensure the USB camera is not connected through a hub. The USB camera must be directly connected to the device to ensure fast image transmission speed.

:::tip
If you encounter software issues or environment dependency problems that cannot be resolved, in addition to checking the FAQ section at the end of this tutorial, please promptly report the issue to the [LeRobot platform](https://github.com/huggingface/lerobot) or the [LeRobot Discord channel](https://discord.gg/8TnwDdjFGU).
:::

## References

Seeed Studio English Wiki: [How to use the SO100Arm robotic arm in Lerobot](https://wiki.seeedstudio.com/lerobot_so100m/)

TheRobotStudio Project: [SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Huggingface Project: [LeRobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty: [Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT or ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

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
