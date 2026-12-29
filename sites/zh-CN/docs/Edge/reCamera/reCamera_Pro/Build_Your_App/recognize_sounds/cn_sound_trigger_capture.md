---
description: 在 reCamera Pro 上部署训练好的声音模型并配置声音事件触发器，以自动拍照或录像。
title: 通过声音触发拍摄
keywords:
  - reCamera
  - reCamera Pro
  - 声音触发
  - 声学实验室
  - 录像
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_sound_trigger
sku: 10003420
sidebar_position: 2
sidebar_label: '通过声音触发拍照或录像'
last_update:
  date: 12/28/2026
  author: sizhaozhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_sound_trigger/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 通过声音触发拍摄

训练声音模型后（参见[训练声音模型](/cn/recamera_pro_acoustic_lab_usage/)），部署该模型并配置声音事件触发器，以便在检测到特定声音时自动拍照或录像。

## 部署模型

1. 在 Acoustic Lab 中，找到界面底部的 **Deploy** 选项。
2. 在 **MODELS** 列表中，选择训练好的模型并部署。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Model_Deploy.png" /></div>

## 配置声音事件触发器

1. 返回 Web 界面主界面 → **Record Settings** → **Recording Configuration**。
2. 找到 **Sound Event Trigger** 选项并点击 **Configure**。
3. 选择要触发录像的声音类别。
4. 点击 **Confirm** 以应用设置。

<div align="left"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Acoustic_Lab_Usage/reCamera-PRO_Voice_Choice_Trigger.png" /></div>

### 配置项

| 配置项 | 说明 |
|---|---|
| 声音类别筛选 | 用于触发录像的声音类别 |
| 持续活动时间窗口 | 要求的持续活动时长（毫秒） |
| 置信度范围 | 声音识别的置信度阈值 |

{/* TODO(verify): confirm default confidence threshold and whether continuous activity window is required or optional */}

## 典型应用场景

- 异常声音检测（玻璃破碎、警报、机械故障）
- 语音指令触发（例如“救命”、“停止”）
- 设备状态声音识别
- 环境监测

## 相关页面

- [训练声音模型](/cn/recamera_pro_acoustic_lab_usage/)
- [配置事件录像](/cn/recamera_pro_record_settings/)
- [查找录像和存储位置](/cn/recamera_pro_storage/)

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
