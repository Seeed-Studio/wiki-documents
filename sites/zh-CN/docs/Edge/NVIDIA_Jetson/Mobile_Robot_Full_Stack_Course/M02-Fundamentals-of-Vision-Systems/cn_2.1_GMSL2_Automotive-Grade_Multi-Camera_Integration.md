---
title: "Jetson GMSL2 车规级多相机集成"
description: "移动机器人全栈课程：2.1 GMSL2：车规级多摄像头集成"
keywords:
  - reComputer
  - Jetson
  - 机器人技术
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_gmsl_automotive_grade_multi_camera
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 实验代码和配置：[GitHub 仓库](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 2.1 GMSL2：车规级多摄像头集成

## 什么是 GMSL2？

GMSL2（第二代千兆多媒体串行链路）是 Analog Devices（原 Maxim Integrated）推出的一种高速串行器/解串器（SerDes）技术，专为汽车及其他高可靠性场景中的视频、音频和控制数据传输而设计。它通过单根同轴电缆或屏蔽双绞线（STP）提供高达 6 Gbps 的正向数据传输速率，同时承载反向控制通道，将高清视频流、I²C 配置、GPIO 信号甚至供电（PoC）集成在一根线缆上。与第一代 GMSL 相比，GMSL2 在带宽、传输距离、电磁兼容抗扰度和功能安全方面均有显著提升，并支持 HDCP 内容保护。它广泛应用于汽车环视摄像头、ADAS 传感器、域控制器显示屏和工业机器人视觉等对实时性和可靠性要求严格的场景。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DEq5bdwPZoVFk9x68Bpc55Hknlf.png" alt="Mini-Fakra 4-in-1 cable" /></div>

## GMSL 与 CSI 的比较

GMSL 和 CSI（MIPI CSI-2）并非相互竞争、互斥的技术，而是处于不同层级且经常协同工作的两种接口技术。CSI-2 是由 MIPI 联盟定义的摄像头串行接口协议，规定了从传感器向处理器传输图像数据的格式，广泛用于手机、嵌入式系统和汽车 SoC 中的短距离板级连接。其物理层采用 D-PHY 或 C-PHY，典型传输距离为厘米级。相比之下，GMSL 是 Analog Devices 推出的一套完整 SerDes（串行器/解串器）解决方案，专为汽车等长距离、强干扰环境设计，可通过单根同轴电缆或屏蔽双绞线在超过 15 米的距离上传输视频、控制信号甚至电力。在典型的汽车摄像头链路中，两者协同使用：图像传感器将 CSI-2 信号输出至 GMSL 串行器，由串行器通过长线缆传输；随后 GMSL 解串器将其还原为 CSI-2 信号并输入域控制器 SoC。CSI-2 解决的是“如何在芯片之间传输图像数据”的协议问题，而 GMSL 解决的是“如何在长距离上可靠传输”的物理链路问题。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/DDeLbmDJqoh3IpxrMptcQEo4nNh.png" alt="CSI vs GMSL" /></div>

## 硬件清单

- reComputer Robotics J501 / reComputer mini J501 + GMSL 扩展板
- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) / SG8S-AR0820 GMSL2 摄像头
- [Fakra 四合一线缆](https://www.seeedstudio.com/Mini-fakra-Coaxial-Cable-4-in-1-0-5m-Female-to-Female-p-6484.html)

| <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/T5LFbUbVqoARCHxZR37cPey6nOe.png" alt="J501 expansion board" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/XZtGbkTWqorbaNxgzfucztxlnWc.png" alt="Sensing 3G camera" /> | <img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Hi4Pb2fbFo3SHWxPypecQuNonse.png" alt="Fakra 4-in-1 cable" /> |
|---|---|---|
| reComputer mini J501 + GMSL 扩展板 | Sensing 3G GMSL 摄像头 | Fakra 四合一线缆 |

## 使用指南

### 硬件连接

按照下图所示的连接方式，将您的 GMSL 摄像头连接到 J501 载板。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/KvirbW6J4okHZixybbgcW0Z5nnh.png" alt="Hardware connection" /></div>

### 选择设备树

按照以下步骤选择设备树。

> 注意：本章使用的参考硬件为 Seeed reComputer J501 mini 和 Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html) 摄像头。实际使用时，请选择与您的硬件组合相匹配的设备树；配置详情请参阅 [GMSL 配置选择](https://wiki.seeedstudio.com/cn/recomputer_j501_mini_getting_started/#%E6%89%A9%E5%B1%95%E7%AB%AF%E5%8F%A3---gmsl)。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/NK0DbLglwo77zjxFjCbcyr3vn3b.png" alt="Device tree configuration" /></div>

设备重启后，如果选择了正确的设备树文件，应能看到已连接的摄像头：

```bash
ls /dev/video*
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/Sw07bMFXOoGLkBx5qmZc6aBYnBg.png" alt="Video device list" /></div>

### 多摄像头同步

这是用于在 J501 载板上启用四个 GMSL 摄像头的设备树配置。启动时，它会为四个摄像头创建 CSI/V4L2 链路，并配置 MAX96712 解串器的 FSYNC 输入以及四个 MAX96717 串行器的 MFP7 FSYNC 输出，使同一个同步时钟通过 GMSL 链路传输至四个摄像头的 FSIN/触发引脚，从而让四个传感器按照共同的硬件级时序曝光。

#### 检查媒体控制器拓扑

```bash
media-ctl -d /dev/media0 -p
```

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/P7A5bCip2ogMpjxrVWNcmw3onub.png" alt="media-ctl topology" /></div>

此步骤用于验证传感器、串行器、解串器、CSI 和 V4L2 节点是否已连接。

#### 检查摄像头是否正在使用

```bash
fuser /dev/video0 /dev/video1 /dev/video2 /dev/video3
```

没有输出表示摄像头当前未被使用。

#### 设置串行器/解串器格式

```bash
sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'

sudo media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
sudo media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
```

> 注意：请将分辨率设置为与实际连接的摄像头相匹配。下表列出了 J501 载板支持的 GMSL 摄像头型号及其对应的分辨率。

| GMSL 摄像头型号 | 分辨率（YUYV8_1X16） | sensor_mode |
|---|---|---|
| SG3S-ISX031C-GMSL2F（Sensing 3G） | 1920×1536 | 0 |
| J501 载板支持的 200 万像素 GMSL 型号 | 1920×1080 | 1 |
| SG8S-AR0820-GMSL2F | 3840×2160 | 2 |

#### 设置 V4L2 节点格式和传感器模式

```bash
for i in 0 1 2 3; do
  sudo v4l2-ctl -d /dev/video${i} \
    --set-fmt-video=width=1920,height=1536,pixelformat=YUYV \
    -c sensor_mode=0
done
```

> `sensor_mode` 参数表示不同的 GMSL 摄像头型号和分辨率：
>
> - sensor_mode=0 -------> YUYV8_1X16/1920x1536
> - sensor_mode=1 -------> YUYV8_1X16/1920x1080
> - sensor_mode=2 -------> YUYV8_1X16/3840x2160

检查设置是否生效：

```bash
for i in 0 1 2 3; do
  echo "===== /dev/video${i} ====="
  v4l2-ctl -d /dev/video${i} --get-fmt-video --get-parm
done
```

预期输出：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/YB3vbry1joFt6Ix1VfmchRzenzc.png" alt="Format parameter output" /></div>

#### 同步启动所有摄像头

将以下脚本复制到 J501 并运行：

```bash
#同时启动多个相机
bash gmsl4_start.sh preview
```

> 注意：如果您的 GMSL 摄像头型号不是 Sensing [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)，请将脚本中的分辨率参数 `WIDTH, HEIGHT, FPS = 1920, 1536, 30` 修改为实际分辨率。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M02-Fundamentals-of-Vision-Systems/2.1_GMSL2_Automotive-Grade_Multi-Camera_Integration/images/BeIUbjExDoZ6VkxZLxxc933un9o.gif" alt="Four-channel synchronized preview" /></div>

##### 运行代码

> **注意**：将 `<Jetson IP>` 替换为 Jetson 的实际 IP 地址。在 Jetson 上运行 `hostname -I` 即可查找；不要重复使用固定地址。

该脚本包含在本仓库的 `code/2.1_gmsl2/gmsl4_start.sh` 中（来自飞书 2.1 附件，约 16 KB）。它支持五种模式：`preview / stream / verify / stop / status`。

1. 将脚本从本仓库复制到 Jetson（远程地址为 `<Jetson IP>`，用户为 `seeed`）：

   ```bash
   scp docs/M02-Fundamentals-of-Vision-Systems/code/2.1_gmsl2/gmsl4_start.sh seeed@<Jetson IP>:~/
   ```

2. 为脚本添加可执行权限：

   ```bash
   ssh seeed@<Jetson IP> 'chmod +x ~/gmsl4_start.sh'
   ```

3. 启动四摄像头预览：

   ```bash
   ssh seeed@<Jetson IP> 'bash ~/gmsl4_start.sh preview'
   ```

脚本默认配置为适用于 SG3S-ISX031C-GMSL2F，分辨率和帧率为 1920×1536@30（脚本设置 `WIDTH, HEIGHT, FPS = 1920, 1536, 30`），并预设 `sensor_mode=0`。使用其他型号时，请先将脚本中的 `WIDTH, HEIGHT, FPS` 修改为该型号的实际分辨率和帧率（参见上方型号表），然后再运行。

`preview` 模式要求 Jetson 连接显示器（本地 X11）。如果没有显示器，请运行 `bash gmsl4_start.sh verify` 进行无显示器自检。

---

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
