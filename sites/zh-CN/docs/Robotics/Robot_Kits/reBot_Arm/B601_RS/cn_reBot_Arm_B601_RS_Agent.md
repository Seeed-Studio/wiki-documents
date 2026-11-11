---
description: 在 reBot Arm B601-RS 上运行 wrc_demo，完成 Mock 验证、视觉模型配置、顶部相机手眼标定和真机抓放，并了解 Agent 扩展方式。
image: https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png
title: B601-RS Agent Claw
keywords:
  - wrc_demo
  - reBot Arm B601-RS
  - 视觉夹取
  - 视觉语言模型
  - Qwen3-VL
  - YOLOE
  - 手眼标定
  - conda
  - 教程
slug: /wrc_demo_tutorial
last_update:
  date: 2026-11-06
  author: Seeed Studio
translation:
  skip: [[zh-CN]]
createdAt: '2026-06-15'
updatedAt: '2026-11-06'
url: https://wiki.seeedstudio.com/cn/wrc_demo_tutorial/
---

import '/src/css/rebot-wiki-style.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm B601-RS 具身 Agent 设计框架

<div align="center">
    <img width={800}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/RS5_56.png" alt="reBot Arm B601-RS" />
</div>

<div className="rebot-buy-button-group">
  <span className="rebot-buy-button-glow" aria-hidden="true"></span>
  <a className="rebot-buy-button" href="https://detail.tmall.com/item.htm?id=1057521963559" target="_blank" rel="noopener noreferrer">
    <span>点击立即获取</span>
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
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python 版本" />
  <img src="https://img.shields.io/badge/Platform-Ubuntu%2022.04+-orange.svg" alt="支持平台" />
  <img src="https://img.shields.io/badge/Camera-RGB--D-green.svg" alt="RGB-D 相机" />
  <img src="https://img.shields.io/badge/Brain-VLM-purple.svg" alt="视觉语言模型" />
</p>

<p align="center">
  <strong>自然语言指令 · 视觉抓取 · 手眼标定 · 本地与云端模型 · MCP 扩展</strong>
</p>

本教程介绍如何在 reBot Arm B601-RS 上运行 [wrc_demo](https://github.com/TheMoonAstronaut/wrc)。项目将自然语言指令转换为机械臂技能调用，通过深度相机定位物体，并使用 Pinocchio 求解机械臂位姿。你可以先用 Mock 验证软件环境，再连接实机完成标定与抓放。

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent3.PNG" alt="wrc_demo 在 reBot Arm B601-RS 上的视觉抓取演示" />
</p>

## 项目特点

- **分层决策**。常见指令走 Reflex 模板，匹配历史经验的指令走 Habit 路径，其余任务交给配置的模型规划。
- **从视觉定位到抓放**。YOLOE 负责开放词汇检测与实例分割，深度和手眼外参用于计算物体在机械臂基坐标系中的位置。
- **逐点检查与执行记录**。`SafetyHarness` 检查流式轨迹点。技能调用和关键帧写入运行目录，便于排查目标识别、规划和执行问题。
- **支持扩展**。项目提供技能运行时、MCP 网关和 Mock 后端，可以在连接硬件前调试任务编排。

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent2.PNG" alt="reBot Arm B601-RS 具身 Agent 演示" />
</p>

## 规格参数

| 项目 | 配置 |
| --- | --- |
| 机械臂 | reBot Arm B601-RS，6 自由度 + 夹爪，RobStride 总线 |
| 通信 | SocketCAN，默认 `can0`，比特率 1 Mbps |
| 顶部相机 | Orbbec Gemini 2、RealSense D435i 或 D405，固定安装，Eye-to-Hand |
| 检测器 | 默认 YOLOE-26s-seg，使用 MobileCLIP2-B 文本编码器 |
| 模型后端 | 本地 Qwen3-VL、Anthropic、OpenAI 兼容接口、MiniMax、Mock |
| 推荐环境 | Ubuntu 22.04、Python 3.10、Conda `wrc-demo` |
| 主机资源 | 建议至少 16 GB 内存和 10 GB 可用磁盘。本地 Qwen3-VL 示例以 8 GB 显存为参考，实际需求取决于模型和推理配置 |

## 材料清单（BOM）

| 部件 | 数量 | 用途 |
| --- | --- | --- |
| reBot Arm B601-RS（含夹爪） | 1 | 执行抓取与放置 |
| CAN 适配器及通信线缆 | 1 套 | 连接机械臂与主机 |
| 48 V 电源适配器 | 1 | 为机械臂供电 |
| Orbbec Gemini 2、RealSense D435i 或 D405、USB 3.0 线缆和固定支架 | 1 套 | 获取顶部视角的 RGB-D 数据 |
| ArUco 标定板 | 1 | 采集手眼标定数据 |
| Ubuntu 主机 | 1 | 运行检测、规划与控制 |

Mock 验证只需要主机和 Conda。真机操作前，请按 [B601-RS 快速入门](https://wiki.seeedstudio.com/cn/rebot_b601_rs_getting_started/) 完成组装、电机 ID 配置和零点初始化。将电源接至机械臂，CAN 适配器和相机分别接至主机。

## 选择推理方式

这里的推理方式指任务规划模型运行的位置。两条路线都在本机运行 YOLOE、读取深度相机并控制机械臂。

| 方式 | 适用主机 | 本机视觉检测 | 任务规划 |
| --- | --- | --- | --- |
| 1. 本地推理 | 有兼容 NVIDIA GPU 和驱动 | CUDA 版 PyTorch，`detector.device: cuda:0` | 本机 vLLM 加载 Qwen3-VL |
| 2. 云端推理 | 仅有 Intel CPU，且可访问云端 API | CPU 版 PyTorch，`detector.device: cpu` | 通过云端 API 调用所选模型 |

从下文的 PyTorch 安装开始，配置任务模型和启动演示时都会沿用同一个路线标签。相机 SDK、YOLOE 权重和手眼标定步骤两条路线共用。

## 环境配置

### 安装与验证

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### 步骤 1. 克隆项目并创建 Conda 环境

先安装 Git 和 [Miniforge](https://conda-forge.org/miniforge/) 或其他 Conda 发行版。以下命令从 `wrc` 仓库根目录执行。每次打开新终端时，请重新进入该目录并激活环境。

```bash
git clone https://github.com/TheMoonAstronaut/wrc.git
cd wrc
conda env create -f environment.yml
conda activate wrc-demo
python --version
command -v wrc-demo
```

预期 Python 版本为 3.10，且 `wrc-demo` 位于当前 Conda 环境中。仓库的 `environment.yml` 会安装项目及其依赖。接下来按所选路线明确安装并验证对应的 PyTorch 构建。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### 步骤 2. 按推理路线安装 PyTorch

以下沿用视觉抓取教程的版本组合。请在已激活的 `wrc-demo` 环境中选择一个标签。命令明确指定 CPU 或 CUDA 构建，也可用于替换同一版本的另一种构建。

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. 本地推理（NVIDIA GPU）">

先用 `nvidia-smi` 确认驱动能识别 GPU。以下以 CUDA 12.8 构建为例，请根据 GPU 和驱动选择兼容的版本。 [PyTorch 官方版本列表](https://pytorch.org/get-started/previous-versions/)

```bash
nvidia-smi
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cu128' 'torchvision==0.24.1+cu128' 'torchaudio==2.9.1+cu128' \
  --index-url https://download.pytorch.org/whl/cu128
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3, device='cuda'))"
```

确认版本后缀为 `+cu128`，CUDA 可用性为 `True`，并能输出 CUDA 张量。将 `configs/demo.yaml` 中现有 `detector` 下的 `device` 改为 `cuda:0`，保留其余字段。这一步验证的是 YOLOE 使用的 PyTorch，任务规划使用的 vLLM 在后续步骤中单独配置。

:::tip CUDA 动态库加载失败
如果导入 PyTorch 时提示缺少 `libcudart.so`，先确认驱动与 wheel 匹配，再按需安装项目提供的 Conda 激活钩子。

```bash
bash scripts/install_nvidia_libs_hook.sh
conda deactivate
conda activate wrc-demo
python -c "import torch; print(torch.cuda.is_available())"
```
:::

</TabItem>
<TabItem value="cloud" label="2. 云端推理（CPU + API）">

只有 Intel CPU 时，从 CPU wheel 索引安装 PyTorch。此路线可直接使用 CPU 运行 YOLOE。

```bash
PYTHONNOUSERSITE=1 python -m pip install \
  'torch==2.9.1+cpu' 'torchvision==0.24.1+cpu' 'torchaudio==2.9.1+cpu' \
  --index-url https://download.pytorch.org/whl/cpu
python -c "import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available()); print(torch.rand(2, 3))"
```

确认版本后缀为 `+cpu`，CUDA 构建显示 `None`，CUDA 可用性显示 `False`，且能输出 CPU 张量。将 `configs/demo.yaml` 中 `detector` 下的 `device` 保持为 `cpu`。如果之前选过本地路线，请将该值改回 `cpu`。

</TabItem>
</Tabs>

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### 步骤 3. 运行 Mock 验证

```bash
wrc-demo --camera mock --arm mock --llm mock \
  --task "go home" --no-view --no-serve
```

确认任务报告显示 `success: True`。此命令使用模拟相机、机械臂和模型，适合验证命令入口和任务链路。也可以运行仓库中的标定与配置测试。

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

#### 步骤 4. 为真机安装系统与相机依赖

从 `wrc` 仓库根目录执行本步骤。按实际接入的相机选择下面的标签。

<div className="rebot-step-flow rebot-step-flow--substeps">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.1</span>
<div className="rebot-step-content">

##### 4.1 安装共用系统依赖

```bash
sudo apt update
sudo apt install -y libusb-1.0-0-dev ffmpeg git can-utils
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">4.2</span>
<div className="rebot-step-content">

##### 4.2 按型号安装 SDK 并配置相机

在 `configs/demo.yaml` 中设置 `camera.profile`。手眼标定和实机抓取会读取同一个设置。

```yaml
camera:
  profile: orbbec_overhead
```

| 接入的相机 | `camera.profile` | 相机参数文件 |
| --- | --- | --- |
| Orbbec Gemini 2 | `orbbec_overhead` | `configs/cameras/orbbec_overhead.yaml` |
| RealSense D435i | `d435i` | `configs/cameras/d435i.yaml` |
| RealSense D405 | `d405` | `configs/cameras/d405.yaml` |

<Tabs groupId="rebot-agent-camera-sdk" defaultValue="orbbec">
<TabItem value="orbbec" label="Orbbec Gemini 2">

在 `wrc-demo` 环境中单独安装相机 SDK。随后按 [Orbbec SDK 的 Linux 环境说明](https://github.com/orbbec/pyorbbecsdk) 配置 udev 规则。

```bash
PYTHONNOUSERSITE=1 python -m pip install "pyorbbecsdk2>=2.1.1"
```

配置规则后重新插拔相机。

:::tip Orbbec SDK 安装失败
如果 pip 报 `resolution-too-deep`，请确认正在当前 Conda 环境中单独安装 SDK。也可参考 [Orbbec Python SDK](https://github.com/orbbec/pyorbbecsdk) 的源码安装说明。
:::

</TabItem>
<TabItem value="realsense" label="RealSense D435i / D405">

在 `wrc-demo` 环境中安装 `pyrealsense2`，通过 USB 3 连接相机。 [RealSense Python SDK](https://pypi.org/project/pyrealsense2/)

```bash
PYTHONNOUSERSITE=1 python -m pip install pyrealsense2
```

D405 的理想深度工作距离为 7–50 cm，D435i 为 0.3–3 m。换成 D405 时，先确认安装后相机到标定板和抓取目标的距离落在 D405 的工作范围内。D405 配置默认使用 848 × 480、15 FPS 的彩色和深度流。 [RealSense 规格对比](https://www.realsenseai.com/compare-depth-cameras/)

</TabItem>
</Tabs>

保存配置并安装对应 SDK 后，运行 `wrc-calib-top --list`。确认列表中出现所用相机的序列号，再继续手眼标定。

</div>
</section>
</div>

</div>
</section>
</div>

## 准备视觉模型

本地和云端路线都使用 YOLOE 在本机检测物体。项目默认使用 `models/yoloe-26s-seg.pt`，并通过 MobileCLIP2-B 编码类别名称。激活 `wrc-demo` 环境后，从仓库根目录运行以下命令。首次设置文本类别时，Ultralytics 会尝试联网安装 CLIP 分词器并下载 `mobileclip2_b.ts` 到当前目录。 [Ultralytics 安装说明](https://docs.ultralytics.com/models/yoloe#installation-and-requirements)

```bash
PYTHONNOUSERSITE=1 python -c "from ultralytics import YOLOE; model = YOLOE('models/yoloe-26s-seg.pt'); model.set_classes(['cube', 'box']); print('YOLOE weights and text encoder OK')"
```

看到 `YOLOE weights and text encoder OK` 后继续。该命令验证模型加载和文本类别设置，无需连接相机或机械臂。

:::tip 自动下载或安装失败
如果项目根目录缺少 `mobileclip2_b.ts`，可以从官方发布页直接下载成品。在仓库根目录执行以下命令。

```bash
wget -c https://github.com/ultralytics/assets/releases/download/v8.4.0/mobileclip2_b.ts
```

如果 `models/` 下已有该文件，可以用 `ln -sf models/mobileclip2_b.ts mobileclip2_b.ts` 建立链接。若报错提示缺少 `clip`，运行 `PYTHONNOUSERSITE=1 python -m pip install git+https://github.com/ultralytics/CLIP.git`。完成后重新运行上面的验证命令。
:::

## 配置任务模型

在 `configs/demo.yaml` 中修改 `llm.profile`，即可选择默认的任务规划后端。这里填的是 `configs/llm/` 中的文件名（去掉 `.yaml`）。例如：

`local_qwen3_vl` 的 `base_url` 是本机 vLLM 的 `http://127.0.0.1:8080/v1`，

默认配置 `kimi_code` 的 `base_url` 是云端的 `https://api.kimi.com/coding/v1`。

```yaml
llm:
  profile: kimi_code
```

- **临时切换后端**时，在 `wrc-demo` 命令中传入 `--llm`，例如 `--llm local_qwen3_vl`。该参数优先于 `demo.yaml`。省略它时，`wrc-demo` 使用 `llm.profile`。
- **更换同一服务的模型**时，修改对应 `configs/llm/` 配置文件里的 `model`。云端填写供应商的模型 ID，本地填写 vLLM 实际提供的模型名，可通过下文的 `/v1/models` 命令查看。

根据所选后端继续下面的路线。本地后端需要 vLLM 服务运行，后续的一键脚本可以自动启动服务。云端后端需要设置对应的 API 密钥，下面以直接运行 `wrc-demo` 为例。两条路线都在本机运行 YOLOE，检测器使用 `configs/demo.yaml` 中的 `detector.device`。

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. 本地推理（NVIDIA GPU）">

在 `wrc-demo` 环境和仓库根目录下下载 Qwen3-VL 权重，供本机 vLLM 服务加载。

```bash
hf download cyankiwi/Qwen3-VL-2B-Instruct-AWQ-4bit \
  --local-dir models/qwen3-vl-2b-awq-4bit
```

在另一个终端进入仓库根目录。安装 `uv` 后，创建独立的 vLLM 环境并安装依赖。已有这个环境时，可以直接使用。

```bash
uv venv ~/cosmos3-venv --python 3.13
source ~/cosmos3-venv/bin/activate
uv pip install --torch-backend=auto "vllm>=0.23.0" "transformers>=5.11.0"
```

完成权重下载和环境安装后，可以直接继续下文的实机一键启动。

:::tip 单独启动并检查 vLLM（可选）
如果要提前检查模型服务，或者计划直接用 `wrc-demo --llm local_qwen3_vl` 启动演示，请先运行以下命令。`--bg` 会把 vLLM 启动在后台。

```bash
bash scripts/start_cosmos3_server.sh --bg
bash scripts/start_cosmos3_server.sh --status
curl --fail --silent --show-error http://127.0.0.1:8080/v1/models
```

等待最后一条命令返回模型列表，再运行演示。如果 vLLM 已安装在其他位置，可通过 `VLLM_VENV_BIN` 指定该环境的 `bin` 目录。默认服务日志位于 `/tmp/vllm_cosmos3.log`。
:::

</TabItem>
<TabItem value="cloud" label="2. 云端推理（CPU + API）">

云端路线只需配置 API，可跳过本地 Qwen3-VL 权重和 vLLM 的安装。前一节的 YOLOE 权重和 MobileCLIP2-B 仍用于本机检测。

1. **选择配置。** 按所用服务选择下表中的 profile，并记下对应的密钥环境变量。

   | Profile | 配置文件 | 密钥环境变量 |
   | --- | --- | --- |
   | `anthropic` | `configs/llm/anthropic.yaml` | `ANTHROPIC_API_KEY` |
   | `openai` | `configs/llm/openai.yaml` | `OPENAI_API_KEY` |
   | `minimax` | `configs/llm/minimax.yaml` | `MINIMAX_API_KEY` |
   | `kimi_code`（默认） | `configs/llm/kimi_code.yaml` | `KIMI_CODE_API_KEY` |
   | `kimi`（Kimi 开放平台） | `configs/llm/kimi.yaml` | `MOONSHOT_API_KEY` |

   Kimi Code 配置使用中国站的 `https://api.kimi.com/coding/v1` 和 `kimi-for-coding`，根据本机 YOLOE 的检测结果做任务规划。请使用 Kimi Code 控制台签发的密钥。 [Kimi Code API 配置](https://www.kimi.com/code/docs/)

2. **设置密钥。** 在 WRC 仓库根目录运行下列命令，输入 Kimi Code API 密钥后按 Enter。输入内容不会显示。

   ```bash
   bash scripts/setup_kimi_code_key.sh
   ```

   脚本将密钥保存在仓库根目录的 `.kimi-code-api-key`。文件权限为 `600`，已加入 Git 忽略列表。以后打开新终端启动同一份 WRC 时会自动读取。更换密钥时再次运行同一条命令。使用表中的其他服务时，在运行演示的终端导出对应的密钥环境变量。

3. **用 Mock 验证。** 激活 `wrc-demo` 环境后执行下面的命令。换用其他服务时，将 `--llm kimi_code` 中的 `kimi_code` 替换成表中的 profile 名称。

   ```bash
   wrc-demo --camera mock --arm mock --llm kimi_code \
     --task "Survey the workspace and report the objects you find." --no-view --no-serve
   ```

   任务报告应显示 `path: llm` 和 `success: True`。`go home` 等常用指令会走 Reflex 路径，可用于检查启动流程。

</TabItem>
</Tabs>

## 手眼标定

Gemini 2、D435i 和 D405 共用以下标定流程。手眼标定建立相机到机械臂基坐标系的变换。换相机或改变安装位置后，请重新标定。已有 `wrc-demo` 环境如果缺少 SciPy，可运行 `python -m pip install scipy`。

### 标定流程

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### 步骤 1. 准备标定板并连接设备

按实际尺寸打印 [100 mm ArUco 标定板](https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/aruco100x100.pdf)，使用 `4x4_50` 字典、ID 0。测量打印后标记的实际边长，单位换算为米后填入 `--marker-size`。

<p align="center">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/rebot_agent/agent4.PNG" alt="顶部相机视野内的 ArUco 标定板摆放示意" />
</p>

确认主机识别到 CAN 接口。套件使用 PCAN-USB 时，如未识别，可先执行 `sudo modprobe peak_usb`。如果设备名是 `can1`，请同步调整命令和`sdk/config/rebotarm_rs.yaml` 中的 `channel`。

```bash
sudo ip link set can0 down 2>/dev/null
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can0 up
```

查看相机型号和序列号

```bash
wrc-calib-top --list
```

将下方占位符替换为列表中顶部相机的序列号。绑定命令会把序列号写入当前选中的相机配置文件。

```bash
wrc-calib-top --bind top --serial YOUR_CAMERA_SERIAL
```

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### 步骤 2. 采集样本并保存标定结果

`wrc-calib-top` 默认把结果写到所选相机配置的 `extrinsics.source`，抓取时会从同一位置读取。Gemini 2 默认写入 `data/calibration/hand_eye_top.local.json`，D435i 默认写入 `data/calibration/hand_eye_d435i.local.json`，D405 默认写入 `data/calibration/hand_eye_d405.local.json`。已有实测结果时，可在对应相机的 YAML 中将 `extrinsics.source` 指向该文件。

:::warning 机械臂运动
自动标定会移动机械臂。开始前确认零点、相机支架和标定板固定可靠，清空机械臂运动范围，并准备随时停止。手动采样前先确认机械臂可安全引导。
:::

<Tabs groupId="rebot-agent-calibration-mode" defaultValue="auto">
<TabItem value="auto" label="自动采样">

使用预设姿态自动采集样本。将示例中的 `0.10` 换成实测边长。

```bash
wrc-calib-top --marker-size 0.10 --n 30
```

</TabItem>
<TabItem value="manual" label="手动采样">

依次调整机械臂姿态。每次标记稳定可见时按 Enter 采样。将示例中的 `0.10` 换成实测边长。

```bash
wrc-calib-top --marker-size 0.10 --manual --n 30
```

</TabItem>
</Tabs>

</div>
</section>
</div>

## 运行视觉抓取演示

<div className="video-container">
  <iframe
    width="900"
    height="600"
    src="https://player.bilibili.com/player.html?bvid=BV1aWtz6MEKf&page=1&autoplay=0"
    title="从 VLM 推理到实时控制：reBot Arm B601-RS 具身 Agent 设计框架"
    frameBorder="0"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
</div>

### 启动与交互

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### 步骤 1. 启动实机演示

:::warning 实机启动和任务执行
启动前确认 CAN、相机和标定配置，保持工作区内无人和障碍物。先在安全姿态检查相机画面与目标识别结果，再执行抓取和放置。
:::

在仓库根目录运行。两种启动方式都会读取步骤 4.2 中设置的 `camera.profile`。

<Tabs groupId="rebot-agent-inference" defaultValue="local">
<TabItem value="local" label="1. 本地推理（NVIDIA GPU）">

下载权重并安装 vLLM 环境后，运行下方命令。`WRC_LLM=local_qwen3_vl` 会选定本地配置。一键脚本会检查本机 `8080` 端口的模型接口，服务已响应时直接复用，服务未运行时会在后台启动 vLLM，等待接口就绪后再启动演示。

```bash
conda activate wrc-demo
sudo -v
WRC_LLM=local_qwen3_vl bash scripts/start_all.sh --repl --real
```

</TabItem>
<TabItem value="cloud" label="2. 云端推理（CPU + API）">

在仓库根目录运行 `wrc-demo`。Kimi Code 会自动读取项目中保存的密钥。使用其他服务时，在启动终端导出对应密钥，再将 `kimi_code` 换成前面通过 Mock 验证的 profile。

```bash
conda activate wrc-demo
wrc-demo --arm rebot_rs \
  --llm kimi_code --interactive --no-view
```

</TabItem>
</Tabs>

**调整夹爪下探深度。**

如果夹爪闭合时只碰到物体上表面，在 `configs/demo.yaml` 的 `grasp` 下将 `insertion_depth_m` 的当前值增加 `0.005`（5 mm）。例如，当前值为 `0.02` 时，可先试 `0.025`。该参数沿抓取方向移动抓取点，单位为米。

保存后重启演示，检查夹爪的接触位置和桌面间隙。如果仍然偏高，每次增加 `0.002`–`0.003` m（2–3 mm）后再验证。

该参数用于基于分割掩膜和深度图的抓取规划。`pregrasp_offset_m` 设置预抓取点到抓取点的距离。若运行时使用 OBB 备用规划，则通过增大 `grasp.depth_fraction` 调整抓取点深度。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### 步骤 2. 观察结果并发送任务

终端出现 `task>` 后即可输入指令。若终端输出 `LIVESTREAM dashboard` 地址，可在浏览器中打开监控页面，查看相机画面和执行状态。

| 指令示例 | 操作 |
| --- | --- |
| `look around` | 查看当前识别到的物体 |
| `open the gripper` | 打开夹爪 |
| `pick up X and put in Y` | 抓取 X 并放到 Y，使用场景中可识别的名称 |
| `go home` | 回到原点 |

查看任务报告的 `success`、`path` 和 `summary`。如需追踪具体技能调用和执行帧，打开对应的 `runs/` 目录查看 `trace.jsonl` 和关键帧。

</div>
</section>
</div>

## 常见问题

| 现象 | 排查方式 |
| --- | --- |
| 找不到 `wrc-demo` 命令 | 激活 `wrc-demo` 环境，执行 `command -v wrc-demo`。仍无输出时检查创建环境时的 pip 安装日志。 |
| 找不到相机或序列号不匹配 | 重新插拔相机，检查 USB 连接和 udev 规则。执行 `wrc-calib-top --list`，核对标定结果与相机 profile 的序列号。 |
| ArUco 标记检测不稳定或残差偏大 | 核对打印尺寸、光照和标记清晰度，确认标记在采样姿态中可见，并增加有效样本。 |
| 能识别物体，但抓取点偏移或 IK 失败 | 检查实机外参、相机固定位置、深度画面和物体是否位于可达工作区。移动支架后重新标定。 |
| YOLOE 无法加载文本编码器 | 确认从仓库根目录启动，检查 `mobileclip2_b.ts` 文件或链接，再按「准备视觉模型」中的步骤验证文本类别设置。 |
| 云端模型初始化失败 | 核对对应 profile 的模型、服务地址和密钥配置。Kimi Code 可重新运行 `bash scripts/setup_kimi_code_key.sh` 更新密钥。其他服务需在启动终端检查对应的环境变量。 |
| 本地推理时 GPU 显存不足 | 可先将 YOLOE 的 `detector.device` 改为 `cpu`，为 vLLM 腾出显存，再检查 vLLM 日志和上下文配置。 |
| 云端路线提示 vLLM 启动失败 | 用云端标签中的 `wrc-demo --llm` 命令，并按所选 profile 的步骤设置 API 密钥。 |

## 自定义配置

### 添加模型 Profile

接入其他兼容 OpenAI Chat Completions 的服务时，将 `configs/llm/openai.yaml` 复制为新文件，保留 `type: openai_compat`，按供应商说明填写 API 根地址 `base_url`、模型 ID `model` 和密钥变量名 `env_key`。请选择支持工具调用的模型。只使用本机 YOLOE 检测结果时，将 `supports_vision` 设为 `false`。Anthropic 原生接口使用 `configs/llm/anthropic.yaml` 中的 `type: anthropic`，密钥由 `ANTHROPIC_API_KEY` 提供。

用 Mock 相机和机械臂验证新 profile。将 `custom` 替换为 YAML 文件名（去掉扩展名），使用需要模型处理的指令，并查看任务报告确认实际执行路径。

```bash
wrc-demo --camera mock --arm mock --llm custom \
  --task "Survey the workspace and report the objects you find." --no-view --no-serve
```

### 调整检测与抓放

- 在 `configs/demo.yaml` 的 `detect_classes` 中加入场景中的物体名称。用 `detector.conf` 调整置信度阈值，并同时检查漏检和误检。
- 在 `grasp` 中调整预抓取距离 `pregrasp_offset_m`、夹爪插入深度 `insertion_depth_m` 或释放高度 `release_height_m`。逐项调整并检查轨迹和落点。
- 若标定正确但存在稳定的平移偏差，可在对应相机 profile 的 `extrinsics.hand_eye_compensation_m` 下微调 `x`、`y`、`z`。单位为米。
- `safety` 定义 TCP 工作空间、桌面净空、关节余量和感知超时等检查。修改关节限制时，保持 IK 的 `limit_margin` 大于安全检查的 `joint_margin`，并先在 Mock 环境验证。

## 二次开发

### 添加技能

<div className="rebot-step-flow">
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">1</span>
<div className="rebot-step-content">

#### 步骤 1. 实现技能方法

在 `src/wrc_demo/skills/runtime.py` 的 `SkillRuntime` 中实现 `skill_<name>()`。在执行前校验输入，使用 `self.arm` 访问带安全检查的机械臂接口。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">2</span>
<div className="rebot-step-content">

#### 步骤 2. 注册工具规格

在 `TOOL_SPECS` 中定义工具名称、描述、参数类型和必填参数。经 `SkillRuntime.execute()` 分发的调用会进入 Trace。MCP 网关根据工具规格和网关过滤规则公开工具。

</div>
</section>
<section className="rebot-step-item">
  <span className="rebot-step-number" aria-hidden="true">3</span>
<div className="rebot-step-content">

#### 步骤 3. 标记会移动机械臂的技能

将会驱动机械臂的技能加入 `_MOTION_SKILLS`，让运行时在运动期间暂停世界模型的信念融合。常见文本指令可以在 `src/wrc_demo/agent/reflex.py` 中注册规则，直接分派到已注册技能。

</div>
</section>
</div>

### 扩展感知和抓取规划

- **检测器**。按 `src/wrc_demo/perception/detector.py` 的接口返回 `Detection` 列表，再在 `apps/demo.py` 的 `_make_detector()` 中接入。
- **抓取规划器**。在 `src/wrc_demo/grasping/` 中生成 `Grasp` 候选，并通过 `SkillRuntime._plan_grasps()` 接入现有的候选筛选、IK 和安全检查流程。

## 架构概览

| 模块 | 职责 |
| --- | --- |
| `apps/` | CLI、实时预览和 MCP 服务入口 |
| `agent/` | Reflex、Habit、LLM 编排和 Trace |
| `perception/`、`memory/` | 相机流、检测、物体定位和场景记忆 |
| `calibration/` | 基于 ArUco、相机内参和 Pinocchio 正运动学求解手眼外参 |
| `grasping/` | 生成并筛选抓取候选 |
| `skills/`、`control/`、`safety/` | 技能调度、运动学和逐轨迹点检查 |

相机以最新帧供检测使用。世界模型结合深度和外参维护物体位置。抓取规划器可从图像掩膜生成相机坐标系候选，也可使用基坐标系 OBB。当配置启用 GraspGen-X 且服务可用时，还会加入学习式候选。各路径生成统一的 `Grasp` 数据，经过夹爪宽度筛选、IK 与安全预检查后执行。

一次抓放任务会记录所走的决策路径、技能调用和关键帧。排查时，可用 `runs/` 中的 Trace 区分目标定位、候选筛选和运动执行阶段的问题。

## 参考资料

- [wrc_demo 源码和项目文档](https://github.com/TheMoonAstronaut/wrc)
- [reBot Arm B601-RS 快速入门](https://wiki.seeedstudio.com/cn/rebot_b601_rs_getting_started/)
- [reBot Arm B601-RS 视觉抓取演示](https://wiki.seeedstudio.com/cn/rebot_arm_b601_rs_grasping_demo/)
