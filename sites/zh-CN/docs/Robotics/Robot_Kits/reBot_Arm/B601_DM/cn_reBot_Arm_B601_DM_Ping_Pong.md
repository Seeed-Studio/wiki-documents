---
title: reBot-DM 乒乓球
sidebar_label: reBot-DM 乒乓球
description: 在浏览器里体验 reBot Arm B601-DM 颠球，再用 MuJoCo 仿真。真机部分介绍如何安装球拍、标定相机和分阶段测试颠球。
slug: /rebot_arm_b601_dm_ping_pong
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png
sku: 100065783, 100095532
keywords:
  - reBot Arm B601-DM
  - Scratch 120
  - 乒乓球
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
url: https://wiki.seeedstudio.com/cn/rebot_arm_b601_dm_ping_pong/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArmPurchaseButtons from '@site/src/components/robotics/ArmPurchaseButtons';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import '/src/css/rebot-wiki-style.css';

<style>{`
  article .anchor > .hash-link { display: none; }
`}</style>

<div className="text--center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_dm.png" width={800} alt="reBot Arm B601-DM 机械臂" />
</div>

<ArmPurchaseButtons product="B601-DM" tmallUrl="https://detail.tmall.com/item.htm?id=1042412233386&skuId=6065255360559" />

在浏览器里试试 **reBot Arm B601-DM** 能连续颠几次球。目标高度是拍面上方 **17 cm**，无需安装软件或连接机械臂。

项目自带训练好的颠球模型 **Scratch 120**。想用[真机颠球](#real-arm)，请先在电脑上[运行 MuJoCo 仿真](#local-simulation)，确认模型能正常运行。

<GitHubStarButton
  owner="Yakamoz-27"
  repo="rebot-b601-pingpong"
  fallbackCount={14}
  ariaLabel="在 GitHub 上为 rebot-b601-pingpong 点亮 Star"
/>

## 乒乓球互动体验 {#experience}

选择 **DM 颠球**，点击**放球**。球会从拍面中心上方约 25 cm 落下。

点击圆圈内不同位置可以改变落球点。拖动可旋转视角，按空格键从圆心放球，按 `R` 重置。

<div className="video-container" style={{height: 'clamp(380px, 64vh, 580px)', paddingBottom: 0}}>
  <iframe
    src="https://welt-liu.github.io/rebot-b601-pingpong/?lang=zh"
    title="reBot-DM Scratch 120 乒乓球互动体验"
    loading="lazy"
    allowFullScreen
  />
</div>

<div className="text--center margin-bottom--md">
  <a className="rebot-simulation-launch" href="https://welt-liu.github.io/rebot-b601-pingpong/?lang=zh" target="_blank" rel="noopener noreferrer">在新标签页体验颠球 <span aria-hidden="true">↗</span></a>
</div>

## 1. 仿真颠球 {#simulation}

### 查看仿真中的颠球高度和球到拍心的距离

切换下方标签页，查看 MuJoCo 仿真中的颠球高度和球偏离拍面中心的距离。

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Scratch 120 颠球">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="MuJoCo 单球示例，12 秒内连续击球 36 次，平均弹起高度 16.8 cm。" width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">弹起高度（cm）</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">目标 17 cm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 140.0H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">21</text><text x="45" y="147.0" fill="#007064">17</text><text x="45" y="225">13</text></g>
    <polyline points="75.4,109.5 92.8,117.6 110.2,125.9 127.6,120.7 144.9,135.2 162.3,163.8 179.7,146.8 197.1,134.0 214.5,100.7 231.9,137.8 249.3,165.3 266.7,175.3 284.1,185.2 301.4,184.8 318.8,131.6 336.2,160.6 353.6,171.6 371.0,121.2 388.4,122.0 405.8,112.9 423.2,118.5 440.6,138.4 457.9,143.4 475.3,144.4 492.7,154.6 510.1,112.3 527.5,118.4 544.9,136.5 562.3,163.2 579.7,169.6 597.1,156.3 614.4,154.5 631.8,154.2 649.2,164.2 666.6,154.9 684.0,174.0" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="75.4" y="248">1</text><text x="197.1" y="248">8</text><text x="318.8" y="248">15</text><text x="440.6" y="248">22</text><text x="562.3" y="248">29</text><text x="684.0" y="248">36</text><text x="364" y="277">第几次击球</text></g>
  </svg>
  <figcaption>MuJoCo 单球示例，12 秒内连续击球 36 次，平均弹起高度 16.8 cm。</figcaption>
</figure>

</TabItem>

<TabItem value="balance" label="让球停在拍面上（仅模拟）">

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="MuJoCo 平衡仿真。每 0.1 秒取一个点，虚线表示距拍心 1 cm。" width="100%" viewBox="0 0 720 294" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="294" rx="14" fill="#f0f6fa" />
    <text x="22" y="34" fontWeight="bold">距拍心（mm）</text>
    <text x="695" y="34" textAnchor="end" fill="#007064">居中范围 10 mm</text>
    <path d="M58 62H684M58 218H684" stroke="#aec3cd"/>
    <path d="M58 173.4H684" stroke="#007064" strokeWidth="2" strokeDasharray="8 6"/>
    <g textAnchor="end"><text x="45" y="69">35</text><text x="45" y="180.4" fill="#007064">10</text><text x="45" y="225">0</text></g>
    <polyline points="58.0,83.5 65.8,93.8 73.7,95.0 81.5,94.1 89.3,99.3 97.1,118.1 104.9,139.9 112.8,160.5 120.6,184.5 128.4,203.8 136.2,213.8 144.1,207.5 151.9,207.9 159.7,208.2 167.6,209.3 175.4,198.2 183.2,198.5 191.0,201.3 198.8,199.6 206.7,197.6 214.5,187.3 222.3,188.4 230.2,194.5 238.0,191.1 245.8,191.8 253.6,190.3 261.5,189.4 269.3,191.8 277.1,194.6 284.9,196.7 292.8,198.2 300.6,196.8 308.4,200.4 316.2,200.6 324.1,198.8 331.9,200.0 339.7,198.4 347.5,197.6 355.3,202.9 363.2,208.0 371.0,205.7 378.8,210.5 386.7,202.5 394.5,203.4 402.3,201.6 410.1,203.4 417.9,207.3 425.8,213.1 433.6,211.0 441.4,213.0 449.2,209.9 457.1,214.9 464.9,211.4 472.7,212.9 480.6,208.4 488.4,207.5 496.2,213.5 504.0,211.3 511.8,207.3 519.7,212.2 527.5,212.2 535.3,213.8 543.2,214.3 551.0,216.5 558.8,212.2 566.6,212.9 574.4,212.1 582.3,214.8 590.1,210.0 597.9,217.4 605.8,212.0 613.6,213.4 621.4,216.8 629.2,213.3 637.1,211.7 644.9,212.8 652.7,214.7 660.5,215.7 668.4,211.2 676.2,209.5 684.0,212.9" fill="none" stroke="#265e9d" strokeWidth="4" strokeLinejoin="round" />
    <g textAnchor="middle"><text x="58.0" y="248">0</text><text x="214.5" y="248">2</text><text x="371.0" y="248">4</text><text x="527.5" y="248">6</text><text x="684.0" y="248">8</text><text x="364" y="277">时间（秒）</text></g>
  </svg>
  <figcaption>MuJoCo 平衡仿真。每 0.1 秒取一个点，虚线表示距拍心 1 cm。</figcaption>
</figure>

</TabItem>

</Tabs>

### 在本地运行 MuJoCo 仿真 {#local-simulation}

准备一台 Linux 电脑，安装 Python 3.11、Git 和支持 OpenMP 的 G++ 编译器。无需独立显卡或打印件。请保持机械臂断开连接，按顺序运行以下命令。

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>配置 Python 环境</h4>

在新的 Linux 终端中创建项目环境。无需安装 Conda，请保留环境名 `.venv`。

已下载项目的用户可从项目的上一级目录开始，跳过第一行。

```bash
git clone https://github.com/Yakamoz-27/rebot-b601-pingpong.git
cd rebot-b601-pingpong
python3.11 -m venv .venv
```

每次新开终端，先进入项目目录，再运行这两行。仿真和真机都要设置。

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

安装依赖并运行检查。每个文件应显示“成功”或 `OK`，最后一行应为 `OK`。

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

<h4>运行颠球或平衡仿真</h4>

<Tabs defaultValue="bounce">

<TabItem value="bounce" label="Scratch 120 颠球">

检查仿真环境。首次运行可能需要稍等。

```bash
export OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
python -B tools/dm_scratch/test_holdout.py
```

看到 `Ran 3 tests` 和 `OK` 后，模拟一回合颠球。

```bash
OUT="logs/dm/review_$(date +%Y%m%d_%H%M%S)"
ACTOR=deploy/policies/scratch120_20261220/scratch.npz
python -B tools/dm_scratch/holdout.py --seed 809173 --balls 1 --jobs 1 \
  --target-cm 17 --policies "scratch=$ACTOR" --output "$OUT/one"
```

本次仿真没有动画窗口。运行以下命令查看时长（`seconds`）、连续击球次数（`streak`）和平均弹起高度（`apex_cm`）。

```bash
python - "$OUT/one/summary.csv" <<'PY'
import csv, sys
with open(sys.argv[1]) as f:
    row = next(csv.DictReader(f))
print("seconds:", row["seconds"], "streak:", row["streak"], "apex_cm:", round(float(row["apex_cm"]), 1))
PY
```

参考结果为 **12 秒内连续击球 36 次，平均弹起高度 16.8 厘米**。不同版本的结果可能略有差异。详细记录见 `$OUT/one/` 下的 `episodes.csv` 和 `hits.csv`。

</TabItem>

<TabItem value="balance" label="让球停在拍面上（仅模拟）">

运行 3 次平衡仿真，检查球能否停在距拍面中心 1 厘米以内。要看动画，在命令末尾加上 `--viewer`。

```bash
python real/balance_ball.py --backend mujoco --yes --episodes 3
```

</TabItem>

</Tabs>

  </div>
</section>

</div>

如果提示找不到 `mujoco/mujoco.h`，请确认已运行 `source .venv/bin/activate`，再用上面的安装命令安装 MuJoCo。其他 Python 环境可能把文件装在不同位置。

### 在仿真中训练并验证颠球模型（可选）

训练新模型需要支持 CUDA 的 NVIDIA 显卡。使用自带的 Scratch 120 模型可直接进入[真机颠球](#real-arm)。

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>准备训练环境</h4>

准备以下三个环境，在项目根目录将 `M`、`P`、`C` 设为各自的 Python 路径。

| 环境 | 依赖 |
| --- | --- |
| M · 仿真与绘图 | [本地仿真](#local-simulation)的 Python 环境，另装 Matplotlib |
| P · 训练和测试 | Python 3.12、Isaac Lab 3.0.0、ovphysx 0.6.4.72118723、PyTorch 2.11.0、NumPy 2.2.6、Numba 0.68.1 |
| C · 首次转换 | Python 3.12、isaacsim-asset-isolated 和 isaacsim-robot-schema 6.2.0.0、urdf-usd-converter 0.3.2 |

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

<h4>转换 DM 模型</h4>

仅在 `logs/dm/isaac_dm` 不存在时运行。若校验失败，检查模型和网格文件。

```bash
"$C" -B tools/dm_identify/dm_usd.py
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>训练并导出策略</h4>

先测试模拟相机和训练程序。两项都通过后再开始训练。

```bash
NUMBA_CACHE_DIR="$PWD/logs/dm/numba_test" "$P" -B "$S/test_camera.py"
"$P" -B "$S/test_learner.py"
```

```bash
RUN="logs/dm/train_$(date +%Y%m%d_%H%M%S)"
"$P" -Bu "$S/train.py" --envs 1024 --updates 144 --rollout 24 --save-every 12 \
  --seed 636127 --target-cm 17 --output "$RUN"
```

训练完成后，在 `$RUN/u0120/` 下查看第 120 次更新保存的 `scratch.pt` 和 `scratch.npz`。请保留项目自带的模型文件。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>在两种模拟软件里试球</h4>

在 MuJoCo 和 Isaac Lab 中各测试 64 球。

```bash
"$M" -B "$S/screen.py" "$RUN"
"$M" -B "$S/final_check.py" "$RUN" --isaac-python "$P" --balls 64 --jobs 5
"$M" -B "$S/report.py" "$RUN"
```

打开 `$RUN/comparison.csv`。机械臂主动颠球满 12 秒，并且连续击中至少 20 次，才算这一球成功。原版 Scratch 120 在 MuJoCo 中通过 62/64，在 Isaac Lab 中通过 30/64。新策略完成仿真复核后，仍需从影子模式开始验证。

  </div>
</section>

</div>

## 2. 真机颠球 {#real-arm}

### 检查设备和安全条件

完成[本地 MuJoCo 颠球仿真](#local-simulation)后，继续使用同一台电脑和 Python 环境。准备 B601-DM 机械臂、USB-CAN 转接器、RealSense D435i 相机及固定支架、白色球拍、白色乒乓球和下方的纸质标记。

:::caution 准备使用真机前先确认

- 准备**硬件急停按钮和独立防坠装置**，确保断电后仍有装置托住机械臂。
- 标定需要能实时发送六个关节角度的**手动引导程序**。项目未提供该程序。如果还没准备好，请先使用[仿真](#simulation)。

:::

:::warning 每次准备让机械臂运动时都要检查

- 固定底座，确认独立防坠装置能托住机械臂。即使程序已经退出，机械臂仍可能下坠。
- 清空机械臂和球拍伸出、移动、折回时会经过的区域。手放在硬件急停按钮上。
- 让机械臂的终端一直显示在屏幕上。每次提示确认时，操作者都要重新检查现场，亲自输入 `yes`。只使用前六个关节（J1 到 J6），保留程序的速度、角度和通信保护。
- 如果动作异常、关节跟不上或电脑收不到机械臂的数据，立即停止测试，按现场应急流程处理。有危险时使用硬件急停。
:::

### 打印标记并安装球拍

**打印标记。** [下载 ArUco 拍面标记（A4 PDF）](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf)，按 100% 原尺寸打印，关闭“适合页面”。确认纸上的标尺长 10 厘米。

**3D 打印球拍。** 先打印试装小样，确认能插入两个夹爪底座之间。已有配套白色球拍可跳过下表。

:::warning 安装球拍前先托稳机械臂并断电

球拍会把夹爪的两个底座固定在一起。装好后保持夹爪闭合，严禁给控制夹爪的第 7 个关节（J7）发送任何指令，包括开合、回零或设置零点。

:::

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/3e8fae0a099bfdd11ecf1d7748b6795ad97cfb68/hardware/out/paddle_preview.png" width={800} loading="lazy" alt="球拍安装端位于两个灰色底座之间，红色标出四套紧固件" />
  <figcaption>把球拍装在两个灰色底座之间。红色部分是固定球拍的四套螺丝、螺母和垫圈。</figcaption>
</figure>

| 模型预览 | 打印文件 | 用途 |
| --- | --- | --- |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/paddle_tcp.png" width={168} style={{minWidth: 86}} loading="lazy" alt="白色一体球拍的底部加强筋和安装端" /> | [一体球拍 STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp.stl) · [拓竹 A1 打印文件（3MF）](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/paddle_tcp_A1_PLA.3mf) | 1 个，直径 150 mm，白色 PLA，拍面朝下打印。使用 Scratch 120 时请保留白色拍面。<br /><mark><strong>使用 4 套 M2.5 × 12 mm 内六角螺丝、螺母和平垫固定。</strong></mark> |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/soft_gripper_base_DM.png" width={168} style={{minWidth: 86}} loading="lazy" alt="带三角加强筋的夹爪底座" /> | [夹爪底座 STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/soft_gripper_base_DM.stl) | 共需 2 个夹爪底座。缺少或损坏时可用 PETG 补打。 |
| <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/fit_sample.png" width={168} style={{minWidth: 86}} loading="lazy" alt="用于检查夹爪底座配合的球拍安装端小样" /> | [试装小样 STL](https://raw.githubusercontent.com/Yakamoz-27/rebot-b601-pingpong/main/hardware/out/fit_sample.stl) | 先用小样检查两个底座的配合。 |

### 摆放相机和机械臂

将机械臂底座固定在平整的桌面上。把 D435i 固定在拍面侧方，镜头近似水平，确保两路红外图像都能看到拍面和完整的落球轨迹。保持照明稳定，避免支架和线缆进入机械臂活动范围。

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-bounce-scene.webp" width={770} loading="lazy" alt="B601-DM 的白色球拍水平伸出，左侧支架上的 D435i 朝向拍面上方的白球" />
  <figcaption>这是电脑模拟的摆放示例。相机从侧面看球，球从最高点落到拍面时应一直在画面里。</figcaption>
</figure>

### 安装 MotorBridge 并检查关节反馈

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>让电脑能读取电机状态</h4>

暂不连接设备。先安装 Rust（参考版本 1.89.0）、Cargo、GNU patch、tar 和 binutils。

请使用本地仿真时创建的 Python 环境 `.venv` 安装 MotorBridge。

<div className="margin-bottom--md">
  <a className="rebot-simulation-launch" href="#local-simulation">查看本地仿真环境配置 <span aria-hidden="true">↑</span></a>
</div>

若 `external` 下已有同名目录，先核对版本。

```bash
mkdir -p external
git clone https://github.com/Seeed-Projects/reBotArm_control_py.git external/reBotArm_control_py &&
  git -C external/reBotArm_control_py checkout --detach 131dcf2c252802be54903e3f14c3222e16ce4125
git clone --branch v0.5.0 --depth 1 https://github.com/motorbridge/motorbridge.git external/motorbridge
.venv/bin/python -m pip install pyrealsense2 zstandard "motorbridge==0.5.0"
bash tools/build_dm_pair.sh --check
```

检查全部通过后，构建 MotorBridge。

```bash
bash tools/build_dm_pair.sh
```

检查安装结果。请完整复制以 `MOTORBRIDGE_LIB=` 开头的命令，不要把它写入 `~/.bashrc`。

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

看到 `ABI OK` 和 `.local/dm_pair/libmotor_abi.so` 的路径后，测试模拟通信。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python -B tests/test_dm_link_pty.py -v
```

两项测试都通过后再接线。若显示 `skipped`，请先核对上一步的路径。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>接好线，检查电脑显示的角度</h4>

断电后，按下图接好信号线和电源线。确认底座固定、接线无误后再上电。关闭其他使用 USB-CAN 转接器串口的程序，再检查电脑能否识别这个串口。

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/sensecraft-robotics/guide-assets/rebot-arm-102-b601-dm/02-2-follower-wiring-overview-dm-en.webp" width={800} loading="lazy" alt="B601-DM 底座连接信号和电源分离板，USB-CAN 转接器接电脑。" />
  <figcaption>核对从底座到分离板、USB-CAN 和电源的两条线路。本文使用 Linux 主机。</figcaption>
</figure>

```bash
ls -l /dev/ttyACM0
```

看到 `/dev/ttyACM0` 后，确认它与 `real/config/rebotarm_dm_arm_only.yaml` 里的 `channel` 一致，且当前用户可以读写它。如果找不到，请先看文末的故障排查。

托稳机械臂，将它折回起始位置（零位）。下面的命令只显示关节角度，电机不会带动机械臂。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/read_joints.py
```

1. 终端里有 6 个角度，单位是度。用手慢慢抬起大臂，第 2 个数（J2）应变为正数。抬起小臂，第 3 个数（J3）也应变为正数。
2. **如果方向不对或出现 `nan`，立即停下，不要运行下一步。**
3. 将机械臂折回零位。确认 6 个角度均在 0° 附近（偏差不超过约 8.6°），看到 `ZERO POSE OK` 后按 **Ctrl+C** 退出。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>让机械臂慢慢伸出球拍</h4>

**确认后机械臂会运动。** 清空运动范围，手放在急停按钮上。按提示输入 `yes` 后，机械臂会慢慢伸出球拍并保持这个姿势。此时拍面应朝上、接近水平，拍面中心约在底座前方 40 厘米、高 35 厘米处。下文称这个姿势为“颠球位置”，程序也叫它“工作位”。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce
```

如果动作与模拟不符，立即停止。正常时检查折回路线，按 **Enter** 让机械臂折回。确认机械臂停稳、电机已停止出力，再继续。

  </div>
</section>

</div>

### 标定相机并调平球拍

:::caution 第 2 步需要手动引导程序

采集时，只有手动引导程序可以占用机械臂串口。**没有该程序，请在第 1 步预览结束后停下。**
:::

<details className="rebot-demo-details">
<summary>给协助配置的开发者：手动引导程序如何发送数据？</summary>

在同一台电脑上，用同一账号运行手动引导程序，并在程序中使用 Linux 抽象 Unix 数据报套接字。向地址 `f"\0dm_probe_{os.getuid()}"` 先发送一次 `b"ready"`，随后按下列格式发送每次反馈。

```python
payload = struct.pack("<d6d?", time.perf_counter(), *q_rad, status == "LOCKED")
```

用 `time.perf_counter()` 记录采样时刻。`q_rad` 按 J1 到 J6 的顺序填写电机软件开发包（SDK）返回的原始角度，单位为弧度。抬起大臂或小臂时，SDK 的 J2 或 J3 读数为负。前面的 `read_joints.py` 已转换了方向，所以显示为正。发送数据时请保留原始符号，不加调平补偿。

采集期间如果两次反馈间隔超过 50 ms、状态未持续保持 `LOCKED`，或任一关节角度的变化范围超过 0.003 rad，程序会拒绝这次采样。

</details>

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>贴上标记，看看相机能否认出它</h4>

[下载拍面标记（A4 PDF）](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-dm-ping-pong/dm-marker-a4.pdf)，按 100% 原尺寸打印。不要直接打印下面的示意图。

1. 确认纸上的标尺长 10 厘米，沿四角的裁切线剪下标记，保留白边。
2. 用尺从黑框左边的最外侧量到右边的最外侧。记下毫米数，通常是 **37.5 毫米**。
3. 确认机械臂有支撑且已断电，把纸平整地贴在白色拍面上。固定好相机和底座，之后不要挪动。

<figure className="text--center" style={{margin: '1rem 0'}}>
  <svg role="img" aria-label="ArUco 字典 DICT_4X4_50 的 1 号标记。测量黑框的两个外缘，不含白边。" width="100%" viewBox="0 0 720 310" style={{maxWidth: 800}} fontSize="21" fontFamily="inherit" fill="#193449">
    <rect width="720" height="310" rx="14" fill="#f0f6fa" />
    <rect x="24" y="18" width="224" height="224" fill="white"/>
    <path fill="black" d="M52 46h168v168H52z"/>
    <path fill="white" d="M80 102h112v28H80zM80 130h28v56H80zM164 130h28v28H164zM136 158h28v28H136z"/>
    <path d="M52 224v45m168-45v45M52 260H220" stroke="#007e70" strokeWidth="3"/>
    <text x="136" y="291" textAnchor="middle" fill="#007e70" fontWeight="bold">37.5 mm</text>
    <text x="282" y="55" fontWeight="bold">DICT_4X4_50 · ID 1</text>
    <text x="282" y="94">只量黑框外边长，不含白边</text>
    <path d="M282 125H682" stroke="#b3c9d4"/>
    <text x="282" y="175" fontWeight="bold" fill="#007e70">空格</text>
    <text x="390" y="175">记录至少 12 个位置</text>
    <text x="282" y="222" fontWeight="bold" fill="#007e70">V</text>
    <text x="390" y="222">另选至少 5 个姿势验证</text>
    <text x="282" y="269" fontWeight="bold" fill="#007e70">q</text>
    <text x="390" y="269">仅停止相机采集</text>
  </svg>
  <figcaption>只量图中绿线标出的宽度。白边留在纸上，测量时不算进去。</figcaption>
</figure>

在项目目录打开相机终端，按[本地仿真](#local-simulation)中的说明设置环境。按提示输入 D435i 序列号，确认预览中只有一个 `ID 1` 标记。按 `q` 关闭预览，保留终端。

```bash
read -r -p 'D435i serial: ' SERIAL
bash tools/dm_aruco.sh preview --serial "$SERIAL"
```

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>记录两组姿势，用于标定和验证</h4>

将 `--side-mm` 后的 `37.5` 换成实测的黑框外边长（毫米）。

```bash
bash tools/dm_aruco.sh collect --serial "$SERIAL" --id 1 --side-mm 37.5
```

1. 记下“采集就绪”后显示的完整目录路径。确认防坠装置、急停和周围空间安全后，在另一终端按现场流程启动手动引导程序。
2. 按手动引导程序的说明移动球拍。等相机窗口显示 `LOCKED`，且绿框稳定地框住标记，再按一次**空格键**。保持球拍不动，直到出现 `SAVED`。
3. 改变球拍的位置和倾角，重复采集，直到 `fit` 至少为 **12**。
4. 另选至少 **5** 个新姿势，按相同步骤采集，改用 `V` 键保存。确认 `check` 至少为 **5**，且两组中都有左右红外画面能同时识别标记的姿势。
5. 在相机窗口按 **q** 只会结束拍摄。还要在另一个终端退出手动引导程序。确认机械臂有支撑且已断电，再取下标记。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>检查标定误差、落球轨迹和球心坐标</h4>

在相机终端按提示粘贴上一步的采集目录路径。

```bash
read -r -p 'Session directory: ' SESSION
bash tools/dm_aruco.sh joint "$SESSION"
```

打开 `stereo_report.json`，在 `joint` → `check` 下查看标定误差。

<details>
<summary>检查报告里的数字怎么看？</summary>

`ir_raw_rms_px` 中的两个数分别表示标记角点在左、右红外图像上的均方根误差，单位为像素。`center_median_mm` 和 `center_max_mm` 分别是标记中心位置误差的中位数和最大值，单位为毫米。

</details>

**检查落球轨迹。** 以下两项检查期间，保持机械臂断电并有支撑。

```bash
python -B tools/dm_drop_check.py "$SESSION"
```

1. 将球和手移出画面，在预览窗口按空格键。
2. 等画面显示 `READY`，把白球对准圆圈。看到 `AWAY` 就把球移远一些，看到 `CLOSER` 就移近相机。圆圈变绿并显示 `OK - DROP` 时松手。
3. 检查画面中的标记能否连续跟随球下落。按 `q` 提前结束，或等待 30 秒自动结束。

**核对球心坐标。** 在颠球区域内放置支架，选一个能独立测量球心位置的点。

```bash
python -B tools/dm_static_ball.py "$SESSION"
```

1. 让空支架留在画面中，移开球和手，在图像窗口按 `B` 记录背景。移动支架后需要重新记录背景。
2. 将白球放在支架上，移开手，按空格键。记下终端显示的 `球心中位数 XYZ mm`。
3. 以机械臂底座为基准，逐一对比球心的 X、Y、Z 实测坐标（毫米）。按 `q` 退出，移走支架和球。

**如果没有读到球心坐标、跟踪频繁中断，或无法判断误差是否可接受，请停在这里。** 请熟悉设备的人一起复核报告和实测结果。

**保存标定结果。** 核对采集目录、相机序列号、机位和实测结果后，计算 SHA-256 校验值。

```bash
sha256sum "$SESSION/joint_candidate.json"
```

单独记下输出开头的 64 个字符。

若 `config` 下已有同名文件，请先备份并移走，再手动保存以下两个文件。

- 把本次的 `joint_candidate.json` 原样复制到项目的 `config` 文件夹，命名为 `dm_aruco_joint.json`。
- 在同一文件夹新建纯文本文件 `dm_aruco_joint.sha256`，只填入你已独立核对过的 64 个字符，不要带上文件名。

不要编辑标定结果，也不要让脚本自动更新校验值。相机或机械臂底座移动后，必须重新标定。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">4</span>
  <div className="rebot-step-content">

<h4>用一颗白球把球拍调平</h4>

**机械臂会再次伸出。** 先确认机械臂已折回零位。检查防坠装置，清场，手扶急停。确认后等球拍停稳，再按终端提示检查拍面。

```bash
MOTORBRIDGE_LIB="$PWD/.local/dm_pair/libmotor_abi.so" \
  .venv/bin/python real/goto_pose.py --backend real --target bounce --level-check
```

<figure className="text--center" style={{margin: '1rem 0'}}>
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot-b601-rs-ping-pong/level-paddle-cn.png" width={800} loading="lazy" alt="从底座后方面向拍心，前后左右分别对应 w、s、a、d。" />
  <figcaption>图中橙球示意滚动方向。调平时使用白球，球往哪边滚，就按对应的键。</figcaption>
</figure>

1. 从底座后方向球拍看，观察白球从拍面中心往哪边滚。
2. 双手离开运动范围，点击机械臂终端。球往前滚按 `w`，往后按 `s`，往左按 `a`，往右按 `d`。每按一次，对应的一侧就抬高 0.2°。
3. 球停稳后取走球，清空回程路线。在机械臂终端按 `q` 保存，机械臂会尝试折回零位。确认停稳且电机停止出力后，再继续。

```bash
python tools/apply_level_check.py
```

核对记录时间和 J4、J6 的补偿角度。确认无误后输入 `yes`，应看到 `written:` 和 `logs/bounce/camera_to_base.json` 的路径。

  </div>
</section>

</div>

### 依次进行影子、单球和连续测试

打开终端 A 和 B。两个终端都要进入项目目录并运行以下两行。

```bash
source .venv/bin/activate
export REBOT_ARM=dm
```

每个阶段都先启动相机，再启动机械臂。

1. **终端 A（相机）** 启动后，前 3 秒让球和手离开画面。确认预览窗口显示 `no ball`，帧数持续增加且没有丢帧。保持相机运行。
2. **终端 B（机械臂）** 保留每条机械臂命令末尾的 `scratch120`，避免误用旧模型。

:::warning 影子模式下机械臂也会伸出球拍

1. 每轮从折叠零位开始。检查防坠装置，清空运动和回程路线，手扶急停。第一次确认后，机械臂会慢慢伸到颠球位置（程序限速 0.3 rad/s，约每秒 17°）。
2. 球拍伸出后，再保持拍面无球、手离开画面 3 秒。核对模式和调平角度后，按提示确认。
3. 终端 B 显示 `[WAIT]` 时不要放球。等到 **`[READY]`** 再放一颗球。身体和手始终留在机械臂运动范围外。

**正常退出时先停机械臂，再停相机。** 在终端 B 按 `q` 请求折回零位。确认机械臂停稳、电机停止出力后，在相机预览窗口按 `q`。每个阶段结束后都要检查记录。

实测中曾发生机械臂返回颠球位置时，电脑同时收不到 6 个关节的数据，原因尚未确定。程序退出后机械臂仍可能下坠。遇到危险要用硬件急停，不能只靠 `q`。
:::

<div className="rebot-step-flow" role="list">

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">1</span>
  <div className="rebot-step-content">

<h4>影子模式（shadow）——检查相机能否跟上球</h4>

**终端 A · 相机**

```bash
bash tools/dm_ball.sh shadow camera
```

**终端 B · 机械臂**

确认后，机械臂会伸出球拍并保持在颠球位置，不会主动击球。

```bash
bash tools/dm_ball.sh shadow arm scratch120
```

终端 B 显示 `[READY]` 后，让球从拍面中心正上方竖直落下。将观察到的反弹次数和高度与终端 B 的“估计反弹”和“平均顶点”对比。

按上面的顺序退出。如果数字与观察结果相差明显，或相机经常跟丢球，请停下来排查。只有操作者确认结果与观察相符，才能开始单球测试。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">2</span>
  <div className="rebot-step-content">

<h4>单球测试（trial）——让机械臂主动颠一颗球</h4>

**终端 A · 相机**

```bash
bash tools/dm_ball.sh trial camera
```

**终端 B · 机械臂**

第二次确认后，机械臂可能快速击球。等终端 B 显示 `[READY]` 后只放一颗球。

```bash
bash tools/dm_ball.sh trial arm scratch120
```

回合正常结束后，球拍会回到伸出的颠球位置。**此时电机仍在出力，请勿靠近，也不要放第二颗球。** 在终端 B 按 `q` 请求折回零位。确认机械臂停稳、电机停止出力后，在相机预览窗口按 `q`。确认跟踪、击球和折回都正常后，再进行连续测试。

  </div>
</section>

<section className="rebot-step-item" role="listitem">
  <span className="rebot-step-number" aria-hidden="true">3</span>
  <div className="rebot-step-content">

<h4>连续测试（continuous）——每次只放一颗球</h4>

**终端 A · 相机**

```bash
bash tools/dm_ball.sh continuous camera
```

**终端 B · 机械臂**

第二次确认后，机械臂可能快速击球。**连续模式不限球数和时长，正常结束需要操作者在终端 B 按 `q`。** 请全程把手放在急停按钮上，每次只练一小段，留意第 3 个关节（J3）是否发热。

```bash
bash tools/dm_ball.sh continuous arm scratch120
```

等终端 B 显示 `[READY]` 再放第一颗球。如果只是没接住球，机械臂会回到颠球位置，电机仍在出力。等下一回合的 `[READY]` 出现后再放一颗。结束时先停机械臂，确认停稳且电机停止出力后再停相机。

  </div>
</section>

</div>

### 故障排查

| 现象 | 优先检查 |
| --- | --- |
| 找不到或打不开 `/dev/ttyACM0` | 检查转接器和数据线。输入 `echo "$REBOT_ARM"` 应显示 `dm`。确认设备名和配置中的 `channel` 相同，账号有读写权限，其他程序已关闭串口。 |
| 画面里没有 `ID 1` | 确认打印的是上方 PDF，保留了白边，黑框完整、没有反光，画面里只有一张标记。 |
| 能看到标记，按空格却没保存 | 等绿色方框稳定并显示 `LOCKED`。如果一直没出现，检查手动引导程序是否正在发送关节角度。 |
| 相机程序启动失败 | 核对相机序列号、标定文件及其 SHA-256 校验值。若程序提示相机参数不符，请停下并核查设备和标定记录，不要跳过检查。 |
| 终端 B 一直显示 `[WAIT]` | 不要放球。若提示“启动区仍有目标”，检查拍面上没有球时相机是否误认出球。若提示“未稳定”，停止测试并检查终端显示的关节偏差和速度。 |
| 相机经常跟丢球 | 停止测试，检查光线和遮挡。可回看 `logs/camera/white_*/` 中的双目记录。 |
| 突然收不到关节数据 | 停止送球，按现场应急流程处理。机械臂可能下坠，不能指望它自动折回。只有通信恢复、检查通过且操作者确认 `HOME` 后，才可能折回。保留 `logs/bounce/` 中的 `*_live.bin` 和 `*_servo.npz` 供排查。 |

### 查阅项目文件

使用编程助手时，可让它先阅读项目的 [AGENTS.md](https://github.com/Yakamoz-27/rebot-b601-pingpong/blob/main/AGENTS.md)。

| 路径 | 内容 |
| --- | --- |
| `assets/b601_dm/` | DM 机械臂和球拍模型 |
| `deploy/policies/scratch120_20261220/` | 训练好的颠球模型和检查文件是否完整的清单 |
| `tools/dm_scratch/` | 训练和比较不同版本的颠球程序 |
| `tools/dm_ball.sh` | 相机、机械臂和离线报告入口 |
| `real/deploy_bounce.py` | 根据球的位置和速度控制球拍 |

这是 Yakamoz-27 的社区项目。代码采用 Apache-2.0 许可，打印文件采用 CERN-OHL-W-2.0 许可。
