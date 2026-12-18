---
description: Complete two-stage static and dynamic parameter identification, real-robot gravity compensation, and 100 Hz geodesic and MoveL trajectory feedforward control for the reBot Arm B601-RS using MuJoCo, Pinocchio, and MotorBridge.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp
title: reBot-RS Parameter Identification & Dynamics Control
keywords:
  - reBot Arm
  - B601-RS
  - Parameter Identification
  - Static Parameter Identification
  - Dynamic Parameter Identification
  - Gravity Compensation
  - Geodesic Planning
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_rs_parameter_identification
sku: 100019336
last_update:
  date: 2026-12-12
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/rebot_arm_b601_rs_parameter_identification/
updatedAt: '2026-12-12'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.webp" alt="reBot Arm B601-RS" />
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

This tutorial walks through the complete engineering workflow for the **reBot Arm B601-RS** using the unified `reBot-Parameter-Identification` repository—from **static gravity parameter identification** and **physically consistent dynamic parameter identification** to **real-robot gravity compensation** and **100 Hz geodesic / MoveL linear trajectory feedforward control**.

<GitHubStarButton
  owner="pioneer-yolo-12"
  repo="reBot-Parameter-Identification"
  ariaLabel="Star reBot-Parameter-Identification on GitHub"
/>

All commands in this guide explicitly pass `--model rs` and are run from the repository root directory.

## Two-Stage Identification Architecture

The full workflow is structured into two progressive stages:

- **Stage 1 (Static Gravity Identification)**: MuJoCo static pose sampling → safety filtering and path planning → simulation playback inspection → bidirectional real-robot data collection → static gravity base parameter identification → (optional) pure-static gravity compensation quick check.
- **Stage 2 (Dynamic Identification & Control)**: Multi-segment smooth excitation trajectory generation → real-robot streaming trajectory collection → two-stage physically consistent SDP dynamic identification (automatically loading Stage 1 gravity parameters) → real-robot gravity compensation / zero-force drag test → 100 Hz interactive geodesic and MoveL linear feedforward control.

:::note Why use a two-stage "static first, dynamic second" architecture?
1. **Complete workspace coverage without extrapolation drift**: Dynamic excitation trajectories are constrained by safety and torque limits and rarely cover boundary postures such as deep folding, high reach, or vertical end-effector poses. Jointly identifying gravity from dynamic trajectories alone often introduces `0.2~0.3 Nm` drift when extrapolating to uncovered poses. Static bidirectional sampling covers the workspace more completely and yields a globally accurate gravity model.
2. **Decoupled dynamics and guaranteed physical feasibility**: Static measurements contain virtually no velocity or acceleration terms, and bidirectional pair-averaging reduces direction-dependent static friction. Locking the identified static gravity model allows Stage 2 to focus solely on inertia, Coriolis/centrifugal effects, and non-negative friction. By imposing positive semidefinite cone constraints on the 4×4 pseudo-inertia matrices of all 6 links (without relying on CAD inertia priors), the identified mass matrix `M_id(q)` is mathematically guaranteed to be 100% positive definite in every configuration.
:::

## Environment and Hardware Preparation

### Prerequisites

Complete the [reBot Arm B601-RS Quick Start](/rebot_b601_rs_getting_started) first to verify wiring, power supply, CAN communication, and joint zero calibration.

| Item | Requirement |
| --- | --- |
| Robotic Arm | reBot Arm B601-RS (motor models `rs-06` / `rs-00`) |
| Operating System | Ubuntu 22.04 (ROS 2 Humble) or Ubuntu 24.04 (ROS 2 Jazzy) |
| Joint Working Range | `joint2` and `joint3` are positive `[0, 3.14]` rad; do not mix with the negative limits of the DM model |
| Python | 3.10 or newer (Conda / Miniforge recommended) |
| Communication | Supports `pcan` only, default channel `can0` (ensure PEAK PCAN drivers are installed) |
| Configuration Files | `config/rebotRS.yaml` (collection), `config/rebotRS_gravity.yaml` (gravity compensation), `config/rebotRS_traj.yaml` (trajectory control) |

:::warning Pre-Operation Safety Check
Secure the robot base firmly, clear the workspace, and have an experienced operator supervise the robot at all times. Verify that joint zero positions, joint directions, joint order (`joint1` through `joint6`), and motor models match the YAML configuration. Simulation collision checks cannot replace physical inspection and do not account for cables or unmodeled obstacles.
:::

### Clone the Repository and Install Dependencies

Clone the unified repository and enter its root directory:

```bash
git clone https://github.com/pioneer-yolo-12/reBot-Parameter-Identification.git
cd reBot-Parameter-Identification
```

Choose either installation method on Linux:

<Tabs>
<TabItem value="conda" label="Linux / Conda (Recommended)" default>

```bash
conda create -n rebot_id python=3.10 -y
conda activate rebot_id
conda install -c conda-forge pinocchio -y
pip install scipy mujoco pyyaml matplotlib motorbridge
```

</TabItem>
<TabItem value="pip" label="Linux (pip)">

```bash
pip install numpy scipy mujoco pyyaml pin matplotlib motorbridge
```

</TabItem>
</Tabs>

You may omit `motorbridge` if you only run simulation and offline identification; `matplotlib` is optional (plotting is skipped automatically if not installed). Core Python dependencies and reference versions:

| Package | Import Name | Reference Version | Purpose / Stage | Requirement |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | Numerical computing and matrix solving (all stages) | Required |
| `scipy` | `scipy` | — | Signal filtering, trajectory optimization, and dynamics solving (Stage 2) | Required |
| `mujoco` | `mujoco` | `3.13.0` | MuJoCo simulation sampling, safety checks, playback, and offline preview | Required |
| `PyYAML` | `yaml` | `6.0.3` | Loading motor and limit configs from `config/*.yaml` | Required |
| `pinocchio` | `pinocchio` | `4.1.0` | URDF regressor matrices, gravity modeling, and geodesic planning | Required |
| `motorbridge` | `motorbridge` | `0.5.5` | RS motor communication and control | Hardware only (optional for simulation) |
| `matplotlib` | `matplotlib` | `3.10.9` | Plotting torque fit and residual curves | Optional (auto-skipped if absent) |

Verify the environment after installation:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Stage 1: Static Parameter Identification

This stage collects joint angles and torques at stationary poses to identify the gravity base parameters and torque offsets of the RS arm, which Stage 2 loads automatically.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generate Static Poses in MuJoCo</h4>
    <p className="rebot-step-label">Stage 1 · Step 1</p>

    Generate static poses via Latin Hypercube Sampling and record settled joint positions `q`, velocities `dq`, and torques `tau`:

    ```bash
    python src/robot_arm_joint_generator.py --model rs --poses 120 --qmin "-1.4,0,0,-1.5,-1.5,-1.5" --qmax "1.4,3,3,1.5,1.5,1.5" --hw-config config/rebotRS.yaml --headless
    ```

    | Flag | Meaning |
    | --- | --- |
    | `--poses 120` | Target pose count after safety filtering (hardware collection uniformly selects up to 100 poses by default for full-rank estimation of 10 gravity base parameters) |
    | `--qmin`, `--qmax` | Sampling bounds from `joint1` to `joint6` in radians |
    | `--hw-config` | Intersects sampling bounds with `posmin` / `posmax` in `config/rebotRS.yaml` |
    | `--headless` | Runs sampling in the background without opening a viewer window |

    Built-in safety checks are enabled by default: joint margin shrinkage (`--joint-margin`, default `0.06 rad`), end-effector height bounds (`--min-z` default `0.085 m`, `--max-z` default `0.65 m`), full-link table clearance (`0.04 m`), maximum horizontal reach (`--max-reach`, default `0.55 m`), base cylinder exclusion zone, non-adjacent link self-collision check (`--collision-dist`, default `0.005 m`), and bidirectional pre-offset safety verification (`q ± 0.10 rad`).

    Outputs: `results/static/sim_rs/rs_static_records.{csv,npz}`.

    :::tip Adjusting Sampling Poses for Collisions or Workspace Limits
    - **End-effector or links too close to the table**: Increase `--min-z` (default `0.085 m`, e.g., `0.12 ~ 0.15`) and tighten `--qmin` / `--qmax` on `joint2` and `joint3`.
    - **Reach too wide or near surrounding obstacles**: Reduce `--max-reach` (default `0.55 m`), lower `--max-z` (default `0.65 m`), or narrow the `joint1` yaw range.
    - **Self-collision or near joint limits**: Tighten `--collision-dist` (default `0.005 m`) and increase `--joint-margin` (default `0.06 rad`).
    - **Keep Stage 1 steps consistent**: Whenever you change `--min-z`, `--max-z`, or `--max-reach`, pass the same constraints to `export_hardware_joints.py` in Step 2 and re-verify in Step 3 playback.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Export the Safe Hardware Plan</h4>
    <p className="rebot-step-label">Stage 1 · Step 2</p>

    Re-check joint limits, Cartesian envelope, and self-collision, and plan a safe execution sequence:

    ```bash
    python src/export_hardware_joints.py --model rs
    ```

    Files are exported to `results/static/hardware_rs/`, including `rs_hw_static_plan.csv` (ordered 6-joint targets), `rs_hw_static_waypoints.csv`, `rs_hw_static_trajectory.csv`, and `rs_hw_static_report.txt`. Review the safety report before playback.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspect the Plan in MuJoCo Playback</h4>
    <p className="rebot-step-label">Stage 1 · Step 3</p>

    Play back the bidirectional approach sequence at 8× speed in MuJoCo to inspect transitions and pre-offset motions:

    ```bash
    python src/play_hw_static_plan.py --model rs --speed 8
    ```

    :::caution Verify Transition Spans Before Hardware Execution
    `--speed 8` only adjusts simulation playback speed, not real-robot speed. Adjacent poses in the plan may span large angles—always confirm both simulation playback and physical clearance before running on hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Bidirectional Real-Robot Data Collection</h4>
    <p className="rebot-step-label">Stage 1 · Step 4</p>

    Connect the RS arm and run bidirectional collection. The script uniformly selects up to 100 poses, approaches each pose from both directions, and records 50 frames after settling on each side. RS automatically uses quintic polynomial interpolation between poses to avoid MIT-mode impacts:

    ```bash
    python src/rebot_arm_collect_data.py --model rs --transport pcan --channel can0
    ```

    Common options: `--channel` (default `can0`), `--vmax` (RS peak interpolation velocity, default `0.4 rad/s`), `--max-poses` (default `100`, `0` for all poses), `--plan`, and `--out`.

    Collected data is saved to `results/static/hardware_rs/rs_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Static Gravity Parameter Identification</h4>
    <p className="rebot-step-label">Stage 1 · Step 5</p>

    Perform bidirectional pair-averaging and fit gravity base parameters using the default `robust_wls` solver (per-joint MAD-scaled robust weighted least squares):

    ```bash
    # Real-robot identification (outputs to results/static/id_rs/real/)
    python src/identify_static.py --model rs

    # Optional: compare solvers or validate with simulation data
    python src/identify_static.py --model rs --method ols
    python src/identify_static.py --model rs --method huber
    python src/identify_static.py --model rs --sim
    ```

    Outputs `results/static/id_rs/real/rs_static_robust_wls.npz` and torque fit/residual plots (`*.png`). Check the effective rank, overall RMSE, and per-joint RMSE in the terminal output.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Pure-Static Gravity Compensation Quick Check (Optional)</h4>
    <p className="rebot-step-label">Stage 1 · Step 6</p>

    To test the static gravity model before proceeding to Stage 2:

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model rs --transport pcan --channel can0
    ```

    Loads `results/static/id_rs/real/rs_static_robust_wls.npz` by default. Common optional flags:

    | Flag | Purpose |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Select the `.npz` generated by the corresponding Step 5 solver |
    | `--sim` | Load simulation identification results (`results/static/id_rs/sim/`) |
    | `--npz` | Explicitly specify the identification `.npz` file path |
    | `--config` | Specify a custom gravity-mode YAML config file |
    | `--urdf` | Specify a custom robot URDF path |
    | `--no-bias` | Disable applying the identified static torque bias |

  </div>
</section>
</div>

## Stage 2: Dynamic Parameter Identification

After completing Stage 1, this stage generates multi-segment smooth excitation trajectories, collects dynamic hardware data, and automatically loads the Stage 1 gravity model to identify inertia, Coriolis/centrifugal terms, and non-negative friction via CAD-free physically consistent convex optimization (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generate Multi-Segment Smooth Excitation Trajectories</h4>
    <p className="rebot-step-label">Stage 2 · Step 1</p>

    Generate $C^2$-continuous periodic Fourier excitation trajectories (default: 6 training segments + 2 validation segments at 50 Hz, with quintic smooth start/return from home) along with 1:1 MuJoCo simulation benchmark data:

    ```bash
    # With live MuJoCo visualization preview
    python src/dynamic_joint_generator.py --model rs

    # Headless fast generation
    python src/dynamic_joint_generator.py --model rs --headless
    ```

    Outputs:
    - Hardware trajectories: `results/dynamic/generate_traj/rs_{train,val}_traj.{csv,npz}`
    - Simulation benchmarks: `results/dynamic/sim_rs/rs_{train,val}_sim_records.{csv,npz}`

    :::tip Adjusting Excitation Trajectories for Collisions, Amplitude, or Speed
    - **Links too close to the table or self-collision risk**: Increase `--min-z` (default `0.12 m`) and `--table-z` (default `0.04 m`), tighten `--qmin` / `--qmax` or `--collision-dist` (default `0.005 m`), or try a different random `--seed`.
    - **Excessive motion range or cable tension**: Reduce `--amp-scale` (default `1.0`, e.g., `0.7 ~ 0.8`), lower `--max-z` (default `0.5 m`), or increase `--joint-margin` (default `0.06 rad`).
    - **Motion too fast or transitions too abrupt**: Lower `--max-vel` (default `2.5 rad/s`) and `--max-acc` (default `8.0 rad/s²`), and lengthen `--period` (default `8.0 s`), `--transition-duration` (default `2.5 s`), or `--home-transition` (default `4.0 s`).
    - **Preview before running on hardware**: After adjusting parameters, omit `--headless` to inspect the full trajectory in MuJoCo before hardware collection.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>Real-Robot Dynamic Trajectory Collection</h4>
    <p className="rebot-step-label">Stage 2 · Step 2</p>

    RS streams trajectories over PCAN (`can0`) in `MIT` mode with automatic quintic smoothing on large jumps. For first-time runs, follow the progression: `--dry-run` → `--speed 0.5` → `--speed 1.0`:

    ```bash
    # 1. Offline trajectory continuity check
    python src/collect_hardware_dynamic.py --model rs --split train --dry-run

    # 2. Safe dry run at 0.5x speed
    python src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection
    python src/collect_hardware_dynamic.py --model rs --split train --channel can0 --speed 1.0
    python src/collect_hardware_dynamic.py --model rs --split val --channel can0 --speed 1.0
    ```

    Outputs: `results/dynamic/hardware_rs/rs_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Two-Stage Physically Consistent Dynamic Identification</h4>
    <p className="rebot-step-label">Stage 2 · Step 3</p>

    In `--mode real`, the script **automatically loads** `results/static/id_rs/real/rs_static_robust_wls.npz` from Stage 1 (no manual file copying required; override with `--static-params` if needed), locks static gravity, and identifies inertia, Coriolis terms, and non-negative friction:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u src/identify_dynamics.py --model rs --mode sim --no-plot

    # 2. Real-robot two-stage identification
    python -u src/identify_dynamics.py --model rs --mode real --vel-mode diff --trim-edges 100 --filter-cutoff 2.5
    ```

    Outputs in `results/dynamic/ident_rs_<mode>/`:
    - `rs_<mode>_identified_params.npz`: Complete two-stage parameter bundle (embedded static gravity + dynamic inertia/friction)
    - `rs_<mode>_identified_params.csv`: Detailed parameter table
    - `rs_<mode>_report.json`: Data excitation adequacy, mass matrix `M(q)` positive-definiteness check, and train/val accuracy report
    - `rs_<mode>_val_torque_fit.png`: Measured vs. predicted torque plots for all 6 joints on the validation set

  </div>
</section>
</div>

## Real-Robot Verification and Applications

### 1. Two-Stage Gravity Compensation / Zero-Force Drag Test

This test loads `results/dynamic/ident_rs_real/rs_real_identified_params.npz` by default, using the embedded static gravity parameters with soft startup torque ramping, hard torque clamping, and optional Coulomb friction compensation (`--fc-scale`).

:::warning Gravity Config and Safe Exit
Verify that all joints in `config/rebotRS_gravity.yaml` are set to `MIT` mode with the recommended low-gain RS settings (`kp: 1.0`, `kd: 0.5`; the script enforces `kp <= 5.0` and `kd <= 2.0`). The program ramps torques down smoothly on exit—**always support the arm firmly before pressing `Ctrl+C`**.
:::

```bash
# 1. Offline compensation torque check
python src/gravity_compensation_test.py --model rs --dry-run

# 2. Real-robot gravity compensation & zero-force drag test
python src/gravity_compensation_test.py --model rs --channel can0
```

### 2. 100 Hz Interactive Geodesic and MoveL Feedforward Control

Using the identified positive-definite mass matrix `M_id(q)`, the controller supports Riemannian geodesic planning (minimizing path kinetic energy while avoiding singularities) and Cartesian linear motion (MoveL, $C^2$ trapezoidal velocity profile + warm-started damped IK with `< 0.1 mm` linearity).

:::warning Verify Closed-Loop Trajectory Gains
Before running, confirm that all joints in `config/rebotRS_traj.yaml` have appropriate non-zero `MIT` `kp` / `kd` gains. Do not accidentally load `*_gravity.yaml`, which would behave nearly open-loop.
:::

Launch commands:

```bash
# RS real-robot 100 Hz interactive control (default --fric-scale 0.0: gravity + inertia/Coriolis feedforward)
python src/interactive_geodesic_control.py --model rs --channel can0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python src/interactive_geodesic_control.py --model rs --dry-run
```

#### Interactive Terminal Commands

| Command | Description | Units |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [duration]` | Joint-space geodesic motion (singularity-avoiding) | rad, s |
| `xyz x,y,z [duration]` | End-effector position geodesic motion (free orientation) | m, s |
| `pose x,y,z,r,p,y [duration]` | End-effector 6D pose geodesic motion | m + rad, s |
| `movel x,y,z [duration]` | Strict linear translation (preserves current orientation) | m, s |
| `movel x,y,z,r,p,y [duration]` | Strict linear translation + SLERP orientation interpolation | m + rad, s |
| `home` or `0` | Smooth return to home position | — |
| `pos` | Print current joint angles, end-effector pose, and minimum singular value | — |
| `ff on` / `ff off` | Toggle dynamics feedforward live (for A/B tracking comparison) | — |
| `q` | Quit | — |

#### RS Real-Robot Test Sequence

Note that `joint2` / `joint3` on RS use positive limits `[0, 3.14]`:

```text
# 1. Gentle lift test
0.0,0.5,0.5,0.0,0.0,0.0 3.0

# 2. End-effector vertically downward ready pose (RS satisfies q4 = q2 - q3 - 1.57)
0.0,1.2,1.2,-1.57,0.0,0.0 3.0

# 3. Linear side-to-side translation keeping end-effector vertical (0, 1.57, 0)
movel 0.22,-0.22,0.16,0,1.57,0 3.0
movel 0.22,0.22,0.16,0,1.57,0 3.5

# 4. Smooth return to home
home
```

#### Standalone Offline Geodesic Planner

```bash
python src/geodesic_planner.py --model rs --target "0.5,1.0,1.0,0.3,0.3,0.5" --duration 3.0
```

## Output Files Reference

| Path | Stage | Description |
| --- | --- | --- |
| `results/static/sim_rs/rs_static_records.{csv,npz}` | Stage 1 | MuJoCo static sampling records |
| `results/static/hardware_rs/rs_hw_static_plan.csv` | Stage 1 | Ordered hardware static pose plan |
| `results/static/hardware_rs/rs_hw_static_report.txt` | Stage 1 | Static pose safety check report |
| `results/static/hardware_rs/rs_joint_angles.csv` | Stage 1 | Bidirectional real-robot static data |
| `results/static/id_rs/real/rs_static_robust_wls.{npz,png}` | Stage 1 | Static gravity identification results (auto-loaded by Stage 2) |
| `results/dynamic/generate_traj/rs_{train,val}_traj.{csv,npz}` | Stage 2 | Generated train/val excitation trajectories |
| `results/dynamic/sim_rs/rs_{train,val}_sim_records.{csv,npz}` | Stage 2 | MuJoCo dynamic simulation benchmarks |
| `results/dynamic/hardware_rs/rs_{train,val}_real_records.csv` | Stage 2 | Real-robot dynamic train/val records |
| `results/dynamic/ident_rs_real/rs_real_identified_params.{npz,csv}` | Stage 2 | Two-stage identified parameter bundle and table |
| `results/dynamic/ident_rs_real/rs_real_report.json` | Stage 2 | Identification accuracy and SPD verification report |
| `results/dynamic/ident_rs_real/rs_real_val_torque_fit.png` | Stage 2 | Validation-set measured vs. predicted torque plot |

## Troubleshooting

### 1. RS Communication Failure
Confirm `--model rs` and `--transport pcan`, and verify PEAK PCAN drivers, channel name (`can0`), power supply, and CAN wiring. RS does not support the DM serial transport.

### 2. Wrong Joint Sign or Limit Triggered
RS `joint2` and `joint3` operate in `[0, 3.14]`, whereas DM operates in `[-3.8, 0]`. Never reuse negative DM test targets on RS.

### 3. Config File Mismatch or Oscillation
- `config/rebotRS_gravity.yaml` is strictly for gravity compensation (`kp=1.0, kd=0.5`).
- `config/rebotRS_traj.yaml` is for trajectory tracking with non-zero `kp` / `kd`. Wrist joints `J4~J6` have very low inertia—keep `kd` around `0.3 ~ 1.0` to avoid amplifying encoder velocity noise.

### 4. Stick-Slip Jitter at Very Low Speeds
Planetary reducers can enter stick-slip crawling at extremely low speeds (e.g., `40 cm` over `10 s`). Keep MIT motion durations around `2.5 ~ 5.0 s`.

### 5. Command Rejected by Safety Interlock
`interactive_geodesic_control.py` automatically rejects commands if `|qd|max > 3.5 rad/s`, `MoveL` linearity error `> 15 mm`, or minimum singular value `< 0.01`. Shorten the step distance, increase duration, or adjust the target pose and retry.
