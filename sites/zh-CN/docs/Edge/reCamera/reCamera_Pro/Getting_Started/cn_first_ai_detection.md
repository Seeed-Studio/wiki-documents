---
description: 为 reCamera Pro 接通电源，登录 Web 界面，启动实时预览并确认首次 AI 检测结果——从开箱到使用 AI 摄像头的最快途径。
title: '快速入门：查看首次 AI 检测结果'
keywords:
  - reCamera
  - reCamera Pro
  - 边缘 AI
  - 快速入门
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_getting_started
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_getting_started/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 快速入门：查看首次 AI 检测结果

本指南将帮助您在约 10 分钟内完成从 reCamera Pro 开箱到查看带有 AI 检测结果的实时视频预览：

1. [连接硬件](#1-连接硬件)
2. [登录 Web 界面](#2-登录-Web-界面)
3. [启动实时预览](#3-启动实时预览)
4. [确认 AI 检测正常运行](#4-确认-AI-检测正常运行)

{/* TODO(verify): add a "detection success" screenshot showing the live preview with a bounding box overlaid on a person, and confirm which model ships preloaded on current firmware and which firmware versions this first-login flow applies to. */}

## 指南视频

开始之前，请观看此快速入门视频，了解完整的设置流程：

<iframe width="800" height="450" src="https://www.youtube.com/embed/cQpdKcCFZys" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 1. 连接硬件

开始之前，请确保您已准备好：

- **电源**：直流电源线（规格：最低 **12 V、1 A**；出厂电源为 12 V、3 A）。
- **数据线**：支持**数据传输**的 USB Type-C 线缆（不能是仅支持充电的线缆），用于首次直接连接计算机。

连接步骤：

1. 将 12 V 直流电源线插入设备的电源接口。将 USB Type-C 线缆的一端连接到 reCamera Pro，另一端连接到计算机（下图以 Windows 主机为例）。
2. 观察状态指示灯：当**绿色 LED 常亮**时，设备已完成启动。

![系统状态指示灯和线缆连接示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/en_hardware_line.png)

### 状态指示灯说明

绿色 LED 显示系统状态；红色 LED 是电源指示灯。

| 绿色 LED 状态 | 含义 |
| --- | --- |
| 呼吸闪烁 | 设备正在启动 |
| 常亮 | 设备运行正常 |
| 熄灭 | 状态异常——核心进程未运行 |
| 每 100 毫秒闪烁一次 | 正在进行 OTA 更新 |
| 短闪 | 检测到文件系统存在异常的 SD 卡 |

## 2. 登录 Web 界面

reCamera Pro 内置 Web 界面，无需安装客户端软件。连接 USB 线缆后，计算机可通过默认地址直接访问设备。

:::note
登录前，请确保 USB Type-C 线缆已正确连接且绿色 LED 常亮。
:::

1. 在计算机上打开浏览器（推荐使用 Chrome 或 Edge）。
2. 访问默认 IP 地址：`http://192.168.42.1`。
3. **首次登录**：初始密码为 `recamera`。系统会要求您设置新密码——输入新密码后，使用用户名 `admin` 和新密码登录。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/img_v3_0213c_17e852c5-c73f-4a05-8ede-e02e2c7be6dg.png" />

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_a6gnjmMqnt.png" />

4. 登录后将进入主界面（默认为 **Real-time Preview** 页面）。

![Web 登录和主界面示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/web_login.png)

:::tip 在 Windows 上无法访问 192.168.42.1？
如果页面无法加载，通常是 Windows 虚拟网络适配器未自动获取 IP 地址。请参阅[按症状排查问题](/cn/recamera_pro_qa/#按症状排查问题)，按照步骤修复适配器问题。
:::

:::info 想要使用无线连接？
USB 连接仅在首次设置时需要。如需通过本地网络管理设备，请参阅[通过 Wi-Fi 访问设备](/cn/recamera_pro_wifi_access/)。
:::

## 3. 启动实时预览

在 **Real-time Preview** 页面上，点击 **Start** 开始播放。您应该能在浏览器中看到摄像头的实时视频画面——可借此调整摄像头朝向和镜头，并确认图像质量。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/2026-07-08 181849.png" />

预览页面还支持拍照、手动录像以及在主码流和子码流之间切换。详情请参阅：[预览、拍照和手动录像](/cn/recamera_pro_live_preview/)。

## 4. 确认 AI 检测正常运行

仅有实时预览只能证明视频链路正常。要确认 **AI 检测**链路正常，请运行推理任务并观察其输出：

1. 在左侧导航栏中打开 **AI Inference**。
2. 在 **Inference Configuration** 中，确保 **Inference Enable** 已开启，选择运行模型（设备已预装一个检测模型），然后点击 **Save Configuration**。
3. 检查 **Inference Status** 是否显示 **Running**，以及实时 FPS 是否不为零。
4. 查看 **Real-time Inference Monitoring** 区域：当目标出现在画面中时，检测结果会以日志形式持续输出，包含 `class_name`、`score`、`bbox` 和 `detection_count` 字段。

**验证方法**：站在摄像头前（或举起手机或人物图片）。一两秒内，您应该能看到 `class_name: person` 等条目及其置信度 `score`，预览画面中也会绘制边界框。如果出现结果，即可确认首次 AI 检测成功。

完整的推理配置说明（模型选择、检测类别、置信度和 IOU 阈值、推理频率、监控控件）请参阅 [AI 推理配置页面](/cn/recamera_pro_ai_inference/)。

{/* TODO(verify): confirm the exact preloaded model name shown in Running Model on current shipping firmware, and capture a screenshot of Real-time Inference Monitoring with a person detection. */}

## 后续步骤

- [第一个任务：检测并录像](/cn/recamera_pro_first_recording/)——将检测结果转化为事件录像并回放。
- [通过 Wi-Fi 访问设备](/cn/recamera_pro_wifi_access/)——拔下 USB 线缆并以无线方式管理设备。
- [部署前检查清单](/cn/recamera_pro_deploy_checklist/)——在现场安装设备前进行检查。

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
