---
description: 将 reCamera Pro 连接到 Wi-Fi 网络，查找其局域网 IP 地址，并从 USB 直连切换到完全无线管理。
title: 通过 Wi-Fi 访问设备
keywords:
  - reCamera
  - reCamera Pro
  - Wi-Fi
  - 无线访问
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_wifi_access
sku: 10003420
sidebar_position: 3
sidebar_label: '通过 Wi-Fi 连接'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_wifi_access/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 通过 Wi-Fi 访问设备

开箱后，您可以通过 USB Type-C 线缆访问 `192.168.42.1` 来连接 reCamera Pro。要让设备访问互联网，或从局域网中的任意位置管理设备，请将其连接到 Wi-Fi 并切换到其局域网 IP 地址。

## 1. 连接到 Wi-Fi 网络

1. 登录 Web 界面（如果尚未登录，请参阅[快速入门](/cn/recamera_pro_getting_started/)）。
2. 点击左侧导航栏中的 **Device Info**。
3. 打开 **Network Settings**。reCamera Pro 内置 Wi-Fi 模块——如果 Wi-Fi 处于关闭状态，请将其启用，系统会扫描附近的网络。
4. 选择您的 Wi-Fi SSID，输入密码并连接。

![无线网络配置步骤示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_wifi_setting.png)

## 2. 查找设备的局域网 IP 地址

连接后，点击已连接网络的信息图标（其右侧的感叹号），即可查看详细网络信息，包括分配的 IP 地址、MAC 地址等。

![查看 Wi-Fi 详情示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/wifi_details.png)

![Device Info 中的网络详情](https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_vq4u1biblp.png)

## 3. 切换到无线访问并验证

1. 在连接到**同一局域网**的计算机上，打开浏览器并访问刚才找到的局域网 IP 地址，例如 `http://192.168.4.200`。
2. 使用管理员密码登录——您应该会看到与通过 USB 访问时相同的 Web 界面。
3. 打开 **Real-time Preview** 并点击 **Start**，确认视频也能通过 Wi-Fi 传输。

:::tip 拔下 USB 线缆以实现完全无线运行
通过局域网 IP 地址访问 Web 界面正常后，您可以安全地**拔下 USB Type-C 线缆**。USB 连接仅用于传输数据——设备会继续通过自身电源运行。
:::

:::note 仍需供电
拔下 USB 线缆**不会**切断电源：reCamera Pro 必须保持连接到 12 V 直流电源（或其他足够的电源）才能继续运行。

{/* TODO(verify): confirm supported power options when the USB cable is unplugged (DC barrel only, or also PD over Type-C) and state them explicitly here. */}
:::

## 注意事项

- 如果计算机和设备位于不同的网络中（例如隔离客户端的 2.4 GHz 和 5 GHz SSID，或访客网络），可能无法访问局域网 IP 地址——请将两者连接到同一网络。
- 设备重新连接时，Wi-Fi 地址可能会发生变化。对于长期安装，请在路由器上为设备的 MAC 地址预留固定地址，并按照[网络、时间和访问控制](/cn/recamera_pro_device_info/)完成其余网络设置。
- 如果在此步骤中连接失败，请参阅[按症状排查故障](/cn/recamera_pro_qa/#按症状排查故障)。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
