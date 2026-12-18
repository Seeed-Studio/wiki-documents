---
description: reCamera 的 USB NCM 驱动安装和网络连接故障排查
title: reCamera 网络与 USB NCM 驱动故障排查
sidebar_label: 网络故障排查
keywords:
  - 边缘计算
  - reCamera
  - 网络
  - 网络故障排查
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /recamera_network_connection
sidebar_position: 6
last_update:
  date: 12/18/2026
  author: Parker Hu
createdAt: '2024-09-30'
updatedAt: '2025-09-25'
url: https://wiki.seeedstudio.com/cn/recamera_network_connection/
---

# reCamera 网络与 USB NCM 驱动故障排查

如果在为 reCamera 配置网络时，通过 USB 连接的设备无法识别 reCamera，或者配置网络后出现网络连接失败的问题，请参考本文。

需要修改和配置计算机的网络环境，包括在 Windows 系统上安装驱动、在 Linux 系统上查询网卡，以及在 Mac 系统上配置网络优先级。

## 设置工作环境

### USB 网络设置

为使用 USB 网络，我们在系统中默认启用了 UsbNcm 和 DHCP。
UsbNcm 在 Linux、macOS 和最新的 Windows 系统上无需安装驱动。您可以使用 `ssh recamera@192.168.42.1` 直接登录 reCamera 的终端，`passwd = recamera`。

- [Windows](#jump1)
- [Linux](#jump2)
- [MacOS](#jump3)

### <span id="jump1"> Windows </span>

请确保计算机上已正确安装 Ncm 驱动，如图所示。您可以通过以下路径检查：Device Manager -> Network adapters。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/002.png" /></div>

如果您的计算机没有此驱动，请按照以下步骤安装 Ncm。

#### 在 Windows 上安装 NCM

**步骤 1**：
按 `win+x` 并选择 `Device Manager`。
在 `other devices` 中找到未识别的设备，然后选择 `Update driver`。
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/003.png" /></div>

**步骤 2**：
选择 `Browse my computer for drivers`

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/004.png" /></div>

**步骤 3：**：
选择 `Let me pick from a list of available drivers on my computer`  

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/005.png" /></div>

**步骤 4：**：
选择 `Network adapters`，然后点击 `next`

<br />

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/014.png" /></div>

**步骤 5**：选择 `Microsoft` -> `UsbNcm Host Device`，然后点击 Next。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/006.png" /></div>

**步骤 6**：弹出警告栏时，选择 `Yes`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/007.png" /></div>

**步骤 7**：在终端窗口中输入 ping 192.168.42.1。
<br />
以下输出表明您已成功连接到 reCamera。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/008.png" /></div>

### <span id="jump2"> Linux </span>

无需额外设置，只需插入 USB 线缆。输入 `ifconfig`，即可看到 usb1 网络适配器，例如：192.168.42.89。设备的 IP 地址为 192.168.42.1

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/009.png" /></div>

### <span id="jump3"> MacOS </span>

在 System Settings -> Network 中检查 USB 网络适配器。设备的 IP 地址为 192.168.42.1

## 计算机网络错误

### Windows

如果您的 Windows 10 计算机在使用 reCamera 的 USB 网络后出现网络访问问题：
按 `win+x`，点击 Control Panel。选择 All Control Panel Items -> Network Connections。
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/010.png" /></div>

右键点击 UsbNcm Host Device。选择 `Properties` -> `TCP/IPv4` -> `Properties` -> `Advanced` -> 取消勾选 `Automatic metric` -> 在 `Interface metric` 字段中输入 `255` -> 点击 `ok`
<br />

随后网络即可恢复。
<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/011.png" /></div>

### Mac

如果您的计算机运行 MacOS，只需将计算机的 UsbNcm 网卡优先级设为最低。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/012.png" /></div>

具体设置如下：

**步骤 1**：选择 `System Settings`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/015.png" /></div>

**步骤 2**：您将看到当前顺序，接下来我们将更改它。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/016.png" /></div>

**步骤 3**：一直拖动到底部，然后点击它。

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/017.png" /></div>

**步骤 4**：选择 `Set Service Order`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/018.png" /></div>

**步骤 5**：将 NCM 拖到 Wi-Fi 下方，然后点击 `ok`

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/019.png" /></div>

**步骤 6**：最后，您应该能看到图中所示的设置

<div align="center"><img width={600} src="https://files.seeedstudio.com/wiki/reCamera/020.png" /></div>

## 资源

[reCamera OS](https://github.com/Seeed-Studio/reCamera-OS)

[reCamera 系列](https://github.com/Seeed-Studio/OSHW-reCamera-Series)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
