---
description: Jetson 使用常见问题涵盖 reComputer eMMC 空间不足等常见情况，并为 Jetson 系列产品提供实用的故障排除步骤。
title: Jetson 使用常见问题
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Jetson_FAQ
last_update:
  date: 07/15/2026
  author: Seraphina
createdAt: '2025-04-11'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/cn/Jetson_FAQ/
---


本文档汇总了与 Jetson 系列产品相关的所有常见问题。如果您在使用 Jetson 时遇到问题，本文档将为您提供帮助。

#### Q1：安装故障排查

详情请点击[此处](/cn/Troubleshooting_Installation)

#### Q2：收到的 reComputer 中 eMMC 剩余空间只有约 2GB，如何解决空间不足的问题？

详情请点击[此处](/cn/solution_of_insufficient_space)

#### Q3：如何解决 reComputer 与 VEYE 摄像头之间的兼容性问题？

详情请点击[此处](/cn/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera)

#### Q4：如何解决 IMX477 摄像头与 A603 载板之间的兼容性问题？

详情请点击[此处](/cn/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board)

#### Q5：如何获取 reComputer J30/J40 的系统日志？

详情请点击[此处](/cn/get_the_system_log_of_recomputer_j30_and_j40)

#### Q6：Jetson 烧录过程中的常见错误。

详情请点击[此处](/cn/usb_timeout_during_flash)

#### Q7：烧录设备后，无法使用 USB-A 端口、以太网端口，或者 HDMI 无显示。
**答：** 请检查文件完整性（例如，我们提供了 SHA256 校验和）。对于某些载板（尤其是 A60X 系列），请确保驱动补丁已成功复制或应用到 **Linux_for_tegra** 目录。某些文件需要 **sudo** 权限，复制目录时，请确保命令中包含 **-r** 参数。

#### Q8：执行 "sudo apt-get update && sudo apt-get upgrade" 命令后，系统崩溃、无法启动、黑屏或外设驱动丢失。
**答：** 这些问题可以归结为：**“为什么不能在定制载板上使用 apt upgrade 升级系统？”** 简短的回答是：**不要**在**定制或第三方**载板上运行 apt upgrade 命令。此外，请避免运行任何包含 apt upgrade 命令的脚本，或使用 Ubuntu 中的图形界面更新工具。服务器上的 Debian 软件包未考虑我们定制载板的特定设计，强制升级可能导致兼容性问题，使设备无法使用。此升级过程仅兼容官方开发套件。要解决这些问题，请按照我们的指南重新烧录 JetPack。

#### Q9：如果不能执行 apt upgrade，我该如何升级软件包？不升级软件会有安全风险吗？

详情请点击[此处](/cn/upgrade_software_packages_for_jetson)

<!-- #### Q10：如何使用 OTA（空中升级）方式升级 Jetson 设备的系统版本。

详情请点击[此处](/cn/updating_jetpack_with_ota) -->

#### Q11：Seeed 对 NVIDIA 的 Jetson BSP 做了哪些修改？

详情请点击[此处](/cn/differences_of_l4t_between_seeed_and_nvidia)

#### Q12：如何在 Jetson-nano 上启用 SPI 接口？
详情请点击[此处](/cn/enable_spi_interface_on_jetsonnano)

#### Q13：为什么有时在 Jetson 上完成烧录后，系统无法从 SSD 启动？
此问题目前发生在烧录 JetPack 5 时，NVIDIA 已在官方文档中记录了该问题。有关解决方案，请点击[此处](/cn/issue_of_jetpack5_failing_to_boot_from_certain_ssd)。

#### Q14：如何构建 Seeed Jetson BSP 的源代码项目？
详情请点击[此处](/cn/how_to_build_the_source_code_project_for_seeed_jetson_bsp)

#### Q15：为什么不能在 reComputer/reServer 上执行 `apt upgrade` 命令？
**reComputer/reServer** 的内核和驱动经过了定制。如果执行 `apt upgrade` 命令，某些与内核和驱动相关的软件包可能会被 NVIDIA 的官方资源替换，从而导致软件兼容性问题。<mark>因此，请勿在任何第三方 Jetson 平台上运行 `apt upgrade`。</mark>

您可以参考以下说明锁定相关的 APT 软件源。这样，即使意外执行了 apt upgrade，也能将影响降至最低：
```bash
sudo apt-mark hold <package-name>

### For example: 
sudo apt-mark hold nvidia-l4t-core
```

#### Q16：如果 reComputer/reServer 没有所需的 `.ko` 驱动模块，如何编译可用的驱动？

详情请点击[此处](/cn/how_to_build_the_ko_module_for_seeed_jetson)

#### Q17：如何在 Jetson（JetPack 6）上挂载以 exFAT 格式化的外置硬盘？

首先，安装依赖项：
```
sudo apt install build-essential autoconf automake libtool pkg-config
sudo apt install git libfuse-dev
```

然后克隆 exFAT 驱动并从源代码构建：
```
git clone https://github.com/relan/exfat
cd exfat
autoreconf --install
./configure
make
sudo make install
```

接下来，将磁盘手动挂载到本地目录：
```
lsblk   # Check the device name of your external hard drive

sudo mkdir /media/seeed/tmp-exfat   # Create a mount point
sudo mount.exfat /dev/sda3 /media/seeed/tmp-exfat/
```

这样会将以 exFAT 格式化的外置硬盘挂载到 `/media/seeed/tmp-exfat/`，以便在 Jetson 上正常访问。

#### Q18：如何在烧录镜像之前加密 Jetson 的磁盘？

详情请点击[此处](/cn/how_to_encrypt_the_disk_for_jetson)

#### Q19：如何在 Jetson 与 EtherCAT 设备之间建立通信？

详情请点击[此处](/cn/how_to_establish_the_ethercat_on_jetson)

#### Q20： 我没有修改任何与 Jetson 内核相关的内容，但 Jetson 在启动时报告了与 UUID 相关的错误，随后进入了恢复终端。

此问题的解决方案：请点击[此处](/cn/deal_the_issue_of_UUID)

#### Q21：如何在 NVIDIA Jetson 设备上使用 IMX219 摄像头？

详情请点击[此处](/cn/how_to_use_camera_imx219)

#### Q22：JetPack 7.2 为 Jetson AGX Orin 的推理性能带来了哪些变化？

详情请点击[此处](/cn/jetpack72_deep_dive)

#### Q23：升级到 JetPack 7.2 后，如何恢复 Intel AX210/AX200 或 Realtek RTL8852BE 等 Wi-Fi 模块？

详情请点击[此处](/cn/jetpack72_ax210_ax200_wifi_setup_guide)

#### Q24：我可以在 Jetson 设备上部署哪些 AI 模型，以及如何部署？

详情请点击[此处](/cn/ai_robotics_deploy_ai_models_on_jetson)

#### Q25：为什么部分运行 JetPack 5.1.3 的 reComputer/reServer 设备在反复启动后可能无法启动，如何解决？

详情请点击[此处](/cn/jetpack5_uefi_boot_failure_fix)

#### Q26：在哪里可以找到 Seeed Jetson BSP 最近的源代码变更？

请参阅 [Seeed Jetson BSP 更新日志](/cn/seeed_jetson_bsp_changelog)，了解最近的变更、受影响的载板、L4T 版本和提交记录。可按时间段筛选，每页浏览 10 条记录。

## 技术支持

感谢您选择我们的产品！我们**随时**为您提供各种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
