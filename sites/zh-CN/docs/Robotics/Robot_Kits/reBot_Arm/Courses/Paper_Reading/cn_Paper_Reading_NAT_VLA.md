---
description: "精读 NAT VLA 的因果动作分词、多尺度量化、流式解码和实时分块，并对照 LeRobot main 的微调与部署入口。"
title: "NAT VLA：让机械臂在动作块生成完之前开始移动"
hide_title: true
keywords: ["论文精读", "NAT VLA", "动作分词", "流式推理", "实时分块", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_nat_vla
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/cn/robotics/paper_reading_nat_vla/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: '预备知识：动作步与动作 token', id: 'action-steps-and-tokens', level: 2 },
  { value: '摘要与阅读线索', id: 'abstract-and-reading-guide', level: 2 },
  { value: '核心方法：为连续动作学习可流式解码的表示', id: 'causal-action-tokenizer', level: 2 },
  { value: '32 步怎样变成 14 个 token', id: 'token-timeline', level: 3 },
  { value: '策略训练：分词器和 VLA 分别学什么', id: 'training', level: 2 },
  { value: '实时分块：用旧块的尾部接上新块', id: 'real-time-chunking', level: 2 },
  { value: '实验：成功率、首批动作延迟与切块跳变', id: 'experiments', level: 2 },
  { value: '分词器能否迁移到未见过的本体', id: 'held-out-embodiments', level: 3 },
  { value: '同一预训练方案下，NAT VLA 与 FAST+ VLA 有何差异', id: 'nat-vla-and-fast-vla', level: 3 },
  { value: '19 ms 对应什么，流匹配又带来什么', id: 'latency-and-flow-matching', level: 3 },
  { value: 'LeRobot 接入：从 LIBERO 验证到真机配置', id: 'lerobot-integration', level: 2 },
  { value: '结论与适用边界', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-nat_vla-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · 论文精读</span>
  <h1 id="paper-reading-nat_vla-title">NAT VLA：让机械臂在动作块生成完之前开始移动</h1>
  <p className="paper-reading-lead">NAT: Scaling Causal Neural Action Tokenizers Across Embodiments</p>
  <ul className="paper-reading-badges" aria-label="本篇内容">
    <li><a href="#causal-action-tokenizer">因果动作分词</a></li>
    <li><a href="#token-timeline">流式解码</a></li>
    <li><a href="#real-time-chunking">实时分块</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://arxiv.org/html/2611.28873v1" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">arXiv</span><span>阅读论文原文</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="接入版本与关键参数">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/nat_vla" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · LeRobot NAT VLA 文档 ↗</a>

**LeRobot 关键参数**

- `--policy.type=nat_vla` 默认从 `ahad-j/nat-vla-450m` 基座初始化。
- `--policy.setup` 描述机器人配置，`--policy.control_mode` 描述数据中的控制方式。
- 默认分词器的 `chunk_size=32`，`n_action_steps` 控制每轮实际消费的动作步数。
- 对默认分词器，token 前缀实时分块要求动作最多 7 维，可用前缀长度为 8、16、24 步。完整同步约束见接入章节。

</aside>

机械臂要把桌上的笔放进收纳盒。模型一次计划 32 步，开头几步让夹爪接近笔，后面的步骤才会抓取和抬升。**如果最先生成的信息已经足够决定接近动作，机械臂能不能先动起来，剩下的轨迹继续生成？**

本文按 Ahad Jawaid、Alexander Swerdlow 与 Yu Xiang 的 arXiv v1 解读。下文的实验数字沿用论文口径，工程参数以 LeRobot main 的接入文档为准。

## 预备知识：动作步与动作 token {#action-steps-and-tokens}

一次控制更新是一个动作步，通常包含多项数值，例如六个关节目标和一个夹爪目标。连续 $H$ 步组成一个 $H\times D$ 的动作块，其中 $D$ 是每步的动作维度。以 30 Hz 为例，32 步覆盖约 1.07 秒。

动作分词器把整段数值轨迹压缩成离散 token。视觉语言动作模型（VLA）根据相机画面、指令和本体状态预测 token，解码器再把它们还原成控制数值。一个 token 可以参与描述多个动作步，一个动作步也可能依赖多个 token。

[《FAST / π0-FAST 精读》](/cn/robotics/paper_reading_pi0_fast/)介绍了用频域表示压缩整段轨迹的方法，常规执行需要等到完整序列生成。NAT 让 token 的顺序跟随可解码动作的时间顺序，使策略能在块内尽早交付一段动作。

## 摘要与阅读线索 {#abstract-and-reading-guide}

**摘要意译。** 论文研究如何为不同机器人学习共享的动作表示。作者汇总约 4.9 万小时的多来源动作记录，用神经动作分词器 NAT 压缩轨迹。它的因果解码器支持从 token 前缀恢复早期动作。作者通过仿真和真机分别检验分词器的跨本体迁移、NAT VLA 的任务表现，以及首批动作的生成延迟。

**批注。** 读实验时先问训练的是哪一层。分词器学习如何表示数值轨迹，VLA 学习在当前任务和画面下应生成哪段轨迹。论文中的「未见本体」首先约束分词器的训练数据，而后续策略仍用目标基准的示范训练。

## 核心方法：为连续动作学习可流式解码的表示 {#causal-action-tokenizer}

NAT 沿用神经动作编解码器 NAC 的思路。编码器先把动作块压缩成一串连续潜变量，多尺度有限标量量化（MS-FSQ）再把潜变量转换为离散码。解码器读取量化后的潜变量，用线性输出层重建控制轨迹。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-01-nat-architecture.png" alt="NAT 编码、四层量化和解码流程，及因果编码器与解码器的网络结构" width="2151" height="714" loading="lazy" />
  <figcaption><strong>NAT 网络与 token 的生成顺序。</strong>截自 NAT 论文（arXiv:2611.28873v1）图 1，第 3 页。左下的编号给出四个时间潜变量所需 token 的生成顺序，右侧给出编解码器的层级结构。</figcaption>
</figure>

FSQ 先将每个投影通道限制到有限区间，再取整到预设档位。若两个通道分别有 3 档和 4 档，它们就能组合成 12 个码。多尺度量化从较粗时间尺度开始，把量化结果传播回对应的时间位置。下一尺度再编码尚未表达的残差，逐步补足局部运动细节。

论文用左填充卷积、前向 LSTM 构造因果编码器。解码器的卷积、注意力和归一化也限制时间依赖，使第 $t$ 个潜变量对应的输出只读取截至 $t$ 的量化潜变量。某个粗尺度 token 可以由相邻两个潜变量共享，因此生成第一个可执行片段前，要先等它依赖的各级 token 全部到齐。编码与量化结构见论文第 IV 节图 1。

### 32 步怎样变成 14 个 token {#token-timeline}

论文用于 VLA 的 **Universal NAT** 将每组 32 步压成 4 个时间潜变量，每个潜变量对应 8 步。最粗一层每两个潜变量共享一个 token，其余三层每个潜变量各用一个。顺序生成时，第二段和第四段可以复用早已生成的粗尺度 token。

<figure className="paper-reading-figure">

| 新生成的 token | 到齐后可新增的动作步 | 累计 token |
| --- | --- | --- |
| 1–4 | 第 1–8 步 | 4 |
| 5–7 | 第 9–16 步 | 7 |
| 8–11 | 第 17–24 步 | 11 |
| 12–14 | 第 25–32 步 | 14 |

  <figcaption>教学时间轴，按论文第 IV-B 节与附录 B 的 Universal NAT 配置整理。适用于一组最多 7 维动作。</figcaption>
</figure>

前 4 个 token 一到齐，解码器就能输出第 1–8 步。后续 token 会增加可用的动作步，已解出的前 8 步保持不变。第一个 token 到达时，解码器仍在等待首段所需的其他尺度。

跨本体时，动作维度按最多 7 维分组。论文在数据明确标记手臂时可按臂分组，最后不足 7 维的组补零，补入的维度不参与重建损失。以 14 维双臂为例，两组各生成 14 个 token，再按原动作布局合成 32 个双臂动作步。LeRobot 默认实现在多组动作时等待完整块，单组才支持动作片段流式交付。分组前还要确定关节顺序、单位和控制模式。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-02-action-dimensions.png" alt="将 17 维动作拆成三个最多 7 维的组，最后一组补零，再拼接各组的 token" width="928" height="486" loading="lazy" />
  <figcaption><strong>不同动作维度如何进入同一个分词器。</strong>截自 NAT 论文图 2，第 4 页。图中 17 个通道分成 7、7、3 三组，最后一组补齐到 7 维。</figcaption>
</figure>

## 策略训练：分词器和 VLA 分别学什么 {#training}

| 阶段 | 输入和目标 | 学到的能力 |
| --- | --- | --- |
| NAT 分词器训练 | 用均方误差重建归一化后的动作轨迹 | 从离散码恢复连续动作 |
| NAT VLA 机器人预训练 | 冻结 NAT，在 LFM2-VL-450M 上用动作 token 做自回归监督 | 从图像、语言和状态预测动作表示 |
| 目标数据微调 | 用目标任务与本体的示范继续训练 VLA | 将动作生成适配到目标控制接口 |

论文的动作语料库由 156 个数据集构成，覆盖真机、仿真、手持夹爪和人手运动。Universal NAT 用这套约 4.9 万小时的动作语料训练。VLA 预训练使用另一套约 1,843 小时的七机器人混合数据，其中包含 SO-100/101、双臂 YAM 和 DROID。两处数据规模对应不同阶段。见论文附录 A、B 和 F。

在 LeRobot 中，处理器把相机、任务文本、机器人配置、分箱状态和控制方式组织成提示。推理时模型逐个生成动作 token，冻结的 NAT 解码器生成归一化的连续动作，后处理器再按数据集统计恢复原单位。训练时直接使用示范动作编码出的 token 作为监督。

## 实时分块：用旧块的尾部接上新块 {#real-time-chunking}

流式解码缩短的是**当前块**从开始推理到首批动作可用的等待。实时分块（RTC）还要处理**相邻两个块**怎样衔接。举例来说，机器人当前计划执行 16 步，一旦走到第 9 步，就可以用新的相机画面开始生成后续轨迹。此时旧块的第 9–16 步正准备执行。

1. 将这 8 步放在新块的开头，尾部用最后一个动作补齐，再编码出对应的前 4 个 token。
2. 把前缀固定下来，用新的观测自回归生成后续 token。旧块仍负责执行这 8 步。
3. 切换时从新块前缀之后取动作，已经由旧块执行的部分只用作生成条件。LeRobot 同步模式下，这次生成覆盖 8 步重叠前缀和 16 步新动作，共 24 步。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-03-token-prefix-rtc.png" alt="灰色标记已执行部分，洋红色标记冻结的动作前缀，青色标记根据新观测继续生成的 token" width="1055" height="291" loading="lazy" />
  <figcaption><strong>固定前缀如何连接相邻两个动作块。</strong>截自 NAT 论文图 3，第 4 页。洋红色对应旧块仍待执行的动作，青色是策略读取新观测后续写的部分。</figcaption>
</figure>

前缀经压缩后近似重建旧动作，所以新块尾段是在延续一个近似的衔接条件。论文用归一化动作空间中的跨块动作差量衡量效果。附录表 XVII 的微调策略中，启用 RTC 后，切块差量从 **0.126** 降到 **0.065**，同块相邻动作差量为 **0.031**。这是动作差量的结果，成功率仍需按任务单独评估。参见论文图 3 与附录 F。

## 实验：成功率、首批动作延迟与切块跳变 {#experiments}

### 分词器能否迁移到未见过的本体 {#held-out-embodiments}

论文表 I 在分词器训练时排除评测机器人，并用各基准的示范训练下游策略。四个基准的平均成功率为 **47.0%（NAT）** 和 **43.4%（FAST）**。NAT 在 LIBERO-Long 和 RoboCasa 领先，Meta-World 由 FAST 领先，RoboMimic 由 OAT 领先。这组表使用标准配置 NAT，每组 28 个 token，论文中 VLA 采用每组 14 个 token 的 Universal NAT。

表 II 将 NAT 的分词器训练来源切换为仅人手动作，LIBERO-Long 的策略成功率由 **77.9%** 变为 **74.4%**。下游策略两组都用 LIBERO 示范训练。该对照检验人手运动能提供多少可迁移的动作表示经验。

### 同一预训练方案下，NAT VLA 与 FAST+ VLA 有何差异 {#nat-vla-and-fast-vla}

论文表 V 用 LFM2-VL-450M 作为共同骨干。以动作 token 执行时，四个仿真基准的均值为 **61.4%（NAT）** 和 **37.4%（FAST+）**。NAT 从原始 VLM 直接微调的均值为 **54.9%**，在这个配方中，机器人预训练带来 **6.5 个百分点**的提升。

真机表 VII 在 Trossen AI Solo 上比较折毛巾、打开秤、放笔和放葡萄四项任务，每项试验 10 次。NAT 平均 **55%**，FAST+ 平均 **35%**。放葡萄一项则是 NAT **20%**、FAST+ **70%**。这个单项结果提醒读者，较低的离线动作误差仍可能伴随接触阶段的执行偏差。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/nat-vla/fig-06-real-robot-tasks.png" alt="折毛巾、开秤、把笔放进盒子和把葡萄放上盘子四个任务的初始与目标画面" width="1071" height="499" loading="lazy" />
  <figcaption><strong>Trossen AI Solo 真机实验。</strong>截自 NAT 论文图 6，第 6 页。每组照片分别展示任务开始和达成目标时的场景。</figcaption>
</figure>

### 19 ms 对应什么，流匹配又带来什么 {#latency-and-flow-matching}

| 论文表 VI 的推理路径 | 首批动作可用 | 完整动作块可用 |
| --- | --- | --- |
| NAT token | 19.0 ms | 39.5 ms |
| FAST+ token | 97.5 ms | 97.5 ms |
| NAT VLA 的实验用流匹配专家 | 42.0 ms | 42.0 ms |

计时采用 RTX 4090、批大小 1 和 CUDA Graphs。NAT 的首批动作是 4 个 token 解出的前 8 步，完整块含 14 个 token。真机端到端响应还取决于相机采集、通信和控制周期。

同一篇论文的流匹配专家在四个仿真基准上为 NAT 获得 **73.6%** 平均成功率，而 token 路径为 **61.4%**。LIBERO 上两者的置信区间重叠，其他任务的差异更明显。流匹配实验另加了中训练并调整训练配方，比较的是两条完整路线。LeRobot 发布的 `nat_vla` 接口提供动作 token 路径。见论文第 V 节与 LeRobot 策略实现。

## LeRobot 接入：从 LIBERO 验证到真机配置 {#lerobot-integration}

以下以 LeRobot main 文档为准。先在 LeRobot 源码目录安装对应扩展，再用官方 LIBERO 示例验证数据读取、微调和评测链路。

```bash
pip install -e ".[nat_vla,training,libero]"

lerobot-train \
  --policy.type=nat_vla \
  --policy.setup="single franka robotic arm in libero" \
  --policy.control_mode="delta end-effector pose" \
  --policy.repo_id="${HF_USER}/nat_vla_libero" \
  --policy.push_to_hub=false \
  --dataset.repo_id=lerobot/libero \
  --batch_size=64 \
  --steps=50000 \
  --output_dir=outputs/nat_vla_libero

lerobot-eval \
  --policy.path=outputs/nat_vla_libero/checkpoints/last/pretrained_model \
  --env.type=libero \
  --env.task=libero_spatial
```

先将 `HF_USER` 设为自己的账号名。官方文档给出的 24 GB 显存方案使用 `--batch_size=16 --accelerator.gradient_accumulation.steps=4 --steps=200000`。有效批大小仍为 64，`--steps` 数的是小批次。上面的单套件仿真流程与论文四基准联合微调的协议不同。

| 接入点 | 核对内容 |
| --- | --- |
| 归一化 | 动作必须用 `min` / `max`，状态默认用 `q01` / `q99`。对齐数据集和检查点的统计。 |
| 初始化与导出 | `--policy.type=nat_vla` 从基座开始，`--policy.path` 加载已经保存的策略和处理器。 |
| 本体配置 | 对齐至少一路相机、状态字段、动作顺序和单位。换机器人时，按实际数据更新 `setup` 和 `control_mode`。 |
| 同步 RTC | 用默认分词器时，`n_action_steps=16`、`rtc_steps=8` 满足 `rtc_steps <= n_action_steps <= chunk_size - rtc_steps`，且动作维度须不超过 7。 |
| 异步及远程 RTC | 运行时从旧块剩余动作中取覆盖推理延迟的合法前缀。执行时域需要容纳此前缀。参见官方的 RTC 部署章节。 |

真机使用本体数据微调后的检查点。官方给出 SO-100 示例，迁移到 reBot 或 SO101 时还需核对相机键、数据集动作语义与机器人驱动实际接收的控制量。基座模型卡标注的权重许可为 LFM Open License v1.0，LeRobot 实现使用 Apache 2.0。

## 结论与适用边界 {#takeaways}

NAT 把动作表示设计成可以按时序交付的 token 前缀。证明流式解码有效的关键是首批动作延迟，证明实时分块改善衔接的关键是跨块动作差量，证明策略会完成任务的关键是真机或仿真成功率。三组指标各回答一个问题。

默认检查点以固定长度和固定 token 预算表示每组动作，流式交付及 token 前缀 RTC 受动作分组限制。复杂接触任务仍可能受动作精度和反馈频率影响。选用 NAT 时，可以在目标机器人上同时记录首批动作延迟、跨块动作差量和任务成功率。

</div>
