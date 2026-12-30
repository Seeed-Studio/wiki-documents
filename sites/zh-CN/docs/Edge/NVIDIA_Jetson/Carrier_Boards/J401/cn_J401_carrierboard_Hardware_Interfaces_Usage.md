---
description: reComputer J401 提供 Jetson Orin Nano/NX 接口，包括千兆以太网、四个 USB 3.2 Type-A 端口、USB 2.0 Type-C、CAN，以及用于 SSD 和 Wi-Fi 的 M.2 插槽。
title: Jetson reComputer J401 硬件接口使用指南
tags:
  - J401 载板
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /J401_carrierboard_Hardware_Interfaces_Usage
last_update:
  date: 04/29/2024
  author: Jiahao
createdAt: '2024-05-13'
updatedAt: '2026-04-28'
url: https://wiki.seeedstudio.com/cn/J401_carrierboard_Hardware_Interfaces_Usage/
---
## 简介

**[reComputer J401 载板](https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html)** 支持 **NVIDIA Jetson Orin Nano/NX（[Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**、**[Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)）**，性能卓越，专为轻松应对复杂的边缘计算任务而设计。它是开发工业自动化系统、构建强大 AI 应用等场景的理想选择。

它配备 1 个**千兆以太网端口**，可实现高速网络连接。此外，它还配备 4 个 **USB 3.2 Type-A（10Gbps）端口**、1 个 **USB 2.0 Type-C 端口**和 1 个 **CAN 接口**，提供多种连接选项。该扩展板配备 1 个用于 SSD 的 **M.2 Key M 2280** 插槽（随附 128GB NVMe 2280 SSD）和 1 个用于扩展 LTE 无线连接的 **M.2 Key E** 插槽。

此外，该板还支持多种外设。它配备 2 个 **15 针 MIPI-CSI** 接口和 1 个 **HDMI 2.1** 接口，用于连接摄像头和显示器，让用户能够采集和显示高质量视频内容。它还配备一个 **5V PWM 风扇排针**、一个 **RTC 插座**和一个 **2 针 RTC 排针**。

该板支持 **9-19V 直流电**的宽输入电压范围，可灵活应用于各种计算任务。其工作温度范围为 -10°C 至 60°C。

<div align="center"><img width ="1000" src="https://wdcdn.qpic.cn/MTY4ODg1NTkyNTI4NTE1NA_356376_xs4inuEPMdjVeyj__1679475367?w=1200&h=1335" alt="Jetson reComputer J401 接口介绍示意图"/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-J401-Carrier-Board-for-Jetson-Orin-NX-Orin-Nano-p-5636.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
</a></div>

有关更多配件建议，请参阅 [reComputer J401 配件组合页面](https://www.seeedstudio.com/reComputer-Classic-Optional-Accessories-NVIDIA-Jetson-Orin-Powered-Edge-AI-Box.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6InJlY29tcHUiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjoxLCJjX3RvdGFsX3Jlc3VsdHMiOjg4LCJjX3NlYXJjaF9yZXN1bHRfdHlwZSI6IlByb2R1Y3QiLCJjX3NlYXJjaF9maWx0ZXJzIjoic3RvcmVDb2RlOltyZXRhaWxlcl0ifQ%3D%3D)。

## 260 针 SODIMM

260 针 SODIMM 的主要功能是将载板与 **[NVIDIA Jetson Orin Nano 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html?___store=retailer)/[NVIDIA Jetson Orin Nano 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html)**、**[NVIDIA Jetson Orin NX 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)/[NVIDIA Jetson Orin NX 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)** 连接。

### 连接概览

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/Jetson-connect-J401.gif" alt="reComputer J401 端口和线缆的 Jetson 连接概览"/></div>

:::note
如果连接正确，接入电源适配器后，您将看到电源指示灯亮起。
:::

## M.2 Key M

M.2 Key M 是一种 M.2 接口的物理和电气布局规范，支持通过 PCIe（高速外围组件互连）接口进行高速数据传输。M.2 Key M 接口通常用于将固态硬盘（SSD）和其他高性能扩展卡连接到主板或其他主机设备。“Key M”指的是 M.2 接口的特定引脚配置和防呆设计，它决定了可以连接的设备类型。

### 支持的 SSD 如下

- [128GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-6265.html)

### 连接概览

如果您想拆下随附的 SSD 并安装新的 SSD，可以按照以下步骤操作。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-Install-new-ssd.gif" alt="正在将新 SSD 安装到 reComputer J401"/></div>

### 使用方法

我们将介绍如何对已连接的 SSD 进行简单的基准测试。

- **步骤 1：** 执行以下命令检查写入速度。

```sh
sudo dd if=/dev/zero of=/home/nvidia/test bs=1M count=512 conv=fdatasync
```

- **步骤 2：** 执行以下命令检查读取速度。请确保在执行上述写入速度测试命令后再执行这些命令。

```sh
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sudo dd if=/home/nvidia/test of=/dev/null bs=1M count=512
```

## M.2 Key E

M.2 Key E 是一种 M.2 接口的物理和电气布局规范，支持 Wi-Fi 和蓝牙网卡等无线通信模块。“Key E”指的是 M.2 接口的特定引脚配置和防呆设计，针对无线网络设备进行了优化。M.2 Key E 接口常见于主板和其他需要无线连接功能的设备。这里我们推荐使用 [Intel Wi-Fi/蓝牙](https://www.seeedstudio.com/RTL8822CE-Wireless-NIC-Kits-for-Nvidia-Jetson-Orin.html?qid=eyJjX3NlYXJjaF9xdWVyeSI6Ijg4MjIiLCJjX3NlYXJjaF9yZXN1bHRfcG9zIjozLCJjX3RvdGFsX3Jlc3VsdHMiOjQsImNfc2VhcmNoX3Jlc3VsdF90eXBlIjoiUHJvZHVjdCIsImNfc2VhcmNoX2ZpbHRlcnMiOiJzdG9yZUNvZGU6W3JldGFpbGVyXSJ9)模块。

### 连接概览

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-wifi-model.gif" alt="将 Wi-Fi 模块连接到 reComputer J401"/></div>

### 使用方法

安装 Wi-Fi/蓝牙模块后，您可以在右上角看到 Wi-Fi/蓝牙图标。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-bluetooth-test.gif" alt="测试 reComputer J401 上的 Wi-Fi 和 Bluetooth 功能"/></div>

#### Wi-Fi 测试

```
ifconfig
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-wifi-test.png" alt="reComputer J401 的 Wi-Fi 测试结果或设置"/></div>

#### 蓝牙测试

```
bluetoothctl
power on   #open bluetooth
agent on   #registe agent
scan on    #search other bluetooths
connect xx:xx:xx:xx #connect target bluetooth
paired-devices #show all paired devices
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-bluetooth-test.png" alt="reComputer J401 的蓝牙测试结果或设置"/></div>

## CSI 摄像头

CSI 是摄像头串行接口的缩写。它是一种规范，描述了用于将视频数据从图像传感器传输到主处理器的串行通信接口。CSI 常用于移动设备、摄像头和嵌入式系统，以便高速、高效地传输图像和视频数据，供处理和分析使用。

### 支持的摄像头如下

- IMX219 摄像头

  - [Raspberry Pi Camera V2](https://www.seeedstudio.com/Raspberry-Pi-Camera-Module-V2.html)

  <!-- - [IMX219-130 800 万像素摄像头，视场角 130°](https://www.seeedstudio.com/IMX219-130-Camera-130-FOV-Applicable-for-Jetson-Nano-p-4606.html)
  - [IMX219-160 800 万像素摄像头，视场角 160°](https://www.seeedstudio.com/IMX219-160-Camera-160-FOV-Applicable-for-Jetson-Nano-p-4603.html)
  - [IMX219-200 800 万像素摄像头，视场角 200°](https://www.seeedstudio.com/IMX219-200-Camera-200-FOV-Applicable-for-Jetson-Nano-p-4609.html) -->

  - [IMX219-77 800 万像素摄像头，视场角 77°](https://www.seeedstudio.com/IMX219-77-Camera-77-FOV-Applicable-for-Jetson-Nano-p-4608.html)
  - [IMX219 M12/CS 接口 CMOS 摄像头模块](https://www.seeedstudio.com/IMX-219-CMOS-camera-module-M12-and-CS-camera-available-p-5372.html)
  - [IMX219-83 800 万像素 3D 立体摄像头模块](https://www.seeedstudio.com/IMX219-83-Stereo-Camera-8MP-Binocular-Camera-Module-Depth-Vision-Applicable-for-Jetson-Nano-p-4610.html)
  - [IMX219-77IR 800 万像素红外夜视摄像头，视场角 77°](https://www.seeedstudio.com/IMX219-77IR-Camera-77-FOV-Infrared-Applicable-for-Jetson-Nano-p-4607.html)
  - [IMX219-160IR 800 万像素摄像头，视场角 160°](https://www.seeedstudio.com/IMX219-160IR-Camera160-FOV-Infrared-Applicable-for-Jetson-Nano-p-4602.html)

- IMX477 摄像头

  - [Raspberry Pi 高质量摄像头](https://www.seeedstudio.com/Raspberry-Pi-High-Quality-Cam-p-4463.html)
  - [Raspberry Pi 高质量摄像头 - M12 接口](https://www.seeedstudio.com/Raspberry-Pi-HQ-Camera-M12-mount-p-5578.html)
  - [适用于 Raspberry Pi 的高质量摄像头](https://www.seeedstudio.com/High-Quality-Camera-For-Raspberry-Pi-Compute-Module-Jetson-Nano-p-4729.html)

### 连接概览

这里的 2 个 CSI 摄像头接口标记为 **CAM0 和 CAM1**。您可以将一个摄像头连接到其中任意一个接口，也可以同时将 2 个摄像头连接到两个接口。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/camera-connect-J401.gif" alt="将摄像头模块连接到 reComputer J401"/></div>

### 使用方法

默认的 `recomputer-orin.conf` 镜像已选择双 IMX219 覆盖配置。要选择其他受支持的摄像头布局，请打开 Jetson-IO，保存所选配置后再重启。有关目标和覆盖配置的详细信息，请参阅[面向开发者的 CSI 配置](#面向开发者的-CSI-配置)。

```sh
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-cameral.gif" alt="reComputer J401 上的摄像头使用或测试输出" /></div>

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="Method 1" label="方法 1">

对于 CAM0（检测到两个摄像头时，通常为 Argus 传感器 ID 0）

```sh
nvgstcapture-1.0 --sensor-id=0
```

对于 CAM1（检测到两个摄像头时，通常为 Argus 传感器 ID 1）

```sh
nvgstcapture-1.0 --sensor-id=1
```

:::note
如果要进一步更改摄像头设置，可以输入 **"nvgstcapture-1.0 --help"** 查看所有可配置选项。
:::
</TabItem>

<TabItem value="Method 2" label="方法 2">

对于 CAM0（检测到两个摄像头时，通常为 Argus 传感器 ID 0）

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=0 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

对于 CAM1（检测到两个摄像头时，通常为 Argus 传感器 ID 1）

```sh
gst-launch-1.0 nvarguscamerasrc sensor-id=1 ! 'video/x-raw(memory:NVMM),width=1920, height=1080, framerate=20/1, format=NV12' ! nvvidconv ! xvimagesink
```

:::note
如果要进一步更改摄像头设置，可以修改**宽度、高度、帧率、格式**等参数。
:::
</TabItem>
</Tabs>

### 面向开发者的 CSI 配置

本节介绍 **Seeed JetPack 6.2 / L4T 36.4.3** BSP 及其 `recomputer-orin.conf` 目标。请使用与已安装系统相同 BSP 版本的源代码和 DTB。四摄像头 Super 载板使用不同的目标；请参阅 [Super CSI 配置](/cn/recomputer_jetson_super_hardware_interfaces_usage#面向开发者的-CSI-配置)。

#### 板卡配置和源文件

以下路径均相对于解压后的 Seeed BSP 中的 `Linux_for_Tegra/`：

| 项目 | 文件或设置 |
| --- | --- |
| 烧录目标 | `recomputer-orin.conf`（目标名称：`recomputer-orin`） |
| 基础 DTB 示例，Orin NX 16GB | `kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb` |
| 默认摄像头覆盖文件 | `OVERLAY_DTB_FILE` 中的 `tegra234-p3767-camera-p3768-imx219-dual-seeed.dtbo` |
| 板卡 DTS | `source/hardware/nvidia/t23x/nv-public/nv-platform/tegra234-j401-p3768-0000+p3767-recomputer-common.dts` |
| 摄像头覆盖文件源代码 | `source/hardware/nvidia/t23x/nv-public/overlay/tegra234-p3767-camera-p3768-imx219-dual-seeed.dts` |
| 包含的传感器模式和拓扑图 | 同一覆盖文件目录中的 `tegra234-camera-rbpcv2-imx219.dtsi` |

该 `.conf` 引入 `p3768-0000-p3767-0000-a0.conf`，根据检测到的模块 SKU 选择 `DTB_FILE`，并将 `TBCDTB_FILE` 设置为该 DTB。不要对所有模块都使用示例中的 `0000` DTB。替换 `OVERLAY_DTB_FILE` 中的摄像头条目时，请保留 HDMI 和其他系统覆盖文件。

#### 连接器、I²C 和 GPIO 映射

每个 15 针连接器提供**两条 CSI 数据通道**。应用包含文件和覆盖设置后，双 IMX219 覆盖文件生成以下映射：

| 连接器 | `/bus@0/` 下的传感器节点 | CSI 接口 / `port-index` | `lane_polarity` | `reset-gpios` 中的 PWDN | 摄像头模块 |
| --- | --- | --- | --- | --- | --- |
| CAM0 | `cam_i2cmux/i2c@0/rbpcv2_imx219_a@10` | `serial_a` / `0` | `"6"` | `&gpio TEGRA234_MAIN_GPIO(H, 6)` | `module0` |
| CAM1 | `cam_i2cmux/i2c@1/rbpcv2_imx219_c@10` | `serial_c` / `2` | 未指定 | `&gpio TEGRA234_MAIN_GPIO(AC, 0)` | `module1` |

两个传感器均使用 I²C 地址 `0x10`。`cam_i2cmux` 是一个 `i2c-mux-gpio`，其父节点为 `&cam_i2c`（`/bus@0/i2c@3180000`）；其选择线为 `&gpio_aon TEGRA234_AON_GPIO(CC, 3) GPIO_ACTIVE_HIGH`。该多路复用器隔离两个具有相同地址的传感器。其 `i2c@0` 和 `i2c@1` 子节点索引**不是 Linux I²C 适配器编号**；请使用下方的运行时检查来查找这些编号。

Argus `sensor-id` 遵循摄像头枚举顺序：检测到两个传感器时，参考模块顺序为先 CAM0 后 CAM1。传感器缺失可能会改变可用索引。Linux I²C 适配器编号和 `/dev/videoN` 编号是独立的；两者均不能决定 Argus ID。

此 BSP 中的复位说明符使用 `GPIO_ACTIVE_HIGH`。`H,6` 和 `AC,0` 分别编码 DT GPIO 偏移量 62 和 160。这些值是相对于控制器的设备树说明符，**不是可复制到 `gpioset` 中的偏移量**。请检查 `gpioinfo`，并让传感器驱动程序管理其电源和复位线。

:::note
随附的 NVIDIA IMX219 DTSI 最初将第一个传感器描述为位于 `serial_b`。Seeed 双摄像头覆盖文件将其**所有模式**更改为 `serial_a`，并将传感器、NVCSI 输入和 VI 端点的 `port-index` 更改为 `0`。仅查看随附的 DTSI 会得到错误的 CAM0 映射。在 A 上保留 `lane_polarity = "6"`；不要将其复制到 C，因为此参考配置中 C 没有该属性。
:::

#### 适配传感器或更改摄像头布局

请从完整的 Seeed 覆盖文件入手，包括其传感器模式和媒体拓扑图。BSP 还为双 IMX477 布局提供了 `tegra234-p3767-camera-p3768-imx477-dual-seeed.dts`。新传感器还需要匹配的内核驱动程序和正确的传感器时序；仅更改 `compatible` 是不够的。

请确保以下设置保持一致：

- **传感器节点：**多路复用器分支、I²C `reg`、驱动程序 `compatible`、时钟、电源和 `reset-gpios` 必须与硬件和驱动程序匹配。
- **每个 `modeN`：**`num_lanes = "2"`、连接器的 `tegra_sinterface`、通道极性、像素格式、分辨率、`pix_clk_hz`、行长度以及帧和曝光限制必须与传感器模式匹配。使用现有受支持的传感器时，请保留提供的模式表。
- **媒体拓扑图：**通过相互引用的 `remote-endpoint` 连接传感器输出 ↔ NVCSI 输入，再连接 NVCSI 输出 ↔ VI 输入。在传感器、NVCSI 输入和 VI 端点使用表中的 `port-index` 和 `bus-width = <2>`。通道编号是拓扑图索引：CAM1 是通道 1，但使用 CSI 端口 2。
- **枚举：**双摄像头布局的 VI 和 NVCSI 使用 `num-channels = <2>`，并使用 `tegra-camera-platform/num_csi_lanes = <4>`。确保 `modules/moduleN/drivernode0/sysfs-device-tree` 指向实际的传感器节点；如果覆盖文件提供了 `devname`，也请更新它。创建精简布局时，请同时禁用未使用的传感器节点及其拓扑图和模块条目。

#### 构建并启用摄像头覆盖文件

如有需要，请在 Ubuntu 主机上安装 `device-tree-compiler` 和 `cpp`。在**匹配的 `Linux_for_Tegra` BSP 根目录**下，执行以下命令即可编译提供的 IMX219 覆盖文件，无需重新构建内核：

```bash
L4T_DIR="$PWD"
NV_SRC="$L4T_DIR/source/hardware/nvidia/t23x/nv-public"
CAMERA=tegra234-p3767-camera-p3768-imx219-dual-seeed
BUILD_DIR="$L4T_DIR/camera-overlay-build"
mkdir -p "$BUILD_DIR"

cpp -nostdinc -undef -D__DTS__ -x assembler-with-cpp \
  -I"$NV_SRC/include/platforms" \
  -I"$NV_SRC/include/kernel" \
  -I"$NV_SRC/include/nvidia-oot" \
  -I"$L4T_DIR/source/kernel/kernel-jammy-src/include" \
  "$NV_SRC/overlay/$CAMERA.dts" > "$BUILD_DIR/$CAMERA.pre.dts"
dtc -@ -I dts -O dtb -o "$BUILD_DIR/$CAMERA.dtbo" \
  "$BUILD_DIR/$CAMERA.pre.dts"

# Example for Orin NX 16GB; select the DTB for your module's SKU.
BASE_DTB="$L4T_DIR/kernel/dtb/tegra234-j401-p3768-0000+p3767-0000-recomputer.dtb"
fdtoverlay -i "$BASE_DTB" -o "$BUILD_DIR/camera-check.dtb" \
  "$BUILD_DIR/$CAMERA.dtbo"
```

使用 `dtc -I dtb -O dts` 或 `fdtget` 检查 `camera-check.dtb`，以验证合并后的拓扑图。成功合并只能检查 DT 结构和符号解析，不能验证电气接线、传感器时序或视频流。合并后的文件用于主机端检查，不能替代所有启动时 BSP 配置。

选择适合您工作流程的部署方法：

- **BSP 烧录：**将构建好的 DTBO 放入 `Linux_for_Tegra/kernel/dtb/`，替换载板 `.conf` 的 `OVERLAY_DTB_FILE` 中的摄像头文件名，然后使用该目标的常规烧录流程。仅编辑主机上的 `.conf` 不会更改已烧录的设备。
- **已安装的系统：**将 DTBO 复制到 Jetson 上的 `/boot/`，备份 `/boot/extlinux/extlinux.conf`，然后使用 Jetson-IO 选择摄像头：

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.before-csi
sudo /opt/nvidia/jetson-io/config-by-hardware.py -l
sudo /opt/nvidia/jetson-io/jetson-io.py
```

在 CSI 接口下选择 **Camera IMX219 Dual Seeed**，保存配置并重启。使用 IMX477 布局时，请选择对应的 IMX477 条目。对于自定义覆盖文件，请为 `overlay-name` 设置唯一值，并保留适当的 `compatible` 和 `jetson-header-name` 元数据，以便 Jetson-IO 能够发现它。源文件中的 `Jetson 24pin CSI Connector` 字符串是 Jetson-IO 元数据；载板上的物理摄像头连接器为 15 针。

**检查当前启动条目。**在参考 BSP 中，Jetson-IO 会将 `FDT`（匹配的板卡 DTB）和 `OVERLAYS`（所选 DTBO 路径）写入 `/boot/extlinux/extlinux.conf` 中同一个 `LABEL`。手动配置时，请在该标签中明确指定匹配的 `FDT`；仅有 `OVERLAYS` 行可能不会生效。请保留现有的 `LINUX`、`INITRD`、`APPEND` 和所需的非摄像头覆盖文件，并保留一个已知可正常工作的启动标签以供恢复。仅将 DTBO 复制到 `/boot/` 不会启用它。重启后，请按下文验证实时设备树，而不要依赖文件名。

#### 验证运行中的配置

**在 Jetson 上**运行以下命令。如果缺少 `device-tree-compiler`、`i2c-tools` 和 `v4l-utils`，请先安装：

```bash
head -n 1 /etc/nv_tegra_release
tr '\0' '\n' < /proc/device-tree/compatible
sudo dtc -I fs -O dts -o /tmp/running-camera.dts /proc/device-tree
grep -nE 'rbpcv2_imx219|tegra_sinterface|lane_polarity|num-channels|num_csi_lanes' \
  /tmp/running-camera.dts

# List adapters without scanning sensor addresses.
i2cdetect -l
for sensor in /sys/bus/i2c/devices/*-0010; do
  [ -e "$sensor" ] || continue
  echo "$sensor"
  readlink -f "$sensor/of_node"
  readlink -f "$sensor/driver"
done

v4l2-ctl --list-devices
for media in /dev/media*; do
  [ -e "$media" ] || continue
  media-ctl -d "$media" -p
done
# Replace video0 with the device identified above.
v4l2-ctl -d /dev/video0 --list-formats-ext
sudo dmesg | grep -Ei 'imx219|imx477|nvcsi|tegra-capture|i2c|pca95'
```

使用 sysfs 的 `of_node` 链接将 I²C 设备映射回多路复用器分支和连接器。使用 `media-ctl` 匹配媒体实体和 `/dev/videoN`，而不是假定探测顺序。对于 IMX477，请检查 `*-001a` 路径，而不是 IMX219 的 `*-0010` 路径。

安装 NVIDIA Argus GStreamer 插件后，此无界面测试会从一个已枚举的摄像头传输 120 个缓冲区，并打印可用的传感器模式：

```bash
gst-launch-1.0 -v nvarguscamerasrc sensor-id=0 num-buffers=120 ! \
  'video/x-raw(memory:NVMM),format=NV12' ! fakesink sync=false
```

使用其他可用的 Argus ID 重复测试，并确认每个视频流由哪个物理摄像头提供。添加媒体格式约束或 `sensor-mode` 设置时，请从报告的模式中选择分辨率和帧率。

| 现象 | 检查内容 |
| --- | --- |
| I²C 上未检测到传感器或探测失败 | 断电后检查排线方向、电源轨、PWDN/复位、多路复用器的父级和选择配置，以及是否使用正确的传感器驱动。处于掉电状态的传感器可能不会响应 I²C 扫描；仅凭 `i2cdetect` 未检测到设备不能证明接线故障。 |
| 传感器探测成功，但没有视频设备 | 检查已启用的传感器、NVCSI 和 VI 节点、相互对应的端点链接，以及是否匹配的端口索引和通道数。 |
| 视频设备存在，但 Argus 无法打开 | 检查 `tegra-camera-platform` 模块路径、`devname`（如果存在）、摄像头枚举情况以及 `journalctl -u nvargus-daemon -b` 的输出。 |
| 采集超时或产生损坏的帧 | 检查各模式的接口、通道极性、通道数、传感器时钟和时序，以及排线是否完好。 |
| 重启后仍保留旧的摄像头布局 | 检查选定的 extlinux `LABEL`、其 `FDT`/`OVERLAYS` 以及当前运行的设备树。从启动配置中移除相互冲突的摄像头布局。 |

## RTC

RTC 是实时时钟的缩写。它独立于主系统时钟，持续记录当前时间和日期。RTC 常用于计算机、嵌入式系统和其他电子设备，即使设备断电也能保持准确计时。它们通常由小型电池供电，以确保持续运行，并在设备断电和重新上电期间保留时间和日期信息。

### 连接概述

<Tabs>
<TabItem value="Method 1" label="方法 1">

如下图所示，将一枚 **3V CR1220 纽扣电池**连接到板载 RTC 插座。确保电池的**正极（+）**朝上。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell-back.gif" alt="将纽扣电池连接到 reComputer J401 后面板"/></div>

</TabItem>

<TabItem value="Method 2" label="方法 2">

如下图所示，将一枚**带 JST 连接器的 3V CR2302 纽扣电池**连接到板载 2 针 1.25mm JST 插座：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-connect-coin-cell.gif" alt="将纽扣电池连接到 reComputer J401"/></div>

</TabItem>
</Tabs>

### 使用方法

- **步骤 1：** 按照上述说明连接 RTC 电池。

- **步骤 2：** 启动 reComputer Industrial。

- **步骤 3：** 在 Ubuntu 桌面上，点击右上角的下拉菜单，进入 `Settings > Date & Time`，通过以太网线连接网络，然后选择 **Automatic Date & Time** 以自动获取日期和时间。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Industrial/13.png" alt="reComputer J401 接口测试的使用步骤 13"/></div>

:::note
如果尚未通过以太网连接互联网，可以在此处手动设置日期和时间。
:::

- **步骤 4：** 打开终端窗口，执行以下命令检查硬件时钟时间。

```sh
sudo hwclock
```

您将看到类似以下的输出，其中的日期和时间并不正确。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-RTC.png" alt="reComputer J401 上的实时时钟配置或测试"/></div>

- **步骤 5：** 输入以下命令，将硬件时钟时间更改为当前系统时钟时间。

```sh
sudo hwclock --systohc
```

- **步骤 6：** 拔掉所有已连接的以太网线，确保设备不会从互联网获取时间，然后重启开发板。

```sh
sudo reboot
```

- **步骤 7：** 检查硬件时钟时间，确认设备断电后日期和时间仍然保持不变。

- **步骤 8：** 使用您喜欢的任意文本编辑器创建一个新的 shell 脚本。此处使用 **vi** 文本编辑器。

```sh
sudo vi /usr/bin/hwtosys.sh 
```

- **步骤 9：** 按 **i** 进入**插入模式**，将以下内容复制并粘贴到文件中。

```sh
#!/bin/bash

sudo hwclock --hctosys
```

- **步骤 10：** 使脚本具有可执行权限。

```sh
sudo chmod +x /usr/bin/hwtosys.sh 
```

- **步骤 11：** 创建一个 systemd 文件。

```sh
sudo nano /lib/systemd/system/hwtosys.service 
```

- **步骤 12：** 将以下内容添加到文件中。

```sh
[Unit]
Description=Change system clock from hardware clock

[Service]
ExecStart=/usr/bin/hwtosys.sh

[Install]
WantedBy=multi-user.target
```

- **步骤 13：** 重新加载 systemctl 守护进程。

```sh
sudo systemctl daemon-reload 
```

- **步骤 14：** 启用新创建的服务，使其开机启动，然后启动该服务。

```sh
sudo systemctl enable hwtosys.service
sudo systemctl start hwtosys.service
```

- **步骤 15：** 验证脚本是否已作为 systemd 服务正常运行。

```sh
sudo systemctl status hwtosys.service
```

- **步骤 16：** 重启开发板，您会发现系统时钟现在已与硬件时钟同步。

## 风扇控制

nvfancontrol 是一个用户空间风扇转速控制守护进程。它根据 nvfancontrol 配置文件中的温度与风扇转速映射表管理风扇转速。

nvfancontrol 服务包含一些基本要素，包括 Tmargin、启动 PWM、风扇配置、风扇控制和风扇调速策略。所有这些都可以根据用户偏好通过配置文件进行设置。本章将在以下各节中逐一介绍。

:::note
如果要修改 nvfancontrol.conf，请确保已阅读[相关文档](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)
:::

### 使用方法

<Tabs>
<TabItem value="Method 1" label="方法 1">

- **步骤 1：** 停止 nvfancontrol systemd 服务。

```
sudo systemctl stop nvfancontrol
```

- **步骤 2：** 修改 nvfancontrol.conf。

```
vi /etc/nvfancontrol.conf 
```

:::note
修改 nvfancontrol.conf 后，输入 `Ese` 和 `:q` 退出
:::

- **步骤 3：** 删除状态文件。

```
sudo rm /var/lib/nvfancontrol/status
```

- **步骤 4：** 重启 nvfancontrol systemd 服务。

```
sudo systemctl restart nvfancontrol
```

</TabItem>

<TabItem value="Method 2" label="方法 2">

- **步骤 1：**  进入 root 模式。

```
sudo -i
```

- **步骤 2：**  停止 nvfancontrol systemd 服务。

```
sudo systemctl stop nvfancontrol
```

- **步骤 3：**  更改 PWM 值。

```
echo 100 > /sys/devices/platform/pwm-fan/hwmon/hwmon3/pwm1
```

:::note
数值越大，风扇转速越快。PWM 值应在 0 到 255 之间，**hwmon3** 可能不是您的实际路径，请检查您自己的路径
:::

- **步骤 4：**  检查转速。

```
cat /sys/class/hwmon/hwmon0/rpm
```

</TabItem>
</Tabs>

## GPIO

**40 针排针的详细信息如下：**

<div class="table-center">
<table style={{textAlign: 'center'}}>
<thead>
<tr>
  <th>排针引脚</th>
  <th>模块引脚名称</th>
  <th>模块引脚</th>
  <th>SoC 引脚名称</th>
  <th>默认用途</th>
  <th>复用功能</th>
</tr>
</thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>主 3.3V 电源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>主 5.0V 电源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>I2C #1 数据</td>
      <td>-</td>
    </tr>
    <tr>
      <td>4</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>主 5.0V 电源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>I2C #1 时钟</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>7</td>
      <td>GPIO09</td>
      <td>211</td>
      <td>AUD_MCLK</td>
      <td>GPIO</td>
      <td>音频主时钟</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>UART #1 发送</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>9</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>UART #1 接收</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>11</td>
      <td>UART1_RTS*</td>
      <td>207</td>
      <td>UART1_RTS</td>
      <td>GPIO</td>
      <td>UART #2 请求发送</td>
    </tr>
    <tr>
      <td>12</td>
      <td>I2S0_SCLK</td>
      <td>199</td>
      <td>DAP5_SCLK</td>
      <td>GPIO</td>
      <td>音频 I2S #0 时钟</td>
    </tr>
    <tr>
      <td>13</td>
      <td>SPI1_SCK</td>
      <td>106</td>
      <td>SPI3_SCK</td>
      <td>GPIO</td>
      <td>SPI #1 移位时钟</td>
    </tr>
    <tr>
      <td>14</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>15</td>
      <td>GPIO12</td>
      <td>218</td>
      <td>TOUCH_CLK</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>16</td>
      <td>SPI1_CSI1*</td>
      <td>112</td>
      <td>SPI3_CS1</td>
      <td>GPIO</td>
      <td>SPI #1 片选 #1</td>
    </tr>
    <tr>
      <td>17</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>GPIO</td>
      <td>-</td>
    </tr>
    <tr>
      <td>18</td>
      <td>SPI1_CSI0*</td>
      <td>110</td>
      <td>SPI3_CS0</td>
      <td>GPIO</td>
      <td>SPI #0 片选 #0</td>
    </tr>
    <tr>
      <td>19</td>
      <td>SPI0_MOSI</td>
      <td>89</td>
      <td>SPI1_MOSI</td>
      <td>GPIO</td>
      <td>SPI #0 主设备输出/从设备输入</td>
    </tr>
    <tr>
      <td>20</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>21</td>
      <td>SPI0_MISO</td>
      <td>93</td>
      <td>SPI1_MISO</td>
      <td>GPIO</td>
      <td>SPI #0 主设备输入/从设备输出</td>
    </tr>
    <tr>
      <td>22</td>
      <td>SPI1_MISO</td>
      <td>108</td>
      <td>SPI3_MISO</td>
      <td>GPIO</td>
      <td>SPI #1 主设备输入/从设备输出</td>
    </tr>
    <tr>
      <td>23</td>
      <td>SPI0_SCK</td>
      <td>91</td>
      <td>SPI1_SCK</td>
      <td>GPIO</td>
      <td>SPI #0 移位时钟</td>
    </tr>
    <tr>
      <td>24</td>
      <td>SPI0_CS0*</td>
      <td>95</td>
      <td>SPI1_CS0</td>
      <td>GPIO</td>
      <td>SPI #0 片选 #0</td>
    </tr>
    <tr>
      <td>25</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>26</td>
      <td>SPI0_CS1*</td>
      <td>97</td>
      <td>SPI1_CS1</td>
      <td>GPIO</td>
      <td>SPI #0 片选 #1</td>
    </tr>
    <tr>
      <td>27</td>
      <td>I2C0_SDA</td>
      <td>187</td>
      <td>GEN2_I2C_SDA</td>
      <td>I2C #0 数据</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>28</td>
      <td>I2C0_SCL</td>
      <td>185</td>
      <td>GEN2_I2C_SCL</td>
      <td>I2C #0 时钟</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>29</td>
      <td>GPIO01</td>
      <td>118</td>
      <td>SOC_GPIO41</td>
      <td>GPIO</td>
      <td>通用时钟 #0</td>
    </tr>
    <tr>
      <td>30</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>31</td>
      <td>GPIO11</td>
      <td>216</td>
      <td>SOC_GPIO42</td>
      <td>GPIO</td>
      <td>通用时钟 #1</td>
    </tr>
    <tr>
      <td>32</td>
      <td>GPIO07</td>
      <td>206</td>
      <td>SOC_GPIO44</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>33</td>
      <td>GPIO13</td>
      <td>228</td>
      <td>SOC_GPIO54</td>
      <td>GPIO</td>
      <td>PWM</td>
    </tr>
    <tr>
      <td>34</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>35</td>
      <td>I2S0_FS</td>
      <td>197</td>
      <td>DAP5_FS</td>
      <td>GPIO</td>
      <td>音频 I2S #0 帧选择</td>
    </tr>
    <tr>
      <td>36</td>
      <td>UART1_CTS*</td>
      <td>209</td>
      <td>UART1_CTS</td>
      <td>GPIO</td>
      <td>UART #1 允许发送</td>
    </tr>
    <tr>
      <td>37</td>
      <td>SPI1_MOSI</td>
      <td>104</td>
      <td>SPI3_MOSI</td>
      <td>GPIO</td>
      <td>SPI #1 主设备输出/从设备输入</td>
    </tr>
    <tr>
      <td>38</td>
      <td>I2S0_DIN</td>
      <td>195</td>
      <td>DAP5_DIN</td>
      <td>GPIO</td>
      <td>音频 I2S #0 数据输入</td>
    </tr>
    <tr>
      <td>39</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>40</td>
      <td>I2S0_DOUT</td>
      <td>193</td>
      <td>DAP5_DOUT</td>
      <td>GPIO</td>
      <td>音频 I2S #0 数据输出</td>
    </tr>
  </tbody>
</table>
</div>

### UART

UART 是通用异步收发器的缩写，是一种用于两个设备之间串行通信的协议。UART 通信涉及两个引脚：一个用于发送数据（TX），另一个用于接收数据（RX）。它是异步的，即设备之间无需共享时钟信号即可传输数据。UART 常用于微控制器、传感器以及不同电子设备之间的通信等各种应用。

#### 连接概览

UART 接口使用以下引脚，您也可以使用 J401 上的其他 UART 接口：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>排针引脚</th>
      <th>模块引脚名称</th>
      <th>模块引脚</th>
      <th>SoC 引脚名称</th>
      <th>默认用途</th>
      <th>复用功能</th>
    </tr>
  </thead>
  <tbody>
<tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>203</td>
      <td>UART1_TX</td>
      <td>UART #1 发送</td>
      <td>GPIO</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>205</td>
      <td>UART1_RX</td>
      <td>UART #1 接收</td>
      <td>GPIO</td>
    </tr>
  </tbody>
</table>
</div>
如下所示，通过 UART 将 J401 连接到 TTL 转换器：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>J401 排针引脚</th>
      <th> 用途</th>
      <th>USB 转 TTL</th>
      <th>用途</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>6</td>
      <td>接地</td>
      <td>GND</td>
      <td>接地</td>
    </tr>
    <tr>
      <td>8</td>
      <td>UART1_TXD</td>
      <td>U_RX</td>
      <td>UART_RX</td>
    </tr>
    <tr>
      <td>10</td>
      <td>UART1_RXD</td>
      <td>U_TX</td>
      <td>UART_TX</td>
    </tr>
  </tbody>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-UART-connect.gif" alt="reComputer J401 的 UART 连接设置"/></div>

#### 使用方法

- **步骤 1：** 在 Windows 笔记本电脑上安装 [PuTTy](https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html)，并按如下方式设置 PuTTy：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-windows-uart-set.png" alt="reComputer J401 的 Windows UART 终端设置"/></div>

- **步骤 2：** 在 Jetson 上安装 PuTTy，打开终端（ALT+Ctrl+T）并输入以下命令。

```
sudo apt install putty
```

- **步骤 3：** 使用 Windows 上的 PuTTy 向 Jetson 发送“你好，Linux”，并使用 Jetson 上的 PuTTy 向 Windows 发送“你好，Windows”。

:::note
请确保波特率已设置为 115200。
:::

结果如下：

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-uart-result.gif" alt="reComputer J401 上的 UART 通信结果"/></div>

### I2C

I2C 是集成电路间通信的缩写。它是一种广泛使用的串行通信协议，可实现系统中多个集成电路之间的通信。I2C 使用两条双向线路：一条用于数据（SDA），另一条用于时钟（SCL）。连接到 I2C 总线的设备可以充当主设备或从设备，从而使多个设备能够相互通信。I2C 因其简单、灵活，以及能够在嵌入式系统和电子设备中连接传感器、存储芯片和其他外设等多种设备而广受欢迎。

#### 连接概览

I2C 接口使用以下引脚，您也可以使用 J401 上的其他 I2C 接口：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>排针引脚</th>
      <th>模块引脚名称</th>
      <th>模块引脚</th>
      <th>SoC 引脚名称</th>
      <th>默认用途</th>
      <th>复用功能</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>主 5.0V 电源</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>191</td>
      <td>DP_AUX_CH3_N</td>
      <td>I2C #1 数据</td>
      <td>-</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>189</td>
      <td>DP_AUX_CH3_P</td>
      <td>I2C #1 时钟</td>
      <td>-</td>
    </tr>
    <tr>
      <td>6</td>
      <td>-</td>
      <td>-</td>
      <td>-</td>
      <td>接地</td>
      <td>-</td>
    </tr>
    </table>
</div>

如下所示，通过 I2C 将 J401 连接到 [Grove 三轴数字加速度计](https://www.seeedstudio.com/Grove-3-Axis-Digital-Accelerometer-1-5g.html)：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>J401</th>
      <th>用途</th>
      <th>Grove 三轴数字加速度计</th>
      <th>用途</th>
    </tr>
  </thead>
    <tr>
      <td>2</td>
      <td>5V 电源</td>
      <td>Vcc</td>
      <td>-</td>
    </tr>
    <tr>
      <td>3</td>
      <td>I2C1_SDA</td>
      <td>SDA</td>
      <td>I2C_SDA</td>
    </tr>
    <tr>
      <td>5</td>
      <td>I2C1_SCL</td>
      <td>SCL</td>
      <td>I2C_SCL</td>
    </tr>
        <tr>
      <td>6</td>
      <td>接地</td>
      <td>GND</td>
      <td>接地</td>
    </tr>
</table>
</div>

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-connect.gif" alt="reComputer J401 的 I2C 连接设置"/></div>

#### 测试

打开终端（ALT+Ctrl+T）并输入以下命令：

```
i2cdetect -y -r 7
```

:::note
命令 ```i2cdetect -y -r x``` 中的通道可能与我的不同。
:::

您将看到如下结果：连接 I2C 设备之前，通道 7 上未检测到 I2C 设备；连接之后，检测到了一个地址为 0x19 的 I2C 设备。

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/A608/J401-I2C-test.png" alt="reComputer J401 的 I2C 测试命令输出"/></div>

:::info
如果您想使用通用 IO 引脚进行逻辑控制，请参阅[此 Wiki](/cn/reComputer_Jetson_GPIO)。
:::


## CAN

reComputer J401 系列提供一个 CAN 接口，CAN 信号以 TTL/CMOS 电平直接从 SOM 输出，这是一种非标准差分信号，需要外接 CAN 收发器才能连接到标准 CAN 总线；该接口支持 CAN FD 帧格式，允许更长的数据长度和更高的数据速率，适用于工业自动化、机器人、汽车原型开发以及其他需要可靠实时通信的应用。


#### 连接概览

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.jpg" alt="reComputer J401 的 CAN 接口连接概览"/></div>


#### 使用方法

**步骤 1.** 配置并启用 can0：

```bash
sudo ip link set can0 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can0 up
```

**步骤 2.** 进行通信测试。打开一个终端以接收信号。
```bash
candump can0
```
**步骤 3.** 打开另一个终端以发送信号。
```bash
cansend can0 123#abcdabcd
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can.png" alt="在 reComputer J401 上使用或测试 CAN 接口"/></div>

#### CAN FD

**步骤 1.** 配置并启用 can0：
```bash
# Install can-utils Tools 
sudo apt update && sudo apt install can-utils -y

# Enable CAN0 interface (FD mode, 5Mbps data segment rate) 
sudo ip link set can0 up type can bitrate 500000 dbitrate 2000000 fd on
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd1.png" alt="以 5Mbps 数据段速率启用 CAN0 的 FD 模式"/></div>

**步骤 2.** 打开另一个终端以发送信号。
```bash
cansend can0 123#1122334455667788
```

<div align="center"><img width ="1000" src="https://files.seeedstudio.com/wiki/can_fd2.png" alt="验证 CAN0 FD 模式，数据段速率为 5Mbps"/></div>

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
