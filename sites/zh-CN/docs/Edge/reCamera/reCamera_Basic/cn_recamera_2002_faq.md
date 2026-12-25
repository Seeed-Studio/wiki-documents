---
description: reCamera 2002 系列常见问题解答，涵盖恢复出厂设置、固件升级、USB NCM 驱动、Wi-Fi、静态 IP、Node-RED、模型转换、SDK、镜头更换、PoE 供电、配件、RTSP 和摄像头检测问题。
title: reCamera 2002 系列常见问题
sidebar_label: 常见问题
keywords:
  - 边缘计算
  - reCamera
  - reCamera 2002
  - 常见问题
  - 问答
image: https://files.seeedstudio.com/wiki/reCamera/recamera_banner.webp
slug: /recamera_basic_qa
sku: 102991897,102991896,102991894,102991895,101991223,102991898,101991224,102991899
sidebar_position: 7
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/recamera_basic_qa/
---

# reCamera 2002 系列常见问题

以下是有关 reCamera 2002 系列的常见问题。如果此处未涵盖您的问题，请参阅本页底部的[收集日志并联系支持](#收集日志并联系支持)。

## 1. 如何重置设备？

请参阅恢复出厂设置说明：https://wiki.seeedstudio.com/cn/recamera_getting_started/#factory-reset

## 2. 如何升级固件？

请参阅 https://wiki.seeedstudio.com/cn/recamera_os_version_control/

## 3. 如果无法识别 NCM 驱动，该怎么办？

首先确保固件已升级到最新版本。如果仍然无法正常工作，请参阅 https://wiki.seeedstudio.com/cn/recamera_network_connection/#usb-net-setup

## 4. 为什么无法连接 Wi-Fi？

首先确认您购买的 reCamera 版本是否支持 Wi-Fi。例如，“2002w”是 Wi-Fi 版本，其中的“w”代表 Wi-Fi。普通 2002 版本和 HQ PoE 版本不具备 Wi-Fi 功能。如果仍然无法连接 Wi-Fi，请附上截图并发送邮件至我们的技术支持邮箱 **techsupport@seeed.io**。

## 5. 如何设置静态 IP？

请参阅 https://wiki.seeedstudio.com/cn/configure_static_ip_on_recamera/

## 6. 如果 Node-RED 崩溃，该怎么办？

尝试重置设备：https://wiki.seeedstudio.com/cn/recamera_getting_started/#factory-reset

如果重置无效，请检查您的 Node-RED 流程是否过于复杂。受设备性能限制，过于复杂的工作流也可能导致 Node-RED 崩溃。

## 7. 如何转换模型？

请参阅 https://wiki.seeedstudio.com/cn/recamera_model_export_online/

## 8. 在哪里可以获取 SDK？

SDK 位于此仓库中：https://github.com/Seeed-Studio/reCamera-OS

## 9. 3D 文件 / CAD 文件在哪里？

它们都位于此仓库中：https://github.com/xr686/OSHW-reCamera-Series

## 10. 可以更换镜头吗？

只有 reCamera HQ PoE 版本支持更换镜头。镜头采用标准 M12 接口。

## 11. PoE 供电规格是什么？

48V，0.12A。

## 12. 可以单独购买配件吗？

可以。目前您可以在此处找到 reCamera 系列的所有配件：https://wiki.seeedstudio.com/cn/recamera/

## 13. 如何使用 RTSP？

在 Node-RED 中使用 RTSP 节点，然后在电脑上下载 VLC 媒体播放器。输入 RTSP 地址以及用户名和密码，即可观看 RTSP 实时视频流。

## 14. 摄像头节点显示“Not Found Camera Device”

reCamera 2002 系列采用模块化设计：三块 PCB 完全通过 BTB（板对板）连接器连接。如果设备受到外部冲击或剧烈振动，BTB 连接器可能会松动。您可以拆下前方镜头盖，检查 BTB 连接器是否松动；如果松动，请将其牢固地按回原位。如果问题仍未解决，请联系我们获取售后服务。

## 收集日志并联系支持

如果以上解答均无法解决您的问题，请收集设备日志并发送给我们的技术支持团队。

通过 SSH 登录设备（将 `<device-ip>` 替换为您的 reCamera 的 IP 地址；默认密码为 `recamera`）：

```bash
# Pack the available system logs into one archive
ssh recamera@<device-ip> "dmesg > /tmp/dmesg.log; logread > /tmp/logread.log 2>/dev/null; tar -czf /tmp/recamera-2002-logs.tar.gz -C /var/log . /tmp/dmesg.log /tmp/logread.log 2>/dev/null"

# Pull the archive back to your computer
scp recamera@<device-ip>:/tmp/recamera-2002-logs.tar.gz .
```

:::note
具体的日志位置因 reCamera OS 版本而异。上述命令汇集了通用日志来源——`dmesg`、`logread`（如果可用）和 `/var/log`——并跳过不存在的来源。
:::

请将日志压缩包发送至 **techsupport@seeed.io**，并附上：

- 问题描述：您执行了什么操作、发生了什么情况，以及您期望发生什么。
- 您的硬件型号（例如 reCamera 2002w / HQ PoE）和固件（reCamera OS）版本。
