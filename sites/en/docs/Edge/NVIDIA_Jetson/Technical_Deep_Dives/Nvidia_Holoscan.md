---
description: 'Introduce NVIDIA Holoscan, the real-time sensor processing and Physical AI platform: the Holoscan Sensor Bridge, Holoscan SDK operators, zero-copy data transfer, GPU isolation with CPU core pinning, multi-rate temporal contracts, the HoloHub ecosystem, and a YOLOX Nano object detection demo running on Jetson Orin Nano Super at 30.3 FPS.'
title: NVIDIA Holoscan
keywords:
  - jetson
  - holoscan
  - physical ai
  - sensor bridge
  - hsb
  - real-time
  - low latency
  - zero-copy
  - operator
  - holohub
  - tensorrt
  - yolox
  - temporal contract
  - cuda green context
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_holoscan
last_update:
  date: 12/31/2026
  author: youjiang
createdAt: '2026-12-31'
url: https://wiki.seeedstudio.com/jetson_holoscan/
updatedAt: '2026-12-31'
---

## Background and Introduction

NVIDIA Holoscan is a hardware and software platform for real-time sensor data processing and Physical AI. It is mainly used to build high-throughput, low-latency, multi-sensor-fusion AI applications.

It can collect, transmit, preprocess, run AI inference on, fuse, visualize, and output control actions from data produced by cameras, LiDAR, IMUs, ultrasonic sensors, and other devices, while using the NVIDIA GPU to accelerate the entire processing pipeline.

Holoscan was originally focused on medical devices, and has since expanded into robotics, industrial inspection, scientific instruments, and other fields. Its value lies in organizing a wide range of low-level compute and data-transfer technologies into a single unified real-time processing framework.

## Why Holoscan?

In a traditional edge AI system, completing AI inference from raw sensor data usually passes through multiple processing stages. Take a machine vision application as an example: the image captured by the camera must go through driver reception, memory buffering, image preprocessing, AI inference, and post-processing before a detection result can be produced.

When a system connects multiple high-speed sensors, the traditional architecture tends to run into the following problems:

- **High data-transfer overhead:** repeated memory copies can consume a large amount of system resources.
- **Heavy CPU load:** data reception, conversion, and task scheduling can consume substantial CPU compute capacity.
- **High end-to-end latency:** even if the AI model infers quickly, the overall processing chain can still have significant latency.
- **Difficult multi-sensor fusion:** different sensor types use different data formats, transport protocols, and acquisition rates.
- **Insufficient real-time performance:** when multiple tasks run in parallel, varying system load can cause processing latency to fluctuate.

The design goal of Holoscan is not limited to accelerating AI inference. Instead, it optimizes the entire data-processing chain from sensor input to compute-result output. Compared with other acceleration frameworks, Holoscan pays more attention to the data input side.

## NVIDIA Holoscan Sensor Bridge

The [NVIDIA Holoscan Sensor Bridge (HSB)](https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction) is an Ethernet-based sensor technology designed for real-time data streaming, and to simplify high-speed sensor fusion and actuator integration on NVIDIA edge AI platforms. It provides standard APIs and open-source software that stream high-speed sensor data directly into GPU memory through an FPGA interface.

HSB can be used to integrate a variety of sensors and actuators, such as cameras, LiDAR, motors, and RF ADC/DAC. The exact supported interfaces depend on the FPGA hardware design and firmware implementation.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/hsb.PNG" alt="NVIDIA Holoscan Sensor Bridge architecture: sensors and actuators on the left, the HSB bridge in the middle, and edge and data center systems on the right" /></div>

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_transfer.PNG" alt="Comparison between traditional sensor data transfer routed through CPU memory and HSB-based direct transfer into GPU memory" /></div>

Note that HSB is not a mandatory requirement for using the Holoscan SDK. Developers can also acquire data through USB, MIPI CSI, GMSL, and other methods, and then feed it into the Holoscan software processing pipeline.

## NVIDIA Holoscan SDK

The [Holoscan SDK](https://docs.nvidia.com/clara-holoscan/sdk-user-guide/index.html) is a software development framework for real-time streaming data processing. It breaks down a complex data-processing task into independent compute units and connects them through a data-flow graph to form a complete application processing pipeline.

An **Operator** is the basic processing unit of a Holoscan application. Each Operator can handle one independent task, such as image acquisition, image format conversion, AI inference, data fusion, or visualization.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holoscan_software.PNG" alt="Holoscan SDK layered architecture: accelerated libraries, I/O/AI/visualization libraries, operators, Python/C++/Graph Composer interfaces, and reference applications" /></div>

It is worth noting that Holoscan SDK 5.x further strengthens the real-time data-processing architecture for Physical AI applications. It introduces the HoloMQ zero-copy inter-process communication mechanism and the Temporal Contract, allowing developers to describe more explicitly when a processing task is triggered, which input samples are selected, and how stale data is handled.

## How Is Low-Latency Real-Time Computing Achieved?

For Physical AI applications, compute capacity alone is not enough. Processing speed is not the only important metric; whether the system can complete data processing within the expected time is equally important. Holoscan optimizes the real-time compute capability of the whole system mainly through the following mechanisms.

### Zero-Copy Data Transfer

Traditional processing may require repeatedly copying data between different memory spaces. For high-resolution, high-frame-rate images and multi-channel sensor data, these copies introduce extra latency and memory-bandwidth consumption. Through zero-copy communication, GPU memory management, and compatible direct data-transfer technologies, Holoscan minimizes unnecessary data movement, so that more compute resources are spent on actual data-processing tasks.

### GPU Resource Isolation and CPU Core Pinning

When multiple AI models, vision algorithms, and control tasks run simultaneously, they may contend for GPU and CPU resources, causing task execution times to fluctuate. Holoscan can combine technologies such as CUDA Green Contexts and CPU core pinning to allocate compute resources properly and reduce interference between different compute tasks.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/data_flow.png" alt="GPU resource isolation with CUDA green contexts and CPU core pinning for concurrent sensing, fusion, and control tasks" /></div>

For example, you can assign corresponding GPU resources to visual perception, sensor fusion, and robot control tasks, and pin some compute tasks to dedicated CPU cores, so that other background tasks have less impact on the critical compute path.

The significance of this mechanism is not only reducing average latency, but also reducing latency jitter and improving the predictability of system operation.

### Multi-Rate Sensor Processing

In real-world applications, different sensors usually have different acquisition rates. Establishing correct timing relationships between data at different rates is a key challenge in multi-sensor fusion. Holoscan SDK 5.x uses temporal contracts to describe when operators execute, how input samples are selected, and how abnormal data is handled, and validates these rules before the pipeline runs. This helps developers build more reliable multi-rate sensor processing systems.

## HoloHub: Developer Ecosystem

[HoloHub](https://github.com/nvidia-holoscan/holohub) is the open developer ecosystem built around Holoscan. It provides developers with reference applications, development tutorials, functional modules, and performance benchmark resources.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/holohub.png" alt="HoloHub source registry and discovery center linking applications, tutorials, benchmarks, sensor bridge, finance, partner modules, the SDK, and the archive" /></div>

Developers can use these open-source resources to quickly learn how Holoscan applications are developed, and build their own real-time AI applications on top of existing examples.

## How Holoscan Relates to Other NVIDIA Stacks

NVIDIA already has many technical frameworks, including CUDA, TensorRT, DeepStream, and Isaac ROS. So where does Holoscan fit in the overall NVIDIA technology ecosystem?

These technologies do not replace one another; they are technical components targeting different layers and application requirements. For example, in a Jetson-based robot system, you can use Holoscan to build a real-time sensor processing pipeline, use TensorRT to accelerate AI model inference, and interact with robot navigation, motion planning, and control modules through ROS 2.

## Case Study: Building an Object Detection Workflow with Holoscan

After reviewing the basic concepts and working principles of Holoscan, let us walk through a simple object detection example to see how Holoscan builds a real-time AI application on Jetson.

This example uses the NVIDIA Jetson Orin Nano Super as the compute platform. It builds a video processing pipeline with the Holoscan SDK, accelerates the YOLOX Nano object detection model with TensorRT, and achieves real-time video decoding, object detection, and result visualization.

### Test Environment

| Item | Configuration |
|---|---|
| Hardware platform | Jetson Orin Nano Super 8GB |
| Operating system | JetPack 7.2 |
| Holoscan SDK | 5.1.0 (Core) |
| CUDA | 13.2 |
| TensorRT | 10.16 |
| AI model | YOLOX Nano |
| Inference precision | FP16 |
| Video resolution | 1280 × 720 |

### Workflow Design

In Holoscan, the complete object detection application can be split into three independent Operators connected through a data-flow graph.

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/workflow.png" alt="Object detection workflow: Video Input, Reader Operator, Detect Operator, Screen Operator, and Result Display" /></div>

Each Operator handles one relatively independent task.

- **Reader Operator:** reads a local video file, decodes the video using the Jetson hardware video decoder, and continuously outputs image data.
- **Detect Operator:** preprocesses the input image, calls TensorRT for AI inference, performs post-processing, and draws detection boxes, object classes, and confidence scores on the original image.
- **Screen Operator:** receives the processed image and the number of detected objects, and displays the detection results on the screen in real time.

With this modular design, developers can develop, debug, and reuse different Operators independently, and flexibly adjust the processing flow of the whole application according to actual requirements.

### Building the Application with Holoscan

The Holoscan SDK provides both Python and C++ development interfaces. Here we use Python as an example to show how to define Operators and build the data-flow graph.

First, we define an object detection Operator.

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

In the code above:

- `hs.Input()` and `hs.Output()` define the input and output ports of the Operator respectively.
- `compute()` defines the core processing logic of the Operator.
- `receive_data()` receives the image from the upstream Operator.
- `detector.draw()` calls the encapsulated TensorRT inference and post-processing routine in this example.
- `emit()` sends the processing result to the downstream Operator.

After defining all Operators, the following code organizes them into a complete object detection workflow.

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

As you can see, the processing logic of the whole application maps one-to-one to the data-flow graph above. The developer defines the function of each Operator, the data-passing relationships, and the execution conditions; Holoscan then organizes and schedules the application according to these definitions.

In addition, Holoscan 5.1 can control the execution rhythm of Operators through temporal contracts. For example, add the following code to the video reader Operator:

```Plain Text
def contract(self):
    return hs.Contract().trigger(
        hs.OnClock(period=hs.time.ms(33))
    ).complete_after(622)
```

This code sets the video reader Operator to trigger once every 33 milliseconds and to end after 622 executions, so the video is processed at a speed close to 30 FPS. In more complex multi-sensor applications, developers can also use temporal contracts to define trigger conditions, sample selection, and data synchronization rules for different sensor streams.

<div align="center"><img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/run.gif" alt="Real-time YOLOX Nano road vehicle detection on Jetson Orin Nano Super with bounding boxes, class labels, and confidence scores" /></div>

As shown above, the Jetson can recognize cars, trucks, and other objects on the road in real time, and annotate the position, class, and confidence of each object in the video frame.

In this experiment, the Jetson Orin Nano Super completed processing all 622 frames of the video, reaching an actual running frame rate of **30.3 FPS**, which meets the real-time processing requirement at the original playback speed of the video.

Throughout the process, video decoding, image preprocessing, AI inference, post-processing, and result display were all completed locally on the Jetson, without relying on cloud compute resources. This fully demonstrates the compute capability of Jetson in edge AI vision applications.

For the complete demo project, refer to: [Download the complete object detection example project (source code, model, and deployment instructions)](https://files.seeedstudio.com/wiki/reComputer-Jetson/holoscan/Jetson-Road-Demo.zip)

## Conclusion

As artificial intelligence gradually moves from the digital world to the physical world, the challenge facing edge computing devices is no longer just how to run larger AI models, but how to complete the entire compute process from environment perception to intelligent decision-making more efficiently and reliably. Holoscan can serve as an important technical foundation for building next-generation robots, intelligent medical devices, industrial vision systems, and Physical AI applications.

## References

- https://docs.nvidia.com/holoscan/sdk-user-guide/introduction/overview
- https://nvidia-holoscan.github.io/#overview
- https://docs.nvidia.com/holoscan/sensor-bridge/getting-started/introduction

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
