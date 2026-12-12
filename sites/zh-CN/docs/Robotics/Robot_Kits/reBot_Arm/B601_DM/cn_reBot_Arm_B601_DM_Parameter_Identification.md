---
description: 使用 MuJoCo、Pinocchio 和 MotorBridge 完成 reBot Arm B601-DM 的静力学与动力学两阶段参数辨识、实机重力补偿及 100 Hz 测地线与直线轨迹前馈控制。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
title: reBot-DM 参数辨识与动力学控制
keywords:
  - reBot Arm
  - B601-DM
  - 参数辨识
  - 静力学参数辨识
  - 动力学参数辨识
  - 重力补偿
  - 测地线规划
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-12
translation:
  skip: [zh-CN]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<div align="center">
  <img width={800} src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" alt="reBot Arm B601-DM" />
</div>

<ArmPurchaseButtons product="B601-DM" tmallUrl="https://detail.tmall.com/item.htm?id=1042412233386&skuId=6065255360559" />

本教程介绍如何基于统一的 `reBot-Parameter-Identification` 项目，为 **reBot Arm B601-DM** 完成从**静力学重力参数辨识**到**物理可行性动力学参数辨识**，再到**实机重力补偿**与 **100 Hz 测地线 / MoveL 直线轨迹前馈控制**的完整工程闭环。

<GitHubStarButton
  owner="pioneer-yolo-12"
  repo="reBot-Parameter-Identification"
  ariaLabel="在 GitHub 上为 reBot-Parameter-Identification 点亮 Star"
/>

本文所有命令均显式指定 `--model dm`，并在项目根目录下执行。

## 两阶段辨识架构

完整的工程闭环分为两个递进阶段：

- **阶段一（静力学重力辨识）**：MuJoCo 静态采样 → 安全过滤与路径规划 → 仿真回放检查 → 实机双向采集 → 静态重力基参数辨识 →（可选）纯静态重力补偿快检。
- **阶段二（动力学辨识与控制）**：多段平滑激励轨迹生成 → 实机轨迹流式采集 → 自动加载阶段一重力模型的两阶段物理可行性 SDP 动力学辨识 → 实机重力补偿 / 零力拖动测试 → 100 Hz 交互式测地线与 MoveL 直线前馈控制。

:::note 为什么采用“先静力学、后动力学”的两阶段架构？
1. **重力模型姿态覆盖更完整，无外推偏移**：动态激励轨迹受安全与力矩限制，往往难以完整覆盖深折叠、高举或末端竖直向上等边界姿态；若直接用动态轨迹联合辨识重力，外推到未覆盖姿态时容易出现 `0.2~0.3 Nm` 偏差。静力学辨识在静止多姿态下双向采样，全局重力模型更准确。
2. **解耦动态耦合与摩擦干扰**：静力学阶段几乎无速度与加速度项，通过双向靠近成对平均可有效抵消方向相关静摩擦；进入动力学阶段后锁定实测静力学重力模型，仅辨识惯量、科氏力 / 离心力与非负摩擦，并对 6 个连杆的 4×4 伪惯量矩阵施加半正定锥约束（无需 CAD 惯量先验），数学上保证任意位形下质量矩阵 `M_id(q)` 100% 正定。
:::

## 环境与硬件准备

### 前置条件

先完成 [reBot Arm B601-DM 快速入门](/rebot_b601_dm_getting_started)，确认机械臂接线、供电、电机通信和关节零点正常。

| 项目 | 要求 |
| --- | --- |
| 机械臂 | reBot Arm B601-DM（电机型号 `4340P` / `4310`） |
| 关节工作范围 | `joint2`、`joint3` 为负值 `[-3.8, 0]` rad，切勿与 RS 型号正值限位混用 |
| 操作系统 | Ubuntu 22.04（ROS 2 Humble）或 Ubuntu 24.04（ROS 2 Jazzy） |
| Python | 3.10 或更新版本（推荐使用 Conda / Miniforge 管理环境） |
| 通信方式 | 支持 `serial`（Linux 下常用 `/dev/ttyACM0`、波特率 `921600`）与 `pcan`（默认通道 `can0`） |
| 配置文件 | `config/rebotDM.yaml`（采集）、`config/rebotDM_gravity.yaml`（重力补偿）、`config/rebotDM_traj.yaml`（轨迹控制） |

使用串口前请确认本机实际串口设备名（Linux 下常见为 `/dev/ttyACM0`，必要时执行 `sudo chmod 666 /dev/ttyACM*` 赋予读写权限），并通过 `--channel` 显式传入；使用 PCAN 时请提前配置好 `can0` 接口与对应驱动。

:::warning 实机操作前检查
固定机械臂底座，清空运动区域，并由熟悉设备的人员现场值守。确认实机零点、关节方向、关节顺序（`joint1` 至 `joint6`）及 DM 电机型号（`4340P` / `4310`）与配置一致。模型中的自碰撞检测不能代替现场安全检查，也不覆盖线缆与未建模障碍物。
:::

### 获取项目并安装依赖

克隆统一仓库并进入项目根目录：

```bash
git clone https://github.com/pioneer-yolo-12/reBot-Parameter-Identification.git
cd reBot-Parameter-Identification
```

在 Linux 环境下选择以下任一方式安装依赖：

<Tabs>
<TabItem value="conda" label="Linux / Conda（推荐）" default>

```bash
conda create -n rebot_id python=3.10 -y
conda activate rebot_id
conda install -c conda-forge pinocchio -y
pip install scipy mujoco pyyaml matplotlib motorbridge
```

</TabItem>
<TabItem value="pip" label="Linux（纯 pip）">

```bash
pip install numpy scipy mujoco pyyaml pin matplotlib motorbridge
```

</TabItem>
</Tabs>

仅进行仿真与离线辨识时可不安装 `motorbridge`；`matplotlib` 为可选依赖，未安装时辨识脚本会自动跳过绘图。核心 Python 依赖与参考版本如下：

| 包名 | 导入名 | 参考版本 | 用途 / 对应阶段 | 说明 |
| --- | --- | --- | --- | --- |
| `numpy` | `numpy` | `2.2.6` | 数值计算与矩阵求解（全流程） | 必需 |
| `scipy` | `scipy` | — | 信号滤波、轨迹优化与动力学求解（阶段二） | 必需 |
| `mujoco` | `mujoco` | `3.13.0` | MuJoCo 仿真采样、安全检查、回放与离线预览 | 必需 |
| `PyYAML` | `yaml` | `6.0.3` | 读取 `config/*.yaml` 电机与限位配置 | 必需 |
| `pinocchio` | `pinocchio` | `4.1.0` | URDF 动力学回归矩阵、重力模型与测地线规划 | 必需 |
| `motorbridge` | `motorbridge` | `0.5.5` | DM 电机通信与控制 | 实机必需（纯仿真可不装） |
| `matplotlib` | `matplotlib` | `3.10.9` | 绘制辨识拟合与残差曲线 | 可选（未安装时自动跳过绘图） |

安装完成后执行以下命令验证环境：

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## 阶段一：静力学参数辨识

本阶段通过采集静止位形下的关节角度和力矩，辨识 DM 机械臂的重力基参数与偏置，供阶段二动力学辨识自动加载。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>在 MuJoCo 中生成静态位形</h4>
    <p className="rebot-step-label">阶段一 · 步骤 1</p>

    程序使用拉丁超立方采样生成位形，每个位形停稳后记录关节位置 `q`、速度 `dq` 和力矩 `tau`：

    ```bash
    python src/robot_arm_joint_generator.py --model dm --poses 120 --qmin "-1.4,-3.08,-3.08,-1.81,-1.51,-2" --qmax "1.4,-0.06,-0.06,1.51,1.51,2" --hw-config config/rebotDM.yaml --headless
    ```

    | 参数 | 含义 |
    | --- | --- |
    | `--poses 120` | 安全过滤后的目标位形数量（实机采集默认从中均匀抽取最多 100 个，满足 10 个重力基参数满秩辨识） |
    | `--qmin`、`--qmax` | 按 `joint1` 至 `joint6` 排列的采样范围，单位为 rad |
    | `--hw-config` | 与 `config/rebotDM.yaml` 中的 `posmin` / `posmax` 取交集作为硬限位 |
    | `--headless` | 不打开可视化窗口，在后台完成采样 |

    生成阶段默认开启多项安全策略：关节限位内缩余量（`--joint-margin` 默认 `0.06 rad`）、末端高度范围（`--min-z` 默认 `0.085 m`、`--max-z` 默认 `0.65 m`）、全连杆防撞桌面（`0.04 m`）、最大水平伸出半径（`--max-reach` 默认 `0.55 m`）、底座圆柱禁区、非相邻连杆自碰撞检测（`--collision-dist` 默认 `0.005 m`）以及双向预偏移位形（`q ± 0.10 rad`）安全复核。

    输出文件：`results/static/sim_dm/dm_static_records.{csv,npz}`。

    :::tip 采样位形出现碰撞或超出工作空间时如何修改
    - **末端或连杆过低、接近桌面**：提高 `--min-z`（默认 `0.085 m`，可调至 `0.12 ~ 0.15`），并适当收窄 `joint2` / `joint3` 的 `--qmin` 与 `--qmax`。
    - **手臂伸出过远或碰及周边障碍物**：调小 `--max-reach`（默认 `0.55 m`）、降低 `--max-z`（默认 `0.65 m`），或按现场空间收窄 `joint1` 偏航角范围。
    - **存在自碰撞或紧贴关节限位**：调严 `--collision-dist`（默认 `0.005 m`）并增大 `--joint-margin`（默认 `0.06 rad`）。
    - **保持两步参数一致**：若修改了 `--min-z`、`--max-z` 或 `--max-reach`，在步骤 2 运行 `export_hardware_joints.py` 时请传入相同的约束参数，再通过步骤 3 的 MuJoCo 仿真回放复核。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>导出实机安全计划</h4>
    <p className="rebot-step-label">阶段一 · 步骤 2</p>

    对静态位形再次执行关节限位、笛卡尔包络和自碰撞检查，并规划安全执行顺序：

    ```bash
    python src/export_hardware_joints.py --model dm
    ```

    输出目录为 `results/static/hardware_dm/`，包含 `dm_hw_static_plan.csv`（按顺序排列的 6 关节目标角）、`dm_hw_static_waypoints.csv`、`dm_hw_static_trajectory.csv` 与 `dm_hw_static_report.txt`。请先检查报告确认有效位形数量与安全结果；若调整 `--min-z`、`--max-z` 或 `--max-reach`，请与步骤 1 保持一致。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>MuJoCo 仿真回放检查</h4>
    <p className="rebot-step-label">阶段一 · 步骤 3</p>

    在 MuJoCo 中按实机计划 8 倍速回放双向靠近过程，检查相邻位形过渡与预偏移运动是否存在碰撞风险：

    ```bash
    python src/play_hw_static_plan.py --model dm --speed 8
    ```

    :::caution 注意位形过渡跨度
    `--speed 8` 仅控制仿真回放倍速，不是实机运动速度。DM 在采集时采用 `POS_VEL` 点对点方式，计划中相邻位形跨度可能较大，实机运行前请务必先确认仿真回放与现场空间均安全无干涉。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">4</span>
  <div className="rebot-step-content">
    <h4>实机双向采集数据</h4>
    <p className="rebot-step-label">阶段一 · 步骤 4</p>

    程序默认均匀抽取最多 100 个位形，从正反两个方向靠近每个位形，每侧判稳后采集 50 帧（底层驱动会在使能前自动将 `POS_VEL` 参数写入 DM 电机 RAM 并逐项回读校验）。按实际连接方式选择命令：

    <Tabs>
    <TabItem value="serial" label="USB 串口（默认）" default>

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_collect_data.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    常用参数：`--channel`（串口号或 CAN 通道）、`--baudrate`（串口波特率，默认 `921600`）、`--max-poses`（采样位形上限，默认 `100`，`0` 表示全量）、`--plan`（计划路径）、`--out`（输出路径）。

    采集结果默认写入 `results/static/hardware_dm/dm_joint_angles.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>静力学重力参数辨识</h4>
    <p className="rebot-step-label">阶段一 · 步骤 5</p>

    使用双向成对平均抵消静摩擦，并以默认的 `robust_wls`（逐关节 MAD 尺度估计稳健加权最小二乘）完成辨识：

    ```bash
    # 实机数据辨识（输出到 results/static/id_dm/real/）
    python src/identify_static.py --model dm

    # 可选：切换其他拟合方法或使用仿真数据验证流程
    python src/identify_static.py --model dm --method ols
    python src/identify_static.py --model dm --method huber
    python src/identify_static.py --model dm --sim
    ```

    默认输出 `results/static/id_dm/real/dm_static_robust_wls.npz` 及拟合残差图 `*.png`。请确认终端打印的有效秩、总体 RMSE 和逐关节 RMSE 合理。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">6</span>
  <div className="rebot-step-content">
    <h4>纯静态重力补偿快速验证（可选）</h4>
    <p className="rebot-step-label">阶段一 · 步骤 6</p>

    若希望在进入阶段二前先单独验证静态重力模型，可运行纯静态重力前馈手拖测试：

    <Tabs>
    <TabItem value="serial" label="USB 串口（默认）" default>

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    默认加载 `results/static/id_dm/real/dm_static_robust_wls.npz`。常用可选参数如下：

    | 参数 | 用途 |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | 切换加载步骤 5 不同拟合方法生成的 `.npz` |
    | `--sim` | 改读仿真辨识结果（`results/static/id_dm/sim/`） |
    | `--npz` | 显式指定辨识结果 `.npz` 文件路径 |
    | `--config` | 指定重力模式 YAML 配置文件 |
    | `--urdf` | 指定机器人 URDF 文件路径 |
    | `--no-bias` | 不叠加辨识出的静态力矩偏置 |

  </div>
</section>
</div>

## 阶段二：动力学参数辨识

完成阶段一后，本阶段生成多段平滑激励轨迹并采集动态数据，自动读取阶段一的静力学重力模型，通过无 CAD 先验的物理可行性凸优化（SDP / FISTA）辨识惯量、科氏力 / 离心力与非负摩擦。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>生成多段平滑激励轨迹与仿真数据</h4>
    <p className="rebot-step-label">阶段二 · 步骤 1</p>

    生成 $C^2$ 连续的多段周期傅里叶激励轨迹（默认 6 段训练 + 2 段验证，50 Hz，含 0 位五次多项式平稳起步与回零），并同步生成 MuJoCo 1:1 仿真验证数据：

    ```bash
    # 带 MuJoCo 可视化预览
    python src/dynamic_joint_generator.py --model dm

    # 无头高速生成（不弹窗）
    python src/dynamic_joint_generator.py --model dm --headless
    ```

    输出文件：
    - 实机激励轨迹：`results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - 仿真基准数据：`results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

    :::tip 激励轨迹出现碰撞、摆幅过大或速度偏快时如何修改
    - **连杆接近桌面或有自碰撞风险**：提高 `--min-z`（默认 `0.12 m`）与 `--table-z`（默认 `0.04 m`），收窄 `--qmin` / `--qmax`、调严 `--collision-dist`（默认 `0.005 m`），或更换随机种子 `--seed` 重新生成。
    - **摆幅过大、线缆受拉或空间受限**：调小 `--amp-scale`（默认 `1.0`，例如改为 `0.7 ~ 0.8`）、调低 `--max-z`（默认 `0.5 m`）或增大 `--joint-margin`（默认 `0.06 rad`）。
    - **动作过快或过渡段偏急**：调低 `--max-vel`（默认 `2.5 rad/s`）与 `--max-acc`（默认 `8.0 rad/s²`），并适当拉长 `--period`（默认 `8.0 s`）、`--transition-duration`（默认 `2.5 s`）与 `--home-transition`（默认 `4.0 s`）。
    - **先可视化再上真机**：调整参数后建议去掉 `--headless` 在 MuJoCo 窗口中完整预览，确认无干涉后再进入实机采集。
    :::

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">2</span>
  <div className="rebot-step-content">
    <h4>实机动态轨迹流式采集</h4>
    <p className="rebot-step-label">阶段二 · 步骤 2</p>

    DM 采用 `POS_VEL` 模式流式采集。初次上机建议先 `--dry-run` 检查连续性，必要时用 `--speed 0.5` 慢速试跑，确认无碰撞后再以 `1.0` 倍速采集训练集与验证集：

    <Tabs>
    <TabItem value="serial" label="USB 串口（默认）" default>

    ```bash
    # 1. 离线检查轨迹连续性
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. 串口正式采集训练集与验证集
    python src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. 离线检查轨迹连续性
    python src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. PCAN 正式采集训练集与验证集
    python src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    输出文件：`results/dynamic/hardware_dm/dm_{train,val}_real_records.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>两阶段物理可行性动力学参数辨识</h4>
    <p className="rebot-step-label">阶段二 · 步骤 3</p>

    `--mode real` 下脚本会**自动加载**阶段一产出的 `results/static/id_dm/real/dm_static_robust_wls.npz`（无需手动复制文件；也可通过 `--static-params` 覆盖），锁定静力学重力后仅辨识惯量、科氏力与非负摩擦：

    ```bash
    # 1. 仿真数据基准验证（校验回归矩阵与代码精度，RMSE 约 1e-5 Nm）
    python -u src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. 实机两阶段动力学辨识
    python -u src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    输出位于 `results/dynamic/ident_dm_<mode>/`：
    - `dm_<mode>_identified_params.npz`：两阶段完整参数包（内嵌静力学重力字段与动力学惯量/摩擦参数）
    - `dm_<mode>_identified_params.csv`：参数明细表
    - `dm_<mode>_report.json`：数据充分性、质量矩阵 `M(q)` 正定性检查与训练 / 验证集精度报告
    - `dm_<mode>_val_torque_fit.png`：验证集 6 关节实测与预测力矩对比图

  </div>
</section>
</div>

## 实机验证与应用控制

### 1. 两阶段重力补偿 / 零力拖动测试

本测试默认加载阶段二生成的两阶段参数包 `results/dynamic/ident_dm_real/dm_real_identified_params.npz`：重力补偿项直接使用内嵌的静力学重力模型，可选的库仑摩擦补偿项（`--fc-scale`）使用动力学阶段辨识的非负摩擦 `fc`，并支持启动力矩软斜坡拉升与力矩硬限幅。

:::warning 重力配置与退场保护
使用前请确认 `config/rebotDM_gravity.yaml` 中各关节均为 `MIT` 模式且 `kp: 0.0`、`kd: 0.0`。程序在退出时会平缓卸力，**按 `Ctrl+C` 前请务必先扶稳机械臂**，避免坠落。
:::

<Tabs>
<TabItem value="serial" label="USB 串口（默认）" default>

```bash
# 1. 离线核对补偿力矩数值
python src/gravity_compensation_test.py --model dm --dry-run

# 2. 真机纯重力悬停测试
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. 叠加 30% 库仑摩擦补偿（DM 摩擦较大，建议从 0.3 起调）
python src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. 离线核对补偿力矩数值
python src/gravity_compensation_test.py --model dm --dry-run

# 2. 真机纯重力悬停测试
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. 叠加 30% 库仑摩擦补偿
python src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

### 2. 100 Hz 交互式测地线与 MoveL 直线前馈控制

基于辨识出的正定质量矩阵 `M_id(q)`，控制程序支持黎曼测地线规划（最小化路径动能并自动避开奇异点）以及笛卡尔直线平移（MoveL，$C^2$ 平滑梯形速度曲线 + 热启动自适应阻尼 IK，直线精度 `< 0.1 mm`）。

:::warning 确认轨迹闭环增益
运行前请检查 `config/rebotDM_traj.yaml` 中各关节的 `MIT` 模式 `kp` / `kd` 为合理的非零闭环值，切勿误用 `rebotDM_gravity.yaml` 的 `kp=0.0, kd=0.0` 配置，否则会变成纯开环导致失稳。
:::

启动命令：

<Tabs>
<TabItem value="serial" label="USB 串口（默认）" default>

```bash
# DM 实机 100 Hz 交互控制
python src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# 离线交互模拟（默认弹出 MuJoCo 3D 实时动画预览；加 --no-viewer 可关闭窗口）
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM 实机 100 Hz 交互控制
python src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# 离线交互模拟
python src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

#### 交互终端命令速查

| 命令格式 | 说明 | 单位 |
| --- | --- | --- |
| `q1,q2,q3,q4,q5,q6 [时长]` | 关节空间测地线运动（自动避奇异点） | 弧度（rad），秒（s） |
| `xyz x,y,z [时长]` | 末端空间位置测地线运动（姿态自由） | 米（m），秒（s） |
| `pose x,y,z,r,p,y [时长]` | 末端 6D 位姿测地线运动 | 米（m）+ 弧度（rad），秒（s） |
| `movel x,y,z [时长]` | 严格直线平移（保持当前姿态不变） | 米（m），秒（s） |
| `movel x,y,z,r,p,y [时长]` | 严格直线平移 + 姿态 SLERP 插值 | 米（m）+ 弧度（rad），秒（s） |
| `home` 或 `0` | 平滑回零位 | — |
| `pos` | 查看当前关节角、末端坐标与最小奇异值 | — |
| `ff on` / `ff off` | 实时开 / 关动力学前馈（便于 A/B 对比跟踪误差） | — |
| `q` | 退出程序 | — |

#### DM 实机常用测试序列

注意 DM 的 `joint2` / `joint3` 限位为负 `[-3.8, 0]`：

```text
# 1. 轻度抬臂测试
0.0,-0.5,-0.5,0.0,0.0,0.0 3.0

# 2. 中位偏转测试
0.3,-1.0,-1.0,0.3,-0.2,0.2 3.0

# 3. 直线平移（先用 pos 查看当前坐标后在附近微调）
pos
movel 0.25,0.10,0.30 3.0

# 4. 平滑回零位
home
```

#### 单次离线测地线规划脚本

```bash
python src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

## 输出文件速查

| 路径 | 阶段 | 说明 |
| --- | --- | --- |
| `results/static/sim_dm/dm_static_records.{csv,npz}` | 阶段一 | MuJoCo 静态采样数据 |
| `results/static/hardware_dm/dm_hw_static_plan.csv` | 阶段一 | 规划后的实机静态位形计划 |
| `results/static/hardware_dm/dm_hw_static_report.txt` | 阶段一 | 静态位形安全检查报告 |
| `results/static/hardware_dm/dm_joint_angles.csv` | 阶段一 | 实机双向静态采集数据 |
| `results/static/id_dm/real/dm_static_robust_wls.{npz,png}` | 阶段一 | 实机静态重力辨识结果（阶段二自动读取） |
| `results/dynamic/generate_traj/dm_{train,val}_traj.{csv,npz}` | 阶段二 | 生成的训练 / 验证激励轨迹 |
| `results/dynamic/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | 阶段二 | MuJoCo 动力学仿真基准数据 |
| `results/dynamic/hardware_dm/dm_{train,val}_real_records.csv` | 阶段二 | 实机采集的训练 / 验证动力学记录 |
| `results/dynamic/ident_dm_real/dm_real_identified_params.{npz,csv}` | 阶段二 | 两阶段完整辨识参数包与明细表 |
| `results/dynamic/ident_dm_real/dm_real_report.json` | 阶段二 | 辨识精度与正定性检验报告 |
| `results/dynamic/ident_dm_real/dm_real_val_torque_fit.png` | 阶段二 | 验证集 6 关节实测与预测力矩对比图 |

## 常见问题与排障

### 1. DM 机械臂无法通信
确认使用 `--model dm`，并使 `--transport` 与实际连接一致。串口连接检查实际串口设备名（如 `/dev/ttyACM0`）、串口读写权限与波特率 `921600`；PCAN 连接检查驱动、通道名称与 CAN 接线。

### 2. 关节目标方向错误或触发限位
DM 的 `joint2`、`joint3` 工作范围为负值 `[-3.8, 0]`，而 RS 为正值 `[0, 3.14]`。向交互终端输入关节角时切勿套用 RS 的正值测试序列。

### 3. 配置文件混用导致安全中止或抖动
- `config/rebotDM_gravity.yaml` 仅用于重力补偿测试（`kp=0.0, kd=0.0`）。
- `config/rebotDM_traj.yaml` 专用于轨迹跟踪控制，需配置合理的非零 `kp` / `kd`；小关节 `J4~J6` 惯量极小，`kd` 宜取较低值，避免过阻尼放大编码器速度噪声。

### 4. 极低速运动出现粘滑抖动
行星减速器在极低速（例如 `10 s` 走 `40 cm`）下容易进入粘滑爬行区，MIT 模式下建议将单段运动时长控制在 `2.5 ~ 5.0 s`。

### 5. 轨迹指令被安全拦截
`interactive_geodesic_control.py` 内置硬安全保护：当最大关节速度 `|qd|max > 3.5 rad/s`、`MoveL` 直线偏差 `> 15 mm` 或最小奇异值 `< 0.01` 时会自动拒绝下发真机，防止超出臂展或穿过奇异区。请缩短步长、增加运动时长或调整目标位姿后重试。
