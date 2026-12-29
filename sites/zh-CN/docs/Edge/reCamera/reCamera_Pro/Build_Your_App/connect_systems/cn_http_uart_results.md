---
description: 通过 HTTP 或 UART 串口将 reCamera Pro 的 AI 检测结果发送到外部系统。
title: 通过 HTTP 或 UART 发送检测结果
keywords:
  - reCamera
  - reCamera Pro
  - HTTP
  - UART
  - AI 推理
  - 检测输出
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_http_uart
sku: 10003420
sidebar_position: 2
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_http_uart/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 通过 HTTP 或 UART 发送检测结果

除了 [MQTT](/cn/recamera_pro_mqtt/)，reCamera Pro 还支持通过 HTTP 和 UART 将 AI 推理结果输出到外部系统。

## HTTP 输出

在网页界面中，进入 **AI Inference** → **Inference Output Configuration**，然后选择 **HTTP** 作为输出方式。

{/* TODO(verify): document HTTP output configuration fields (target URL, method, headers, payload format), and confirm whether reCamera Pro sends a POST request with the inference JSON */}

HTTP 输出适用于与 REST API、网络钩子、自定义后端服务或接受 HTTP 请求的第三方平台集成。

## UART 输出

UART 输出通过扩展接口串口发送推理结果，适用于与通过串行协议通信的外部控制器、微控制器或工业设备集成。

### 配置 UART 输出

1. 在 **AI Inference** → **Output Method** 中，选择 **Serial Port**。

![UART AI 输出配置](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT_CONFIG.png)

2. 打开串口工具以接收推理结果。

![UART AI 输出结果](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT.png)

### 输出格式

UART 输出包含与实时推理监控日志相同的字段（时间戳、任务类型、类别 ID、类别名称、置信度、边界框、检测数量）。

{/* TODO(verify): confirm UART output baud rate (set in Device Info → Connection Settings), data format (JSON lines? raw text?), and whether output is sent only when detection_count > 0 or on every frame */}

:::note
串口触发的触发命令（参见[从外部设备触发拍摄](/cn/recamera_pro_uart_usage/)）只能以 ASCII 格式发送，不支持十六进制发送和中文字符。
:::

## 相关页面

- [配置检测](/cn/recamera_pro_ai_inference/)
- [通过 MQTT 发送检测结果](/cn/recamera_pro_mqtt/)
- [从外部设备触发拍摄](/cn/recamera_pro_uart_usage/)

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
