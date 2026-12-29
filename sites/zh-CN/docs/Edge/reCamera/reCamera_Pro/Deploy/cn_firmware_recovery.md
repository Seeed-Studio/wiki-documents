---
description: 查看固件版本、更新 reCamera Pro 固件、重启系统，以及通过恢复出厂设置（按钮或 Web 界面）恢复设备。
title: 固件更新与恢复
keywords:
  - reCamera
  - reCamera Pro
  - 固件更新
  - 恢复出厂设置
  - 恢复
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_firmware_update
sku: 10003420
sidebar_position: 4
sidebar_label: '更新固件和恢复设备'
last_update:
  date: 12/28/2026
  author: yylin
url: https://wiki.seeedstudio.com/cn/recamera_pro_firmware_update/
createdAt: '2026-09-21'
updatedAt: '2026-12-03'
---

# 固件更新与恢复

本页面介绍 **Device Info → System Settings** 中的生命周期操作：查看固件版本、更新固件、重启系统，以及设备出现异常时的恢复方法：恢复出厂设置。

:::caution 开始之前
在更新或重置之前，请导出[配置备份](/cn/recamera_pro_backup_restore/)并记录当前固件版本。整个过程中请保持设备供电稳定——更新中断可能导致设备无法启动。
:::

## 查看当前固件版本

打开 **Device Info → System Settings**：页面会显示设备当前的固件版本（基本硬件和软件版本也会显示在[基本信息](/cn/recamera_pro_device_info/#基本信息)中）。请在资产清单中记录此版本——寻求支持和报告问题时都需要提供。

{/* TODO(verify): add a screenshot of System Settings highlighting the firmware version field, and document where official firmware packages are published (download page / release notes) and how version numbers map to releases. */}

## 更新固件

在 **Device Info → System Settings** 中，选择是否更新到新固件，然后按照屏幕上的流程操作。无线更新期间，绿色状态指示灯**以约 100 毫秒的间隔闪烁**——此时请勿关闭设备电源。更新完成且设备重启后，指示灯将恢复为绿色常亮。

更新后：

1. 在 System Settings 中重新查看固件版本，确认新版本正在运行。
2. 验证设备仍能按预期进行检测和录制（[部署前检查清单](/cn/recamera_pro_deploy_checklist/)中的第 5–6 项适合用于快速测试）。
3. 如果导入了旧版本的配置，请重新执行[恢复验证步骤](/cn/recamera_pro_backup_restore/#验证恢复)。

{/* TODO(verify): document the exact update flow on current firmware — whether updates are pulled OTA from the Internet, uploaded as a package, or both; what data is preserved across an update (settings, uploaded models, recordings); and the failure-recovery path if an update is interrupted. */}

## 重启系统

System Settings 还提供远程**重启**功能。导入配置、更改网络后，或需要清除卡住的服务时，可以使用此功能。设备将重新启动，并应在正常启动时间内恢复为绿色指示灯常亮。

## 恢复：恢复出厂设置

如果设备卡住、无法使用已配置的密码访问，或更新后出现异常，请恢复出厂设置。有两种方法：

### 方法一：硬件按钮

按住**侧面按钮约 15 秒**，直到听到提示音——此时设备已进入重置模式。等待绿色状态指示灯持续亮起，然后重新登录（与新设备一样，需使用初始密码完成首次登录流程）。

### 方法二：Web 界面

点击 **Device Info → System Settings → Factory Reset**。

![恢复出厂设置示意图](https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera-Pro_reset_Device.jpg)

:::warning 恢复出厂设置会使设备回到出厂状态
设置将被清除——请计划在之后重新导入[配置备份](/cn/recamera_pro_backup_restore/)，然后重新验证网络访问、时间和检测功能。

{/* TODO(verify): state exactly what a factory reset preserves vs wipes on current firmware (recorded media on SD/eMMC, uploaded model files, Wi-Fi credentials, admin password), and whether the button-reset prompt sound/15 s timing is unchanged. */}
:::

## 如果设备完全无法启动

- 首先检查电源：绿色指示灯熄灭表示核心进程未运行；绿色指示灯短暂闪烁表示检测到文件系统未正常卸载的 SD 卡——请重新插入或格式化 SD 卡。
- 指示灯呈呼吸状态且始终不变为常亮，表示启动过程卡住——请断电后重新上电，然后尝试通过按钮恢复出厂设置。
- 指示灯状态参考：[快速入门，状态指示灯](/cn/recamera_pro_getting_started/#状态指示灯参考)。更多症状：[按症状排查故障](/cn/recamera_pro_qa/#按症状排查故障)。

{/* TODO(verify): confirm the last-resort recovery path (e.g. re-flashing factory system image over USB/SD) for a device that does not respond to button reset, and link the official recovery material once identified. */}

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
