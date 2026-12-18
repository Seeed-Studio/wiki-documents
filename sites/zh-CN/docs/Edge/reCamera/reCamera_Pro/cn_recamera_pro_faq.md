---
description: reCamera Pro 常见问题解答——系统重启、固件更新、USB NCM 驱动、Wi-Fi、SDK 下载、镜头更换、静态 IP 配置、模型转换、3D/CAD 文件和 RTSP 流媒体。
title: reCamera Pro 常见问题
sidebar_label: 常见问题
keywords:
  - reCamera
  - reCamera Pro
  - 常见问题
  - 问答
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
sku: 10003420
sidebar_position: 8
last_update:
  date: 12/18/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/recamera_pro_qa/
---

# reCamera Pro 常见问题

以下是有关 reCamera Pro 的常见问题。如果此处未涵盖您的问题，请参阅本页底部的[收集日志并联系支持](#收集日志并联系支持)。

## 1. 如何重置设备？

请参阅 https://wiki.seeedstudio.com/cn/recamera_pro_firmware_update/#重启系统

## 2. 如何升级固件？

请参阅 https://wiki.seeedstudio.com/cn/recamera_pro_firmware_update/#更新固件

## 3. 如果无法识别 NCM 驱动，该怎么办？

首先确保固件已升级到最新版本。如果仍然无法正常工作，请参阅 https://wiki.seeedstudio.com/cn/recamera_network_connection/#USB-网络设置

## 4. 为什么无法连接 Wi-Fi？

请检查固件是否已更新到最新版本。如果问题仍未解决，请联系我们获取售后服务。

## 5. 在哪里可以获取 SDK？

SDK 链接：https://wiki.seeedstudio.com/cn/recamera_pro_bsp_download/

## 6. 可以更换镜头吗？

可以。reCamera Pro 采用可更换镜头设计。前镜头面板采用磁吸式设计——取下前盖，然后旋转镜头即可更换。

## 7. 如何设置静态 IP？

1. 打开浏览器，在地址栏中输入摄像头当前的 IP 地址。（如果不知道该地址，请使用 USB 线将摄像头连接到电脑，然后输入 `192.168.42.1`。）按回车键并登录——用户名为 `admin`，密码为首次登录时设置的密码。
2. 依次进入 **Device Info** → **Network Settings** → **Wired Network Settings**。
3. 找到 **IP Assignment**，将其从 **Automatic** 更改为 **Manual**。
4. 填写以下三个字段：
   - **IP address**：与路由器处于同一子网且未被其他设备使用的地址。例如，如果路由器地址为 `192.168.1.1`，可使用 `192.168.1.200`（前三段与路由器保持一致，最后一段选择不常用的数字，例如 200）。
   - **Subnet mask**：`255.255.255.0`
   - **Gateway**：路由器的地址，例如 `192.168.1.1`。
5. 将 DNS 保持为自动设置。如果希望手动填写，请使用 `223.5.5.5` 作为首选 DNS，`8.8.8.8` 作为备用 DNS。
6. 点击 **Save**。之后，在浏览器中使用刚设置的新 IP 地址访问摄像头——如果页面能够打开，则说明配置成功。

:::warning
⚠️ 需要注意的是：IP 地址的前三段必须与路由器一致，否则将无法访问摄像头。如果发生这种情况，请不要慌张——使用 USB 线将摄像头连接到电脑，然后访问 `192.168.42.1` 将其改回。
:::

## 8. 如何转换模型？

请参阅 https://wiki.seeedstudio.com/cn/recamera_pro_sensecraft/

## 9. 在哪里可以找到 3D 文件 / CAD 文件？

我们仍在整理相关文件。

## 10. 如何使用 RTSP？

在 WebUI 中，找到视频/显示设置区域并打开 **Streaming Settings**。选择所需的流媒体协议（例如 RTSP），然后配置流地址以及账户用户名和密码。配置完成后，即可使用 VLC 媒体播放器接收视频流。

## 收集日志并联系支持

如果以上解答均无法解决您的问题，请从设备收集日志并联系我们的技术支持团队。

建议通过 WebUI 收集：打开 **Terminal** → **System Log**，并在问题发生后立即下载日志文件。完整操作步骤请参阅[收集日志以获取支持](/cn/recamera_pro_collect_logs/)，其中包括如何查找固件版本和设备信息。

您也可以通过 SSH 收集日志（将 `<device-ip>` 替换为设备的 IP 地址；必须在 Connection Settings 中启用 SSH）：

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

请将日志压缩包通过电子邮件发送至 **techsupport@seeed.io**，并附上：

- 问题描述：您执行了什么操作、发生了什么情况，以及您期望发生什么。
- 您的硬件型号和固件版本。
