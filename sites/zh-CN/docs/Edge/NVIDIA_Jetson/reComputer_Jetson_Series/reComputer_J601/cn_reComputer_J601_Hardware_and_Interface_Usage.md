---
description: 在 reComputer J601 整机上连接并检查 USB、以太网、GMSL 摄像头、CAN、串行设备和扩展模块。
title: reComputer J601 硬件与输入输出
keywords:
  - reComputer J601
  - Jetson AGX Thor
  - 硬件
  - 接口
  - 机器人技术
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/hardware_and_interface_usage
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/cn/jetson/recomputer_j601/hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer J601 硬件与输入输出

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

reComputer J601 整机使用 J601 载板。本页面介绍如何在组装好的计算机上连接外设和检查接口。有关配置选项、规格、电源要求和完整烧录流程，请参阅[快速入门](/cn/jetson/recomputer_j601/getting_started/)。

可用连接取决于安装的模块：**J6015 / T5000 支持四个 10GbE 端口和四个隔离 CAN 接口；J6014 / T4000 支持三个 10GbE 端口和两个隔离 CAN 接口**。

## 硬件概览

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>正视图</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>后视图</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>侧视图</figcaption>
  </figure>
</div>

### 接口指南

| 任务 | 章节 |
| --- | --- |
| 连接电源和显示器 | [电源和显示](#电源和显示) |
| 连接 USB 外设或调试控制台 | [USB](#USB) |
| 连接有线网络 | [以太网](#以太网) |
| 连接 GMSL 摄像头 | [GMSL 摄像头](#GMSL-摄像头) |
| 连接机器人控制器 | [CAN](#CAN) 和[串行接口](#串行接口) |
| 连接传感器和音频设备 | [传感器输入输出和音频](#传感器-IO-和音频) |
| 检查存储或添加无线连接 | [存储和扩展](#存储和扩展) |
| 检查状态指示灯或重新烧录 | [指示灯和恢复](#指示灯和恢复) |

连接排针或安装扩展模块之前，请关闭系统并断开电源。下文中的 **J4** 和 **J31** 等连接器名称指载板内部连接器。外部连接请参照机箱标签，内部接线请参照链接中的载板引脚定义。

## 电源和显示

将兼容的 **19–48 V 直流**电源连接到 **XT30** 电源输入端。将显示器连接到 **HDMI 2.1** 输出端，并将键盘和鼠标连接到 USB Type-A 端口，以便进行本地设置。

运行期间，请保持机箱风扇进风口和通风口畅通。

## USB

| 端口 | 用途 |
| --- | --- |
| 4× USB 3.2 Type-A | 用于连接外设的主机端口；最高 10Gbps |
| 标有 **Debug** 的 USB Type-C | USB 2.0 调试控制台；载板连接器 J3 |
| 标有 **Device** 的 USB Type-C | USB 3.0 恢复/烧录连接；载板连接器 J4 |

调试或烧录时请使用 USB **数据线**。Debug 和 Device 端口的用途不同。

### 检查 USB 外设

将外设连接到 Type-A 端口，然后在 J601 上检查设备枚举情况和协商速率：

```bash
lsusb
lsusb -t
lsblk -f
```

`lsblk -f` 有助于识别 USB 存储设备。要使用临时文件进行吞吐量测试，请参阅 [J601 USB 速度测试](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#USB-32-速度测试)。

### 调试控制台

将主机电脑连接到 **Debug** USB Type-C 端口。在 Linux 主机上，识别 USB 串行设备并以 **115200 波特率**打开控制台：

```bash
sudo dmesg | tail -n 30
ls /dev/ttyUSB*
sudo apt install minicom
sudo minicom -D /dev/ttyUSB0 -b 115200
```

将 `/dev/ttyUSB0` 替换为主机上枚举出的设备。使用系统的用户名和密码登录。有关 Windows 驱动安装和终端配置，请参阅 [J601 调试控制台说明](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#USB-20-Type-C-调试端口)。

## 以太网

J6015 / T5000 提供**四个 10GbE RJ45 连接**；J6014 / T4000 提供**三个**。将待测端口连接到合适的对端系统，并确定其 Linux 接口：

```bash
ip -br link
ip -br address
```

在两个系统上安装 `iperf3`。在对端系统上启动服务器：

```bash
sudo apt install iperf3
iperf3 -s
```

在 J601 上安装 `iperf3` 并测试两个方向，将地址替换为对端和 J601 待测端口的地址：

```bash
sudo apt install iperf3
iperf3 -c <server_ip> -B <bind_ip>
iperf3 -c <server_ip> -B <bind_ip> -R
```

吞吐量取决于协商的链路速率、网线、对端系统和测试负载。参考结果请参阅[载板以太网指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#以太网)。

## GMSL 摄像头

J601 平台通过两块 GMSL 扩展板和 Mini-Fakra 连接支持最多 **8 个 GMSL2 摄像头**。请使用与已安装的扩展硬件和 BSP 兼容的摄像头、分线电缆和驱动程序。

断开电源后，将摄像头连接到 GMSL 扩展连接器。启动后，检查视频设备：

```bash
ls /dev/video*
```

摄像头初始化和视频流设置取决于传感器型号。有关支持的摄像头、驱动设置和采集命令，包括 Orbbec Gemini 335Lg 示例，请参阅 [J601 GMSL 指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GMSL)。

## CAN

J6015 / T5000 支持**四个隔离 CAN FD 接口**。J6014 / T4000 支持**两个**。选择一对接口之前，请先确定 BSP 提供的接口：

```bash
ip -details link show type can
```

### 连接器参考

| 接口 | 载板连接器 | 引脚 1 | 引脚 2 | 引脚 3 | 引脚 4 |
| --- | --- | --- | --- | --- | --- |
| CAN0 | J31 | GND | CAN_L | CAN_H | 5V |
| CAN1 | J30 | GND | CAN_L | CAN_H | 5V |
| CAN2 | J28 | GND | CAN_L | CAN_H | 5V |
| CAN3 | J25 | GND | CAN_L | CAN_H | 5V |

连接测试接口对时，请对应连接 CAN_H、CAN_L 和地线，并在总线两端各接入 120Ω 终端电阻。每个连接器的引脚 4 均为 **5V 电源输出**。有关终端电阻控制 GPIO、CAN FD 配置和综合测试脚本，请参阅 [J601 CAN 指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#CAN)。

### 经典 CAN 测试

按照上述说明连接 CAN0 和 CAN1，然后安装工具并将两个接口均配置为 500 kbit/s：

```bash
sudo apt update
sudo apt install can-utils
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can1 type can bitrate 500000
sudo ip link set can0 up
sudo ip link set can1 up
```

在一个终端中监听 CAN1：

```bash
candump can1
```

在另一个终端中从 CAN0 发送一帧：

```bash
cansend can0 123#DEADBEEF
```

接收终端应显示帧 ID `123`，其有效载荷为 `DE AD BE EF`。

## 串行接口

| 接口 | 载板参考 | Linux 设备 / 设置 |
| --- | --- | --- |
| DB9 RS-232/422/485 | J2 | `/dev/ttyAMA9`；通信前选择匹配的硬件模式 |
| 专用隔离 RS-485 | J24 | 按照专用 RS-485 指南进行端口设置和测试 |
| UART | JST 排针 | 参考示例中使用 `/dev/ttyTHS1`，波特率为 115200 |

### DB9 RS-232 / RS-422 / RS-485

DB9 引脚分配随所选通信模式而变化。断开电源后，根据 [DB9 引脚定义和模式说明](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#DB9)设置载板模式开关并连接外部设备。该指南还提供各模式的收发器使能命令和终端测试方法。

### 专用 RS-485

专用 RS-485 连接独立于 DB9 端口。有关引脚定义、收发器设置和收发测试，请参阅 [J24 RS-485 接线和配置指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#RS485)。

### UART

使用兼容的 USB 转 TTL 适配器时，请交叉连接 **TX 到 RX**、**RX 到 TX**，并连接 **GND 到 GND**。接线前请检查信号电压和引脚定义。[J601 UART 指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#UART)包含使用 `/dev/ttyTHS1` 的 Python 串行测试。

## 传感器输入输出和音频

| 接口 | 载板连接器 | 用途和详细说明 |
| --- | --- | --- |
| I2C | J12 | 3.3V 传感器连接；[引脚定义和 I2C 总线检查](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2C) |
| I2S | J14 | 3.3V 音频信号；[引脚定义和音频配置](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2S) |
| 4× GPI | J20 | 3.3V 数字输入；[GPIO 接线和命令](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPI/GPO) |
| 4× GPO | J17 | 3.3V 数字输出；[GPIO 接线和命令](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPI/GPO) |
| 模拟音频 | 音频输入 / 输出 | 机箱上的麦克风输入和音频输出 |

J601 V1.0 原理图将 **GPO 标识为 J17**，将 **I2S 标识为 J14**。接线前请根据板卡版本确认连接器标签。

在目标设备上枚举 I2C 总线并检查 GPIO 映射：

```bash
sudo apt install i2c-tools gpiod
i2cdetect -l
gpioinfo
```

访问已连接的设备之前，请使用链接中的引脚定义确定正确的总线、GPIO 芯片和线路。

## 存储和扩展

### NVMe SSD

内部 **M.2 Key M** 插槽支持 **NVMe 2280 SSD**。在运行中的系统上检查存储设备和根文件系统：

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt /
```

有关操作系统安装，请参阅[烧录 JetPack](/cn/jetson/recomputer_j601/getting_started/#烧录-JetPack)。

### Wi-Fi 和蓝牙

内部 **M.2 Key E** 插槽支持兼容的 **M.2 2230 Wi-Fi/蓝牙模块**。请在断开电源的情况下安装模块并连接天线。驱动程序和固件取决于所用模块。

[J601 Wi-Fi/蓝牙指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#M2-Key-E)包含一个 RTL8822CE 示例。仅在安装了该模块时才执行这些固件命令。

### 蜂窝网络连接

内部 **M.2 Key B** 插槽支持兼容的 **4G/5G 模块**。使用蜂窝网络还需要合适的天线、适用时需要 SIM 卡和服务套餐，以及模块专用的驱动程序和配置。有关参考安装步骤和 AT 命令操作流程，请参阅 [J601 蜂窝模块指南](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#5G-模块-M2-Key-B)。

## 指示灯与恢复

| 指示灯 | 功能 |
| --- | --- |
| PWR | 电源状态 |
| ACT / SSD | 存储活动 |
| USR | 用户可控制的 RGB 状态指示灯 |

有关 RGB LED 控制示例，请参阅 [J601 RGB LED](/cn/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#RGB)。

使用细针穿过标有 **REC** 的针孔，按住凹陷的 **RECOVERY** 按钮，同时连接 **Device** USB Type-C 接口，即可进入强制恢复模式。有关上电顺序和模块专用 USB ID，请按照图示的[恢复和烧录流程](/cn/jetson/recomputer_j601/getting_started/#烧录-JetPack)操作。

## 资源

请通过[快速入门资源合集](/cn/jetson/recomputer_j601/getting_started/#资源)获取载板数据手册、原理图、机械模型和 BSP 源代码。

## 技术支持与产品讨论

如需帮助，请访问 [Seeed 社区论坛](https://forum.seeedstudio.com/)或[联系 Seeed 支持团队](https://www.seeedstudio.com/contacts)。

</div>
