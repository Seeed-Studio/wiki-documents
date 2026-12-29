---
description: 从这里开始，找到适合您使用 reCamera Pro 的指南。
title: reCamera Pro
keywords:
  - reCamera
  - reCamera Pro
  - 边缘 AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro
sku: 10003420
last_update:
  date: '2026-12-28'
  author: Seeed Studio
url: https://wiki.seeedstudio.com/cn/recamera_pro/
createdAt: '2026-09-21'
updatedAt: '2026-12-22'
---

# 从这里开始

reCamera Pro 是一款基于 Rockchip RV1126B SoC 的 AI 摄像头，配备四核 Cortex-A53 @ 1.2 GHz 处理器和 3 TOPS NPU，以及 4K 摄像头（SC850SL，4K@30FPS）、6 轴 IMU、麦克风输入、1 W 扬声器、16 GB eMMC、SD 卡槽和丰富的扩展接口（GPIO、UART、CAN、MIPI-DSI）。设备上的所有功能，包括实时预览、AI 检测、事件录像和声音模型训练，均可通过内置 Web 界面操作；还可通过 HTTP API 和原生 SDK 实现更深度的集成。

本页面是您的任务导航：请在下方选择您想要执行的操作；如果您是首次使用，也可以按照默认入门路线操作。

<!-- 待办（O1，依据迁移映射）：添加真实的预览截图作为功能入口图片（取自实时预览页面素材）；发布前根据出厂固件核实本简介中的所有描述。 -->

## 默认入门路线

初次使用 reCamera Pro？请按顺序完成以下三个步骤：

1. [快速入门：查看您的首次 AI 检测](/cn/recamera_pro_getting_started/) — 为设备供电，登录 Web 界面并查看实时检测。
2. [第一个任务：检测并录像](/cn/recamera_pro_first_recording/) — 将检测结果保存为事件录像并回放。
3. [通过 Wi-Fi 访问设备](/cn/recamera_pro_wifi_access/) — 从直连切换到本地网络连接。

## 您想做什么？

### 1. 入门指南

- [查看您的首次 AI 检测](/cn/recamera_pro_getting_started/)
- [检测并录制您的第一个事件](/cn/recamera_pro_first_recording/)
- [通过 Wi-Fi 访问设备](/cn/recamera_pro_wifi_access/)

### 2. 构建应用

- [预览、拍照和手动录像](/cn/recamera_pro_live_preview/)
- [调整图像质量和低光照性能](/cn/recamera_pro_image_quality/) — 包含 0.3 lux 低光照样例 <!-- 待办（O1/B2）：在图像质量页面采集并验证实际的 0.3 lux 样例后添加链接；不要伪造样例图像。 -->
- [在外部播放器中观看视频流（RTSP）](/cn/recamera_pro_rtsp/)
- [设置 OSD 和隐私遮罩](/cn/recamera_pro_osd_masks/)
- [配置检测：类别、阈值和计划](/cn/recamera_pro_ai_inference/)
- [配置事件录像](/cn/recamera_pro_record_settings/)以及[查找录像和管理存储](/cn/recamera_pro_storage/)
- [训练您自己的声音模型](/cn/recamera_pro_acoustic_lab_usage/)以及[通过声音触发拍摄](/cn/recamera_pro_sound_trigger/)
- [发送检测结果：MQTT](/cn/recamera_pro_mqtt/) · [HTTP / UART](/cn/recamera_pro_http_uart/)
- [通过外部设备触发拍摄](/cn/recamera_pro_uart_usage/)
- [在 Home Assistant 中设置声音触发警报](/cn/recamera_pro_ha_sound_alert/)
- [进行首次 API 调用](/cn/recamera_pro_api_quick_start/)

### 3. 使用您自己的模型

- [选择模型部署路径](/cn/recamera_pro_model_path/)
- [上传并配置 RKNN 模型](/cn/recamera_pro_rknn_upload/)
- [使用 SenseCraft 转换 ONNX 模型](/cn/recamera_pro_sensecraft/)
- [使用 RKNN-Toolkit2 转换模型](/cn/recamera_pro_rknn_model_conversion/)
- [在设备上验证模型性能](/cn/recamera_pro_model_validate/)

### 4. 开发您自己的应用

- [选择开发路径](/cn/recamera_pro_dev_path/)
- [构建最简 SDK 应用](/cn/recamera_pro_sdk_setup/)
- [终端、SSH 和调试 UART](/cn/recamera_pro_terminal/)
- [使用技能（Python SDK）](/cn/recamera_pro_python_sdk_skill/)
- [摄像头 / 音频 / 推理处理流程](/cn/recamera_pro_media_dev/)
- 外设：[IMU 数据](/cn/recamera_pro_imu_usage/) · [MIPI-DSI 显示屏](/cn/recamera_pro_mipi_dsi_screen_usage/) · [扬声器和音量](/cn/recamera_pro_speaker_usage/) · [GPIO 引脚](/cn/recamera_pro_gpio_guide/)
- 示例：[倾斜和摇晃检测](/cn/recamera_pro_imu_tilt_shake_detection/) · [视觉唤醒 + 语音识别](/cn/recamera_pro_visual_wake_stt/)
- [实验性 Debian 13 镜像](/cn/recamera_pro_debian/)

### 5. 部署与维护

- [部署前检查清单](/cn/recamera_pro_deploy_checklist/)
- [网络、时间和访问控制](/cn/recamera_pro_device_info/)
- [备份和恢复配置](/cn/recamera_pro_backup_restore/)
- [固件更新和恢复](/cn/recamera_pro_firmware_update/)

### 6. 参考资料

- [硬件规格和接口图](/cn/recamera_pro_hardware_specifications/)
- [Web 界面字段和按钮索引](/cn/recamera_pro_webui_reference/)
- [模型兼容性和输出格式](/cn/recamera_pro_model_compatibility/)
- [下载和发行说明](/cn/recamera_pro_downloads/)
- [API 参考](/cn/recamera_pro_api_introduction/)

### 7. 故障排除

- [按症状排查故障](/cn/recamera_pro_qa/#按症状排查故障)
- [收集日志以获取支持](/cn/recamera_pro_qa/#收集日志以获取支持)
- [API 调用故障排除](/cn/recamera_pro_qa/#排查-API-调用故障)

## 功能概览

<!-- 待办（O1，依据迁移映射中的“功能状态”）：根据出厂固件构建功能状态矩阵，针对每项功能（AI 检测、事件录像、声音训练/声音实验室、RTSP 流传输、MQTT/HTTP/UART 输出、外部触发、API）说明可用性和任何已知限制。来源：AI 推理的功能概览章节、声音实验室的简介章节、实时预览的真实预览图像。不要编造固件信息；逐版本核实。 -->

- **AI 视觉** — 在设备上检测物体和人员，可配置类别、阈值和计划。
- **声音感知** — 使用声音实验室训练自定义声音模型；声音可触发拍摄和警报。
- **录像** — 支持手动录像和基于事件的录像，并提供存储管理功能。
- **流传输** — 在 Web 界面中实时预览，并通过 RTSP 向外部播放器输出视频流。
- **集成** — HTTP API、MQTT/HTTP/UART 结果输出、GPIO/UART 外部触发、Home Assistant 示例。
- **开发** — 原生 SDK、AI 编程智能体工作流、实验性 Debian 13。

## 下一步

- 首次使用？请从上方的[默认入门路线](#默认入门路线)开始。
- 使用您自己的模型？请前往[使用您自己的模型](/cn/recamera_pro_model_path/)。
- 编写代码？请前往[开发您自己的应用](/cn/recamera_pro_dev_path/)。
- 遇到问题？请参阅[故障排除](/cn/recamera_pro_qa/)。
