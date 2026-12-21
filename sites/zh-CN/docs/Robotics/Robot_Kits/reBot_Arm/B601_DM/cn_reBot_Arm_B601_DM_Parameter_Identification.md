---
description: 使用 MuJoCo、Pinocchio 和 MotorBridge 完成 reBot Arm B601-DM 的静力学与动力学两阶段参数辨识、实机重力补偿、100 Hz 测地线与直线轨迹前馈控制以及物理可实现 URDF 导出。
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
  - URDF 导出
  - MuJoCo
  - Pinocchio
slug: /rebot_arm_b601_dm_parameter_identification
sku: 100065783, 100095532, 100063143, 100045679, 100040187
last_update:
  date: 2026-12-20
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

本教程介绍如何基于 `Parameter-Identification` 工程，为 **reBot Arm B601-DM** 完成从**静力学重力参数辨识**到**两阶段无 CAD 物理可行性动力学参数辨识**，再到**实机重力补偿**、**100 Hz 测地线 / MoveL 直线轨迹前馈控制**以及**物理可实现 URDF 导出**的完整工程闭环。

<GitHubStarButton
  owner="hopcan"
  repo="Parameter-Identification"
  ariaLabel="在 GitHub 上为 Parameter-Identification 点亮 Star"
/>

本文所有命令均显式指定 `--model dm`，并在**仓库根目录**（`Static-Parameter-Identification/` 与 `Dynamic-Parameter-Identification/` 的同级目录）下执行。

## 运行环境与安全空间要求

:::danger 必须保持半径 55 cm 半球空间完全空旷，严禁在范围内放置电脑
在参数辨识与激励轨迹采集过程中，机械臂会在较大工作空间内**持续、快速地往复摆动**。请务必满足以下现场环境要求：
- **空旷作业区（与采集范围严格对应）**：以机械臂底座为中心，默认需确保**半径 55 cm（0.55 m）的半球形空间内完全空旷**（对应脚本默认 `--max-reach 0.55`），无任何障碍物、杂物或人员靠近，并牢固固定机械臂底座。若你通过命令行参数修改了采集范围（例如 `--max-reach`、`--max-z`、`--qmin` / `--qmax`），**现场预留的安全空旷范围必须与实际采集范围同步对应并留足余量**。
- **严禁放置电脑与贵重设备**：**切勿将电脑、显示器、电源适配器或其他易损物品摆放在 55 cm（或自定义采集范围）半球内**。运行过程中存在机械臂因**电机过热保护、通信异常或其他突发原因**突然失能而瞬间下坠的概率，机械臂砸落极易损坏电脑或造成人身伤害。
- **操作员安全站位**：请将控制电脑放置于安全范围之外，理顺通信线缆与电源线，确保现场有人值守并可随时紧急断电。
:::

:::warning 改装或更换结构件时，务必先替换一致的 URDF
仓库内置的 URDF 与 MuJoCo 模型对应**官方未经任何改装的原装机械臂**。如果你**更换或加装了其他结构件（例如加装相机、更换夹爪等）**，请务必在开始辨识前，将以下两个子目录中的 URDF（及对应 MuJoCo `.xml` 模型）同步替换为与待辨识实机完全一致的模型（或在支持 `--urdf` 的脚本中显式指定）：
- `Static-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`
- `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_fixend.urdf`

若 URDF 与真实机械臂的结构尺寸、连杆坐标系或附加负载不一致，会导致回归矩阵、自碰撞检查与最终参数辨识结果不准确。
:::

<div style={{margin: '1.25rem auto 1.5rem', maxWidth: '820px', textAlign: 'center'}}>
  <svg
    viewBox="0 0 820 340"
    role="img"
    aria-label="reBot 机械臂参数辨识安全作业环境示意图：半径 55 cm 半球禁区与电脑安全摆放位置"
    style={{width: '100%', height: 'auto', borderRadius: '10px', border: '1px solid var(--ifm-color-emphasis-300)', background: 'var(--ifm-background-surface-color, #ffffff)'}}
  >
    <defs>
      <radialGradient id="dmDangerDomeCn" cx="50%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <radialGradient id="dmDangerCircleCn" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.20" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
      </radialGradient>
      <marker id="dmArrowRedCn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* 左侧：侧视图 */}
    <text x="230" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">侧视图（半径 55 cm 安全半球）</text>

    {/* 半球禁区 */}
    <path d="M 55 255 A 145 145 0 0 1 345 255 Z" fill="url(#dmDangerDomeCn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />

    {/* 桌面线 */}
    <line x1="25" y1="255" x2="495" y2="255" stroke="var(--ifm-color-emphasis-500, #64748b)" strokeWidth="2.5" />
    <text x="48" y="274" fontSize="11" fill="var(--ifm-color-emphasis-600, #64748b)">固定桌面</text>

    {/* 机械臂底座与简图 */}
    <rect x="178" y="239" width="44" height="16" rx="3" fill="#334155" />
    <circle cx="200" cy="233" r="8" fill="#0f766e" />
    <line x1="200" y1="233" x2="165" y2="170" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
    <circle cx="165" cy="170" r="6" fill="#0d9488" />
    <line x1="165" y1="170" x2="232" y2="142" stroke="#0d9488" strokeWidth="6" strokeLinecap="round" />
    <circle cx="232" cy="142" r="5" fill="#14b8a6" />
    <line x1="232" y1="142" x2="252" y2="155" stroke="#14b8a6" strokeWidth="4" strokeLinecap="round" />

    {/* 摆动与失能下坠示意 */}
    <path d="M 135 162 Q 200 108 265 162" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="200" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">持续摆动 / 失能坠落危险区</text>
    <text x="200" y="111" textAnchor="middle" fontSize="10.5" fill="#dc2626">严禁放置电脑、显示器或杂物</text>

    {/* 半径标注 */}
    <line x1="200" y1="255" x2="303" y2="153" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedCn)" />
    <rect x="242" y="191" width="76" height="20" rx="4" fill="var(--ifm-background-surface-color, #ffffff)" opacity="0.9" />
    <text x="280" y="205" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">R = 55 cm</text>

    {/* 安全区与电脑 */}
    <rect x="368" y="182" width="118" height="72" rx="6" fill="#10b981" fillOpacity="0.10" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="5 3" />
    <rect x="394" y="205" width="54" height="34" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
    <rect x="399" y="210" width="44" height="24" rx="1.5" fill="#38bdf8" fillOpacity="0.75" />
    <rect x="386" y="241" width="70" height="6" rx="2" fill="#475569" />
    <text x="427" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">安全区（> 55 cm）</text>
    <text x="427" y="274" textAnchor="middle" fontSize="11" fill="#15803d">电脑摆放于禁区外</text>

    {/* 线缆示意 */}
    <path d="M 222 250 Q 305 268 386 245" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="3 3" />

    {/* 分隔线 */}
    <line x1="515" y1="25" x2="515" y2="315" stroke="var(--ifm-color-emphasis-300, #cbd5e1)" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* 右侧：俯视图 */}
    <text x="668" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">俯视图（桌面空旷范围）</text>
    <circle cx="650" cy="170" r="95" fill="url(#dmDangerCircleCn)" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
    <circle cx="650" cy="170" r="14" fill="#334155" />
    <text x="650" y="174" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">底座</text>
    <line x1="650" y1="170" x2="742" y2="170" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#dmArrowRedCn)" />
    <text x="698" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">55 cm</text>
    <text x="650" y="116" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">清空禁区</text>

    {/* 俯视图电脑安全位置 */}
    <rect x="758" y="146" width="44" height="48" rx="5" fill="#10b981" fillOpacity="0.14" stroke="#16a34a" strokeWidth="1.5" />
    <text x="780" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">电脑</text>
    <text x="780" y="183" textAnchor="middle" fontSize="9.5" fill="#15803d">安全区</text>

    {/* 底部图例 */}
    <text x="410" y="324" textAnchor="middle" fontSize="11.5" fill="var(--ifm-color-emphasis-700, #475569)">
      提示：运行期间机械臂会持续摆动，请确保半径 55 cm 半球内无电脑、显示器及其他障碍物。
    </text>
  </svg>
</div>

## 两阶段辨识架构

仓库将静力学与动力学工程整合在同一根目录下（`Static-Parameter-Identification/` 与 `Dynamic-Parameter-Identification/`），完整工程闭环分为两个递进阶段：

- **阶段一（静力学重力辨识）**：MuJoCo 静态采样 → 安全过滤与路径规划 → 仿真回放检查 → 实机双向采集 → 静态重力基参数辨识（**实机结果自动同步至动力学子目录**）→（可选）纯静态重力补偿快检。
- **阶段二（动力学辨识、控制与 URDF 导出）**：多段平滑激励轨迹生成 → 实机轨迹流式采集 → 自动读取阶段一重力模型的两阶段无 CAD 物理可行性 SDP 动力学辨识 → 实机重力补偿 / 零力拖动测试 → 100 Hz 交互式测地线与 MoveL 直线前馈控制 → 物理可实现 URDF 导出与 Pinocchio 闭环校验。

:::note 实机结果自动同步与两阶段架构优势
1. **自动双写同步，无需手动拷贝**：在 `Static-Parameter-Identification` 中运行实机静态辨识（`identify_static.py`，未加 `--sim`）时，产出的 `dm_static_<method>.npz` 与 `.png` 会自动同时写入 `Static-Parameter-Identification/results/id_dm/real/` 与 `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`，阶段二 `--mode real` 直接读取该目录。
2. **重力模型姿态覆盖更完整，无外推偏移**：动态激励轨迹受安全与力矩限制，往往难以完整覆盖深折叠、高举或末端竖直向上等边界姿态；静力学辨识在静止多姿态下双向采样，全局重力模型更准确。
3. **解耦动态耦合与严格正定性**：静力学阶段通过双向靠近成对平均减小静摩擦干扰；进入动力学阶段后锁定实测静力学重力模型，仅辨识惯量、科氏力 / 离心力与非负摩擦，并对 6 个连杆的 4×4 伪惯量矩阵施加半正定锥约束（无需 CAD 惯量先验），数学上保证任意位形下质量矩阵 `M_id(q)` 100% 正定。
:::

## 环境与硬件准备

### 前置条件

先完成 [reBot Arm B601-DM 快速入门](/rebot_b601_dm_getting_started)，确认机械臂接线、供电、电机通信和关节零点正常。

| 项目 | 要求 |
| --- | --- |
| 机械臂 | reBot Arm B601-DM（电机型号 `4340P` / `4310`） |
| 操作系统 | Ubuntu 22.04（ROS 2 Humble）或 Ubuntu 24.04（ROS 2 Jazzy） |
| 关节工作范围 | `joint2`、`joint3` 为负值 `[-3.8, 0]` rad，切勿与 RS 型号正值限位混用 |
| Python | 3.10 或更新版本（推荐使用 Conda / Miniforge 管理环境） |
| 通信方式 | 支持 `serial`（Linux 下常用 `/dev/ttyACM0`、波特率 `921600`）与 `pcan`（默认通道 `can0`） |
| 配置文件 | 阶段一：`Static-Parameter-Identification/config/rebotDM*.yaml`；阶段二：`Dynamic-Parameter-Identification/config/rebotDM*.yaml`（含采集、重力补偿与轨迹控制配置） |

在 Ubuntu 下使用 DM 串口模式时，设备名通常为 `/dev/ttyACM*`（如 `/dev/ttyACM0`），请显式传入 `--channel /dev/ttyACM0`，并确认已授予串口读写权限（如将用户加入 `dialout` 组或执行 `sudo chmod 666 /dev/ttyACM*`）；使用 PCAN 时请提前配置好 `can0` 接口与对应驱动。

:::warning 实机操作前检查
固定机械臂底座，清空运动区域，并由熟悉设备的人员现场值守。确认实机零点、关节方向、关节顺序（`joint1` 至 `joint6`）及 DM 电机型号（`4340P` / `4310`）与配置一致。模型中的自碰撞检测不能代替现场安全检查，也不覆盖线缆与未建模障碍物。
:::

### 获取项目并安装依赖

克隆仓库并进入项目根目录：

```bash
git clone https://github.com/hopcan/Parameter-Identification.git
cd Parameter-Identification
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
| `pinocchio` | `pinocchio` | `4.1.0` | URDF 动力学回归矩阵、重力模型、测地线规划与 URDF 校验 | 必需 |
| `motorbridge` | `motorbridge` | `0.5.5` | DM 电机通信与控制 | 实机必需（纯仿真可不装） |
| `matplotlib` | `matplotlib` | `3.10.9` | 绘制辨识拟合与残差曲线 | 可选（未安装时自动跳过绘图） |

安装完成后执行以下命令验证环境：

```bash
python -c "import numpy, scipy, mujoco, yaml, pinocchio, matplotlib, motorbridge; print('All dependencies OK')"
```

## 阶段一：静力学参数辨识

本阶段在仓库根目录运行 `Static-Parameter-Identification/src/` 下的脚本，采集静止位形下的关节角度和力矩，辨识 DM 机械臂的重力基参数与偏置，并自动同步至阶段二目录。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>在 MuJoCo 中生成静态位形</h4>
    <p className="rebot-step-label">阶段一 · 步骤 1</p>

    使用拉丁超立方采样生成安全静态位形并记录停稳后的关节位置 `q`、速度 `dq` 和力矩 `tau`（默认随 `--model dm` 自动加载 `Static-Parameter-Identification/config/rebotDM.yaml` 限位）：

    ```bash
    python Static-Parameter-Identification/src/robot_arm_joint_generator.py --model dm --poses 100 --headless
    ```

    | 参数 | 默认值与含义 |
    | --- | --- |
    | `--poses` | 目标安全位形数（示例为 `100`，满足重力基参数满秩辨识） |
    | `--qmin`、`--qmax` | 6 关节采样下限 / 上限（逗号分隔，rad；默认 `joint1` 为 `[-1.4, 1.4]`，其余关节随模型与电机限位） |
    | `--hw-config` | 电机限位 YAML（默认自动加载 `config/rebotDM.yaml`，可用 `--no-hw-config` 关闭） |
    | `--joint-margin` | 关节限位内缩安全余量（默认 `0.06 rad`） |
    | `--min-z`、`--max-z` | 末端高度范围（默认 `0.12 m` / `0.65 m`，`<= 0` 不限） |
    | `--max-reach` | 最大水平伸出半径（默认 `0.55 m`，`<= 0` 不限） |
    | `--collision-dist` | 非相邻连杆自碰撞最小允许距离（默认 `0.01 m`） |
    | `--headless` | 无头模式运行，不弹出 MuJoCo 窗口 |

    输出文件：`Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}`。

    :::tip 采样位形出现碰撞或超出工作空间时如何修改
    - **末端或连杆过低、接近桌面**：提高 `--min-z`（默认 `0.12 m`，可调至 `0.15` 以上），并适当收窄 `joint2` / `joint3` 的 `--qmin` 与 `--qmax`。
    - **手臂伸出过远或碰及周边障碍物**：调小 `--max-reach`（默认 `0.55 m`）、降低 `--max-z`（默认 `0.65 m`），或按现场空间收窄 `joint1` 偏航角范围。
    - **存在自碰撞或紧贴关节限位**：调大 `--collision-dist`（默认 `0.01 m`）并增大 `--joint-margin`（默认 `0.06 rad`）。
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
    python Static-Parameter-Identification/src/export_hardware_joints.py --model dm
    ```

    常用可调参数：`--joint-margin`（默认 `0.05 rad`）、`--collision-dist`（自碰撞剔除阈值，默认 `0.02 m`，可按需调大如 `0.025`）、`--min-z` / `--max-z` / `--max-reach`（笛卡尔包络限制）、`--vmax` / `--amax`（默认 `0.5 rad/s` / `1.0 rad/s²`）、`--hold`（单点驻留时长，默认 `2.0 s`）、`--sample-dt`（默认 `0.01 s`）、`--max-waypoints`（默认全量）。

    输出目录为 `Static-Parameter-Identification/results/hardware_dm/`，包含 `dm_hw_static_plan.csv`、`dm_hw_static_waypoints.csv`、`dm_hw_static_trajectory.csv` 与 `dm_hw_static_report.txt`。请先检查报告确认有效位形与安全结果。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>MuJoCo 仿真回放检查</h4>
    <p className="rebot-step-label">阶段一 · 步骤 3</p>

    在 MuJoCo 中按实机计划 8 倍速回放双向靠近过程，检查相邻位形过渡与预偏移运动是否存在碰撞风险：

    ```bash
    python Static-Parameter-Identification/src/play_hw_static_plan.py --model dm --speed 8
    ```

    常用可调参数：`--speed`（播放倍速，默认 `4.0`）、`--hold`（位形停留时间，默认 `1.0 s`）、`--vmax` / `--amax`（回放插值速度 / 加速度，默认 `0.5 rad/s` / `1.0 rad/s²`）、`--delta`（双向预偏移角度，默认 `0.10 rad`）、`--collision-tol`（碰撞检测容差，默认 `0.005 m`）、`--check-only`（仅做离线碰撞检查，不打开可视化窗口）。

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

    程序默认均匀抽取最多 100 个位形，从正反两个方向靠近每个位形并判稳采样。按实际连接方式选择串口或 PCAN 命令：

    <Tabs>
    <TabItem value="serial" label="USB 串口（默认）" default>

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

    常用参数：`--channel`（串口设备名或 CAN 通道）、`--baudrate`（串口波特率，默认 `921600`）、`--max-poses`（采样位形上限，默认 `100`，`0` 表示全量）、`--plan`（自定义输入计划路径）、`--out`（自定义输出路径）。

    采集结果默认写入 `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">5</span>
  <div className="rebot-step-content">
    <h4>静力学重力参数辨识与自动同步</h4>
    <p className="rebot-step-label">阶段一 · 步骤 5</p>

    使用双向成对平均抵消静摩擦，并以默认的 `robust_wls` 求解器完成辨识。运行实机模式（不加 `--sim`）时，结果会**自动同步**到动力学子目录 `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`：

    ```bash
    # 实机数据辨识（自动双写同步至动力学子目录）
    python Static-Parameter-Identification/src/identify_static.py --model dm

    # 可选：切换求解器或使用仿真数据验证流程（--sim 不触发同步）
    python Static-Parameter-Identification/src/identify_static.py --model dm --method ols
    python Static-Parameter-Identification/src/identify_static.py --model dm --method huber
    python Static-Parameter-Identification/src/identify_static.py --model dm --sim
    ```

    常用可调参数：`--method`（`robust_wls` 默认 / `ols` / `huber`）、`--k-coulomb`（库仑摩擦平滑因子，默认 `300.0`）、`--joint-weights`（6 关节额外权重，默认 `"1,1,1,1,1,1"`，例如放大 J4 可设 `"1,1,1,3,1,1"`）、`--no-offset` / `--no-scale`（关闭常值力矩偏置 / 行归一化）、`--data-path` / `--results-dir` / `--urdf`。

    实机默认输出 `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}`，同时自动镜像至 `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`。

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
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport serial --channel /dev/ttyACM0 --baudrate 921600
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    python Static-Parameter-Identification/src/rebot_arm_id_gravity_compensation.py --model dm --transport pcan --channel can0
    ```

    </TabItem>
    </Tabs>

    默认加载 `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.npz`。常用可选参数如下：

    | 参数 | 用途 |
    | --- | --- |
    | `--method {robust_wls,ols,huber}` | 切换加载步骤 5 不同拟合方法生成的 `.npz` |
    | `--sim` | 改读仿真辨识结果（`Static-Parameter-Identification/results/id_dm/sim/`） |
    | `--npz` | 显式指定辨识结果 `.npz` 文件路径 |
    | `--config` | 指定重力模式 YAML 配置文件 |
    | `--urdf` | 指定机器人 URDF 文件路径 |
    | `--no-bias` | 不叠加辨识出的静态力矩偏置（默认叠加） |

  </div>
</section>
</div>

## 阶段二：动力学参数辨识

完成阶段一后，本阶段在仓库根目录运行 `Dynamic-Parameter-Identification/src/` 下的脚本，生成多段平滑激励轨迹并采集动态数据，自动读取阶段一同步的静力学重力模型，通过无 CAD 先验的物理可行性凸优化（SDP / FISTA）辨识惯量、科氏力 / 离心力与非负摩擦。

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number">1</span>
  <div className="rebot-step-content">
    <h4>生成多段平滑激励轨迹与仿真数据</h4>
    <p className="rebot-step-label">阶段二 · 步骤 1</p>

    生成 $C^2$ 连续的多段周期傅里叶激励轨迹（默认 6 段训练 + 2 段验证，50 Hz，含 0 位五次多项式平稳起步与回零），并同步生成 MuJoCo 1:1 仿真验证数据：

    ```bash
    # 无头高速生成（不弹窗）
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm --headless

    # 带 MuJoCo 可视化预览
    python Dynamic-Parameter-Identification/src/dynamic_joint_generator.py --model dm
    ```

    输出文件：
    - 实机激励轨迹：`Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}`
    - 仿真基准数据：`Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}`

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

    DM 采用 `POS_VEL` 模式流式采集。初次上机建议先 `--dry-run` 检查连续性，再用 `--speed 0.5` 慢速试跑，确认无碰撞后再以 `1.0` 倍速采集训练集与验证集：

    <Tabs>
    <TabItem value="serial" label="USB 串口（默认）" default>

    ```bash
    # 1. 离线检查轨迹连续性
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. 0.5 倍速安全试跑（可选）
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 0.5

    # 3. 1.0 倍速正式采集训练集与验证集
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport serial --channel /dev/ttyACM0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport serial --channel /dev/ttyACM0 --speed 1.0
    ```

    </TabItem>
    <TabItem value="pcan" label="PCAN">

    ```bash
    # 1. 离线检查轨迹连续性
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --dry-run

    # 2. 0.5 倍速安全试跑（可选）
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 0.5

    # 3. 1.0 倍速正式采集训练集与验证集
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split train --transport pcan --channel can0 --speed 1.0
    python Dynamic-Parameter-Identification/src/collect_hardware_dynamic.py --model dm --split val --transport pcan --channel can0 --speed 1.0
    ```

    </TabItem>
    </Tabs>

    常用可调参数：`--split`（`train` 默认 / `val`）、`--speed`（轨迹倍速，默认 `1.0`，试跑建议 `0.5`）、`--no-return-home`（采集结束后不自动回零位）、`--dry-run`（仅离线检查）。

    输出文件：`Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv`。

  </div>
</section>

<section className="rebot-step-item">
  <span className="rebot-step-number">3</span>
  <div className="rebot-step-content">
    <h4>两阶段物理可行性动力学参数辨识</h4>
    <p className="rebot-step-label">阶段二 · 步骤 3</p>

    `--mode real` 下脚本会**自动加载**阶段一同步过来的 `Dynamic-Parameter-Identification/result/static_id/id_dm/real/dm_static_robust_wls.npz`（也可用 `--static-params` 覆盖），锁定静力学重力后仅辨识惯量、科氏力与非负摩擦：

    ```bash
    # 1. 仿真数据基准验证（校验回归矩阵与代码精度，RMSE 约 1e-5 Nm）
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode sim --no-plot

    # 2. 实机两阶段 SDP 动力学辨识
    python -u Dynamic-Parameter-Identification/src/identify_dynamics.py --model dm --mode real --vel-mode diff --trim-edges 80 --filter-cutoff 2.5
    ```

    常用可调参数：`--method`（`wls` 默认 / `ols`）、`--vel-mode`（`diff` 实机默认中心差分 / `raw` 仿真默认 / `fourier` 解析求导）、`--filter-cutoff` / `--filter-order`（零相位巴特沃斯低通截止频率与阶数，默认阶数 `4`）、`--trim-edges`（滤波/微分后首尾裁切帧数）、`--coulomb-v0`（默认 `0.05 rad/s`）、`--ensure-spd` / `--no-ensure-spd`（实机默认强制伪惯量正定）、`--include-friction` / `--no-friction` / `--allow-neg-friction`、`--include-bias`、`--check-only`、`--no-plot`、`--output-dir`。

    输出位于 `Dynamic-Parameter-Identification/result/ident_dm_<mode>/`：
    - `dm_<mode>_identified_params.npz`：两阶段完整参数包（内嵌静力学重力字段与动力学惯量/摩擦参数）
    - `dm_<mode>_identified_params.csv`：参数明细表
    - `dm_<mode>_report.json`：数据充分性、质量矩阵 `M(q)` 正定性检查与训练 / 验证集精度报告
    - `dm_<mode>_val_torque_fit.png`：验证集 6 关节实测与预测力矩对比图

  </div>
</section>
</div>

## 实机验证、应用控制与 URDF 导出

### 1. 两阶段重力补偿 / 零力拖动测试

本测试默认加载 `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz`，重力补偿项直接使用内嵌的静力学重力模型，可选的库仑摩擦补偿项（`--fc-scale`）使用动力学阶段辨识的非负摩擦 `fc`，并支持启动力矩软斜坡拉升、重力缩放与软件阻尼。

:::warning 重力配置与退场保护
使用前请确认 `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` 中各关节均为 `MIT` 模式且 `kp: 0.0`、`kd: 0.0`。程序退出时会平缓卸力，**按 `Ctrl+C` 前请务必先扶稳机械臂**，避免坠落。
:::

<Tabs>
<TabItem value="serial" label="USB 串口（默认）" default>

```bash
# 1. 离线核对补偿力矩数值
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. 真机纯重力悬停测试
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0

# 3. 叠加 30% 库仑摩擦补偿（DM 摩擦较大，建议从 0.3 起调）
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport serial --channel /dev/ttyACM0 --fc-scale 0.3
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# 1. 离线核对补偿力矩数值
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --dry-run

# 2. 真机纯重力悬停测试
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0

# 3. 叠加 30% 库仑摩擦补偿
python Dynamic-Parameter-Identification/src/gravity_compensation_test.py --model dm --transport pcan --channel can0 --fc-scale 0.3
```

</TabItem>
</Tabs>

| 参数 | 默认值与用途 |
| --- | --- |
| `--scale` | 重力补偿缩放系数（默认 `1.0`；若略上飘可调至 `0.92 ~ 0.98`） |
| `--fc-scale` | 库仑摩擦补偿比例（默认 `0.0` 关闭；DM 可尝试 `0.3 ~ 0.5`） |
| `--fc-v0` | 库仑摩擦平滑速度阈值（默认 `0.10 rad/s`） |
| `--soft-kd` | 软件阻尼系数（默认 `0.0 Nm·s/rad`） |
| `--ramp-time` | 启动力矩软斜坡拉升时长（默认 `1.0 s`） |
| `--no-bias` | 强制不叠加偏置（默认与 `.npz` 一致） |
| `--dry-run` | 离线核对补偿力矩，不连真机 |

### 2. 100 Hz 交互式测地线与 MoveL 直线前馈控制

基于辨识出的正定质量矩阵 `M_id(q)`，控制程序支持黎曼测地线规划（最小化路径动能并自动避开奇异点）以及笛卡尔直线平移（MoveL，$C^2$ 平滑梯形速度曲线 + 热启动自适应阻尼 IK，直线精度 `< 0.1 mm`）。

:::warning 确认轨迹闭环增益
运行前请检查 `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` 中各关节的 `MIT` 模式 `kp` / `kd` 为合理的非零闭环值，切勿误用 `rebotDM_gravity.yaml` 的 `kp=0.0, kd=0.0` 配置，否则会变成纯开环导致失稳。
:::

启动命令：

<Tabs>
<TabItem value="serial" label="USB 串口（默认）" default>

```bash
# DM 实机 100 Hz 交互控制
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport serial --channel /dev/ttyACM0

# 离线交互模拟（默认弹出 MuJoCo 3D 实时动画预览；加 --no-viewer 可关闭窗口）
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
<TabItem value="pcan" label="PCAN">

```bash
# DM 实机 100 Hz 交互控制
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --transport pcan --channel can0

# 离线交互模拟
python Dynamic-Parameter-Identification/src/interactive_geodesic_control.py --model dm --dry-run
```

</TabItem>
</Tabs>

常用启动参数：`--duration`（默认单段运动时长 `3.0 s`）、`--dt`（下发步长，默认 `0.01 s` 即 `100 Hz`）、`--knots`（测地线内部节点数，默认 `10`）、`--no-ff`（启动时关闭动力学前馈，纯 PD）、`--dry-run` / `--no-viewer`。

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
python Dynamic-Parameter-Identification/src/geodesic_planner.py --model dm --target "0.5,-1.0,-1.0,0.3,-0.3,0.5" --duration 3.0
```

### 3. 导出物理可实现的 URDF

辨识完成后，可将两阶段辨识得到的重力、惯量与摩擦参数回写为物理可实现的 URDF，用于后续仿真、运动规划或动力学控制项目：

```bash
# 默认读取 Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.npz
python Dynamic-Parameter-Identification/src/export_identified_urdf.py --model dm
```

该脚本会保留原 URDF 的运动学结构、网格路径、视觉/碰撞几何与关节限位，在伪惯量正定锥上联合匹配静力学重力与动力学惯量（以原始 URDF 作为不可观测零空间锚定先验），将辨识出的粘性摩擦 `fv` 与库仑摩擦 `fc` 写入 `<dynamics damping="..." friction="..."/>`，并自动使用 Pinocchio 重新加载新 URDF 完成重力、动态力矩与惯量矩阵正定性的闭环校验。

| 参数 | 说明 |
| --- | --- |
| `--params` | 自定义输入辨识 `.npz` 文件路径 |
| `--out` | 自定义输出 `.urdf` 文件路径 |
| `--no-friction-tag` | 保留原关节 `<dynamics>` 标签，不回写摩擦参数 |

默认导出路径：`Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf`。

## 输出文件速查

| 路径 | 阶段 | 说明 |
| --- | --- | --- |
| `Static-Parameter-Identification/results/sim_dm/dm_static_records.{csv,npz}` | 阶段一 | MuJoCo 静态采样数据 |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_plan.csv` | 阶段一 | 规划后的实机静态位形计划 |
| `Static-Parameter-Identification/results/hardware_dm/dm_hw_static_report.txt` | 阶段一 | 静态位形安全检查报告 |
| `Static-Parameter-Identification/results/hardware_dm/dm_joint_angles.csv` | 阶段一 | 实机双向静态采集数据 |
| `Static-Parameter-Identification/results/id_dm/real/dm_static_robust_wls.{npz,png}` | 阶段一 | 实机静态重力辨识结果（同时自动同步至 `Dynamic-Parameter-Identification/result/static_id/id_dm/real/`） |
| `Dynamic-Parameter-Identification/result/generate_traj/dm_{train,val}_traj.{csv,npz}` | 阶段二 | 生成的训练 / 验证激励轨迹 |
| `Dynamic-Parameter-Identification/result/sim_dm/dm_{train,val}_sim_records.{csv,npz}` | 阶段二 | MuJoCo 动力学仿真基准数据 |
| `Dynamic-Parameter-Identification/result/hardware_dm/dm_{train,val}_real_records.csv` | 阶段二 | 实机采集的训练 / 验证动力学记录 |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_identified_params.{npz,csv}` | 阶段二 | 两阶段完整辨识参数包与明细表 |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_report.json` | 阶段二 | 辨识精度与正定性检验报告 |
| `Dynamic-Parameter-Identification/result/ident_dm_real/dm_real_val_torque_fit.png` | 阶段二 | 验证集 6 关节实测与预测力矩对比图 |
| `Dynamic-Parameter-Identification/reBot-B601_DM_fixend/urdf/reBot-DevArm_identified.urdf` | 阶段二 | 导出的物理可实现 URDF（含校验后的惯量与摩擦参数） |

## 常见问题与排障

### 1. DM 机械臂无法通信
确认使用 `--model dm`，并使 `--transport` 与实际连接一致。串口连接检查实际串口设备名（如 `/dev/ttyACM0`）、串口读写权限（`dialout` 组或 `sudo chmod 666 /dev/ttyACM*`）与波特率 `921600`；PCAN 连接检查驱动、通道名称与 CAN 接线。

### 2. 关节目标方向错误或触发限位
DM 的 `joint2`、`joint3` 工作范围为负值 `[-3.8, 0]`，而 RS 为正值 `[0, 3.14]`。向交互终端输入关节角时切勿套用 RS 的正值测试序列。

### 3. 配置文件混用导致安全中止或抖动
- `Dynamic-Parameter-Identification/config/rebotDM_gravity.yaml` 仅用于重力补偿测试（`kp=0.0, kd=0.0`）。
- `Dynamic-Parameter-Identification/config/rebotDM_traj.yaml` 专用于轨迹跟踪控制，需配置合理的非零 `kp` / `kd`；小关节 `J4~J6` 惯量极小，`kd` 宜取较低值，避免过阻尼放大编码器速度噪声。

### 4. 极低速运动出现粘滑抖动
行星减速器在极低速（例如 `10 s` 走 `40 cm`）下容易进入粘滑爬行区，MIT 模式下建议将单段运动时长控制在 `2.5 ~ 5.0 s`。

### 5. 轨迹指令被安全拦截
`interactive_geodesic_control.py` 内置硬安全保护：当最大关节速度 `|qd|max > 3.5 rad/s`、`MoveL` 直线偏差 `> 15 mm` 或最小奇异值 `< 0.01` 时会自动拒绝下发真机，防止超出臂展或穿过奇异区。请缩短步长、增加运动时长或调整目标位姿后重试。
