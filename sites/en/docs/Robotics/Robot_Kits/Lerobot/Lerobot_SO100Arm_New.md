---
description: Set up Seeed SO-101 with LeRobot, from assembly and calibration to teleoperation, data collection, and training. The guide also covers applicable steps for the SO-100.
title: Getting Started with Seeed SO-101 in LeRobot
keywords:
  - Seeed SO-101
  - LeRobot SO-101
  - Lerobot
  - Huggingface
  - Arm
  - Robotics
image: https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp
slug: /lerobot_so100m_new
aliases:
  - /lerobot_so100m
sku: 114993666,114993667,114993668,101090144
last_update:
  date: 3/11/2026
  author: ZhangJiaQuan
createdAt: '2025-06-05'
updatedAt: '2026-12-15'
translation:
  skip: [zh-CN]
url: https://wiki.seeedstudio.com/lerobot_so100m_new/
---

import '/src/css/rebot-wiki-style.css';
import So101CommunityShowcase from '@site/src/components/robotics/So101CommunityShowcase';
import '/src/css/soarm101-pinocchio-style.css';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';

# Getting Started with Seeed SO-101 in LeRobot (also covers SO-100)

<div className="sensecraft-banner soarm-sensecraft">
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
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/Arm_kit.webp" alt="SO-ARM100 and SO-ARM101 robotic arm kits" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/SO-101-Assembled-Kit-Pro-p-6691.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

<p align="center">
    <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python Version" />
    <img src="https://img.shields.io/badge/Platform-Ubuntu%20%7C%20Jetson-orange.svg" alt="Platform" />
    <img src="https://img.shields.io/badge/Framework-LeRobot-yellow.svg" alt="Framework" />
</p>

<p align="center">
  <strong>Low-cost open-source arm · LeRobot ecosystem · Imitation learning · Real-robot deployment</strong>
</p>

This wiki walks you through the complete SO-ARM100 / SO-ARM101 workflow in LeRobot: hardware setup, servo configuration, arm calibration, teleoperation, camera integration, dataset recording, visualization, replay, policy training, evaluation, and deployment tips.

<GitHubStarButton owner="Seeed-Projects" repo="lerobot" />

:::caution Safety warning — clear the workspace before running motion programs
Before running any program that can move the robotic arm, clear valuable items, fragile objects, tools, cables, and unrelated objects within 1 meter of the workspace. During debugging and operation, keep people away from the arm’s motion range.

- Do not touch joints, motors, links, the gripper, or end tools after the arm is powered on.
- Before servo setup, calibration, teleoperation, dataset recording, replay, or policy evaluation, make sure the arm is firmly fixed.
- Keep at least 1 meter of safety distance and make sure nearby people understand that the arm may move suddenly.
- If abnormal motion, noise, shaking, loose cables, poor power contact, or communication loss occurs, stop the program immediately and power off before inspection.
- Power off before plugging or unplugging servo cables, USB cables, power connectors, or motor control board cables.
:::

<div className="rebot-page soarm-guide">

## Recommended Learning Path

For a first-time SO-ARM10x setup, complete hardware preparation, environment setup, and calibration before moving to teleoperation, cameras, datasets, training, and evaluation.

<div className="rebot-step-flow soarm-learning-path">
<div className="soarm-pino-step-header">
  Your path from setup to deployment
</div>

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4><a href="#overview">Understand the kit</a></h4>
<p className="rebot-step-label">Prepare</p>
<p>Confirm your SO-ARM100 / SO-ARM101 version, motor type, voltage, and BOM.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4><a href="#install-lerobot">Install LeRobot</a></h4>
<p className="rebot-step-label">Environment</p>
<p>Set up Miniforge, the verified Seeed LeRobot repository, ffmpeg, PyTorch, and camera dependencies.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4><a href="#setup-motors-assembly">Configure motors and assemble</a></h4>
<p className="rebot-step-label">Hardware</p>
<p>Set servo IDs and baud rates, then assemble the leader and follower arms.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4><a href="#calibration">Calibrate and teleoperate</a></h4>
<p className="rebot-step-label">Control</p>
<p>Calibrate both arms and verify that the leader-to-follower control chain is stable.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4><a href="#camera">Add cameras and record data</a></h4>
<p className="rebot-step-label">Data</p>
<p>Connect OpenCV, RealSense, or Orbbec cameras and record clean, repeatable episodes.</p>
</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4><a href="#training">Train and evaluate policies</a></h4>
<p className="rebot-step-label">AI</p>
<p>Start with ACT, then explore SmolVLA, Pi0, Pi0.5, GR00T, PEFT, and asynchronous inference.</p>
</div>
</section>
</div>

## Overview

<section id="overview" className="section-card">
  <div className="section-title">
    <span>Overview</span>
    <h2>Project Introduction</h2>
    <p>SO-ARM10x combines an open-source low-cost robotic arm with the LeRobot ecosystem for data collection, imitation learning, and real-robot deployment.</p>
  </div>

:::tip
This guide follows the Seeed-verified LeRobot setup. Before using a newer version, check the [dependency requirements](https://github.com/Seeed-Projects/lerobot/blob/main/pyproject.toml).
:::

:::caution
Seeed Studio is responsible for the hardware quality of the kit. The software tutorial follows the official LeRobot documentation as closely as possible. If you encounter unresolved software or dependency issues, check the FAQ at the end of this page and report issues to the [LeRobot GitHub repository](https://github.com/huggingface/lerobot) or the [LeRobot Discord channel](https://discord.gg/8TnwDdjFGU).
:::

</section>

## 3D Printing Guide

<section id="3d-printing" className="section-card">
  <div className="section-title">
    <span>3D Printing</span>
    <h2>3D Printing Guide</h2>
    <p>Print settings and the STL download for the kit version of the arm.</p>
  </div>

<details className="rebot-demo-details">
<summary>View print settings and download</summary>

**Recommended print settings** (tested on common FDM printers):

- Material: PLA+
- Nozzle / layer height: 0.4mm nozzle at 0.2mm layer height, or 0.6mm nozzle at 0.4mm layer height
- Infill: 15%
- Supports: everywhere, ignoring slopes steeper than 45°; no supports in horizontal screw holes

**Download and print:**

All Leader and Follower parts are packed in a single STL file, already oriented to minimize supports — just download and print:

[Download the SO-ARM101 print file (soarm101.stl)](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/soarm101.stl)

**Optional:** print a soft gripper (TPU fingers) or the camera mount insert — files in the [soarm_soft_gripper](https://github.com/xiehuangbao888/soarm_soft_gripper.git) repository.

</details>

</section>

## Initial System Environment

<section id="environment" className="section-card">
  <div className="section-title">
    <span>Environment</span>
    <h2>Initial System Environment</h2>
    <p>Confirm Ubuntu, Jetson, CUDA, Python, PyTorch, and Torchvision requirements before installation.</p>
  </div>

**For Ubuntu x86:**

- Ubuntu 22.04
- CUDA 12+
- Python 3.12
- Torch 2.6+

**For Jetson Orin:**

- Jetson JetPack 6.0 and 6.1, JetPack 6.2 is not supported yet
- Python 3.12
- Torch 2.3+

</section>

## Install LeRobot

<section id="install-lerobot" className="section-card">
  <div className="section-title">
    <span>Step 1</span>
    <h2>Install LeRobot</h2>
    <p>Install Miniforge, the verified Seeed LeRobot repository, ffmpeg, PyTorch, and hardware-specific dependencies.</p>
  </div>

Environments such as pytorch and torchvision need to be installed based on your CUDA.

<Tabs defaultValue="Jetson">

<TabItem value="Jetson" label="Jetson">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Install Miniforge</h4>
<p className="rebot-step-label">Step 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-aarch64.sh
chmod +x Miniforge3-Linux-aarch64.sh
./Miniforge3-Linux-aarch64.sh
# Follow the prompts by entering 'yes' or pressing Enter. Once the installation is complete:
source ~/.bashrc`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Create and activate the conda environment</h4>
<p className="rebot-step-label">Step 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Clone the LeRobot repository</h4>
<p className="rebot-step-label">Step 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Install ffmpeg</h4>
<p className="rebot-step-label">Step 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
This usually installs ffmpeg 7.X for your platform compiled with the libsvtav1 encoder. If libsvtav1 is not supported (check supported encoders with `ffmpeg -encoders`), you can:

- [On any platform] Explicitly install ffmpeg 7.X using:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- [On Linux only] Install ffmpeg build dependencies and compile ffmpeg from source with libsvtav1, and make sure you use the corresponding ffmpeg binary to your install with `which ffmpeg`.

If you encounter an error like this, you can use this command too.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Install LeRobot and motor dependencies</h4>
<p className="rebot-step-label">Step 5</p>

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Install Jetson dependencies</h4>
<p className="rebot-step-label">Step 6</p>

For Jetson JetPack 6.0 and 6.1 devices (please make sure to install [Pytorch-gpu and Torchvision](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/tree/main/3-Basic-Tools-and-Getting-Started/3.5-Pytorch) from step 5 before executing this step):

<CodeBlock language="bash">
{`conda install -y -c conda-forge "opencv>=4.10.0.84"  # Install OpenCV and other dependencies through conda, this step is only for Jetson JetPack 6.0 and 6.1
conda remove opencv   # Uninstall OpenCV
pip3 install opencv-python==4.10.0.84  # Then install opencv-python via pip3
conda install -y -c conda-forge ffmpeg
python -m pip check`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">7</span>
<div className="rebot-step-content">
<h4>Check PyTorch and Torchvision</h4>
<p className="rebot-step-label">Step 7</p>

Since installing the lerobot environment via pip will uninstall the original Pytorch and Torchvision and install the CPU versions of Pytorch and Torchvision, you need to perform a check in Python.

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

If the printed result is `False`, the current environment is using the CPU version of PyTorch. If you need GPU-enabled PyTorch and Torchvision on Jetson, install them according to [this tutorial](https://github.com/Seeed-Projects/reComputer-Jetson-for-Beginners/blob/main/3-Basic-Tools-and-Getting-Started/3.3-Pytorch-and-Tensorflow/README.md#installing-pytorch-on-recomputer-nvidia-jetson). For environments that need GPU training or inference, the final check result should be `True`.

</div>
</section>
</div>

</TabItem>

<TabItem value="X86" label="X86 Ubuntu 22.04">
<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Install Miniforge</h4>
<p className="rebot-step-label">Step 1</p>

<CodeBlock language="bash">
{`wget https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-Linux-x86_64.sh
chmod +x Miniforge3-Linux-x86_64.sh
./Miniforge3-Linux-x86_64.sh
# Once the installation is complete:
source ~/.bashrc
# Initialize all shells
conda init --all`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Create and activate the conda environment</h4>
<p className="rebot-step-label">Step 2</p>

<CodeBlock language="bash">
{`conda create -y -n lerobot python=3.12 && conda activate lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Clone the LeRobot repository</h4>
<p className="rebot-step-label">Step 3</p>

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Install ffmpeg</h4>
<p className="rebot-step-label">Step 4</p>

<CodeBlock language="bash">
{`conda install ffmpeg -c conda-forge`}
</CodeBlock>

:::tip
This usually installs ffmpeg 7.X for your platform compiled with the libsvtav1 encoder. If libsvtav1 is not supported (check supported encoders with `ffmpeg -encoders`), you can:

- [On any platform] Explicitly install ffmpeg 7.X using:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

- [On Linux only] Install ffmpeg build dependencies and compile ffmpeg from source with libsvtav1, and make sure you use the corresponding ffmpeg binary to your install with `which ffmpeg`.

If you encounter an error like this, you can use this command too.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

:::

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">5</span>
<div className="rebot-step-content">
<h4>Install LeRobot and motor dependencies</h4>
<p className="rebot-step-label">Step 5</p>

:::tip
On a newly configured Ubuntu 22.04 VM, especially a minimal installation, `gcc` and other C build tools may not be installed by default. In that case, installing LeRobot with feetech dependencies can fail because the `evdev` Python package cannot be built.

Install the basic build tools first:

<CodeBlock language="bash">
{`sudo apt update
sudo apt install build-essential`}
</CodeBlock>

After installation, rerun the LeRobot installation command.
:::

<CodeBlock language="bash">
{`cd ~/lerobot && python -m pip install -e ".[feetech,core_scripts,training]"`}
</CodeBlock>

</div>
</section>
<section className="rebot-step-item">
<span className="rebot-step-number">6</span>
<div className="rebot-step-content">
<h4>Check PyTorch and Torchvision</h4>
<p className="rebot-step-label">Step 6</p>

Since installing the lerobot environment via pip will uninstall the original Pytorch and Torchvision and install the CPU versions of Pytorch and Torchvision, you need to perform a check in Python.

<CodeBlock language="python">
{`python   # Command to start Python in the terminal
import torch
print(torch.cuda.is_available())
exit()   # Exit Python`}
</CodeBlock>

If the printed result is `False`, the current environment is using the CPU version of PyTorch. If you need GPU training or inference, install the Pytorch and Torchvision versions that match your CUDA version according to the [official PyTorch guide](https://pytorch.org/index.html). For environments with an NVIDIA GPU that need GPU acceleration, the final check result should be `True`.

:::tip

Note: NVIDIA RTX 50-series GPUs require the preview version of CUDA 12.8 or higher.

The download command is as follows:

<CodeBlock language="bash">
{`pip install --pre torch torchvision torchaudio --index-url https://download.pytorch.org/whl/nightly/cu128`}
</CodeBlock>

:::

</div>
</section>
</div>

</TabItem>

</Tabs>


If you reopen the terminal or leave the virtual environment, activate LeRobot again. For the Conda setup above, run `conda activate lerobot`. If you created a `.venv` with uv or venv in your LeRobot checkout, use the command below. Replace `$HOME/lerobot` with the actual checkout path if needed.

<CodeBlock language="bash">
{`cd "$HOME/lerobot" && source .venv/bin/activate`}
</CodeBlock>

Before running other LeRobot commands, check that the prompt starts with `(lerobot)` or the name you set when creating the environment.

To paste a long command directly into a terminal, copy the single-line version under the example using its copy button. This avoids pulling in extra line breaks, inline comments, or shell prompts. Replace the port, camera, and dataset values for your setup before running a command.

</section>

## Configure Motors and Assemble the Arm

<section id="setup-motors-assembly" className="section-card">
  <div className="section-title">
    <span>Step 2</span>
    <h2>Configure Motors and Assemble the Arm</h2>
    <p>Set servo IDs and baud rates, verify wiring and power, then assemble the leader and follower arms.</p>
  </div>

:::tip
Using a pre-assembled SO-ARM101? Skip motor assembly and proceed directly to the [arm calibration section](#calibration).
:::
<details className="rebot-demo-details">

<summary> For kit version, please follow the steps below </summary>

The servo calibration and initialization process for SO-ARM101 is the same as that of SO-ARM100 in terms of both method and code. However, please note that the gear ratios for the first three joints of the SO-ARM101 Leader Arm differ from those of SO-ARM100, so it’s important to distinguish and calibrate them carefully.

To configure the motors designate one bus servo adapter and 6 motors for your leader arm, and similarly the other bus servo adapter and 6 motors for the follower arm. It's convenient to label them and write on each motor if it's for the follower F or for the leader L and it's ID from 1 to 6. We use **F1–F6** to represent joints 1 to 6 of the **Follower Arm**, and **L1–L6** to represent joints 1 to 6 of the **Leader Arm**. The corresponding servo model, joint assignments, and gear ratio details are as follows:

<div className="wiki-responsive-table" role="group" aria-label="Servo Model, Gear Ratio, Corresponding Joints" tabIndex={0}>

| Servo Model                            | Gear Ratio | Corresponding Joints         |
|----------------------------------------|------------|------------------------------|
| ST-3215-C044(7.4V)                            | 1:191      | L1                           |
| ST-3215-C001(7.4V)                       | 1:345      | L2                           |
| ST-3215-C044(7.4V)                           | 1:191      | L3                           |
| ST-3215-C046(7.4V)                           | 1:147      | L4–L6                        |
| ST-3215-C001(7.4V) / C018(12V) / C047(12V)             | 1:345      | F1–F6                        |

</div>

:::danger
For the DAMO Academy version of SO-ARM, both the Leader Arm and the Follower Arm use a **5 V power supply**.
:::

:::danger
You now should plug the 5V or 12V power supply to the motor bus. 5V for the STS3215 7.4V motors and 12V for the STS3215 12V motors. Note that the leader arm always uses the 7.4V motors, so watch out that you plug in the right power supply if you have 12V and 7.4V motors, otherwise you might burn your motors! Now, connect the motor bus to your computer via USB. Note that the USB doesn't provide any power, and both the power supply and USB have to be plugged in.
:::

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/all_motos.png" alt="SO-ARM101 leader and follower servos labeled L1 to L6 and F1 to F6 with gear ratios" />
</div>

***The following are the code calibration steps, please calibrate with the reference wiring servo in the picture above***

Find USB ports associated to your arms
To find the correct ports for each arm, run the utility script twice:

<CodeBlock language="bash">
{`lerobot-find-port`}
</CodeBlock>

Example output:

<CodeBlock language="bash">
{`Finding all available ports for the MotorBus.
['/dev/ttyACM0', '/dev/ttyACM1']
Remove the usb cable from your MotorsBus and press Enter when done.

[...Disconnect corresponding leader or follower arm and press Enter...]

The port of this MotorsBus is /dev/ttyACM1
Reconnect the USB cable.`}
</CodeBlock>

:::tip
Remember to remove the usb, otherwise the interface will not be detected.
:::

Example output when identifying the follower arm's port (e.g., `/dev/tty.usbmodem575E0031751` on Mac, or possibly `/dev/ttyACM0` on Linux):

Example output when identifying the leader arm's port (e.g., `/dev/tty.usbmodem575E0032081`, or possibly `/dev/ttyACM1` on Linux):

You might need to give access to the USB ports by running:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM0
sudo chmod 666 /dev/ttyACM1`}
</CodeBlock>

:::tip

When connecting the arms, the first device plugged in will be assigned to ttyACM0 (Slave/Follower arm), and the second device plugged in will be assigned to ttyACM1 (Master/Leader arm).

:::

**Configure your motors**

**Leader servo calibration reference images**

<div className="wiki-responsive-table" role="group" aria-label="Leader Arm Joint 6 Calibration, Leader Arm Joint 5 Calibration, Leader Arm Joint 4 Calibration, Leader Arm Joint 3 Calibration, Leader Arm Joint 2 Calibration, Leader Arm Joint 1 Calibration" tabIndex={0}>

| **Leader Arm Joint 6 Calibration** | **Leader Arm Joint 5 Calibration** | **Leader Arm Joint 4 Calibration** | **Leader Arm Joint 3 Calibration** | **Leader Arm Joint 2 Calibration** | **Leader Arm Joint 1 Calibration** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![SO-ARM101 leader arm servo L6 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L6.jpg) | ![SO-ARM101 leader arm servo L5 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L5.jpg) | ![SO-ARM101 leader arm servo L4 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L4.jpg) |![SO-ARM101 leader arm servo L3 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L3.jpg) |![SO-ARM101 leader arm servo L2 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L2.jpg) |![SO-ARM101 leader arm servo L1 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_L1.jpg) |

</div>

**Follower servo calibration reference images**

<div className="wiki-responsive-table" role="group" aria-label="Follower Arm Joint 6 Calibration, Follower Arm Joint 5 Calibration, Follower Arm Joint 4 Calibration, Follower Arm Joint 3 Calibration, Follower Arm Joint 2 Calibration, Follower Arm Joint 1 Calibration" tabIndex={0}>

| **Follower Arm Joint 6 Calibration** | **Follower Arm Joint 5 Calibration** | **Follower Arm Joint 4 Calibration** | **Follower Arm Joint 3 Calibration** | **Follower Arm Joint 2 Calibration** | **Follower Arm Joint 1 Calibration** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![SO-ARM101 follower arm servo F6 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F6.jpg) | ![SO-ARM101 follower arm servo F5 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F5.jpg) | ![SO-ARM101 follower arm servo F4 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F4.jpg) |![SO-ARM101 follower arm servo F3 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F3.jpg) |![SO-ARM101 follower arm servo F2 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F2.jpg) |![SO-ARM101 follower arm servo F1 connected to the motor bus adapter](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/cal_F1.jpg) |

</div>

:::tip
Again, please make sure that the servo joint IDs and gear ratios strictly correspond to those of the SO-ARM101.
:::

**Calibrate Follower Arm Servos**

Connect the usb cable from your computer and the power supply to the follower arm’s controller board. Then, run the following command.

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-setup-motors --robot.type=so101_follower --robot.port=/dev/ttyACM0`}
</CodeBlock>

You should see the following instruction.

<CodeBlock language="bash">
{`Connect the controller board to the 'gripper' motor only and press enter.`}
</CodeBlock>

As instructed, plug the gripper’s motor. Make sure it’s the only motor connected to the board, and that the motor itself is not yet daisy-chained to any other motor. As you press [Enter], the script will automatically set the id and baudrate for that motor.

You should then see the following message:

<CodeBlock language="bash">
{`'gripper' motor id set to 6`}
</CodeBlock>

Followed by the next instruction:

<CodeBlock language="bash">
{`Connect the controller board to the 'wrist_roll' motor only and press enter.`}
</CodeBlock>

You can disconnect the 3-pin cable from the controller board, but you can leave it connected to the gripper motor on the other end, as it will already be in the right place. Now, plug in another 3-pin cable to the wrist roll motor and connect it to the controller board. As with the previous motor, make sure it is the only motor connected to the board and that the motor itself isn’t connected to any other one.

:::caution
Repeat the operation for each motor as instructed.
:::

:::tip
Check your cabling at each step before pressing Enter. For instance, the power supply cable might disconnect as you manipulate the board.
:::

When you are done, the script will simply finish, at which point the motors are ready to be used. You can now plug the 3-pin cable from each motor to the next one, and the cable from the first motor (the ‘shoulder pan’ with id=1) to the controller board, which can now be attached to the base of the arm.

**Calibrate Leader Arm Servos**

Do the same steps for the leader arm.

<CodeBlock language="bash">
{`lerobot-setup-motors \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM0`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-setup-motors --teleop.type=so101_leader --teleop.port=/dev/ttyACM0`}
</CodeBlock>

**Assembly**

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hbW6eFYkHTg?si=jKdpTyI8wRC-iHxO" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

:::tip

- The dual-arm assembly process of SO-ARM101 is the same as that of SO-ARM100. The only differences are the addition of cable clips on SO-ARM101 and the different gear ratios of the joint servos on the Leader Arm. So both SO100 and SO101 can be installed by referring to the following content
- Before assembly, please check your motor model, gear ratio, and power supply voltage again. If you purchased SO101, refer to the servo model and joint mapping table above to distinguish F1 to F6 and L1 to L6.

:::

**Assemble Leader Arm**

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **Step 1** | **Step 2** | **Step 3** | **Step 4** | **Step 5** | **Step 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![SO-ARM101 leader arm assembly step 1 showing a servo attached to the 3D-printed bracket](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L1.jpg) | ![SO-ARM101 leader arm assembly step 2 showing servo cable routing through the bracket](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L2.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L3.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L4.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L5.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L6.jpg) |
| **Step 7** | **Step 8** | **Step 9** | **Step 10** | **Step 11** | **Step 12** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L7.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L8.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L9.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L10.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L11.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L12.jpg) |
| **Step 13** | **Step 14** | **Step 15** | **Step 16** | **Step 17** | **Step 18** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L13.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L14.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L15.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L16.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L18.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L21.jpg) |
| **Step 19** | **Step 20** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L22.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_L23.jpg) |

</div>

**Assemble Follower Arm**

:::tip

- The steps for assembling the Follower Arm are generally the same as those for the Leader Arm. The only difference lies in the installation method of the end-effector (gripper and handle) after Step 12.

:::

<div className="wiki-responsive-table" role="group" aria-label="Step 1, Step 2, Step 3, Step 4, Step 5, Step 6" tabIndex={0}>

| **Step 1** | **Step 2** | **Step 3** | **Step 4** | **Step 5** | **Step 6** |
|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F1.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F2.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F3.5.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F4.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F5.jpg) |
| **Step 7** | **Step 8** | **Step 9** | **Step 10** | **Step 11** | **Step 12** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F6.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F7.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F8.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F9.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F11.jpg) |![fig6](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F12.jpg) |
| **Step 13** | **Step 14** | **Step 15** | **Step 16** | **Step 17** |
| ![fig1](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F13.jpg) | ![fig2](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F14.jpg) | ![fig3](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F15.jpg) |![fig4](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F16.jpg) |![fig5](https://files.seeedstudio.com/wiki/robotics/projects/lerobot/so101/install_F17.jpg) |

</div>

</details>

</section>

## Calibrate the Robotic Arm

<section id="calibration" className="section-card">
  <div className="section-title">
    <span>Step 3</span>
    <h2>Calibrate the Robotic Arm</h2>
    <p>Calibrate the follower and leader arms so their physical positions match their software state.</p>
  </div>

**Before running:** Clear valuable items and unrelated people within 1 meter of the workspace. Confirm that the arm is firmly mounted and that power and cables are connected properly.

SO100 and SO101 code is compatible; SO100 users can use SO101 parameters and code. Calibration aligns the leader and follower position values at the same physical positions, enabling trained policies to transfer between robots of the same model.

:::danger
If you purchased the **SO101 Arm Kit Standard Edition**, all power supplies are 5V. If you purchased the **SO101 Arm Kit Pro Edition**, the Leader Arm should be calibrated and operated at every step using a 5V power supply, while the Follower Arm should be calibrated and operated at every step using a 12V power supply.
:::

<div className="rebot-step-flow">

<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">

<h3>Connect the arms and check ports</h3>

<p className="rebot-step-label">Step 1</p>

Connect the six servos via their 3-pin interfaces, connect the base servo to the driver board, and connect the arm’s power and data cables.

Linux PCs and Jetson devices typically map the first and second connected USB devices to `ttyACM0` and `ttyACM1`. Check the actual leader and follower ports before running the commands.

Grant access to the serial ports:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">

### Calibrate the follower arm

<p className="rebot-step-label">Step 2</p>

Run the following command to calibrate the follower arm:

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-calibrate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm`}
</CodeBlock>

Move all joints to the middle of their ranges, including `wrist_roll` (servo 5), then press Enter. When setting the midpoint on each arm, orient both wrists the same way relative to their own forearms.

Move each of the five joints listed in the terminal to both ends of its travel, then press Enter. LeRobot sets the `wrist_roll` range automatically, so leave it still during this step. If the terminal explicitly reports a communication failure for servo 5, stop calibration, power off to check the wiring, and verify the servo ID before continuing.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">

### Calibrate the leader arm

<p className="rebot-step-label">Step 3</p>

Repeat the same procedure for the leader arm using the following command:

<CodeBlock language="bash">
{`lerobot-calibrate \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-calibrate --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

Use the same midpoint and range procedure. When setting the leader arm midpoint, match its wrist orientation relative to the forearm to the follower arm.

If a serial connection fails, check the port mapping and permissions. See the FAQ for troubleshooting.

</div>
</section>

</div>

### Recalibrate the robotic arm

<details className="rebot-demo-details">
<summary>View recalibration options</summary>

If you need to re-calibrate the robotic arms, there are two options available:

**Option 1: Delete local calibration files**

Completely delete the files under `~/.cache/huggingface/lerobot/calibration/robots` or `~/.cache/huggingface/lerobot/calibration/teleoperators` before re-calibrating. Otherwise, the system may trigger an error prompt because the previous calibration data is stored in JSON files within these directories.

**Option 2: Choose recalibration in the calibration command**

Run the calibration command directly in the terminal. If the arm has been calibrated before, the following prompt will appear:

<CodeBlock language="bash">
{`Press ENTER to use provided calibration file associated with the id my_awesome_leader_arm, or type 'c' and press ENTER to run calibration:`}
</CodeBlock>

Type `c` and press **Enter** to start recalibration. Press **Enter** directly to keep and use the existing calibration data.

</details>

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/22n6f5xH9Dk?si=2QTzn1CDbsSv6Y_H" title="youtube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

### (Optional) Middle-position calibration with the Seeed Studio SoARM quick tool

When calibrating or running the robot, if you see errors like:

`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`

This usually means the current position / zero-offset of a servo is abnormal, causing the read angle to exceed the expected range. In that case, you can use Seeed Studio’s SoARM tool to do a **middle-position calibration** (write the current position to the middle value **2048**), and then redo the full-arm calibration.

#### 1) Clone the tool from GitHub and install dependencies

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/Seeed_RoboController.git
cd Seeed_RoboController
pip install -r requirements.txt`}
</CodeBlock>

#### 2) Middle-position calibration and verification

Script locations:

- `src/tools/servo_middle_calibration.py`: middle-position calibration (write current position as **2048**)
- `src/tools/servo_disable.py`: disable servo torque (easier to rotate joints by hand)
- `src/tools/servo_center_test.py`: move to **2048** to verify the calibration result

Run in order (the commands will interactively ask you to select a port):

1. (Optional) Disable torque to adjust joints manually:

<CodeBlock language="bash">
{`python -m src.tools.servo_disable`}
</CodeBlock>

2. Do middle-position calibration (set current position to 2048):

<CodeBlock language="bash">
{`python -m src.tools.servo_middle_calibration`}
</CodeBlock>

3. Verify: move the servo to 2048 and check if it returns to the expected middle position:

<CodeBlock language="bash">
{`python -m src.tools.servo_center_test`}
</CodeBlock>

After the middle-position calibration, return to the `lerobot-calibrate` steps above and redo the full-arm calibration.

If you encounter the above errors, you can use the Steering Gear Debugging Tool for debugging. It supports Windows, Ubuntu, and Mac.

<div className="rebot-buy-button-group soarm-tool-button">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="/lerobot_steering_gear_debugging_tool">
    <span>Open Steering Gear Debugging Tool Tutorial</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>
</section>

## Teleoperation

<section id="teleoperation" className="section-card">
  <div className="section-title">
    <span>Step 4</span>
    <h2>Teleoperation</h2>
    <p>Run a leader-to-follower teleoperation test before adding cameras or collecting data.</p>
  </div>

  <div className="safety-alert compact">
    <div className="safety-alert-icon">⚠️</div>
    <div className="safety-alert-content">
      <strong>Safety check before running</strong>
      <p>
        Clear valuable items and unrelated people within 1 meter of the robotic arm workspace.
        Make sure the arm is firmly mounted and that power and cables are connected properly before running this section.
      </p>
    </div>
  </div>

**Simple teleop**
Then you are ready to teleoperate your robot! Run this simple script (it won't connect and display the cameras):

Note that the id associated with a robot is used to store the calibration file. It’s important to use the same id when teleoperating, recording, and evaluating when using the same setup.

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-teleoperate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm`}
</CodeBlock>

The teleoperate command will automatically:

1. Identify any missing calibrations and initiate the calibration procedure.
2. Connect the robot and teleop device and start teleoperation.

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/hnRwfcyX1ZI?si=RuzYjP_FUTK16lfs" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## Add Cameras

<section id="camera" className="section-card">
  <div className="section-title">
    <span>Step 5</span>
    <h2>Add Cameras</h2>
    <p>Add OpenCV, RealSense, or Orbbec cameras and verify image streams before recording datasets.</p>
  </div>

<details className="rebot-demo-details" id="camera-settings">
<summary>Camera settings</summary>

On Ubuntu, choose a combination of pixel format (<code>fourcc</code>), <code>width</code>, <code>height</code>, and <code>fps</code> that the OpenCV camera supports together. List the cameras and device nodes first, then query the modes of the capture node. Replace <code>/dev/video6</code> with your actual node.

<CodeBlock language="bash">
{`v4l2-ctl --list-devices`}
</CodeBlock>

<CodeBlock language="bash">
{`v4l2-ctl -d /dev/video6 --list-formats-ext`}
</CodeBlock>

If the terminal reports <code>v4l2-ctl: command not found</code>, install the Ubuntu <code>v4l-utils</code> package.

<CodeBlock language="bash">
{`sudo apt install v4l-utils`}
</CodeBlock>

<div className="image-frame">
  <a href={useBaseUrl('/img/robotics/lerobot/so101-v4l2-camera-modes.png')} target="_blank" rel="noopener noreferrer">
    <img src={useBaseUrl('/img/robotics/lerobot/so101-v4l2-camera-modes.png')} alt="Ubuntu terminal displaying camera device nodes and the MJPG and YUYV modes for /dev/video6" loading="lazy" decoding="async" width={4096} height={2560} style={{ maxWidth: '100%', height: 'auto' }} />
  </a>
</div>

At 640×480, the camera in the screenshot supports about 120 fps with MJPG and 30 fps with YUYV. Select the screenshot to view it at full size. See [Camera troubleshooting](#camera-faq) for frame-rate mismatches, multiple device nodes, or disconnects during recording.

</details>

<details className="rebot-demo-details">
<summary> If using RealSense D435i/D405 </summary>

RealSense depth cameras can provide RGB-D perception for LeRobot and are suitable for tasks such as object recognition, point cloud reconstruction, and tabletop manipulation. The recommended models here are **RealSense D405** and **RealSense D435i**.

**RealSense D405**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD405/D405.jpg" alt="Intel RealSense D405 close-range depth camera" />
</div>

The RealSense D405 is a short-range stereo depth camera designed for high-precision close-range tasks such as tabletop robotic manipulation, with a typical working range of **7 cm to 50 cm**.

**RealSense D435i**

<div className="image-frame">
    <img width={420}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/RealsenseD435i/D435i_1.jpg" alt="" />
</div>

The RealSense D435i combines depth sensing, RGB imaging, and an IMU, making it suitable for mid- to close-range applications such as 3D reconstruction, SLAM, and robotic environment perception.

**1. Switch to the Camera Branch**

Current camera support is available on the `DepthCameraSupport` branch:

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

Confirm the current branch:

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

Expected output:

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. Install RealSense in Editable Mode**

If you only use RealSense:

<CodeBlock language="bash">
{`pip install -e ".[realsense,feetech]"`}
</CodeBlock>

**3. Grant Camera Permissions**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. Detect Cameras**

<CodeBlock language="bash">
{`lerobot-find-cameras realsense`}
</CodeBlock>

This step will output:

- Camera model
- Serial number
- USB information
- Default stream configuration

Enter the retrieved `Serial number` into the `serial_number_or_name` parameter of the camera command below.

**5. RealSense Example**

Dual RealSense test:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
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
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-teleoperate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ d435i_color: { type: realsense_d435i_color, serial_number_or_name: "419522072950", width: 640, height: 480, fps: 30, color_mode: rgb, color_stream_format: rgb8, rotation: 0, warmup_s: 1 }, d435i_depth: { type: realsense_d435i_depth, serial_number_or_name: "419522072950", width: 640, height: 480, fps: 30, max_depth_m: 2.0, depth_alpha: 0.2, rotation: 0, warmup_s: 5 }, d405_color: { type: realsense_d405_color, serial_number_or_name: "409122273421", width: 640, height: 480, fps: 30, color_mode: rgb, color_stream_format: rgb8, rotation: 0, warmup_s: 1 }, d405_depth: { type: realsense_d405_depth, serial_number_or_name: "409122273421", width: 640, height: 480, fps: 30, depth_alpha: 0.03, rotation: 0, warmup_s: 5 } }' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true`}
</CodeBlock>

**6. Parameter Notes**

- `depth_alpha` controls the scaling factor of the depth image and can be adjusted based on the display result and target distance range.
- If you connect three or more depth cameras, it is recommended to reduce `fps` to `15` to improve overall stability.
- It is recommended to keep the resolution at `640x480` for a better balance of stability and real-time performance.

</details>

<details className="rebot-demo-details">
<summary> If using Orbbec Gemini2/Gemini336 cameras </summary>


<div className="image-frame">
    <img width={800}
    src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/0/-/0-101090144--orbbec-gemini-2-3d-camera.jpg" alt="" />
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

Orbbec Gemini 2 is a high-performance RGB-D camera for robotics applications, providing synchronized RGB and depth streams with precise depth-to-color alignment. Combined with stereo depth sensing and a built-in 6-axis IMU, it is well suited for robotic tasks such as object detection, 3D perception, mapping, and navigation. Its compact design and full Orbbec SDK support make it suitable for both research and real-world deployment.

<div className="image-frame">
    <img width={400}
    src="https://files.seeedstudio.com/wiki/robotics/Sensor/Camera/Orbbec_Gemini_336/orbbec336.webp" alt="" />
</div>

Gemini 336 is a new member of the Gemini 330 series. It inherits the strong depth performance of Gemini 335 and further improves depth imaging quality in reflective indoor areas, dark regions in high-dynamic scenes, and bright outdoor environments. For robotics applications, it can provide more stable, high-quality depth data for tasks such as perception, localization, and manipulation.

**1. Switch to the Camera Branch**

Current camera support is available on the `DepthCameraSupport` branch:

<CodeBlock language="bash">
{`if ! conda run -n lerobot-depth python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-depth python=3.12
fi
conda activate lerobot-depth
if [ ! -d "$HOME/lerobot-depth/.git" ]; then
  git clone --single-branch --branch DepthCameraSupport https://github.com/Seeed-Projects/lerobot.git "$HOME/lerobot-depth"
fi
cd "$HOME/lerobot-depth" && git pull --ff-only`}
</CodeBlock>

Confirm the current branch:

<CodeBlock language="bash">
{`git branch --show-current`}
</CodeBlock>

Expected output:

<CodeBlock language="bash">
{`DepthCameraSupport`}
</CodeBlock>

**2. Install LeRobot in Editable Mode**

If you only use Orbbec:

<CodeBlock language="bash">
{`pip install -e ".[orbbec,feetech]"`}
</CodeBlock>

**3. Grant Camera Permissions**

<CodeBlock language="bash">
{`chmod a+rw /dev/bus/usb/*/*`}
</CodeBlock>

**4. USBFS Cache Size Configuration**

By default, the USBFS cache size is 16 MB. This value is insufficient for high-resolution images, multiple data streams, and multi-device scenarios. Users can increase the cache size up to 128 MB.

Check the USBFS Cache Size
<CodeBlock language="bash">
{`cat /sys/module/usbcore/parameters/usbfs_memory_mb`}
</CodeBlock>

Temporarily Increase USBFS Cache Size
<CodeBlock language="bash">
{`sudo sh -c 'echo 128> /sys/module/usbcore/parameters/usbfs_memory_mb'`}
</CodeBlock>

:::tip

If you still encounter the `timeout error TimeoutError: Timed out waiting for frame from <lerobot.cameras.orbbec.camera_orbbec.OrbbecDepthCamera object at 0x7ba4ba130910.........>`, simply reconnect the camera.

:::

**5. Detect Cameras**

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

This step will output:

- Camera model（Name）
- Serial number（Serial number）
- USB information
- Default stream configuration

Enter the retrieved `Serial Number` into the `serial_number_or_name` parameter of the camera command shown below.

**6. Orbbec Example**

Single Orbbec test:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{
    orbbec_color: {
      type: orbbec_color,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 480,
      fps: 30,
      color_mode: rgb,
      rotation: 0,
      warmup_s: 1
    },
    orbbec_depth: {
      type: orbbec_depth,
      serial_number_or_name: "CP9JA530003A",
      width: 640,
      height: 400,
      fps: 30,
      depth_alpha: 0.2,
      rotation: 0,
      warmup_s: 5
    }
  }' \\
  --teleop.type=so101_leader \\
  --teleop.port=/dev/ttyACM1 \\
  --teleop.id=my_awesome_leader_arm \\
  --display_data=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-teleoperate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ orbbec_color: { type: orbbec_color, serial_number_or_name: "CP9JA530003A", width: 640, height: 480, fps: 30, color_mode: rgb, rotation: 0, warmup_s: 1 }, orbbec_depth: { type: orbbec_depth, serial_number_or_name: "CP9JA530003A", width: 640, height: 400, fps: 30, depth_alpha: 0.2, rotation: 0, warmup_s: 5 } }' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true`}
</CodeBlock>

Single Orbbec Camera Test + Standard Camera Test:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{
      orbbec_color: {
        type: orbbec_color,
        serial_number_or_name: "CP9JA530003A",
        width: 640,
        height: 480,
        fps: 30,
        color_mode: rgb,
        rotation: 0,
        warmup_s: 1
      },
      orbbec_depth: {
        type: orbbec_depth,
        serial_number_or_name: "CP9JA530003A",
        width: 640,
        height: 400,
        fps: 30,
        depth_alpha: 0.2,
        rotation: 0,
        warmup_s: 5
      },
      side: {
      type: opencv,
      index_or_path: 8,
      width: 640,
      height: 480,
      fps: 30,
      fourcc: "MJPG"}
    }' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-teleoperate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ orbbec_color: { type: orbbec_color, serial_number_or_name: "CP9JA530003A", width: 640, height: 480, fps: 30, color_mode: rgb, rotation: 0, warmup_s: 1 }, orbbec_depth: { type: orbbec_depth, serial_number_or_name: "CP9JA530003A", width: 640, height: 400, fps: 30, depth_alpha: 0.2, rotation: 0, warmup_s: 5 }, side: { type: opencv, index_or_path: 8, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true`}
</CodeBlock>

:::tip
When using a single Orbbec camera together with a standard camera, it is recommended to plug in the Orbbec camera first, followed by the standard camera.

When running the lerobot-find-cameras opencv command to detect camera IDs, you will find that the Orbbec camera occupies 3 consecutive camera numbers. Therefore, it is advisable to plug in the standard camera last so that its number is assigned at the end.
:::

**7. Parameter Notes**

- `depth_alpha` controls the scaling factor of the depth image. A good starting point is `0.2`, then you can fine-tune it based on the display result.
- If you connect three or more depth cameras, it is recommended to reduce `fps` to `15` for better stability.
- It is recommended to keep the resolution at `640x480` for more stable display and data transfer.

For camera-related errors, see the FAQ section at the end of this page.

</details>

<details className="rebot-demo-details">

<summary> If using a regular camera </summary>


:::tip
The SO100 and SO101 codes are compatible. Users of SO100 can directly utilize SO101's parameters and code for operation.
:::

To instantiate a camera, you need a camera identifier. This identifier might change if you reboot your computer or re-plug your camera, a behavior mostly dependant on your operating system.

To find the camera indices of the cameras plugged into your system, run the following script:

<CodeBlock language="python">
{`lerobot-find-cameras opencv # or realsense for Intel Realsense cameras`}
</CodeBlock>

The terminal will print out the following information.

<CodeBlock language="text">
{`--- Detected Cameras ---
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
(more cameras ...)`}
</CodeBlock>

You can find the pictures taken by each camera in the `outputs/captured_images` directory.

:::warning
When using Intel RealSense cameras in , you could get this error: , this can be solved by running the same command with permissions. Note that using RealSense cameras in is unstable.macOSError finding RealSense cameras: failed to set power statesudomacOS.
:::

Then you will be able to display the cameras on your computer while you are teleoperating by running the following code. This is useful to prepare your setup before recording your first dataset.

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-teleoperate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true`}
</CodeBlock>

If you have more cameras, you can change `--robot.cameras` to add cameras. You should note the format of the index_or_path, which is determined by the last digit of the camera ID output by `lerobot-find-cameras opencv`.

:::tip
Images in the `fourcc: "MJPG"` format are compressed. You can try higher resolutions, and you may also attempt the `YUYV` format. However, the latter will reduce the image resolution and FPS, leading to lag in the robotic arm's operation. Currently, under the `MJPG` format, it can support 3 cameras at a resolution of `1920*1080` while maintaining `30FPS`. That said, connecting 2 cameras to a computer via the same USB HUB is still not recommended.
:::

For example, you want to add a side camera:

<CodeBlock language="bash">
{`lerobot-teleoperate \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-teleoperate --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true`}
</CodeBlock>

:::tip
Images in the `fourcc: "MJPG"` format are compressed. You can try higher resolutions, and you may also attempt the `YUYV` format. However, the latter will reduce the image resolution and FPS, leading to lag in the robotic arm's operation. Currently, under the `MJPG` format, it can support 3 cameras at a resolution of `1920*1080` while maintaining `30FPS`. That said, connecting 2 cameras to a computer via the same USB HUB is still not recommended.
:::

:::tip
If you find bug like this.

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/starai/rerun-version.png" alt="" />
</div>

You can downgrade the rerun version to resolve the issue.

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

:::

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/EUcXlLlOjGE?si=6ncQ7o5ZFLR4PGTU" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">

<summary>Camera Mount Installation and Usage</summary>

**Camera Mount Installation**

Fix the camera position for clean data collection. It supports free multi-angle adjustment, including top-down + wrist and top-down + side views. It works with regular USB cameras and depth cameras such as D435i, D405, and Gemini 2. Compatible with SO-ARM101 and reBot robotic arms. It can be used with the data collection experiment box, and you can reuse downloaded datasets and models out of the box.

<div class="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/2r3tvA7oJ_c" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/Robot-Arm-Camera-Mount-for-LeRobot-SO-10&reBot-B601-p-7003.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

</details>

</section>

## Record Dataset

<section id="record-dataset" className="section-card">
  <div className="section-title">
    <span>Step 6</span>
    <h2>Record Dataset</h2>
    <p>Record local datasets or upload them to Hugging Face Hub, then keep the dataset clean and consistent.</p>
  </div>

  - If you want to save the dataset locally, you can run it directly:

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=false \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`conda activate lerobot && lerobot-record --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true --dataset.no_stamp=true --dataset.repo_id=seeedstudio123/test --dataset.num_episodes=5 --dataset.single_task="Grab the black cube" --dataset.push_to_hub=false --dataset.episode_time_s=30 --dataset.reset_time_s=30`}
</CodeBlock>

Among them, `repo_id` can be modified customarily, and `push_to_hub=false`. Finally, the dataset will be saved in the `~/.cache/huggingface/lerobot` directory in the home folder, where the aforementioned `seeedstudio123/test` folder will be created.

- If you want to use the Hugging Face hub features for uploading your dataset and you haven't previously done it, make sure you've logged in using a write-access token, which can be generated from the [Hugging Face settings](https://huggingface.co/settings/tokens):

<CodeBlock language="bash">
{`hf auth login --token \${HUGGINGFACE_TOKEN} --add-to-git-credential`}
</CodeBlock>

Store your Hugging Face repository name in a variable to run these commands:

<CodeBlock language="bash">
{`HF_USER=$(python -c "from huggingface_hub import whoami; print(whoami()['name'])")
echo $HF_USER`}
</CodeBlock>

Record 5 episodes and upload your dataset to the hub:

<CodeBlock language="bash">
{`conda activate lerobot
lerobot-record \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' \\
    --teleop.type=so101_leader \\
    --teleop.port=/dev/ttyACM1 \\
    --teleop.id=my_awesome_leader_arm \\
    --display_data=true \\
    --dataset.no_stamp=true \\
    --dataset.repo_id=\${HF_USER}/record-test \\
    --dataset.num_episodes=5 \\
    --dataset.single_task="Grab the black cube" \\
    --dataset.push_to_hub=true \\
    --dataset.episode_time_s=30 \\
    --dataset.reset_time_s=30`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`conda activate lerobot && lerobot-record --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' --teleop.type=so101_leader --teleop.port=/dev/ttyACM1 --teleop.id=my_awesome_leader_arm --display_data=true --dataset.no_stamp=true --dataset.repo_id=\${HF_USER}/record-test --dataset.num_episodes=5 --dataset.single_task="Grab the black cube" --dataset.push_to_hub=true --dataset.episode_time_s=30 --dataset.reset_time_s=30`}
</CodeBlock>

You will see a lot of lines appearing like this one:

<CodeBlock language="bash">
{`INFO 2024-08-10 15:02:58 ol_robot.py:219 dt:33.34 (30.0hz) dtRlead: 5.06 (197.5hz) dtWfoll: 0.25 (3963.7hz) dtRfoll: 6.22 (160.7hz) dtRlaptop: 32.57 (30.7hz) dtRphone: 33.84 (29.5hz)`}
</CodeBlock>

If the local dataset directory already exists after a failed recording, see [Restart recording after a FileExistsError](#record-file-exists).

**Record function**

The **record** function provides a suite of tools for capturing and managing data during robot operation.

**1. Data Storage**

- Data is stored using the `LeRobotDataset` format and is stored on disk during recording.
- By default, the dataset is pushed to your Hugging Face page after recording.
- To disable uploading, use: `--dataset.push_to_hub=False`

**2. Checkpointing and Resuming**

- Checkpoints are automatically created during recording.
- To resume after an interruption, re-run the same command with: `--resume=true`

⚠️ Critical Note: When resuming, set `--dataset.num_episodes` to the number of additional episodes to record (not the targeted total number of episodes in the dataset).

- To start recording from scratch, **manually delete** the dataset directory.

**3. Recording Parameters**

Set the flow of data recording using command-line arguments:

<div className="wiki-responsive-table" role="group" aria-label="Parameter, Description, Default" tabIndex={0}>

| Parameter | Description | Default |
|-----------|-------------|---------|
| --dataset.episode_time_s | Duration per data episode (seconds) | 60 |
| --dataset.reset_time_s | Environment reset time after each episode (seconds) | 60 |
| --dataset.num_episodes | Total episodes to record | 50 |

</div>

**4. Keyboard Controls During Recording**

Control the data recording flow using keyboard shortcuts:

<div className="wiki-responsive-table" role="group" aria-label="Key, Action" tabIndex={0}>

| Key | Action |
|-----|--------|
| → (Right Arrow) | Early-stop current episode/reset; move to next. |
| ← (Left Arrow) | Cancel current episode; re-record it. |
| ESC | Stop session immediately, encode videos, and upload dataset. |

</div>

:::tip

If keyboard not work, you may need install other version of pynput.

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

:::

**Tips for Gathering Data**

- Task Suggestion: Grasp objects at different locations and place them in a bin.
- Scale: Record ≥50 episodes (10 episodes per location).
- Consistency:
  - Keep cameras fixed.
  - Maintain identical grasping behavior.
  - Ensure manipulated objects are visible in camera feeds.
- Progression:
  - Start with reliable grasping before adding variations (new locations, techniques, camera adjustments).
  - Avoid rapid complexity increases to prevent failures.

💡 Rule of Thumb: You should be able to do the task yourself by only looking at the camera images.

If you want to dive deeper into this important topic, you can check out the [blog post](https://huggingface.co/blog/lerobot-datasets#what-makes-a-good-dataset) we wrote on what makes a good dataset.

For keyboard shortcut issues during recording, see the FAQ section at the end of this page.
<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=-eDB73KgUksyJXa-" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</section>

## Visualize Dataset

<section id="visualize-dataset" className="section-card">
  <div className="section-title">
    <span>Dataset</span>
    <h2>Visualize Dataset</h2>
    <p>Inspect recorded images, actions, and episodes before training.</p>
  </div>

:::tip
The SO100 and SO101 codes are compatible. Users of SO100 can directly utilize SO101's parameters and code for operation.
:::

If you uploaded your dataset to the hub with `--dataset.push_to_hub=true`, you can [visualize your dataset online](https://huggingface.co/spaces/lerobot/visualize_dataset) by copy pasting your repo id given by:

<CodeBlock language="bash">
{`echo \${HF_USER}/record-test`}
</CodeBlock>

If you uploaded the dataset, you can also visualize it locally with:

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id \${HF_USER}/record-test`}
</CodeBlock>

If you recorded with `--dataset.push_to_hub=false`, you can also visualize it locally with:

<CodeBlock language="bash">
{`lerobot-dataset-viz \\
  --repo-id seeedstudio123/test`}
</CodeBlock>

**Here, `seeedstudio123/test` is the custom `repo_id` name defined when collecting data.**

<div className="image-frame">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/visualize_datasets.png" alt="LeRobot dataset viewer showing camera recordings and robot joint state and action plots" />
</div>

</section>

## Replay Dataset

<section id="replay-dataset" className="section-card">
  <div className="section-title">
    <span>Dataset</span>
    <h2>Replay Dataset</h2>
    <p>Replay a recorded episode on the real arm to check action consistency.</p>
  </div>

  :::tip
The SO100 and SO101 codes are compatible. Users of SO100 can directly utilize SO101's parameters and code for operation.
:::

A useful feature is the `replay` function, which allows you to replay any episode that you’ve recorded or episodes from any dataset out there. This function helps you test the repeatability of your robot’s actions and assess transferability across robots of the same model.

You can replay the first episode on your robot with either the command below or with the API example:

<CodeBlock language="bash">
{`lerobot-replay \\
    --robot.type=so101_follower \\
    --robot.port=/dev/ttyACM0 \\
    --robot.id=my_awesome_follower_arm \\
    --dataset.repo_id=seeedstudio123/test \\
    --dataset.root="$HOME/.cache/huggingface/lerobot/seeedstudio123/test" \\
    --dataset.episode=0`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-replay --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --dataset.repo_id=seeedstudio123/test --dataset.root="$HOME/.cache/huggingface/lerobot/seeedstudio123/test" --dataset.episode=0`}
</CodeBlock>

Your robot should replicate movements similar to those you recorded.

In this command, `dataset.root` specifies the physical path to the dataset, and dataset.`repo_id` is the custom name defined during data collection.

</section>

## Train and Evaluate

<section id="training" className="section-card">
  <div className="section-title">
    <span>Step 7</span>
    <h2>Train and Evaluate</h2>
    <p>Train and evaluate policies such as ACT, SmolVLA, Pi0, Pi0.5, GR00T, PEFT, and asynchronous inference.</p>
  </div>

  <details className="rebot-demo-details">

<summary>[ACT](https://huggingface.co/docs/lerobot/act) </summary>

Refer to[ACT](https://huggingface.co/docs/lerobot/act)

To train a policy to control your robot, use the [lerobot-train](https://github.com/huggingface/lerobot/blob/main/src/lerobot/scripts/train.py) script.

**Train**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=\${HF_USER}/record-test \\
  --policy.type=act \\
  --policy.repo_id=\${HF_USER}/act_so101_test \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --steps=300000`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --dataset.repo_id=\${HF_USER}/record-test --policy.type=act --policy.repo_id=\${HF_USER}/act_so101_test --output_dir=outputs/train/act_so101_test --job_name=act_so101_test --policy.device=cuda --trackio.enable=false --steps=300000`}
</CodeBlock>


**If you want to train on a local dataset, make sure the `repo_id` matches the one used during data collection and add `--policy.push_to_hub=False`.**

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --job_name=act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --dataset.repo_id=seeedstudio123/test --policy.type=act --output_dir=outputs/train/act_so101_test --job_name=act_so101_test --policy.device=cuda --trackio.enable=false --policy.push_to_hub=false --steps=300000`}
</CodeBlock>

:::tip

If you are using an RTX 50-series GPU, you must append --dataset.video_backend=pyav to the training command. This bypasses missing APIs in the preview version of torchvision. The full training command should look like this:

<CodeBlock language="bash">
{`lerobot-train \\
  --dataset.repo_id=seeedstudio123/test \\
  --dataset.video_backend=pyav \\
  --policy.type=act \\
  --output_dir=outputs/train/act_so101_test \\
  --policy.device=cuda \\
  --trackio.enable=false \\
  --policy.push_to_hub=false \\
  --steps=300000`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --dataset.repo_id=seeedstudio123/test --dataset.video_backend=pyav --policy.type=act --output_dir=outputs/train/act_so101_test --policy.device=cuda --trackio.enable=false --policy.push_to_hub=false --steps=300000`}
</CodeBlock>

:::

Let's explain it:

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| Item | Description |
| --- | --- |
| Dataset specification | We provide the dataset via the parameter `--dataset.repo_id=\${HF_USER}/record-test`. |
| Training steps | We modify the number of training steps using `--steps=300000`. The algorithm defaults to 800000 steps, and you can adjust it based on the difficulty of your task and by observing the loss during training. |
| Policy type | We provide the policy with `policy.type=act`. Similarly, you can switch between policies such as [`act`, `diffusion`, `pi0`, `pi0fast`, `pi0fast`, `sac`, `smolvla`]., which will load the configuration from `configuration_act.py`. Importantly, this policy will automatically adapt to your robot's (e.g., `laptop` and `phone`) motor states, motor actions, and the number of cameras, as this information is already stored in your dataset. |
| Device selection | We provide `policy.device=cuda` because we are training on an Nvidia GPU, but you can use `policy.device=mps` for training on Apple Silicon. |
| Visualization tool | Use `--trackio.enable=true` to log training metrics. |

</div>

**Evaluate**

:::tip
The SO100 and SO101 codes are compatible. Users of SO100 can directly utilize SO101's parameters and code for operation.
:::

Use `lerobot-rollout --strategy.type=episodic` with a trained policy checkpoint. Keep the robot ID, camera configuration, and task description from data collection.

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so100_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras='{ up: {type: opencv, index_or_path: /dev/video10, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: intelrealsense, serial_number_or_name: 233522074606, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=\${HF_USER}/rollout_so100 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=\${HF_USER}/my_policy`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-rollout --strategy.type=episodic --robot.type=so100_follower --robot.port=/dev/ttyACM0 --robot.cameras='{ up: {type: opencv, index_or_path: /dev/video10, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: intelrealsense, serial_number_or_name: 233522074606, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' --robot.id=my_awesome_follower_arm --display_data=false --dataset.no_stamp=true --dataset.repo_id=\${HF_USER}/rollout_so100 --dataset.single_task="Put lego brick into the transparent box" --policy.path=\${HF_USER}/my_policy`}
</CodeBlock>

such as:

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_act \\
  --dataset.num_episodes=10 \\
  --dataset.push_to_hub=false \\
  --dataset.single_task="Grab the black cube" \\
  --policy.path=outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-rollout --strategy.type=episodic --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"}}' --robot.id=my_awesome_follower_arm --display_data=false --dataset.no_stamp=true --dataset.repo_id=seeed/rollout_so101_act --dataset.num_episodes=10 --dataset.push_to_hub=false --dataset.single_task="Grab the black cube" --policy.path=outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

1. The `--policy.path` parameter indicates the path to the weight file of your policy training results (e.g., `outputs/train/act_so101_test/checkpoints/last/pretrained_model`). If you upload the model training result weight file to Hub, you can also use the model repository (e.g., `\${HF_USER}/act_so100_test`).

2. Use a dataset name starting with `rollout_` in `--dataset.repo_id`, for example `seeed/rollout_so101_act`.

3. If you get `File exists`, choose a new `rollout_` dataset name or omit `--dataset.no_stamp=true` to append a timestamp.

4. When encountering `mean is infinity. You should either initialize with stats as an argument or use a pretrained model`, please note that keywords like front and side in the `--robot.cameras` parameter must be strictly consistent with those used when collecting the dataset.

<div className="video-container">
<iframe
  loading="lazy" width="900" height="600" src="https://www.youtube.com/embed/wc-qh7UFkuQ?si=Y2SXU9T0DSmtz4ll" title="YouTube video player" frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

</details>

<details className="rebot-demo-details">
<summary> SmolVLA </summary>

[SmolVLA](https://huggingface.co/docs/lerobot/smolvla) is Hugging Face’s lightweight foundation model for robotics. Designed for easy fine-tuning on LeRobot datasets, it helps accelerate your development!

**Set Up Your Environment**

Install SmolVLA dependencies by running:

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,smolvla]"`}
</CodeBlock>

**Finetune SmolVLA on your data**

Use [smolvla_base](https://hf.co/lerobot/smolvla_base), our pretrained 450M model, and fine-tune it on your data. Training the model for 20k steps will roughly take ~4 hrs on a single A100 GPU. You should tune the number of steps based on performance and your use-case.

If you don’t have a gpu device, you can train using our notebook on [Google Colab](https://colab.research.google.com/github/huggingface/notebooks/blob/main/lerobot/training-smolvla.ipynb).

Use the dataset you recorded earlier. Map its `front` and `side` cameras to the inputs expected by `smolvla_base` and use the same mapping at inference.

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --dataset.repo_id=\${HF_USER}/record-test \\
  --policy.repo_id=\${HF_USER}/so101_smolvla \\
  --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' \\
  --batch_size=64 \\
  --steps=20000 \\
  --output_dir=outputs/train/my_smolvla \\
  --job_name=my_smolvla_training \\
  --policy.device=cuda \\
  --trackio.enable=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --policy.path=lerobot/smolvla_base --dataset.repo_id=\${HF_USER}/record-test --policy.repo_id=\${HF_USER}/so101_smolvla --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' --batch_size=64 --steps=20000 --output_dir=outputs/train/my_smolvla --job_name=my_smolvla_training --policy.device=cuda --trackio.enable=true`}
</CodeBlock>

:::tip
You can start with a small batch size and increase it incrementally, if the GPU allows it, as long as loading times remain short.
:::

Fine-tuning is an art. For a complete overview of the options for finetuning, run

<CodeBlock language="bash">
{`lerobot-train --help`}
</CodeBlock>

**Evaluate the finetuned model and run it in real-time**

Similarly for when recording an episode, it is recommended that you are logged in to the HuggingFace Hub. You can follow the corresponding steps: [Record a dataset](https://huggingface.co/docs/lerobot/il_robots). Once you are logged in, you can run inference in your setup by doing:

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --policy.path=\${HF_USER}/so101_smolvla \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.id=my_awesome_follower_arm \\
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' \\
  --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' \\
  --display_data=true \\
  --dataset.single_task="Grab the black cube" \\
  --dataset.repo_id=\${HF_USER}/rollout_so101_smolvla \\
  --dataset.num_episodes=10 \\
  --dataset.episode_time_s=60`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-rollout --strategy.type=episodic --policy.path=\${HF_USER}/so101_smolvla --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.id=my_awesome_follower_arm --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"}, side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30, fourcc: "MJPG"} }' --rename_map='{"observation.images.front": "observation.images.camera1", "observation.images.side": "observation.images.camera2"}' --display_data=true --dataset.single_task="Grab the black cube" --dataset.repo_id=\${HF_USER}/rollout_so101_smolvla --dataset.num_episodes=10 --dataset.episode_time_s=60`}
</CodeBlock>


Depending on your evaluation setup, you can configure the duration and the number of episodes to record for your evaluation suite.

</details>

<details className="rebot-demo-details">
<summary> LIBERO </summary>

[LIBERO](https://huggingface.co/docs/lerobot/libero) is a benchmark designed to study lifelong robot learning. The idea is that robots won’t just be pretrained once in a factory, they’ll need to keep learning and adapting with their human users over time. This ongoing adaptation is called lifelong learning in decision making (LLDM), and it’s a key step toward building robots that become truly personalized helpers.

- 📄 [LIBERO paper](https://arxiv.org/abs/2306.03310)
- 💻 [Original LIBERO repo](https://github.com/Lifelong-Robot-Learning/LIBERO)

**Evaluating with LIBERO**

At **LeRobot**, we ported LIBERO into our framework and used it mainly to **evaluate** [SmolVLA](https://huggingface.co/docs/lerobot/en/smolvla), our lightweight Vision-Language-Action model.

LIBERO is now part of our **multi-eval supported simulation**, meaning you can benchmark your policies either on a **single suite of tasks** or across **multiple suites at once** with just a flag.

To Install LIBERO, after following LeRobot official instructions, just do: `pip install -e ".[libero]"`

***Single-suite evaluation***

Evaluate a policy on one LIBERO suite:

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object \\
  --eval.batch_size=2 \\
  --eval.n_episodes=3`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-eval --policy.path="your-policy-id" --env.type=libero --env.task=libero_object --eval.batch_size=2 --eval.n_episodes=3`}
</CodeBlock>

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| Option or field | Description |
| --- | --- |
| `--env.task` | picks the suite (`libero_object`, `libero_spatial`, etc.). |
| `--eval.batch_size` | controls how many environments run in parallel. |
| `--eval.n_episodes` | sets how many episodes to run in total. |

</div>

***Multi-suite evaluation***

Benchmark a policy across multiple suites at once:

<CodeBlock language="bash">
{`lerobot-eval \\
  --policy.path="your-policy-id" \\
  --env.type=libero \\
  --env.task=libero_object,libero_spatial \\
  --eval.batch_size=1 \\
  --eval.n_episodes=2`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-eval --policy.path="your-policy-id" --env.type=libero --env.task=libero_object,libero_spatial --eval.batch_size=1 --eval.n_episodes=2`}
</CodeBlock>

- Pass a comma-separated list to `--env.task` for multi-suite evaluation.

**Example training command**

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.type=smolvla \\
  --policy.repo_id=\${HF_USER}/libero-test \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_10 \\
  --output_dir=./outputs/ \\
  --steps=100000 \\
  --batch_size=4 \\
  --eval.batch_size=1 \\
  --eval.n_episodes=1 \\
  --eval_freq=1000`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --policy.type=smolvla --policy.repo_id=\${HF_USER}/libero-test --dataset.repo_id=HuggingFaceVLA/libero --env.type=libero --env.task=libero_10 --output_dir=./outputs/ --steps=100000 --batch_size=4 --eval.batch_size=1 --eval.n_episodes=1 --eval_freq=1000`}
</CodeBlock>

-----

**Note on rendering**

LeRobot uses MuJoCo for simulation. You need to set the rendering backend before training or evaluation:

- `export MUJOCO_GL=egl` → for headless servers (e.g. HPC, cloud)

</details>

<details className="rebot-demo-details">
<summary>[Pi0](https://huggingface.co/docs/lerobot/pi0) </summary>

Refer to [Pi0](https://huggingface.co/docs/lerobot/pi0)

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**Train**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi0 \\
    --output_dir=./outputs/pi0_training \\
    --job_name=pi0_training \\
    --policy.pretrained_path=lerobot/pi0_base \\
    --policy.repo_id=your_repo_id \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --dataset.repo_id=your_dataset --policy.type=pi0 --output_dir=./outputs/pi0_training --job_name=pi0_training --policy.pretrained_path=lerobot/pi0_base --policy.repo_id=your_repo_id --policy.compile_model=true --policy.gradient_checkpointing=true --policy.dtype=bfloat16 --policy.freeze_vision_encoder=false --policy.train_expert_only=false --steps=3000 --policy.device=cuda --batch_size=32`}
</CodeBlock>

**Evaluate**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}' \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_pi0 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-rollout --strategy.type=episodic --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}' --robot.id=my_awesome_follower_arm --display_data=false --dataset.no_stamp=true --dataset.repo_id=seeed/rollout_so101_pi0 --dataset.single_task="Put lego brick into the transparent box" --policy.path=outputs/pi0_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[Pi0.5](https://huggingface.co/docs/lerobot/pi05) </summary>

Refer to [Pi0.5](https://huggingface.co/docs/lerobot/pi05)

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,pi]"`}
</CodeBlock>

**Train**

<CodeBlock language="bash">
{`lerobot-train \\
    --dataset.repo_id=your_dataset \\
    --policy.type=pi05 \\
    --output_dir=./outputs/pi05_training \\
    --job_name=pi05_training \\
    --policy.repo_id=your_repo_id \\
    --policy.pretrained_path=lerobot/pi05_base \\
    --policy.compile_model=true \\
    --policy.gradient_checkpointing=true \\
    --trackio.enable=true \\
    --policy.dtype=bfloat16 \\
    --policy.freeze_vision_encoder=false \\
    --policy.train_expert_only=false \\
    --steps=3000 \\
    --policy.device=cuda \\
    --batch_size=32`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --dataset.repo_id=your_dataset --policy.type=pi05 --output_dir=./outputs/pi05_training --job_name=pi05_training --policy.repo_id=your_repo_id --policy.pretrained_path=lerobot/pi05_base --policy.compile_model=true --policy.gradient_checkpointing=true --trackio.enable=true --policy.dtype=bfloat16 --policy.freeze_vision_encoder=false --policy.train_expert_only=false --steps=3000 --policy.device=cuda --batch_size=32`}
</CodeBlock>

**Evaluate**

<CodeBlock language="bash">
{`lerobot-rollout \\
  --strategy.type=episodic \\
  --robot.type=so101_follower \\
  --robot.port=/dev/ttyACM0 \\
  --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}' \\
  --robot.id=my_awesome_follower_arm \\
  --display_data=false \\
  --dataset.no_stamp=true \\
  --dataset.repo_id=seeed/rollout_so101_pi05 \\
  --dataset.single_task="Put lego brick into the transparent box" \\
  --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-rollout --strategy.type=episodic --robot.type=so101_follower --robot.port=/dev/ttyACM0 --robot.cameras='{ front: {type: opencv, index_or_path: 0, width: 640, height: 480, fps: 30, fourcc: "MJPG"},   side: {type: opencv, index_or_path: 2, width: 640, height: 480, fps: 30,fourcc: "MJPG"}}' --robot.id=my_awesome_follower_arm --display_data=false --dataset.no_stamp=true --dataset.repo_id=seeed/rollout_so101_pi05 --dataset.single_task="Put lego brick into the transparent box" --policy.path=outputs/pi05_training/checkpoints/last/pretrained_model`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>[GR00T N1.5](https://huggingface.co/docs/lerobot/groot) </summary>

Refer to the official documentation: [GR00T N1.5](https://huggingface.co/docs/lerobot/groot).

GR00T N1.5 is an open foundation model from NVIDIA for more general robot reasoning and skill learning. It is a **cross-embodiment** model: it can take multimodal inputs such as **language** and **images**, and execute manipulation tasks across different environments.

In LeRobot, the key is to set the policy type to `--policy.type=groot`. Note that GR00T N1.5 has higher environment requirements (it depends on FlashAttention and requires a CUDA GPU). It is recommended to first get ACT / Pi0 running end-to-end, and then try GR00T.

**Installation (important)**

According to the current official docs, GR00T N1.5 requires `flash-attn` and can only be used on CUDA-capable hardware.

Recommended order:

1. Prepare your base environment first (Python, CUDA, drivers, etc.). Do **not** install `lerobot` yet.
2. Install PyTorch for your CUDA version (different CUDA versions may require a different `--index-url`; follow the PyTorch install page).

<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1`}
</CodeBlock>

:::tip

If you are using an RTX 50 Series GPU, the following requirements must be met: Python=3.10, CUDA=12.8, Torch=2.7.1

The download command is as follows:
<CodeBlock language="bash">
{`if ! conda run -n lerobot-groot-n15 python --version >/dev/null 2>&1; then
  conda create -y -n lerobot-groot-n15 python=3.12
fi
conda activate lerobot-groot-n15
pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128`}
</CodeBlock>
:::

3. Install the build dependencies for `flash-attn`, then install `flash-attn` itself.

<CodeBlock language="bash">
{`pip install ninja "packaging>=24.2,<26.0"
pip install "flash-attn>=2.5.9,<3.0.0" --no-build-isolation
python -c "import flash_attn; print(f'Flash Attention {flash_attn.__version__} imported successfully')"`}
</CodeBlock>

:::tip

If you are using an RTX 50 Series GPU, the following requirement must be met: flash_attn=2.8.0

The download command is as follows:
<CodeBlock language="bash">
{`pip install flash_attn==2.8.0.post2 torch==2.7.1 --no-build-isolation`}
</CodeBlock>
:::

4. Install LeRobot with the `groot` optional dependencies (`lerobot[groot]`).

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
python -m pip install "lerobot[groot,feetech]==0.5.1"`}
</CodeBlock>

:::tip
If `flash-attn` installation fails, it is usually due to (1) a PyTorch/CUDA mismatch, (2) missing build dependencies, or (3) an environment that is too new/too old. Cross-check the official GR00T docs and the PyTorch install instructions first.
:::

**Training (fine-tuning)**

The official docs provide a multi-GPU example with `accelerate launch --multi_gpu ...`. If you only have a single GPU, you can still start by getting a single-process run working first (exact support/arguments depend on the official docs).

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
accelerate launch \\
  --multi_gpu \\
  --num_processes=$NUM_GPUS \\
  $(which lerobot-train) \\
  --output_dir=$OUTPUT_DIR \\
  --save_checkpoint=true \\
  --batch_size=$BATCH_SIZE \\
  --steps=$NUM_STEPS \\
  --save_freq=$SAVE_FREQ \\
  --log_freq=$LOG_FREQ \\
  --policy.push_to_hub=true \\
  --policy.type=groot \\
  --policy.repo_id=$REPO_ID \\
  --policy.tune_diffusion_model=false \\
  --dataset.repo_id=$DATASET_ID \\
  --wandb.enable=true \\
  --wandb.disable_artifact=true \\
  --job_name=$JOB_NAME`}
</CodeBlock>

**On-robot validation (evaluation)**

After training, you can evaluate and record replays with `lerobot-record` like other policies. The official docs include a bimanual example; SO101 single-arm users do not need `left_arm_port/right_arm_port`-style arguments.

<CodeBlock language="bash">
{`conda activate lerobot-groot-n15
lerobot-record \\
  --robot.type=bi_so_follower \\
  --robot.left_arm_config.port=/dev/ttyACM1 \\
  --robot.right_arm_config.port=/dev/ttyACM0 \\
  --robot.id=bimanual_follower \\
  --robot.cameras='{ right: {"type": "opencv", "index_or_path": 0, "width": 640, "height": 480, "fps": 30}, left: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}, top: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30} }' \\
  --display_data=true \\
  --dataset.repo_id=\${HF_USER}/eval_groot_bimanual \\
  --dataset.num_episodes=10 \\
  --dataset.single_task="Grab and handover the red cube to the other arm" \\
  --policy.path=\${HF_USER}/groot-bimanual \\
  --dataset.episode_time_s=30 \\
  --dataset.reset_time_s=10`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`conda activate lerobot-groot-n15 && lerobot-record --robot.type=bi_so_follower --robot.left_arm_config.port=/dev/ttyACM1 --robot.right_arm_config.port=/dev/ttyACM0 --robot.id=bimanual_follower --robot.cameras='{ right: {"type": "opencv", "index_or_path": 0, "width": 640, "height": 480, "fps": 30}, left: {"type": "opencv", "index_or_path": 2, "width": 640, "height": 480, "fps": 30}, top: {"type": "opencv", "index_or_path": 4, "width": 640, "height": 480, "fps": 30} }' --display_data=true --dataset.repo_id=\${HF_USER}/eval_groot_bimanual --dataset.num_episodes=10 --dataset.single_task="Grab and handover the red cube to the other arm" --policy.path=\${HF_USER}/groot-bimanual --dataset.episode_time_s=30 --dataset.reset_time_s=10`}
</CodeBlock>

License: Apache 2.0 (same as the original GR00T repository).

</details>

<details className="rebot-demo-details">
<summary>(Optional) Parameter-Efficient Fine-Tuning (PEFT)</summary>

PEFT (Parameter-Efficient Fine-Tuning) is a family of methods and tools that help a large pretrained model adapt to new tasks **without updating all parameters**. For pretrained LeRobot policies (e.g., SmolVLA, Pi0), you can often train only a small set of “adapter” parameters (e.g., LoRA) to reduce VRAM usage and training cost, while still achieving performance close to full fine-tuning.

**Install**

After installing LeRobot with the optional `peft` dependencies, you can use PEFT-related arguments in training.

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install -e "$HOME/lerobot[feetech,core_scripts,training,peft]"`}
</CodeBlock>

<CodeBlock language="bash">
{`conda activate lerobot
python -m pip install "lerobot[feetech,core_scripts,training,peft] @ git+https://github.com/Seeed-Projects/lerobot.git@d490e472a5d1a207cfe0255caaaf74b6d66e4656"`}
</CodeBlock>

More concepts and methods: [🤗 PEFT documentation](https://huggingface.co/docs/peft/index).

**Example: Fine-tune SmolVLA with LoRA (LIBERO `libero_spatial` sub-task)**

This example fine-tunes `lerobot/smolvla_base` with LoRA on the `HuggingFaceVLA/libero` dataset. Argument names depend on the LeRobot version; it’s recommended to also check `lerobot-train --help`.

<CodeBlock language="bash">
{`lerobot-train \\
  --policy.path=lerobot/smolvla_base \\
  --policy.repo_id=\${HF_USER}/my_libero_smolvla_peft \\
  --dataset.repo_id=HuggingFaceVLA/libero \\
  --env.type=libero \\
  --env.task=libero_spatial \\
  --output_dir=outputs/train/my_libero_smolvla_peft \\
  --job_name=my_libero_smolvla_peft \\
  --policy.device=cuda \\
  --steps=10000 \\
  --batch_size=32 \\
  --optimizer.lr=1e-3 \\
  --peft.method_type=LORA \\
  --peft.r=64`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --policy.path=lerobot/smolvla_base --policy.repo_id=\${HF_USER}/my_libero_smolvla_peft --dataset.repo_id=HuggingFaceVLA/libero --env.type=libero --env.task=libero_spatial --output_dir=outputs/train/my_libero_smolvla_peft --job_name=my_libero_smolvla_peft --policy.device=cuda --steps=10000 --batch_size=32 --optimizer.lr=1e-3 --peft.method_type=LORA --peft.r=64`}
</CodeBlock>

**Key PEFT arguments**

<div className="wiki-responsive-table" role="group" aria-label="Option or field, Description" tabIndex={0}>

| Option or field | Description |
| --- | --- |
| `--peft.method_type` | Select the PEFT method. LoRA (Low-Rank Adapter) is one of the most common options. |
| `--peft.r` | LoRA rank. Higher rank usually increases capacity, but also increases parameter count and VRAM usage. |

</div>

**Choose which layers/modules to inject LoRA into (optional)**

By default, PEFT usually injects LoRA into the most important projection layers (e.g., attention `q_proj`, `v_proj`), and may also cover state/action projections. If you want to customize, use `--peft.target_modules`.

Common patterns:

1) Provide a list of module-name suffixes (example):

<CodeBlock language="bash">
{`--peft.target_modules="['q_proj', 'v_proj']"`}
</CodeBlock>

2) Provide a regex (example; adjust to the actual module names in the model):

<CodeBlock language="bash">
{`--peft.target_modules='(model\\\\.vlm_with_expert\\\\.lm_expert\\\\..*\\\\.(down|gate|up)_proj|.*\\\\.(state_proj|action_in_proj|action_out_proj|action_time_mlp_in|action_time_mlp_out))'`}
</CodeBlock>

**Fully train some modules (optional)**

If you want some modules to be fully trained (instead of only injecting LoRA), use `--peft.full_training_modules`. For example, only fully train `state_proj`:

<CodeBlock language="bash">
{`--peft.full_training_modules="['state_proj']"`}
</CodeBlock>

**Learning rate suggestion (rule of thumb)**

LoRA learning rates are often ~10× higher than full fine-tuning. For example, if full fine-tuning commonly uses `1e-4`, LoRA can start from `1e-3`. If you use a learning-rate scheduler, the final learning rate is often around `1e-4` as a reference.

</details>

<details className="rebot-demo-details">
<summary>(Optional) Multi-GPU training with Accelerate</summary>

**Training steps**

Method 1: Use CLI flags.

1. Install `accelerate` in your `lerobot` environment.

<CodeBlock language="bash">
{`pip install accelerate`}
</CodeBlock>

2. Launch multi-GPU training with `accelerate launch` and the `--multi_gpu` and `--num_processes` flags.

<CodeBlock language="bash">
{`accelerate launch \\
--num_processes=2 \\
$(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

Key `accelerate` flags:

- `--multi_gpu`: Enable multi-GPU training.
- `--num_processes`: Number of GPUs to use (usually equals the number of available GPUs on the machine).
- `--mixed_precision=fp16`: Use fp16 mixed precision (if your hardware supports it, you can also use bf16).

Please note: **bf16 requires hardware support** and is not available on all GPUs.

<div className="wiki-responsive-table" role="group" aria-label="Precision, Hardware support" tabIndex={0}>

| Precision | Hardware support |
|--|--|
| fp16 | Supported by almost all NVIDIA GPUs |
| bf16 | Only supported by some newer GPUs (Ampere and later) |

</div>

If your GPU does not support bf16, choose fp16 in the Accelerate configuration, or specify fp16 explicitly.

Method 2: Use an `accelerate` config file (optional).

If you train on multiple GPUs frequently, you can save the configuration to avoid repeatedly typing the same flags.

`accelerate config` saves your hardware configuration (number of GPUs, mixed precision, etc.) into a config file, so you don’t have to re-enter those options when running `accelerate launch` later. It does not change LeRobot’s training logic; it only reduces repeated CLI inputs.

If you only use multi-GPU occasionally (or this is your first time), skipping this is completely fine.

In the interactive configuration, for the common “single machine + multiple GPUs” scenario, typical choices are:

- Compute environment: This machine
- Number of machines: 1
- Number of processes: Number of GPUs you want to use
- GPU ids to use: press Enter (use all GPUs)
- Mixed precision: prefer fp16; choose bf16 only if you know your GPU supports it

<CodeBlock language="bash">
{`accelerate config`}
</CodeBlock>

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--dataset.repo_id=\${HF_USER}/my_dataset \\
--policy.type=act \\
--policy.repo_id=\${HF_USER}/my_trained_policy \\
--output_dir=outputs/train/act_multi_gpu \\
--job_name=act_multi_gpu \\
--trackio.enable=true`}
</CodeBlock>

**How multi-GPU affects hyperparameters (and how to adjust)**

LeRobot does not automatically adjust learning rate or training steps based on the number of GPUs, to avoid silently changing training behavior. This differs from some other distributed training frameworks.

If you want to adjust hyperparameters for multi-GPU, a common approach is:

- **Steps**: effective batch size increases (batch_size × num_gpus), so you can reduce steps roughly proportional to `1 / num_gpus` to keep a similar total number of samples seen.

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--batch_size=8 \\
--steps=50000 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

- **Learning rate**: since each step uses more samples, you can often scale the learning rate linearly with the number of GPUs:
  new_lr = single_gpu_lr × num_gpus

<CodeBlock language="bash">
{`accelerate launch --num_processes=2 $(which lerobot-train) \\
--optimizer.lr=2e-4 \\
--dataset.repo_id=lerobot/pusht \\
--policy.type=act`}
</CodeBlock>

These are not strict rules; they are common heuristics. If you’re unsure, you can also keep the learning rate and steps unchanged as long as training remains stable.

For advanced configuration and troubleshooting, see the Accelerate documentation: [Accelerate](https://huggingface.co/docs/accelerate/index).

</details>

<details className="rebot-demo-details">

<summary>(Optional) Asynchronous Inference</summary>

When asynchronous inference is not enabled, LeRobot’s control flow can be understood as **conventional sequential / synchronous inference**: the policy first predicts a segment of actions, then executes that segment, and only after that waits for the next prediction.

For larger models, this can cause the robot to noticeably pause while waiting for the next action chunk.

The goal of asynchronous inference is to let the robot execute the current action chunk while computing the next one in advance, thereby reducing idle time and improving responsiveness.

Asynchronous inference is applicable to policies supported by LeRobot, including **chunk-based action policies** such as **ACT, OpenVLA, Pi0, and SmolVLA**.

Since inference is decoupled from actual control, asynchronous inference also helps leverage machines with stronger compute resources to perform inference for the robot.

You can read more about asynchronous inference in the [blog by Hugging Face](https://huggingface.co/blog/async-robot-inference)

Let us first introduce some basic concepts:

<div className="wiki-responsive-table" role="group" aria-label="Item, Description" tabIndex={0}>

| Item | Description |
| --- | --- |
| Client | connects to the robotic arm and cameras, collects observation data (such as images and robot poses), sends these observations to the server, and receives the action chunks returned by the server and executes them in order. |
| Server | the device that provides compute resources. It receives camera data and robotic arm data, performs inference (that is, computation) to produce action chunks, and sends them back to the client. It can be the same device connected to the robotic arm and cameras, another computer on the same local network, or a rented cloud server on the Internet. |
| Action chunk | a sequence of robotic arm action commands obtained by policy inference on the server side. |

</div>

Three deployment scenarios for asynchronous inference

1. Single-machine deployment

The robot, cameras, client, and server are all on the same device.

This is the simplest case: the server can listen on 127.0.0.1, and the client can also connect to 127.0.0.1:port. The command example in the official documentation is for this scenario.

2. LAN deployment

The robot and cameras are connected to a lightweight device, while the policy server runs on another high-compute machine in the same local network.

In this case, the server must listen on an address that is accessible by other machines, and the client must also connect to the server’s LAN IP, rather than 127.0.0.1.

3. Cross-network / cloud deployment

The policy server runs on a publicly accessible cloud host, and the client connects to it over the public Internet.

This approach can use the stronger GPU of the cloud host. When network conditions are good, the round-trip network time (network latency) can sometimes be relatively small compared with inference time, but this depends on your actual network environment.

Security note: the LeRobot async inference pipeline has a risk related to unauthenticated gRPC + pickle deserialization. If there is important information or important services on the server, it is not recommended to expose the service directly to the Internet in a public deployment. A safer approach is to use VPN or SSH tunneling, or at least restrict the allowed source IPs in the security group to your own client public IP.

**Getting started with asynchronous inference deployment**

**Step 1: Environment setup**

First, use pip to install the additional dependencies required for asynchronous inference. Both the client and the server need to have lerobot installed along with the extra dependencies:

<CodeBlock language="bash">
{`python -m venv "$HOME/.venvs/lerobot-async"
"$HOME/.venvs/lerobot-async/bin/python" -m pip install "lerobot[async,core_scripts,feetech,smolvla]==0.6.1"`}
</CodeBlock>

**Step 2: Network configuration and checks**

1. **Proxy issues**

If your current terminal is configured to use a proxy and the connection behaves abnormally, you can temporarily unset the proxy environment variables:

<CodeBlock language="bash">
{`unset http_proxy https_proxy ftp_proxy all_proxy HTTP_PROXY HTTPS_PROXY FTP_PROXY ALL_PROXY`}
</CodeBlock>

Note: the command above only affects the current terminal session. If you open another terminal window, you need to run it again.

2. **Open the port in the firewall / security group**

Single-machine deployment: this can usually be skipped.

LAN deployment: you need to open the listening port on the server side.

Example for opening the listening port on a LAN setup (run on the server side):

<CodeBlock language="bash">
{`sudo ufw allow 8080/tcp`}
</CodeBlock>

Cloud deployment: you need to open this port in the cloud server security group, and it is recommended to restrict the source IPs as much as possible.

If you are running on a cloud server:

Open port 8080 in the server management console’s security group, or use another port that is already open. Different cloud service platforms handle this differently; refer to your cloud provider’s documentation.

3. **Confirm the IP address**

This step can be skipped for single-machine deployment (the IP address for a single machine is always 127.0.0.1).

If this is a LAN deployment:

You need to confirm and remember the LAN IP address of the server side. When the client connects, what should be filled in is the LAN IP of the machine running policy_server, not the client’s own IP.

Linux / Jetson / Raspberry Pi:

<CodeBlock language="bash">
{`hostname -I`}
</CodeBlock>

If multiple addresses are shown, generally choose the one corresponding to the current LAN network interface, for example 192.168.x.x.

You can also use:

<CodeBlock language="bash">
{`ip addr`}
</CodeBlock>

to view the inet field under the currently connected network interface.

Windows:

<CodeBlock language="shell">
{`ipconfig`}
</CodeBlock>

Find a field like IPv4 Address . . . . . . . . . . . : 192.168.14.140; that is the LAN IP address of that machine.

macOS:

<CodeBlock language="bash">
{`ifconfig`}
</CodeBlock>

Find the inet field corresponding to the currently connected network interface; that is the LAN IP address.

We need to remember the server-side LAN IP address. We will use `<LAN IP address>` to refer to it.

If this is a cloud server deployment:

Look for the public IP in the server control panel. It is usually called one of the following:

Public IPv4

External IP

Public IP address

EIP

Public IP

We need to remember the public IP address. We will use `<server public IP>` to refer to it.

4. **Connection test**

Single-machine deployment: this step can be skipped

LAN / cloud deployment: it is recommended to test from the client side whether the server port is reachable. Example tests are as follows:

LAN example: run on the client side

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

Cloud example: run on the client side

<CodeBlock language="bash">
{`nc -vz "YOUR_SERVER_IP" 8080`}
</CodeBlock>

**Step 3: Start the service**

**Scenario A: Single-machine deployment**

Start the local service in one terminal:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=127.0.0.1 \\
--port=8080`}
</CodeBlock>

After it starts successfully, you need to keep this terminal open. You will need to open a new terminal to run other commands.

**Scenario B: LAN deployment**

Run on the server side:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

In this case, when the client connects, the `--server_address` should be the server-side LAN IP address, such as `<LAN IP address>:8080`.

**Scenario C: Cloud server deployment**

Run on the server side:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.policy_server \\
--host=0.0.0.0 \\
--port=8080`}
</CodeBlock>

In this case, when the client connects, the `--server_address` should be the server public IP address, such as `<server public IP>:8080`.

**Step 4: Choose inference parameters**

Run on the client side:

<CodeBlock language="bash">
{`"$HOME/.venvs/lerobot-async/bin/python" -m lerobot.async_inference.robot_client \\
--server_address="YOUR_SERVER_IP:8080" \\
--robot.type=so100_follower \\
--robot.port=/dev/tty.usbmodem585A0076841 \\
--robot.id=follower_so100 \\
--robot.cameras="{ laptop: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}, phone: {type: opencv, index_or_path: 0, width: 1920, height: 1080, fps: 30}}" \\
--task="dummy" \\
--policy_type=your_policy_type \\
--pretrained_name_or_path=user/model \\
--policy_device=cuda \\
--actions_per_chunk=50 \\
--chunk_size_threshold=0.5 \\
--aggregate_fn_name=weighted_average \\
--debug_visualize_queue_size=True`}
</CodeBlock>

Parameter explanations:

- `--server_address`

Specifies the address and port of the policy server. `<ip address>` should be replaced with 127.0.0.1 (local machine), `<LAN IP address>` (LAN), or `<server public IP>` (cloud server).

- `--robot.type, --robot.port, --robot.id, --robot.cameras`

Hardware device parameters. These should be kept consistent with the parameters used during dataset collection.

- `--task`

The task description. Vision-language policies such as SmolVLA can determine the action target based on the task text.

- `--policy_type`

Replace this with the specific policy name, for example:

- smolvla

- act

- `--pretrained_name_or_path`

This value should be replaced with the model path on the server side, or a model path on Hugging Face.

- `--policy_device`

Specifies the inference device used on the server side.

It can be cuda, mps, or cpu.

- `--actions_per_chunk=50`

Specifies how many actions are output in each inference.

The larger this value is:

Advantage: the action buffer is more sufficient, making it less likely to run out
Disadvantage: the prediction horizon is longer, so control error may accumulate more noticeably

- `--chunk_size_threshold=0.5`

Specifies when to request the next action chunk from the server.

This is a threshold, usually in the range 0 to 1.

It can be understood as: when the remaining proportion of the current action queue falls below this threshold, the client will send a new observation in advance and request the next action chunk.

Setting it to 0.5 here means:

when the current action chunk is about half consumed

the client starts requesting the next action chunk

The larger this value is, the more frequently requests are sent, and the more responsive the system becomes, but the load on the server also increases.

The smaller this value is, the closer the behavior gets to synchronous inference.

- `--aggregate_fn_name=weighted_average`

Specifies the aggregation method for overlapping action intervals.

In asynchronous inference, when the old action chunk has not yet been fully executed, the new action chunk may already have arrived.

In that case, the two chunks overlap over part of the time interval, and an aggregation function is needed to combine them into the final executed action.

The meaning of weighted_average is:

use a weighted average to fuse the overlapping part.

This usually makes action switching smoother and reduces abrupt changes.

- `--debug_visualize_queue_size=True`

Whether to visualize the action queue size at runtime.

When enabled, it allows you to see more directly whether the queue frequently hits the bottom, which helps you tune actions_per_chunk and chunk_size_threshold.

**Step 5: Adjust parameters based on robot behavior**

In asynchronous inference, there are two additional parameters that need adjustment which do not exist in synchronous inference:

Parameter Suggested initial value Description

actions_per_chunk 50 How many actions the policy outputs at one time. Typical values: 10–50.

chunk_size_threshold 0.5 When the remaining proportion of the action queue is ≤ chunk_size_threshold, the client sends a new action chunk request. The value range is [0, 1].

When --debug_visualize_queue_size=True, the change in action queue size will be plotted at runtime.

What asynchronous inference needs to balance is: the speed at which the server generates action chunks must be greater than or equal to the speed at which the client consumes action chunks. Otherwise, the action queue will empty, and the robot will begin to stutter again (this can be seen as the curve hitting the bottom in the queue visualization).

The speed at which the server generates action chunks is affected by factors such as model size, device type, VRAM / memory, and GPU compute power.

The speed at which the client consumes action chunks is affected by the configured execution fps.

If the queue frequently runs empty, you need to increase actions_per_chunk, increase chunk_size_threshold, or reduce fps.

If the queue curve fluctuates frequently but the remaining actions in the queue are always sufficient, you can appropriately decrease chunk_size_threshold.

In general:

the empirical range for actions_per_chunk is 10–50

the empirical range for chunk_size_threshold is 0.5–0.7; when tuning, it is recommended to start from 0.5 and gradually increase it

</details>

If you encounter the following error:

<CodeBlock language="bash">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

Try running the following command to resolve it:

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

Training should take several hours. You will find checkpoints in `outputs/train/act_so100_test/checkpoints`.

To resume training from a checkpoint, below is an example command to resume from `last` checkpoint of the `act_so101_test` policy:

<CodeBlock language="bash">
{`lerobot-train \\
  --config_path=outputs/train/act_so101_test/checkpoints/last/pretrained_model/train_config.json \\
  --resume=true`}
</CodeBlock>

<CodeBlock language="bash" title="Paste directly into a terminal (single line)">
{`lerobot-train --config_path=outputs/train/act_so101_test/checkpoints/last/pretrained_model/train_config.json --resume=true`}
</CodeBlock>

**Upload policy checkpoints**

Once training is done, upload the latest checkpoint with:

<CodeBlock language="bash">
{`hf upload \${HF_USER}/act_so101_test \\
  outputs/train/act_so101_test/checkpoints/last/pretrained_model`}
</CodeBlock>

You can also upload intermediate checkpoints with:

<CodeBlock language="bash">
{`CKPT=010000
hf upload \${HF_USER}/act_so101_test\${CKPT} \\
  outputs/train/act_so101_test/checkpoints/\${CKPT}/pretrained_model`}
</CodeBlock>

</section>

<section className="section-card" aria-labelledby="community-showcase">

## Seeed SO-101 community showcase {#community-showcase}

<So101CommunityShowcase />

</section>

## FAQ

<section id="faq" className="section-card">
  <div className="section-title">
    <span>FAQ</span>
    <h2>FAQ</h2>
    <p>Centralized troubleshooting for ports, servo IDs, ffmpeg, cameras, datasets, evaluation, and training.</p>
  </div>

<details className="rebot-demo-details">
<summary>Which LeRobot repository should I use?</summary>

Use the repository recommended in this wiki:

<CodeBlock language="bash">
{`git clone https://github.com/Seeed-Projects/lerobot.git ~/lerobot`}
</CodeBlock>

This version has been verified with SO-ARM10x. The upstream LeRobot repository changes quickly, so command arguments, dataset formats, and dependencies may differ from this tutorial.

</details>

<details className="rebot-demo-details">
<summary>`Motor 'gripper' was not found` during servo ID setup</summary>

If you see the following error:

<CodeBlock language="text">
{`Motor 'gripper' was not found, Make sure it is connected`}
</CodeBlock>

check whether the communication cable is connected correctly and whether the servo bus is powered with the correct voltage.

</details>

<details className="rebot-demo-details">
<summary>`Could not connect on port "/dev/ttyACM0"`</summary>

If `/dev/ttyACM0` exists but LeRobot cannot connect to it, the serial port permissions are usually missing. Run:

<CodeBlock language="bash">
{`sudo chmod 666 /dev/ttyACM*`}
</CodeBlock>

Also double-check whether the leader and follower arms are mapped to the expected ports.

</details>

<details className="rebot-demo-details">
<summary>`No valid stream found in input file`</summary>

If you see:

<CodeBlock language="text">
{`No valid stream found in input file. Is -1 of the desired media type?`}
</CodeBlock>

install ffmpeg 7.1.1:

<CodeBlock language="bash">
{`conda install ffmpeg=7.1.1 -c conda-forge`}
</CodeBlock>

<div className="image-frame">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/lerobot/lekiwi/No valid stream.png" alt="No valid stream error" />
</div>

</details>

<details className="rebot-demo-details">
<summary>`Present_Position` sync read failed</summary>

If you see:

<CodeBlock language="text">
{`ConnectionError: Failed to sync read 'Present_Position' on ids=[1,2,3,4,5,6] after 1 tries. [TxRxResult] There is no status packet!`}
</CodeBlock>

check whether the corresponding arm is powered on and whether the bus-servo data cables are loose or disconnected. If a servo LED is off, the cable before that servo may be loose.

</details>

<details className="rebot-demo-details" id="feetech-timeout-led">
<summary>What can the Feetech servo LED tell me about a timeout?</summary>

Check the red servo LED first. A steady LED usually indicates power, so check the bus connection and servo ID next. A blinking LED calls for checking load and supply voltage against the model's manual. If the LED is off, check power and wiring first. LED meanings vary by model. Check the rated voltage and use the correct supply for the 5 V, 7.4 V, or 12 V model. Power off before reconnecting servo wiring.

</details>

<details className="rebot-demo-details">
<summary>`Magnitude 30841 exceeds 2047` during calibration</summary>

If you see:

<CodeBlock language="text">
{`Magnitude 30841 exceeds 2047 (max for sign_bit_index=11)`}
</CodeBlock>

power off and restart the arm, then calibrate again. If the issue persists, use the Seeed Studio SoARM quick calibration tool to perform middle-position calibration and servo ID verification, then redo full-arm calibration.

</details>

<details className="rebot-demo-details">
<summary>How do I recalibrate after repair or part replacement?</summary>

Delete the old calibration files and recalibrate:

<CodeBlock language="bash">
{`rm -rf ~/.cache/huggingface/lerobot/calibration/robots
rm -rf ~/.cache/huggingface/lerobot/calibration/teleoperators`}
</CodeBlock>

Calibration information is stored as JSON files in these directories. If the hardware changes but the old calibration files remain, LeRobot may reuse outdated offsets.

</details>

<details className="rebot-demo-details">
<summary>Keyboard shortcuts do not work during recording</summary>

If the right arrow, left arrow, or ESC key does not respond during dataset recording, first check that the `$DISPLAY` environment variable is set. You can also try downgrading `pynput`:

<CodeBlock language="bash">
{`pip install pynput==1.6.8`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>How should I handle failed episodes during recording?</summary>

If the object falls, the gripper misses, or the episode quality is poor, move the arm back to a safe rest pose and press the left arrow key to discard and re-record the episode. If the task finishes early and the robot has returned to rest, press the right arrow key to move to the next episode without waiting for the full remaining time.

</details>

<details className="rebot-demo-details" id="record-file-exists">
<summary>How do I restart recording after a FileExistsError?</summary>

An interrupted <code>lerobot-record</code> run can leave a local dataset directory containing files such as <code>meta/info.json</code>. Starting again with that same directory may raise <code>FileExistsError</code>. Stop recording first, then verify the path in the error. If you set <code>--dataset.root</code>, use the actual output path.

To record from scratch, confirm there are no episodes you need, or back them up first. Then delete the entire local dataset directory and rerun the recording command. This example uses the default cache and a dataset called <code>green_cube</code>. Replace <code>your-user</code> and verify the <code>ls</code> output before deleting. <code>rm -rf</code> permanently deletes the directory. To keep valid recordings, use a new directory.

<CodeBlock language="bash">
{`dataset_dir="$HOME/.cache/huggingface/lerobot/your-user/green_cube"
ls -ld -- "$dataset_dir"`}
</CodeBlock>

<CodeBlock language="bash">
{`rm -rf -- "$dataset_dir"`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>What should I pay attention to during dataset collection?</summary>

Keep camera position, camera angle, and ambient lighting stable. Avoid unstable backgrounds or pedestrians in the camera view, because large differences between the recording and deployment environment may cause the policy to fail.

Set `--dataset.num_episodes` high enough before starting. Do not manually stop the recording midway unless necessary, because dataset statistics such as mean and variance are calculated after collection finishes and are required for training.

</details>

<details className="rebot-demo-details">
<summary>How do I delete or modify recorded datasets?</summary>

For deleting or editing recorded datasets, refer to the dataset tool tutorial:

[Dataset Tool](/lerobot_dataset_tool)

</details>

<details className="rebot-demo-details">
<summary>USB camera image data cannot be read</summary>

Avoid connecting the USB camera through a USB hub. Connect it directly to the device, preferably through a USB 3.0 port, to ensure sufficient image transmission bandwidth.

</details>

<details className="rebot-demo-details">
<summary>Orbbec camera timeout or serial-number mismatch</summary>

If you see a timeout while waiting for frames, unplug and reconnect the camera. If you see:

<CodeBlock language="text">
{`No Orbbec camera found for 'XXXX'`}
</CodeBlock>

run the camera detection command and update `serial_number_or_name` with the actual serial number:

<CodeBlock language="bash">
{`conda run --no-capture-output -n lerobot-depth lerobot-find-cameras orbbec`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`File exists` during evaluation</summary>

If evaluation reports that an `eval_` directory already exists, delete the existing evaluation folder first and run the program again.

<CodeBlock language="text">
{`File exists: 'home/xxxx/.cache/huggingface/lerobot/xxxxx/seeed/eval_xxxx'`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`mean is infinity` during evaluation</summary>

If you see:

<CodeBlock language="text">
{`mean is infinity. You should either initialize with stats as an argument or use a pretrained model`}
</CodeBlock>

make sure the camera keys in `--robot.cameras`, such as `front` and `side`, exactly match the keys used during dataset recording.

</details>

<details className="rebot-demo-details">
<summary>`TypeError: stack(): argument 'tensors' must be tuple of Tensors`</summary>

If you see:

<CodeBlock language="text">
{`TypeError: stack(): argument 'tensors' (position 1) must be tuple of Tensors, not Column`}
</CodeBlock>

try installing the compatible datasets version:

<CodeBlock language="bash">
{`python -m pip install "datasets>=4.8,<6"`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>`rerun` has no attribute `scalar`</summary>

If you see:

<CodeBlock language="text">
{`AttributeError: module 'rerun' has no attribute 'scalar'. Did you mean: 'scalars'?`}
</CodeBlock>

downgrade the rerun SDK:

<CodeBlock language="bash">
{`pip3 install rerun-sdk==0.23`}
</CodeBlock>

</details>

<details className="rebot-demo-details">
<summary>How long does ACT training usually take?</summary>

As a rough reference, training ACT on 50 episodes takes about 6 hours on a laptop RTX 3060 8GB, and about 2–3 hours on an RTX 4090 or A100. Actual time depends on dataset size, image resolution, batch size, and hardware.

</details>

:::tip
If you encounter unresolved software or dependency issues after checking this FAQ, report them to the [LeRobot GitHub repository](https://github.com/huggingface/lerobot) or the [LeRobot Discord channel](https://discord.gg/8TnwDdjFGU).
:::

</section>


### Camera troubleshooting {#camera-faq}

<details className="rebot-demo-details" id="camera-fps">
<summary>Why does requesting 30 fps return 120.1 fps?</summary>

If you see <code>RuntimeError: failed to set fps=30 (actual_fps=120.1)</code>, check whether the selected format and resolution support 30 fps. The example camera lists only about 120 fps for MJPG at 640×480. It supports 30 fps with YUYV at 640×480 or with MJPG at 1024×768.

Try uncompressed YUYV at low resolutions, such as 640×480, when bandwidth permits. Try compressed MJPG for higher resolutions, such as 1280×720 or above, or when cameras share USB bandwidth. Use the modes reported by <code>--list-formats-ext</code> for your camera.

</details>

<details className="rebot-demo-details" id="camera-device">
<summary>Why does one camera have multiple /dev/video nodes?</summary>

A camera can expose multiple nodes, including a metadata-only node. Run <code>v4l2-ctl -d /dev/video6 --all</code> and check <code>Device Caps</code> for <code>Video Capture</code> or <code>Video Capture Multiplanar</code>. Then run <code>--list-formats-ext</code> on that node to verify the stream modes.

Linux may reassign <code>/dev/videoN</code> after reconnection. If you keep the camera on the same USB port, find the stable path for the capture node and use the full path for <code>index_or_path</code>. Check the path again if you change ports.

<CodeBlock language="bash">
{`ls -l /dev/v4l/by-path/`}
</CodeBlock>

</details>

<details className="rebot-demo-details" id="camera-disconnect">
<summary>How do I troubleshoot errno=19 during recording?</summary>

If recording fails with <code>VIDIOC_REQBUFS: errno=19 (No such device)</code>, compare the USB disconnect timestamps in the kernel log with the recording error.

<CodeBlock language="bash">
{`journalctl -k | grep -i "USB disconnect"`}
</CodeBlock>

Check the cable and connectors, then try a direct USB 3.0 port. Avoid unpowered USB hubs when recording continuously from multiple cameras. After reconnecting, [check the capture node again](#camera-device) before restarting recording.

</details>

<details className="rebot-demo-details" id="camera-feature-keys">
<summary>How do I troubleshoot camera KeyError during inference?</summary>

Match the keys in <code>--robot.cameras</code> to the input features in the model's <code>config.json</code>. For example, if the model expects <code>observation.images.top</code> and <code>observation.images.wrist</code>, use <code>top</code> and <code>wrist</code> as the keys. Map the physical overhead and wrist cameras to those keys so the views match training.

</details>

## Citation

<section id="references" className="section-card">
  <div className="section-title">
    <span>References</span>
    <h2>Citation</h2>
    <p>Related documentation, projects, papers, and external resources.</p>
  </div>

[Chinese Document](https://wiki.seeedstudio.com/cn/lerobot_so100m_new/)

TheRobotStudio Project: [SO-ARM10x](https://github.com/TheRobotStudio/SO-ARM100)

Huggingface Project: [Lerobot](https://github.com/huggingface/lerobot/tree/main)

Dnsty: [Jetson Containers](https://github.com/dusty-nv/jetson-containers/tree/master/packages/robots/lerobot)

[Jetson AI Lab](https://www.jetson-ai-lab.com/lerobot.html)

[Diffusion Policy](https://diffusion-policy.cs.columbia.edu/)

[ACT or ALOHA](https://tonyzhaozh.github.io/aloha/)

[TDMPC](https://www.nicklashansen.com/td-mpc/)

[VQ-BeT](https://sjlee.cc/vq-bet/)

</section>

## Tech Support & Product Discussion

<section id="support" className="section-card">
  <div className="section-title">
    <span>Support</span>
    <h2>Tech Support & Product Discussion</h2>
    <p>Contact Seeed Studio and join community discussions for product questions.</p>
  </div>

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.


<div className="path-grid">
  <a className="path-card" href="https://forum.seeedstudio.com/" target="_blank" rel="noopener noreferrer"><strong>Forum</strong><span>Ask product and technical questions in the Seeed forum.</span></a>
  <a className="path-card" href="https://www.seeedstudio.com/contacts" target="_blank" rel="noopener noreferrer"><strong>Email Support</strong><span>Contact Seeed Studio support directly.</span></a>
  <a className="path-card" href="https://discord.gg/eWkprNDMU7" target="_blank" rel="noopener noreferrer"><strong>Discord</strong><span>Join the Seeed community on Discord.</span></a>
  <a className="path-card" href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" target="_blank" rel="noopener noreferrer"><strong>GitHub Discussion</strong><span>Discuss wiki content and documentation issues.</span></a>
</div>


</section>

</div>
