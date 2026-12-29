---
description: reCamera Pro 部署前检查清单——在设备投入现场使用前，检查电源、网络、时间、存储、AI 模型和重启行为。
title: 部署前检查清单
keywords:
  - reCamera
  - reCamera Pro
  - 部署
  - 检查清单
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_deploy_checklist
sku: 10003420
sidebar_position: 1
sidebar_label: '为设备部署做准备'
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/cn/recamera_pro_deploy_checklist/
createdAt: '2026-09-21'
updatedAt: '2026-12-10'
---

# 部署前检查清单

请**在将 reCamera Pro 安装到最终位置之前，在工作台上**完成此检查清单。每一项都有明确的通过标准——如果某项未通过，请先参照链接的指南解决问题，或收集日志并联系技术支持。通过全部六项检查的设备可以部署并无人值守运行。

| # | 检查项 | 通过标准 |
| --- | --- | --- |
| 1 | 电源 | 设备使用最终电源启动后，LED 绿灯常亮 |
| 2 | 网络 | 可从监控计算机通过局域网地址访问 Web 界面 |
| 3 | 时间 | 设备时钟与实际时间一致，且重启后仍然正确 |
| 4 | 存储 | 录像存储容量满足所需的保留期限；已设置磁盘满时的策略 |
| 5 | AI 模型 | 正确的模型正在运行，并能检测实际场景中的目标 |
| 6 | 重启 | 设备自动恢复运行，设置和检测功能保持正常 |

{/* TODO(verify): validate each check below on a real device in the field-installation orientation, and add measured pass/fail thresholds (e.g. minimum supply voltage, Wi-Fi signal level, retention days per GB) once tested. */}

## 1. 电源

- 使用原厂 12 V 直流电源（至少 12 V、1 A；原厂电源为 12 V、3 A）或同样稳定的电源，并采用**最终**布线方式，而不是使用工作台上的 USB 线缆。
- **通过标准**：启动后 LED 绿灯常亮，且设备在完整的预览和推理过程中持续运行。请参阅[快速入门](/cn/recamera_pro_getting_started/)中的硬件部分。

## 2. 网络

- 将设备连接到生产环境的 Wi-Fi/网络，在路由器上为其 MAC 地址预留固定地址（或记录分配的地址），并确认可从用于监控的计算机打开 Web 界面。
- 有意识地设置访问权限：仅在需要时启用 SSH，检查 HTTP 设置，并更改默认密码。
- **通过标准**：拔掉 USB 线缆后，仍可通过局域网地址访问 Web 界面。请参阅[通过 Wi-Fi 访问设备](/cn/recamera_pro_wifi_access/)和[网络、时间和访问控制](/cn/recamera_pro_device_info/)。

## 3. 时间

- 录像计划和文件时间戳依赖于正确的时钟。在 **Device Info → Time Settings** 中设置系统时间和时间源。
- **通过标准**：显示的时间与实际时间一致，录像文件根据时间戳存放在正确的日期目录中，重启后也不例外。

## 4. 存储

- 插入或确认实际用于录像的存储设备，然后在 **Recording Settings → Storage Management** 中检查磁盘使用情况、设置可用存储容量或配额，并确定磁盘满时的策略（覆盖最旧录像或停止录像）。
- **通过标准**：已设置配额和策略，且测试录像出现在 **File Preview** 中。请参阅[查找录像和存储](/cn/recamera_pro_storage/)。

## 5. AI 模型

- 加载将在生产环境中运行的模型（预装模型或自有模型），配置其检测类别和阈值，启用推理，并验证它能在**实际安装位置检测到实际目标**，包括考虑光照、角度和距离。
- **通过标准**：实时推理监控显示目标正确的 `class_name`/`score`，且 FPS 可接受。请参阅 [AI 推理配置](/cn/recamera_pro_ai_inference/)；有关自定义模型，请参阅[选择模型部署路径](/cn/recamera_pro_model_path/)。

## 6. 重启

- 作为最后一项测试，从 **Device Info → System Settings** 重启设备（或断电后重新上电）。
- **通过标准**：设备自行启动，LED 绿灯常亮，时间、网络、密码、录像规则和运行中的模型均保持不变，并且无需任何手动操作即可重新开始检测。

## 关闭设备箱之前

- [备份配置](/cn/recamera_pro_backup_restore/)并妥善保存导出的文件——这是最快的恢复方式。
- 在资产清单中记录 **Device Info → System Settings** 显示的固件版本；将[固件更新和恢复](/cn/recamera_pro_firmware_update/)指南放在方便查阅的位置。
- 在自己的运维文档中记录设备的局域网地址、管理员账户策略和安装位置。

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
