---
description: 'Explore pi0.5 inference on reComputer J501: about 12 Hz with FlashRT INT8 frame caching in the upstream Orin reference, alongside 5.80 Hz BF16 measured locally on JetPack 7.2 and comparisons with PKU optimized pipelines.'
title: Accelerate pi0.5 with FlashRT on reComputer J501
keywords:
  - reComputer J501
  - Jetson AGX Orin
  - JetPack 7.2
  - FlashRT
  - pi0.5
  - Jetson-Pi
  - Physical AI
image: https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png
slug: /accelerate_pi05_flashrt_recomputer_j501
last_update:
  date: 12/14/2026
  author: Dayu
createdAt: '2026-12-12'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/accelerate_pi05_flashrt_recomputer_j501/
---

# Accelerate π0.5 with FlashRT on reComputer J501

![Faster pi0.5 on reComputer J501 with FlashRT](https://files.seeedstudio.com/wiki/other/faster-pi-0.5-cover.png)

Running a vision-language-action model on the robot makes inference latency a practical constraint: every new action chunk has to arrive while the scene is still relevant. This guide deploys **π0.5 on reComputer J501 with JetPack 7.2**, drawing on Peking University's **Jetson-Pi project** and using **FlashRT** as the inference engine.

The highest-throughput configuration covered here is **FlashRT INT8 with cross-frame prefix caching, at approximately 12 model calls per second** in the upstream AGX Orin reference. Against PKU's published Orin results, that is about **4.49× the throughput of its 374.5 ms optimized pipeline**, or **3.25× its newer 271.1 ms time-cache/GEMM-tuned result**. These ratios compare separately reported results; the cached configuration reuses visual information on alternate calls.

The guide covers two complementary routes: **approximately 12 Hz INT8 with `cache_frames=2` from the upstream reference**, and **5.80 Hz BF16 with `cache_frames=1` measured locally on AGX Orin 64GB / JetPack 7.2**. The latter achieves **172.39 ms P50** with repaired task weights and a fresh visual prefix every call. A historical local INT8 run without cross-frame reuse achieved **126.8 ms P50**, or **7.89 Hz**. The 12 Hz mode has not yet been reproduced on this JetPack 7.2 setup; 172.39 ms describes the validated BF16 operating point rather than the fastest cited configuration.

The deployment targets the **reComputer J501 Classic, Robotics and Mini families**, available with **Jetson AGX Orin 32GB or 64GB** modules. Choose the enclosure and interfaces that fit your robot; the measured results below cover the 64GB device, and do not establish the same performance or memory fit on the 32GB models.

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
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Buy One 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Buy One 🖱️</font></span></strong></a></div></td>
        <td class="table-trnobg"><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J5012-with-GMSL-Extension-p-6878.html" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={'4'}>Buy One 🖱️</font></span></strong></a></div></td>
      </tr>
    </tbody>
  </table>
</div>

The source, deployment scripts, sample inputs and benchmark records are available in [Jetson-pi0.5_faster](https://github.com/jjjadand/Jetson-pi0.5_faster). You can reproduce model-only inference without connecting a robot, then use the optional reBot adapter for a physical deployment.

## From Jetson-Pi to a FlashRT pipeline

[Jetson-Pi](https://github.com/PKU-SEC-Lab/Jetson-Pi), now redirected to **EagleVLA**, and its [EagleVLA-Edge runtime](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) demonstrate onboard VLA inference and the value of graph reuse, GPU-resident intermediate buffers and action-expert optimization. They provide the reference project and published performance context for this work.

Our measured implementation uses **FlashRT's native PyTorch/CUDA frontend for SM87**, loading a converted safetensors checkpoint directly. EagleVLA-Edge also offers a GGUF provider that can be called through FlashRT, but the benchmark here uses the native frontend. The asynchronous EagleVLA control algorithm is not part of this deployment's synchronous action-chunk loop.

**BF16 route — 5.80 Hz measured locally.** Each call processes the current images and refreshes the visual prefix.

![FlashRT BF16 technical route with fresh visual encoding: 172.39 ms P50 and 5.80 Hz measured locally](https://files.seeedstudio.com/wiki/other/technical-route-5.8hz.png)

**INT8 frame-cache route — approximately 12 Hz upstream reference.** Full calls alternate with calls that reuse the preceding visual prefix; this throughput has not been reproduced locally on JetPack 7.2.

![FlashRT INT8 technical route with cross-frame visual-prefix reuse: approximately 12 Hz upstream reference](https://files.seeedstudio.com/wiki/other/technical-route-12hz.png)

Two RGB views and a language instruction form the model input. SigLIP encodes the front and wrist images, PaliGemma builds the visual-language prefix, and the action expert performs ten flow-matching steps to predict an action chunk. In the demonstrated Orange Rack task, each chunk contains ten actions for six arm joints and one gripper.

FlashRT reduces overhead with specialized CUDA kernels, fused operations, persistent GPU buffers and **CUDA Graph replay**. The visual-language prefix is reused during the ten denoising steps. The two routes differ in what happens between model calls: **BF16 with `cache_frames=1`** recomputes that prefix from current images every time, while **INT8 with `cache_frames=2`** alternates a full inference call with a decoder call using the preceding prefix. Both retain **27 visual layers**, **`vision_pool_factor=1`** and **10 denoising steps**; the cached route reduces how often visual encoding runs, rather than reducing its depth.

AGX Orin uses the Ampere **SM87** architecture and has no native FP8 Tensor Cores. FlashRT provides **BF16 and INT8** routes on this architecture. BF16 is the default for the supplied task adapter because the repaired checkpoint was checked against the original model. INT8 supplies the higher-throughput operating points in this guide, including the approximately 12 Hz cached mode. Earlier INT8 tests used the then-current task weights and showed substantial action deviations; equivalent INT8 validation with the repaired weights remains outstanding.

Checkpoint conversion is equally important. The supplied converter fixes the attention output projection's LoRA merge: the original two-stage operation sums across attention heads, requiring `W[n] + A[n] @ sum_m(B[m])`. A head-by-head `A[n] @ B[n]` merge drops cross-head contributions. Repairing the 36 affected projections reduced the maximum action difference between converted HF FP32 and original JAX FP32 to **0.001602°** on the recorded input and seed. FlashRT BF16 versus original JAX BF16 differed by at most **0.299° / 0.406° / 0.615°** across three recorded noise seeds. These checks establish conversion consistency on those inputs, rather than a task success rate.

## Prepare the J501 and run inference

Start with the correct [JetPack image for your reComputer](/flash/jetpack_to_selected_product/). The tested device had the following environment:

| Component | Verified configuration |
| --- | --- |
| Module | Jetson AGX Orin 64GB, SM87 |
| JetPack / Jetson Linux | 7.2-b187 / L4T 39.2.0 |
| OS / Python | Ubuntu 24.04.4 / Python 3.12.3 |
| System CUDA toolkit | 13.2.78 |
| PyTorch | 2.8.0, built with CUDA 12.9 |
| FlashRT | Revision `66df522c`, plus the published local patch |
| CUTLASS | 4.4.2 |
| Power mode / CPU governor | MAXN / schedutil |

The system CUDA toolkit and PyTorch CUDA version are intentionally listed separately. The working environment supplies CUDA 12 runtime libraries for PyTorch alongside the system CUDA 13 toolkit. The repository's environment script configures their library paths. Simply calling the Python binary without those paths can produce a missing `libcudart.so.12` error.

Clone the resources and prepare the pinned source tree:

```bash
git clone --recurse-submodules https://github.com/jjjadand/Jetson-pi0.5_faster.git
cd Jetson-pi0.5_faster
bash scripts/prepare_source.sh
```

On an aarch64 system with Python 3.12 and the JetPack CUDA toolkit installed, prepare the environment:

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

The PyTorch requirement points to the exact public aarch64 wheel whose SHA-256 matches the tested installation. The build script selects **`GPU_ARCH=87`**, uses CUTLASS 4.4.2 and builds the BF16 attention kernels with the active Python interpreter. It also downloads the PaliGemma tokenizer from its upstream host. The existing device and runtime were verified; a complete clean installation of all dependencies was not repeated for this article. See the repository's [environment notes](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/environment.md) for the package inventory and build details.

Prepare a FlashRT-compatible π0.5 checkpoint directory containing `model.safetensors`, `config.json` and the matching `norm_stats.json`. The repository includes the corrected OpenPI LoRA conversion scripts and the Orange Rack metadata. **The approximately 13GB task-specific weight file and original training dataset are not included in GitHub**, so exact reproduction of this task's result requires those task weights. The [model preparation guide](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/models.md) records their hashes and explains how to convert your own compatible checkpoint. An EagleVLA GGUF file cannot be passed directly to this native safetensors frontend.

Once the checkpoint is ready, select the operating point: the command below reproduces the **5.80 Hz BF16 route** using saved images. The **approximately 12 Hz INT8/cache route** uses the separate command in the performance section, with explicit precision overrides and `--cache-frames 2`. Start the saved-image benchmark with:

```bash
source .venv/bin/activate
source scripts/env.sh
export CHECKPOINT=/absolute/path/to/your/pi05_checkpoint
bash scripts/run_benchmark.sh
```

This command uses the included front and wrist images, warms up the model eight times, measures fifteen calls and saves the individual latencies to `results/local-benchmark.json`. It does not connect to cameras or CAN devices. The benchmark explicitly sets **`chunk_size=10`**, **10 denoising steps**, **BF16**, **CUDA Graph** and **`cache_frames=1`**. This matters because the preserved conversion metadata contains 50-action defaults. For another model, also match its prompt/state convention and action horizon before comparing results.

![Real saved front and wrist camera inputs for the Orange Rack task](https://files.seeedstudio.com/wiki/other/camera-inputs.png)

## Performance and the highest-throughput configuration

The following operating points keep **two camera views, all 27 visual layers, pool factor 1 and 10 denoising steps**. They differ in numerical precision and whether the visual prefix is refreshed on every call.

| Operating point | Latency | Model-call throughput | Evidence |
| --- | --- | --- | --- |
| **INT8 + cross-frame prefix reuse, `cache_frames=2`** | **About 127 ms full / 39 ms cached** | **About 12 Hz** | Highest throughput among the cited configurations; FlashRT upstream Orin reference, not a local JetPack 7.2 repeat |
| INT8, fresh prefix every call, `cache_frames=1` | 124 ms P50 | About 8 Hz | FlashRT upstream Orin reference |
| INT8, fresh prefix every call, `cache_frames=1` | **126.8 ms P50 / 136.5 ms P95** | **7.89 Hz**, reciprocal of P50 | Local historical record, November 9, 2026; then-current checkpoint, random images, 8 warmups / 15 timed calls |
| BF16, fresh prefix every call, `cache_frames=1` | **172.39 ms P50 / 172.85 ms P95** | **5.80 Hz**, reciprocal of P50 | Local repeat with repaired task weights, December 14, 2026 |

**How the fastest mode works.** INT8 W8A8 accelerates supported matrix operations on Orin's SM87 Tensor Cores. With `cache_frames=2`, one call computes the visual-language prefix and the following call reuses that prefix while running the action decoder. This saves encoder work, but the second prediction uses visual information from the preceding full call. It does not deliver twelve freshly encoded camera observations per second.

The pinned [FlashRT Orin deployment guide](https://github.com/flashrt-project/FlashRT/blob/66df522cf0fb04a47972f4420e22651f592689c5/docs/deployment_orin.md) reports **12.2 Hz**. Its rounded full/cached timings imply `2 × 1000 / (127 + 39) ≈ 12.05 Hz`, so this article uses **about 12 Hz**. The 39 ms value describes the cached call, not complete fresh-image inference. That upstream guide lists JetPack 6.x / CUDA 12.6 as its tested environment; the cached result has not been reproduced here on the local JetPack 7.2 setup.

**Evaluate the highest-throughput mode.** After building the resource repository as described above, run the upstream standalone benchmark without connecting a robot. Set `CHECKPOINT` to a compatible model, then explicitly override the BF16 defaults from `scripts/env.sh`:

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

CUDA Graph is enabled by default. This upstream script uses synthetic images and its frontend's default action-chunk size; it is a separate benchmark from the saved-image driver that explicitly sets `chunk_size=10`. Check the printed action shape and match the checkpoint's intended horizon before interpreting the result. Use `--cache-frames 1` for the corresponding INT8 run with a fresh prefix on every call. Run `source scripts/env.sh` again to restore the repository's BF16 defaults.

For alternating full/cached calls, measure aggregate throughput as **number of timed calls divided by their total elapsed time**. The upstream script prints a reciprocal-of-P50 frequency, which is not a reliable aggregate throughput measure for this two-mode latency distribution. Also, calling `set_prompt()` before every inference resets the prefix-cache counter in the recorded adapter, so changing only its `cache_frames` setting does not automatically reproduce the standalone cache benefit in the robot loop.

**Precision and task validation.** Historical INT8 tests on the then-current Orange Rack weights produced maximum action differences of approximately **26.9°–39.6°** against the reference model. The repaired checkpoint has not undergone an equivalent INT8 parity check. The upstream cached-path cosine score of 0.991 applies to its own test sequence and does not establish correctness for this task. BF16 remains the task's numerically checked deployment path; INT8 and cross-frame reuse are performance configurations to evaluate against matching reference actions and representative scenes before physical execution.

**Throughput across all three FlashRT operating points.** The comparison below includes the cached INT8 reference, historical uncached INT8 and the latest BF16 repeat alongside PKU's naive and optimized pipelines. For single-mode measurements, Hz is the reciprocal of P50 latency; for the alternating cached mode, it is the reported aggregate model-call rate.

![Orin policy throughput comparison including approximately 12 Hz cached INT8, 7.89 Hz historical INT8, 5.80 Hz measured BF16, and PKU optimized baselines](https://files.seeedstudio.com/wiki/other/latency-comparison.png)

| Orin implementation | Timing basis | Model calls/s | Data source |
| --- | --- | ---: | --- |
| Naive π0.5 | 1420.8 ms P50 | 0.70 | PKU EagleVLA-Edge published reference |
| Graph reuse, GPU buffers/KV and unrolling | 374.5 ms P50 | 2.67 | Earlier optimized stage in the PKU table |
| Additional time cache and GEMM tuning | 271.1 ms P50 | 3.69 | Updated PKU result, checked December 14, 2026 |
| FlashRT BF16, fresh prefix, repaired task weights | 172.39 ms P50 | **5.80** | Local repeat, December 14, 2026 |
| FlashRT INT8, fresh prefix, then-current weights | 126.8 ms P50 | **7.89** | Local historical run, November 9, 2026 |
| **FlashRT INT8, alternate full/cached calls** | **About 127 / 39 ms; about 83 ms amortized per call** | **About 12** | **FlashRT upstream Orin reference; not a local JetPack 7.2 repeat** |

**Comparison with PKU's optimized pipeline.** At approximately 12 Hz, cached INT8 has **4.49×** the reciprocal-P50 rate of PKU's **374.5 ms** graph/buffer/KV/unrolling implementation and **3.25×** that of its newer **271.1 ms** time-cache/GEMM-tuned implementation. The **17.05×** ratio applies only to PKU's **1420.8 ms naive implementation**. It is not a measured speedup over an official Physical Intelligence OpenPI Orin benchmark.

| PKU Orin baseline | Baseline rate, reciprocal of P50 | Local BF16 5.80 Hz / baseline | Upstream cached INT8 ~12 Hz / baseline |
| --- | ---: | ---: | ---: |
| Naive, 1420.8 ms | 0.70 Hz | 8.24× | **17.05×** |
| Optimized pipeline, 374.5 ms | 2.67 Hz | 2.17× | **4.49×** |
| Further time-cache/GEMM tuning, 271.1 ms | 3.69 Hz | 1.57× | **3.25×** |

Ratios use the unrounded baseline rates and 12 Hz for the cached mode. Checkpoints, action horizons, runtime versions, system configuration and power conditions were not held constant across sources. In particular, **83 ms is an amortized time across two different call types, not a fresh-frame P50 latency**. The external baseline values come from the [PKU runtime's performance table](https://github.com/PKU-SEC-Lab/EagleVLA-Edge#performance-on-rtx-4090-jetson-orin-and-thor).

**How to read the timing profiles.** The left panel below contains the fifteen actual local BF16 samples. The right panel illustrates a full/cached cycle using FlashRT's published rounded timings: **127 ms + 39 ms = 166 ms for two predictions**, equivalent to **about 12 Hz** over repeated cycles. It is a timing schematic, not a locally measured INT8 trace. There is no local cached-mode sample series or P95 to plot yet.

![Timing profiles: fifteen real local BF16 samples at 5.80 Hz alongside the upstream INT8 full/cached cycle illustrating approximately 12 Hz](https://files.seeedstudio.com/wiki/other/latency-samples.png)

The local BF16 test used the repaired Orange Rack checkpoint and the saved input pair above on **December 14, 2026**. It measured model inference wall time, including materializing the returned actions, after initialization and warmup.

| Timing detail | Local BF16, fresh prefix | Upstream INT8, alternating prefix reuse |
| --- | --- | --- |
| Per-call latency | **172.39 ms P50 / 172.85 ms P95** | **About 127 ms full / 39 ms cached**; no local P50/P95 |
| Rate | **5.80 Hz**, reciprocal of local P50 | **About 12 Hz**, aggregate model calls |
| Visual-prefix refresh | Every call | Every other call; about 6 refreshes/s at 12 calls/s |
| Measurement record | 8 warmups / 15 measured calls; minimum 172.20 ms | Upstream summary; no local cached timing series |
| Output horizon | Explicit **10 × 7 actions** | Upstream frontend default; check shape before comparison |

The [raw BF16 samples](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/bf16_20261214.json) and [earlier BF16 result](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/results/fixed_benchmark_20261114.json) are retained in the resource repository. The earlier repaired-weight run recorded 192.42 ms P50; the difference from the latest 172.39 ms run is not attributed to a single optimization.

Camera capture, CAN communication, action execution and model startup are outside these model timing figures. **Neither 5.80 Hz nor approximately 12 Hz is a motor command rate or camera FPS.** Each model call produces an action chunk that the controller executes over time; the cached route additionally reuses the previous visual prefix on alternate calls. A historical robot run sent 292 actions in 20.04 seconds, approximately 14.57 Hz, even though its chunk execution setting was 20 Hz. These records do not measure energy per action or task success, and fifteen local samples do not characterize rare tail latency.

## Connect the policy to a robot

The included Orange Rack adapter demonstrates a reBot B601-RS integration using the **BF16, fresh-prefix route**. The approximately 12 Hz INT8 cached benchmark is a separate operating point: the recorded robot loop resets the cache with `set_prompt()` on every iteration, so that benchmark rate is not an established physical-loop result. Live front and wrist RGB frames are preprocessed to the model's input size; the controller reads the physical joint angles, predicts a chunk, decodes it using the training-time conventions and sends targets through the MIT motor SDK over CAN.

For this checkpoint, the first six model outputs are command-space deltas relative to the **physical encoder pose captured at inference time**, while the gripper output is absolute. Every action in the chunk uses that same frozen pose as its origin. Adding each delta to the already updated joint pose would accumulate an unintended motion. The policy was trained with a task-only text prompt, so the deployment does not inject state tokens that were absent during training.

After installing the optional robot dependencies and checking the camera/CAN configuration, use the repository's read-only preflight:

```bash
python -m pip install motorbridge==0.5.6 PyYAML
export CHECKPOINT=/path/to/hf_orange_rack_640_fresh_20261102_lora_headfix_20261114
export REBOT_CONFIG="$PWD/robot/rebot_control/config/rebotarm_rs.yaml"
export FRONT_DEVICE=/dev/video0
export WRIST_DEVICE=/dev/video2
bash scripts/run_preflight.sh
```

The preflight reads the cameras and encoders, checks the first predicted chunk and saves its diagnostic output without enabling motors or sending motion targets. The full adapter retains startup checks and explicit motion confirmation. The recorded statistical action envelope is task-specific and does not replace trajectory collision checking; a passed first chunk also does not establish task success. Follow the [robot integration notes](https://github.com/jjjadand/Jetson-pi0.5_faster/blob/main/docs/robot-integration.md) before moving from inference to physical execution.

The project builds on [Physical Intelligence's OpenPI](https://github.com/Physical-Intelligence/openpi), [PKU Jetson-Pi / EagleVLA](https://github.com/PKU-SEC-Lab/EagleVLA), [EagleVLA-Edge](https://github.com/PKU-SEC-Lab/EagleVLA-Edge) and [FlashRT](https://github.com/flashrt-project/FlashRT). The [resource repository](https://github.com/jjjadand/Jetson-pi0.5_faster) preserves the deployed source revision, local changes, conversion checks and timing records so that each part of the result can be inspected independently.

## Tech Support & Product Discussion

Thank you for choosing our products! We provide several support channels for questions, discussion, and issue reporting.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
