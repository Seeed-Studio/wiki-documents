---
description: '介绍 NVIDIA Holoscan 实时传感器处理与具身智能平台：Holoscan Sensor Bridge、Holoscan SDK 算子、零拷贝数据传输、GPU 隔离与 CPU 核心绑定、多速率时序契约、HoloHub 生态系统，以及在 Jetson Orin Nano Super 上以 30.3 FPS 运行的 YOLOX Nano 目标检测演示。'
title: NVIDIA Holoscan
keywords:
  - jetson
  - holoscan
  - 具身智能
  - 传感器桥接
  - hsb
  - 实时
  - 低延迟
  - 零拷贝
  - 算子
  - holohub
  - tensorrt
  - yolox
  - 时序契约
  - CUDA 绿色上下文
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_holoscan
last_update:
  date: 12/31/2026
  author: youjiang
createdAt: '2026-12-31'
url: https://wiki.seeedstudio.com/cn/jetson_holoscan/
updatedAt: '2026-12-31'
---

## 背景与简介

NVIDIA Holoscan 是一个用于实时传感器数据处理和具身智能的软硬件平台，主要用于构建高吞吐量、低延迟的多传感器融合 AI 应用。

它可以对摄像头、激光雷达、IMU、超声波传感器及其他设备产生的数据进行采集、传输、预处理、AI 推理、融合和可视化，并输出控制动作，同时利用 NVIDIA GPU 加速整个处理流程。

Holoscan 最初专注于医疗设备，后来扩展到机器人、工业检测、科学仪器等领域。它的价值在于将多种底层计算和数据传输技术整合到一个统一的实时处理框架中。

## 为什么选择 Holoscan？

在传统边缘 AI 系统中，从原始传感器数据到完成 AI 推理通常需要经过多个处理阶段。以机器视觉应用为例，摄像头采集的图像必须经过驱动接收、内存缓冲、图像预处理、AI 推理和后处理，才能生成检测结果。

当系统连接多个高速传感器时，传统架构往往会遇到以下问题：

- **数据传输开销大：**反复复制内存中的数据会消耗大量系统资源。
- **CPU 负载重：**数据接收、转换和任务调度会占用大量 CPU 算力。
- **端到端延迟高：**即使 AI 模型推理速度很快，整个处理链路仍可能存在明显延迟。
- **多传感器融合困难：**不同类型的传感器使用不同的数据格式、传输协议和采集速率。
- **实时性能不足：**多个任务并行运行时，系统负载变化可能导致处理延迟波动。

Holoscan 的设计目标不仅限于加速 AI 推理，而是优化从传感器输入到计算结果输出的整个数据处理链路。与其他加速框架相比，Holoscan 更加关注数据输入端。

## NVIDIA Holoscan Sensor Bridge

[NVIDIA Holoscan Sensor Bridge（HSB）](https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction) 是一种基于以太网的传感器技术，专为实时数据流传输而设计，可简化 NVIDIA 边缘 AI 平台上的高速传感器融合和执行器集成。它提供标准 API 和开源软件，通过 FPGA 接口将高速传感器数据直接传输到 GPU 内存。

HSB 可用于集成多种传感器和执行器，例如摄像头、激光雷达、电机和射频 ADC/DAC。具体支持的接口取决于 FPGA 硬件设计和固件实现。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/hsb.PNG" alt="NVIDIA Holoscan Sensor Bridge architecture: sensors and actuators on the left, the HSB bridge in the middle, and edge and data center systems on the right" /></div>

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_transfer.PNG" alt="Comparison between traditional sensor data transfer routed through CPU memory and HSB-based direct transfer into GPU memory" /></div>

请注意，使用 Holoscan SDK 并不强制要求使用 HSB。开发者也可以通过 USB、MIPI CSI、GMSL 等方式采集数据，然后将其输入 Holoscan 软件处理流程。

## NVIDIA Holoscan SDK

[Holoscan SDK](https://docs.nvidia.com/clara-holoscan/sdk-user-guide/index.html) 是一个用于实时流数据处理的软件开发框架。它将复杂的数据处理任务拆分为独立的计算单元，并通过数据流图将它们连接起来，形成完整的应用处理流程。

**算子**是 Holoscan 应用的基本处理单元。每个算子都可以处理一项独立任务，例如图像采集、图像格式转换、AI 推理、数据融合或可视化。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holoscan_software.PNG" alt="Holoscan SDK layered architecture: accelerated libraries, I/O/AI/visualization libraries, operators, Python/C++/Graph Composer interfaces, and reference applications" /></div>

值得注意的是，Holoscan SDK 5.x 进一步强化了面向具身智能应用的实时数据处理架构。它引入了 HoloMQ 零拷贝进程间通信机制和时序契约，使开发者能够更明确地描述处理任务何时触发、选择哪些输入样本以及如何处理过期数据。

## 如何实现低延迟实时计算？

对于具身智能应用，仅有算力是不够的。处理速度并非唯一重要的指标；系统能否在预期时间内完成数据处理同样重要。Holoscan 主要通过以下机制优化整个系统的实时计算能力。

### 零拷贝数据传输

传统处理方式可能需要在不同内存空间之间反复复制数据。对于高分辨率、高帧率图像和多通道传感器数据，这些复制操作会带来额外延迟并消耗内存带宽。通过零拷贝通信、GPU 内存管理和兼容的直接数据传输技术，Holoscan 最大限度地减少不必要的数据移动，使更多计算资源用于实际的数据处理任务。

### GPU 资源隔离与 CPU 核心绑定

当多个 AI 模型、视觉算法和控制任务同时运行时，它们可能争用 GPU 和 CPU 资源，导致任务执行时间波动。Holoscan 可以结合 CUDA 绿色上下文和 CPU 核心绑定等技术，合理分配计算资源，减少不同计算任务之间的干扰。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_flow.png" alt="GPU resource isolation with CUDA green contexts and CPU core pinning for concurrent sensing, fusion, and control tasks" /></div>

例如，可以为视觉感知、传感器融合和机器人控制任务分配相应的 GPU 资源，并将部分计算任务绑定到专用 CPU 核心，从而降低其他后台任务对关键计算路径的影响。

这一机制的意义不仅在于降低平均延迟，还在于减少延迟抖动，提高系统运行的可预测性。

### 多速率传感器处理

在实际应用中，不同传感器通常具有不同的采集速率。在不同速率的数据之间建立正确的时序关系，是多传感器融合面临的关键挑战。Holoscan SDK 5.x 使用时序契约描述算子何时执行、如何选择输入样本以及如何处理异常数据，并在处理流程运行前验证这些规则。这有助于开发者构建更可靠的多速率传感器处理系统。

## HoloHub：开发者生态系统

[HoloHub](https://github.com/nvidia-holoscan/holohub) 是围绕 Holoscan 构建的开放开发者生态系统。它为开发者提供参考应用、开发教程、功能模块和性能基准测试资源。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holohub.png" alt="HoloHub source registry and discovery center linking applications, tutorials, benchmarks, sensor bridge, finance, partner modules, the SDK, and the archive" /></div>

开发者可以利用这些开源资源快速了解 Holoscan 应用的开发方式，并在现有示例的基础上构建自己的实时 AI 应用。

## Holoscan 与其他 NVIDIA 技术栈的关系

NVIDIA 已经拥有许多技术框架，包括 CUDA、TensorRT、DeepStream 和 Isaac ROS。那么，Holoscan 在 NVIDIA 整体技术生态系统中处于什么位置？

这些技术并非相互替代，而是面向不同层次和应用需求的技术组件。例如，在基于 Jetson 的机器人系统中，可以使用 Holoscan 构建实时传感器处理流程，使用 TensorRT 加速 AI 模型推理，并通过 ROS 2 与机器人导航、运动规划和控制模块交互。

## 案例研究：使用 Holoscan 构建目标检测工作流

了解 Holoscan 的基本概念和工作原理后，让我们通过一个简单的目标检测示例，看看 Holoscan 如何在 Jetson 上构建实时 AI 应用。

本示例使用 NVIDIA Jetson Orin Nano Super 作为计算平台，通过 Holoscan SDK 构建视频处理流程，使用 TensorRT 加速 YOLOX Nano 目标检测模型，实现实时视频解码、目标检测和结果可视化。

### 测试环境

| 项目 | 配置 |
|---|---|
| 硬件平台 | Jetson Orin Nano Super 8GB |
| 操作系统 | JetPack 7.2 |
| Holoscan SDK | 5.1.0（核心版） |
| CUDA | 13.2 |
| TensorRT | 10.16 |
| AI 模型 | YOLOX Nano |
| 推理精度 | FP16 |
| 视频分辨率 | 1280 × 720 |

### 工作流设计

在 Holoscan 中，完整的目标检测应用可以拆分为三个独立的算子，并通过数据流图连接。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/workflow.png" alt="Object detection workflow: Video Input, Reader Operator, Detect Operator, Screen Operator, and Result Display" /></div>

每个算子处理一项相对独立的任务。

- **读取算子：**读取本地视频文件，使用 Jetson 硬件视频解码器解码视频，并持续输出图像数据。
- **检测算子：**对输入图像进行预处理，调用 TensorRT 进行 AI 推理，执行后处理，并在原始图像上绘制检测框、对象类别和置信度分数。
- **屏幕算子：**接收处理后的图像和检测到的对象数量，并在屏幕上实时显示检测结果。

通过这种模块化设计，开发者可以独立开发、调试和复用不同的算子，并根据实际需求灵活调整整个应用的处理流程。

### 使用 Holoscan 构建应用

Holoscan SDK 提供 Python 和 C++ 开发接口。这里以 Python 为例，展示如何定义算子并构建数据流图。

首先，定义一个对象检测算子。

```Python
import holoscan as hs

class Detect(hs.Operator):
    frame = hs.Input(hs.pyobject)
    result = hs.Output(hs.pyobject)

    def compute(self, ctx):
        image = self.frame.receive_data()
        count = detector.draw(image)
        self.result.emit((image, count))
```

在上述代码中：

- `hs.Input()` 和 `hs.Output()` 分别定义算子的输入和输出端口。
- `compute()` 定义算子的核心处理逻辑。
- `receive_data()` 接收来自上游算子的图像。
- `detector.draw()` 在本示例中调用封装好的 TensorRT 推理和后处理程序。
- `emit()` 将处理结果发送给下游算子。

定义所有算子后，以下代码将它们组织成一个完整的对象检测工作流。

```Python
# Create the data-flow graph
graph = hs.Graph("road_detection")

# Create Operators
reader = graph.op(Reader, "reader")
detect = graph.op(Detect, "detect")
screen = graph.op(Screen, "screen")

# Establish data connections between Operators
graph.add_flow(reader.frame, detect.frame)
graph.add_flow(detect.result, screen.result)

# Compile and run the application
plan = hs.compile(graph)
session = hs.run(plan)
```

可以看到，整个应用的处理逻辑与上面的数据流图一一对应。开发者定义每个算子的功能、数据传递关系和执行条件；Holoscan 随后根据这些定义组织和调度应用。

此外，Holoscan 5.1 可以通过时序契约控制算子的执行节奏。例如，向视频读取算子添加以下代码：

```Plain Text
def contract(self):
    return hs.Contract().trigger(
        hs.OnClock(period=hs.time.ms(33))
    ).complete_after(622)
```

这段代码将视频读取算子设置为每 33 毫秒触发一次，并在执行 622 次后结束，因此视频以接近 30 FPS 的速度处理。在更复杂的多传感器应用中，开发者还可以使用时序契约为不同的传感器数据流定义触发条件、样本选择和数据同步规则。

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/run.gif" alt="Real-time YOLOX Nano road vehicle detection on Jetson Orin Nano Super with bounding boxes, class labels, and confidence scores" /></div>

如上所示，Jetson 可以实时识别道路上的汽车、卡车等对象，并在视频帧中标注每个对象的位置、类别和置信度。

在本次实验中，Jetson Orin Nano Super 完成了视频全部 622 帧的处理，实际运行帧率达到 **30.3 FPS**，满足以视频原始播放速度进行实时处理的要求。

整个过程中，视频解码、图像预处理、AI 推理、后处理和结果显示均在 Jetson 本地完成，无需依赖云端计算资源。这充分展示了 Jetson 在边缘 AI 视觉应用中的计算能力。

完整演示项目请参阅：[下载完整的对象检测示例项目（源代码、模型和部署说明）](https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/Jetson-Road-Demo.zip)

## 总结

随着人工智能逐渐从数字世界走向物理世界，边缘计算设备面临的挑战不再仅仅是如何运行更大的 AI 模型，而是如何更高效、更可靠地完成从环境感知到智能决策的整个计算过程。Holoscan 可以成为构建下一代机器人、智能医疗设备、工业视觉系统和物理 AI 应用的重要技术基础。

## 参考资料

- https://docs.nvidia.com/holoscan/sdk-user-guide/introduction/overview
- https://nvidia-holoscan.github.io/#overview
- https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
