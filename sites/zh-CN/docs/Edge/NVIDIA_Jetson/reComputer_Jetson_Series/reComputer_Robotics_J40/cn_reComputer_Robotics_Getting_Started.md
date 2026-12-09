---
description: '开始使用 reComputer Robotics J401：规格、Orin Nano 和 NX 模块、JetPack 7.2 烧录、硬件概述及首次启动检查。'
title: reComputer Robotics 入门指南
tags:
  - J401-Robotics carrier board
  - Jetson
  - Robotics
  - reComputer
  - reComputer Robotics
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/recomputer-robotics_2.webp
slug: /recomputer_robotics_j401_getting_started
sku: 100071398, 114110310, 100026552
last_update:
  date: 11/27/2026
  author: Zibo
createdAt: '2025-08-06'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/cn/recomputer_robotics_j401_getting_started/
---
<div style={{ textAlign: "justify" }}>
reComputer Robotics J401 是一款专为先进机器人应用设计的紧凑型高性能边缘 AI 载板。它兼容运行于 Super/MAXN 模式的 NVIDIA Jetson Orin Nano/Orin NX 模块，可提供高达 157 TOPS 的 AI 算力。它配备丰富的连接接口，包括双千兆以太网端口、用于 5G 和 Wi-Fi/BT 模块的 M.2 插槽、6 个 USB 3.2 端口、CAN、GMSL2（通过可选扩展板）、I2C 和 UART，可作为强大的机器人中枢，处理来自各种传感器的复杂数据。预装 JetPack 6 和 Linux BSP，确保无缝部署。​
</div>

<div align="center">
  <img alt="reComputer Robotics J401 enclosure with the NVIDIA Jetson Orin Nano / Orin NX badge, front ports visible" width ="600" src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-114110310-recomputer-robotics_2.jpg"/>  
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html" target="_blank">
<strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
</a></div>

<!-- 购买链接 -->

## 特性

- **强大的硬件设计**：紧凑型高性能边缘 AI 计算机，搭载运行于 Super/MAXN 模式的 NVIDIA® Jetson™ Orin™ NX 16GB 模块，提供高达 157 TOPS 的 AI 算力。
- **多种机器人接口**：包括双 RJ45、用于 5G/Wi-Fi/BT 模块的 M.2 插槽、6 个 USB 3.2、2 个 CAN、GMSL2（需额外购买）、I2C 和 UART，可作为强大的机器人中枢。
- **软件配置**：预装 JetPack 6.2 和 Linux BSP，实现无缝部署。
- **应用与优势**：适合快速开发自主机器人，借助即用型接口和优化的 AI 框架加快产品上市。
- **宽工作温度范围**：在 25W 模式下可于 -20°C 至 60°C 的温度范围内可靠运行，在 40W 模式下可于 -20°C 至 50°C 的温度范围内可靠运行

## 规格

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
      <td>1 个 M.2 KEY M PCIe（附带 M.2 NVMe 2280 128G SSD）</td>
    </tr>
    <tr>
      <th rowSpan="3">网络</th>
      <td>M.2 KEY E</td>
      <td>1 个用于 WiFi/蓝牙模块的 M.2 Key E</td>
    </tr>
    <tr>
      <td>M.2 KEY B</td>
      <td>1 个用于 5G 模块的 M.2 Key B</td>
    </tr>
    <tr>
      <td>以太网</td>
      <td>2 个 RJ45 千兆以太网接口</td>
    </tr>
    <tr>
      <th rowSpan="13">输入/输出</th>
      <td>USB</td>
      <td>6 个 USB 3.2 Type-A（5Gbps）；<br />1 个 USB 3.0 Type-C（主机/DP 1.4）；<br />1 个 USB 2.0 Type-C（设备模式/调试）</td>
    </tr>
    <tr>
      <td>摄像头</td>
      <td>1 个四合一 GMSL2（mini fakra）（可选扩展板）</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>2 个 CAN0（XT30(2+2)）；<br />3 个 CAN1（4 针 GH 1.25 排针）</td>
    </tr>
    <tr>
      <td>显示</td>
      <td>1 个 DP1.4（Type C 主机）</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>1 个 UART 4 针 GH 1.25 排针</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>2 个 I2C 4 针 GH 1.25 排针</td>
    </tr>
    <tr>
      <td>风扇</td>
      <td>1 个 4 针风扇连接器（5V PWM）；<br />1 个 4 针风扇连接器（12V PWM）</td>
    </tr>
    <tr>
      <td>扩展端口</td>
      <td>1 个摄像头扩展排针（用于 GMSL2 扩展板）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>1 个 2 针 RTC 接口；<br />1 个 RTC 插座</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>3 个 LED（电源、活动和用户 LED）</td>
    </tr>
    <tr>
      <td>针孔按钮</td>
      <td>1 个电源按钮；<br />1 个复位按钮</td>
    </tr>
    <tr>
      <td>拨码开关</td>
      <td>1 个恢复开关</td>
    </tr>
    <tr>
      <td>天线孔</td>
      <td>5 个天线孔</td>
    </tr>
    <tr>
      <th rowSpan="1">电源</th>
      <td colSpan="2">19-54V XT30(2+2)（附带 XT30 转 5525 直流插孔线缆）</td>
    </tr>
    <tr>
      <th rowSpan="1">JetPack 版本</th>
      <td colSpan="2">预装 JetPack 6；支持 JetPack 7.2</td>
    </tr>
    <tr>
      <th rowSpan="3">机械规格</th>
      <td>尺寸（宽 x 深 x 高）</td>
      <td>115mm x 115mm x 38mm</td>
    </tr>
    <tr>
      <td>重量</td>
      <td>1100g</td>
    </tr>
    <tr>
      <td>安装方式</td>
      <td>桌面、壁挂</td>
    </tr>
    <tr>
      <th rowSpan="1">工作温度</th>
      <td colSpan="2">-20℃~60℃（25W 模式）；<br />-20℃~55℃（40W 模式）；<br />-20℃~50℃（MAXN 模式）；<br />（使用带风扇的 reComputer Robotics 散热器）</td>
    </tr>
    <tr>
      <th rowSpan="1">保修</th>
      <td>2 年</td>
    </tr>
    <tr>
      <th rowSpan="1">认证</th>
      <td>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## 硬件概述

<div align="center">
  <img alt="Front panel of the reComputer Robotics J401 with CAN0 and CAN1 called out" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-114110308_1.jpeg"/>  
</div>

<div align="center">
  <img alt="Rear view of the J401 carrier board labelled with the Orin module, 2x XT30, CAN, UART, IIC headers and the 5V/12V PWM fan connectors" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-1.jpeg"/>  
</div>

<div align="center">
  <img alt="Top view of the J401 carrier board labelled with the USB, RTC, M.2 Key B/E/M slots, RJ45, camera expansion header and DIP switch" width ="1000" src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image-robotic-2.jpeg"/>  
</div>

## 烧录 JetPack 操作系统

### 支持的模块

- [NVIDIA® Jetson Orin™ Nano 4GB 模块](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [NVIDIA® Jetson Orin™ Nano 8GB 模块](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [NVIDIA® Jetson Orin™ NX 8GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [NVIDIA® Jetson Orin™ NX 16GB 模块](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### 前提条件

- Ubuntu 主机
- reComputer Robotics
- NVIDIA® Jetson Orin™ Nano/NX 模块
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

### 准备 JetPack 镜像

在此，我们需要将与所用 Jetson 模块对应的系统镜像下载到 Ubuntu 主机：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>JetPack 版本</th>
      <th>Jetson 模块</th>
      <th> GMSL </th>
      <th>下载链接 1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBwi3AQXJiaTZiPQaKocDSkAciLsok9znKGnAPczuZ_IfY?e=S2v5QV">下载</a></td>
      <td style={{overflowWrap: 'anywhere'}}>c63d1219531245abecc7bbdcafc73d34<br />f75547454c7af85de40f08396a87e5ee</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB8NF028_DESZJ9WwSg2Q34AVCNXeZFkwJi8pbvCOcX4cI?e=Zahpfm">下载</a></td>
      <td style={{overflowWrap: 'anywhere'}}>5d1f3cd28eb44ca60132c87ccce5acaf<br />806ee945b486df9061a34de73fbb582b</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAakIBc6l2wS7qKAy-1ZeHPAbTtT8XLYaIgITvBGy8vezo?e=mPygXS">下载</a></td>
      <td style={{overflowWrap: 'anywhere'}}>e7f0c8e6b578d411f81122879f92c766<br />6adfada5ed493a4cc458dc169ca8c1b7</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBnWlTaU6nIQLDOcM2KRQM6AQ6A-ODC8DnWFKRSfW8vRmc?e=1AAVH8">下载</a></td>
      <td style={{overflowWrap: 'anywhere'}}>b08cbdad8ab6e50222146d3175a9d262<br />7d499bf1d67cfaf69cc737b5bfa9e33a</td>
    </tr>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA-2O74DXkSTp_gVyfbPTQsAZMxA6lcFT31M-4_tWNoXAQ">下载</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>2cc433a22e2966e0f6eefab22d344adbda2d8bfc984268439ba1fa039a6197b5</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQChCUynXPIQRanM6qJwgo4EAdibbuHZHvsmxplgMchIhao">下载</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>3740695ac249acc97808801304029b10fd4a28061b438362dd7d584c774735b9</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAcbCDN78XVR4tfWz6ci3LaAZSSW9QnYA5gRyV6FEsFWwo">下载</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>95c33335c473e17c7244851030a5b10a7db94b805bffca2c4cc3b6f91ff05b4d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>✅</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBWcZ484WLCQo7dVS9cZ1dkASdApXEdy48PYh74pdYVPzM">下载</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7bef9d165a62fc8d0d899b22530598f90f412bd00450bf0b92be10049a3f7735</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
JetPack 镜像文件较大，下载可能需要约 60 分钟。请耐心等待下载完成。
:::

:::info
要验证下载的固件是否完整，可以比较 SHA256 哈希值。

在 Ubuntu 主机上打开终端，运行命令 `sha256sum <File>`，获取下载文件的 SHA256 哈希值。如果所得哈希值与 Wiki 中提供的 SHA256 哈希值一致，则表明下载的固件完整无损。
:::

### 进入强制恢复模式

:::info
在继续安装步骤之前，需要确保开发板处于强制恢复模式。
:::

<details>

<summary> 分步指南 </summary>

**步骤 1.** 将开关拨至复位模式。

<div align="center">
  <img alt="J401 carrier board with the switch set to RESET mode and the USB Type-C flash port marked" width="{600}" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/flash1.jpg" />
</div>

**步骤 2.** 连接电源线，为载板供电。

**步骤 3.** 使用 USB Type-C 数据传输线将开发板连接到 Ubuntu 主机。

**步骤 4.** 在 Linux 主机上打开终端窗口，输入命令 `lsusb`。如果返回内容中出现与所用 Jetson 核心模块对应的以下输出之一，则表示开发板已进入强制恢复模式。

- 对于 Orin NX 16GB：**0955:7323 NVidia 公司**
- 对于 Orin NX 8GB：**0955:7423 NVidia 公司**
- 对于 Orin Nano 8GB：**0955:7523 NVidia 公司**
- 对于 Orin Nano 4GB：**0955:7623 NVidia 公司**

下图以 Orin Nano 8GB 为例

<div align="center">
  <img alt="lsusb output with the NVIDIA Corp. APX device highlighted, confirming the board is in recovery mode" width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png"/>
</div>

</details>

### 烧录到 Jetson

**步骤 1：** 解压下载的镜像文件：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-6.2-36.4.3-2026-02-06.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-orin-nano-8g-j401-gmsl-7.2.0-39.2.0-2026-11-16.tar.gz
```

**步骤 2：** 执行以下命令，将 JetPack 系统烧录到 NVMe SSD：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-robotics-j401-gmsl
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

如果烧录成功，您将看到以下输出

<div align="center"><img alt="Terminal log of the flash script ending with the message that flashing completed" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png"/></div>

:::note
烧录命令可能需要运行 2–10 分钟。
:::

**步骤 3：** 将 Robotics J401 连接到显示器：使用 PD 转 HDMI 适配器连接支持 HDMI 输入的显示器，或使用 PD 线缆直接连接支持 PD 输入的显示器，然后完成初始配置：

<div align="center">
  <img alt="JetPack 6 first-boot configuration wizard on a display connected over HDMI" width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png"/>
</div>

:::info
请根据需要完成**系统配置**。
:::

## 硬件接口使用

:::info
如果您想进一步了解硬件接口的详细规格和用法，请参阅[此 Wiki](https://wiki.seeedstudio.com/cn/recomputer_jetson_robotics_j401_getting_started/#接口使用)。
:::

## 常见问题

**设备出厂时预装了什么？**
设备预装了 JetPack 6.2 和 Seeed Linux BSP，无需烧录即可启动进入 Ubuntu 桌面。设备支持 JetPack 7.2，但需要通过主机烧录。

**可以订购哪些模块型号？**
Orin Nano 4GB、Orin Nano 8GB、Orin NX 8GB 和 Orin NX 16GB。配备 GMSL 摄像头扩展板的设备使用单独的 JetPack 6.2 镜像，其中包含 GMSL 驱动程序。

**烧录 JetPack 7.2 应使用哪个 Ubuntu 主机版本？**
Ubuntu 20.04、22.04 和 24.04 均可用于烧录和目标设备端组件。Ubuntu 24.04 仅支持这两个步骤；如果主机还需要开发组件，请使用 20.04 或 22.04。

**烧录前是否需要单独执行恢复步骤？**
是的。将开关拨至复位模式，使用 USB Type-C 数据线连接主机，并在运行烧录脚本前通过 `lsusb` 确认模块已被识别。

**在哪里可以找到接口引脚定义和测试命令？**
这些内容位于硬件接口页面，可通过“相关资源”中的链接访问。该页面涵盖 M.2 Key M/B/E、CAN 和 CAN FD、UART、I2C、USB、以太网以及 40 针排针。

## 相关资源

- [reComputer Robotics J401 硬件接口使用](/cn/recomputer_robotics_j401_getting_started/)
- [使用 GMSL 扩展板在 Jetson 上运行多个 GMSL 摄像头](/cn/multiple_cameras_with_jetson/)
- [在 reComputer 上实现 EtherCAT 通信](/cn/recomputer_ethercat_communication/)
- [reComputer Robotics J4012 产品页面](https://www.seeedstudio.com/reComputer-Robotics-J4012-p-6505.html)
- [wiki-documents 仓库和讨论](https://github.com/Seeed-Studio/wiki-documents/discussions/69)

## 资源

- [reComputer Robotics J401 载板原理图](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Robotics%20J401_V1.0_SCH_250421.pdf)
- [reComputer Robotics J401 载板数据手册](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)
- [reComputer Robotics 3D 文件](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp)
- [机械文档-reComputer Robotics PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf)
- [Seeed NVIDIA Jetson 产品目录](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Nvidia Jetson 对比](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Seeed Nvidia Jetson 成功案例](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson 单页简介](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
