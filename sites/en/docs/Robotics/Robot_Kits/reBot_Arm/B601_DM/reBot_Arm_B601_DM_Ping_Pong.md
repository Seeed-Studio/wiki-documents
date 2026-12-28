---
title: reBot-DM Ping-Pong
sidebar_label: reBot-DM Ping-Pong
description: Try bouncing a ball with the reBot Arm B601-DM in your browser or in MuJoCo. Learn how to mount the paddle, calibrate the camera and test the real arm in stages.
slug: /rebot_arm_b601_dm_ping_pong
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
sku: 100065783, 100095532
keywords:
  - reBot Arm B601-DM
  - Scratch 120
  - ping-pong
  - RealSense D435i
  - MuJoCo
  - Isaac Lab
translation:
  skip: [zh-CN]
last_update:
  date: 2026-12-23
  author: liujunjie
createdAt: '2026-12-23'
updatedAt: '2026-12-23'
url: https://wiki.seeedstudio.com/rebot_arm_b601_dm_ping_pong/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<style>{`
  article .anchor > .hash-link { display: none; }
`}</style>

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" width={800} alt="reBot Arm B601-DM" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7"></path>
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4"></path>
    </svg>
  </a>
</div>

See how many times the **reBot Arm B601-DM** can bounce a ball in your browser. The target height is **17 cm** above the paddle. No installation or hardware required.

The project includes the trained **Scratch 120** model. Before you [use the real arm](#real-arm), [run the model locally in MuJoCo](#local-simulation) to check your setup.

<GitHubStarButton owner="Yakamoz-27" repo="rebot-b601-pingpong" fallbackCount={14} />

## Try ping-pong in your browser {#experience}

Select **DM Bounce** and click **Drop**. The ball falls from about 25 cm above the paddle center.

Click inside the ring to choose a drop point. Drag to rotate the view, press Space to drop at the center or press `R` to reset.

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en"
    title="Interactive reBot-DM Scratch 120 ping-pong experience"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=en" target="_blank" rel="noopener noreferrer">Try it in a new tab <span aria-hidden="true">↗</span></a>
</div>

## 1. Bounce a ball in simulation {#simulation}

### Check bounce height and distance from the paddle center

Switch tabs to see bounce height and distance from the paddle center in the MuJoCo examples.

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Scratch 120 bouncing">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="One MuJoCo trial with 36 consecutive hits in 12 s and an average bounce height of 16.8 cm." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">Apex height (cm)</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">Target 17 cm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 140.0H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">21</text><text x="45" y="147.0" fill="#007064">17</text><text x="45" y="225">13</text></g>
    <polyline points="75.4,109.5 92.8,117.6 110.2,125.9 127.6,120.7 144.9,135.2 162.3,163.8 179.7,146.8 197.1,134.0 214.5,100.7 231.9,137.8 249.3,165.3 266.7,175.3 284.1,185.2 301.4,184.8 318.8,131.6 336.2,160.6 353.6,171.6 371.0,121.2 388.4,122.0 405.8,112.9 423.2,118.5 440.6,138.4 457.9,143.4 475.3,144.4 492.7,154.6 510.1,112.3 527.5,118.4 544.9,136.5 562.3,163.2 579.7,169.6 597.1,156.3 614.4,154.5 631.8,154.2 649.2,164.2 666.6,154.9 684.0,174.0" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="75.4" y="248">1</text><text x="197.1" y="248">8</text><text x="318.8" y="248">15</text><text x="440.6" y="248">22</text><text x="562.3" y="248">29</text><text x="684.0" y="248">36</text><text x="364" y="277">Hit number</text></g>
  </svg>
  <figcaption>One MuJoCo trial with 36 consecutive hits in 12 s and an average bounce height of 16.8 cm.</figcaption>
</figure>

</TabItem>

<TabItem value="balance" label="Balancing (simulation only)">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="DM balancing in MuJoCo, sampled every 0.1 s. The dashed line marks 1 cm from the paddle center." width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">Distance from center (mm)</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">Center tolerance 10 mm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 173.4H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">35</text><text x="45" y="180.4" fill="#007064">10</text><text x="45" y="225">0</text></g>
    <polyline points="58.0,83.5 65.8,93.8 73.7,95.0 81.5,94.1 89.3,99.3 97.1,118.1 104.9,139.9 112.8,160.5 120.6,184.5 128.4,203.8 136.2,213.8 144.1,207.5 151.9,207.9 159.7,208.2 167.6,209.3 175.4,198.2 183.2,198.5 191.0,201.3 198.8,199.6 206.7,197.6 214.5,187.3 222.3,188.4 230.2,194.5 238.0,191.1 245.8,191.8 253.6,190.3 261.5,189.4 269.3,191.8 277.1,194.6 284.9,196.7 292.8,198.2 300.6,196.8 308.4,200.4 316.2,200.6 324.1,198.8 331.9,200.0 339.7,198.4 347.5,197.6 355.3,202.9 363.2,208.0 371.0,205.7 378.8,210.5 386.7,202.5 394.5,203.4 402.3,201.6 410.1,203.4 417.9,207.3 425.8,213.1 433.6,211.0 441.4,213.0 449.2,209.9 457.1,214.9 464.9,211.4 472.7,212.9 480.6,208.4 488.4,207.5 496.2,213.5 504.0,211.3 511.8,207.3 519.7,212.2 527.5,212.2 535.3,213.8 543.2,214.3 551.0,216.5 558.8,212.2 566.6,212.9 574.4,212.1 582.3,214.8 590.1,210.0 597.9,217.4 605.8,212.0 613.6,213.4 621.4,216.8 629.2,213.3 637.1,211.7 644.9,212.8 652.7,214.7 660.5,215.7 668.4,211.2 676.2,209.5 684.0,212.9" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="58.0" y="248">0</text><text x="214.5" y="248">2</text><text x="371.0" y="248">4</text><text x="527.5" y="248">6</text><text x="684.0" y="248">8</text><text x="364" y="277">Time (s)</text></g>
  </svg>
  <figcaption>DM balancing in MuJoCo, sampled every 0.1 s. The dashed line marks 1 cm from the paddle center.</figcaption>
</figure>

</TabItem>

</Tabs>

### Run MuJoCo locally {#local-simulation}

Use a Linux computer with Python 3.11, Git and a G++ compiler with OpenMP support. Leave the arm disconnected. You can skip printing, and you don’t need a dedicated GPU. Run the commands in order.

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Set up the Python environment</h4>

Open a fresh Linux terminal. Use the project environment name `.venv`. Conda is optional.

If you already have the project, start in its parent folder and skip the first line.

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
python3.11 -m venv .venv
```

In every new terminal, run both lines from the project folder, including for simulation.

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

Install the dependencies and run the checks. Look for `OK` beside each file and at the end of the test.

```bash
.venv/bin/python -m pip install numpy pyyaml "mujoco>=3.6,<4" opencv-python
(cd deploy/policies/scratch120_20261220 && sha256sum -c SHA256SUMS)
python -B tests/test_dm_scratch120.py -v
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Simulate bouncing or balancing</h4>

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Scratch 120 bouncing">

Check the simulation environment. The first run may take a moment.

```bash
export OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
python -B tools/dm_scratch/test_holdout.py
```

When you see `Ran 3 tests` and `OK`, simulate one trial.

```bash
OUT="logs/dm/review_$(date +%Y%m%d_%H%M%S)"
ACTOR=deploy/policies/scratch120_20261220/scratch.npz
python -B tools/dm_scratch/holdout.py --seed 809173 --balls 1 --jobs 1 \
  --target-cm 17 --policies "scratch=$ACTOR" --output "$OUT/one"
```

This test has no animation window. Display the duration (`seconds`), consecutive hits (`streak`) and average bounce height (`apex_cm`).

```bash
python - "$OUT/one/summary.csv" <<'PY'
import csv, sys
with open(sys.argv[1]) as f:
    row = next(csv.DictReader(f))
print("seconds:", row["seconds"], "streak:", row["streak"], "apex_cm:", round(float(row["apex_cm"]), 1))
PY
```

The example ran for **12 seconds with 36 consecutive hits and an average bounce height of 16.8 cm**. Results may vary slightly by version. For details, see `episodes.csv` and `hits.csv` in `$OUT/one/`.

</TabItem>

<TabItem value="balance" label="Balancing (simulation only)">

Run three trials and check whether the ball settles within 1 cm of the paddle center. Add `--viewer` to watch the simulation.

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
```

</TabItem>

</Tabs>

  </div>
</section>

</div>

If you see a missing `mujoco/mujoco.h` error, run `source .venv/bin/activate` and reinstall MuJoCo with the command above. Other Python environments may put the files in different places.

### Train and test a bounce model in simulation (optional)

Training a new model requires an NVIDIA GPU with CUDA support. If you use the supplied Scratch 120 model, skip ahead to [the real arm](#real-arm).

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Prepare the training environments</h4>

Prepare the three environments below. From the project root, set `M`, `P` and `C` to their respective Python paths.

| Environment | Dependencies |
| --- | --- |
| M · Simulation and plots | [Local simulation environment](#local-simulation) plus Matplotlib |
| P · Training and evaluation | Python 3.12, Isaac Lab 3.0.0, ovphysx 0.6.4.72118723, PyTorch 2.11.0, NumPy 2.2.6, Numba 0.68.1 |
| C · Initial conversion | Python 3.12, isaacsim-asset-isolated and isaacsim-robot-schema 6.2.0.0, urdf-usd-converter 0.3.2 |

```bash
export REBOT_ARM=dm OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
S=tools/dm_scratch
M="$PWD/.venv/bin/python"
export PYTHONPATH="$PWD:$PWD/tools/dm_identify:$PWD/source:$PWD/tools:$PWD/$S:$PWD/real"
P="$PWD/.venv-isaac/bin/python"
C="$PWD/.venv-import/bin/python"
export NUMBA_CACHE_DIR="$PWD/logs/dm/numba_ppo"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Convert the DM model</h4>

Run this only if `logs/dm/isaac_dm` does not exist. If validation fails, check the model and mesh files.

```bash
"$C" -B tools/dm_identify/dm_usd.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Train and export the policy</h4>

Test the simulated camera and training software. Start training once both tests pass.

```bash
NUMBA_CACHE_DIR="$PWD/logs/dm/numba_test" "$P" -B "$S/test_camera.py"
"$P" -B "$S/test_learner.py"
```

```bash
RUN="logs/dm/train_$(date +%Y%m%d_%H%M%S)"
"$P" -Bu "$S/train.py" --envs 1024 --updates 144 --rollout 24 --save-every 12 \
  --seed 636127 --target-cm 17 --output "$RUN"
```

After training, look for `scratch.pt` and `scratch.npz` from update 120 in `$RUN/u0120/`. Keep the original model files intact.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Test in both simulators</h4>

Test 64 balls in each simulator, MuJoCo and Isaac Lab.

```bash
"$M" -B "$S/screen.py" "$RUN"
"$M" -B "$S/final_check.py" "$RUN" --isaac-python "$P" --balls 64 --jobs 5
"$M" -B "$S/report.py" "$RUN"
```

Open `$RUN/comparison.csv`. A successful trial lasts 12 active seconds with at least 20 consecutive valid hits. The original Scratch 120 scored 62/64 in MuJoCo and 30/64 in Isaac Lab. After simulation, start hardware verification of any new policy in shadow mode.

  </div>
</section>

</div>

## 2. Bounce a ball with the real arm {#real-arm}

### Check hardware and safety requirements

After [simulating a bounce in MuJoCo](#local-simulation), use the same computer and Python environment. Prepare a B601-DM, a USB–CAN adapter, a RealSense D435i camera with a fixed mount, a white paddle, a white ping-pong ball and the printed marker below.

:::caution Check these requirements before using a real arm

- You need a **hardware emergency stop and independent support** that can catch the arm if it loses power.
- Calibration requires a **hand-guiding program** that streams all six joint angles. The project does not include one. If you don’t have one yet, use the [simulations](#simulation) for now.

:::

:::warning Before every movement

- Secure the base and check that independent support can catch the arm. The arm can drop even after the program exits.
- Clear the full path of the arm and paddle, including the return path. Keep a hand on the hardware emergency stop.
- Keep the arm terminal visible. The operator must check the area and type each `yes` personally. Use only the first six joints (J1 to J6). Keep all speed, angle and communication protections in place.
- If the arm moves unexpectedly, a joint lags or the computer loses contact with the arm, stop the test immediately and follow your site’s emergency procedure. Use the hardware emergency stop in danger.
:::

### Print the marker and mount the paddle

**Print the marker.** [Download the ArUco paddle marker (A4 PDF)](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf). Print at 100% with page fitting off. Check that the scale measures 10 cm.

**3D print the paddle.** Print the fit sample first and check that it fits between the gripper mounts. Skip the table if you already have the matching white paddle.

:::warning Support the arm and disconnect power before fitting the paddle

The paddle joins the two gripper mounts. Keep the gripper closed once fitted. Never send commands to joint 7 (J7), which operates the gripper. This includes opening, closing, homing and setting zero.

:::

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/3e8fae0a099bfdd11ecf1d7748b6795ad97cfb68/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="Paddle fitted between two gray mounts with four sets of fasteners in red" />
  <figcaption>Fit the paddle between the two gray mounts. The red parts show where the four screws, nuts and washers go.</figcaption>
</figure>

| Preview | Print file | Use |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} style={{minWidth: 86}} loading="lazy" alt="One-piece paddle with ribs and mounting block" /> | [Paddle STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp.stl) · [A1 pre-sliced 3MF](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp_A1_PLA.3mf) | Print one 150 mm paddle face down in white PLA. Keep the face white for Scratch 120.<br /><mark><strong>Use four M2.5 × 12 mm socket head screws with matching nuts and flat washers.</strong></mark> |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Gripper mount with triangular reinforcement" /> | [Gripper mount STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/soft_gripper_base_DM.stl) | Use two gripper mounts. Print replacements in PETG if needed. |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} style={{minWidth: 86}} loading="lazy" alt="Sample of the paddle mounting block" /> | [Fit sample STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/fit_sample.stl) | Check the fit between the two mounts before printing the full paddle. |

### Position the camera and arm

Clamp the arm base to a flat table. Mount the D435i to the side with the lens nearly level. Both infrared views should include the paddle and the entire ball trajectory. Keep the lighting steady and the stand and cables outside the arm’s reach.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-bounce-scene.webp" width={770} loading="lazy" alt="The D435i on the left faces the white ball above the level paddle on the B601-DM" />
  <figcaption>Example layout in the simulator. From the side, the camera should see the ball all the way from its highest point to the paddle.</figcaption>
</figure>

### Install MotorBridge and check joint feedback

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Set up the computer to read motor data</h4>

Leave the hardware disconnected. Install Rust (reference version 1.89.0), Cargo, GNU patch, tar and binutils.

Install MotorBridge in the Python environment (`.venv`) you created for local simulation.

<div className="margin-bottom--md">
  <a className="rebot-simulation-launch" href="#local-simulation">View local simulation setup <span aria-hidden="true">↑</span></a>
</div>

If the folders already exist under `external`, check their versions first.

```bash
mkdir -p external
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py &&
  git -C external/reBotArm_control_py checkout --detach 131dcf2c252802be54903e3f14c3222e16ce4125
git clone --branch v0.5.0 --depth 1 https://github.com/motorbridge/motorbridge.git external/motorbridge
.venv/bin/python -m pip install pyrealsense2 zstandard "motorbridge==0.5.0"
bash tools/build_dm_pair.sh --check
```

Once all checks pass, build MotorBridge.

```bash
bash tools/build_dm_pair.sh
```

Verify the installation. Copy each command starting with `MOTORBRIDGE_LIB=` in full. Keep it out of `~/.bashrc`.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B - <<'PY'
import os
from motorbridge import __version__, abi_version
from motorbridge.abi import get_abi
lib = get_abi().lib
assert __version__ == abi_version() == '0.5.0'
assert os.path.samefile(lib._name, os.environ['MOTORBRIDGE_LIB'])
for name in ('rebot_dm_state_age', 'rebot_dm_serial_counts',
             'rebot_dm_frame_pair', 'rebot_dm_frame_pair_v2'):
    assert hasattr(lib, name), name
print('ABI OK', lib._name)
PY
```

When you see `ABI OK` and the path to `.local/dm_pair/libmotor_abi.so`, run the simulated communication tests.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B tests/test_dm_link_pty.py -v
```

Connect the hardware only after both tests pass. If you see `skipped`, check the path from the previous step.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Connect the cables and check the joint readings</h4>

With the power off, connect the signal and power cables as shown below. Check the base and wiring before powering on. Close any other program using the USB–CAN adapter’s serial port, then check that Linux detects the port.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.webp" width={800} loading="lazy" alt="B601-DM base with a power and signal splitter and a USB–CAN adapter connected to the computer." />
  <figcaption>Trace both paths from the base through the splitter to USB–CAN and power. Use a Linux host for this demo.</figcaption>
</figure>

```bash
ls -l /dev/ttyACM0
```

Check that `/dev/ttyACM0` matches `channel` in `real/config/rebotarm_dm_arm_only.yaml` and that your account can read and write to it. If it is missing, see Troubleshooting below.

Support the arm in its folded starting position, called the zero position. This command only displays joint angles. It leaves the motors off.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/read_joints.py
```

1. The six readings are in degrees. Gently lift the upper arm by hand. The second reading (J2) should turn positive. Lift the forearm and check that the third reading (J3) turns positive too.
2. **Stop if a reading changes in the wrong direction or shows `nan`. Do not start the next step.**
3. Fold the arm back to zero. Check that all six angles are within about 8.6° of zero. When you see `ZERO POSE OK`, press **Ctrl+C** to exit.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Move the paddle slowly into place</h4>

**The arm will move after you confirm.** Clear the area and keep a hand on the emergency stop. When you type `yes` at the prompt, the arm slowly extends and holds the paddle face up and nearly level. The center should be about 40 cm in front of the base and 35 cm high. This is the *bounce position*, shown as `工作位` in the terminal.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce
```

Stop immediately if the motion differs from the simulation. Otherwise, check the return path and press **Enter** to fold the arm back. Confirm the arm has stopped and the motors are off before continuing.

  </div>
</section>

</div>

### Calibrate the camera and level the paddle

:::caution Step 2 requires a hand-guiding program

Only the hand-guiding program may use the arm’s serial port during capture. **If you don’t have one, stop after the preview in step 1.**
:::

<details className="rebot-demo-details">
<summary>For developers helping with setup — sending joint readings</summary>

Use a Linux abstract Unix datagram socket under the same user on the same machine. Send `b"ready"` once to `f"\0dm_probe_{os.getuid()}"`, then send each feedback sample in the following format.

```python
payload = struct.pack("<d6d?", time.perf_counter(), *q_rad, status == "LOCKED")
```

Use `time.perf_counter()` at the instant of sampling. For `q_rad`, send the raw angles in radians from the motor software development kit (SDK), in order from J1 to J6. Lifting the upper arm or forearm gives a negative SDK reading for J2 or J3. The earlier `read_joints.py` display reverses the sign, so you see positive values there. Preserve the raw signs and omit leveling offsets when sending data.

The receiver rejects a sample if feedback is more than 50 ms apart, the state leaves `LOCKED` or any joint angle varies by more than 0.003 rad during capture.

</details>

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Attach the marker and check that the camera sees it</h4>

[Download the paddle marker (A4 PDF)](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf) and print at 100%. Use the diagram below only as a measuring guide.

1. Check that the printed scale is 10 cm long. Cut at the corner marks, keeping the white margin.
2. Measure from the outside of the left black edge to the outside of the right black edge. Write down the width in millimeters, usually **37.5 mm**.
3. With the arm supported and power disconnected, tape the paper flat on the white paddle. Secure the camera and base and leave both in place.

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="ArUco DICT_4X4_50 ID 1. Measure between the outer edges of the black border, excluding the white margin." width="100%" viewBox="0 0 720 310" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="310" rx="14" fill="#f0f6fa" />
    <rect x="24" y="18" width="224" height="224" fill="white"/>
    <path fill="black" d="M52 46h168v168H52z"/>
    <path fill="white" d="M80 102h112v28H80zM80 130h28v56H80zM164 130h28v28H164zM136 158h28v28H136z"/>
    <path d="M52 224v45m168-45v45M52 260H220" stroke="#007e70" strokeWidth="3"/>
    <text x="136" y="291" textAnchor="middle" fill="#007e70" fontWeight="bold">37.5 mm</text>
    <text x="282" y="55" fontWeight="bold">DICT_4X4_50 · ID 1</text>
    <text x="282" y="94">Measure the black square only</text>
    <path d="M282 125H682" stroke="#b3c9d4"/>
    <text x="282" y="175" fontWeight="bold" fill="#007e70">Space</text>
    <text x="390" y="175">Record 12+ positions</text>
    <text x="282" y="222" fontWeight="bold" fill="#007e70">V</text>
    <text x="390" y="222">Verify with 5+ new poses</text>
    <text x="282" y="269" fontWeight="bold" fill="#007e70">q</text>
    <text x="390" y="269">Stop capture only</text>
  </svg>
  <figcaption>Measure the width shown by the green line. Keep the white margin on the paper and leave it out of the measurement.</figcaption>
</figure>

Open a camera terminal in the project folder and set up the environment as described in [Run MuJoCo locally](#local-simulation). Enter the D435i serial number when prompted. Check for a single marker labeled `ID 1`. Press `q` to close the preview and keep the terminal open.

```bash
read -r -p 'D435i serial: ' SERIAL
bash tools/dm_aruco.sh preview --serial "$SERIAL"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Record separate poses for calibration and verification</h4>

Replace `37.5` after `--side-mm` with the measured width of the black square in millimeters.

```bash
bash tools/dm_aruco.sh collect --serial "$SERIAL" --id 1 --side-mm 37.5
```

1. Note the full folder path after `采集就绪`. Check the support, emergency stop and surrounding area, then start the hand-guiding program in another terminal following your site’s procedure.
2. Guide the paddle as directed by your hand-guiding program. Wait for `LOCKED` and a steady green box around the marker in the camera window. Press **Space** once and hold the paddle still until you see `SAVED`.
3. Vary the paddle position and tilt. Repeat until `fit` reaches at least **12**.
4. Repeat for at least **5** new poses, using `V` instead of Space. Verify that `check` reaches at least **5**. Both sets must include poses where the marker is readable in both infrared images.
5. Pressing **q** in the camera window only ends recording. Exit the hand-guiding program in its own terminal. Check the arm is supported and power is off before removing the marker.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Check calibration errors, ball tracking and ball coordinates</h4>

In the camera terminal, paste the capture folder path from the previous step when prompted.

```bash
read -r -p 'Session directory: ' SESSION
bash tools/dm_aruco.sh joint "$SESSION"
```

Open `stereo_report.json` and review the calibration errors under `joint` → `check`.

<details>
<summary>How do I read the error values?</summary>

The two values in `ir_raw_rms_px` give the root mean square error in pixels for the marker corners in the left and right infrared images. `center_median_mm` and `center_max_mm` give the median and maximum errors in the marker’s center position in millimeters.

</details>

**Check ball tracking.** Keep the arm supported and powered off during both checks.

```bash
python -B tools/dm_drop_check.py "$SESSION"
```

1. Move the ball and your hands out of view. Press Space in the preview.
2. Wait for `READY` and line up the white ball with the ring. Move the ball farther from the camera for `AWAY` or nearer for `CLOSER`. Release it when the ring turns green and shows `OK - DROP`.
3. Check that the marker follows the ball throughout its fall. Press `q` to finish early or wait 30 seconds.

**Verify the ball coordinates.** Place a stand in the bouncing area where you can independently measure the ball’s center.

```bash
python -B tools/dm_static_ball.py "$SESSION"
```

1. Leave the empty stand in view. Remove the ball and your hands, then press `B` in the image window to record the background. Repeat this step whenever you move the stand.
2. Place the ball on the stand, move your hands away and press Space. Record the X, Y and Z values after `球心中位数 XYZ mm`.
3. Compare each value with your measurements in millimeters relative to the arm base. Press `q` to exit and remove the stand and ball.

**Stop here if the coordinates are missing, tracking frequently cuts out or you are unsure whether the errors are acceptable.** Review the report and your measurements with someone familiar with the equipment.

**Save the calibration.** Verify the session folder, camera serial number, mounting position and measurements, then calculate the SHA-256 checksum.

```bash
sha256sum "$SESSION/joint_candidate.json"
```

Record the first 64 characters of the output separately.

Back up and move any existing files with these names out of `config` before saving the following files manually.

- Copy this session’s `joint_candidate.json` unchanged into the project’s `config` folder as `dm_aruco_joint.json`.
- In the same folder create a plain text file named `dm_aruco_joint.sha256`. Enter only the 64 characters you independently verified. Leave out the filename.

Keep the calibration file unchanged and never update the checksum automatically. Repeat calibration if you move the camera or the arm base.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>Level the paddle using a white ball</h4>

**The arm will extend again.** Start with the arm folded at zero. Check the support, clear the area and keep a hand on the emergency stop. After confirming, wait for the paddle to stop moving and follow the instructions on screen.

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce --level-check
```

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-en.png" width={800} loading="lazy" alt="Looking toward the paddle from behind the base, use w, s, a and d for forward, back, left and right." />
  <figcaption>The orange ball illustrates the direction of travel. Use a white ball and press the key for the direction it rolls.</figcaption>
</figure>

1. Look from behind the base and see which way the white ball rolls from the center.
2. With hands clear, click the arm terminal. Press `w` if the ball rolls forward, `s` for back, `a` for left or `d` for right. Each press raises that side by 0.2°.
3. Once the ball stays put, remove it and clear the return path. Press `q` in the arm terminal to save. The arm will attempt to fold back to zero. Wait until it stops and the motors are off before continuing.

```bash
python tools/apply_level_check.py
```

Check the timestamp and the J4 and J6 offsets. If correct, type `yes`. Look for `written:` and the path to `logs/bounce/camera_to_base.json`.

  </div>
</section>

</div>

### Run shadow, single-ball and continuous tests

Open terminals A and B. Run both lines in each terminal from the project folder.

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

Start the camera before the arm at each stage.

1. **Terminal A (camera)** — Keep hands and balls out of view for the first 3 seconds. Check for `no ball` in the preview, a rising frame count and zero dropped frames (`相机丢帧`). Leave the camera running.
2. **Terminal B (arm)** — Keep `scratch120` at the end of each arm command to avoid selecting an older model.

:::warning The arm extends even in shadow mode

1. Start each stage folded at zero. Check the support, clear both paths and keep a hand on the emergency stop. After the first confirmation the arm slowly moves to the bounce position (speed setting 0.3 rad/s, about 17° per second).
2. After the paddle extends, keep it empty and your hands out of view for another 3 seconds. Check the mode and leveling offsets before confirming again.
3. Hold off while terminal B shows `[WAIT]`. Wait for **`[READY]`** before releasing one ball. Keep your body and hands outside the arm’s reach throughout.

**For a normal stop, stop the arm first, then the camera.** Press `q` in terminal B to request a return to the folded zero position. Once the arm has stopped and the motors are off, press `q` in the camera preview. Review the logs after each stage.

In one recorded return to the bounce position, the computer lost readings from all six joints. The cause is still unknown. The arm can drop even after the program closes. In danger, use the hardware emergency stop. The `q` key alone cannot protect you.
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>Check ball tracking (shadow)</h4>

**Terminal A · Camera**

```bash
bash tools/dm_ball.sh shadow camera
```

**Terminal B · Arm**

After confirmation, the arm extends the paddle and holds it still in the bounce position.

```bash
bash tools/dm_ball.sh shadow arm scratch120
```

When terminal B shows `[READY]`, drop one ball straight down over the paddle center. Compare what you see with `估计反弹` (bounce count) and `平均顶点` (average bounce height) in terminal B.

Stop both programs in the order above. Investigate large discrepancies or frequent tracking losses. Only proceed to the single-ball test after the operator confirms that the readings match what they saw.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>Test active bouncing with one ball (trial)</h4>

**Terminal A · Camera**

```bash
bash tools/dm_ball.sh trial camera
```

**Terminal B · Arm**

The arm can strike rapidly after the second confirmation. Wait for `[READY]` in terminal B and release just one ball.

```bash
bash tools/dm_ball.sh trial arm scratch120
```

After a normal trial, the paddle returns to the extended bounce position. **The motors are still active. Stay clear and do not release another ball.** Press `q` in terminal B to request a return to the folded zero position. Once the arm has stopped and the motors are off, press `q` in the camera preview. Check tracking, hitting and the return motion before continuing.

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>Run repeated trials one ball at a time (continuous)</h4>

**Terminal A · Camera**

```bash
bash tools/dm_ball.sh continuous camera
```

**Terminal B · Arm**

The arm can strike rapidly after the second confirmation. **Continuous mode has no ball or time limit. The operator ends the session by pressing `q` in terminal B.** Keep a hand on the emergency stop throughout. Keep sessions short and watch for heating at joint 3 (J3).

```bash
bash tools/dm_ball.sh continuous arm scratch120
```

Wait for `[READY]` in terminal B before releasing the first ball. After an ordinary miss, the arm returns to the bounce position with the motors still active. Wait for the next trial’s `[READY]` before releasing another ball. Stop the arm first. Once it has stopped and the motors are off, stop the camera.

  </div>
</section>

</div>

### Troubleshooting

| Symptom | What to check first |
| --- | --- |
| Cannot find or open `/dev/ttyACM0` | Check the adapter and cable. Run `echo "$REBOT_ARM"` and look for `dm`. Check the device name against `channel`, verify read and write access and close other programs using the port. |
| No `ID 1` in the preview | Use the PDF above. Check for an intact black edge, a white margin, no glare and just one marker in view. |
| Space does not save a reading | Wait for a steady green box and `LOCKED`. If it never appears, check whether the hand-guiding program is sending joint angles. |
| Camera program fails to start | Check the camera serial number, calibration file and SHA-256 checksum. If the camera settings differ, stop and verify the device and its calibration records. Leave all checks enabled. |
| Terminal B stays at `[WAIT]` | Do not release a ball. If you see `启动区仍有目标`, check for a false detection on the empty paddle. For `未稳定`, stop the test and check the reported joint errors and speeds. |
| Camera frequently loses the ball | Stop testing. Check lighting and obstructions, then review the stereo recordings in `logs/camera/white_*/`. |
| Joint readings suddenly stop | Stop feeding balls and follow the site emergency procedure. The arm may fall or fail to return. A return requires restored communication, successful checks and the operator’s `HOME` confirmation. Keep `*_live.bin` and `*_servo.npz` in `logs/bounce/` for troubleshooting. |

### Find project files

If you use a coding assistant, have it read [AGENTS.md](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md) first.

| Path | Contents |
| --- | --- |
| `assets/b601_dm/` | DM arm and paddle models |
| `deploy/policies/scratch120_20261220/` | Trained bounce model and file checks |
| `tools/dm_scratch/` | Tools for training and comparing bounce programs |
| `tools/dm_ball.sh` | Camera, arm and offline report commands |
| `real/deploy_bounce.py` | Moves the paddle based on the ball’s position and speed |

This community project is maintained by Yakamoz-27. The code uses Apache-2.0 and the print files use CERN-OHL-W-2.0.
