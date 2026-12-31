---
title: "Jetson JetPack 6.2 系统刷写与基础配置"
description: "移动机器人全栈课程：1.2 JetPack 烧录与基本配置"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_system_flashing_basic_configuration
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 1.2 JetPack 6.2 系统烧录与基本配置

> **目标硬件**：reComputer Robotics J501（AGX Orin 32GB），L4T 36.4.4 / JetPack 6.2.1
>
> **主机**：Ubuntu 22.04.5 LTS，x86_64

**学习目标**：完成 J501 的系统初始化，建立稳定的开发基线。

**硬件清单**：J501、USB-C 数据线、Ubuntu 主机。

**参考资料**：[Seeed Wiki — Robotics J501 硬件与快速入门](https://wiki.seeedstudio.com/cn/ai_robotics_recomputer_j501_robotics_getting_started/)

## 1.2.1 JetPack 6.2 组件概览

| 组件 | 版本   | 说明                              |
| --------- | --------- | ---------------------------------------- |
| L4T       | 36.4.4    | Linux 板级支持包（内核 + 驱动程序）             |
| CUDA      | 12.6.11   | GPU 并行计算框架         |
| cuDNN     | 9.3.0.75  | 深度学习加速库       |
| TensorRT  | 10.3.0.30 | 高性能推理优化器     |
| VPI       | 3.2.4     | 视觉编程接口             |
| Vulkan    | 1.3.204   | 图形/计算 API                     |
| OpenCV    | 4.8.0     | 计算机视觉库（不含 CUDA）        |
| PyTorch   | 2.11.0    | 深度学习框架（conda 环境） |
| FFmpeg    | 4.4.2     | 多媒体处理（支持硬件解码） |
| GStreamer | 1.20.3    | 多媒体管线框架            |

> **设备状态**：出厂时已预装 JetPack 6.2.1，无需重新烧录。如需重新烧录，请参阅下方第 1.2.2 节。

***

## 1.2.2 烧录 JetPack 操作系统

> 如果 J501 已预装系统，可以跳至第 1.2.3 节“系统验证”。

### (1) 前提条件

- Ubuntu 22.04 主机（非虚拟机）
- USB Type-C 数据线

### (2) 下载镜像

| JetPack | 模组        | GMSL | 下载链接                                                                                                                                          | SHA256      |
| ------- | ------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 6.2.1   | AGX Orin 64GB | ✅    | [下载](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4) | B858312B... |
| 6.2.1   | AGX Orin 32GB | ✅    | [下载](https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4) | e868fd8c... |

> 镜像文件较大。考虑到下载过程中的网络等因素，请在下载完成后使用 `sha256sum <filename>` 验证完整性。

### (3) 进入强制恢复模式

**步骤 1.** 使用 USB-C 数据线将 J501 的 **USB2.0 DEVICE 端口**连接到 Ubuntu 主机。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_usb_c_recovery.png" alt="USB-C connection for recovery" /></div>

**步骤 2.** 使用细针按住 RECOVERY 按钮。

**步骤 3.** 接通电源。

**步骤 4.** 松开 RECOVERY 按钮。

**步骤 5.** 在主机上运行 `lsusb`。出现以下输出表示已进入恢复模式：

- AGX Orin 32GB：`0955:7223 NVidia Corp`
- AGX Orin 64GB：`0955:7023 NVidia Corp`

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_lsusb_recovery.png" alt="lsusb recovery mode output" /></div>

### (4) 烧录系统

```bash
# [Host PC terminal] Run the following commands on the Ubuntu host
# Extract the image
cd <path-to-image>
sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz

# Run the flashing
cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

烧录成功时的输出：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_flash_success.png" alt="Flashing success output" /></div>

> 烧录命令的运行时间约为 2-10 分钟。

**初始配置：**使用 HDMI 线将 J501 连接到显示器，然后完成系统配置：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.2_System_Flashing_and_Basic_Configuration/images/1.2.2_hdmi_setup.png" alt="HDMI display setup" /></div>

> 烧录完成后，可以通过 HDMI + 键盘/鼠标、SSH 或调试串口连接 J501 来验证系统（参见 1.1.5 (1) 连接方式）。

***

## 1.2.3 系统验证

以下命令通过 SSH 在 J501 上执行，输出为实际验证结果。也可以在 J501 的本地终端中运行相同的命令。

### (1) L4T 版本

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/nv_tegra-release'
```

**实际输出：**

```
# R36 (release), REVISION: 4.4, GCID: 41062509, BOARD: generic, EABI: aarch64, DATE: Mon Jun 16 16:07:13 UTC 2025
# KERNEL_VARIANT: oot
TARGET_USERSPACE_LIB_DIR=nvidia
TARGET_USERSPACE_LIB_DIR_PATH=usr/lib/aarch64-linux-gnu/nvidia
# Seeed Image Name mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2025-11-04.tar.gz
# branch R36.4.4
# commit ID 36a8a761b8a88785372afc7bd6d4e70643b76677
```

### (2) 操作系统

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /etc/os-release'
```

**实际输出：**

```
PRETTY_NAME="Ubuntu 22.04.5 LTS"
NAME="Ubuntu"
VERSION_ID="22.04"
VERSION="22.04.5 LTS (Jammy Jellyfish)"
VERSION_CODENAME=jammy
ID=ubuntu
ID_LIKE=debian
UBUNTU_CODENAME=jammy
```

### (3) 内核版本

```bash
# [Host PC -> J501 SSH]
ssh J501 'uname -a'
```

**实际输出：**

```
Linux seeed-desktop 5.15.148-tegra #1 SMP PREEMPT Tue Nov 4 08:05:33 UTC 2025 aarch64 aarch64 aarch64 GNU/Linux
```

**解读：**Tegra 专用内核 5.15.148，支持 SMP（对称多处理）和 PREEMPT（抢占式调度），采用 aarch64 架构。

### (4) CPU 信息

```bash
# [Host PC -> J501 SSH]
ssh J501 'lscpu | head -20'
```

**实际输出：**

```
Architecture:                       aarch64
CPU op-mode(s):                     32-bit, 64-bit
Byte Order:                         Little Endian
CPU(s):                             8
On-line CPU(s) list:                0-7
Vendor ID:                          ARM
Model name:                         Cortex-A78AE
Model:                              1
Thread(s) per core:                 1
Core(s) per cluster:                4
Socket(s):                          -
Cluster(s):                         2
Stepping:                           r0p1
CPU max MHz:                        2188.8000
CPU min MHz:                        115.2000
BogoMIPS:                           62.50
Flags:                              fp asimd evtstrm aes pmull sha1 sha2 crc32 atomics fphp asimdhp ...
L1d cache:                          512 KiB (8 instances)
L1i cache:                          512 KiB (8 instances)
L2 cache:                           2 MiB (8 instances)
```

**解读：**8 核 Cortex-A78AE（2 个集群 × 4 核），最高频率为 2.2 GHz，支持 AES/SHA 硬件加速。

### (5) 内存与存储

```bash
# [Host PC -> J501 SSH]
ssh J501 'free -h; echo "---"; df -h'
```

**实际输出：**

```
               total        used        free      shared  buff/cache   available
Mem:            29Gi       3.1Gi        23Gi        82Mi       3.8Gi        26Gi
Swap:           14Gi          0B        14Gi
---
Filesystem       Size  Used Avail Use% Mounted on
/dev/nvme0n1p1   116G   43G   68G  39% /
tmpfs             15G  172K   15G   1% /dev/shm
tmpfs            6.0G   28M  6.0G   1% /run
/dev/nvme0n1p10   63M  110K   63M   1% /boot/efi
tmpfs            3.0G  144K  3.0G   1% /run/user/1000
```

**解读：**32 GB LPDDR5 内存（系统可见 29 GiB）、116 GB NVMe 固态硬盘（已使用 39%）、14 GB 交换空间（zram）。

### (6) GPU 状态

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvidia-smi'
```

**实际输出：**

```
Tue Jul 28 13:48:48 2026
+---------------------------------------------------------------------------------------+
| NVIDIA-SMI 540.4.0                Driver Version: 540.4.0      CUDA Version: 12.6     |
|-----------------------------------------+----------------------+----------------------+
| GPU  Name                 Persistence-M | Bus-Id        Disp.A | Volatile Uncorr. ECC |
| Fan  Temp   Perf          Pwr:Usage/Cap |         Memory-Usage | GPU-Util  Compute M. |
|=========================================+======================+======================|
|   0  Orin (nvgpu)                  N/A  | N/A              N/A |                  N/A |
| N/A   N/A  N/A               N/A /  N/A | Not Supported        |     N/A          N/A |
+-----------------------------------------+----------------------+----------------------+

+---------------------------------------------------------------------------------------+
| Processes:                                                                            |
|  No running processes found                                                           |
+---------------------------------------------------------------------------------------+
```

**说明：** GPU 名称为 Orin（nvgpu），驱动版本为 540.4.0，CUDA 版本为 12.6。在 Jetson 平台上，nvidia-smi 不显示温度、功耗或显存信息（与独立 GPU 不同，Jetson GPU 与 CPU 共享内存）。

***

## 1.2.4 CUDA 验证

### (1) CUDA SDK 版本

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/local/cuda-12.6/version.json | head -10'
```

**实际输出：**

```json
{
   "cuda" : {
      "name" : "CUDA SDK",
      "version" : "12.6.11"
   },
   "cuda_cccl" : {
      "name" : "CUDA C++ Core Compute Libraries",
      "version" : "12.6.37"
   },
   "cuda_compat" : {
      "name" : "CUDA Specific Libraries",
      "version" : "12.6.36890662"
   },
```

### (2) NVCC 编译器

```bash
# [Host PC -> J501 SSH]
ssh J501 '/usr/local/cuda/bin/nvcc --version'
```

**实际输出：**

```
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2024 NVIDIA Corporation
Built on Wed_Aug_14_10:14:07_PDT_2024
Cuda compilation tools, release 12.6, V12.6.68
Build cuda_12.6.r12.6/compiler.34714021_0
```

**说明：** CUDA SDK 版本为 12.6.11，NVCC 编译器版本为 12.6.68，构建日期为 2024-08-14。

> **提示**：`nvcc` 默认不在 PATH 中。将其添加到 `~/.bashrc`：`export PATH=/usr/local/cuda/bin:$PATH`

***

## 1.2.5 cuDNN 验证

### (1) 软件包版本

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i cudnn'
```

**实际输出：**

```
ii  libcudnn9-cuda-12     9.3.0.75-1   arm64   cuDNN runtime libraries for CUDA 12.6
ii  libcudnn9-dev-cuda-12 9.3.0.75-1   arm64   cuDNN development headers for CUDA 12.6
ii  libcudnn9-samples     9.3.0.75-1   all     cuDNN samples
ii  nvidia-cudnn          6.2.1+b38    arm64   NVIDIA CUDNN Meta Package
ii  nvidia-cudnn-dev      6.2.1+b38    arm64   NVIDIA CUDNN dev Meta Package
```

### (2) 头文件版本

```bash
# [Host PC -> J501 SSH]
ssh J501 'cat /usr/include/cudnn_version.h | grep CUDNN_MAJOR -A2'
```

**实际输出：**

```c
#define CUDNN_MAJOR 9
#define CUDNN_MINOR 3
#define CUDNN_PATCHLEVEL 0
```

**说明：** cuDNN 版本为 9.3.0

***

## 1.2.6 TensorRT 验证

### (1) 软件包版本

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i "tensorrt\|libnvinfer" | head -10'
```

**实际输出：**

```
ii  libnvinfer-bin          10.3.0.30-1+cuda12.5  arm64  TensorRT binaries
ii  libnvinfer-dev          10.3.0.30-1+cuda12.5  arm64  TensorRT development libraries
ii  libnvinfer-dispatch10   10.3.0.30-1+cuda12.5  arm64  TensorRT dispatch runtime
ii  libnvinfer-headers-dev  10.3.0.30-1+cuda12.5  arm64  TensorRT development headers
ii  libnvinfer-lean10       10.3.0.30-1+cuda12.5  arm64  TensorRT lean runtime
ii  libnvinfer-plugin10     10.3.0.30-1+cuda12.5  arm64  TensorRT plugin libraries
```

### (2) Python 绑定

```bash
# [Host PC -> J501 SSH]
ssh J501 'python3 -c "import tensorrt; print(tensorrt.__version__)"'
```

**实际输出：**

```
10.3.0
```

### (3) trtexec 工具位置

```bash
# [Host PC -> J501 SSH]
ssh J501 'ls /usr/src/tensorrt/bin/trtexec'
```

**实际输出：**

```
/usr/src/tensorrt/bin/trtexec
```

> **提示**：`trtexec` 不在默认 PATH 中。使用时请指定完整路径，或添加 `export PATH=/usr/src/tensorrt/bin:$PATH`。

***

## 1.2.7 其他关键库的验证

### (1) VPI

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vpi | head -5'
```

**实际输出：**

```
ii  libnvvpi3           3.2.4       arm64  NVIDIA Vision Programming Interface library
ii  nvidia-vpi          6.2.1+b38   arm64  NVIDIA Vpi Meta Package
ii  python3.10-vpi3     3.2.4       arm64  NVIDIA VPI python 3.10 bindings
ii  vpi3-dev            3.2.4       arm64  NVIDIA VPI C/C++ development library
```

### (2) OpenCV

```bash
# [Host PC -> J501 SSH]
ssh J501 'python3 -c "import cv2; print(cv2.__version__)"'
```

**实际输出：**

```
4.8.0
```

> **注意**：系统自带的 OpenCV 4.8.0 **不包含 CUDA 加速功能**。如果需要支持 CUDA 加速的版本，必须自行编译或在容器中使用。M4 模块将详细介绍此内容。

### (3) Vulkan

```bash
# [Host PC -> J501 SSH]
ssh J501 'dpkg -l | grep -i vulkan | head -5'
```

**实际输出：**

```
ii  libvulkan-dev:arm64        1.3.204.1-2              arm64  Vulkan loader dev files
ii  libvulkan1:arm64           1.3.204.1-2              arm64  Vulkan loader library
ii  nvidia-l4t-vulkan-sc     36.4.4-20250616085344    arm64  NVIDIA Vulkan SC runtime
```

### (4) PyTorch（conda py310 环境）

```bash
# [Host PC -> J501 SSH]
ssh J501 '/home/seeed/miniconda3/envs/py310/bin/python -c "import torch; print(torch.__version__); print(torch.cuda.is_available()); print(torch.cuda.get_device_name(0))"'
```

**实际输出：**

```
2.11.0
True
Orin
```

**说明：** PyTorch 版本为 2.11.0，CUDA 可用，GPU 设备名称为 Orin。

***

## 1.2.8 jetson-stats 概览

```bash
# [Host PC -> J501 SSH]
ssh J501 'jetson_release'
```

**实际输出：**

```
Software part of jetson-stats 4.3.2 - (c) 2024, Raffaello Bonghi
Jetpack missing!
 - Model: NVIDIA Jetson AGX Orin Developer Kit
 - L4T: 36.4.4
NV Power Mode[3]: MODE_40W
Serial Number: [XXX Show with: jetson_release -s XXX]
Hardware:
 - P-Number: p3701-0004
 - Module: NVIDIA Jetson AGX Orin (32GB ram)
Platform:
 - Distribution: Ubuntu 22.04 Jammy Jellyfish
 - Release: 5.15.148-tegra
jtop:
 - Version: 4.3.2
 - Service: Active
Libraries:
 - CUDA: 12.6.68
 - cuDNN: 9.3.0.75
 - TensorRT: 10.3.0.30
 - VPI: 3.2.4
 - Vulkan: 1.3.204
 - OpenCV: 4.8.0 - with CUDA: NO
```

> **注意**：`Jetpack missing!` 是 jetson-stats 4.3.2 对 JetPack 6.2 的识别或兼容性问题，不影响实际使用。

***

## 1.2.9 功耗模式配置

### (1) 检查当前模式

```bash
# [Host PC -> J501 SSH]
ssh J501 'nvpmodel -q'
```

**实际输出：**

```
NV Power Mode: MODE_40W
3
```

### (2) 切换到 MAXN 模式

MAXN 模式可释放全部算力（\~60W），适用于 AI 推理和密集计算：

```bash
# [J501 local terminal] sudo required; it is recommended to run this in the J501 display terminal or serial terminal
sudo nvpmodel -m 0
```

### (3) 锁定最高频率

```bash
# [J501 local terminal] sudo required
sudo jetson_clocks
```

将所有 CPU/GPU/EMC 频率锁定在最大值，确保性能稳定且不降频。

> **注意**：切换到 MAXN 之前，请确保已安装散热风扇。在 MAXN 模式下，温度可能达到 55-65°C。如果通过 SSH 使用 sudo 时遇到密码问题，请改用 J501 显示终端进行操作。

### (4) 功耗模式参考表

| 模式 | 名称      | 功耗 | 使用场景                     |
| ---- | --------- | ----- | ----------------------------- |
| 0    | MAXN      | \~60W | AI 推理、密集计算 |
| 1    | MODE\_30W | \~30W | 轻量任务、节能     |
| 2    | MODE\_50W | \~50W | 均衡模式                 |
| 3    | MODE\_40W | \~40W | 日常使用（当前）           |

***

## 1.2.10 性能基准测试

### (1) SSD 读写基准测试

```bash
# [Host PC -> J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**实际输出：**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**结果：NVMe SSD 写入速度为 335 MB/s**

### (2) TensorRT 推理基准测试

```bash
# [J501 local terminal] An ONNX model file is required
/usr/src/tensorrt/bin/trtexec --onnx=<model.onnx> --fp16 --iterations=100 --workspace=4096
```

> M4 模块将使用从 YOLO 导出的 ONNX 模型运行完整的基准测试。使用 `--help` 查看 `trtexec` 的详细参数。

***

## 1.2.11 烧录后安装缺失的软件

Seeed 出厂镜像预装了核心 JetPack 组件（CUDA/cuDNN/TensorRT/VPI/OpenCV/PyTorch/jetson-stats/can-utils 等），但以下软件**未预装**。后续模块将需要这些软件，因此此处提供安装命令。

### (1) Docker Engine + NVIDIA Container Toolkit

Docker 和 NVIDIA Container Toolkit 是第 1.3 节中容器化开发环境的基础，烧录后尚未安装。

```bash
# [J501 local terminal] Install Docker Engine
# 1. Add the official Docker GPG key
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# 2. Add the Docker apt repository
echo "deb [arch=arm64 signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 3. Install Docker
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# 4. Add the current user to the docker group (run docker without sudo)
sudo usermod -aG docker $USER
# Log out and log back in, or run newgrp docker, for this to take effect

# 5. Verify
docker --version
# Expected: Docker version 27.x or higher
```

```bash
# [J501 local terminal] Install NVIDIA Container Toolkit (GPU passthrough)
# 1. Add the NVIDIA Container Toolkit repository
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
  sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \
  sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list

# 2. Install
sudo apt-get update
sudo apt-get install -y nvidia-container-toolkit

# 3. Configure the Docker runtime
sudo nvidia-ctk runtime configure --runtime=docker
sudo systemctl restart docker

# 4. Verify GPU passthrough
docker run --rm --runtime=nvidia --gpus all ubuntu nvidia-smi
# Expected: Orin GPU information is displayed
```

### (2) ROS 2 Humble

ROS 2 Humble 是第 1.4 节及后续所有机器人模块的基础，烧录后并未安装。建议使用 **FishROS 一键安装**（社区提供的 ROS 一键安装工具），它会自动处理软件源和依赖项，适合快速入门。也可以选择官方手动安装方式。

#### 方案一：FishROS 一键安装（推荐）

```bash
# [J501 local terminal] One-click install ROS 2 Humble with FishROS
# 1. Run the one-click installation script
wget http://fishros.com/install -O fishros && . fishros

# 2. Select the following in the interactive menu:
#    [1] One-click install ROS
#    [2] humble
#    [1] Desktop version (includes rviz, rqt and other tools)
#    [Y] Configure Chinese mirror sources (faster downloads)

# 3. After installation completes, the script automatically writes environment variables to ~/.bashrc
#    Verify
source ~/.bashrc
ros2 --version 2>/dev/null || ros2 doctor --report | head -5
# Expected: ROS 2 Humble environment information is displayed
```

> **注意**：FishROS 脚本会自动完成所有步骤，包括添加 apt 软件源、导入 GPG 密钥、安装 ROS 2 Humble 桌面版和配置环境变量等，同时使用国内镜像源加速下载。适合初学者快速搭建环境。

#### 方案二：官方手动安装

```bash
# [J501 local terminal] Install ROS 2 Humble from the official sources
# 1. Add the ROS 2 apt repository
sudo apt update && sudo apt install -y software-properties-common
sudo add-apt-repository universe
sudo apt update && sudo apt install -y curl gnupg lsb-release
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg
echo "deb [arch=arm64 signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# 2. Install the ROS 2 Humble desktop full version (includes rviz, rqt and other tools)
sudo apt update
sudo apt install -y ros-humble-desktop

# 3. Install development tools
sudo apt install -y python3-colcon-common-extensions python3-rosdep python3-vcstool
sudo rosdep init
rosdep update

# 4. Configure environment variables (write to ~/.bashrc)
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc

# 5. Verify
ros2 --version 2>/dev/null || ros2 doctor --report | head -5
# Expected: ROS 2 Humble environment information is displayed
```

> **注意**：在中国境内的网络环境下，官方软件源可能速度较慢。如果遇到超时，请使用方案一（FishROS）或自行替换为国内镜像源。

### (3) htop（系统监控）

```bash
# [J501 local terminal] Install htop
sudo apt install -y htop
# Verify
htop
```

### (4) 软件预装速查表

| 软件     | 预装情况         | 版本   | 位置                   | 备注                      |
| ------------ | -------------------- | --------- | -------------------------- | -------------------------- |
| CUDA         | ✅ 已预装       | 12.6.11   | /usr/local/cuda-12.6       | JetPack 组件          |
| cuDNN        | ✅ 已预装       | 9.3.0.75  | /usr/lib/aarch64-linux-gnu | JetPack 组件          |
| TensorRT     | ✅ 已预装       | 10.3.0.30 | /usr/src/tensorrt          | JetPack 组件          |
| VPI          | ✅ 已预装       | 3.2.4     | /usr/lib                   | JetPack 组件          |
| OpenCV       | ✅ 已预装       | 4.8.0     | 系统 python3             | 无 CUDA 加速       |
| PyTorch      | ✅ 已预装       | 2.11.0    | conda py310 环境    | Seeed 预装         |
| Miniconda3   | ✅ 已预装       | -         | \~/miniconda3              | Seeed 预装         |
| jetson-stats | ✅ 已预装       | 4.3.2     | /usr/local/bin             | jtop 服务运行中       |
| FFmpeg       | ✅ 已预装       | 4.4.2     | /usr/bin                   | 支持硬件解码     |
| GStreamer    | ✅ 已预装       | 1.20.3    | /usr/bin                   | -                          |
| can-utils    | ✅ 已预装       | 2020.11.0 | /usr/bin                   | candump/cansend 等      |
| cmake        | ✅ 已预装       | 3.22.1    | /usr/bin                   | -                          |
| git          | ✅ 已预装       | 2.34.1    | /usr/bin                   | -                          |
| iperf3       | ✅ 已预装       | -         | /usr/bin                   | 网络测速      |
| nvme CLI     | ✅ 已预装       | -         | /usr/sbin                  | NVMe 管理            |
| **Docker**   | ❌ **未预装** | -       | -                          | 参见 (1) 中的安装命令 |
| **ROS 2**    | ❌ **未预装** | -       | -                          | 参见 (2) 中的安装命令 |
| **htop**     | ❌ **未预装** | -       | -                          | 参见 (3) 中的安装命令 |

***

## 1.2.12 系统环境概览表

| 项目       | 值                                | 验证命令                    |
| ---------- | ------------------------------------ | --------------------------------------- |
| 设备型号 | NVIDIA Jetson AGX Orin 开发者套件 | `cat /proc/device-tree/model`       |
| 模块     | AGX Orin 32GB (p3701-0004)           | `jetson_release`                        |
| SoC        | NVIDIA Tegra234                      | `cat /proc/device-tree/compatible`      |
| 序列号 | 1424225004690                     | `cat /proc/device-tree/serial-number`   |
| 操作系统 | Ubuntu 22.04.5 LTS             | `cat /etc/os-release`                   |
| 内核     | 5.15.148-tegra                       | `uname -r`                              |
| L4T        | R36.4.4                              | `cat /etc/nv_tegra_release`             |
| JetPack    | 6.2.1                                | 镜像文件名                         |
| CPU        | 8 核 Cortex-A78AE @ 2.2GHz         | `lscpu`                                 |
| GPU        | Orin (nvgpu)，驱动程序 540.4.0         | `nvidia-smi`                            |
| 内存     | 29GiB (32GB LPDDR5)                  | `free -h`                               |
| 存储    | NVMe 119GB（已使用 39%）                | `df -h`                                 |
| CUDA       | 12.6.11 (NVCC 12.6.68)               | `nvcc --version`                        |
| cuDNN      | 9.3.0.75                             | `dpkg -l \| grep cudnn`                 |
| TensorRT   | 10.3.0.30                            | `python3 -c "import tensorrt"`          |
| VPI        | 3.2.4                                | `dpkg -l \| grep vpi`                   |
| OpenCV     | 4.8.0（无 CUDA）                      | `python3 -c "import cv2"`               |
| Vulkan     | 1.3.204                              | `dpkg -l \| grep vulkan`                |
| PyTorch    | 2.11.0 (conda py310)                 | `python -c "import torch"`              |
| 电源模式 | MODE\_40W（模式 3）                   | `nvpmodel -q`                           |
| SSD 写入速度  | 335 MB/s                             | `dd if=/dev/zero ...`                   |

***

## 1.2.13 常见问题

| 问题                               | 原因                              | 解决方案                                                     |
| ----------------------------------- | ---------------------------------- | ------------------------------------------------------------ |
| 找不到 `nvcc` 命令            | 不在 PATH 中                    | `export PATH=/usr/local/cuda/bin:$PATH`                      |
| 找不到 `trtexec` 命令         | 不在 PATH 中                    | `export PATH=/usr/src/tensorrt/bin:$PATH`                    |
| `nvpmodel -m 0` 需要密码 | 未配置通过 SSH 免密使用 sudo      | 在 J501 显示终端中运行，或配置免密 sudo |
| `jetson_clocks` 报错          | 未以 root 身份运行                | `sudo jetson_clocks`                                         |
| SSH 连接超时            | l4tbr0 路由冲突            | `sudo nmcli connection modify l4tbr0 ipv4.method disabled`   |
| OpenCV 不支持 CUDA          | 系统软件包不包含 CUDA | 自行编译或使用容器（M4 中介绍） |
| `jetson_release` 显示缺少 JetPack | jetson-stats 版本兼容性问题 | 不影响使用，直接忽略即可                    |

***

## 1.1 和 1.2 交付成果

完成这两节后，你应具备：

1. **接口功能参考表**（1.1.7）——供 M2/M3 中的硬件集成参考
2. **接线拓扑图**（1.1.8）——供系统集成参考
3. **系统环境概览表**（1.2.12）——后续模块的验证基准
4. **烧录能力**（1.2.2）——能够独立重新烧录 J501 系统
5. **性能配置能力**（1.2.9）——能够根据场景切换电源模式并锁定频率
6. **软件安装**（1.2.11）——安装 Docker / ROS 2 / htop 等软件

***

---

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
