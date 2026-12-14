---
title: 基于 Jetson Orin 的机械臂装配螺丝缺失检测
description: "了解如何使用一台 PoE 摄像头和 NVIDIA Jetson Orin NX，通过姿态估计、全分辨率裁剪和多帧投票检查机械臂上的 52 个螺丝位置。"
keywords:
  - NVIDIA Jetson Orin NX
  - 螺丝缺失检测
  - 工业视觉检测
  - TensorRT
  - YOLOv8-Pose
  - reComputer Industrial J4012
tags:
  - Computer Vision
  - Industrial
  - TensorRT
  - Jetson
  - reComputer
slug: /jetson/industrial-screw-inspection
draft: false
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif
last_update:
  date: 12/09/2026
  author: zibo
createdAt: '2026-12-08'
updatedAt: '2026-12-08'
url: https://wiki.seeedstudio.com/cn/jetson/industrial-screw-inspection/
---

# 基于 Jetson Orin 的机械臂装配螺丝缺失检测

<img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/assembly-inspection-cover.gif" alt="Animated inspection screen showing the live SO-ARM, a magnified screw position, and a prompt to tilt the arm for a clearer view." width={960} height={494} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />


## 简介

在白色 SO-ARM 机械臂离开装配台之前，需要检查 52 颗小螺丝，每侧各 26 颗。在明亮的车间灯光下，白色塑料表面的反光会使人在检查几十台设备后容易漏看缺失的螺丝。大型多摄像头检测设备对于小批量生产的工作台来说过于占用空间，因此我们直接在现有工作台上加装了一台 PoE 摄像头和一台**搭载 NVIDIA Jetson Orin NX 的 reComputer Industrial J4012**。

操作员只需将机械臂放在工作台上，让系统检查一侧，然后翻转机械臂检查另一侧。在 Jetson 上，我们的 **AI 辅助视觉检测**流程会自动找到每个螺丝孔，并在多个帧中以全分辨率进行检查。在参考录像回放中，第一个孔位约一秒即可确认。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp">
    <picture>
      <source media="(max-width: 600px)" srcSet="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-mobile.webp" />
      <img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/operator-workflow-wide.webp" alt="Three views of the SO-ARM inspection: place the arm on the bench, check the first side with a screw close-up, then turn it over. The final panel shows 52/52." width={960} style={{display: 'block', maxWidth: '100%', height: 'auto'}} />
    </picture>
  </a>
</figure>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
  </a>
</div>

## 前提条件

- 安装 JetPack 6.2.1 的 **[reComputer Industrial](https://www.seeedstudio.com/reComputer-Industrial-J4012-p-5684.html)**（本案例使用的版本）
- 一台 PoE 工业摄像头
- 用于显示实时检测界面的 HDMI 显示器

## 硬件连接
:::note
reComputer Industrial 上的 `LAN1` 通过一根以太网线提供原生 PoE 供电并传输视频，而 `LAN2` 连接到本地网络。
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/hardware-connections.webp" alt="SO-ARM inspection bench showing the camera’s PoE jack and the reComputer Industrial J4012 connections for LAN1 with PoE, HDMI display output and DC power input." width={960} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## 技术架构

<figure style={{margin: '1.25rem 0', overflowX: 'auto'}}>
  <a style={{display: 'block', minWidth: 740}} href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/screw-inspection-architecture-v3.svg" alt="The PoE camera feeds a live preview and a Jetson Orin NX inspection path. YOLO locates holes, full-resolution crops are checked and classified, and votes across frames update the operator display." width={1040} height={310} style={{display: 'block', width: '100%', minWidth: 740, height: 'auto'}} /></a>
</figure>

一台 PoE 摄像头同时为实时预览和 Jetson Orin 上的检测流程提供画面。该流程定位每个螺丝孔，在多个帧中检查其图像，并在实时画面旁显示结果。

### 1. 帧采集与实时预览

本地帧服务对 PoE 摄像头的 H.265 RTSP 流（约 20 帧/秒）解码一次，并为每一帧标记序列号。预览路径发送缩放后的画面，使孔位标记能够即时跟随机械臂移动。验证路径需要裁剪孔位时，会根据序列号查找对应的未压缩 **1440 × 2560** 竖屏帧。

### 2. 按局部部件组定位孔位

**YOLOv8n-Pose** 在**每侧找到 9 个小型局部孔位组**（每个框包含 1 至 5 个孔），使每颗螺丝都保持固定的 ID。夹爪转动时，其孔位会一起移动，而不影响连杆或底座；较长的连杆则被划分为紧贴端板的检测框，以保持预测孔中心的定位精度。如果倾斜或遮挡导致某个组不可见，Jetson 会根据参考视图快速执行局部备用检测。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/local-hole-groups.png" alt="Nine boxes labeled G1 through G9 group the marked hole centers on the gripper, link ends, brackets, and base of the SO-ARM." width={640} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 3. 原始分辨率裁剪与质量检查

Jetson 将每个孔中心映射回 **1440 × 2560** 竖屏帧，以孔边缘为中心确定裁剪区域，并利用附近孔位限制其范围。系统检查曝光和清晰度，然后将可用的裁剪图像调整为 **96 × 96** 像素以进行分类。

如果导线或反光遮挡了孔位（例如左侧的 `L20`），系统不会猜测结果。它会根据附近孔位估计区域，并用**虚线引导框**标出；在操作员转动机械臂以获得清晰视角之前，手动确认功能将保持禁用。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/review-l20-en.png" alt="The screen flags L20 as unclear. A yellow dashed box below a servo wire marks the estimated area, and a prompt asks the operator to turn the hole toward the camera." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 4. 逐孔螺丝分类

单侧所有可用的 `96 × 96` 裁剪图像（最多 26 个孔）会作为一个批次，通过 TensorRT 上的轻量级 **MobileNetV3-Small** 分类器进行处理。

由于少数孔位位于较深的凹槽中或紧邻舵机导线，一套通用规则无法适用于所有位置。在 Jetson 上进行本地训练时，模型将共享的*已安装与缺失*判定与针对较难位置的逐孔微调相结合，并在导出时将两者合并为单层，因此推理不会增加额外开销。对于置信度低或角度不佳的情况，系统会保留待复核状态，而不是猜测结果。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/missing-r22.webp" alt="The screen flags R22 as possibly missing a screw. A line connects its position on the arm to a close-up of the empty pocket beside two screw heads." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

### 5. 多帧确认与操作员反馈

每个孔位都会保留一个滚动投票历史，包含**五秒内最多五个不同的原始帧**（重复使用同一曝光帧不会增加投票）。当第四张票与前三张一致，且至少有一张来自完整定位检测时，该孔位即被确认；任何反对票都会使其保持待确认状态。

已确认的绿色标记会锁定在当前机械臂上，因此轻微的手部抖动不会使其变回黄色。确认前 26 个孔位后，操作员将机械臂翻面。检测站会保留第一侧的结果，并在第二侧的 26 个孔位全部确认后显示 **52/52**。移走机械臂会触发经过校准的空工作台检查，并清除本次检测记录。

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/both-sides-confirmed.webp" alt="A green check beside the live arm view reads “52 holes confirmed.” The screen asks the operator to remove the arm to start the next check." width={760} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

## Jetson TensorRT 优化与基准测试

为了使定位和 26 孔分类在 **reComputer Industrial J4012（Jetson Orin NX 16 GB，40 W）**上足够快地完成，以满足 5 秒投票窗口的要求，检测站在 GPU 上运行两个神经网络。

1. 直接通过 **TensorRT 10 FP32** 运行姿态引擎，而不是使用 Python 封装。
2. 将最多 26 个孔位裁剪图像合并为一个批次，通过 **TensorRT FP32** MobileNetV3 处理，并且仅在每个小型孔位裁剪区域内进行亮度检查，而不是检查整张图像。
3. 仅在孔位组缺失或被遮挡时触发 SIFT 精细定位，并在 GPU 上运行特征匹配。
4. 在生产主机上关闭闲置的调试服务，使 CPU 核心可用于帧解码和界面流传输。

:::tip 避免多帧流程中的 CPU 瓶颈
在批处理基准测试中，优化后的流程对 26 个孔位裁剪图像进行分类的耗时中位数为 **17.2 毫秒**，低于基线的 **143.2 毫秒**。另一次一致性检查发现，在 5,256 张保存的现场裁剪图像中，分类结果没有发生任何变化。
:::

<figure style={{margin: '1.25rem 0'}}>
  <a href="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg"><img src="https://files.seeedstudio.com/wiki/reComputer-Jetson/soarm-screw-inspection-20261209/jetson-trt-performance.svg" alt="Median batch classification time rises from 2.7 ms for one hole to 17.2 ms for 26. A full pass takes 0.25–0.28 s. In replay, the first confirmation takes about 1 s and none of 36 missing-screw checks falsely passes." width={920} style={{maxWidth: '100%', height: 'auto'}} /></a>
</figure>

| 指标 | 在 reComputer Industrial J4012 上测得（40 W，FP32） | 说明 |
| --- | --- | --- |
| 26 孔批量分类（中位数） | **17.2 ms** | 单次 TensorRT GPU 批处理（约 0.66 ms/孔） |
| 完整验证流程（中位数） | **0.25–0.28 s** | 定位、原始图像裁剪、质量检查和分类 |
| 首个孔位确认 | **约 1.0 s** | 在五帧窗口中有四帧结果一致，在参考回放中测得 |
| 螺丝缺失回放检查 | **0 / 36 次错误通过** | 在这 36 次回放检查中，没有缺失螺丝被判定为通过。生产验收仍需独立的实物检查。 |


## 在 Jetson 上构建与适配

源代码、训练脚本和相机增高支架 CAD 脚本已在 [zibochen6/soarm-hole-localization](https://github.com/zibochen6/soarm-hole-localization) 公开。要复现此工作流程，请提供自己的参考图像和模型权重。工位启动程序还需要一台已配置的 Jetson，并具备[仓库清单](https://github.com/zibochen6/soarm-hole-localization/blob/main/station/runtime-assets.json)中列出的运行时资源。您可以将相同的工作流程适配到其他无夹具检查场景，例如 PCBA 元件或线束卡扣检查。

**步骤 1. 克隆仓库并验证 RTSP 视频流**

```bash
git clone https://github.com/zibochen6/soarm-hole-localization.git
cd soarm-hole-localization
export RTSP_URL="rtsp://<camera-ip>/<stream-path>"
./start-inspection.sh preview
```

对于此配置，请检查视频流在旋转为纵向检测视图之前的解码分辨率是否为 `2560 × 1440`，以及最小目标在原始图像中是否至少占据 48–96 个像素。

**步骤 2. 映射关键点并编译 TensorRT 姿态引擎**

使用您的零件分组和关键点槽位更新 `schema.json`，训练一个 `YOLOv8n-Pose` 检查点（`best.pt`），在 `selection.json` 中记录其 SHA-256 校验值，然后在目标 Jetson 上构建动态 FP32 引擎。

```bash
SOARM_TRT_PRECISION=fp32 python3 lowlatency/build_engine.py
```

该脚本输出 `lowlatency/engine/pose-fp32.engine`，其中包含 `DirectTRTPose` 所需的 JSON 元数据头。

**步骤 3. 采集各孔位的裁剪图像并训练融合分类器**

在各班次的照明条件下采集已安装和缺失状态的样本。提供一个包含 `model.onnx` 和 `model.json` 的基线分类器目录，然后在 Jetson GPU 上训练 `96×96` MobileNetV3-Small 残差模型。

```bash
./start-inspection.sh sample-web --split train --placement train-01 --all-installed
./start-inspection.sh sample-web --split train --placement train-01 --hole R20:missing
python3 src/train_binary_collection.py /path/to/dataset --baseline /path/to/baseline-model --head per_hole_residual --delta-l2 0.001
```

该脚本执行交叉验证，将 `PerHoleResidualHead` 融合为一个线性层，并导出 `model.onnx` 及其 SHA-256 校验值。

**步骤 4. 启动已配置的检测工位**

```bash
./station/start.sh
```

上述命令在端口 18781 上启动默认工位。在 Jetson 上打开 `http://127.0.0.1:18781/`。对于此处展示的 52 孔辅助工作流程，如果容器已在运行，`station/start-desktop-18848.sh` 会打开浏览器界面；如果容器已停止，则会正常启动容器，而不会重启正在进行的检测会话。

## 资源

- [SOARM 螺丝检测源代码](https://github.com/zibochen6/soarm-hole-localization)
- [reComputer Industrial 入门指南](/cn/reComputer_Industrial_Getting_Started)
- [reComputer Industrial J40/J30 硬件接口使用指南](/cn/reComputer_Industrial_J40_J30_Hardware_Interfaces_Usage)
- [在 Industrial 上进行工业视觉监控](/cn/industrial_vision_monitoring_on_industrial)
- [在 Jetson 上使用 TensorRT 部署 YOLOv8](/cn/YOLOv8-TRT-Jetson)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio Forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Studio Discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki discussion on GitHub"></a>
</div>
