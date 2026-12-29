---
description: 在 reCamera Pro 上使用 AI 检测、定时器、GPIO、串口、HTTPS、循环或声音事件触发器设置事件触发录像。
title: 配置事件录像
keywords:
  - reCamera
  - reCamera Pro
  - 录像
  - 事件触发
  - GPIO
  - AI 触发
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_record_settings
sku: 10003420
sidebar_position: 2
sidebar_label: '在选定区域或按计划录制事件'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_record_settings/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 配置事件录像

reCamera Pro 支持通过规则触发录像。在 Web 界面中，点击左侧菜单中的 **Recording Settings**，然后点击 **Recording Configuration**。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_gejZVIuI5B.png" />

该页面包含四个模块：

- **Recording Configuration** — 触发规则、视频格式、录像计划
- **Storage Management** — 设备存储空间
- **File Preview** — 已录制的视频文件
- **Schedule Management** — 录像规则的生效时段

## 录像格式

| 参数 | 说明 |
|---|---|
| 录像格式 | MP4（视频）、JPG 图像数据或 RAW 原始图像数据 |

选择 MP4 时，每段录像的固定时长为 1 分钟。

## 触发方式

在录像配置页面，每种触发方式都有 **Configure** 和 **Apply** 按钮。点击 **Configure** 设置参数，然后点击 **Apply** 启用。顶部状态显示当前启用的触发方式，例如 "Current: Sound Event Trigger"。

### AI 推理触发

当 AI 模型的识别结果符合设定条件时，自动触发录像。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_TmHQB024iW.png" />

| 配置项 | 说明 |
|---|---|
| 推理任务 | 选择用于触发录像的 AI 推理任务 |
| 置信度范围 | AI 识别结果的置信度阈值范围 |
| 类别筛选 | 触发录像的目标类别（例如人员、车辆、安全帽） |
| 触发区域 | 用于触发的多边形画面区域；默认为整个画面 |

{/* TODO(verify): confirm whether multiple trigger methods can be active simultaneously or are mutually exclusive */}

### 定时触发

按固定时间间隔触发录像。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_uzhd2b91Fx.png" />

| 配置项 | 说明 |
|---|---|
| 触发间隔 | 时间间隔，单位为秒 |

:::note
**定时触发**按固定间隔触发录像。下文介绍的**计划管理**控制允许任何触发方式生效的*时间*。两者是相互独立的功能。
:::

### GPIO 触发

通过外部硬件信号触发录像。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_tLth7eTsfP.png" />

| 配置项 | 说明 |
|---|---|
| GPIO 引脚名称 | 选择 GPIO 引脚 |
| 引脚状态 | 默认引脚状态，例如悬空 |
| 触发信号 | 触发电平，例如高电平 |
| 消抖时长 | 消抖时间，单位为毫秒 |

适合与外部传感器、按钮、门磁、PIR 传感器或继电器集成。

### 串口触发

通过串口命令触发录像。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_RS8p10rmUL.png" />

| 配置项 | 说明 |
|---|---|
| 串口名称 | 要监听的串口，例如 ttyS4 |
| 触发命令 | 用于触发录像的串口命令 |

适合与外部控制器、MCU 或工业设备集成。

### HTTPS 触发

通过网络请求触发录像。页面显示可供外部系统调用的 HTTPS 触发地址。

适合与第三方平台、报警系统或自动化脚本集成。

{/* TODO(verify): document the exact HTTPS trigger URL format, authentication method, and request body schema */}

### 循环触发

持续或循环录像，适用于全天监控或连续数据采集。

### 声音事件触发

根据声音模型识别出的音频事件触发录像。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_7a3c7kZ2np.png" />

| 配置项 | 说明 |
|---|---|
| 声音类别筛选 | 触发录像的声音类别 |
| 持续活动窗口 | 所需的持续活动时长（毫秒） |
| 置信度范围 | 声音识别的置信度阈值 |

有关训练自定义声音模型的方法，请参阅[训练声音模型](/cn/recamera_pro_acoustic_lab_usage/)。

## 计划管理

使用每周时间表（星期 × 小时网格）设置录像规则的生效时段。点击或拖动单元格以选择时段。

| 快捷选项 | 说明 |
|---|---|
| 工作日（上午 9 点至下午 6 点） | 白天工作时间 |
| 夜间（下午 6 点至上午 6 点） | 夜间录像 |
| 全天（24 小时） | 全天录像 |
| 清除 | 清除选定时段 |

## 相关页面

- [查找录像和存储空间](/cn/recamera_pro_storage/)
- [训练声音模型](/cn/recamera_pro_acoustic_lab_usage/)
- [通过声音触发拍摄](/cn/recamera_pro_sound_trigger/)
- [通过外部设备触发拍摄](/cn/recamera_pro_uart_usage/)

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
