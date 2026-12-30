---
description: 本 Wiki 全面介绍 Jetson Mini J501 载板的硬件特性和接口使用方法。该载板专为边缘 AI 和机器人场景设计，本文涵盖详细规格、支持的模块、设置说明，以及 M.2、以太网、USB、CAN、UART、DI/DO、I2S 和 GMSL2 摄像头扩展等接口的实用指南。
title: Jetson Mini J501 硬件、JetPack 刷写与接口
tags:
  - Mini J501 载板
  - 刷写 JetPack
  - 机器人
  - 接口使用
  - 接口
  - 硬件
image: https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg
slug: /recomputer_j501_mini_getting_started
sku: 100020039
last_update:
  date: 07/09/2026
  author: Dayu
createdAt: '2025-11-25'
updatedAt: '2026-09-27'
url: https://wiki.seeedstudio.com/cn/recomputer_j501_mini_getting_started/
---
# Mini J501 载板硬件与入门指南

Mini J501 是一款紧凑型高性能边缘 AI 载板，适用于 NVIDIA Jetson AGX Orin 模块（32GB/64GB）。它在 MAXN 模式下可提供高达 275 TOPS 的 AI 算力，并提供丰富的连接选项，包括双千兆以太网端口、用于 5G 和 Wi-Fi/蓝牙模块的 M.2 插槽、2 个 USB 3.2 端口、CAN、通过可选扩展提供的 GMSL2、I2C 和 UART。它预装了 JetPack 6.2.1 和 Linux BSP，支持快速部署边缘 AI 应用。

Mini J501 也可用于机器人场景。它支持 NVIDIA Isaac ROS、Hugging Face、PyTorch 和 ROS 2/1 等框架，能够将模型驱动的决策与实体机器人控制相结合，包括运动规划、传感器融合和多摄像头感知。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg" alt="适用于 Jetson AGX Orin 的 reComputer Mini J501 载板概览"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J501-Carrier-Board-with-GMSL-Bundle-for-Jetson-AGX-Orintm.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱</font></span></strong>
    </a>
</div>

## reComputer Jetson Mini J501 载板概述

| **俯视图** |
|:---------:|
| ![图 1](https://files.seeedstudio.com/wiki/recomputer-j501-mini/top.png) |
| **侧视图** |
| ![图 2](https://files.seeedstudio.com/wiki/recomputer-j501-mini/side.png) |
| **底视图** |
| ![图 3](https://files.seeedstudio.com/wiki/recomputer-j501-mini/bottom.png) |

## 📝 部件清单

- Mini J501 载板 x 1
- 电源和 JST 扩展板 x 1
- XT30 转 DC 线缆 x 1
- USB Type-A 转 Type-C 线缆 x 1
- 扩展板散热片 x 1
- 螺柱（M3*30）x 5
- M3 六角螺母 x 5
- 用于 Jetson 模块和 M.2 Key M 的螺丝（CM2.5*L.4）x3
- 用于 M.2 Key E 的螺丝（CM2*3.0）x1
- 用于 M.2 Key B 的螺柱（M2*2.0）x1
- 用于 M.2 Key B 的螺丝（CM3*4.0）x1
- 用户手册 x 1

:::note
1.在高电压供电和高工作温度条件下，请根据散热设计指南设计可靠的散热方案。
2.请为模块安装散热片，以获得更好的性能。
3.在高电压输入和高负载运行期间，请勿触摸散热片，以防烫伤。
4.验证用电源适配器建议：请使用 Seeed 官方网站推荐的电源适配器。

- 19V/4.74A 5525 圆形插头电源适配器
- 确保满足最大功耗要求。
2.交流电源线兼容性
- 请根据所在地区购买适用的三叶草型交流电源线。
3.配件兼容性
- 为获得最佳性能和兼容性，请仅使用官方推荐的配件（例如无线模块、摄像头和外设）。

:::

## 🔍 规格

### 载板规格

<table border="1" cellPadding="8" cellSpacing="0">
  <thead>
    <tr>
      <th>类别</th>
      <th>项目</th>
      <th>详情</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowSpan="1">存储</th>
      <td>M.2 KEY M PCIe</td>
      <td>1 个 M.2 KEY M PCIe（M.2 NVMe 2280 SSD）</td>
    </tr>
    <tr>
      <th rowSpan="2">网络</th>
      <td>M.2 KEY E</td>
      <td>1 个用于 WiFi/蓝牙模块的 M.2 Key E</td>
    </tr>
    <tr>
      <td>以太网</td>
      <td>1 个 RJ45 10GbE && 1 个 RJ45 1GbE</td>
    </tr>
    <tr>
      <th rowSpan="13">输入/输出</th>
      <td>USB</td>
      <td>2 个 USB 3.2 Type-A（10Gbps）；<br />1 个 USB 2.0 Type C（调试）；<br />1 个 USB 3.0 Type C（恢复/调试）</td>
    </tr>
    <tr>
      <td>摄像头</td>
      <td>2 个四合一 GMSL2 Mini-Fakra 连接器（可选）；</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>2 个 CAN JST 4 针连接器（GH 1.25）；</td>
    </tr>
    <tr>
      <td>DI/DO</td>
      <td>1 个 DI JST 6 针连接器（GH 1.25）；<br />1 个 DO JST 5 针连接器（GH 1.25）；</td>
    </tr>
      <tr>
      <td>I2S</td>
      <td>1 个 I2S JST 6 针连接器（GH 1.25）</td>
    </tr>
    <tr>
      <td>RS485</td>
      <td>1 个 RS-485 JST 4 针连接器（GH 1.25）</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1 个 UART JST 6 针连接器（与 DO 复用）</td>
    </tr>
    <tr>
      <td>显示</td>
      <td>1 个 HDMI 2.1</td>
    </tr>
    <tr>
      <td>风扇</td>
      <td>1 个 4 针风扇连接器（12V PWM）</td>
    </tr>
    <tr>
      <td>扩展端口</td>
      <td>2 个摄像头扩展排针（用于 GMSL2 板）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1 个 RTC 2 针接口；</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>1 个电源 LED，绿色；<br />1 个 SSD LED，绿色；<br />1 个用户 LED，RGB</td>
    </tr>
    <tr>
      <td>按钮</td>
      <td>1 个恢复按钮；<br />1 个复位按钮</td>
    </tr>
    <tr>
      <th rowSpan="1">电源</th>
      <td colSpan="2">19-48V XT30（随附 XT30 转 5525 DC 插孔线缆）</td>
    </tr>
    <tr>
      <th rowSpan="1">Jetpack 版本</th>
      <td colSpan="2">Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th rowSpan="3">机械规格</th>
      <td>尺寸（宽 x 深 x 高）</td>
      <td>110mm x 110mm x 38mm</td>
    </tr>
    <tr>
      <td>重量</td>
      <td>200g</td>
    </tr>
    <tr>
      <td>安装方式</td>
      <td>桌面、壁挂</td>
    </tr>
    <tr>
      <th rowSpan="1">工作温度</th>
      <td colSpan="2">-20℃~60℃（25W 模式）；<br />-20℃~55℃（MAXN 模式）；<br />（使用兼容的带风扇散热片）</td>
    </tr>
    <tr>
      <th rowSpan="1">保修</th>
      <td colSpan="2">2 年</td>
    </tr>
    <tr>
      <th rowSpan="1">认证</th>
      <td colSpan="2">RoHS、REACH、CE、FCC、UKCA、KC</td>
    </tr>
  </tbody>
</table>

## 📦 烧录 JetPack 操作系统

### 支持的模块

- [NVIDIA® Jetson AGX Orin™ 64GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ 32GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### 准备工作

- Ubuntu 主机
- Mini J501 载板
- NVIDIA® Jetson AGX Orin 模块
- Nano/NX 模块主动散热风扇
- NVMe M.2 2280 内置 SSD
- USB Type-C 数据传输线

:::info

我们建议使用实体 Ubuntu 主机，而不是虚拟机。
请参考下表准备主机。

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> JetPack 版本 </td>
        <td class="dbon" colspan="4"> Ubuntu 版本（主机） </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
        <td > 24.04 </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 7.2</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

<p><strong>注意：</strong> 对于 JetPack 7.2，Ubuntu 24.04 仅支持烧录和目标设备端组件安装。如果需要主机开发组件，请使用 Ubuntu 20.04 或 22.04。</p>

:::

### 准备 Jetpack 镜像

在此，我们需要将与所用 Jetson 模块对应的系统镜像下载到 Ubuntu 主机：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Jetpack 版本</th>
      <th>Jetson 模块</th>
      <th> GMSL </th>
      <th>下载链接 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBTfK_OM_cXTprx9CJvpzjLATc_KYF8KOz3UWaS6NDewaM">下载</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>6ff6f6150382c0989bb5b3d0d0eb04e991baf01a840588f537795a13ad5bb99b</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBEAer-QKz0RL-69rOS52hEAXG8A8WVmcr-1AQI8zcVu3o">下载</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>519766313e0d4bd17c885427063b74ea8ff0858720eedad4ceb972ecdf6a8e0b</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAUQ4ithrVMQLSE274ftNcLAdScXb2OFE8LXfabvKzaGS8">下载</a></td>
      <td>53859b314aba332c417c7295d9f6b6711bc7d8c4352dad55aa917af80757330c</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBvVrfoK43HRL2Y3PDLtz8wAUzka-auuvvWTx0J4QCrtwc">下载</a></td>
      <td>16408ec8d3b8b0e01eb7edd81b0367357f7dddfdee09388da4c74591d31f917a</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
JetPack 镜像文件较大，下载可能需要约 60 分钟。请等待下载完成。
:::

:::info
要验证下载固件的完整性，可以比较 SHA256 哈希值。

在 Ubuntu 主机上打开终端并运行命令 `sha256sum <File>`，以获取下载文件的 SHA256 哈希值。如果所得哈希值与 Wiki 中提供的 SHA256 哈希值一致，则表明下载的固件完整无损。
:::

⚙️ **SEEED Jetson 载板的所有 `.dts` 文件和其他源代码均可从以下位置下载：** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)


### 进入强制恢复模式

:::info
在继续安装步骤之前，我们需要确保载板处于强制恢复模式。
:::

<details>

<summary> 分步说明 </summary>

**步骤 1.** 按住 **REC** 按钮。

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/reset.png" alt="Mini J501 上用于强制恢复模式的复位按钮位置" />
</div>

**步骤 2.** 连接电源线为载板供电，然后松开 **REC** 按钮。

**步骤 3.** 使用 USB Type-C 数据传输线将开发板连接到 Ubuntu 主机。

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/flash-port.png" alt="Mini J501 上的 USB-C 烧录/恢复端口" />
</div>

**步骤 4.** 在 Linux 主机上打开终端窗口并输入命令 `lsusb`。如果返回内容中包含与所用 Jetson SoM 对应的以下输出之一，则开发板已进入强制恢复模式。

- 对于 AGX Orin 32GB：**0955:7223 NVidia Corp**
- 对于 AGX Orin 64GB：**0955:7023 NVidia Corp**

下图以 AGX Orin 32GB 为例：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="显示 NVIDIA 恢复设备的 lsusb 输出"/>
</div>

</details>

### 烧录到 Jetson

**步骤 1：** 解压下载的镜像文件：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-mini-agx-orin-j501x-32g-7.2.0-39.2.0-2026-06-25.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**步骤 2：** 执行以下命令，将 JetPack 系统烧录到 NVMe SSD：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

如果烧录成功，您将看到以下输出

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="显示进入 J501 烧录目录的 cd 命令的终端截图"/></div>

:::note
烧录命令可能需要运行 2-10 分钟。
:::

**步骤 3：** 使用 PD 转 HDMI 适配器将 Mini J501 连接到显示器，或使用 PD 线缆直接连接支持 PD 输入的显示器，然后完成初始配置：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Mini J501 的 JetPack 6 配置界面"/>
</div>

:::info
请根据需要完成**系统配置**。
:::

## 🔌 接口使用

以下各节介绍 Mini J501 开发板的各种接口及其使用方法。

## M.2 Key M

M.2 Key M 专为高速 NVMe SSD 设计，可为机器人应用提供超高速数据传输。

### 支持的 SSD 如下

- [128GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内置 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)

### 硬件连接

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-real.png" alt="Mini J501 已安装 SSD 的 M.2 NVMe 连接器"/>
</div>

### 使用说明

测试 SSD 读写速度之前，需要在 Jetson 终端中输入以下命令：

```bash
sudo apt update
sudo apt install smartmontools
sudo smartctl -i /dev/nvme0n1
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t.png" alt="列出 Mini J501 中 NVMe 设备的终端输出"/>
</div>


创建脚本文件以测试 SSD 读写速度：


```bash
#You need to create a blank test file first
cat <<'EOF' | sudo tee test_nvme.sh >/dev/null
#!/usr/bin/env bash
set -e

sudo dd if=/dev/zero of=test bs=1000M count=1 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=test of=/dev/null bs=1000M count=1
sudo rm -rf test
EOF
```

运行脚本以测试 SSD 读写速度：
```bash
sudo chmod +x test_nvme.sh
./test_nvme
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Mini J501 上使用 NVMe 存储的终端命令"/>
</div>



## M.2 Key E

M.2 Key E 接口是一种标准 M.2 连接器，主要用于连接 Wi-Fi 和蓝牙等无线模块，以扩展无线通信能力。

### 硬件连接

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/KEY-E.png" alt="Mini J501 载板上的 M.2 Key E 连接器"/>
</div>

### 使用说明

要测试 Wi-Fi 性能，请使用以下命令（将 IP 地址替换为测试服务器的地址）：

```bash
iperf3 -c 192.168.6.191
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/wifi_speed.png" alt="Mini J501 上的 WiFi 速度测试结果"/>
</div>

可通过 M.2 Key E 插槽使用蓝牙功能。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/bluetooth.png" alt="Mini J501 上的蓝牙扫描或配对输出"/>
</div>

## 以太网

Mini J501 载板配备一个 1Gbps 和一个 10Gbps RJ45 以太网端口，可提供高速有线网络连接。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-real.png" alt="Mini J501 以太网口已连接到网络"/>
</div>

要测试以太网端口速度，请按如下方式使用 `iperf3`：

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` 是 iperf3 服务器的 IP 地址。客户端将连接到该服务器以执行带宽测试。
`<bind_ip>` 将指定的本地 IP 地址绑定为测试流量的源地址。
:::

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-speed.png" alt="Mini J501 上的 Ethernet 速度测试结果"/>
</div>

## LED

Mini J501 有两个可控制的 LED。下面演示如何控制 LED 显示**绿色**、**红色**或**蓝色**。

<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/led.jpg" alt="Mini J501 载板上的 LED 指示灯"/>
</div> -->

### 使用说明

控制 LED 的参考命令如下：

```bash
#change to red
echo 1 | sudo tee /sys/class/leds/on-board:red/brightness
echo 0 | sudo tee /sys/class/leds/on-board:red/brightness
#change to green
echo 1 | sudo tee /sys/class/leds/on-board:green/brightness
echo 0 | sudo tee /sys/class/leds/on-board:green/brightness

#change to blue
echo 1 | sudo tee /sys/class/leds/on-board:blue/brightness
echo 0 | sudo tee /sys/class/leds/on-board:blue/brightness

```

LED 控制效果如下图所示：

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-rg.jpg" alt="Mini J501 上的红色和绿色 LED 状态"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-gg.jpg" alt="Mini J501 上的绿色 LED 状态"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-bg.jpg" alt="Mini J501 上的蓝色和绿色 LED 指示灯"/>
</div>

## USB

Mini J501 载板配备多种 USB 端口，包括 2 个 USB 3.2 Type-A 端口（10Gbps）、一个 USB 3.0 Type-C 端口，以及一个用于设备模式或调试的 USB 2.0 Type-C 端口，提供多样化的连接选项。

### USB-A 速度测试

创建脚本以测试 USB 设备速度：

```bash
sudo vim test_usb
```

粘贴以下内容：

```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
sudo dd if=/dev/zero of=/dev/$1 bs=1000M count=2 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=/dev/$1 of=/dev/null bs=1000M count=2
EOF
```

赋予脚本执行权限并进行测试：

```bash
sudo chmod +x test_usb
./test_usb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/usba-test.png" alt="Mini J501 上的 USB-A 速度测试输出"/>
</div>



### USB 2.0 Type-C 端口

通过 USB-C 数据线使用此串口，您可以在 PC 端监控输入和输出的调试信息。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/debug-port-real.png" alt="Mini J501 USB 2.0 Type-C 调试口"/>
</div>


在您的 PC（而非 Jetson）上安装串口登录工具，并登录到 `/dev/ttyUSB0`（也可能是 `ttyUSB1` 或 2）：

```bash
sudo apt update
sudo apt install screen
screen /dev/ttyUSB0 115200
```

随后，您可以通过另一台 Linux 主机上的串口控制 Jetson 的终端，如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/login-usb.png" alt="Mini J501 的 USB 串口控制台登录提示"/>
</div>


## 风扇

reComputer Jetson Mini J501 配备：

- 1 个 4 针风扇连接器（12V PWM）：兼容标准 12V PWM 风扇，还支持精确调速，非常适合高性能散热需求。

### 硬件连接

Mini J501 提供一个用于风扇的标准 4 针排针。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan0.png" alt="Mini J501 载板上的 FAN0 连接器"/>
</div>

**风扇**数据手册中的原理图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan1.png" alt="Mini J501 载板上的 FAN1 连接器"/>
</div>

**J1** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan2.png" alt="Mini J501 载板上的 FAN2 连接器"/>
</div>

:::note
有关更多信息，请查看[此处](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)。
:::

### 使用说明

**创建脚本以设置风扇转速：**

```bash
cat test_fanSpeedSet
```

粘贴以下内容：

```bash
#!/bin/bash
sudo systemctl stop nvfancontrol
sleep 2
echo "000000" | sudo -S chmod 777 /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
echo $1 > /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
```


此外，我们可以使用 `jtop` 工具手动设置风扇转速。


## CAN

CAN（控制器局域网）是一种可靠的车载总线标准，使微控制器和设备无需主机即可相互通信。  

Mini J501 提供两个集成在 JST 4 针（GH1.25）接口中的 CAN 接口。此外，两个 CAN 接口均**支持 CAN-FD**，CAN0 和 CAN1 如下所示：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-real.png" alt="Mini J501 CAN 连接器与接线引脚"/>
</div>

**CAN0** 和 **CAN1** 的引脚定义类似，接口示意图如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-jst.png" alt="Mini J501 上的 CAN JST 连接器"/>
</div>

**CAN0** 对应 **J6**，引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can0-ds.png" alt="CAN0 接口配置或状态输出"/>
</div>

**CAN1** 对应 **J7**，引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can1-ds.png" alt="CAN1 接口配置或状态输出"/>
</div>

### CAN 通信
本节将 Jetson 上的 CAN0 和 CAN1 连接起来，演示如何在 `Classic CAN mode` 和 `CAN-FD mode` 下在 CAN0 和 CAN1 之间发送和接收数据。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/CAN-connect.png" alt="Mini J501 两台设备之间的 CAN 接线连接"/>
</div>

CAN0 和 CAN1 的终端电阻可通过两个引脚控制：位于 gpiochip1 line4 的 PAA.04 和位于 gpiochip1 line7 的 PAA.07。  

终端电阻控制遵循以下规则：  
```
When `PAA.04 = 1`, the 120 Ω termination resistor of CAN0 is **disconnected**;  
when `PAA.04 = 0`, the 120 Ω termination resistor of CAN0 is **connected**.

When `PAA.07 = 1`, the 120 Ω termination resistor of CAN1 is **disconnected**;  
when `PAA.07 = 0`, the 120 Ω termination resistor of CAN1 is **connected**.
```

输入以下命令查看 gpiochip 1 上的引脚：
```bash
gpioinfo gpiochip1
```

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gpiochip1-can.png" alt="Mini J501 上 gpiochip1 CAN 设置命令输出"/>
</div>


参考以下命令将 `PAA.04` 和 `PAA.07` 设置为 0：
```bash
sudo gpioset --mode=wait gpiochip1 4=0
sudo gpioset --mode=wait gpiochip1 7=0
```

参考以下命令将 `PAA.04` 和 `PAA.07` 设置为 1：
```bash
sudo gpioset --mode=wait gpiochip1 4=1
sudo gpioset --mode=wait gpiochip1 7=1
```



#### 经典 CAN 模式

创建 `test_can.sh`，以测试标准模式下 **CAN0** 和 **CAN1** 之间的数据收发：

```bash
touch test_can.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
`test_can.sh` 的脚本代码如下：

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash

echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S ip link set can1 down

# set buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288

 #set to 2M bps
echo "000000" | sudo -S ip link set can0 type can bitrate 2000000
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 type can bitrate 2000000
echo "000000" | sudo -S ip link set can1 up

sleep 2

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

cangen can1 &
candump can0
```

</details>

**CAN0** 和 **CAN1** 之间的数据收发将会完成：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can_normal.jpg" alt="Mini J501 CAN 普通模式缓冲区大小设置"/>
</div>


#### CAN-FD 模式

在[数据手册](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)中，可以找到如下所示的 **CAN0/CAN1** 接口接线图：


<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/can1_datasheet.png" alt="Mini J501 CAN1 数据手册中 CAN-FD 模式的引脚定义"/>
</div> -->

<!-- 这里将演示如何使用 [USB 转 CAN 分析仪适配器](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html)通过 CAN1 接口进行数据通信。 -->

创建 `test_canfd.sh`，以测试 CAN-FD 模式下 CAN0 和 CAN1 之间的数据收发：

```bash
touch test_canfd.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
`test_canfdfd.sh` 的脚本代码如下：

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash

# configure CAN FD mode
#CAN bus rate set to 500 kbps, data rate set to 5 Mbps.
echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 down
echo "000000" | sudo -S sudo ip link set can1 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can1 up


# config buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288


# check CAN FD status
echo "CAN0 status:"
ip -details link show can0

echo "CAN1 status:"
ip -details link show can1

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

candump can0 &
cangen can1 -f

```

</details>

CAN0 和 CAN1 之间的数据收发将会完成：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-fd.jpg" alt="Mini J501 CAN FD 状态检查输出"/>
</div>


## GPI && GPO

### GPI

Mini J501 提供一个用于 GPI 的标准 6 针 JST 接口。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-real.png" alt="Mini J501 GPI 实物硬件连接"/>
</div>

数据手册中的 **GPI** 原理图如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-jst.png" alt="Mini J501 GPI JST 连接器接线"/>
</div>

**J12** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-ds.png" alt="Mini J501 GPI 数据手册引脚分配"/>
</div>


启用 **GPI 1** 至 **GPI 4** 以读取输入状态：
```bash
sudo gpioset --mode=wait 0 131=0
```


要读取 **GPI 1** 至 **GPI 4** 的输入，请参考以下命令：
```bash
sudo gpioget 0 96  #read the input of GPI 1
sudo gpioget 0 104 #read the input of GPI 2
sudo gpioget 0 86  #read the input of GPI 3
sudo gpioget 0 83  #read the input of GPI 4
```

读取到高电平时返回 1；读取到低电平时返回 0。

### GPO

Mini J501 提供一个用于 GPO 的标准 6 针 JST 接口。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-real.png" alt="Mini J501 GPO 实物硬件连接"/>
</div>


数据手册中的 **GPO** 原理图如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Mini J501 GPO JST 连接器接线"/>
</div>

**J14** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Mini J501 GPO 数据手册引脚分配"/>
</div>

启用 **GPO 1** 至 **GPO 4** 以输出状态：
```bash
sudo gpioset --mode=wait 0 79=1
```


要设置 **GPO 1** 至 **GPO 4** 的输出，请参考以下命令：

```bash
sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to high voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to high voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to high voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to high voltag


sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to low voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to low voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to low voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to low voltag
```


## UART

Mini J501 提供一个用于 UART 串行通信的标准 6 针 JST 接口。
UART 和 GPO 使用同一个 JST 接口。该接口默认为 GPO 功能。**如果需要切换到 UART 功能，必须指定新的设备树并重启设备，才能使更改生效。**


进行 **UART** 通信时，请按照以下方式接线。这里以 USB 转 TTL 工具为例。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-real.png" alt="Mini J501 UART 实物硬件连接"/>
</div>

数据手册中的 **UART** 原理图如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Mini J501 UART JST 连接器接线"/>
</div>

**J14** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Mini J501 UART 数据手册引脚分配"/>
</div>



:::warning
UART 和 GPO 共用同一个物理接口。默认情况下，该接口用作 GPO。如果需要切换到 UART，请参考本节内容。
:::

对于不同的模块，需要下载对应的设备树文件。

AGX Orin 32G 的 `.dtb` 下载链接：  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb)  

AGX Orin 64G 的 `.dtb` 下载链接：  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb)  

将设备树复制到指定路径：
```bash
# AGX Orin 32G
sudo cp tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb /boot/

# AGX Orin 64G
sudo cp tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb /boot/
```

备份并修改 `/boot/extlinux/extlinux.conf`，添加一行以指向新的 `.dtb` 文件：

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.bak
sudo vim /boot/extlinux/extlinux.conf
```

根据所使用的设备树文件名，在 `extlinux.conf` 中添加一行 `FDT=/your_path`。以 AGX Orin 32G 为例：

```python
LABEL primary
      MENU LABEL primary kernel
      LINUX /boot/Image
      INITRD /boot/initrd
      FDT=/boot/tegra234-j501x-0000+p3701-0004-recomputer-mini.dtb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-edit.png" alt="AGX Orin 64G 的 UART 配置编辑"/>
</div>


6 针 JST **UART** 接口在 Jetson 上映射为 `/dev/ttyTHS1`。可以使用 `minicom` 查看串口数据的收发情况：

```bash
sudo apt install minicom
sudo minicom -D /dev/ttyTHS1
```


## RS485

RS485 接口提供稳定且抗干扰的差分通信通道，常用于工业环境。它支持长距离、多点串行通信，非常适合连接传感器、电机控制器、PLC 和其他工业设备。 

### 硬件连接

Mini J501 提供一个用于 RS485 的 JST 4 针（GH 1.25）接口。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-real.png" alt="Mini J501 RS-485 实物硬件连接"/>
</div>

**RS485** 数据手册中的原理图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-jst.png" alt="Mini J501 RS-485 JST 连接器接线"/>
</div>

**J8** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-ds.png" alt="Mini J501 RS-485 数据手册引脚分配"/>
</div>



### 使用说明
参考以下命令启用 **RS485** 接口：

```bash
sudo gpioset --mode=wait 1 9=0  # Enable 120R resistance

sudo gpioset --mode=wait 0 126=0 # Enable RS485
```


**RS485** 接口在 Jetson 上映射为 `/dev/ttyTHS4`。可以使用 `cutecom` 与 PC 测试串口数据的收发：

```bash
sudo apt install cutecom
sudo cutecom
```

选择 `/dev/ttyTHS4`，将 Jetson 和 PC 的波特率均设置为 9600，并通过 RS485 转 USB 模块连接 Jetson 和 PC。
串口数据收发效果如下图所示：

<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_jetson.png" alt="Jetson side" height={200} />
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_PC.png" alt="PC side" height={200} />
</div>

## I2S

I2S 接口提供数字音频通信总线，用于在设备之间传输立体声音频数据。Mini J501 支持标准 I2S 信号，可为语音交互、声源定位和实时音频处理等应用提供高质量、低延迟的音频输入和输出。

### 硬件连接
Mini J501 提供一个用于 **I2S** 的 JST 5 针连接器（GH 1.25）。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/I2S-real.png" alt="Mini J501 I2S 实物硬件连接"/>
</div>


**I2S** 数据手册中的原理图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-jst.png" alt="Mini J501 I2S JST 连接器接线"/>
</div>


**J9** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-ds.png" alt="Mini J501 I2S 数据手册引脚分配"/>
</div>


### 使用说明

要启用 **I2S**，需要在 `jetson-io.py` 中进行配置。在终端中运行以下命令：

```bash
sudo python /opt/nvidia/jetson-io/jetson-io.py
```

然后，参考以下四个步骤启用 I2S 接口：

- 步骤 1：选择 **Jetson 40-pin header** 选项  
- 步骤 2：选择 **Configure header pins manually**  
- 步骤 3：选择 `i2s2`；选中后会显示 `[*]` 标记  
- 步骤 4：保存设置并重启 Jetson  

<div style={{ 
  display: 'grid', 
  gridTemplateColumns: '1fr 1fr', 
  gap: '10px', 
  justifyContent: 'center', 
  alignItems: 'center' 
}}>

  <!-- Step 1 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>步骤 1</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/1-i2s.png" 
         alt="Step 1" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 3 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>步骤 3</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/3-i2s.png" 
         alt="Step 3" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 2 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>步骤 2</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-i2s.png" 
         alt="Step 2" 
         height={500} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 4 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>步骤 4</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/4-i2s.png" 
         alt="Step 4" 
         height={460} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

</div>


启用 **I2S** 后，本节将演示如何使用 I2S 驱动双声道扬声器。首先，在终端中输入以下命令：

```bash
amixer -c APE cset name="I2S2 Mux" "ADMAIF1" # Speaker
```

如果使用麦克风：
```bash
amixer -c APE cset name="ADMAIF2 Mux" "I2S2" # Microphone
```

参考以下命令驱动扬声器，其中 `-c` 应改为所使用扬声器的声道数：

```bash
speaker-test -t sine -f 440 -c 2
```

扬声器正常工作时，可以在终端中看到输出，如下图所示。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-speaker.png" alt="Mini J501 I2S 扬声器连接用法"/>
</div>

## RTC


Mini J501 提供一个用于 **RTC**（3V）的标准 2 针接口。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc0.png" alt="Mini J501 RTC0 命令输出截图"/>
</div>

**RTC** 数据手册中的原理图如下所示：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc1.png" alt="Mini J501 RTC1 命令输出截图"/>
</div>

**J15** 的引脚定义如下：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc2.png" alt="Mini J501 RTC2 命令输出截图"/>
</div>



接入外部电池后，可以在终端中检查 `rtc0`（主 RTC，对应板载电池）的运行状态：

```bash
cat /sys/class/rtc/rtc0/power/runtime_status
```


## 扩展接口 - GMSL

Mini J501 载板配有用于 GMSL 扩展板的摄像头扩展接口，可同时连接并运行四个 GMSL 摄像头。

### 硬件连接

以下是 Mini J501 载板上的 GMSL 摄像头扩展板连接插槽（需要提前准备扩展板）：

<div align="center">
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real1.png" alt="Mini J501 GMSL 实物硬件连接 1"/>
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real2.png" alt="Mini J501 GMSL 实物硬件连接 2"/>
</div>

以下是目前已支持的 GMSL 摄像头型号：

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A

### 使用说明

:::note
启用 GMSL 功能之前，请确保已安装包含 GMSL 扩展板驱动程序的 JetPack 版本。
:::

### 配置 Jetson IO 文件

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p1.png" alt="Mini J501 Jetson IO 配置文件第 1 页"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p2.png" alt="Mini J501 Jetson IO 配置文件第 2 页"/>
</div>

:::note
共有三个覆盖文件，分别为 Seeed GMSL 1X4 3G、Seeed GMSL 1X4 6G、Seeed GMSL 1X4 和 Orbbec Gemini 335Lg。它们分别对应 SG3S 的 3G 摄像头、SG2 和 SG8S 的 6G 摄像头以及 Orbbec 的摄像头。如图 3 所示，请根据摄像头型号配置 IO 文件。
:::

**步骤 2.** 安装视频接口配置工具。

```bash
sudo apt update
sudo apt install v4l-utils
```

<!-- ### Use the camera of Gemini 335Lg

```bash
#Download the Orbbec Gemini 335Lg visualization tool
wget https://github.com/orbbec/OrbbecSDK_v2/releases/download/v2.4.8/OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
#unzip and run the UI tool
unzip OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
cd OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64
./OrbbecViewer
```

首次开机时，您可能需要更新固件。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Mini J501 Jetson IO 文件更新截图"/>
</div>

打开数据流后，您可以查看摄像头的视频。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="Mini J501 GMSL 摄像头 Jetson IO 配置"/>
</div> -->

### 使用 SGxxx 系列摄像头

**步骤 1.** 设置串行器和解串器的通道格式。图中的接口编号与串行器/解串器编号相对应。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-Interface.png" alt="Mini J501 用于 SGxxx 摄像头的 GMSL 接口"/>
</div>

```bash
  media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_4_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_5_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_6_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_7_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_3":0[fmt:YUYV8_1X16/1920x1536]'

```

:::note
`ser_0_ch_0` 是解码器的第一个通道，`des_ch_0` 是第一个摄像头上的串行器，其他通道以此类推。如果连接的摄像头分辨率不同，则此处应根据摄像头的实际格式进行配置。
每次设备重启后，都需要设置串行器和解串器的通道格式。
:::

**步骤 2.** 设置摄像头的分辨率。

:::info
这里演示如何配置不同型号和分辨率的摄像头。
:::

```bash
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video0
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video1
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0  -d /dev/video2
v4l2-ctl -V --set-fmt-video=width=3840,height=2160 -c sensor_mode=2  -d /dev/video3 
```

:::note
`--set-fmt-video` 使用根据所连接摄像头选择的分辨率。sensor_mode 也应相应选择。目前有三个 sensor_mode 选项，分别对应不同的分辨率。

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**步骤 3.** 启动摄像头。

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video1 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video2 ! \
'video/x-raw,width=1920,height=1536,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video3 ! \
'video/x-raw,width=3840,height=2160,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/camera1.png" alt="SGxxx 系列摄像头接口使用，显示 camera1 的连接与配置"/>
</div>

## 显示

Mini J501 配备了一个 HDMI 接口，用于高分辨率显示输出。

## 资源

- [reComputer Mini J501 载板原理图](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_mini_J501_datasheet.pdf)

<!-- - [reComputer Mini J501 载板数据手册]() -->

- [Seeed 的 L4T 源代码](https://github.com/Seeed-Studio/Linux_for_Tegra)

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
