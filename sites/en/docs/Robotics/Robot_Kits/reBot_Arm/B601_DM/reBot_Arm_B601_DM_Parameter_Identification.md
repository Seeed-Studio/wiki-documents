---
description: Complete two-stage static and dynamic parameter identification, real-robot gravity compensation, 100 Hz geodesic and MoveL trajectory feedforward control, and physically realizable URDF export for the reBot Arm B601-DM using MuJoCo, Pinocchio, and MotorBridge.
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: reBot-DM Parameter Identification & Dynamics Control
keywords:
  - reBot Arm
  - B601-DM
  - Parameter Identification
  - Static Parameter Identification
  - Dynamic Parameter Identification
  - Gravity Compensation
  - Geodesic Planning
  - URDF Export
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-20
translation:
  skip: [zh-CN]
createdAt: '2026-12-12'
url: https://wiki.seeedstudio.com/rebot_arm_b601_dm_parameter_identification/
updatedAt: '2026-12-20'
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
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

This tutorial walks through the complete engineering workflow for the **reBot Arm B601-DM** using the `Parameter-Identification` repository—from **static gravity parameter identification** and **two-stage CAD-free physically consistent dynamic parameter identification** to **real-robot gravity compensation**, **100 Hz geodesic / MoveL linear trajectory feedforward control**, and **physically realizable URDF export**.

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="Star Parameter-Identification on GitHub"
/>

All commands in this guide explicitly pass `--model dm` and are executed from the **repository root directory** (the parent directory of `Static-Parameter-Identification/` and `Dynamic-Parameter-Identification/`).

## Operating Environment and Workspace Safety

:::danger Keep a 55 cm Radius Hemisphere Completely Clear — Never Place Your Computer Inside
During parameter identification and excitation trajectory collection, the robotic arm **continuously swings across a wide workspace**. Ensure the physical environment meets these requirements before powering on:
- **Clear Workspace (Must Match Your Collection Range)**: By default, maintain a completely unobstructed **hemispherical clearance of 55 cm (0.55 m) radius** centered at the robot base (matching the default `--max-reach 0.55`), with the base firmly bolted or clamped to the workbench. If you change the sampling or trajectory bounds via CLI flags (such as `--max-reach`, `--max-z`, or `--qmin` / `--qmax`), **update your physical safety clearance to match or exceed the actual configured collection range**.
- **Keep Computers Outside the Zone**: **Never place your laptop, monitor, power supply, or other fragile equipment inside the 55 cm (or custom collection-range) hemisphere.** During continuous motion, the arm may unexpectedly disable and drop due to **motor thermal protection, communication faults, or other anomalies**, which can crush and damage nearby computers or cause injury.
- **Safe Operator Position**: Place the host computer outside the safety zone, route cables cleanly without tension, and keep an operator ready to cut power immediately if needed.
:::

:::warning Replace the URDF If Any Structural Components Are Modified
The repository's built-in URDF and MuJoCo models correspond to the **official, unmodified robotic arm**. If you have **replaced or added any structural components (such as mounting a camera or replacing the gripper)**, you must replace the URDF (and corresponding MuJoCo `.xml` model) in both sub-projects so they match your actual robot before running identification (or pass `--urdf` where supported):
- `Static-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`
- `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`

Using a mismatched URDF will introduce kinematic, collision-check, and regressor errors, resulting in inaccurate parameter identification.
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot Arm parameter identification workspace safety diagram showing a 55 cm radius clear hemisphere and safe computer placement outside the zone"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="dmDangerDomeEn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="dmDangerCircleEn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="dmArrowRedEn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Left: Side View */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Side View (55 cm Safety Hemisphere)</text>

    {/* Danger Hemisphere */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#dmDangerDomeEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

    {/* Workbench Line */}
    <line x1="25" y1="255" x2="495" y2="255" stroke="var(--ifm-color-emphasis-500, #64748b)" strokeWidth="2.5" />
    <text x="58" y="274" fontSize="11" fill="var(--ifm-color-emphasis-600, #64748b)">Fixed Workbench</text>

    {/* Robot Arm Sketch */}
    <rect x="178" y="239" width="44" height="16" rx="3" fill="#334155" />
    <circle cx="200" cy="233" r="8" fill="#0f766e" />
    <line x1="200" y1="233" x2="165" y2="170" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
    <circle cx="165" cy="170" r="6" fill="#0d9488" />
    <line x1="165" y1="170" x2="232" y2="142" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
    <circle cx="232" cy="142" r="5" fill="#14b8a6" />
    <line x1="232" y1="142" x2="252" y2="155" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />

    {/* Motion & Drop Hazard */}
    <path d="M 135 162 Q 200 108 265 162" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Swing &amp; Sudden-Drop Hazard Zone</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">No Laptop, Monitor, or Obstacles</text>

    {/* Radius Callout */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedEn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">R = 55 cm</text>

    {/* Safe Zone & Laptop */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">Safe Zone (&gt; 55 cm)</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">Place PC Outside Zone</text>

    {/* Cable */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* Divider */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Right: Top View */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Top View (Bench Clearance)</text>
    <circle cx="650" cy="170" r="95" fill="url(#dmDangerCircleEn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="15" fill="#334155" />
    <text x="650" y="173.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">Base</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedEn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Keep Clear</text>

    {/* Top View Safe PC */}
    <rect x="756" y="146" width="48" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">PC</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">Safe Zone</text>

    {/* Footer Caption */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      Keep the 55 cm radius hemisphere completely clear of laptops, monitors, and obstacles during identification.
    </text>
  </svg>
</div>

## Two-Stage Identification Architecture

The repository combines both sub-projects under a single root (`Static-Parameter-Identification/` and `Dynamic-Parameter-Identification/`), organized into two progressive stages:

- **Stage 1 (Static Gravity Identification)**: MuJoCo static pose sampling → safety filtering and path planning → simulation playback inspection → bidirectional real-robot data collection → static gravity base parameter identification (**real-robot results auto-sync to the dynamics sub-project**) → (optional) pure-static gravity compensation quick check.
- **Stage 2 (Dynamic Identification, Control & URDF Export)**: Multi-segment smooth excitation trajectory generation → real-robot streaming trajectory collection → two-stage CAD-free physically consistent SDP dynamic identification (auto-loading Stage 1 gravity parameters) → real-robot gravity compensation / zero-force drag test → 100 Hz interactive geodesic and MoveL linear feedforward control → physically realizable URDF export with Pinocchio closed-loop verification.

:::note Automatic Result Sync and Two-Stage Architecture Advantages
1. **Automatic dual-write sync without manual copying**: Running real-robot static identification (`identify_static.py` without `--sim`) inside `Static-Parameter-Identification` writes `dm_static_<method>.npz` and `.png` to both `Static-Parameter-Identification/results/id_dm/real/` and `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`. Stage 2 `--mode real` reads from this directory directly.
2. **Complete workspace coverage without extrapolation drift**: Dynamic excitation trajectories are constrained by safety and torque limits and rarely cover boundary postures such as deep folding, high reach, or vertical end-effector poses. Static bidirectional sampling covers the workspace more completely and yields a globally accurate gravity model.
3. **Decoupled dynamics and strict positive-definiteness**: Bidirectional pair-averaging in Stage 1 reduces static friction bias. Locking the static gravity model allows Stage 2 to identify inertia, Coriolis/centrifugal effects, and non-negative friction under positive semidefinite cone constraints on all six 4×4 pseudo-inertia matrices (without CAD inertia priors), mathematically guaranteeing a 100% positive-definite mass matrix `M_id(q)` in every configuration.
:::

## Environment and Hardware Preparation

### Prerequisites

Complete the [reBot Arm B601-DM Quick Start](/rebot_b601_dm_getting_started) first to verify wiring, power supply, motor communication, and joint zero calibration.

| Item | Requirement |
| --- | --- |
| Robotic Arm | reBot Arm B601-DM (motor models `4340P` / `4310`) |
| Operating System | Ubuntu 22.04 (ROS 2 Humble) or Ubuntu 24.04 (ROS 2 Jazzy) |
| Joint Working Range | `joint2` and `joint3` are negative `[-3.8, 0]` rad; do not mix with the positive limits of the RS model |
| Python | 3.10 or newer (Conda / Miniforge recommended) |
| Communication | Supports `serial` (typically `/dev/ttyACM0` on Linux, baud rate `921600`) and `pcan` (default channel `can0`) |
| Configuration Files | Stage 1: `Static-Parameter-Identification/config/rebotDM*.yaml`; Stage 2: `Dynamic-Parameter-Identification/config/rebotDM*.yaml` (collection, gravity compensation, and trajectory control) |

When using DM serial mode on Ubuntu, the device is typically `/dev/ttyACM*` (such as `/dev/ttyACM0`). Pass `--channel /dev/ttyACM0` explicitly and make sure serial read/write permissions are granted (for example, add your user to the `dialout` group or run `sudo chmod 666 /dev/ttyACM*`). For PCAN, ensure `can0` and the corresponding driver are configured.

:::warning Pre-Operation Safety Check
Secure the robot base firmly, clear the workspace, and have an experienced operator supervise the robot at all times. Verify that joint zero positions, joint directions, joint order (`joint1` through `joint6`), and DM motor models (`4340P` / `4310`) match the YAML configuration. Simulation collision checks cannot replace physical inspection and do not account for cables or unmodeled obstacles.
:::

### Clone the Repository and Install Dependencies

Clone the repository and enter its root directory:

```bash
git clone https://github.com/hopcan/Parameter-Identification.git
cd Parameter-Identification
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
| `pinocchio` | `pinocchio` | `4.1.0` | URDF regressor matrices, gravity modeling, geodesic planning, and URDF verification | Required |
| `motorbridge` | `motorbridge` | `0.5.5` | DM motor communication and control | Hardware only (optional for simulation) |
| `matplotlib` | `matplotlib` | `3.10.9` | Plotting torque fit and residual curves | Optional (auto-skipped if absent) |

Verify the environment after installation:

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## Stage 1: Static Parameter Identification

Run the scripts under `Static-Parameter-Identification/src/` from the repository root to collect stationary joint poses and torques, identify gravity base parameters and offsets, and auto-sync the results to Stage 2.

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generate Static Poses in MuJoCo</h4>
    <p className="rebot-step-label">Stage 1 · Step 1</p>

    Generate safe static poses via Latin Hypercube Sampling and record settled joint positions `q`, velocities `dq`, and torques `tau` (automatically loads limits from `Static-Parameter-Identification/config/rebotDM.yaml` for `--model dm`):

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model dm --poses 100 --headless
    ```

    | Flag | Default & Meaning |
    | --- | --- |
    | `--poses` | Target safe pose count (`100` in this example for full-rank gravity base parameter estimation) |
    | `--qmin`, `--qmax` | 6-joint lower/upper sampling bounds (comma-separated, rad; defaults to `[-1.4, 1.4]` for `joint1` and model/motor limits for the rest) |
    | `--hw-config` | Motor limit YAML (auto-loads `config/rebotDM.yaml`; disable with `--no-hw-config`) |
    | `--joint-margin` | Joint limit shrinkage margin (default `0.06 rad`) |
    | `--min-z`, `--max-z` | End-effector height bounds (default `0.12 m` / `0.65 m`, `<= 0` for unlimited) |
    | `--max-reach` | Maximum horizontal reach radius (default `0.55 m`, `<= 0` for unlimited) |
    | `--collision-dist` | Minimum allowed non-adjacent link clearance (default `0.01 m`) |
    | `--headless` | Runs in the background without opening a MuJoCo window |

    Outputs: `Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}`.

    :::tip Adjusting Sampling Poses for Collisions or Workspace Limits
    - **End-effector or links too close to the table**: Increase `--min-z` (default `0.12 m`, e.g., `0.15+`) and tighten `--qmin` / `--qmax` on `joint2` and `joint3`.
    - **Reach too wide or near surrounding obstacles**: Reduce `--max-reach` (default `0.55 m`), lower `--max-z` (default `0.65 m`), or narrow the `joint1` yaw range.
    - **Self-collision or near joint limits**: Increase `--collision-dist` (default `0.01 m`) and `--joint-margin` (default `0.06 rad`).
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
    python Static-Parameter-Identification/src/export_hardware_joints.py --model dm
    ```

    Key tunable flags: `--joint-margin` (default `0.05 rad`), `--collision-dist` (self-collision rejection threshold, default `0.02 m`, e.g. raise to `0.025`), `--min-z` / `--max-z` / `--max-reach`, `--vmax` / `--amax` (default `0.5 rad/s` / `1.0 rad/s²`), `--hold` (default `2.0 s`), `--sample-dt` (default `0.01 s`), and `--max-waypoints` (default all).

    Files are exported to `Static-Parameter-Identification/results/hardware_dm/`, including `dm_hw_static_plan.csv`, `dm_hw_static_waypoints.csv`, `dm_hw_static_trajectory.csv`, and `dm_hw_static_report.txt`. Review the safety report before playback.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Inspect the Plan in MuJoCo Playback</h4>
    <p className="rebot-step-label">Stage 1 · Step 3</p>

    Play back the bidirectional approach sequence at 8× speed in MuJoCo to inspect transitions and pre-offset motions:

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model dm --speed 8
    ```

    Key tunable flags: `--speed` (default `4.0`), `--hold` (default `1.0 s`), `--vmax` / `--amax` (default `0.5 rad/s` / `1.0 rad/s²`), `--delta` (bidirectional pre-offset angle, default `0.10 rad`), `--collision-tol` (default `0.005 m`), and `--check-only` (offline collision check without visualization).

    :::caution Verify Transition Spans Before Hardware Execution
    `--speed 8` only adjusts simulation playback speed, not real-robot speed. DM uses point-to-point `POS_VEL` motion during collection, and adjacent poses may span large angles—always confirm both simulation playback and physical clearance before running on hardware.
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>Bidirectional Real-Robot Data Collection</h4>
    <p className="rebot-step-label">Stage 1 · Step 4</p>

    The script uniformly selects up to 100 poses, approaches each pose from both directions, and records after settling. Choose the command matching your serial or PCAN connection:

    <Tabs>
    <TabItem value="serial" label="USB Serial (Default)" default>

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Common options: `--channel`, `--baudrate` (default `921600`), `--max-poses` (default `100`, `0` for all poses), `--plan`, and `--out`.

    Collected data is saved to `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>Static Gravity Identification and Auto-Sync</h4>
    <p className="rebot-step-label">Stage 1 · Step 5</p>

    Perform bidirectional pair-averaging and fit gravity base parameters using the default `robust_wls` solver. Real-robot runs (without `--sim`) **automatically sync** results to `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`:

    ```bash
    # Real-robot identification (auto-syncs to the dynamics sub-project)
    python Static-Parameter-Identification/src/identify_static.py --model dm

    # Optional: compare solvers or validate with simulation data (--sim does not trigger sync)
    python Static-Parameter-Identification/src/identify_static.py --model dm --method ols
    python Static-Parameter-Identification/src/identify_static.py --model dm --method huber
    python Static-Parameter-Identification/src/identify_static.py --model dm --sim
    ```

    Key tunable flags: `--method` (`robust_wls` default / `ols` / `huber`), `--k-coulomb` (default `300.0`), `--joint-weights` (default `"1,1,1,1,1,1"`, e.g. `"1,1,1,3,1,1"` to emphasize J4), `--no-offset` / `--no-scale`, and `--data-path` / `--results-dir` / `--urdf`.

    Real-robot outputs are saved to `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` and mirrored automatically to `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>Pure-Static Gravity Compensation Quick Check (Optional)</h4>
    <p className="rebot-step-label">Stage 1 · Step 6</p>

    To test the static gravity model before proceeding to Stage 2:

    <Tabs>
    <TabItem value="serial" label="USB Serial (Default)" default>

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    Loads `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.npz` by default. Common optional flags:

    | Flag | Purpose |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | Select the `.npz` generated by the corresponding Step 5 solver |
    | `--sim` | Load simulation identification results (`Static-Parameter-Identification/results/id_dm/sim/`) |
    | `--npz` | Explicitly specify the identification `.npz` file path |
    | `--config` | Specify a custom gravity-mode YAML config file |
    | `--urdf` | Specify a custom robot URDF path |
    | `--no-bias` | Disable applying the identified static torque bias (enabled by default) |

  </div>
</section>
</div>

## Stage 2: Dynamic Parameter Identification

Run the scripts under `Dynamic-Parameter-Identification/src/` from the repository root to generate multi-segment excitation trajectories, collect dynamic data, and automatically load the synced Stage 1 gravity model for CAD-free physically consistent convex optimization (SDP / FISTA).

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>Generate Multi-Segment Smooth Excitation Trajectories</h4>
    <p className="rebot-step-label">Stage 2 · Step 1</p>

    Generate $C^2$-continuous periodic Fourier excitation trajectories (default: 6 training segments + 2 validation segments at 50 Hz, with quintic smooth start/return from home) along with 1:1 MuJoCo simulation benchmark data:

    ```bash
    # Headless fast generation
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm --headless

    # With live MuJoCo visualization preview
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm
    ```

    Outputs:
    - Hardware trajectories: `Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - Simulation benchmarks: `Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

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

    DM streams trajectories in `POS_VEL` mode. Run `--dry-run` first to verify continuity and `--speed 0.5` for a slow trial before collecting training and validation splits at `1.0x`:

    <Tabs>
    <TabItem value="serial" label="USB Serial (Default)" default>

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Safe dry run at 0.5x speed (optional)
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection over serial
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. Offline trajectory continuity check
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. Safe dry run at 0.5x speed (optional)
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 0.5

    # 3. Full-speed (1.0x) training and validation collection over PCAN
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    Key tunable flags: `--split` (`train` default / `val`), `--speed` (default `1.0`; use `0.5` for trial runs), `--no-return-home`, and `--dry-run`.

    Outputs: `Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv`.

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>Two-Stage Physically Consistent Dynamic Identification</h4>
    <p className="rebot-step-label">Stage 2 · Step 3</p>

    In `--mode real`, the script **automatically loads** the synced `Dynamic-Parameter-Identification/result/static_id/id_dm/real/dm_static_robust_wls.npz` (override with `--static-params` if needed), locks static gravity, and identifies inertia, Coriolis terms, and non-negative friction:

    ```bash
    # 1. Simulation benchmark verification (validates regressor accuracy, RMSE ~ 1e-5 Nm)
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. Real-robot two-stage SDP identification
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    Key tunable flags: `--method` (`wls` default / `ols`), `--vel-mode` (`diff` real default / `raw` sim default / `fourier`), `--filter-cutoff` / `--filter-order` (default order `4`), `--trim-edges`, `--coulomb-v0` (default `0.05 rad/s`), `--ensure-spd` / `--no-ensure-spd` (enabled by default in `real` mode), `--include-friction` / `--no-friction` / `--allow-neg-friction`, `--include-bias`, `--check-only`, `--no-plot`, and `--output-dir`.

    Outputs in `Dynamic-Parameter-Identification/result/ident_dm_<mode>/`:
    - `dm_<mode>_identified_params.npz`: Complete two-stage parameter bundle (embedded static gravity + dynamic inertia/friction)
    - `dm_<mode>_identified_params.csv`: Detailed parameter table
    - `dm_<mode>_report.json`: Data excitation adequacy, mass matrix `M(q)` positive-definiteness check, and train/val accuracy report
    - `dm_<mode>_val_torque_fit.png`: Measured vs. predicted torque plots for all 6 joints on the validation set

  </div>
</section>
</div>

## Real-Robot Verification, Control, and URDF Export

### 1. Two-Stage Gravity Compensation / Zero-Force Drag Test

This test loads `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz` by default, using the embedded static gravity parameters and optional dynamic Coulomb friction compensation (`--fc-scale`), with soft startup torque ramping, gravity scaling, and software damping.

:::warning Gravity Config and Safe Exit
Verify that all joints in `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` are set to `MIT` mode with `kp: 0.0` and `kd: 0.0`. The program ramps torques down smoothly on exit—**always support the arm firmly before pressing `Ctrl+C`**.
:::

<Tabs>
<TabItem value="serial" label="USB Serial (Default)" default>

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. Add 30% Coulomb friction compensation (DM has higher friction; start around 0.3)
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. Offline compensation torque check
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. Real-robot pure gravity hover test
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. Add 30% Coulomb friction compensation
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

| Flag | Default & Purpose |
| --- | --- |
| `--scale` | Gravity compensation scale factor (default `1.0`; try `0.92 ~ 0.98` if the arm drifts upward) |
| `--fc-scale` | Coulomb friction compensation ratio (default `0.0`, disabled; try `0.3 ~ 0.5` on DM) |
| `--fc-v0` | Coulomb friction smoothing velocity threshold (default `0.10 rad/s`) |
| `--soft-kd` | Software damping coefficient (default `0.0 Nm·s/rad`) |
| `--ramp-time` | Soft startup torque ramp duration (default `1.0 s`) |
| `--no-bias` | Force-disable torque bias (matches `.npz` by default) |
| `--dry-run` | Offline torque verification without hardware |

### 2. 100 Hz Interactive Geodesic and MoveL Feedforward Control

Using the identified positive-definite mass matrix `M_id(q)`, the controller supports Riemannian geodesic planning (minimizing path kinetic energy while avoiding singularities) and Cartesian linear motion (MoveL, $C^2$ trapezoidal velocity profile + warm-started damped IK with `< 0.1 mm` linearity).

:::warning Verify Closed-Loop Trajectory Gains
Before running, confirm that all joints in `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` have appropriate non-zero `MIT` `kp` / `kd` gains. Do not accidentally load `rebotDM_gravity.yaml` (`kp=0.0, kd=0.0`), which would run purely open-loop.
:::

Launch commands:

<Tabs>
<TabItem value="serial" label="USB Serial (Default)" default>

```bash
# DM real-robot 100 Hz interactive control
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# Offline interactive simulation (opens MuJoCo 3D preview by default; pass --no-viewer to disable)
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM real-robot 100 Hz interactive control
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# Offline interactive simulation
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

Common launch flags: `--duration` (default `3.0 s`), `--dt` (default `0.01 s`, i.e., `100 Hz`), `--knots` (geodesic interior knots, default `10`), `--no-ff` (start with dynamics feedforward disabled, pure PD), and `--dry-run` / `--no-viewer`.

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

#### DM Real-Robot Test Sequence

Note that `joint2` / `joint3` on DM use negative limits `[-3.8, 0]`:

```text
# 1. Gentle lift test
0.0,-0.5,-0.5,0.0,0.0,0.0 3.0

# 2. Mid-range deflection test
0.3,-1.0,-1.0,0.3,-0.2,0.2 3.0

# 3. Linear translation (check current coordinates with pos first, then adjust nearby)
pos
movel 0.25,0.10,0.30 3.0

# 4. Smooth return to home
home
```

#### Standalone Offline Geodesic Planner

```bash
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

### 3. Export Physically Realizable URDF

After identification, export the identified gravity, inertia, and friction parameters back into a physically realizable URDF for downstream simulation, planning, or control:

```bash
# Reads Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz by default
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model dm
```

The script preserves the original kinematic tree, mesh paths, visual/collision geometry, and joint limits; solves for physically realizable link inertias on the positive-definite pseudo-inertia cone (anchoring unobservable null-space directions to the original URDF); writes viscous friction `fv` and Coulomb friction `fc` into `<dynamics damping="..." friction="..."/>`; and automatically reloads the exported URDF in Pinocchio to verify gravity, dynamic torque, and mass-matrix positive-definiteness.

| Flag | Description |
| --- | --- |
| `--params` | Custom input identified `.npz` path |
| `--out` | Custom output `.urdf` path |
| `--no-friction-tag` | Keep original joint `<dynamics>` tags without writing identified friction |

Default output path: `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf`.

## Output Files Reference

| Path | Stage | Description |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}` | Stage 1 | MuJoCo static sampling records |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_plan.csv` | Stage 1 | Ordered hardware static pose plan |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_report.txt` | Stage 1 | Static pose safety check report |
| `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv` | Stage 1 | Bidirectional real-robot static data |
| `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` | Stage 1 | Static gravity results (auto-synced to `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`) |
| `Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}` | Stage 2 | Generated train/val excitation trajectories |
| `Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | Stage 2 | MuJoCo dynamic simulation benchmarks |
| `Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv` | Stage 2 | Real-robot dynamic train/val records |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.{npz,csv}` | Stage 2 | Two-stage identified parameter bundle and table |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_report.json` | Stage 2 | Identification accuracy and SPD verification report |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_val_torque_fit.png` | Stage 2 | Validation-set measured vs. predicted torque plot |
| `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf` | Stage 2 | Exported physically realizable URDF |

## Troubleshooting

### 1. DM Communication Failure
Confirm `--model dm` and match `--transport` to your hardware connection. For serial, verify the device path (e.g., `/dev/ttyACM0`), port permissions (`dialout` group or `sudo chmod 666 /dev/ttyACM*`), and baud rate `921600`; for PCAN, check driver setup, channel name, and CAN wiring.

### 2. Wrong Joint Sign or Limit Triggered
DM `joint2` and `joint3` operate in `[-3.8, 0]`, whereas RS operates in `[0, 3.14]`. Never reuse positive RS test targets on DM.

### 3. Config File Mismatch or Oscillation
- `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` is strictly for gravity compensation (`kp=0.0, kd=0.0`).
- `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` is for trajectory tracking with non-zero `kp` / `kd`. Wrist joints `J4~J6` have very low inertia—keep `kd` low to avoid amplifying encoder velocity noise.

### 4. Stick-Slip Jitter at Very Low Speeds
Planetary reducers can enter stick-slip crawling at extremely low speeds (e.g., `40 cm` over `10 s`). Keep MIT motion durations around `2.5 ~ 5.0 s`.

### 5. Command Rejected by Safety Interlock
`interactive_geodesic_control.py` automatically rejects commands if `|qd|max > 3.5 rad/s`, `MoveL` linearity error `> 15 mm`, or minimum singular value `< 0.01`. Shorten the step distance, increase duration, or adjust the target pose and retry.
