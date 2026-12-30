---
description: 将 reCamera Pro 的 AI 检测结果发送到 MQTT 代理，以便与仪表板、自动化平台或自定义应用程序集成。
title: 通过 MQTT 发送检测结果
keywords:
  - reCamera
  - reCamera Pro
  - MQTT
  - AI 推理
  - 检测输出
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_mqtt
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_mqtt/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 通过 MQTT 发送检测结果

reCamera Pro 可以通过 MQTT 将 AI 推理结果输出到外部系统。这有助于与仪表板（例如 Home Assistant、Node-RED）、自动化平台或订阅检测事件的自定义应用程序集成。

## 配置 MQTT 输出

1. 在 Web 界面中，进入 **AI Inference** → **Inference Output Configuration**。
2. 选择输出模板、任务类型，并将 **MQTT** 选为输出方式。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_WaXFL9Pz9G.png" />

{/* TODO(verify): document MQTT broker configuration fields (broker address, port, topic, username/password, TLS), and confirm whether the Web UI exposes these or if they require SSH/API configuration */}

## 输出格式

MQTT 消息负载通常包含：

| 字段 | 描述 |
|---|---|
| timestamp | 推理结果时间戳 |
| task_type | 当前任务类型 |
| class_id | 检测到的类别 ID |
| class_name | 检测到的类别名称 |
| score | 检测置信度 |
| bbox | 边界框坐标 |
| detection_count | 当前帧中检测到的对象数量 |

{/* TODO(verify): confirm exact MQTT payload JSON schema and topic naming convention on production firmware */}

## 相关页面

- [配置检测](/cn/recamera_pro_ai_inference/)
- [通过 HTTP/UART 发送检测结果](/cn/recamera_pro_http_uart/)
- [Home Assistant 声音触发拍照提醒](/cn/recamera_pro_ha_sound_alert/)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
