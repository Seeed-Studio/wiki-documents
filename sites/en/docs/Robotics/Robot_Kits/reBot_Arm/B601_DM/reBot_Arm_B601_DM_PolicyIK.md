---
title: reBot-DM Inverse Kinematics with PolicyIK
description: Compare two IK controllers for the reBot Arm B601-DM in MuJoCo, calibrate the arm, run pose and trajectory control with gravity compensation, and train and evaluate PPO policies.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png
keywords:
  - reBot Arm
  - B601-DM
  - PolicyIK
  - MuJoCo
  - Inverse kinematics
slug: /rebot_arm_b601_dm_policyik
sku: 100065783, 100095532
last_update:
  date: 2026-12-22
  author: LiJie
translation:
  skip: [zh-CN]
---

import '/src/css/rebot-wiki-style.css';
import PolicyIKTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import tabStyles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

<div>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png" alt="The B601-DM reaches the target along the red path in MuJoCo. The left panel pairs the target coordinates with the six joint angles from PolicyIK." width={2400} height={1200} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true" />
  <a className="rebot-buy-button" href="https://www.seeedstudio.com/reBot-Arm-B601-DM-Bundle.html" target="_blank" rel="noopener noreferrer">
    <span>Get One Now</span>
    <svg className="rebot-buy-button-arrow" aria-hidden="true" viewBox="0 0 10 10" width="10" height="10" fill="none">
      <path className="rebot-buy-button-arrow-line" d="M0 5h7" />
      <path className="rebot-buy-button-arrow-head" d="M1 1l4 4-4 4" />
    </svg>
  </a>
</div>

<p className="text--center">
  <img src="https://img.shields.io/badge/PolicyIK-v0.1.0-E43824.svg" alt="PolicyIK v0.1.0" title="PolicyIK simulation and training v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/MuJoCo-3.8.1-teal.svg" alt="MuJoCo 3.8.1" />{' '}
  <img src="https://img.shields.io/badge/Python-3.12%20%2F%203.10-blue.svg" alt="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" title="Python 3.12 for simulation and training, Python 3.10 for the hardware SDK" />{' '}
  <img src="https://img.shields.io/badge/SDK-v0.6.0-brightgreen.svg" alt="Hardware SDK v0.6.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Linux%20x86--64-orange.svg" alt="Linux x86-64" />
</p>

<p className="text--center"><strong>MuJoCo Simulation · RRT-Connect · 6D PolicyIK · MIT Control · Auto Calibration</strong></p>

**[Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK)** provides inverse kinematics and MIT control for the six-axis reBot B601-RS and B601-DM arms. It checks for collisions along the entire path during global planning with RRT-Connect, C2 splines, or straight-line Cartesian motion. As the gripper approaches the target, the controller continuously blends in corrections from a 6D PolicyIK PPO policy to fine-tune the end-effector pose (measured error `< 1 mm / 1°`). The system uses a single URDF for the identified dynamics model, compensates for cogging torque and static friction through feedforward control, and includes tools for automatic calibration and tuning on a single computer. Together, these features support safe, precise, and smooth motion on the physical arm.

The repository includes pretrained B601-DM weights. **Choose either path independently.** If you have an arm, select **Hardware** to start without running a simulation or training a policy.

<div className={tabStyles.page}>
<PolicyIKTabs defaultValue="simulation" queryString="mode">
<TabItem value="simulation" label="Simulation & training (optional)">

**All you need is a computer.** Set up Python 3.12 to run the XYZ simulation, compare IK controllers or go straight to [training and evaluation](#dm-training). Only the payload simulation needs the extra Python 3.10 SDK environment.

## Reach three targets in MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.gif" alt="B601-DM reaching three XYZ targets in MuJoCo and returning home, with the tool path in white" width={1000} height={560} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

The red circle marks the target. The white line traces the tool center point (TCP). The live coordinates on the left are in **millimeters**. Enter values in **meters** in the terminal, so 480 mm becomes `0.48`.

`sim_xyz` lets the gripper rotate freely. Hardware example 10 holds its current orientation for the same XYZ input, which can change the reachable workspace.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Set up the simulation environment</h4>
<p className="rebot-step-label">Step 1</p>

Use a Linux x86-64 desktop with Git and [uv](https://docs.astral.sh/uv/getting-started/installation/). If you already have the project, open its root directory and start at `uv sync`. Run all subsequent commands from that directory.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
uv sync --frozen --python 3.12
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Launch the DM model</h4>
<p className="rebot-step-label">Step 2</p>

The repository defaults to RS. The commands below select DM with `--config rebotarm_dm.yaml`. To make DM the default, change `hardware_yaml` in [config/rebotarm.yaml](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/config/rebotarm.yaml) as shown below, save the file and restart the program.

```yaml
hardware_yaml: rebotarm_dm.yaml
```

```bash
.venv/bin/python -m rebot_policyik.sim_xyz --config rebotarm_dm.yaml
```

Once the DM arm appears in the viewer, the terminal prints `Simulation ready` and the initial TCP coordinates.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Enter one target at a time and return home</h4>
<p className="rebot-step-label">Step 3</p>

Return to the terminal that launched the viewer. Each line gives an absolute X, Y and Z in the base frame. Press Enter and wait for `Reached, holding` before sending the next line. Enter `q` at the end and check for `Homed` before the program exits.

```text
0.48 -0.04 0.38
0.32 0.30 0.56
0.38 -0.28 0.24
q
```

</div>
</section>
</div>

## Compare Pinocchio and PolicyIK live

Send the same targets to both controllers. Compare the gripper paths, then check how the position errors change. The left side runs position-only IK with Pinocchio. The right side uses RRT-Connect planning and PolicyIK refinement. Both use the DM model.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.gif" alt="Two DM arms reaching identical targets, with TCP error in white for Pinocchio and red for PolicyIK" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Run the following command from the repository root.

```bash
./compare-ik.sh --interactive --config rebotarm_dm.yaml
```

Enter these targets one at a time. Wait for both arms to finish each move and enter `q` to exit. The graph plots TCP error on a logarithmic scale. White represents Pinocchio and red represents PolicyIK. The error resets relative to each new target.

```text
0.32 0.30 0.56
0.38 -0.28 0.24
```

| Base-frame target (m) | Pinocchio final error | PolicyIK final error |
| --- | ---: | ---: |
| `0.32 0.30 0.56` | 0.057 mm | 0.017 mm |
| `0.38 -0.28 0.24` | 0.098 mm | 0.019 mm |

The table reports the two simulated moves above. To reproduce them without a window and save the results, pass the same sequence in headless mode. Choose a new filename for each report.

```bash
mkdir -p runs
./compare-ik.sh --config rebotarm_dm.yaml --headless --controller hybrid \
  --goal 0.32 0.30 0.56 --goal 0.38 -0.28 0.24 \
  --output runs/dm-ik-comparison.json
```

:::tip If Python cannot import Pinocchio

The comparison runs on Python 3.12. If Pinocchio is installed in another compatible Python 3.12 environment, activate it and run these two lines before retrying the comparison. Set `PINOCCHIO_SITE` to the directory containing `pinocchio/`. Python 3.10 binaries from the hardware SDK are incompatible.

```bash
export PINOCCHIO_SITE="$(python -c 'import pathlib, pinocchio; print(pathlib.Path(pinocchio.__file__).resolve().parent.parent)')"
test -d "$PINOCCHIO_SITE/pinocchio"
```

:::

## Simulate pose control with a 100 g payload in MuJoCo

Install the SDK in a separate Python 3.10 environment alongside Python 3.12. This experiment runs the control logic from example 10 in MuJoCo without connecting to the arm.

```bash
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

The payload simulation uses the identified URDF bundled with the project. The SDK and the MuJoCo simulation share a [Pinocchio dynamics model](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py). You can run this simulation without installing the identification tools. The following commands report versions without connecting to the motors.

```bash
.venv/bin/python -m rebot_policyik.train --version
.venv-hardware/bin/python examples/10_policyIK_pose.py --version
```

### Compare two refinement timings in MuJoCo

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.gif" alt="MuJoCo replay of example 10 with the B601-DM keeping the gripper orientation fixed under a simulated 100 g payload" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Watch the gripper throughout the motion. The TCP can follow a curved path even when the gripper holds its orientation.

Use the bundled calibrated model to move from home to `0.30 0.30 0.30` while keeping the initial orientation. The 100 g payload applies only to the simulated arm.

```bash
.venv-hardware/bin/python -m rebot_policyik.sim_pose \
  --config rebotarm_dm.yaml --xyz 0.30 0.30 0.30 --payload-kg 0.1
```

The command prints two JSON records. The first run defers any refinement until the path ends. The second allows refinement during deceleration (`pose_blend=true`). The GIF shows the second run. These results come from this simulation. Hardware performance varies with calibration and payload.

| Refinement | Arrival time | Position error | Orientation error |
| --- | ---: | ---: | ---: |
| After the path | 3.350 s | 0.944 mm | 0.168° |
| During deceleration | 3.350 s | 0.944 mm | 0.168° |

In this DM run, both modes reached the target directly. Both `policy_evaluations` and `blend_updates` were `0`. Setting `pose_blend=true` allows corrections during deceleration. The controller uses the tracking error to decide whether to intervene.

The project also provides [24 benchmark runs](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pose-comparison.csv) in its [pose control comparison](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#pose-control-comparison). Filter for `arm=dm` to see 12 runs across 0, 50, 100 and 150 g with the previous controller, staged PPO and blended PPO. Compare `staged_ppo` with `blended_ppo` at the same load to isolate the effect of blending. The table above reports a separate local run.

## Train and evaluate PPO policies {#dm-training}

Use the Python 3.12 environment for local training and evaluation. These commands do not connect to the motors. Choose a fresh output directory for each run. Establish a baseline with the bundled weights, then test the new policy on the same tasks with the same tolerances.

| Task | Resume checkpoint | Controller weights |
| --- | --- | --- |
| 6D pose (example 10) | `models/dm/b601_dm_pose_ppo.pth` | `models/dm/b601_dm_pose.pt` |
| XYZ position | `models/dm/b601_dm_ppo.zip` | `models/dm/b601_dm.pt` |

### 6D pose policy

Resume the DM checkpoint for 20 updates. Compare the number of successful tasks, mean position error and mean orientation error under `Before PPO` and `After PPO`.

```bash
.venv/bin/python -m rebot_policyik.train_pose --arm dm \
  --resume models/dm/b601_dm_pose_ppo.pth --updates 20 --out runs/pose-dm-next
```

The output directory contains `pose_ppo.pth` for further training, the exported TorchScript model `b601_dm_pose.pt` and the before-and-after evaluation metrics in `metrics.json`.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.gif" alt="Local evaluation of 1,024 DM pose tasks with white dots meeting both the 1 mm and 1° tolerances" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Each dot represents one task. The horizontal axis shows position error and the vertical axis shows orientation error. White dots meet both the 1 mm and 1° tolerances. With the bundled weights, **972 of 1,024** tasks passed at step 48. This [local 6D evaluation](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#6d-pose-refinement) omits full contact dynamics and cannot predict the hardware success rate.

### Resume the XYZ policy with four parallel environments

```bash
.venv/bin/python -m rebot_policyik.train --config rebotarm_dm.yaml \
  --resume models/dm/b601_dm_ppo.zip --parallel --envs 4 --render \
  --steps 16384 --out runs/dm-next
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.gif" alt="Four parallel DM simulations with independent targets and TCP position errors" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

Each panel is a sampling environment with its own target in red. The `--render` option displays all four in one window. Omit it on a headless machine. To train from scratch, omit `--resume` and its checkpoint path. Check for `runs/dm-next/policy.zip` when training finishes.

### Evaluate the new policy and replay one episode

Evaluate the newly generated `policy.zip` first. A tolerance of `0.001` m equals 1 mm. Add `--details` for tail errors and collisions by episode.

```bash
.venv/bin/python -m rebot_policyik.evaluate runs/dm-next/policy.zip \
  --config rebotarm_dm.yaml --episodes 32 --tolerance 0.001
```

In this local run after training, **32/32** episodes passed with **0** collisions. For your own run, check `Success`, `Collisions` and `Mean tail error` in the terminal.

Switch back to the bundled XYZ checkpoint and use seed `10005` to replay the four-second simulation from the README.

```bash
.venv/bin/python -m rebot_policyik.evaluate models/dm/b601_dm_ppo.zip \
  --config rebotarm_dm.yaml --episodes 1 --seed 10005 --details --render
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.gif" alt="DM episode with seed 10005 and a logarithmic plot of TCP position error" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

The white trace shows the TCP path. The red curve plots position error on a logarithmic scale. Values below 0.001 mm appear on the bottom line, which is the plotting floor.

</TabItem>
<TabItem value="hardware" label="Hardware">

After installing the hardware SDK and replacing the URDF for your arm, run [example 13 to calibrate torque ripple](#dm-ripple), then [example 14 to tune the MIT gains](#dm-autotune). Once calibration and tuning are complete, run [example 9](#dm-gravity) followed by examples 10–12.

:::danger Clear the workspace before enabling the motors

Follow the [B601-DM Quick Start](/rebot_b601_dm_getting_started/) to assemble and wire the arm, write the motor parameters and set the zeros. Secure the base, clear the motion and return paths, keep the computer and cables outside the sweep of the arm, and keep the emergency power cutoff accessible. The model cannot detect people or unmodeled obstacles.

The animations simulate the motions. Calibration and motion commands drive the physical arm. Exit the current program and confirm the motors are disabled before switching examples.

:::

## Set up the hardware environments

Use a Linux x86-64 host with Git and Python 3.10 with `venv`. Connect the arm through the Damiao serial bridge and close any tools using the port. If you already have the repository, start with the virtual environment command. Run the remaining commands from the repository root.

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

Installing the SDK with `pip` also installs Pinocchio (the [`pin` package](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/pyproject.toml)). The SDK loads the URDF identified for your arm and uses Pinocchio to compute gravity compensation and inverse dynamics feedforward (RNEA) during motion. You only need the identification tools to generate the URDF.

## Replace the URDF for dynamics control

Export the URDF for your arm using [reBot-DM Parameter Identification & Dynamics Control](/rebot_arm_b601_dm_parameter_identification/). Stop the controller, then use your file manager and text editor.

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Find the exported URDF</h4>
<p className="rebot-step-label">Step 1</p>

Open `Parameter-Identification` → `Dynamic-Parameter-Identification` → `reBot-B601_DM_fixend` → `urdf` and locate `reBot-DevArm_identified.urdf`.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Replace the old file</h4>
<p className="rebot-step-label">Step 2</p>

Open `Rebot-PolicyIK/config/dm_calibration/`. Move the old `.urdf` to your desktop as a backup, then copy in the new file. Keep **only one URDF** in this folder.

```text
config/
├── rebotarm.yaml
├── rebotarm_dm.yaml
└── dm_calibration/
    ├── README.md
    └── reBot-DevArm_identified.urdf
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>Select the DM model</h4>
<p className="rebot-step-label">Step 3</p>

Open `config/rebotarm.yaml`, set `hardware_yaml: rebotarm_dm.yaml` and press **Ctrl + S**.

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>Set the calibration folder and serial port</h4>
<p className="rebot-step-label">Step 4</p>

Open `config/rebotarm_dm.yaml`. Find these two settings and leave the other entries unchanged.

- `calibration_dir: dm_calibration` — Use the folder name only. Leave the `urdf` setting unchanged.
- `channel: /dev/ttyACM0` — Enter the device path assigned to your serial bridge, such as `/dev/ttyACM1`.

Check `arm_control_mode: mit` and `rate: 200`, then press **Ctrl + S**. The SDK connects at 921600 baud. Confirm you have read and write access to the serial port before starting [example 13](#dm-ripple).

</div>
</section>
</div>

## Example 13 · Calibrate torque ripple {#dm-ripple}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.gif" alt="MuJoCo simulation of example 13 with J1 sweeping between −30° and +30°. White and red traces show torque residuals in each direction." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

This accelerated MuJoCo simulation shows one sweep of J1 in both directions. The graph plots torque after subtracting gravity against joint angle. White shows the forward sweep and red shows the reverse sweep. The calibration routine fits the periodic ripple using both passes.

Example 13 moves the DM arm to `[0, -45, -60, 0, 0, 0]` in degrees, then sweeps each joint slowly in both directions. Clear the full range of motion before starting. The program writes the fitted `<torque_ripple>` coefficients to the identified URDF for this arm.

```bash
.venv-hardware/bin/python examples/13_ripple_calibrate.py --config rebotarm_dm.yaml --joints 1 2 3 4 5 6
```

During operation, `RipplePhaseGuard` monitors the phase of the compensation. Recalibrate when you change arms.

## Example 14 · Tune MIT gains automatically {#dm-autotune}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.gif" alt="MuJoCo simulation of example 14 with J2 repeating the same motion under two MIT gain settings. White and red traces compare joint tracking errors." width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

This MuJoCo simulation illustrates one comparison during tuning. J2 repeats a ±12° sweep centered at −45°. The white and red curves show tracking error for gain sets A and B, respectively. The values below the graph show the root mean square (RMS) error for each run. The gains shown are for simulation only. The tuning script uses feedback from your own arm to select hardware gains.

:::warning Automatic tuning moves the arm and updates the configuration

Clear the workspace and keep the power cutoff within reach. The program estimates initial gains from the identified URDF, then moves the arm under closed-loop control to tune `kp`, `kd` and `friction_scale` for each joint.

:::

```bash
.venv-hardware/bin/python examples/14_mit_autotune.py --config rebotarm_dm.yaml
```

After tuning, the program backs up the original YAML and saves the results. The terminal shows the paths to the configuration and its `.bak` backup. Restart the controller to load the new parameters.

## Example 9 · Hand guiding with gravity compensation {#dm-gravity}

[Example 9](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/9_gravity_compensation.py) starts a separate MIT session. It reads all six encoder angles `q` and computes gravity feedforward torque `g(q)` from the identified model. Feedback and gravity updates run at 100 Hz. The DM sends MIT commands at 200 Hz by default.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.gif" alt="Six gravity feedforward torques from example 9 evaluated along a simulated joint sequence" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

The animation uses a simulated joint sequence to illustrate guiding. Each red bar shows the sign and magnitude of the gravity torque computed by the SDK for that pose. The animation does not measure force applied by an operator.

:::warning Support the unloaded arm before starting

Compensation accuracy depends on the model and actual payload. Support the arm during startup and guiding and keep clear of pinch points. Example 9 returns directly from the measured pose to home along a quintic curve, with a 45°/s speed limit. Check the entire route and supervise the return.

:::

```bash
.venv-hardware/bin/python examples/9_gravity_compensation.py --config rebotarm_dm.yaml
```

After taking over at the current pose, the controller transitions from holding gains to the compliant gains in `gravity_compensation` over 0.5 seconds by default. Joint references then follow the measured angles.

| Command | Action |
| --- | --- |
| `tau` | Print gravity feedforward torques for J1–J6 in N·m. |
| `hold` | Restore each joint’s MIT holding gains and hold the current position. |
| `guide` | Resume compliant hand guiding. |
| `q` | Start homing after the arm stops and the return path is clear. |

If feedback remains valid and holding is safe, the controller holds the current pose and reports the fault. After resolving it, use `guide` to resume guiding or `q` to retry homing. Persistent stale feedback, a drive fault or an unsafe hold can trigger a disable request. The arm may drop.

## Example 10 · Pose control and linear motion {#dm-first-move}

The tool center point (TCP) uses the `end_link` frame. Enter XYZ coordinates in **meters**. The animation shows travel in **millimeters**.

:::tip Starting from a folded pose

Examples 10 and 12 check the DM startup pose automatically. The zero-position feedback limits are +2° for J2 and +3° for J3. Both joints have a command limit of 0° in the positive direction. When J3 reads between −3° and +3°, the controller tries to hold J3 at −1° or farther open. Leave room for the initial lift.

If the controller reports insufficient clearance, `gap` is the modeled distance between links and `margin` is the required clearance. A positive `gap` can still fall below `margin`. [DM folded startup and clearance diagnostics](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#dm-folded-startup-and-clearance-diagnostics)

:::

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>Start pose control</h4>
<p className="rebot-step-label">Step 1</p>

Clear the workspace and homing path before starting example 10. This command limits each joint to 15°/s during the move. Homing uses a separate 45°/s limit.

```bash
.venv-hardware/bin/python examples/10_policyIK_pose.py \
  --config rebotarm_dm.yaml --max-joint-speed-deg-s 15 --details
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>Move up 5 mm along Z and return home</h4>
<p className="rebot-step-label">Step 2</p>

Enter `end_state` to read the current pose. Once you confirm overhead clearance and reachability, keep X and Y unchanged and add `0.005` to the measured Z. For example, if the first three readings are `0.300 0.300 0.300`, enter `lin 0.300 0.300 0.305`. Calculate the target from your own readings.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.gif" alt="Slow-motion MuJoCo replay of a linear lift in hardware example 10, with a white trace of the simulated vertical TCP displacement" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

The MuJoCo animation shows the `lin` move. The red line marks the requested 5 mm lift and the white trace shows the vertical TCP displacement.

After the controller confirms arrival with `已到位，保持位置 / Holding`, enter `end_state` again to verify the Z change and gripper orientation. Clear the return path, enter `q` and wait for `Homed and disabled`.

</div>
</section>
</div>

### Pose, linear motion and exit commands

| Console input | Action or result |
| --- | --- |
| `state` | Read the J1–J6 joint angles in radians. |
| `end_state` | Read XYZ in meters and roll, pitch and yaw in radians. |
| `x y z` | Move to absolute base-frame coordinates while keeping the current orientation. |
| `x y z roll pitch yaw` | Specify both position and orientation. |
| `lin x y z` | Follow a collision-checked Cartesian line. You can append the three orientation angles. |
| `q` | Plan a return home and disable the motors once settled. This command initiates motion. |

:::warning If homing is blocked

If the console displays `Holding torque`, the motors are still applying torque. Keep people clear and retry with `q` once the path is clear. To prevent a fall, use `disable` only when the arm is securely supported and the recovery prompt explicitly offers this option.

:::

The DM parking target is `home_deg: [0, -1, -1, 0, 0, 0]` with a settling tolerance of ±5° per joint. If a target is rejected or times out, read the terminal message and confirm the arm is holding before entering a reachable target.

### Speed limits, refinement and diagnostics

Example 10 allows 60 seconds per target by default. The per-joint speed limits are 40°/s on the path, 5°/s during refinement and 45°/s when homing. Within 6 mm of the target, the controller uses velocity and persistent tracking error to decide whether to blend 6D PPO corrections into deceleration. It skips refinement if the arm reaches the target directly.

| Launch option | Effect |
| --- | --- |
| Default | Report that the arm is holding. Enter `end_state` for the measured pose. |
| `--max-joint-speed-deg-s` | Set the path limit in degrees per second, with `0 < v ≤ 90`. Refinement uses the lower of that limit and 5°/s. |
| `--timeout` | Set a per-target timeout in seconds. |
| `--details` | Show elapsed time, both errors, PPO evaluations and blended updates on one line. |
| `--verbose` | Inspect the profile, per-joint tracking error and velocity and torque changes during handoff. |
| `--no-pose-blend` | Defer refinement until the path ends while retaining the 6D PPO policy. |

The controller uses encoder readings and forward kinematics to estimate the errors shown by `--details`. A PPO count of zero on arrival means the move reached tolerance directly.

<details>
<summary>Optional move with free gripper orientation</summary>

If the task only constrains TCP position, exit example 10 and wait for homing and motor disable before starting the [position-only example](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/policyik_xyz.py). It enables the physical arm. Enter one base-frame XYZ target at a time and use `q` to return home and exit.

```bash
.venv-hardware/bin/python examples/policyik_xyz.py --config rebotarm_dm.yaml --details
```

</details>

## Example 11 · Sweep along X and Z {#dm-sweep}

The controller first moves the gripper to the center, then follows a C2 spline with continuous joint position, velocity and acceleration. The MuJoCo animation shows the reference path at increased speed.

:::warning The full trajectory runs automatically

Examples 11 and 12 enable the motors. Keep people and obstacles clear of the entire sweep and return path. Reassess clearance whenever you change the center, amplitude, axes or speed.

:::

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.gif" alt="Example 11 reference path with one X sweep and one Z sweep around the DM center point" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

The red ring marks the center at `0.3 0 0.5` m. X sweeps about 100 mm to either side of 300 mm, then Z moves above and below 500 mm.

This command sweeps once along each of X and Z. The `--log-csv` option records reference and measured joint data at 100 Hz. Other `--axes` choices include `y`, `roll`, `pitch` and `yaw`.

```bash
.venv-hardware/bin/python examples/11_tcp_6axis_sweep.py --config rebotarm_dm.yaml \
  --max-joint-speed-deg-s 15 --axes x z --repeats-per-axis 1 \
  --log-csv runs/dm-sweep.csv
```

The arm returns home automatically after the sweep. Wait for homing to finish and confirm the motors are disabled before starting the next example.

## Example 12 · Change orientation around a fixed TCP {#dm-pivot}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.gif" alt="Example 12 cone, pitch, yaw and roll splines rotating the gripper around a fixed TCP" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

The default `pivot` mode keeps the TCP at `0.3 0 0.3` m while the wrist follows cone, pitch, yaw and roll trajectories. Watch the white dot inside the red ring and the XYZ readout. The wrist and elbow still need clearance even when the tool point stays fixed.

The entire trajectory runs automatically. Clear the wrist and elbow sweep and the homing path before starting. The default path speed limit is 45°/s. Use `--max-joint-speed-deg-s` to change it.

```bash
.venv-hardware/bin/python examples/12_tcp_point_orbit.py --config rebotarm_dm.yaml
```

With `--mode circle`, the TCP traces circles in the YZ and XY planes. The `--mode both` option runs the pivot and circle sequences in order. The arm returns home automatically when finished. Check motor status before leaving the workspace.

## DM MIT control and low-speed motion

The DM serial bridge sends MIT commands at **200 Hz**, with one **100 Hz** path feedback update for every two sends. The SDK computes gravity and inverse dynamics torques from the identified URDF and applies friction, torque ripple and velocity feedforward according to the motion phase. If `kd` exceeds the Damiao protocol limit of 5.0, the host supplies the extra damping.

| Field in `config/rebotarm_dm.yaml` | Purpose |
| --- | --- |
| `joints[].kp`, `joints[].kd` | Per-joint position and damping gains for holding and tracking. |
| `friction_scale` | Scale friction feedforward during slow moves and reversals. |
| `home_deg`, `home_tolerance_deg` | Set parking angles and per-joint settling tolerance in degrees. |
| `ripple_scale` | Scale the calibrated torque ripple compensation. |
| `gravity_compensation` | Configure compliant gains, transition time and torque scaling for example 9. |

For the measurements behind these settings, see the [hardware optimization notes](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md#technical-roadmap-and-hardware-optimization).

</TabItem>
</PolicyIKTabs>
</div>

<details>
<summary>Project structure and resources</summary>

This guide follows the DM sections of the [Rebot-PolicyIK README](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/README.en.md) for training and simulation **0.1.0** and hardware SDK **0.6.0**. The DM tool frame is `end_link`. The 6D policy corrects both position and orientation. The XYZ policy tracks position alone. Each has its own weights.

| Path | DM components |
| --- | --- |
| [config/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/config) | Model selector `rebotarm.yaml`, DM settings in `rebotarm_dm.yaml` and the identified URDF in `dm_calibration/`. |
| [examples/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/examples) | Examples 9–14 and free-orientation XYZ control in `policyik_xyz.py`. |
| [rebot_policyik_sdk/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik_sdk) | MIT scheduling in `controller.py`, planning in `motion.py` and `motion_planner.py`, policy inference in `policy.py` and `pose_io.py`. [`dynamics.py`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py) uses Pinocchio for gravity compensation and RNEA feedforward. |
| [rs_bus.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_bus.py) and [rs_tracking.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_tracking.py) | DM serial feedback checks, torque ripple compensation and phase protection. `mit_autotune.py` implements two-stage tuning. |
| [rebot_policyik/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik) | `sim_xyz.py`, `sim_pose.py`, `compare.py`, `live_compare.py` and training and evaluation scripts. |
| [models/dm/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/models/dm) | DM URDF, MuJoCo meshes, collision geometry and pretrained weights. |
| [docs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/docs) | Development notes, `pose-comparison.csv` pose benchmarks, [simulation results before and after the switch to Pinocchio](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pinocchio-comparison.csv) and README animations. |
| [tests/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tests) and [tools/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tools) | Regression tests and the DM simulation and collision model builder `build_dm_model.py`. |

[Development notes and results](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.en.md) · [Model sources and licensing](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/models/THIRD_PARTY_MODELS.md) · [Seeed gravity compensation reference](https://github.com/Seeed-Projects/reBotArm_control_py/blob/131dcf2c252802be54903e3f14c3222e16ce4125/reBotArm_control_py/controllers/gravity_compensation.py)

</details>
