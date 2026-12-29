---
description: 本指南将介绍设备上的硬件资源和接口。
title: reCamera Pro 硬件规格
keywords:
  - reCamera
  - reCamera Pro
  - 边缘 AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_hardware_specifications
sku: 10003420
sidebar_position: 1
sidebar_label: '硬件规格和引脚定义'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
createdAt: '2026-06-01'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/recamera_pro_hardware_specifications/
---

# 硬件规格
| 参数 | 规格 |
| --- | --- |
| 处理器 | RV1126B |
| CPU | 1.2GHz 四核 Cortex-A53 |
| NPU | 3 TOPS，支持 INT8/INT16 混合运算 |
| 内存 | LPDDR4 2GB / 4GB |
| 存储 | 16GB eMMC，SD 卡槽（最大支持 512GB） |
| 摄像头 | SC850SL（4K@30FPS） |
| IMU | 6 轴 IMU（ICM-42670-P）传感器（3 轴加速度计 + 3 轴陀螺仪） |
| 音频输出 | 额定功率为 1W 的 8 欧姆扬声器 |
| 音频输入 | 驻极体麦克风 x2 |
| 电源 | 支持 7.4V 锂电池充放电管理、直流输入（12V~24V，5525 圆形电源接口）、PoE 供电 |
| 网络与无线连接 | Wi-Fi 5.2、蓝牙 5.2、1000Mbps 以太网 |
| 接口 | 全功能 Type-C（OTG）、调试 UART、CAN ×2、22PIN MIPI DSI、GPIO ×2 |
| 工作温度 | -20°C ~ 50°C |

# 硬件接口示意图

## 后视图
![硬件接口示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![扩展连接器](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Expansion_CON.jpg)
![调试 UART](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Debug_Uart.jpg)

## 侧视图
![侧视图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Side.png)


## 前视图
![前视图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-PRO_Front_cover.png)

## 常见问题

### 问题 1：reCamera Pro 的工作温度范围是多少？

reCamera Pro 的额定工作温度为 **-20°C 至 50°C**，因此可部署在该温度范围内的无供暖室内空间、有遮蔽的户外机箱以及大多数工业环境中。在户外使用时，请将设备安装在防风雨机箱内，避免阳光直射导致机箱温度超过额定范围；还应避免温度快速变化时产生冷凝。

### 问题 2：出现问题时如何导出日志？

推荐使用网页界面：打开 **Terminal → System Log**，并在问题发生后立即下载日志文件——完整步骤请参阅[收集日志以获取支持](/cn/recamera_pro_qa/#收集日志以获取支持)。

如果您更喜欢使用 SSH，请将 `<device-ip>` 替换为设备的 IP 地址：

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your host
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

请将日志压缩包、简短的问题描述（您执行了什么操作 / 发生了什么 / 您期望的结果），以及硬件型号和固件版本通过电子邮件发送至 **techsupport@seeed.io**。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>