---
description: Set up wrc_demo on the reBot Arm B601-RS, verify it in Mock mode, configure vision and task models, calibrate the overhead camera, and run a pick-and-place demo.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png
title: B601-RS Agent Claw
keywords:
  - wrc_demo
  - reBot Arm B601-RS
  - visual grasping
  - vision-language model
  - Qwen3-VL
  - YOLOE
  - hand-eye calibration
  - conda
  - tutorial
slug: /wrc_demo_tutorial
last_update:
  date: 2026-11-11
  author: Seeed Studio
translation:
  skip: [zh-CN]
createdAt: '2026-06-15'
updatedAt: '2026-11-11'
url: https://wiki.seeedstudio.com/wrc_demo_tutorial/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-RS Embodied Agent Design Framework

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png" alt="reBot Arm B601-RS" />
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
  <a href="https://github.com/TheMoonAstronaut/wrc/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
  </a>
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python version" />
  <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="Supported platform" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="RGB-D camera" />
  <img src="https://img.shields.io/badge/Brain-VLM-purple.svg" alt="Vision-language model" />
</p>

<p align="center">
  <strong>Natural-language commands · Visual grasping · Hand-eye calibration · Local and cloud models · MCP extensions</strong>
</p>

This guide shows how to run [wrc_demo](https://github.com/TheMoonAstronaut/wrc) on the reBot Arm B601-RS. The project translates natural-language commands into robot skills, localizes objects with a depth camera, and uses Pinocchio to solve for arm poses. Verify the software in Mock mode before connecting the arm for calibration and pick-and-place.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent3.PNG" alt="wrc_demo visual grasping demonstration on the reBot Arm B601-RS" />
</p>

## Project Features

- Common commands use Reflex templates. Commands that match past experience use Habit. The configured model plans the remaining tasks.
- YOLOE provides open-vocabulary detection and instance segmentation. Depth data and hand-eye extrinsics locate objects in the arm's base frame.
- `SafetyHarness` checks streamed waypoints. The run directory stores skill calls and keyframes for troubleshooting detection, planning, and execution.
- The skill runtime, MCP gateway, and Mock backends let you test task orchestration before connecting hardware.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent2.PNG" alt="reBot Arm B601-RS embodied agent demonstration" />
</p>

## Specifications

| Item | Configuration |
| --- | --- |
| Arm | reBot Arm B601-RS, 6 degrees of freedom plus gripper, RobStride bus |
| Communication | SocketCAN, default interface `can0`, 1 Mbps |
| Overhead camera | Orbbec Gemini 2, RealSense D435i, or RealSense D405, fixed eye-to-hand mounting |
| Detector | YOLOE-26s-seg by default, with the MobileCLIP2-B text encoder |
| Model backends | Local Qwen3-VL, Anthropic, OpenAI-compatible APIs, MiniMax, and Mock |
| Recommended environment | Ubuntu 22.04, Python 3.10, and the `wrc-demo` Conda environment |
| Host resources | At least 16 GB of RAM and 10 GB of free disk space recommended. The local Qwen3-VL example uses 8 GB of VRAM as a reference. Actual requirements depend on the model and inference configuration. |

## Bill of Materials

| Part | Quantity | Purpose |
| --- | --- | --- |
| reBot Arm B601-RS with gripper | 1 | Pick and place objects |
| CAN adapter and cable | 1 set | Connect the arm to the host |
| 48 V power adapter | 1 | Power the arm |
| Orbbec Gemini 2, RealSense D435i, or RealSense D405, with a USB 3.0 cable and fixed mount | 1 set | Capture overhead RGB-D data |
| ArUco calibration board | 1 | Collect hand-eye calibration samples |
| Ubuntu host | 1 | Run detection, planning, and control |

Mock verification requires a host and Conda. Before operating the real arm, follow the [B601-RS Getting Started guide](https://wiki.seeedstudio.com/rebot_b601_rs_getting_started/) to assemble the arm, configure motor IDs, and set the zero position. Connect power to the arm, then connect the CAN adapter and camera to the host.

## Choose an Inference Path

The inference path determines where the task-planning model runs. Both paths run YOLOE, read depth data, and control the arm on the host.

| Path | Host requirements | On-device object detection | Task planning |
| --- | --- | --- | --- |
| 1. Local inference | Compatible NVIDIA GPU and driver | CUDA build of PyTorch with `detector.device: cuda:0` | Local vLLM server running Qwen3-VL |
| 2. Cloud inference | Intel CPU and access to a cloud API | CPU build of PyTorch with `detector.device: cpu` | Selected model through its cloud API |

Use the same tab when installing PyTorch, configuring the task model, and launching the demo. Both paths share the camera SDK, YOLOE weights, and hand-eye calibration steps.

## Set Up the Environment

### Installation and Verification

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Step 1. Clone the Repository and Create the Conda Environment

Install Git and [Miniforge](https://conda-forge.org/miniforge/) or another Conda distribution. After cloning, run the remaining commands from the `wrc` repository root. When you open a new terminal, return to this directory and activate the environment.

```bash
git clone https://github.com/TheMoonAstronaut/wrc.git
cd wrc
conda env create -f environment.yml
conda activate wrc-demo
python --version
command -v wrc-demo
```

Check that Python reports version 3.10 and `wrc-demo` resolves inside the active Conda environment. The repository's `environment.yml` installs the project and its dependencies. Next, install and verify the PyTorch build for your inference path.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Step 2. Install PyTorch for Your Inference Path

With the `wrc-demo` environment active, select a tab below. The commands use the versions from the visual grasping tutorial and can replace a different build of the same version.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Local inference (NVIDIA GPU)">

Run `nvidia-smi` to check that the driver recognizes your GPU. The example uses the CUDA 12.8 build. Choose a version compatible with your GPU and driver. [PyTorch release versions](https://pytorch.org/get-started/previous-versions/)

```bash
nvidia-smi
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cu128' 'torchvision==0.24.1+cu128' 'torchaudio==2.9.1+cu128' \
  --index-url https://download.pytorch.org/whl/cu128
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3, device='cuda'))"
```

Check that the version ends in `+cu128`, CUDA availability is `True`, and the command prints a CUDA tensor. In `configs/demo.yaml`, set `device` under the existing `detector` section to `cuda:0`. This verifies the PyTorch installation used by YOLOE. Set up vLLM for task planning in the later model configuration step.

:::tip CUDA library fails to load
If importing PyTorch reports a missing `libcudart.so`, check that the driver matches the wheel. Then install the repository's Conda activation hook if needed.

```bash
bash scripts/install_nvidia_libs_hook.sh
conda deactivate
conda activate wrc-demo
python -c "import torch; print(torch.cuda.is_available())"
```
:::

</TabItem>
<TabItem value="cloud" label="2. Cloud inference (CPU + API)">

On a host with only an Intel CPU, install PyTorch from the CPU wheel index. YOLOE runs on the CPU in this setup.

```bash
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cpu' 'torchvision==0.24.1+cpu' 'torchaudio==2.9.1+cpu' \
  --index-url https://download.pytorch.org/whl/cpu
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3))"
```

Check that the version ends in `+cpu`, the CUDA build is `None`, CUDA availability is `False`, and the command prints a CPU tensor. In `configs/demo.yaml`, set `device` under `detector` to `cpu`.

</TabItem>
</Tabs>

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### Step 3. Verify in Mock Mode

```bash
wrc-demo --camera mock --arm mock --llm mock \
  --task "go home" --no-view --no-serve
```

Check that the task report shows `success: True`. This command uses a simulated camera, arm, and model to verify the entry point and task flow. You can also run the repository's calibration and configuration tests.

```bash
cd ~/wrc
pytest tests/test_extrinsics_loader.py \
       tests/test_hand_eye_compensation_per_camera.py \
       tests/test_demo_yaml_llm_profile.py -q
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4</span>
<div className="rebot-step-content">

#### Step 4. Install System and Camera Dependencies for the Real Arm

Run this step from the `wrc` repository root. Select the tab for the camera you connected.

<div className="rebot-step-flow rebot-step-flow--substeps">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.1</span>
<div className="rebot-step-content">

##### 4.1 Install Common System Dependencies

```bash
sudo apt update
sudo apt install -y libusb-1.0-0-dev ffmpeg git can-utils
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.2</span>
<div className="rebot-step-content">

##### 4.2 Install the SDK and Configure Your Camera

Set `camera.profile` in `configs/demo.yaml`. Hand-eye calibration and the real-hardware demo read this setting.

```yaml
camera:
  profile: orbbec_overhead
```

| Connected camera | `camera.profile` | Camera configuration file |
| --- | --- | --- |
| Orbbec Gemini 2 | `orbbec_overhead` | `configs/cameras/orbbec_overhead.yaml` |
| RealSense D435i | `d435i` | `configs/cameras/d435i.yaml` |
| RealSense D405 | `d405` | `configs/cameras/d405.yaml` |

<Tabs groupId="rebot-agent-camera-sdk" defaultValue="orbbec">
<TabItem value="orbbec" label="Orbbec Gemini 2">

Install the camera SDK separately in the `wrc-demo` environment. Then follow the [Orbbec SDK instructions for Linux](https://github.com/orbbec/pyorbbecsdk) to configure the udev rules.

```bash
PYTHONNOUSERSITE=1 python -m pip install "pyorbbecsdk2>=2.1.1"
```

Unplug and reconnect the camera after configuring the rules.

:::tip Orbbec SDK installation fails
If pip reports `resolution-too-deep`, check that you are installing the SDK separately in the active Conda environment. See the [Orbbec Python SDK](https://github.com/orbbec/pyorbbecsdk) for instructions on installing from source.
:::

</TabItem>
<TabItem value="realsense" label="RealSense D435i / D405">

Install `pyrealsense2` in the `wrc-demo` environment and connect the camera over USB 3. [RealSense Python SDK](https://pypi.org/project/pyrealsense2/)

```bash
PYTHONNOUSERSITE=1 python -m pip install pyrealsense2
```

The ideal depth range is 7–50 cm for the D405 and 0.3–3 m for the D435i. When switching to a D405, check that the calibration board and grasp targets are within range after mounting the camera. The D405 profile defaults to 848 × 480 color and depth streams at 15 FPS. [RealSense camera specifications](https://www.realsenseai.com/compare-depth-cameras/)

</TabItem>
</Tabs>

After saving the profile and installing the matching SDK, run `wrc-calib-top --list`. Check that the list includes your camera's serial number before continuing to hand-eye calibration.

</div>
</section>
</div>

</div>
</section>
</div>

## Prepare the Vision Model

Both inference paths use YOLOE for on-device detection. The project defaults to `models/yoloe-26s-seg.pt` and uses MobileCLIP2-B to encode class names. With the `wrc-demo` environment active, run the command below from the repository root. When you first set text classes, Ultralytics attempts to install the CLIP tokenizer and download `mobileclip2_b.ts` to the current directory. [Ultralytics installation instructions](https://docs.ultralytics.com/models/yoloe#installation-and-requirements)

```bash
PYTHONNOUSERSITE=1 python -c "from ultralytics import YOLOE; model = YOLOE('models/yoloe-26s-seg.pt'); model.set_classes(['cube', 'box']); print('YOLOE weights and text encoder OK')"
```

Continue when you see `YOLOE weights and text encoder OK`. You can run this check without connecting the camera or arm.

:::tip Automatic download or installation fails
If `mobileclip2_b.ts` is missing from the repository root, download it from the official release with the following command.

```bash
wget -c https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
```

If the file already exists under `models/`, use `ln -sf models/mobileclip2_b.ts mobileclip2_b.ts` to create a symlink. If the error reports a missing `clip` module, run `PYTHONNOUSERSITE=1 python -m pip install git+https://github.com/ultralytics/CLIP.git`. Then run the verification command again.
:::

## Configure the Task-Planning Model

Set `llm.profile` in `configs/demo.yaml` to select the default backend. Use a filename from `configs/llm/` without the `.yaml` extension.

The `local_qwen3_vl` profile points `base_url` to the local vLLM server at `http://127.0.0.1:8080/v1`.

The default `kimi_code` profile points `base_url` to `https://api.kimi.com/coding/v1`.

```yaml
llm:
  profile: kimi_code
```

- To switch backends for a single run, pass `--llm` to `wrc-demo`, for example `--llm local_qwen3_vl`. The CLI flag overrides `llm.profile` in `demo.yaml`.
- To use a different model with the same backend, update `model` in the profile under `configs/llm/`. For a cloud service, enter the provider's model ID. For vLLM, use the model name returned by the `/v1/models` command below.

Follow the tab for your backend. The launch script can start vLLM for the local path. For the cloud path, set the API key before running `wrc-demo`. Both paths run YOLOE locally on the device selected by `detector.device` in `configs/demo.yaml`.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Local inference (NVIDIA GPU)">

With the `wrc-demo` environment active, download the Qwen3-VL weights from the repository root for the local vLLM server.

```bash
hf download cyankiwi/Qwen3-VL-2B-Instruct-AWQ-4bit \
  --local-dir models/qwen3-vl-2b-awq-4bit
```

Open another terminal and change to the repository root. Install `uv`, then create a separate environment for vLLM and install its dependencies. If the environment already exists, you can reuse it.

```bash
uv venv ~/cosmos3-venv --python 3.13
source ~/cosmos3-venv/bin/activate
uv pip install --torch-backend=auto "vllm>=0.23.0" "transformers>=5.11.0"
```

Once the weights and environment are ready, continue to the real-hardware launch step.

:::tip Start and check vLLM separately (optional)
Run the commands below to check the model service in advance or to start the demo directly with `wrc-demo --llm local_qwen3_vl`. The `--bg` option starts vLLM in the background.

```bash
bash scripts/start_cosmos3_server.sh --bg
bash scripts/start_cosmos3_server.sh --status
curl --fail --silent --show-error http://127.0.0.1:8080/v1/models
```

Wait for the last command to return the model list before running the demo. If vLLM is installed elsewhere, set `VLLM_VENV_BIN` to the environment's `bin` directory. The default service log is `/tmp/vllm_cosmos3.log`.
:::

</TabItem>
<TabItem value="cloud" label="2. Cloud inference (CPU + API)">

The cloud path uses an API for task planning. It still uses the YOLOE weights and MobileCLIP2-B from the previous section for local detection. The local Qwen3-VL weights and vLLM are optional for this path.

1. **Choose a profile.** Select your provider and check which environment variable it uses.

   | Profile | Configuration file | API key environment variable |
   | --- | --- | --- |
   | `anthropic` | `configs/llm/anthropic.yaml` | `ANTHROPIC_API_KEY` |
   | `openai` | `configs/llm/openai.yaml` | `OPENAI_API_KEY` |
   | `minimax` | `configs/llm/minimax.yaml` | `MINIMAX_API_KEY` |
   | `kimi_code` (default) | `configs/llm/kimi_code.yaml` | `KIMI_CODE_API_KEY` |
   | `kimi` (Kimi Open Platform) | `configs/llm/kimi.yaml` | `MOONSHOT_API_KEY` |

   The Kimi Code profile uses the China endpoint `https://api.kimi.com/coding/v1` and the `kimi-for-coding` model to plan tasks from local YOLOE detections. Use a key issued by the Kimi Code console. [Kimi Code API setup](https://www.kimi.com/code/docs/)

2. **Set the API key.** Run the following command from the WRC repository root. Enter your Kimi Code API key at the hidden prompt and press Enter.

   ```bash
   bash scripts/setup_kimi_code_key.sh
   ```

   The script saves the key to `.kimi-code-api-key` in the repository root. Git ignores the file, which has permission mode `600`. WRC loads the saved key when you launch the same checkout from a new terminal. Run the same command again to replace the key. For the other providers in the table, export the corresponding environment variable in the terminal where you launch the demo.

3. **Verify in Mock mode.** Activate `wrc-demo` and run the command below. For a different provider, replace the profile in `--llm kimi_code` with a name from the table.

   ```bash
   wrc-demo --camera mock --arm mock --llm kimi_code \
     --task "Survey the workspace and report the objects you find." --no-view --no-serve
   ```

   Check that the task report shows `path: llm` and `success: True`. Common commands such as `go home` use Reflex and can verify the startup flow.

</TabItem>
</Tabs>

## Hand-Eye Calibration

Gemini 2, D435i, and D405 use the same calibration procedure. Hand-eye calibration establishes the transform from the camera to the arm's base frame. Recalibrate after replacing or moving the camera. If SciPy is missing from your `wrc-demo` environment, install it with `python -m pip install scipy`.

### Calibration Procedure

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Step 1. Prepare the Calibration Board and Connect the Devices

Print the [100 mm ArUco calibration board](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/aruco100x100.pdf) at actual size. Use dictionary `4x4_50` and marker ID 0. Measure the side length of the printed marker in meters and pass it to `--marker-size`.

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent4.PNG" alt="ArUco calibration board positioned in the overhead camera's field of view" />
</p>

Check that the host recognizes the CAN interface. If it does not recognize the kit's PCAN-USB adapter, run `sudo modprobe peak_usb`. If the interface is named `can1`, update both the commands and `channel` in `sdk/config/rebotarm_rs.yaml`.

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

List the camera models and serial numbers.

```bash
wrc-calib-top --list
```

Replace the placeholder below with the serial number of the overhead camera. The bind command writes it to the selected camera profile.

```bash
wrc-calib-top --bind top --serial YOUR_CAMERA_SERIAL
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Step 2. Collect Samples and Save the Calibration

By default, `wrc-calib-top` writes to `extrinsics.source` in the selected camera profile. The grasping demo reads from the same path. The default files are `data/calibration/hand_eye_top.local.json` for Gemini 2, `data/calibration/hand_eye_d435i.local.json` for D435i, and `data/calibration/hand_eye_d405.local.json` for D405. To use an existing calibration, point `extrinsics.source` in the corresponding camera YAML file to it.

:::warning Arm movement
Automatic calibration moves the arm. Before starting, verify the zero position, secure the camera mount and calibration board, clear the arm's range of motion, and be ready to stop it. Before sampling manually, check that you can guide the arm safely.
:::

<Tabs groupId="rebot-agent-calibration-mode" defaultValue="auto">
<TabItem value="auto" label="Automatic sampling">

Collect samples automatically at preset poses. Replace `0.10` with the measured marker side length.

```bash
wrc-calib-top --marker-size 0.10 --n 30
```

</TabItem>
<TabItem value="manual" label="Manual sampling">

Move the arm through a series of poses. Press Enter to capture a sample each time the marker is clearly visible and stable. Replace `0.10` with the measured marker side length.

```bash
wrc-calib-top --marker-size 0.10 --manual --n 30
```

</TabItem>
</Tabs>

</div>
</section>
</div>

## Run the Visual Grasping Demo

The video below shows the visual grasping demo on Bilibili.

<div className="video-container">
  <iframe
    width="900"
    height="600"
    src="https://player.bilibili.com/player.html?bvid=BV1aWtz6MEKf&page=1&autoplay=0"
    title="From VLM inference to real-time control on the reBot Arm B601-RS"
    frameBorder="0"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

### Launch and Interact

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Step 1. Launch the Real-Hardware Demo

:::warning Starting and operating the real arm
Before launching, check the CAN interface, camera, and calibration configuration. Keep people and obstacles clear of the workspace. With the arm in a safe pose, check the camera view and object detections before sending a pick-and-place command.
:::

Run the commands from the repository root. Both launch methods use the `camera.profile` configured in step 4.2.

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. Local inference (NVIDIA GPU)">

After downloading the weights and setting up vLLM, run the commands below. `WRC_LLM=local_qwen3_vl` selects the local profile. The script checks the model API on port `8080`. It reuses a responding server or starts vLLM in the background and waits for the API before launching the demo.

```bash
conda activate wrc-demo
sudo -v
WRC_LLM=local_qwen3_vl bash scripts/start_all.sh --repl --real
```

</TabItem>
<TabItem value="cloud" label="2. Cloud inference (CPU + API)">

Run `wrc-demo` from the repository root. Kimi Code loads the saved project key automatically. For another provider, export its API key in the launch terminal and replace `kimi_code` with the profile you verified in Mock mode.

```bash
conda activate wrc-demo
wrc-demo --arm rebot_rs \
  --llm kimi_code --interactive --no-view
```

</TabItem>
</Tabs>

**Adjust the gripper's insertion depth**

If the jaws only touch the top surface of the object as they close, increase the current value of `insertion_depth_m` under `grasp` in `configs/demo.yaml` by `0.005` (5 mm). For example, if the current value is `0.02`, try `0.025`. This setting moves the grasp point along the approach direction and uses meters.

Save the file and restart the demo. Check where the jaws contact the object and how much clearance they have above the table. If the grasp is still too high, increase the value by 2–3 mm (`0.002`–`0.003` m) at a time and test after each change.

`insertion_depth_m` applies to grasps planned from a segmentation mask and depth image. `pregrasp_offset_m` sets the distance between the pregrasp and grasp poses. If the run uses the oriented bounding box (OBB) fallback, increase `grasp.depth_fraction` to move the grasp point deeper.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Step 2. Observe the Scene and Send a Task

Enter a command when the terminal shows the `task>` prompt. If the terminal prints a `LIVESTREAM dashboard` URL, open it in a browser to see the camera view and task status.

| Example command | Action |
| --- | --- |
| `look around` | List detected objects |
| `open the gripper` | Open the gripper |
| `pick up X and put in Y` | Pick up X and put it in Y. Use names the detector can recognize in the scene. |
| `go home` | Return the arm to its home pose |

Check `success`, `path`, and `summary` in the task report. To inspect individual skill calls and execution frames, open `trace.jsonl` and the keyframes in the corresponding `runs/` directory.

</div>
</section>
</div>

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `wrc-demo` command is missing | Activate the `wrc-demo` environment and run `command -v wrc-demo`. If it returns no path, check the pip installation log from environment setup. |
| Camera is missing or the serial number does not match | Reconnect the camera, then check the USB connection and udev rules. Run `wrc-calib-top --list` and compare the camera serial numbers in the calibration result and camera profile. |
| ArUco detection is unstable or the residual is high | Check the printed size, lighting, and marker clarity. Make sure the marker is visible in the sampling poses and collect more valid samples. |
| The detector finds the object, but the grasp point is offset or IK fails | Check the hand-eye extrinsics, camera mount, depth image, and whether the object lies within reach. Recalibrate after moving the mount. |
| YOLOE fails to load the text encoder | Launch from the repository root and check for the `mobileclip2_b.ts` file or symlink. Repeat the text class check in Prepare the Vision Model. |
| The cloud model fails to initialize | Check the profile's model, service URL, and API key. For Kimi Code, run `bash scripts/setup_kimi_code_key.sh` again to update the key. For another provider, check the corresponding environment variable in the launch terminal. |
| The GPU runs out of memory during local inference | Set YOLOE's `detector.device` to `cpu` to free VRAM for vLLM, then check the vLLM logs and context configuration. |
| The cloud workflow reports a vLLM startup error | Run the `wrc-demo --llm` command from the cloud tab and configure the API key for the selected profile. |

## Customize the Configuration

### Add a Model Profile

For another service compatible with OpenAI Chat Completions, copy `configs/llm/openai.yaml` to a new file and keep `type: openai_compat`. Set `base_url`, `model`, and `env_key` using the provider's API URL, model ID, and API key environment variable. Choose a model that supports tool calling. Set `supports_vision` to `false` if the model only needs local YOLOE detection results. The native Anthropic profile, `configs/llm/anthropic.yaml`, uses `type: anthropic` and reads `ANTHROPIC_API_KEY`.

Verify the new profile with the Mock camera and arm. Replace `custom` with the YAML filename without the extension. Use a command that requires the model and check the execution path in the task report.

```bash
wrc-demo --camera mock --arm mock --llm custom \
  --task "Survey the workspace and report the objects you find." --no-view --no-serve
```

### Tune Detection and Pick-and-Place

- Add the names of objects in your scene to `detect_classes` in `configs/demo.yaml`. Adjust `detector.conf` and check for both missed detections and false positives.
- Under `grasp`, adjust the pregrasp offset (`pregrasp_offset_m`), insertion depth (`insertion_depth_m`), or release height (`release_height_m`). Change one value at a time and check the trajectory and placement.
- If calibration is correct and you see a consistent translation offset, fine-tune `x`, `y`, and `z` in the camera profile's `extrinsics.hand_eye_compensation_m`. The values are in meters.
- `safety` defines the TCP workspace, table clearance, joint margins, and perception timeout. When adjusting joint limits, keep IK's `limit_margin` greater than the safety check's `joint_margin` and verify the change in Mock mode first.

## Extend the Project

### Add a Skill

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### Step 1. Implement the Skill Method

Implement `skill_<name>()` in `SkillRuntime` in `src/wrc_demo/skills/runtime.py`. Validate inputs before executing the skill and use `self.arm` to access the arm interface with safety checks.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### Step 2. Register the Tool Specification

Define the tool name, description, parameter types, and required parameters in `TOOL_SPECS`. The trace records calls dispatched through `SkillRuntime.execute()`. The MCP gateway exposes tools based on the specification and its filtering rules.

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### Step 3. Register Skills That Move the Arm

Add skills that move the arm to `_MOTION_SKILLS` so the runtime pauses updates to the world model's beliefs during motion. You can also register common text commands in `src/wrc_demo/agent/reflex.py` to dispatch them directly to a skill.

</div>
</section>
</div>

### Extend Perception and Grasp Planning

- To add a detector, implement the interface in `src/wrc_demo/perception/detector.py` and return a list of `Detection` instances. Register it in `_make_detector()` in `apps/demo.py`.
- To add a grasp planner, generate `Grasp` candidates under `src/wrc_demo/grasping/` and connect them to the existing candidate filtering, IK, and safety checks through `SkillRuntime._plan_grasps()`.

## Architecture Overview

| Module | Responsibility |
| --- | --- |
| `apps/` | CLI, live preview, and MCP server entry points |
| `agent/` | Reflex, Habit, LLM orchestration, and tracing |
| `perception/`, `memory/` | Camera streams, detection, object localization, and scene memory |
| `calibration/` | Estimate hand-eye extrinsics using ArUco, camera intrinsics, and Pinocchio forward kinematics |
| `grasping/` | Generate and filter grasp candidates |
| `skills/`, `control/`, `safety/` | Dispatch skills, solve kinematics, and check trajectory waypoints |

The detector uses the latest camera frame. The world model tracks object positions using depth and extrinsics. The planner can generate candidates from image masks in the camera frame or from oriented bounding boxes in the base frame. When GraspGen-X is enabled and its service is available, the planner also includes learned candidates. Each path produces the same `Grasp` data type. Candidates pass through gripper-width filtering, IK, and safety checks before execution.

Each pick-and-place task records its decision path, skill calls, and keyframes. Use the trace under `runs/` to identify whether a failure occurred during localization, candidate filtering, or motion execution.

## References

- [wrc_demo source code and documentation](https://github.com/TheMoonAstronaut/wrc)
- [reBot Arm B601-RS Getting Started](https://wiki.seeedstudio.com/rebot_b601_rs_getting_started/)
- [reBot Arm B601-RS Visual Grasping Demo](https://wiki.seeedstudio.com/rebot_arm_b601_rs_grasping_demo/)
