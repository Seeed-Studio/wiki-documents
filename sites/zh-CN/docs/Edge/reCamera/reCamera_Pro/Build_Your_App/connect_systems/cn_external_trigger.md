---
description: 使用 GPIO 引脚、串口命令或 HTTPS 请求，从外部设备触发 reCamera Pro 拍照或录像。
title: 从外部设备触发拍摄
keywords:
  - reCamera
  - reCamera Pro
  - GPIO
  - UART
  - 串口触发
  - HTTPS 触发
  - 外部触发
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_uart_usage
sku: 10003420
sidebar_position: 3
sidebar_label: '从外部设备触发录制'
last_update:
  date: 12/28/2026
  author: Sizhao zhou
url: https://wiki.seeedstudio.com/cn/recamera_pro_uart_usage/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 从外部设备触发拍摄

reCamera Pro 有两个串口：用于系统调试的 **DEBUG UART**，以及扩展接口上用于通过 Web 界面触发和接收 AI 推理数据的 **UART 接口**。结合 GPIO 和 HTTPS 触发功能，您可以将摄像头与外部控制器、传感器和自动化系统集成。

![硬件底板接口示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/base_board_pin.png)
![扩展接口示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/EXT_GPIO.jpg)

## 连接调试 UART

调试串口的波特率为 **1500000**，硬件接口为 **MX1.25**。

![调试 UART 引脚](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_PIN.jpg)

1. 准备一个 USB 转串口转换器。
2. 在转换器和设备之间按 TX→RX、RX→TX、GND→GND 连接。
3. 为设备上电，即可通过转换器查看调试信息。

![调试 UART 显示](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_SHOW.png)

{/* TODO(verify): confirm whether the debug UART baud rate is configurable or fixed at 1500000 */}

## 使用扩展 UART 触发

### 连接扩展接口

1. 准备一根 **10 针 MX1.25 线缆**，并将其插入扩展接口。
2. 根据上方的扩展接口示意图，将 USB 转 TTL 工具按 TX→RX、RX→TX、GND→GND 连接。

### 设置波特率

在 **Device Info** → **Connection Settings** 中设置串口波特率。

![UART 连接配置](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_CONNECT_CONFIG.png)

### 串口触发

1. 在 **Recording Settings** → **Recording Configuration** → **Serial Port Trigger** 中，点击 **Configure** 设置触发命令。

![UART 触发配置](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_TRIGGER_CONFIG.png)

2. 打开串口工具，选择正确的串口并发送触发命令。

![UART 发送命令](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_SEND_COMMAND.png)

3. 在 **Recording Settings** → **File Preview** 中查看拍摄的照片或视频。

![UART 文件预览](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/DEBUG_UART_FILE_SHOW.png)

:::note
触发命令只能以 **ASCII 格式**发送，不支持以十六进制格式发送，也不支持中文字符。
:::

### 接收 AI 推理结果

1. 在 **AI Inference** → **Output Method** 中，选择 **Serial Port**。

![UART AI 输出配置](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT_CONFIG.png)

2. 打开串口工具查看推理结果。

![UART AI 输出](https://files.seeedstudio.com/wiki/reCamera-Pro/Hardware_Usage/UART_AI_OUTPUT.png)

{/* TODO(verify): document the exact serial data format for inference results and whether it matches the real-time monitoring log fields */}

## GPIO 触发

在 **Recording Settings** → **Recording Configuration** → **GPIO Trigger** 中配置 GPIO 触发：

| 配置项 | 说明 |
|---|---|
| GPIO 引脚名称 | 选择 GPIO 引脚 |
| 引脚状态 | 默认引脚状态，例如悬空 |
| 触发信号 | 触发电平，例如高电平 |
| 消抖时长 | 消抖时间，单位为毫秒 |

适合与外部传感器、按钮、门磁、PIR 传感器或继电器集成。

{/* TODO(verify): document which GPIO pins are available on the expansion port and their voltage levels */}

## HTTPS 触发

在 **Recording Settings** → **Recording Configuration** → **HTTPS Trigger** 中配置 HTTPS 触发。页面会显示供外部系统调用的 HTTPS 触发地址。

适合与第三方平台、报警系统或自动化脚本集成。

{/* TODO(verify): document the exact HTTPS trigger URL format, HTTP method, and request body schema */}

## 相关页面

- [配置事件录制](/cn/recamera_pro_record_settings/)
- [通过 HTTP/UART 发送检测结果](/cn/recamera_pro_http_uart/)
- [GPIO 引脚指南](/cn/recamera_pro_gpio_guide/)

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
