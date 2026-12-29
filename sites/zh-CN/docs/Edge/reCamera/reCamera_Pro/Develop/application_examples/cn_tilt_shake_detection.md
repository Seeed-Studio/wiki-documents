---
description: 本文介绍如何使用 reCamera Pro 板载陀螺仪 ICM-42670-P 采集角速度数据，实现设备倾斜和摇晃检测，并在触发时通过扬声器播放语音警告。
title: 倾斜和摇晃检测
keywords:
  - reCamera
  - reCamera Pro
  - IMU
  - 陀螺仪
  - ICM-42670-P
  - 倾斜检测
  - 摇晃检测
  - ALSA
  - aplay
image: https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif
slug: /recamera_pro_imu_tilt_shake_detection
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_imu_tilt_shake_detection/
createdAt: '2026-07-16'
updatedAt: '2026-12-03'
---

# 使用 reCamera Pro 板载 IMU 进行倾斜和摇晃检测

<div align="center"><img width={1000} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO-IMU-Detect.gif" /></div>

## 简介

本文介绍如何使用 reCamera Pro 板载六轴惯性测量单元（IMU）——ICM-42670-P 陀螺仪——实现设备倾斜和摇晃检测。当设备倾斜或摇晃时，系统将通过板载扬声器播放相应的语音警告。通过本教程，您将学习如何通过 Linux IIO 驱动读取陀螺仪原始数据、使用 ALSA 音频驱动播放警告声音，并最终集成一个完整的检测和警报程序。

## 硬件准备
- 一台 reCamera Pro

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即购买 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>



## 实现原理

系统通过采集板载陀螺仪（ICM-42670-P）的原始角速度数据，判断设备是否发生倾斜或摇晃。当前实现采用简单的阈值判断，后续可根据实际需求进行优化。

### 摇晃检测

当任意轴的角速度数据绝对值超过预设阈值时，判定为摇晃。

### 倾斜检测

当任意轴的角速度数据绝对值超过预设阈值时，判定为倾斜。

## 板载陀螺仪数据采集

reCamera Pro 的 Linux 环境使用 IIO（工业输入/输出）驱动，通过 sysfs 接口提供传感器数据和配置，供用户空间应用程序访问。传感器数据路径如下：

```
/sys/bus/iio/devices/iio:device1
```

陀螺仪的原始数据文件位于此目录中，如下图所示：

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_dir.png" /></div>

要获取陀螺仪原始数据，只需读取相应文件。例如，要获取陀螺仪的 X 轴数据，请读取 `in_anglvel_x_raw` 文件：

```bash
cat /sys/bus/iio/devices/iio:device1/in_anglvel_x_raw
```

执行结果如下所示：

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_imu_data.png" /></div>

## 使用板载扬声器

reCamera Pro 的板载扬声器通过标准 Linux ALSA 驱动控制。您可以使用以下命令查看当前声卡设备：

```bash
aplay -l
```

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_aplay_l.png" /></div>

使用以下命令播放音频文件：

```bash
aplay test.wav
```

:::note
`aplay` 是一个 ALSA PCM 播放器。它只能播放 PCM/WAV 格式的数据，无法解码 MP3。您可以使用以下命令将 MP3 转换为 WAV 格式：

```bash
ffmpeg -i test.mp3 test.wav
```
:::

## 基础实现代码

了解如何读取陀螺仪原始数据和播放音频后，接下来编写代码以实现完整功能。

### 陀螺仪数据采集

下面是一个最简函数示例，演示如何采集陀螺仪 X 轴数据。您可以扩展此函数以获取其他轴的数据。

```python
#!/usr/bin/env python3

DEVICE = "/sys/bus/iio/devices/iio:device1"

with open(f"{DEVICE}/in_anglvel_scale", "r") as f:
    scale = float(f.read().strip())

with open(f"{DEVICE}/in_anglvel_x_raw", "r") as f:
    raw = int(f.read().strip())

gyro_x = raw * scale

print(f"Gyroscope X: {gyro_x:.6f} rad/s")
```

### 音频播放

当设备触发倾斜或摇晃检测时，需要播放相应的语音警告。以下代码演示如何使用 Python 播放音频：

```python
#!/usr/bin/env python3

import subprocess

AUDIO = "test.wav"

subprocess.run([
    "aplay",
    AUDIO
])
```

### 最终实现代码

- 当设备摇晃时，将播放**“警告：请勿摇晃设备”**。
- 当设备倾斜时，将播放**“警告：设备已倾倒。请立即检查设备状态，防止发生意外”**。

相关代码可从 [reCamera_PRO_IMU_Detect](https://drive.google.com/drive/folders/1-3RTc0urrzMJVWGHqnLKwSMuZavLV9O0?usp=drive_link) 下载。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/reCamera_PRO_IMU_Detect/reCamera_PRO_CODE.png" /></div>

## 代码部署

以下步骤介绍如何将代码部署到 reCamera Pro 并运行：

1. 通过 SSH 将整个文件夹上传到 reCamera Pro：

```bash
scp -r ./icm42670_project root@deviceIP:/userdata
```

2. 运行主程序：

```bash
./main.py
```

:::note
1. 程序首次运行时会执行校准操作。运行 `main.py` 前，请确保设备放置平稳。如果需要重新校准（默认校准时长为 3 秒），请运行：

```bash
./main.py --force-calib
```

2. 查看代码使用帮助：

```bash
./main.py --help
```
:::

## 故障排除

- **无法读取陀螺仪数据**：确认路径 `/sys/bus/iio/devices/iio:device1` 存在，且 `in_anglvel_x_raw` 文件可读。如果路径不存在，可能是 IIO 驱动未加载；请检查内核模块。
- **音频播放失败**：确认音频文件为 WAV 格式，且 `aplay` 命令可用。如果扬声器没有声音，请检查 ALSA 音量设置。
- **校准失败**：确保校准期间设备保持静止且水平。如果校准时间不足，请使用 `--force-calib` 重新校准。


## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>