# Deploy AI Models on Jetson: What Can Run and How

URL: https://wiki.seeedstudio.com/ai_robotics_deploy_ai_models_on_jetson/

This page covers the questions that come up most often when running AI models on NVIDIA Jetson — LLMs, vision-language models, generative models, embodied/VLA models, speech, and computer vision:

1. **What model size (in B, billion parameters) can my device run?**
2. **Which models can I deploy?**
3. **How do I deploy them?**

Three ways to deploy:

- **Online platform (recommended):** browse and deploy from the [reComputer AI Lab](https://sensecraft.seeed.cc/ai-lab/en/models?device=jetson-orin-nano) — 100+ optimized CV / LLM / VLM models for reComputer Jetson with one-command Docker deployment and benchmarks. Pick a model on the page, copy the command, run it.
- **One-command CLI:** [jetson-examples](https://github.com/Seeed-Projects/jetson-examples) — `reComputer run <model>`.
- **Manual:** you pick the engine (Ollama, llama.cpp, MLC, TensorRT Edge-LLM, TensorRT-Model-Connect) and follow the tutorials listed below.

---

## 1. What model size can my device run?

"Model size" is expressed in **B (billion parameters)** — a 7B model has 7 billion parameters, and larger B numbers need more memory. What matters is your Jetson module's **unified memory** (the module, not the carrier board). For a **quantized (Q4_K_M)** model:

### 8 GB · Orin Nano

1B – 4B models

Llama 3.2 1B/3B, Qwen3.5-4B, Gemma4 E4B, Live VLM WebUI

### 16 GB · Orin NX

7B – 8B models

Llama3 8B, DeepSeek-R1 7B, Llama2-7B (MLC), LLaVA 7B, LocateAnything

### 32 GB · AGX Orin

up to 27B (quantized)

Qwen3.5-27B Q4_K_M (see JetPack 6.2 vs 7.2 benchmark below)

### 64 GB · AGX Orin

30B – 35B+

Nemotron-3-Nano-30B (Q4_K_M), Qwen3.6-35B (UD-Q6_K), GPT-OSS

### 128 GB · Jetson Thor

35B+ and larger

Nemotron3 33B, JoyAI VLM / ASR / TTS stack

Memory use includes the KV cache and system overhead, so a model whose weights nearly fill the RAM will not run stably. Measured on AGX Orin 32 GB, a Qwen3.5-27B Q4_K_M model used about 24.6 GB of the 30 GB available after load — that is a realistic ceiling for 32 GB devices.

## 2. Which models can I deploy?

### 2.1 One-command deployment (jetson-examples)

Install once, then run any supported model with one command:

```bash
sudo apt install python3-pip
pip3 install jetson-examples
```

### Qwen Series

**Qwen3.5-4B** ~2.5 GB (Q4_K_M) · Orin Nano 8 GB · JP 6.1/6.2/6.2.1
`reComputer run qwen3.5-4b`
**Qwen3.6-35B** ~24 GB+ (UD-Q6_K) · **AGX Orin 64 GB** · JP 6.1/6.2/6.2.1
`reComputer run qwen3.6-35b`

### Llama Family

**Llama3 8B** ~4.9 GB (Ollama Q4) · Orin NX 16 GB · JP 5.1.1-6.0
`reComputer run llama3`
**Llama 3.2 1B/3B** ~1.3 / 2.0 GB (Ollama Q4) · Orin Nano 8 GB · JP 5.1.1-6.x
`reComputer run llama3.2`
**LLaVA 7B** (VLM) ~15 GB total (FP16) · Orin NX 16 GB · JP 5.1.1-6.0
`reComputer run llava`

### Gemma Family

**Gemma4 E4B** ~2.5 GB (Q4_K_M) · Orin Nano 8 GB · JP 6.1/6.2/6.2.1
`reComputer run gemma4`

### NVIDIA Models (64 GB)

**Nemotron-3-Nano-30B** ~24.5 GB (Q4_K_M) · **AGX Orin 64 GB** · JP 6.1/6.2/6.2.1
`reComputer run nemotron-3-nano`
**GPT-OSS** ~39 GB (Q4_K) · **AGX Orin 64 GB** · JP 6.1/6.2/6.2.1
`reComputer run gpt-oss`

### VLM (Vision-Language)

**Live VLM WebUI** 7 VLMs (Ollama Q4) · 8 GB min · JP 6.0-7.1
`reComputer run live-vlm-webui`
**LocateAnything** ~7.3 GB weights (BF16) · Orin NX 16 GB · JP 6.x
`reComputer run locateanything`

### YOLO & Detection

**Ultralytics YOLO** detection / segmentation / pose / classification · 8 GB + · JP 4.6-6.2
`reComputer run ultralytics-yolo`
**YOLO11** · 8 GB + · JP 5.1.1-6.x
`reComputer run yolo11`
**YOLO26** · 8 GB + · JP 5.1.1-7.1
`reComputer run yolo26`
**YOLO26 TensorRT C++** native, no Docker · JP 6.0-7.2
`reComputer run yolo26-tensorrt`
**YOLOv10** · 8 GB + · JP 5.1.1-6.0
`reComputer run yolov10`
**Depth Anything V2** monocular depth · 16 GB · JP 5.1.1-5.1.3
`reComputer run depth-anything-v2`
**Depth Anything V3** · 16 GB · JP 6.1-6.2.1
`reComputer run depth-anything-v3`
**NanoOWL** open-vocabulary detection · 8 GB + · JP 5.1.1-6.x
`reComputer run nanoowl`

### Tooling

**Ollama** (any model) size depends on model + quant (usually Q4) · 8 GB + · JP 5.1.1-6.x
`reComputer run ollama`
**Whisper** (STT) size depends on Whisper variant (small/base/large) · 8 GB + · JP 5.1.1-6.x
`reComputer run whisper`
**Llama-Factory** (fine-tune) training footprint depends on model + LoRA/QLoRA · 16 GB + · JP 5.1.1-5.1.3
`reComputer run llama-factory`

> **Note:** sizes above are for the shown quantization. Higher precision (Q8 / FP16) roughly doubles or more the weight size. Each example also needs enough free disk (image + model) — LLaVA FP16 needs about 27.4 GB total. Check the example list in the [jetson-examples README](https://github.com/Seeed-Projects/jetson-examples) for exact image sizes.

### 2.2 Manual deployment: full tutorial index

Each category below links to a complete tutorial on this wiki. Pick the one that matches your task and follow it on the device.

**Engine at a glance**

 **Ollama**
Easy setup

**MLC LLM**
Q4 quantized

**llama.cpp**
GGUF, full control

**TensorRT Edge-LLM**
Production · JP 6.2

**TensorRT-Model-Connect**
On-device build · JP 7.2

### 1. General LLM

**VRAM estimate:** reliable — `params × bits/8 + KV cache + system`. Q4: 7B ≈ 4-5 GB, 27B ≈ 15-18 GB.

- [DeepSeek-R1 7B with Ollama](/deploy_deepseek_on_jetson)
- [DeepSeek 1.5B with MLC](/deploy_deepseek_on_jetson_with_mlc) ~60 tok/s
- [Llama2-7B Q4 with MLC](/Quantized_Llama2_7B_with_MLC_LLM_on_Jetson)
- [GPT-OSS 20B with llama.cpp](/deploy_gptoss_on_jetson)
- [Structured LLM output with Langchain](/How_to_Format_the_Output_of_LLM_Using_Langchain_on_Jetson)
- [RAG with LlamaIndex + ChromaDB](/Local_RAG_based_on_Jetson_with_LlamaIndex)
- [Local AI Assistant (AnythingLLM)](/local_ai_ssistant)
- [Local OpenClaw (Clawdbot)](/local_openclaw_on_recomputer_jetson)
- [Fine-tune with Llama-Factory](/Finetune_LLM_on_Jetson)
- [Develop reComputer with Clawdbot](/develop_recomputer_jetson_using_clawdbot)
- [LLM hardware interface control](/llm_interface_control_jetson)
- [Voice control motor by LLM](/control_motor_by_voice_llm_on_jetson)

### 2. VLM (Vision-Language)

**VRAM estimate:** roughly — LLM part + vision encoder (0.3-4B) + input resolution/tiles. Higher resolution scales VRAM non-linearly.

- [Run VLM on reComputer](/run_vlm_on_recomputer)
- [Live VLM WebUI](/deploy_live_vlm_webui_on_jetson) 7 VLMs · real-time
- [JoyAI-VL-Interaction](/deploy_joyai_vl_interaction_on_jetson_thor) Thor · voice/video
- [VLM with speech interaction](/speech_vlm)
- [LLaVA warehouse guard](/vlm) Ollama llava-llama3 8B
- [Zero-Shot Detection](/run_zero_shot_detection_on_recomputer)

### 3. Generative & World models

**VRAM estimate:** not by parameters alone — DiT patch/frame count, temporal attention, U-Net vs DiT vs MoE change actual VRAM 3-5x at the same size. Measure on device.

- [Stable Diffusion (text-to-image)](/How_to_run_local_llm_text_to_image_on_reComputer)
- [ComfyUI](https://github.com/Seeed-Projects/jetson-examples) `reComputer run comfyui`
- [AudioCraft (music gen)](https://github.com/Seeed-Projects/jetson-examples) `reComputer run audiocraft`
- Wan / video generation, world models — no verified Jetson deployment yet; VRAM must be measured per model

### 4. Embodied / VLA

**VRAM estimate:** not by parameters — vision encoder + camera count + control rate + action chunking. Measure on device.

- [GR00T N1.5 + LeRobot SO-101 (Thor)](/fine_tune_gr00t_n1.5_for_lerobot_so_arm_and_deploy_on_jetson_thor)
- [GR00T N1.6 + LeRobot SO-101 (AGX Orin)](/fine_tune_gr00t_n1.6_for_lerobot_so_arm_and_deploy_on_agx_orin)
- [GR00T N1.7 + reBot Arm (J601)](/fine_tune_gr00t_n1.7_for_rebot_arm_and_deploy_on_robotics_j601)
- [GraspNet visual grasping (reBot-DM)](/rebot_arm_b601_dm_graspnet_visual_grasping)
- [Control SO-Arm by OpenClaw (Thor)](/ai_robotics_control_soarm_by_openclaw_on_jetson_thor)
- [Control reBot by NemoClaw (Thor)](/control_rebot_arm_with_nemoclaw_on_nvidia_jetson_thor)
- [Jetson-Claw starter (8 GB)](/getting_started_with_jetson_claw_on_orin_nano_nx_8gb)
- [GR00T N1.7 full-weight TensorRT (JP 7.2)](/deploy_full_weight_gr00t_n1.7_tensorrt_jetpack7.2_agx_orin)
- [Voice-control reBot Arm B601](/voice_control_rebot_arm)
- [Microduck RL on Jetson](/ai_robotics_microduck_rl_on_jetson)
- [Microduck RL environment](/ai_robotics_microduck_rl_jetson_environment)
- [Microduck RL official policies](/ai_robotics_microduck_rl_official_policies)
- [Microduck RL custom motion](/ai_robotics_microduck_rl_custom_motion_training)

### 5. Speech (ASR / TTS)

**VRAM estimate:** small models — usually fine on 8 GB. Whisper/Riva run alongside an LLM in a pipeline.

- [Whisper Speech-to-Text](/Whisper_on_Jetson_for_Real_Time_Speech_to_Text)
- [Real-time Subtitle Recorder](/Real_Time_Subtitle_Recoder_on_Nvidia_Jetson)
- [Dia Text-to-Speech](/deploy_dia_on_jetson)
- [Voice Chatbot (Riva + Llama2)](/Local_Voice_Chatbot)
- [Voice LLM for Reachy Mini](/local_voice_llm_on_recomputer_jetson_for_reachy_mini)
- [Local voice chatbot](/local_chatbot_recomputer)
- [Parler-TTS / AudioCraft](https://github.com/Seeed-Projects/jetson-examples) `reComputer run parler-tts`

### 6. Computer Vision (YOLO & detection)

**VRAM estimate:** small — YOLO models typically run on 8 GB with TensorRT, and scale with input resolution. See the one-command list in section 2.1.

- [YOLOv8 with TensorRT](/YOLOv8-TRT-Jetson)
- [YOLOv8 with DeepStream + TensorRT](/YOLOv8-DeepStream-TRT-Jetson)
- [Train and deploy YOLOv8](/How_to_Train_and_Deploy_YOLOv8_on_reComputer)
- [YOLOv8 custom classification](/train_and_deploy_a_custom_classification_model_with_yolov8)
- [YOLOv5 object detection](/YOLOv5-Object-Detection-Jetson)
- [YOLOv11 + Depth Camera](/yolov11_with_depth_camera)
- [YOLOv26 dual camera system](/ai_roboticsyolov26_dual_camera_system)
- [Depth Anything V3](/deploy_depth_anything_v3_jetson_agx_orin)
- [MaskCam](/Jetson-Nano-MaskCam)
- [Traffic Management (DeepStream)](/Traffic-Management-DeepStream-SDK)
- [DashCamNet multicamera](/DashCamNet-with-Jetson-Xavier-NX-Multicamera)
- [Multi-GMSL cameras](/multiple_cameras_with_jetson)
- [Four-camera fisheye surround view](/jetson_fisheye_surround_view_demo)
- [Multi-task vision inference engine](/deploy_visual_perception_engine_recomputer)
- [Streaming Vision Agent (Qwen3-VL)](/streaming_vision_agent_on_jetson)
- [Frigate NVR](/deploy_frigate_on_jetson)
- [Security X-ray scan](/Security_Scan)
- [Industrial vision monitoring](/industrial_vision_monitoring_on_industrial)
- [NVBlox 3D mapping](/deploy_nvblox_jetson_agx_orin)
- [AI NVR](/ai_nvr_with_jetson)

### Performance & Distributed

- [TensorRT Edge-LLM (JP 6.2)](/deploy_tensorrt_edge_llm_on_jetpack6.2)
- [TensorRT Edge-LLM (JP 7.2)](/deploy_tensorrt_edge_llm_on_jetpack7.2)
- [TensorRT-Model-Connect (JP 7.2)](/ai_robotics_deploy_tensorrt_model_connect_on_jetson)
- [Distributed llama.cpp RPC](/ai_robotics_distributed_llama_cpp_rpc_jetson)

## 3. How do I deploy?

### AI Lab (online platform)

1. Open [reComputer AI Lab Models](https://sensecraft.seeed.cc/ai-lab/en/models?device=jetson-orin-nano) (Jetson pre-filtered)
2. Filter by device (e.g. Jetson Orin Nano) and browse CV / LLM / VLM models with benchmarks
3. Copy the one-command Docker command and run it on your device

100+ optimized models, no setup, includes benchmark numbers.

### One-command CLI

Install jetson-examples, then deploy any model from section 2.1:

```
sudo apt install python3-pip
pip3 install jetson-examples

# Deploy a model (example)
reComputer run qwen3.5-4b
```

Exposes an OpenAI-compatible API endpoint, usable directly with curl or any OpenAI SDK.

### Manual deployment

Pick an engine from section 2.2 and follow its tutorial on your device:

- Ollama — easiest start, large model library
- MLC LLM — quantized (Q4) compiled models
- llama.cpp — lightweight, GGUF, full control
- TensorRT Edge-LLM / Model-Connect — production speed

All tutorials are verified on reComputer Jetson devices.

## 4. Performance benchmark: JetPack 6.2 vs 7.2

Same **Qwen3.5-27B Q4_K_M** model (llama.cpp) on AGX Orin-class hardware, JetPack 6.2 vs 7.2:

| Metric | JetPack 6.2 | JetPack 7.2 | Change |
| --- | --- | --- | --- |
| Memory after model load | 24.6 GB / 30 GB | 14.7 GB / 30 GB | ~40% lower |
| GPU frequency during inference | 930 MHz | 1.36 GHz | higher boost |
| Prompt processing | 18.2 tok/s | 25.8 tok/s | ~41.8% faster |
| Token generation | 4.3 tok/s | 5.5 tok/s | ~27.9% faster |

Details: [JetPack 7.2 Deep Dive](/jetpack72_deep_dive).

## 5. FAQ

### Can I run DeepSeek on Jetson?

Yes. DeepSeek-R1 7B runs well on Orin NX 16 GB devices via Ollama ([tutorial](/deploy_deepseek_on_jetson)); the MLC-quantized 1.5B variant reaches about 60 tok/s on Orin NX ([tutorial](/deploy_deepseek_on_jetson_with_mlc)).

### My model is too big for one device — what can I do?

- Use a smaller quantization (Q4_K_M instead of Q8/FP16).
- Limit the context length (`--max-sequence-length`) to shrink the KV cache.
- Distribute inference across multiple reComputer devices with llama.cpp RPC ([tutorial](/ai_robotics_distributed_llama_cpp_rpc_jetson)).

### Do I need a cloud GPU?

No. Everything above runs fully on-device. Data stays on the edge and there are no recurring API fees.

## More resources

 [Generative AI Intro](/Generative_AI_Intro)

GenAI topic overview for reComputer-Jetson

[Fine-tune with Llama-Factory](/Finetune_LLM_on_Jetson)

Dataset → train → export → deploy

[Jetson FAQ](/Jetson_FAQ)

Troubleshooting and usage questions

[jetson-examples](https://github.com/Seeed-Projects/jetson-examples)

One-command deployment repo

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.
