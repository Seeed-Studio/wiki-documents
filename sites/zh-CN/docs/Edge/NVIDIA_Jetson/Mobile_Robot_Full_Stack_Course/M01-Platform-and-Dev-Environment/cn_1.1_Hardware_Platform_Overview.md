---
description: 移动机器人全栈课程：1.1 reComputer 硬件平台与接口
title: 1.1 reComputer 硬件平台与接口
keywords:
  - reComputer
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_hardware_platform_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 1.1 J501 硬件平台概述与接口

**学习目标**：了解 J501 作为机器人主控制器的硬件架构，掌握关键接口的选用和接线方法。

**硬件清单**：reComputer Robotics J501（AGX Orin 32GB/64GB）、XT30 电源线、散热风扇套件、调试串口线、以太网线。

## 1.1.1 产品概述

reComputer Robotics J501X 是一款专为先进机器人和工业应用设计的高性能边缘 AI 载板。它兼容 NVIDIA Jetson AGX Orin 模块（32GB/64GB），分别对应 [reComputer Robotics J5011](https://www.seeedstudio.com/reComputer-Robotics-J5011-with-GMSL-extension-board-p-6681.html) 和 [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) 产品，在 MAXN 模式下可提供高达 **275 TOPS** 的 AI 算力。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.1_product_overview.png" alt="J501 product overview" /></div>

该载板提供丰富的连接接口，包括一个 10GbE 和四个 1GbE 以太网端口、两个用于 NVMe SSD 的 M.2 Key M 插槽、用于 5G 和 Wi-Fi/BT 模块的 M.2 插槽、多个 USB 3.0 端口、四个 CAN 接口（2 个原生接口 + 2 个 SPI 转 CAN 接口）、GMSL2 摄像头扩展接口，以及包括 DI/DO、I2S、UART 和 RS485 在内的完整 I/O 接口，使其成为适用于复杂多传感器融合和实时 AI 处理的强大机器人“大脑”。

设备预装 **JetPack 6.2.1** 和 Linux BSP，可实现无缝部署。它支持 NVIDIA Isaac ROS、Hugging Face、PyTorch 和 ROS 2/1 等框架。J501 将大语言模型驱动的决策与实体机器人控制相结合，通过开箱即用的接口和优化的 AI 框架加速自主机器人开发。

## 1.1.2 主要特性

| 特性 | 描述 |
| ------- | ----------- |
| **高性能 AI** | 配备 Jetson AGX Orin 32/64GB 模块、Ampere GPU 和 DLA 引擎，算力高达 275 TOPS |
| **丰富的连接接口** | 双 M.2 Key M（NVMe）；Key E（WiFi/BT）+ Key B（5G）；1× 10GbE + 4× 1GbE；3× USB 3.0；2× USB-C |
| **四路 CAN-FD** | 2 个原生接口 + 2 个 SPI 转 CAN 接口，均具备电气隔离 |
| **GMSL2 视觉** | 单个 GMSL2 接口（1 个端口），用于高速摄像头连接 |
| **工业级设计** | 19–48V 直流输入；-10\~60°C 工作温度；隔离接口；预装 JetPack 6.2.1 |
| **面向机器人应用** | 支持 ROS 2/1 和 Isaac ROS；提供 DI/DO、I2S、UART、RS485；针对 AMR 和自动化场景优化 |


## 1.1.3 规格参数

### (1) Jetson AGX Orin 系统级模块

| 规格 | J5011（32GB） | J5012（64GB） |
| ------------- | ------------ | ------------ |
| 模块 | NVIDIA Jetson AGX Orin 32GB | NVIDIA Jetson AGX Orin 64GB |
| AI 算力 | 200 TOPS | 275 TOPS |
| GPU | 1792 核 Ampere @ 930 MHz | 2048 核 Ampere @ 1.3 GHz |
| CPU | 8 核 Cortex-A78AE @ 2.0 GHz | 12 核 Cortex-A78AE @ 2.2 GHz |
| 内存 | 32GB 256 位 LPDDR5 @ 204.8 GB/s | 64GB 256 位 LPDDR5 @ 204.8 GB/s |
| 视频编码 | 1× 4K60 / 3× 4K30 / 6× 1080p60 / 12× 1080p30（H.265） | 2× 4K60 / 6× 4K30 / 8× 1080p60 / 16× 1080p30（H.265） |
| 视频解码 | 1× 8K30 / 2× 4K60 / 4× 4K30 / 9× 1080p60 / 18× 1080p30（H.265） | 1× 8K30 / 3× 4K60 / 7× 4K30 / 11× 1080p60 / 22× 1080p30（H.265） |
| CSI 摄像头 | 最多支持 6 个摄像头（16 个虚拟通道）、16 条 MIPI CSI-2 通道、D-PHY 2.1（40Gbps）/ C-PHY 2.0（164Gbps）（注意：这是模块级能力；Robotics J501 载板未引出 CSI 接口，摄像头通过 GMSL2 连接，参见 M2.1） | 同左 |
| 尺寸 | 100mm × 87mm，699 针 Molex Mirror Mezz，集成导热板 | 同左 |

### (2) J501 载板接口

| 接口类型 | 规格 |
| -------------- | ------------- |
| 存储 | 2× M.2 Key-M（NVMe 2280）+ 1× M.2 Key-B（4G/5G） |
| 网络 | 1× M.2 Key-E（WiFi/BT）+ 1× RJ45 10GbE + 4× RJ45 1GbE |
| USB | 3× USB 3.0 Type-A + 1× USB-C 3.0（恢复）+ 1× USB-C 2.0（调试） |
| DI/DO/CAN | 4× DI @12V + 4× DO @40V + 4× CAN-FD（电气隔离） |
| GMSL | 2× Mini-Fakra（最多 8 路 GMSL2 通道，可选） |
| 串口 | 2× DB9（RS232/422/485） |
| 显示 | 1× HDMI 2.1 |
| 风扇 | 1× 12V（2.54mm）+ 1× 5V（1.25mm JST） |
| 按钮 | 1× 恢复 + 1× 复位 |
| LED | 3× LED（电源、SSD、用户 LED） |
| RTC | 1× CR1220 电池座 + 1× RTC 2 针排针 |
| 电源 | 19–48V 直流（5.08mm 接线端子，不含电源适配器） |
| 功耗 | 模块最高 60W（MAXN）；整机峰值最高 75W（包括外设） |
| 机械规格 | 尺寸 210×180×87mm（含支架）；重量 200g；支持桌面、壁挂和导轨安装（配件中包含导轨支架） |
| 工作温度 | -10\~60°C（25W）/ -10\~55°C（MAXN） |
| 软件 | JetPack 6.2.1 |
| 保修 / 认证 | 2 年 / RoHS、REACH、CE、FCC、UKCA、KC |

### (3) GMSL 扩展板规格（可选）

| 项目 | 规格 |
| ---- | ------------- |
| 解串器 | MAX96712 |
| GMSL 接口 | 2× Robotics-Fakra 公头连接器 |
| GMSL 输入 | 最多 8 个 GMSL2 摄像头 |
| POC | 支持同时传输电源和数据 |

## 1.1.4 硬件概览

下图展示了 J501 实物的概览（本节以 reComputer Robotics J5011 为例；J5012 与之类似）。请对照实际设备，识别各个部件。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_top.png" alt="J501 hardware front" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_front.png" alt="J501 hardware back" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_side.png" alt="J501 hardware side" /></div>

> **学习提示**：对照上图和实际设备，找到以下关键接口：电源端子、USB-C 调试端口、USB-C 恢复端口、HDMI、以太网端口（10G + 4×1G）、CAN 接线端子、DB9 串口和 M.2 插槽。

## 1.1.5 接口验证实践

本节使用实际命令验证 J501 上的各类接口。每条命令的**实际输出**均来自真实的 J501 设备，可供参考。

### (1) 连接方式

开始验证前，需要与 J501 建立通信连接。大多数命令在不同连接方式下的用法相同。本章会注明每个示例在哪台主机上执行，您可以根据自己的配置进行操作。下面介绍三种常见方法。

**方法 1：HDMI + USB 键盘/鼠标（最直接）**

使用 HDMI 线将显示器连接到 J501 的 HDMI 端口，并将 USB 键盘/鼠标连接到 USB 端口。通电后，只需在 J501 桌面环境中打开终端即可直接操作。此方法适用于首次启动配置或需要图形界面的场景。

**方法 2：SSH 远程连接（本章常用）**

使用以太网线将 J501 连接到主机电脑（也可以使用网络适配器接入局域网等）。在主机电脑上配置网络共享，使 J501 获取 IP 地址（取决于您设备的子网配置），然后通过 SSH 远程登录。接线和配置步骤如下，供参考：

1. **网络共享**：在主机电脑上，使用 NetworkManager 将连接 J501 的以太网端口设置为“共享”模式。J501 通过 DHCP 获取 IP 地址 `192.168.55.25`

```bash
# [Host PC terminal] List network connection names
nmcli connection show
# Find the name of the wired connection to the J501, e.g. "有线连接 1"

# [Host PC terminal] Set to shared mode
nmcli connection modify "有线连接 1" connection.autoconnect yes ipv4.method shared
nmcli connection up "有线连接 1"

# Verify: the J501 should obtain an IP in the 192.168.x.x subnet
ping 192.168.55.25
```

1. **生成密钥对**：在主机电脑上运行 `ssh-keygen -t ed25519`，生成 ED25519 密钥对

```bash
# [Host PC terminal] Generate a key pair (just press Enter through the prompts)
ssh-keygen -t ed25519 -C "seeed@hostpc"
```

1. **复制公钥**：运行 `ssh-copy-id seeed@192.168.55.25`，将公钥推送到 J501

```bash
# [Host PC terminal] The first time, you need to enter the password of the seeed user on the J501 (default: seeed)
ssh-copy-id seeed@192.168.55.25
```

1. **配置 SSH 配置文件**：编辑 `~/.ssh/config` 并添加以下内容：

```bash
# [Host PC terminal] Write the SSH configuration
cat >> ~/.ssh/config << 'EOF'
Host J501
    HostName 192.168.55.25
    User seeed
    IdentityFile ~/.ssh/id_ed25519
    StrictHostKeyChecking no
EOF
```

1. **验证免密登录**：

```bash
# [Host PC terminal] Simply run ssh J501 for passwordless login
ssh J501
# After success, the terminal prompt changes to seeed@seeed-desktop:~$
```

> **提示**：如果您刚刚为 J501 烧录系统（参见第 1.2 节），可以先通过 HDMI 或调试串口连接，完成网络配置后再切换到 SSH。

**方法 3：调试串口**

使用 USB-C 调试线连接 J501 的 USB-C 2.0 调试端口，然后在主机上使用串口工具进行连接：

```bash
# [Host PC terminal] Connect to the debug serial port with picocom
picocom -b 115200 /dev/ttyUSB0
```

> 本课程后续的所有命令均标明了执行位置：`[Host PC → J501 SSH]` 表示从主机通过 SSH 远程运行，`[J501 local terminal]` 表示直接在 J501 的显示终端或串口终端上运行。

### (2) USB 设备检查

```bash
# [Host PC → J501 SSH]
ssh J501 'lsusb'
```

**实际输出：**

```
Bus 002 Device 002: ID 0424:5744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
Bus 001 Device 004: ID 0424:2740 Microchip Technology, Inc. (formerly SMSC) Hub Controller
Bus 001 Device 014: ID 320f:5088 VXE VXE V87 2.4G Dongle
Bus 001 Device 013: ID 093a:2510 Pixart Imaging, Inc. Optical Mouse
Bus 001 Device 002: ID 0424:2744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
```

**说明：**

- **总线 001/002**：USB 2.0（480Mbps）和 USB 3.0（5Gbps）的两条总线
- **0424:5744/2744**：Microchip/SMSC USB 集线器控制器（内置于载板）
- **320f:5088**：VXE V87 键盘 2.4G 接收器
- **093a:2510**：Pixart 光电鼠标

### (3) 网络接口检查

```bash
# [Host PC → J501 SSH]
ssh J501 'ip link show'
```

**实际输出：**

```
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
2: enp3s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:93 brd ff:ff:ff:ff:ff:ff
3: enp4s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:92 brd ff:ff:ff:ff:ff:ff
4: enp5s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:91 brd ff:ff:ff:ff:ff:ff
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
6: can1: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
7: eno1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN mode DEFAULT group default qlen 1000
    link/ether 4c:bb:47:4b:72:7c brd ff:ff:ff:ff:ff:ff
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP mode DEFAULT group default qlen 1000
    link/ether 4c:bb:47:4b:72:7d brd ff:ff:ff:ff:ff:ff
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
10: can3: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
13: l4tbr0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc noqueue state DOWN mode DEFAULT group default qlen 1000
    link/ether 3e:c7:e7:79:f3:87 brd ff:ff:ff:ff:ff:ff
14: usb0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast master l4tbr0 state DOWN mode DEFAULT group default qlen 1000
15: usb1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast master l4tbr0 state DOWN mode DEFAULT group default qlen 1000
```

**IP 地址：**

```bash
# [Host PC → J501 SSH]
ssh J501 'ip addr show | grep -E "^[0-9]|inet "'
```

**实际输出：**

```
1: lo: <LOOPBACK,UP,LOWER_UP> ...    inet 127.0.0.1/8 scope host lo
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> ...    inet 192.168.55.25/24 brd 192.168.55.255 scope global dynamic noprefixroute eth1
```

**接口映射表：**

| 接口 | 类型 | 状态 | IP | 说明 |
| --------- | ---- | ----- | -- | ----------- |
| enp3s0 | 千兆以太网 | 未启用 | - | SMSC 7430，未连接网线 |
| enp4s0 | 千兆以太网 | 未启用 | - | SMSC 7430，未连接网线 |
| enp5s0 | 千兆以太网 | 未启用 | - | SMSC 7430，未连接网线 |
| eno1 | 千兆以太网 | 未启用 | - | 板载以太网端口 |
| eth1 | 以太网 | **已启用** | 192.168.55.25 | 主机网络共享 |
| can0\~can3 | CAN-FD | 未启用 | - | 4 个 CAN 通道（详见下文） |
| l4tbr0 | 网桥 | 未启用 | - | USB 网桥（已禁用） |

### (4) PCI 设备检查

```bash
# [Host PC → J501 SSH]
ssh J501 'lspci'
```

**实际输出：**

```
0000:00:00.0 PCI bridge: NVIDIA Corporation Device 229c (rev a1)
0000:01:00.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:01.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:02.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:03.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:03:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0000:04:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0000:05:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0004:00:00.0 PCI bridge: NVIDIA Corporation Device 229c (rev a1)
0004:01:00.0 Non-Volatile memory controller: Phison Electronics Corporation PS5013 E13 NVMe Controller (rev 01)
```

**说明：**

- **NVIDIA 229c**：Tegra234 SoC PCIe 控制器
- **Pericom PI7C9X2G404**：用于扩展多个以太网端口的 PCIe 交换芯片
- **SMSC 7430**：三个千兆以太网控制器
- **Phison PS5013 E13**：NVMe SSD 控制器

### (5) CAN 总线检查

```bash
# [Host PC → J501 SSH]
ssh J501 'ip -details link show can0; ip -details link show can2'
```

**实际输出（can0 — 原生 CAN）：**

```
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mttcan: tseg1 2..255 tseg2 0..127 sjw 1..127 brp 1..511 brp-inc 1
          mttcan: dtseg1 1..31 dtseg2 0..15 dsjw 1..15 dbrp 1..15 dbrp-inc 1
          clock 50000000 numtxqueues 1 numrxqueues 1 ... parentbus platform parentdev c310000.mttcan
```

**实际输出（can2 — 通过 SPI 扩展的 CAN）：**

```
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mcp251xfd: tseg1 2..256 tseg2 1..128 sjw 1..128 brp 1..256 brp-inc 1
          mcp251xfd: dtseg1 1..32 dtseg2 1..16 dsjw 1..16 dbrp 1..256 dbrp-inc 1
          clock 40000000 numtxqueues 1 numrxqueues 1 ... parentbus spi parentdev spi0.0
```

| 接口 | 控制器 | 总线 | 时钟 | 特点 |
| --------- | ---------- | --- | ----- | --------------- |
| can0 | mttcan | 平台 | 50MHz | 内置于 SoC，原生 CAN-FD |
| can1 | mttcan | 平台 | 50MHz | 内置于 SoC，原生 CAN-FD |
| can2 | mcp251xfd | SPI (spi0.0) | 40MHz | 外部芯片，电气隔离 |
| can3 | mcp251xfd | SPI (spi0.1) | 40MHz | 外部芯片，电气隔离 |

> **知识点**：`mttcan` 是 Tegra SoC 的内置 CAN 控制器，性能最佳；`mcp251xfd` 是 Microchip 的独立 CAN-FD 控制器，通过 SPI 连接，适用于需要更多通道或电气隔离的场景。第 M3.2 课详细介绍了 CAN-FD 配置。

### (6) I2C / SPI / UART 检查

```bash
# [Host PC → J501 SSH]
ssh J501 'echo "I2C:"; ls /dev/i2c-*; echo "SPI:"; ls /dev/spidev*; echo "UART:"; ls /dev/ttyTHS*'
```

**实际输出：**

```
I2C:
/dev/i2c-0
/dev/i2c-1
/dev/i2c-2
/dev/i2c-3
/dev/i2c-4
/dev/i2c-5
/dev/i2c-6
/dev/i2c-7
/dev/i2c-8
SPI:
/dev/spidev1.0
/dev/spidev1.1
/dev/spidev2.0
/dev/spidev2.1
UART:
/dev/ttyTHS1
/dev/ttyTHS2
/dev/ttyTHS4
```

| 总线 | 数量 | 设备路径 | 典型用途 |
| --- | ----- | ------------ | ------------ |
| I2C | 9 | /dev/i2c-0 \~ /dev/i2c-8 | 传感器、IMU、驱动器 |
| SPI | 4 | /dev/spidev1.0\~1.1, 2.0\~2.1 | CAN 扩展、显示屏 |
| UART | 3 | /dev/ttyTHS1, 2, 4 | 调试串口、IMU、GPS |

### (7) NVMe 存储检查

```bash
# [Host PC → J501 SSH]
ssh J501 'lsblk'
```

**实际输出：**

```
NAME         MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
nvme0n1      259:0    0 119.2G  0 disk
|-nvme0n1p1  259:1    0 117.8G  0 part /
|-nvme0n1p10 259:10   0    64M  0 part /boot/efi
...
mmcblk0      179:0    0  59.2G  0 disk
zram0-7      252:0-7  0   1.9G  0 disk [SWAP]
```

**说明：** NVMe SSD 容量为 119.2GB（Phison PS5013 E13）；117.8GB 的系统分区挂载在 `/`。此外还有 59.2GB eMMC（mmcblk0）和 8×1.9GB zram 交换空间。

### (8) SSD 读写速度测试

```bash
# [Host PC → J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**实际输出：**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**结果：NVMe SSD 写入速度为 335 MB/s**，满足实时数据采集和 AI 模型加载的需求。

### (9) 温度与散热

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /sys/class/thermal/thermal_zone*/temp; echo "---"; cat /sys/class/thermal/cooling_device*/cur_state'
```

**实际输出：**

```
39375
35781
37062
38093
37000
39375
---
0
0
0
0
0
0
0
0
0
0
0
0
0
```

**说明：** 六个温度传感器的读数为 35.8°C \~ 39.4°C（40W 模式下空闲时），13 个散热设备的值均为 0（风扇未全速运行）。

### (10) 设备型号和序列号

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /proc/device-tree/model; echo; cat /proc/device-tree/compatible; echo; cat /proc/device-tree/serial-number; echo'
```

**实际输出：**

```
NVIDIA Jetson AGX Orin Developer Kit
nvidia,p3737-0000+p3701-0004nvidia,p3701-0004nvidia,tegra234
1424225004690
```

## 1.1.6 M.2 接口扩展

### (1) M.2 Key M（NVMe SSD）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_m2_key_m.png" alt="M.2 Key M installation" /></div>

双 M.2 Key M 插槽，支持 PCIe Gen4x4 NVMe SSD。支持的容量：128GB / 256GB / 512GB / 1TB / 2TB。

**SSD 写入测试：**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_ssd_write_test.png" alt="SSD write test" /></div>

**查看 SSD 信息（需要 sudo 权限）：**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_nvme_list.png" alt="NVMe device list" /></div>

### (2) M.2 Key E（WiFi/蓝牙）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_m2_key_e.png" alt="M.2 Key E installation" /></div>

支持 Wi-Fi 6 和蓝牙 5.x 模块。有关兼容的模块和天线，请参阅[无线模块列表](https://wiki.seeedstudio.com/cn/Wireless_Module_List)。安装前，请拆下外壳螺丝：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_module_install.png" alt="Module installation illustration" /></div>

**WiFi 性能测试：**

```bash
# [J501 local terminal] iperf3 must be installed first
# Server side (Host PC) runs: iperf3 -s
# On the J501 run:
iperf3 -c <服务器IP>
```

### (3) M.2 Key B（4G/5G 模块）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.3_m2_key_b.png" alt="M.2 Key B installation" /></div>

支持 4G/5G 蜂窝通信模块，配备 Nano SIM 卡槽。有关兼容的 4G 模块，请参阅 [4G 模块列表](https://wiki.seeedstudio.com/cn/4G_Module_List)。验证步骤（仅供参考）：

```bash
# [J501 local terminal] The following commands must be run directly on the J501 (some require sudo)
# 1. Check hardware detection
lsusb
# 2. Verify the driver
lsmod | grep option
# 3. Install ModemManager
sudo apt install modemmanager && sudo systemctl restart ModemManager
# 4. Verify detection
mmcli -L
# 5. Set the APN (China Mobile example)
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method auto
# 6. Activate the connection
sudo nmcli con up "gsm"
# 7. Check the status
mmcli -m 0
```

## 1.1.7 接口功能映射表

| 接口 | 设备名称 | 类型 | 用途 | 状态 | 后续课程 |
| --------- | ----------- | ---- | ------- | ----- | ---------------- |
| 千兆以太网 1 | enp3s0 | RJ45 | 连接激光雷达 | 未启用 | M3.1 |
| 千兆以太网 2 | enp4s0 | RJ45 | 备用 | 未启用 | - |
| 千兆以太网 3 | enp5s0 | RJ45 | 备用 | 未启用 | - |
| 板载以太网 | eno1 | RJ45 | 备用 | 未启用 | - |
| 共享以太网 | eth1 | - | 连接主机 | 已启用（192.168.55.25） | 1.3 |
| CAN-FD 1 | can0 | 接线端子 | 底盘通信 | 已停止 | M3.2 |
| CAN-FD 2 | can1 | 接线端子 | 云台/扩展 | 已停止 | M3.2 |
| CAN-FD 3 | can2 | 接线端子（SPI） | 扩展总线 | 已停止 | M3.2 |
| CAN-FD 4 | can3 | 接线端子（SPI） | 扩展总线 | 已停止 | M3.2 |
| I2C 0-8 | /dev/i2c-\[0-8] | 4 针 | 传感器/驱动器 | 可用 | M3.2 |
| SPI 1-2 | /dev/spidev\[1-2].\[0-1] | 6 针 | CAN 扩展/传感器 | 可用 | M3.2 |
| UART 1 | /dev/ttyTHS1 | 4 针 | 调试串口 | 可用 | 1.2 |
| UART 2 | /dev/ttyTHS2 | 4 针 | IMU/GPS | 可用 | M3.2 |
| UART 3 | /dev/ttyTHS4 | 4 针 | 扩展串口 | 可用 | M3.2 |
| USB 3.0 | 总线 001/002 | Type-A | 摄像头/外设 | 可用 | M2.2 |
| USB-C 调试 | - | Type-C | 调试 UART | 可用 | 1.2 |
| USB-C 恢复 | - | Type-C | 烧录 | 可用 | 1.2 |
| NVMe SSD | /dev/nvme0n1 | M.2 M | 系统存储（119GB） | 已使用 39% | - |
| HDMI | - | HDMI 2.1 | 显示输出 | 可用 | - |
| M.2 Key E | - | M.2 | WiFi/蓝牙 | 未安装 | - |
| M.2 Key B | - | M.2 | 4G/5G | 未安装 | - |
| GMSL2 | - | Mini-Fakra | 摄像头扩展 | 未安装 | M2.1 |


## 1.1.8 接线拓扑

主机和 J501 均可通过同一路由器连接互联网（为方便起见，本课程采用与主机直连的方式；详情请参阅第 1.3.2 节）。下方拓扑图展示了 J501 在机器人系统中的典型接线方案，涵盖感知、通信和执行三个主要方面：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.8_wiring_topology.png" alt="J501 wiring topology" /></div>

> 有关各接口对应的设备名称和后续课程，请参阅 1.1.7 节中的接口功能映射表。


## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
