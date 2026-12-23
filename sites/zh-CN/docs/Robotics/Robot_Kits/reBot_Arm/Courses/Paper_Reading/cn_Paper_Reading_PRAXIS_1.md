---
description: "精读 Praxis-1 的视频动作联合去噪、跨本体训练、闭环执行与实验，并说明 LeRobot 接入边界。"
title: "Praxis-1：视频模型怎样为机器人生成动作"
hide_title: true
keywords: ["技术报告精读", "Praxis-1", "世界动作模型", "视频预训练", "流匹配", "LeRobot"]
image: https://raw.githubusercontent.com/Seeed-Projects/reBot-DevArm/main/media/v1.0.png
slug: /robotics/paper_reading_praxis_1
displayed_sidebar: PaperReadingSidebar
translation:
  skip: [zh-CN]
sku: 100019336,100065783,100095532,100063143,100045679,100040187,114993666,114993667,114993668,101090144
last_update:
  date: 2026-12-01
  author: LiuJunJie
createdAt: '2026-12-01'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/cn/robotics/paper_reading_praxis_1/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: '预备知识：视频预测怎样参与控制', id: 'video-and-actions', level: 2 },
  { value: '摘要与阅读线索', id: 'reading-guide', level: 2 },
  { value: '核心方法：视频主干与动作专家联合去噪', id: 'architecture', level: 2 },
  { value: '视频主干如何利用过去', id: 'video-history', level: 3 },
  { value: '动作专家如何读取未来特征', id: 'action-expert', level: 3 },
  { value: '四阶段训练：从通用视频到具体本体', id: 'training', level: 2 },
  { value: '闭环执行：每次预测多长，何时重新观测', id: 'inference', level: 2 },
  { value: '实验：成功率、跨本体迁移与误差来源', id: 'experiments', level: 2 },
  { value: '区分三个评估设置', id: 'evaluation-settings', level: 3 },
  { value: '给动作专家看真实未来，误差还剩多少', id: 'oracle-video', level: 3 },
  { value: 'LeRobot 接入与复现范围', id: 'lerobot-integration', level: 2 },
  { value: '结论与适用边界', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-praxis-1-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · 技术报告精读</span>
  <h1 id="paper-reading-praxis-1-title">Praxis-1：视频模型怎样为机器人生成动作</h1>
  <p className="paper-reading-lead">Praxis-1: From Video Pretraining to Robot Control</p>
  <ul className="paper-reading-badges" aria-label="本篇内容">
    <li><a href="#architecture">视频与动作联合预测</a></li>
    <li><a href="#training">跨本体训练</a></li>
    <li><a href="#inference">闭环执行</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://runway.com/research/praxis-1-video-pretraining-to-robot-control" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">Runway</span><span>阅读技术报告</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="接入版本与关键参数">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/praxis" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · LeRobot Praxis-1 文档 ↗</a>

**LeRobot 关键参数**

- `--policy.path=runwayml/praxis-1-droid-lerobot` 选用已转换的单臂 DROID 检查点。默认采样用 2 步 Euler、flow shift 12.5、视频 CFG 4 和 1 个历史块。
- DROID 输入为外部相机、腕部相机和 7 维法兰位姿与夹爪状态。完整动作块为 24 步，执行频率为 15 Hz。
- YAM 有独立的双臂检查点。Base 权重需计算本体统计、初始化投影头并微调。

</aside>

桌上有两个外观相近的白杯，机械臂要把其中较小的一个倒扣在托盘上。它必须选对杯子，还要完成抓取、翻转和放置。如果模型预测的下一段画面里，夹爪已经伸向了大杯子，动作专家可能会准确执行错误的轨迹。**视频预测对控制的价值，取决于它是否描绘了符合指令、当前场景和机器人能力的未来。**

本文依据 Runway 于 2026 年 11 月发布的技术报告。实验结果沿用报告中的评测设置，接入说明以 2026 年 12 月 1 日核对的 LeRobot main 文档为准。

## 预备知识：视频预测怎样参与控制 {#video-and-actions}

世界动作模型（WAM）在学习控制的同时预测场景如何变化。在 Praxis-1 中，当前位姿、指令和真实相机帧提供条件，模型为同一段时间生成两种输出。视频分支预测未来图像的压缩表示，动作分支预测机器人可执行的位姿与夹爪命令。

以 15 Hz 为例，每隔约 67 ms 执行一行动作，24 行覆盖 1.6 秒。分块生成让模型一次规划一小段轨迹。执行后，相机实际拍到的画面进入下一次推理。技术报告第 5 节的闭环即以这种方式逐块更新。

## 摘要与阅读线索 {#reading-guide}

**报告要点。** Runway 从通用视频模型出发，先让它学习根据真实历史预测下一段具身视频，再加上动作专家和本体接口，联合学习视频与动作。作者用仿真、真机和迁移实验考查这条路线，又用真实未来视频替换预测视频，观察动作误差如何变化。

**批注。** 建议沿三条线读报告。第 2 节解释动作专家能看到哪些视频特征。第 3 至 5 节解释训练时怎样给历史、部署时怎样得到新历史。第 6、8 和 10 节分别回答任务是否完成、本体能否迁移，以及误差可能出在哪里。

## 核心方法：视频主干与动作专家联合去噪 {#architecture}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-01-architecture.png" alt="视频主干向视频解码器和动作专家提供特征，动作专家从八个编码层读取信息" width="1500" height="909" loading="lazy" />
  <figcaption><strong>视频主干与动作专家。</strong>截自 Runway 技术报告图 1。上方是视频分支，虚线连到动作专家的八个交叉注意力层。图中箭头表示前向信息流，训练时动作损失仍可沿这些连接更新主干。</figcaption>
</figure>

### 视频主干如何利用过去 {#video-history}

冻结的 Wan2.2 VAE 把相机画面转换为视频潜变量，冻结的 Qwen3.5-2B 编码任务指令。扩散 Transformer 的条件编码器读入这些信息，速度解码器为当前带噪视频块预测更新方向。视频主干约 269 亿参数，混合专家路由令每个 token 激活约 28 亿参数。权重仍需按完整主干加载，激活参数量主要描述每次计算使用的部分。

通用视频预训练允许整段视频彼此可见。转成机器人策略后，模型改用**块级因果注意力**。当前带噪块可以读取自身和之前的干净视频块，无法读取之后的块。这里的「干净」指未加入扩散噪声。训练用真实历史做教师强制，默认部署用上一执行块的真实相机帧做上下文。

### 动作专家如何读取未来特征 {#action-expert}

动作专家约 3.14 亿参数、16 层，交替使用自注意力和交叉注意力。八个交叉注意力层从不同深度的视频编码器读取历史及当前正在去噪的块。比如在倒扣杯子的任务里，模型会在同一轮处理杯子和夹爪的未来位置，以及将末端移过去的连续动作。动作专家读取的是中间特征，可以在视频与动作的联合采样中逐步细化两者。

训练用两个流匹配速度损失等权相加。视频和动作各自抽取噪声水平，彼此独立。部署时从噪声出发，用两次 Euler 更新共同推进两路预测。发布版 DROID 对视频使用文本 CFG 4、对动作使用 1，意思是直接加强的是视频分支对文字的响应，动作仍会经由视频特征受到影响。

## 四阶段训练：从通用视频到具体本体 {#training}

| 阶段 | 学习内容 | 怎样进入下一阶段 |
| --- | --- | --- |
| 通用视频预训练 | 从通用视频及其他生成任务中学习视觉和运动先验 | 将视频主干作为初始化 |
| 具身视频中训练 | 用第一视角人类视频、机器人视频等学习从历史预测下一块 | 将注意力改成块级因果，保留视频预测目标 |
| 视频与动作联合中训练 | 新增动作专家，本体各有位姿输入、动作输入和动作输出投影 | 共享主干与动作专家，约 30% 的训练任务仍为纯视频 |
| 目标本体微调 | 用目标机器人的图像和动作示范对齐控制方式 | DROID 实验继续优化视频与动作目标 |

Runway 报告的 DROID 微调使用约 277 小时的成功示范，训练 50,000 个优化步。RT-1 未出现在中训练数据中，作者仍使用 RT-1 自身的示范微调。图 6 比较同一中训练过程中取得的检查点，延长训练总体提升了随后在 RT-1 上的表现。第三、第四个点之间出现下降，因此不能把拟合虚线当成收益公式。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-06-rt1-training-scale.png" alt="五个中训练检查点微调后的 RT-1 SimplerEnv 成功率从 56.3% 波动上升到 80%" width="735" height="605" loading="lazy" />
  <figcaption><strong>中训练投入与 RT-1 迁移。</strong>截自 Runway 技术报告图 6。每个点均继续在 RT-1 上微调 30,000 步，四个任务共评估 864 次，误差条为 95% 置信区间。</figcaption>
</figure>

## 闭环执行：每次预测多长，何时重新观测 {#inference}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-07-inference-chunk.png" alt="每次调用使用真实观测上下文，预测下一段视频和动作，执行后再采集新的上下文" width="1500" height="450" loading="lazy" />
  <figcaption><strong>默认的逐块执行。</strong>截自 Runway 技术报告图 7。蓝色是已获得的相机画面，红紫色是待生成的视频与动作。下一次调用的蓝色块来自执行期间采集的画面。</figcaption>
</figure>

1. 收集当前位姿、指令和真实相机上下文，预测下一段视频与动作。
2. 默认执行完整动作块，同时持续采集相机帧。
3. 用执行期间的真实画面刷新上下文，生成下一块。每个上下文窗口的首块实际含 21 行命令，之后为 24 行。

报告第 5 节测得，单张 H100 上发布服务器的 DROID 默认模式每次调用 p50 为 **522 ms**；启用原生 RTC 和流式优化后为 **124 ms**。两项是服务器用时，机械臂控制频率仍由 15 Hz 的执行接口决定。RTC 将下一轮推理放到旧块仍在执行的时段，减少整块结束后的停顿。YAM 装袋实验的成功用时中位数由 **15.2 s** 降至 **9.1 s**，成功次数则由 **28/30** 变为 **24/30**。同一实验要同时看速度与成功率。

## 实验：成功率、跨本体迁移与误差来源 {#experiments}

### 区分三个评估设置 {#evaluation-settings}

| 评估 | 报告结果 | 应如何解读 |
| --- | --- | --- |
| RoboLab-120 仿真 | DROID 微调版 555/1,200，报告记为 46.2% | 120 个桌面任务，每项 10 次。结果对应报告发布时的评测 |
| Franka FR3 真机 | Praxis-1 88/100，FLUX 3 Action 80/100 | 同一套设备、十项单物体操作，每项 10 次 |
| RT-1 SimplerEnv | Praxis-1 80.0%，已发布 RT-1 为 52.4% | Praxis-1 用 RT-1 训练集微调后，在官方 visual matching 设置评估 |

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-10-real-robot-results.png" alt="十项 Franka 真机任务上 Praxis-1 与 FLUX 3 Action 的逐任务成功率" width="735" height="552" loading="lazy" />
  <figcaption><strong>Franka 真机对照。</strong>截自 Runway 技术报告图 10。每个任务只有 10 次试验，60% 与 70% 的差距在该任务中对应一次成功。</figcaption>
</figure>

报告还展示了 SO-101 的真机微调效果，使用约 1,070 小时的社区训练数据，输出五轴的关节偏移与夹爪控制。Runway 原生仓库提供 SO-101 检查点。该设置的动作空间与 LeRobot Praxis 的 DROID 笛卡尔接口不同，迁移时要按本体匹配检查点和执行端。

### 给动作专家看真实未来，误差还剩多少 {#oracle-video}

作者在 32 个留出的 DROID 窗口中测量预测末端位置与示范位置的距离。常规部署由模型自己预测视频与动作。Oracle 对照将真实未来视频加噪后交给模型，并让它生成动作。图 15 中，平均位置误差由 **5.71 cm** 降至 **1.14 cm**。这说明在该离线设置下，未来视频的质量会显著影响动作。

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-15-oracle-action-error.png" alt="真实未来视频条件下平均位置误差为 1.14 厘米，自行预测视频时为 5.71 厘米" width="930" height="637" loading="lazy" />
  <figcaption><strong>真实未来与预测未来的对照。</strong>截自 Runway 技术报告图 15。误差条为一个标准误。真实未来视频只用于离线对照，实际闭环由相机反馈提供已发生的画面。</figcaption>
</figure>

较小的位置误差仍需结合任务成功率解释。示范轨迹只是众多可行轨迹中的一条。反过来，视频里伸向了相似的错误物体，也可能导致低层控制平滑却完成了另一件事。

## LeRobot 接入与复现范围 {#lerobot-integration}

在 LeRobot 源码目录安装适配器依赖。DROID 官方评测环境使用一张 80 GB GPU，模型权重约 54 GB。运行前按官方文档核对 PyTorch、CUDA 和注意力后端。

```bash
pip install -e ".[praxis,dataset]"
```

| 入口 | 能做什么 | 接入前核对 |
| --- | --- | --- |
| `runwayml/praxis-1-droid-lerobot` | 已适配单臂 Franka 的推理，可作单臂微调起点 | 外部和腕部相机、DROID 坐标约定、15 Hz 时序 |
| `runwayml/praxis-1-yam-lerobot` | 已适配双臂 YAM 的推理 | 一路场景相机加两路腕部相机、左右臂顺序、双臂位姿 |
| `runwayml/praxis-1-base-lerobot` | 新单臂本体的微调起点 | 先用 `compute_norm_stats.py` 计算统计，再用 `init_heads.py` 创建本体接口 |

**模型维度与执行接口。** DROID 的 LeRobot 数据每步为 7 维绝对法兰目标（位置、欧拉角、夹爪）。模型内部每步为 10 维（相对位置、6D 旋转表示、夹爪）。处理器与策略负责坐标和表示转换。数据集若同时提供关节和笛卡尔字段，微调应将笛卡尔列映射到策略读入的状态和动作，同时映射两路相机。LeRobot 文档中的 DROID 训练流程还筛选具有有效指令、长度足够的 episode，以采样 93 帧连续窗口。

**每个控制周期都要传观测。** DROID 默认 `n_obs_steps=1`，策略仍会内部积累最近 25 帧。逐步执行时，每个 15 Hz 周期都要用对应观测调用 `select_action`，队列中已有动作时也一样。将 `n_action_steps` 调到 24 以下会改变上下文行为，适配器每次重新开始一个窗口。

**仿真与部署。** LeRobot 文档中的发布版 DROID 在 H100 的 `droid_guard` 对照中为 54/56。该环境来自外部 `praxis-sim`，与 RoboLab-120 是两套任务。要用 Runway 的原生评测入口，可以在其源码目录装好仿真依赖、下载原生 DROID 权重后运行：

```bash
MUJOCO_GL=egl python scripts/run_sim_eval.py \
  --suite droid_guard \
  --checkpoint checkpoints/praxis-1-droid \
  --out outputs/eval/droid_guard
```

LeRobot main 的 Praxis 适配器支持进程内推理，训练路径目前为单臂，通用远程策略服务还不支持 Praxis 所需的历史观测。报告的 RTC 与流式优化属于 Runway 原生服务，具体支持范围应以所用实现的文档为准。

## 结论与适用边界 {#takeaways}

Praxis-1 的核心是让动作专家读取视频世界模型正在形成的未来，同时在每块执行后用真实反馈修正上下文。报告给出了从通用视频迁移到目标本体的证据，也暴露了未来预测选错目标时的控制风险。评估时要区分离线位置误差、闭环任务成功率与服务延迟，尤其关注相似物体、模糊指令和需要自主推进的长任务。

</div>
