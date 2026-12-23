---
title: reBot-DM 与 PolicyIK 逆运动学控制
description: 使用 reBot Arm B601-DM 在 MuJoCo 中对比两种 IK，预演带载运动并完成实机标定、位姿与连续轨迹控制、重力补偿和 PPO 训练评估。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png
keywords:
  - reBot Arm
  - B601-DM
  - PolicyIK
  - MuJoCo
  - 逆运动学
slug: /rebot_arm_b601_dm_policyik
sku: 100065783, 100095532
last_update:
  date: 2026-12-22
  author: LiJie
translation:
  skip: [zh-CN]
---

import '/src/css/rebot-wiki-style.css';
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';
import PolicyIKTabs from '@site/src/components/robotics/RebotGraspingTabs';
import TabItem from '@theme/TabItem';
import tabStyles from '@site/src/components/robotics/rebot-grasping-demo.module.css';

<div>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-policyik-cover.png" alt="B601-DM 在 MuJoCo 中沿红色轨迹到达目标点，左侧显示 PolicyIK 逆运动学控制的目标坐标和六个关节角。" width={2400} height={1200} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</div>

<ArmPurchaseButtons product="B601-DM" tmallUrl="https://detail.tmall.com/item.htm?id=1042412233386&skuId=6065255360559" />

<p className="text--center">
  <img src="https://img.shields.io/badge/PolicyIK-v0.1.0-E43824.svg" alt="PolicyIK v0.1.0" title="PolicyIK 仿真与训练 v0.1.0" />{' '}
  <img src="https://img.shields.io/badge/MuJoCo-3.8.1-teal.svg" alt="MuJoCo 3.8.1" />{' '}
  <img src="https://img.shields.io/badge/Python-3.12%20%2F%203.10-blue.svg" alt="仿真与训练使用 Python 3.12，真机 SDK 使用 Python 3.10" title="仿真与训练使用 Python 3.12，真机 SDK 使用 Python 3.10" />{' '}
  <img src="https://img.shields.io/badge/SDK-v0.6.0-brightgreen.svg" alt="真机 SDK v0.6.0" />{' '}
  <img src="https://img.shields.io/badge/Platform-Linux%20x86--64-orange.svg" alt="Linux x86-64" />
</p>

<p className="text--center"><strong>MuJoCo 仿真 · RRT-Connect · 6D PolicyIK · MIT 控制 · 自动标定</strong></p>

**[Rebot-PolicyIK](https://github.com/LAN-GER/Rebot-PolicyIK)** 是面向 reBot B601-RS 与 B601-DM 六轴机械臂的逆运动学与真机 MIT 控制方案，融合了全程碰撞校验的全局规划（RRT-Connect / C2 样条 / 笛卡尔直线）、末端 6D PolicyIK PPO 连续融合精调（实测 `< 1 mm / 1°`）、单 URDF 辨识动力学与齿槽/静摩擦前馈，以及单机自动标定调参工具，兼顾真机安全、高精度与丝滑平顺的运动表现。

仓库已附带 B601-DM 的预训练权重。**两条路线可以独立运行**，有机械臂可直接选择「真机操作」，无需先做仿真或训练。

<div className={tabStyles.page}>
<PolicyIKTabs defaultValue="simulation" queryString="mode">
<TabItem value="simulation" label="仿真与训练（可选）">

**只需一台电脑。** 配好 Python 3.12 环境后，可以直接运行 XYZ 仿真、对比两种 IK，或跳到[训练与评估](#dm-training)。只有带载位姿仿真需要额外安装 Python 3.10 版 SDK。

## 在 MuJoCo 中依次到达三个目标

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-xyz.gif" alt="B601-DM 在 MuJoCo 中依次到达三个 XYZ 目标并回到停放位，白线显示末端轨迹" width={1000} height={560} style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

红圈标出当前目标，白线记录工具中心点（TCP）的轨迹。左侧显示 TCP 的实时坐标，单位为**毫米**。终端输入用**米**，例如图中的 480 mm 要输入 `0.48`。

`sim_xyz` 只约束位置，夹爪可以自由转向。真机示例 10 收到相同的 XYZ 坐标时会保持当前朝向，因此可达范围可能不同。

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>准备仿真环境</h4>
<p className="rebot-step-label">第 1 步</p>

在带图形桌面的 Linux x86-64 主机上安装 Git 和 [uv](https://docs.astral.sh/uv/getting-started/installation/)。已有项目时，进入仓库根目录，从 `uv sync` 开始。后续命令均在该目录执行。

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
<h4>启动 DM 模型</h4>
<p className="rebot-step-label">第 2 步</p>

仓库默认选择 RS。下方命令用 `--config rebotarm_dm.yaml` 直接加载 DM。若想把 DM 设为默认型号，打开 [config/rebotarm.yaml](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/config/rebotarm.yaml)，将 `hardware_yaml` 改为以下值，保存后重启程序。

```yaml
hardware_yaml: rebotarm_dm.yaml
```

```bash
.venv/bin/python -m rebot_policyik.sim_xyz --config rebotarm_dm.yaml
```

窗口中出现 DM 机械臂后，终端会显示 `Simulation ready` 和初始 TCP 坐标。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">3</span>
<div className="rebot-step-content">
<h4>逐行输入目标，再回零</h4>
<p className="rebot-step-label">第 3 步</p>

切回启动程序的终端。每行依次是基座坐标系中的绝对 X、Y、Z。按回车后，等到出现 `Reached, holding` 再输入下一行。最后输入 `q`，确认显示 `Homed` 后程序退出。

```text
0.48 -0.04 0.38
0.32 0.30 0.56
0.38 -0.28 0.24
q
```

</div>
</section>
</div>

## 实时对比 Pinocchio 和 PolicyIK

给两种控制器发送相同的目标，先看夹爪走过的路径，再看位置误差怎样收敛。左侧是基于 Pinocchio 的纯位置 IK，右侧使用 RRT-Connect 规划和 PolicyIK 精调。两侧都用 DM 模型。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-compare.gif" alt="两个 DM 模型移向相同目标，白线和红线分别显示 Pinocchio 和 PolicyIK 的末端误差" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

在仓库根目录运行以下命令。

```bash
./compare-ik.sh --interactive --config rebotarm_dm.yaml
```

在终端逐行输入以下坐标，等两侧完成后再发送下一组，输入 `q` 退出。下方曲线用对数刻度显示误差，白线对应 Pinocchio，红线对应 PolicyIK。每次更换目标后，误差按新目标重新计算。

```text
0.32 0.30 0.56
0.38 -0.28 0.24
```

| 基座系目标 (m) | Pinocchio 末帧误差 | PolicyIK 末帧误差 |
| --- | ---: | ---: |
| `0.32 0.30 0.56` | 0.057 mm | 0.017 mm |
| `0.38 -0.28 0.24` | 0.098 mm | 0.019 mm |

这两组数据来自上图的仿真。若要复现并保存 JSON 报告，可在无窗口模式下指定相同的目标序列。每次使用新的输出文件名。

```bash
mkdir -p runs
./compare-ik.sh --config rebotarm_dm.yaml --headless --controller hybrid \
  --goal 0.32 0.30 0.56 --goal 0.38 -0.28 0.24 \
  --output runs/dm-ik-comparison.json
```

:::tip 找不到 Pinocchio 时

对比程序使用 Python 3.12。若 Pinocchio 安装在另一个兼容的 Python 3.12 环境中，先激活该环境，执行下面两行，再重新运行对比命令。`PINOCCHIO_SITE` 要指向包含 `pinocchio/` 的目录。硬件 SDK 的 Python 3.10 二进制包不能直接复用。

```bash
export PINOCCHIO_SITE="$(python -c 'import pathlib, pinocchio; print(pathlib.Path(pinocchio.__file__).resolve().parent.parent)')"
test -d "$PINOCCHIO_SITE/pinocchio"
```

:::

## 在 MuJoCo 中预演 100 g 带载位姿控制

在 Python 3.10 环境中安装 SDK，保留原来的 Python 3.12 环境。这个实验在 MuJoCo 中运行示例 10 的控制逻辑，无需连接机械臂。

```bash
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

带载仿真使用仓库随附的辨识 URDF。SDK 和 MuJoCo 仿真共用 [Pinocchio 动力学模型](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py)，无需另装参数辨识工具。以下命令只查询版本，不连接电机。

```bash
.venv/bin/python -m rebot_policyik.train --version
.venv-hardware/bin/python examples/10_policyIK_pose.py --version
```

### 在 MuJoCo 中比较两种精调时机

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pose.gif" alt="示例 10 的 MuJoCo 仿真回放，B601-DM 在 100 g 模拟负载下保持夹爪朝向移动到目标" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

观察夹爪从起点到终点的朝向。即使朝向保持不变，TCP 仍可能走弧线。

使用随附的辨识模型，从停放位出发，保持初始朝向，移向 `0.30 0.30 0.30`。这里的 100 g 只加载到仿真模型上。

```bash
.venv-hardware/bin/python -m rebot_policyik.sim_pose \
  --config rebotarm_dm.yaml --xyz 0.30 0.30 0.30 --payload-kg 0.1
```

此命令在终端输出两行 JSON。第一行在路径结束后按需精调，第二行允许减速时提前精调（`pose_blend=true`），动图采用第二次运行的轨迹。下表是本次仿真记录，实机表现随负载和标定而变。

| 精调方式 | 到位时间 | 位置误差 | 姿态误差 |
| --- | ---: | ---: | ---: |
| 路径结束后 | 3.350 s | 0.944 mm | 0.168° |
| 减速时融合 | 3.350 s | 0.944 mm | 0.168° |

这次 DM 仿真中，两种模式都直接到位，`policy_evaluations` 和 `blend_updates` 均为 `0`。`pose_blend=true` 允许在减速时提前精调，控制器会根据跟踪误差决定是否介入。

项目的[对照实验](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.md#位姿控制改动对比)另有 [24 组仿真数据](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pose-comparison.csv)。筛选 `arm=dm`，可查看 0、50、100 和 150 g 下旧版控制器、分阶段 PPO 与融合 PPO 的 12 组记录。比较融合效果时，固定负载并对照 `staged_ppo` 和 `blended_ppo` 两行。上表来自本次复跑，和历史基准分开记录。

## 训练与评估 {#dm-training}

以下命令使用 Python 3.12 环境，在本地训练和评估，不连接电机。每次续训请指定新的输出目录。先用附带权重建立基准，再用相同任务和容差评估新策略。

| 控制目标 | 续训检查点 | 控制器推理权重 |
| --- | --- | --- |
| 六维位姿（示例 10） | `models/dm/b601_dm_pose_ppo.pth` | `models/dm/b601_dm_pose.pt` |
| 纯位置 XYZ | `models/dm/b601_dm_ppo.zip` | `models/dm/b601_dm.pt` |

### 六维位姿策略

用 DM 检查点续训 20 次更新。观察终端的 `Before PPO` 和 `After PPO`，比较达标任务数、平均位置误差和平均姿态误差。

```bash
.venv/bin/python -m rebot_policyik.train_pose --arm dm \
  --resume models/dm/b601_dm_pose_ppo.pth --updates 20 --out runs/pose-dm-next
```

输出目录中的 `pose_ppo.pth` 用于后续训练，`b601_dm_pose.pt` 是导出的 TorchScript 模型，`metrics.json` 保存训练前后的评估指标。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-six.gif" alt="DM 六维 PPO 的 1024 组局部任务，白点同时满足 1 mm 位置容差和 1° 姿态容差" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

图中每个点是一组任务，横轴表示位置误差，纵轴表示姿态误差。白点同时满足 1 mm 和 1° 两项容差。使用随附权重，在第 48 步有 **972 / 1024** 组达标。这是[六维局部模型评估](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.md#六维位姿精调)，未覆盖完整接触动力学，不能据此估算实机成功率。

### 四个并行环境续训 XYZ 策略

```bash
.venv/bin/python -m rebot_policyik.train --config rebotarm_dm.yaml \
  --resume models/dm/b601_dm_ppo.zip --parallel --envs 4 --render \
  --steps 16384 --out runs/dm-next
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-train.gif" alt="四个 DM 并行仿真环境，各自显示目标和 TCP 位置误差" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

每格对应一个采样环境，红圈标出该环境的目标。`--render` 把四个环境放在同一个窗口。无图形桌面时去掉该选项。从零训练时省略 `--resume` 和后面的权重路径。完成后检查 `runs/dm-next/policy.zip`。

### 评估新策略并复现单回合轨迹

先评估刚生成的 `policy.zip`。`--tolerance 0.001` 表示 1 mm，`--details` 可显示每回合末段误差和碰撞情况。

```bash
.venv/bin/python -m rebot_policyik.evaluate runs/dm-next/policy.zip \
  --config rebotarm_dm.yaml --episodes 32 --tolerance 0.001
```

本次本地续训后的评估结果为 **32/32** 回合成功、**0** 次碰撞。复跑时以终端的 `Success`、`Collisions` 和 `Mean tail error` 为准。

下面改用仓库随附的 XYZ 策略，指定随机种子 `10005`，复现 README 的四秒仿真。

```bash
.venv/bin/python -m rebot_policyik.evaluate models/dm/b601_dm_ppo.zip \
  --config rebotarm_dm.yaml --episodes 1 --seed 10005 --details --render
```

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-eval.gif" alt="随机种子 10005 的 DM 单回合仿真，左侧以对数刻度显示 TCP 位置误差" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

白线是 TCP 路径。左侧红线用对数刻度显示位置误差，低于 0.001 mm 的值画在底线上。这条线仅表示绘图下限。

</TabItem>
<TabItem value="hardware" label="真机操作">

安装硬件 SDK 并替换本机辨识 URDF 后，先运行[示例 13 标定齿槽转矩](#dm-ripple)，再运行[示例 14 自动调整 MIT 增益](#dm-autotune)。完成标定和调参后，依次运行[示例 9](#dm-gravity)、10、11 和 12。

:::danger 使能电机前先清空工作区

按 [B601-DM 快速入门](/cn/rebot_b601_dm_getting_started/) 完成安装、接线、电机参数写入和零点设置。固定底座，清空运动和回零路径，把电脑和线缆移出机械臂的扫动范围，确保随时可以紧急断电。模型无法检测现场人员或未建模的障碍物。

下方动图用仿真演示动作。标定和运动控制命令会驱动真机。切换示例前，请先退出当前程序并确认电机已失能。

:::

## 准备真机环境

在 Linux x86-64 主机上安装 Git 和带 `venv` 的 Python 3.10。通过达妙串口桥连接机械臂，关闭占用串口的调试工具。已有仓库时，从创建虚拟环境开始。后续命令均在仓库根目录运行。

```bash
git clone https://github.com/LAN-GER/Rebot-PolicyIK.git
cd Rebot-PolicyIK
python3.10 -m venv .venv-hardware
.venv-hardware/bin/python -m pip install -e ./rebot_policyik_sdk
```

安装 SDK 时，`pip` 会一并安装 Pinocchio（[依赖包 `pin`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/pyproject.toml)）。SDK 直接读取本机辨识 URDF，使用 Pinocchio 计算重力补偿和运动中的逆动力学前馈（RNEA）。只有生成 URDF 时才需要参数辨识工具。

## 动力学配置：替换辨识 URDF

先按 [reBot-DM 参数辨识与动力学控制](/cn/rebot_arm_b601_dm_parameter_identification/) 导出本机 URDF。停止控制程序后，用文件管理器和文本编辑器完成以下操作。

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>找到新 URDF</h4>
<p className="rebot-step-label">第 1 步</p>

打开 `Parameter-Identification` → `Dynamic-Parameter-Identification` → `reBot-B601_DM_fixend` → `urdf`，找到 `reBot-DevArm_identified.urdf`。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>替换旧文件</h4>
<p className="rebot-step-label">第 2 步</p>

打开 `Rebot-PolicyIK/config/dm_calibration/`。将旧的 `.urdf` 剪切到桌面备份，再把新文件复制进来。目录里只保留**一个 URDF**。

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
<h4>选择 DM 型号</h4>
<p className="rebot-step-label">第 3 步</p>

打开 `config/rebotarm.yaml`，将 `hardware_yaml` 改为 `rebotarm_dm.yaml`，按 **Ctrl + S** 保存。

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">4</span>
<div className="rebot-step-content">
<h4>设置辨识目录和串口</h4>
<p className="rebot-step-label">第 4 步</p>

打开 `config/rebotarm_dm.yaml`，找到以下两项。只修改对应的值，保留其他配置。

- `calibration_dir: dm_calibration` — 只填文件夹名，保持 `urdf` 一项不变。
- `channel: /dev/ttyACM0` — 填写串口桥的实际设备路径。例如，系统分配了 `/dev/ttyACM1` 时，就把值改为 `/dev/ttyACM1`。

确认 `arm_control_mode: mit` 和 `rate: 200`，按 **Ctrl + S** 保存。SDK 以 921600 波特连接串口桥。确认当前用户有串口读写权限后，继续[示例 13](#dm-ripple)。

</div>
</section>
</div>

## 示例 13：标定齿槽转矩 {#dm-ripple}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-ripple.gif" alt="示例 13 的 MuJoCo 仿真，J1 在正负 30° 之间来回扫动，白色和红色曲线分别记录两个方向的力矩残差" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

动图选取 J1 的一次双向扫动，在 MuJoCo 中加速演示。左图横轴是关节角度，纵轴是扣除重力后的力矩。白线对应正向扫动，红线对应反向扫动。程序根据两个方向的周期性波动拟合齿槽转矩。

示例 13 会将 DM 移到基准姿态 `[0, -45, -60, 0, 0, 0]`（单位为度），再逐轴低速双向扫动。启动前清空运动范围。程序将拟合出的 `<torque_ripple>` 系数写入本机辨识 URDF。

```bash
.venv-hardware/bin/python examples/13_ripple_calibrate.py --config rebotarm_dm.yaml --joints 1 2 3 4 5 6
```

控制时，`RipplePhaseGuard` 监测齿槽补偿的相位异常。更换机械臂后应重新标定本机参数。

## 示例 14：MIT 增益自动调参 {#dm-autotune}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-autotune.gif" alt="示例 14 的 MuJoCo 仿真，J2 使用两组 MIT 增益重复同一运动，白色和红色曲线对比关节跟踪误差" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

动图展示自动调参中的一组对比。J2 在 MuJoCo 中以 −45° 为中心往复摆动，幅度为 ±12°。白线和红线分别表示增益组合 A、B 的跟踪误差，曲线下方显示各自的均方根误差（RMS）。图中增益仅用于仿真，真机参数由调参程序根据本机反馈确定。

:::warning 自动调参会驱动真机并更新配置

清空机械臂工作区并确保可以随时断电。程序会根据辨识 URDF 估算初值，再通过真机闭环运动调整各轴的 `kp`、`kd` 和 `friction_scale`。

:::

```bash
.venv-hardware/bin/python examples/14_mit_autotune.py --config rebotarm_dm.yaml
```

调参完成后，程序会备份原 YAML 并写入结果。根据终端提示找到配置文件和 `.bak` 备份，重启控制程序使新参数生效。

## 示例 9：手动拖动与重力补偿 {#dm-gravity}

[示例 9](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/9_gravity_compensation.py) 单独启动 MIT 会话。程序读取六轴编码器角度 `q`，用辨识模型计算重力前馈力矩 `g(q)`。反馈和重力计算频率为 100 Hz，DM 默认以 200 Hz 发送 MIT 指令。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-gravity.gif" alt="沿模拟关节姿态序列计算示例 9 的六轴重力前馈力矩，红条显示方向和大小" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

动图采用预设关节姿态模拟拖动过程，左侧显示 SDK 在这些姿态下算出的重力力矩。红条方向表示力矩正负，长度表示大小。图中没有测量人手施加的力。

:::warning 启动前托住空载机械臂

补偿精度取决于模型和实际负载。启动和拖动期间都要托住机械臂，避开夹点。示例 9 从实测姿态沿五次曲线直接回到停放位，回程速度上限为 45°/s。操作员须提前确认全程净空并监护回程。

:::

```bash
.venv-hardware/bin/python examples/9_gravity_compensation.py --config rebotarm_dm.yaml
```

接管当前姿态后，程序默认用 0.5 秒从保持增益过渡到 `gravity_compensation` 指定的柔顺增益，随后参考角跟随实测关节角。

| 指令 | 操作 |
| --- | --- |
| `tau` | 查看 J1–J6 的重力前馈力矩，单位为 N·m。 |
| `hold` | 恢复各轴 MIT 保持增益，固定当前位置。 |
| `guide` | 恢复柔顺拖动。 |
| `q` | 停稳并确认回程路径畅通后，开始回零。 |

若反馈有效且能安全保持，发生异常时控制器会锁定当前姿态并报告原因。排除问题后，拖动暂停时用 `guide` 恢复，回零暂停时用 `q` 重试。若反馈持续过期、驱动故障或无法安全保持，控制器会请求失能，机械臂可能下坠。

## 示例 10：位姿控制与直线移动 {#dm-first-move}

工具中心点（TCP）以 `end_link` 为参考。终端输入 XYZ 的单位为**米**，动图中的位移单位为**毫米**。

:::tip 从折叠位置启动

示例 10 和 12 会自动检查 DM 的启动姿态。J2、J3 的零位反馈上限分别为 +2° 和 +3°，两轴的位置指令上限均为 0°。当 J3 读数在 −3° 到 +3° 之间时，控制器会尝试将 J3 保持在 −1° 或更展开的位置。请为起抬动作留出空间。

若提示间距不足，`gap` 是模型中的连杆间距，`margin` 是需要预留的距离。即使 `gap` 大于零，仍可能小于 `margin`。[查看 DM 折叠启动说明](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.md#dm-折叠启动与间距诊断)

:::

<div className="rebot-step-flow">
<section className="rebot-step-item">
<span className="rebot-step-number">1</span>
<div className="rebot-step-content">
<h4>启动位姿控制</h4>
<p className="rebot-step-label">第 1 步</p>

确认机械臂工作区和回零路径畅通后启动示例 10。以下命令将路径关节速度上限设为 15°/s。回零使用独立的 45°/s 上限。

```bash
.venv-hardware/bin/python examples/10_policyIK_pose.py \
  --config rebotarm_dm.yaml --max-joint-speed-deg-s 15 --details
```

</div>
</section>

<section className="rebot-step-item">
<span className="rebot-step-number">2</span>
<div className="rebot-step-content">
<h4>沿 Z 轴上移 5 mm 并回零</h4>
<p className="rebot-step-label">第 2 步</p>

先输入 `end_state` 读取当前位姿。确认上方有足够净空且目标可达后，保持 X、Y 不变，将实测 Z 加上 `0.005`。例如，若前三个读数为 `0.300 0.300 0.300`，则输入 `lin 0.300 0.300 0.305`。请按实测值计算，避免直接套用示例坐标。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-lin.gif" alt="实机示例 10 的直线上移指令在 MuJoCo 中的慢放，白线显示模拟 TCP 的 Z 轴位移" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

动图用 MuJoCo 演示 `lin` 直线上移。红线表示目标增量 5 mm，白线表示 TCP 的上移距离。

看到 `已到位，保持位置` 后再次输入 `end_state`，核对 Z 增量及夹爪朝向。确认回程路径畅通后输入 `q`，等待 `Homed and disabled`。

</div>
</section>
</div>

### 位姿、直线与退出指令

| 终端输入 | 动作或返回值 |
| --- | --- |
| `state` | 读取 J1–J6 关节角，单位为弧度。 |
| `end_state` | 读取末端 XYZ（米）和滚转、俯仰、偏航角（弧度）。 |
| `x y z` | 移至基座系绝对坐标，保持当前朝向。 |
| `x y z roll pitch yaw` | 同时指定位置和朝向。 |
| `lin x y z` | 沿经过模型碰撞检查的笛卡尔直线移动，也可追加三个姿态角。 |
| `q` | 规划回零，稳定后失能。此指令会触发运动。 |

:::warning 回零受阻时

若终端显示 `Holding torque`，电机仍在出力。保持人员远离运动范围，确认路径畅通后输入 `q` 重试。只有在机械臂已可靠支撑且恢复提示明确提供 `disable` 时，才可输入该指令手动失能，以免机械臂下坠。

:::

DM 的停放目标为 `home_deg: [0, -1, -1, 0, 0, 0]`，逐轴判稳容差为 ±5°。若目标被拒绝或超时，先查看终端提示，确认机械臂仍在保持后再输入可达的新目标。

### 速度、精调和诊断输出

示例 10 默认给每个目标 60 秒。每轴路径、精调和回零速度上限分别为 40°/s、5°/s 和 45°/s。末端进入目标附近 6 mm 范围后，控制器会根据速度和持续跟踪误差，判断是否在减速期间叠加六维 PPO 修正。若直接到位，就跳过精调。

| 启动选项 | 用法 |
| --- | --- |
| 默认 | 到位后提示保持位置，用 `end_state` 读取实测位姿。 |
| `--max-joint-speed-deg-s` | 设置路径速度上限，范围为 `0 < v ≤ 90`。精调上限取该值与 5°/s 中的较小值。 |
| `--timeout` | 用秒设置单个目标的时限。 |
| `--details` | 单行显示耗时、位置和姿态误差、PPO 推理与融合次数。 |
| `--verbose` | 查看配置、逐轴跟踪误差及切换时的速度和力矩变化。 |
| `--no-pose-blend` | 路径结束后才按需精调，仍使用六维 PPO。 |

`--details` 中的误差由编码器读数和正运动学计算得出。到位时若 PPO 推理次数为 0，说明本次运动直接达到了目标容差。

<details>
<summary>可选操作：只控制位置，允许夹爪转向</summary>

如果任务只关心 TCP 位置，先结束示例 10，确认回零并失能，再单独启动[纯位置示例](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/examples/policyik_xyz.py)。启动后逐行输入基座系 XYZ，输入 `q` 回零退出。该程序也会使能实机。

```bash
.venv-hardware/bin/python examples/policyik_xyz.py --config rebotarm_dm.yaml --details
```

</details>

## 示例 11：沿 X、Z 轴往复 {#dm-sweep}

控制器先将夹爪移动到中心点，再沿连续 C2 样条往复运动，使关节位置、速度和加速度连续。动图在 MuJoCo 中加速展示参考轨迹。

:::warning 启动后会自动执行整段轨迹

示例 11 和 12 会使能电机。启动前确认整个扫动范围和回程路径内无人、无障碍物。每次调整中心点、幅值、轴或速度后，都要重新确认现场净空。

:::

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-sweep.gif" alt="示例 11 的 DM 参考路径，TCP 围绕中心沿 X、Z 轴各往复一次" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

红圈是中心 `0.3 0 0.5` m。X 轴以 300 mm 为中心向两侧各移动约 100 mm，随后 Z 轴围绕 500 mm 上下扫动。

以下命令沿 X、Z 轴各往复一次，并用 `--log-csv` 记录 100 Hz 的参考与实测关节数据。`--axes` 还支持 `y`、`roll`、`pitch` 和 `yaw`。

```bash
.venv-hardware/bin/python examples/11_tcp_6axis_sweep.py --config rebotarm_dm.yaml \
  --max-joint-speed-deg-s 15 --axes x z --repeats-per-axis 1 \
  --log-csv runs/dm-sweep.csv
```

往复结束后，机械臂会自动回零。等待回零完成并确认电机已失能，再启动下一个示例。

## 示例 12：固定 TCP 改变姿态 {#dm-pivot}

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcSet="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.png" />
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/policyik_dm/b601-dm-pivot.gif" alt="示例 12 的圆锥、俯仰、偏航和滚转样条，夹爪绕固定 TCP 转动" width={1000} height={560} loading="lazy" style={{display: 'block', width: '100%', maxWidth: 1000, height: 'auto', margin: '1rem auto', borderRadius: 8}} />
</picture>

默认 `pivot` 模式把 TCP 固定在 `0.3 0 0.3` m，腕部依次做圆锥、俯仰、偏航和滚转运动。观察红圈内的白点和左侧的 XYZ 读数。即使指尖附近的参考点保持不动，腕部和肘部仍需较大的运动空间。

启动后会自动执行整段轨迹。请先清空腕部、肘部的扫动范围和回零路径。默认路径速度上限为 45°/s，可用 `--max-joint-speed-deg-s` 调整。

```bash
.venv-hardware/bin/python examples/12_tcp_point_orbit.py --config rebotarm_dm.yaml
```

`--mode circle` 会让 TCP 在 YZ 和 XY 平面画圆，`--mode both` 会依次执行定点和画圆轨迹。运动完成后机械臂会自动回零，离开工作区前确认电机状态。

## DM 的 MIT 控制与低速平顺性

DM 通过达妙串口桥以 **200 Hz** 发送 MIT 指令，每两次发送对应一次 **100 Hz** 路径反馈。SDK 用辨识 URDF 计算重力与逆动力学力矩，并按运动阶段叠加摩擦、齿槽和速度前馈。达妙协议的 `kd` 上限为 5.0，配置值超过上限时由主机补足阻尼。

| `config/rebotarm_dm.yaml` 字段 | 作用 |
| --- | --- |
| `joints[].kp`、`joints[].kd` | 各轴保持与跟踪的位置增益和阻尼增益。 |
| `friction_scale` | 缩放摩擦前馈，影响低速运动与换向。 |
| `home_deg`、`home_tolerance_deg` | 设置六轴停放角和逐轴判稳容差，单位为度。 |
| `ripple_scale` | 缩放已标定的齿槽转矩补偿。 |
| `gravity_compensation` | 设置示例 9 的柔顺增益、过渡时间和力矩缩放。 |

各参数的调试依据见[低速平顺性优化记录](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.md#技术路线与真机优化记录)。

</TabItem>
</PolicyIKTabs>
</div>

<details>
<summary>项目结构与资料</summary>

本文对应 [Rebot-PolicyIK 中文 README](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/README.md) 的 DM 部分，使用训练与仿真包 **0.1.0** 和硬件 SDK **0.6.0**。DM 的末端参考系为 `end_link`。六维策略同时修正位置和姿态，纯位置策略只追踪 XYZ，两者使用不同的权重。

| 路径 | DM 相关内容 |
| --- | --- |
| [config/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/config) | `rebotarm.yaml` 选型，`rebotarm_dm.yaml` 配置通道与增益，`dm_calibration/` 存放本机 URDF。 |
| [examples/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/examples) | 示例 9–14 及自由姿态位置控制 `policyik_xyz.py`。 |
| [rebot_policyik_sdk/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik_sdk) | `controller.py` 调度 MIT，`motion.py` 和 `motion_planner.py` 处理轨迹与避碰，`policy.py` 和 `pose_io.py` 负责策略推理。[`dynamics.py`](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/dynamics.py) 用 Pinocchio 计算重力补偿和 RNEA 前馈。 |
| [rs_bus.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_bus.py) 与 [rs_tracking.py](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/rebot_policyik_sdk/rs_tracking.py) | DM 串口桥反馈检查、齿槽前馈与错相保护。`mit_autotune.py` 实现两阶段调参。 |
| [rebot_policyik/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/rebot_policyik) | `sim_xyz.py`、`sim_pose.py`、`compare.py`、`live_compare.py` 以及训练和评估脚本。 |
| [models/dm/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/models/dm) | DM 的 URDF、MuJoCo 网格、碰撞模型和预训练权重。 |
| [docs/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/docs) | 开发记录、`pose-comparison.csv` 位姿控制基准、[Pinocchio 前馈切换前后的仿真对比](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/pinocchio-comparison.csv)和 README 动图。 |
| [tests/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tests) 和 [tools/](https://github.com/LAN-GER/Rebot-PolicyIK/tree/main/tools) | 回归测试和 DM 仿真和碰撞模型构建工具 `build_dm_model.py`。 |

[开发记录与实验结果](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/docs/development-notes.md) · [模型来源与许可](https://github.com/LAN-GER/Rebot-PolicyIK/blob/main/models/THIRD_PARTY_MODELS.md) · [Seeed 重力补偿参考实现](https://github.com/Seeed-Projects/reBotArm_control_py/blob/131dcf2c252802be54903e3f14c3222e16ce4125/reBotArm_control_py/controllers/gravity_compensation.py)

</details>
