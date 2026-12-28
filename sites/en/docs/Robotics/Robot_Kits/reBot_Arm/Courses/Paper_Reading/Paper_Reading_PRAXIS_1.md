---
description: A deep dive into Praxis-1, joint video-action denoising, training across robots, closed-loop execution, and LeRobot integration.
title: 'Praxis-1: How a Video Model Generates Robot Actions'
hide_title: true
keywords:
  - Technical Report Deep-Dive
  - Praxis-1
  - World Action Model
  - Video Pretraining
  - Flow Matching
  - LeRobot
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
url: https://wiki.seeedstudio.com/robotics/paper_reading_praxis_1/
---

import '/src/css/paper-reading-style.css';

export const toc = [
  { value: 'Prerequisites: How Video Prediction Enters the Control Loop', id: 'video-and-actions', level: 2 },
  { value: 'Report Summary and Reading Guide', id: 'reading-guide', level: 2 },
  { value: 'Core Method: Joint Video and Action Denoising', id: 'architecture', level: 2 },
  { value: 'How the video backbone uses history', id: 'video-history', level: 3 },
  { value: 'How the action expert reads predicted video features', id: 'action-expert', level: 3 },
  { value: 'Four Training Stages, from General Video to a Target Robot', id: 'training', level: 2 },
  { value: 'Closed-Loop Execution and Chunk Timing', id: 'inference', level: 2 },
  { value: 'Experiments: Success, Transfer, and Sources of Error', id: 'experiments', level: 2 },
  { value: 'Three evaluation settings', id: 'evaluation-settings', level: 3 },
  { value: 'How much action error remains given the true future?', id: 'oracle-video', level: 3 },
  { value: 'LeRobot Integration and Reproduction Scope', id: 'lerobot-integration', level: 2 },
  { value: 'Takeaways and Limits', id: 'takeaways', level: 2 },
];

<div className="paper-reading-page">

<section className="paper-reading-intro" aria-labelledby="paper-reading-praxis-1-title">
  <span className="paper-reading-eyebrow">SEEED STUDIO · TECHNICAL REPORT DEEP-DIVE</span>
  <h1 id="paper-reading-praxis-1-title">Praxis-1: How a Video Model Generates Robot Actions</h1>
  <p className="paper-reading-lead">Praxis-1: From Video Pretraining to Robot Control</p>
  <ul className="paper-reading-badges" aria-label="Topics">
    <li><a href="#architecture">Joint video and action prediction</a></li>
    <li><a href="#training">Cross-embodiment training</a></li>
    <li><a href="#inference">Closed-loop execution</a></li>
  </ul>
  <a className="paper-reading-source-link" href="https://runway.com/research/praxis-1-video-pretraining-to-robot-control" target="_blank" rel="noopener noreferrer">
    <span className="paper-reading-source-tag">Runway</span><span>Read the technical report</span><span className="paper-reading-source-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<aside className="paper-reading-key-commands" aria-label="Integration and key settings">

<a className="paper-reading-hf-link" href="https://huggingface.co/docs/lerobot/main/en/praxis" target="_blank" rel="noopener noreferrer"><img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/huggingface-logo.svg" alt="" width="24" height="24" /> Hugging Face · LeRobot Praxis-1 docs ↗</a>

**Key LeRobot settings**

- `--policy.path=runwayml/praxis-1-droid-lerobot` selects the converted single-arm DROID checkpoint. Its default sampler uses two Euler steps, flow shift 12.5, video CFG 4, and one context chunk.
- The DROID policy reads an exterior camera, a wrist camera, and seven values for the flange pose and gripper. A full chunk contains 24 commands at 15 Hz.
- YAM has a separate bimanual checkpoint. Base weights need robot-specific statistics, newly initialized heads, and fine-tuning.

</aside>

Two similar white mugs sit on a table. A robot arm has to pick up the smaller one and place it upside down on a tray. If the predicted video already shows the gripper approaching the larger mug, the action expert may accurately execute the wrong motion. **Video prediction helps control when the predicted scene matches the instruction, the current observation, and the robot's capabilities.**

This article follows Runway’s November 2026 technical report. Experimental results use the report’s protocols; integration details follow LeRobot main, checked on December 1, 2026.

## Prerequisites: How Video Prediction Enters the Control Loop {#video-and-actions}

A world action model (WAM) learns to predict how a scene will change while learning to control a robot. In Praxis-1, images, the instruction, and the current pose condition both outputs. The video branch predicts a compressed representation of upcoming frames, and the action branch predicts commands for the robot pose and gripper over the same interval.

At 15 Hz one command covers about 67 ms, and 24 commands cover 1.6 seconds. Predicting a chunk gives the robot a short trajectory to execute. The camera frames captured while it moves become inputs to the next call. Section 5 of the report describes how these predictions form a closed loop.

## Report Summary and Reading Guide {#reading-guide}

**Report in brief.** Runway starts from a general video model, adapts it to predict embodied footage from observed history, then adds an action expert and robot-specific interfaces. The report evaluates video-action learning in simulation, on hardware, and across embodiments. An offline experiment replaces the model's future video with real future frames to examine how much this changes action error.

**Reading note.** Section 2 explains which features the action expert can read. Sections 3–5 show where its history comes from during training and execution. Sections 6, 8, and 10 address different questions about task success, transfer, and sources of error.

## Core Method: Joint Video and Action Denoising {#architecture}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-01-architecture.png" alt="The video backbone supplies features to its video decoder and to eight cross-attention layers in the action expert" width="1500" height="909" loading="lazy" />
  <figcaption><strong>Video backbone and action expert.</strong> Screenshot from Figure 1 of the Runway technical report. The dotted connections feed eight cross-attention layers. They show forward information flow, while training gradients from the action loss can still update the backbone through those connections.</figcaption>
</figure>

### How the video backbone uses history {#video-history}

A frozen Wan2.2 VAE encodes camera images into video latents. A frozen Qwen3.5-2B encoder represents the instruction. The diffusion transformer's condition encoder processes these inputs, and its velocity decoder predicts how to update the current noised video chunk. The backbone has about 26.9B parameters, and mixture-of-experts routing activates about 2.8B per token. The active count describes computation. Loading the checkpoint still requires the entire backbone.

In general video pretraining, frames can see each other across the clip. For robot control, attention becomes **chunk causal**. The current noised chunk can attend within itself and to earlier clean chunks. Here, clean means the history has no added diffusion noise. Training uses real earlier video through teacher forcing. Default deployment uses real frames from the previous execution chunk.

### How the action expert reads predicted video features {#action-expert}

The action expert has about 314M parameters and 16 layers that alternate self-attention and cross-attention. Eight cross-attention layers read different depths of the video encoder, including history and the current chunk being denoised. For example, the model can refine where the cup and gripper will appear while refining the numerical motion that takes the gripper there. The expert reads intermediate video features during joint sampling.

Training combines the two flow-matching velocity losses with equal weight. Video and action noise levels are sampled independently. During deployment, two Euler updates advance both predictions from noise. Released DROID settings use text CFG 4 for video and 1 for actions. Guidance directly strengthens the video's response to the instruction and can influence actions through the features they read.

## Four Training Stages, from General Video to a Target Robot {#training}

| Stage | Training focus | What carries forward |
| --- | --- | --- |
| General video pretraining | Learn visual and motion priors from video and other generation tasks | Initialized video backbone |
| Embodied video mid-training | Predict chunks from history in first-person human and robot footage | Chunk-causal attention and the video prediction objective |
| Joint video and action mid-training | Add the action expert and per-robot input and output projections | Shared backbone and action expert, with about 30% video-only training tasks |
| Target-robot fine-tuning | Use target demonstrations to match the control convention | Joint video and action objectives in the reported DROID recipe |

Runway's reported DROID fine-tune uses about 277 hours of successful demonstrations and 50,000 optimizer updates. RT-1 is held out of mid-training, and the authors then fine-tune on RT-1 demonstrations. Figure 6 compares checkpoints from the same mid-training run. More training tends to help the RT-1 fine-tunes, but the third and fourth points show that the improvement is not monotonic.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-06-rt1-training-scale.png" alt="RT-1 success varies across five middle-training checkpoints and rises overall from 56.3 percent to 80 percent" width="735" height="605" loading="lazy" />
  <figcaption><strong>Training compute and transfer to RT-1.</strong> Screenshot from Figure 6 of the Runway report. Each point uses a 30,000-step RT-1 fine-tune and 864 evaluations over four tasks. The bars are 95% confidence intervals.</figcaption>
</figure>

## Closed-Loop Execution and Chunk Timing {#inference}

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-07-inference-chunk.png" alt="Each call starts from real observations, predicts video and actions, and uses new camera feedback for the following call" width="1500" height="450" loading="lazy" />
  <figcaption><strong>Default execution, one chunk at a time.</strong> Screenshot from Figure 7 of the Runway report. Blue indicates real frames available as context. Magenta indicates the video and actions to predict. The blue block on the next call comes from frames captured during execution.</figcaption>
</figure>

1. Use the current pose, task, and real camera context to predict a new video and action chunk.
2. In the default mode, execute the full chunk while continuing to collect camera frames.
3. Refresh the context from the frames captured during execution. The first chunk in a context window has 21 real commands, and subsequent chunks have 24.

Section 5 reports a median DROID server time per call on one H100 of **522 ms** in default mode and **124 ms** with native RTC and streaming optimizations. Those are server timings. The robot consumes commands at 15 Hz. RTC overlaps the new prediction with the remaining actions of the current chunk, reducing idle time between blocks. In a YAM bagging task, the median time to success falls from **15.2 s** to **9.1 s**, while the success count changes from **28/30** to **24/30**. Both outcomes matter when choosing an execution mode.

## Experiments: Success, Transfer, and Sources of Error {#experiments}

### Three evaluation settings {#evaluation-settings}

| Evaluation | Result reported by Runway | How to read it |
| --- | --- | --- |
| RoboLab-120 simulation | DROID fine-tune 555/1,200, reported as 46.2% | 120 tabletop tasks with 10 trials each, using the report's evaluation snapshot |
| Franka FR3 hardware | Praxis-1 88/100, FLUX 3 Action 80/100 | Same rig and 10 trials on each of 10 single-item tasks |
| RT-1 in SimplerEnv | Praxis-1 80.0%, published RT-1 52.4% | Praxis-1 fine-tunes on RT-1 and is evaluated on the visual matching grid |

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-10-real-robot-results.png" alt="Per-task hardware success for Praxis-1 and FLUX 3 Action on ten Franka tasks" width="735" height="552" loading="lazy" />
  <figcaption><strong>Franka hardware comparison.</strong> Screenshot from Figure 10 of the Runway report. Each task has 10 attempts, so the difference between 60% and 70% on one task is one successful episode.</figcaption>
</figure>

The report also shows SO-101 hardware after fine-tuning on about 1,070 hours of community training data. It outputs five joint offsets and a gripper command. Runway's native repository provides an SO-101 checkpoint. That joint-space convention differs from the LeRobot Praxis DROID Cartesian interface, so the checkpoint and execution client must match the robot.

### How much action error remains given the true future? {#oracle-video}

The authors measure predicted end-effector position error on 32 held-out DROID windows. In the deployment condition, the model samples its own video and actions. In the oracle condition, it reads real future video at the sampler's noise level and samples actions. Figure 15 shows mean position error falling from **5.71 cm** to **1.14 cm**. Future video quality materially affects action prediction in this offline setup.

<figure className="paper-reading-figure">
  <img src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/paper_reading/praxis-1/fig-15-oracle-action-error.png" alt="Mean position error is 1.14 centimeters using the true future, compared with 5.71 centimeters from the model's predicted future" width="930" height="637" loading="lazy" />
  <figcaption><strong>Real future versus predicted future.</strong> Screenshot from Figure 15 of the Runway report. The error bars show one standard error. The real future is provided only for the offline comparison. Closed-loop execution uses cameras to observe events that have already occurred.</figcaption>
</figure>

Position error still has to be read alongside task success. The recorded demonstration is one possible solution. Conversely, a smooth trajectory can still fail when the predicted video has selected the wrong object.

## LeRobot Integration and Reproduction Scope {#lerobot-integration}

Install the policy dependencies in a LeRobot source checkout. The official DROID evaluation uses an 80 GB GPU, and the model weights take about 54 GB. Check the PyTorch and CUDA versions and the attention backend against the official guide.

```bash
pip install -e ".[praxis,dataset]"
```

| Checkpoint | Supported use | What to check |
| --- | --- | --- |
| `runwayml/praxis-1-droid-lerobot` | Single-arm Franka inference and a starting point for single-arm fine-tuning | Exterior and wrist cameras, DROID pose convention, 15 Hz timing |
| `runwayml/praxis-1-yam-lerobot` | Bimanual YAM inference | Scene camera and two wrist cameras, arm order, bimanual poses |
| `runwayml/praxis-1-base-lerobot` | Starting point for a new single-arm rig | Run `compute_norm_stats.py` for the statistics and `init_heads.py` to initialize the rig-specific heads |

**Model and command representations.** LeRobot DROID data carries seven values per absolute flange target: position, Euler angles, and gripper. The model uses ten internal action values: relative position, a 6D rotation representation, and gripper. The processors and policy handle the conversions. A fine-tune on a dataset with both joint and Cartesian columns must map the Cartesian features into the state and action keys and rename the camera keys as needed. The documented DROID recipe filters for valid instructions and samples 93 consecutive frames from sufficiently long episodes.

**Pass observations at every control tick.** The default DROID configuration uses `n_obs_steps=1` while the policy retains the last 25 observations internally. Call `select_action` with the current observation at every 15 Hz tick, including ticks with queued actions. Setting `n_action_steps` below 24 changes the context behavior by starting a fresh window for each chunk.

**Simulation and deployment.** The released DROID policy reaches 54/56 on H100 in the LeRobot documentation's `droid_guard` comparison. That suite uses the external `praxis-sim` environment and differs from RoboLab-120. To run the native evaluation, use the Runway checkout with its simulator dependencies and original DROID weights in place:

```bash
MUJOCO_GL=egl python scripts/run_sim_eval.py \
  --suite droid_guard \
  --checkpoint checkpoints/praxis-1-droid \
  --out outputs/eval/droid_guard
```

The LeRobot main adapter supports in-process inference and currently exposes single-arm training. The generic remote policy runner does not support the observation history required by Praxis. The RTC and streaming optimizations in the report refer to Runway's native server.

## Takeaways and Limits {#takeaways}

Praxis-1 lets an action expert read the future taking shape inside a video model, then refreshes its context with real feedback after each action chunk. The report shows transfer from general video learning to specific hardware, and it shows what happens when the video model picks the wrong target. Evaluate offline position error, closed-loop success, and server delay separately, with particular attention to similar objects, vague instructions, and long tasks that require tracking progress.

</div>
