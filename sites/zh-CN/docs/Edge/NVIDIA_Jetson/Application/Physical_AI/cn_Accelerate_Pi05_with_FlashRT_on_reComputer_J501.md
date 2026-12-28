---
description: "探索 reComputer J501 上的 pi0.5 推理：上游 Orin 参考配置使用 FlashRT INT8 帧缓存达到约 12 Hz，本地 JetPack 7.2 上测得 BF16 达到 5.80 Hz，并与北京大学优化流水线进行比较。"
title: 在 reComputer J501 上使用 FlashRT 加速 pi0.5
keywords:
  - reComputer J501
  - Jetson AGX Orin
  - JetPack 7.2
  - FlashRT
  - pi0.5
  - Jetson-Pi
  - 具身智能
image: https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png
slug: /accelerate_pi05_flashrt_recomputer_j501
last_update:
  date: 12/14/2026
  author: Dayu
createdAt: '2026-12-12'
updatedAt: '2026-12-12'
---

# 在 reComputer J501 上使用 FlashRT 加速 π0.5

![在 reComputer J501 上使用 FlashRT 加速 pi0.5](https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png)

在机器人上运行视觉-语言-动作模型时，推理延迟是一项实际限制：每个新的动作块都必须在场景仍然有效时及时生成。本指南借助北京大学的 **Jetson-Pi 项目**，使用 **FlashRT** 作为推理引擎，在 **搭载 JetPack 7.2 的 reComputer J501 上部署 π0.5**。

本指南涵盖的最高吞吐量配置是**使用跨帧前缀缓存的 FlashRT INT8，上游 AGX Orin 参考配置每秒约调用模型 12 次**。与北京大学公布的 Orin 结果相比，其吞吐量约为**耗时 374.5 ms 的优化流水线的 4.49 倍**，或**较新的耗时 271.1 ms 的时间缓存/GEMM 调优结果的 3.25 倍**。这些比值比较的是分别报告的结果；缓存配置每隔一次调用会复用视觉信息。

本指南介绍两条互补路线：**上游参考配置中使用 `cache_frames=2` 的 INT8 约 12 Hz**，以及**在 AGX Orin 64GB / JetPack 7.2 上本地测得使用 `cache_frames=1` 的 BF16 达到 5.80 Hz**。后者使用修复后的任务权重，每次调用都重新生成视觉前缀，达到 **172.39 ms P50**。此前一次不使用跨帧复用的本地 INT8 运行达到 **126.8 ms P50**，即 **7.89 Hz**。12 Hz 模式尚未在此 JetPack 7.2 环境中复现；172.39 ms 描述的是经过验证的 BF16 运行配置，而非所引用的最快配置。

该部署适用于 **reComputer J501 Classic、Robotics 和 Mini 系列**，可选配 **Jetson AGX Orin 32GB 或 64GB** 模块。请选择适合机器人需求的外壳和接口；下文的实测结果针对 64GB 设备，并不能证明 32GB 型号具有相同的性能或足够的内存。

<div class="table-center">
  <table class="table-nobg">
    <thead>
      <tr class="table-trnobg">
        <th class="table-trnobg">reComputer Classic J501</th>
        <th class="table-trnobg">reComputer Robotics J501</th>
        <th class="table-trnobg">reComputer Mini J501</th>
      </tr>
    </thead>
    <tbody>
      <tr class="table-trnobg">
        <td class="table-trnobg"><img alt="reComputer Classic J501" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Robotics J501" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" style={{width:260, height:'auto'}} /></td>
        <td class="table-trnobg"><img alt="reComputer Mini J501" src="https://files.seeedstudio.com/wiki/recomputer_mini_j501_wifi_module_installation/reComputer-Mini-J501_WiFi_installation_picture_08.png" style={{width:260, height:'auto'}} /></td>
      </tr>
      <tr class="table-trnobg">
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>立即购买 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>立即购买 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>立即购买 🖱️</font></span></strong></a></div></td>
      </tr>
    </tbody>
  </table>
</div>

源代码、部署脚本、示例输入和基准测试记录可在 [Jetson-pi0.5_faster](https://github.com/jjjadand/Jetson-pi0.5_faster) 中获取。您可以在不连接机器人的情况下复现纯模型推理，然后使用可选的 reBot 适配器进行实体部署。

## 从 Jetson-Pi 到 FlashRT 流水线

[Jetson-Pi](https://github.com/PKU-SEC-Lab/Jetson-Pi) 现已重定向至 **EagleVLA**，它与其 [EagleVLA-Edge 运行时](https://github.com/PKU-SEC-Lab/EagleVLA-Edge)展示了机载 VLA 推理，以及计算图复用、GPU 常驻中间缓冲区和动作专家优化的价值。它们为本工作提供了参考项目和已公布的性能背景。

我们实测的实现使用 **FlashRT 面向 SM87 的原生 PyTorch/CUDA 前端**，直接加载转换后的 safetensors 检查点。EagleVLA-Edge 也提供可通过 FlashRT 调用的 GGUF 提供程序，但此处的基准测试使用原生前端。异步 EagleVLA 控制算法不属于本部署的同步动作块循环。

**BF16 路线——本地实测 5.80 Hz。** 每次调用都会处理当前图像并刷新视觉前缀。

![每次重新进行视觉编码的 FlashRT BF16 技术路线：本地实测 172.39 ms P50 和 5.80 Hz](https://files.seeedstudio.com/wiki/other/technical-route-5.8hz.png)

**INT8 帧缓存路线——上游参考配置约 12 Hz。** 完整调用与复用前一次视觉前缀的调用交替进行；该吞吐量尚未在本地 JetPack 7.2 环境中复现。

![跨帧复用视觉前缀的 FlashRT INT8 技术路线：上游参考配置约 12 Hz](https://files.seeedstudio.com/wiki/other/technical-route-12hz.png)

模型输入由两个 RGB 视角和一条语言指令组成。SigLIP 对前方和腕部图像进行编码，PaliGemma 构建视觉-语言前缀，动作专家执行十步流匹配以预测动作块。在演示的橙色货架任务中，每个动作块包含十个动作，控制机械臂的六个关节和一个夹爪。

FlashRT 通过专用 CUDA 内核、融合操作、持久化 GPU 缓冲区和 **CUDA Graph 重放**来降低开销。视觉-语言前缀在十个去噪步骤中复用。两条路线的区别在于模型调用之间的处理方式：**使用 `cache_frames=1` 的 BF16** 每次都根据当前图像重新计算前缀，而**使用 `cache_frames=2` 的 INT8** 则交替执行完整推理调用和使用前一次前缀的解码器调用。两者均保留 **27 个视觉层**、**`vision_pool_factor=1`** 和 **10 个去噪步骤**；缓存路线减少的是视觉编码的运行频率，而非其深度。

AGX Orin 使用 Ampere **SM87** 架构，不具备原生 FP8 Tensor Core。FlashRT 在该架构上提供 **BF16 和 INT8** 路线。BF16 是所提供任务适配器的默认选项，因为修复后的检查点已与原始模型进行比对。INT8 提供本指南中吞吐量更高的运行配置，包括约 12 Hz 的缓存模式。早期 INT8 测试使用当时的任务权重，显示出明显的动作偏差；使用修复后权重进行同等 INT8 验证的工作仍未完成。

检查点转换同样重要。所提供的转换器修复了注意力输出投影的 LoRA 合并：原始的两阶段操作会对各注意力头求和，因此需要使用 `W[n] + A[n] @ sum_m(B[m])`。逐头执行 `A[n] @ B[n]` 合并会丢失跨头贡献。修复受影响的 36 个投影后，在记录的输入和随机种子下，转换后的 HF FP32 与原始 JAX FP32 之间的最大动作差异降至 **0.001602°**。在记录的三个噪声随机种子下，FlashRT BF16 与原始 JAX BF16 的最大差异分别为 **0.299° / 0.406° / 0.615°**。这些检查证明了在相应输入上的转换一致性，而非任务成功率。

## 准备 J501 并运行推理

首先为您的 reComputer 选择正确的 [JetPack 镜像](/cn/flash/jetpack_to_selected_product/)。测试设备使用以下环境：

| 组件 | 已验证的配置 |
| --- | --- |
| 模块 | Jetson AGX Orin 64GB，SM87 |
| JetPack / Jetson Linux | 7.2-b187 / L4T 39.2.0 |
| 操作系统 / Python | Ubuntu 24.04.4 / Python 3.12.3 |
| 系统 CUDA 工具包 | 13.2.78 |
| PyTorch | 2.8.0，使用 CUDA 12.9 构建 |
| FlashRT | 修订版 `66df522c`，加上已发布的本地补丁 |
| CUTLASS | 4.4.2 |
| 电源模式 / CPU 调频策略 | MAXN / schedutil |

系统 CUDA 工具包和 PyTorch CUDA 版本特意分开列出。工作环境同时提供供 PyTorch 使用的 CUDA 12 运行时库和系统 CUDA 13 工具包。仓库中的环境脚本会配置它们的库路径。如果不设置这些路径而直接调用 Python 可执行文件，可能会出现缺少 `libcudart.so.12` 的错误。

克隆资源并准备固定版本的源代码树：

```bash
git clone --recurse-submodules https://github.com/jjjadand/Jetson-pi0.5_faster.git
cd Jetson-pi0.5_faster
bash scripts/prepare_source.sh
```

在已安装 Python 3.12 和 JetPack CUDA 工具包的 aarch64 系统上，准备环境：

```bash
sudo apt-get update
sudo apt-get install -y python3-venv python3-dev build-essential cmake git curl
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
python -m pip install -r environment/torch-requirement.txt
python -m pip install -r environment/runtime-requirements.txt
source scripts/env.sh

python -c 'import torch; print(torch.__version__, torch.version.cuda); print(torch.cuda.get_device_properties(0))'
bash scripts/build_orin.sh
```

PyTorch 依赖项指向公开的 aarch64 wheel 文件，其 SHA-256 与经过测试的安装版本完全一致。构建脚本选择 **`GPU_ARCH=87`**，使用 CUTLASS 4.4.2，并通过当前 Python 解释器构建 BF16 注意力内核。它还会从上游主机下载 PaliGemma 分词器。现有设备和运行环境已通过验证；本文未重新执行所有依赖项的完整全新安装。有关软件包清单和构建详情，请参阅仓库的[环境说明](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/environment.md)。

准备一个与 FlashRT 兼容的 π0.5 检查点目录，其中包含 `model.safetensors`、`config.json` 和匹配的 `norm_stats.json`。仓库包含修正后的 OpenPI LoRA 转换脚本和 Orange Rack 元数据。**约 13GB 的任务专用权重文件和原始训练数据集未包含在 GitHub 中**，因此要精确复现此任务的结果，需要获取这些任务权重。[模型准备指南](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/models.md)记录了它们的哈希值，并说明如何转换自己的兼容检查点。EagleVLA GGUF 文件不能直接传入此原生 safetensors 前端。

检查点准备就绪后，选择运行配置：以下命令使用保存的图像复现 **5.80 Hz BF16 方案**。**约 12 Hz 的 INT8/缓存方案**使用性能部分中的单独命令，并显式覆盖精度设置和指定 `--cache-frames 2`。使用以下命令启动保存图像基准测试：

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint
bash scripts/run_benchmark.sh
```

此命令使用随附的前置和腕部图像，对模型预热八次，测量十五次调用，并将各次延迟保存到 `results/local-benchmark.json`。它不会连接摄像头或 CAN 设备。基准测试显式设置了 **`chunk_size=10`**、**10 个去噪步骤**、**BF16**、**CUDA Graph** 和 **`cache_frames=1`**。这一点很重要，因为保留的转换元数据中默认设置为 50 个动作。比较其他模型的结果前，还应确保其提示词和状态约定以及动作时域一致。

![Orange Rack 任务实际保存的前置和腕部摄像头输入](https://files.seeedstudio.com/wiki/other/camera-inputs.png)

## 性能与最高吞吐量配置

以下运行配置均保持**两个摄像头视角、全部 27 个视觉层、池化因子为 1 以及 10 个去噪步骤**。它们的区别在于数值精度，以及是否在每次调用时刷新视觉前缀。

| 运行配置 | 延迟 | 模型调用吞吐量 | 数据依据 |
| --- | --- | --- | --- |
| **INT8 + 跨帧前缀复用，`cache_frames=2`** | **完整调用约 127 ms / 缓存调用约 39 ms** | **约 12 Hz** | 所列配置中吞吐量最高；FlashRT 上游 Orin 参考数据，并非本地 JetPack 7.2 复测结果 |
| INT8，每次调用均使用新前缀，`cache_frames=1` | P50 为 124 ms | 约 8 Hz | FlashRT 上游 Orin 参考数据 |
| INT8，每次调用均使用新前缀，`cache_frames=1` | **P50 为 126.8 ms / P95 为 136.5 ms** | **7.89 Hz**，即 P50 的倒数 | 本地历史记录，2026 年 11 月 9 日；使用当时的检查点、随机图像，预热 8 次 / 计时调用 15 次 |
| BF16，每次调用均使用新前缀，`cache_frames=1` | **P50 为 172.39 ms / P95 为 172.85 ms** | **5.80 Hz**，即 P50 的倒数 | 使用修复后的任务权重进行的本地复测，2026 年 12 月 14 日 |

**最快模式的工作原理。** INT8 W8A8 利用 Orin 的 SM87 Tensor Core 加速受支持的矩阵运算。当 `cache_frames=2` 时，一次调用计算视觉语言前缀，下一次调用则在运行动作解码器时复用该前缀。这节省了编码器的计算量，但第二次预测使用的是前一次完整调用的视觉信息。它并不意味着每秒能获得十二次新编码的摄像头观测。

固定版本的 [FlashRT Orin 部署指南](https://github.com/flashrt-project/FlashRT/blob/66df522cf0fb04a47972f4420e22651f592689c5/docs/deployment_orin.md)报告了 **12.2 Hz**。根据其中取整后的完整调用和缓存调用耗时计算，`2 × 1000 / (127 + 39) ≈ 12.05 Hz`，因此本文使用**约 12 Hz**。39 ms 指的是缓存调用，而非完整的新图像推理。该上游指南列出的测试环境为 JetPack 6.x / CUDA 12.6；本文尚未在本地 JetPack 7.2 环境中复现缓存结果。

**评估最高吞吐量模式。** 按上述说明构建资源仓库后，无需连接机器人即可运行上游独立基准测试。将 `CHECKPOINT` 设置为兼容模型，然后显式覆盖 `scripts/env.sh` 中的 BF16 默认设置：

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint

export FVK_PI05_RTX_FORCE_BF16=0
export FVK_PI05_RTX_FORCE_INT8=1
export FVK_PI05_RTX_INT8_ENCODER_ONLY=0
export FVK_PI05_RTX_INT8_DECODER_ONLY=0

python work/FlashRT/examples/orin/bench_pi05.py \
  --checkpoint "$CHECKPOINT" \
  --num-views 2 --pool 1 --layers 27 --steps 10 \
  --cache-frames 2 --warmup 8 --reps 100
```

CUDA Graph 默认启用。此上游脚本使用合成图像和其前端的默认动作块大小；它与显式设置 `chunk_size=10` 的保存图像测试程序是两个独立的基准测试。解读结果前，请检查输出的动作形状，并确保其与检查点预期的动作时域一致。使用 `--cache-frames 1` 可运行对应的 INT8 测试，使每次调用都使用新前缀。再次运行 `source scripts/env.sh` 可恢复仓库的 BF16 默认设置。

对于交替进行的完整调用和缓存调用，应以**计时调用次数除以总耗时**来衡量总体吞吐量。上游脚本输出的是 P50 倒数频率，对于这种双模式延迟分布，它并不是可靠的总体吞吐量指标。此外，在记录的适配器中，每次推理前调用 `set_prompt()` 都会重置前缀缓存计数器，因此仅更改其 `cache_frames` 设置，并不能自动在机器人循环中复现独立测试的缓存收益。

**精度与任务验证。** 历史 INT8 测试使用当时的 Orange Rack 权重，与参考模型相比，动作最大差异约为 **26.9°–39.6°**。修复后的检查点尚未经过同等的 INT8 一致性检查。上游缓存路径的余弦相似度得分 0.991 仅适用于其自身的测试序列，不能证明其在本任务中的正确性。BF16 仍是本任务经过数值验证的部署方案；INT8 和跨帧复用属于性能配置，在实际执行前应使用匹配的参考动作和具有代表性的场景进行评估。

**FlashRT 三种运行配置的吞吐量。** 以下比较包含缓存 INT8 参考数据、历史无缓存 INT8 数据和最新 BF16 复测数据，以及 PKU 的基础和优化流水线。对于单模式测量，Hz 是 P50 延迟的倒数；对于交替缓存模式，Hz 是报告的总体模型调用速率。

![Orin 策略吞吐量比较，包括约 12 Hz 的缓存 INT8、7.89 Hz 的历史 INT8、实测 5.80 Hz 的 BF16 以及 PKU 优化基线](https://files.seeedstudio.com/wiki/other/latency-comparison.png)

| Orin 实现 | 计时依据 | 模型调用次数/秒 | 数据来源 |
| --- | --- | ---: | --- |
| 基础 π0.5 | P50 为 1420.8 ms | 0.70 | PKU EagleVLA-Edge 发布的参考数据 |
| 图复用、GPU 缓冲区/KV 和循环展开 | P50 为 374.5 ms | 2.67 | PKU 表格中较早的优化阶段 |
| 进一步优化时间缓存和 GEMM | P50 为 271.1 ms | 3.69 | 更新后的 PKU 结果，核查于 2026 年 12 月 14 日 |
| FlashRT BF16，新前缀，修复后的任务权重 | P50 为 172.39 ms | **5.80** | 本地复测，2026 年 12 月 14 日 |
| FlashRT INT8，新前缀，当时的权重 | P50 为 126.8 ms | **7.89** | 本地历史测试，2026 年 11 月 9 日 |
| **FlashRT INT8，交替进行完整调用和缓存调用** | **约 127 / 39 ms；每次调用摊销约 83 ms** | **约 12** | **FlashRT 上游 Orin 参考数据；并非本地 JetPack 7.2 复测结果** |

**与 PKU 优化流水线的比较。** 在约 12 Hz 时，缓存 INT8 的速率是 PKU **374.5 ms** 图/缓冲区/KV/循环展开实现的 P50 倒数速率的 **4.49 倍**，是其较新的 **271.1 ms** 时间缓存/GEMM 调优实现的 **3.25 倍**。**17.05 倍**的比值仅适用于 PKU 的 **1420.8 ms 基础实现**。这并非相对于 Physical Intelligence 官方 OpenPI Orin 基准测试的实测加速比。

| PKU Orin 基线 | 基线速率，即 P50 的倒数 | 本地 BF16 5.80 Hz / 基线 | 上游缓存 INT8 约 12 Hz / 基线 |
| --- | ---: | ---: | ---: |
| 基础实现，1420.8 ms | 0.70 Hz | 8.24 倍 | **17.05 倍** |
| 优化流水线，374.5 ms | 2.67 Hz | 2.17 倍 | **4.49 倍** |
| 进一步优化时间缓存/GEMM，271.1 ms | 3.69 Hz | 1.57 倍 | **3.25 倍** |

比值计算使用未取整的基线速率，并将缓存模式按 12 Hz 计算。不同来源的检查点、动作时域、运行时版本、系统配置和功耗条件并未保持一致。尤其需要注意，**83 ms 是两种不同调用类型的摊销时间，而非新帧的 P50 延迟**。外部基线数值来自 [PKU 运行时的性能表](https://github.com/PKU-SEC-Lab/EagleVLA-Edge#performance-on-rtx-4090-jetson-orin-and-thor)。

**如何解读耗时图。** 下方左图包含十五个实际的本地 BF16 样本。右图使用 FlashRT 发布的取整耗时展示一个完整调用/缓存调用周期：**两次预测耗时 127 ms + 39 ms = 166 ms**，在重复周期中相当于**约 12 Hz**。这是一张耗时示意图，而非本地实测的 INT8 轨迹。目前尚无可供绘制的本地缓存模式样本序列或 P95 数据。

![时延概况：15 个实际本地 BF16 样本的速率为 5.80 Hz，旁边展示上游 INT8 完整/缓存交替周期，速率约为 12 Hz](https://files.seeedstudio.com/wiki/other/latency-samples.png)

本地 BF16 测试于 **2026 年 12 月 14 日**使用修复后的 Orange Rack 检查点和上述保存的输入对进行。测试在初始化和预热后测量模型推理的实际耗时，包括将返回的动作具体化所需的时间。

| 时延详情 | 本地 BF16，每次使用新前缀 | 上游 INT8，交替复用前缀 |
| --- | --- | --- |
| 单次调用延迟 | **P50 为 172.39 ms / P95 为 172.85 ms** | **完整调用约 127 ms / 缓存调用约 39 ms**；无本地 P50/P95 数据 |
| 速率 | **5.80 Hz**，为本地 P50 的倒数 | **约 12 Hz**，模型调用的总体速率 |
| 视觉前缀刷新 | 每次调用均刷新 | 每隔一次调用刷新；每秒调用 12 次时约每秒刷新 6 次 |
| 测量记录 | 预热 8 次 / 测量 15 次调用；最短 172.20 ms | 上游汇总数据；无本地缓存时延序列 |
| 输出时域 | 明确为 **10 × 7 个动作** | 上游前端默认值；比较前请检查形状 |

[BF16 原始样本](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/bf16_20261214.json)和[较早的 BF16 结果](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/fixed_benchmark_20261114.json)保存在资源仓库中。较早一次使用修复后权重的运行记录了 192.42 ms 的 P50；与最新运行的 172.39 ms 之间的差异不能归因于某一项优化。

这些模型时延数据不包括摄像头采集、CAN 通信、动作执行和模型启动。**5.80 Hz 和约 12 Hz 都不是电机指令速率或摄像头帧率。**每次模型调用都会生成一个动作块，由控制器随时间逐步执行；缓存方案还会在交替调用时复用上一次的视觉前缀。一次历史机器人运行在 20.04 秒内发送了 292 个动作，约为 14.57 Hz，尽管其动作块执行频率设置为 20 Hz。这些记录未测量每个动作的能耗或任务成功率，15 个本地样本也不足以反映罕见的尾部延迟。

## 将策略连接到机器人

随附的 Orange Rack 适配器演示了使用 **BF16、每次使用新前缀的方案**集成 reBot B601-RS。约 12 Hz 的 INT8 缓存基准测试属于另一种运行配置：记录中的机器人循环在每次迭代时都会通过 `set_prompt()` 重置缓存，因此该基准速率并非已验证的物理闭环运行结果。实时前置和腕部 RGB 图像帧会被预处理为模型的输入尺寸；控制器读取实际关节角度，预测一个动作块，按照训练时的约定对其解码，并通过 CAN 使用 MIT 电机 SDK 发送目标值。

对于此检查点，模型的前六个输出是相对于**推理时采集的实际编码器姿态**的指令空间增量，而夹爪输出是绝对值。动作块中的每个动作都以同一个固定姿态为基准。如果将每个增量加到已经更新的关节姿态上，就会累积出非预期的运动。该策略使用仅包含任务描述的文本提示进行训练，因此部署时不会注入训练期间不存在的状态令牌。

安装可选的机器人依赖项并检查摄像头/CAN 配置后，使用仓库中的只读预检：

```bash
python -m pip install motorbridge==0.5.6 PyYAML
export CHECKPOINT=/path/to/hf_orange_rack_640_fresh_20261102_lora_headfix_20261114
export REBOT_CONFIG="$PWD/robot/rebot_control/config/rebotarm_rs.yaml"
export FRONT_DEVICE=/dev/video0
export WRIST_DEVICE=/dev/video2
bash scripts/run_preflight.sh
```

预检会读取摄像头和编码器数据，检查第一个预测动作块并保存诊断输出，不会启用电机或发送运动目标。完整适配器保留了启动检查和明确的运动确认步骤。记录的统计动作范围仅适用于特定任务，不能替代轨迹碰撞检查；第一个动作块通过检查也不代表任务一定成功。从推理转向实际执行之前，请遵循[机器人集成说明](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/robot-integration.md)。

该项目基于 [Physical Intelligence 的 OpenPI](https://github.com/Physical-Intelligence/openpi)、[PKU Jetson-Pi / EagleVLA](https://github.com/PKU-SEC-Lab/EagleVLA)、[EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) 和 [FlashRT](https://github.com/flashrt-project/FlashRT) 构建。[资源仓库](https://github.com/jjjadand/Jetson-pi0.5_faster)保留了部署的源代码版本、本地更改、转换检查和时延记录，以便独立检查结果的各个部分。

## 技术支持与产品讨论

感谢您选择我们的产品！我们提供多个支持渠道，供您提问、讨论和报告问题。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
