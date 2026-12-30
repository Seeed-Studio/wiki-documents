---
description: reCamera Pro 常见问题——系统重启、固件更新、USB NCM 驱动、Wi-Fi、SDK 下载、镜头更换、静态 IP 配置、模型转换、3D/CAD 文件和 RTSP 流媒体。
title: reCamera Pro 常见问题
sidebar_label: 问答
keywords:
  - reCamera
  - reCamera Pro
  - 常见问题
  - 问答
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_qa
aliases:
  - /recamera_pro_faqs
  - /recamera_pro_collect_logs
  - /recamera_pro_api_faq
sku: 10003420
sidebar_position: 1
last_update:
  date: 12/28/2026
  author: Rick
createdAt: '2026-12-18'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/recamera_pro_qa/
---

# reCamera Pro 常见问题

以下是有关 reCamera Pro 的常见问题。如果此处未涵盖您的问题，请参阅本页底部的[收集日志并联系支持](#收集日志并联系支持)。

## 常见问题

### 1. 如何重置设备？

请参阅 https://wiki.seeedstudio.com/cn/recamera_pro_firmware_update/#重启系统

### 2. 如何升级固件？

请参阅 https://wiki.seeedstudio.com/cn/recamera_pro_firmware_update/#更新固件

### 3. 如果无法识别 NCM 驱动，该怎么办？

首先确保固件已升级到最新版本。如果仍然无法正常工作，请参阅 https://wiki.seeedstudio.com/cn/recamera_network_connection/#USB-网络设置

### 4. 为什么无法连接 Wi-Fi？

检查固件是否已更新到最新版本。如果问题仍未解决，请联系我们获取售后服务。

### 5. 在哪里可以获取 SDK？

SDK 链接如下：https://wiki.seeedstudio.com/cn/recamera_pro_bsp_download/

### 6. 可以更换镜头吗？

可以。reCamera Pro 采用可更换镜头设计。前镜头面板采用磁吸设计——取下前盖，然后旋转镜头即可更换。

### 7. 如何设置静态 IP？

<details>
<summary>显示解决方案</summary>

1. 打开浏览器，在地址栏中输入摄像头当前的 IP 地址。（如果不知道该地址，请使用 USB 线将摄像头连接到电脑，然后输入 `192.168.42.1`。）按回车键并登录——用户名为 `admin`，密码为首次登录时设置的密码。
2. 依次进入 **Device Info** → **Network Settings** → **Wired Network Settings**。
3. 找到 **IP Assignment**，将其从 **Automatic** 更改为 **Manual**。
4. 填写以下三个字段：
   - **IP address**：与路由器处于同一子网且未被其他设备使用的地址。例如，如果路由器地址为 `192.168.1.1`，可使用 `192.168.1.200`（前三段与路由器保持一致，最后一段选择 200 等不常用的数字）。
   - **Subnet mask**：`255.255.255.0`
   - **Gateway**：路由器地址，例如 `192.168.1.1`。
5. 将 DNS 保持为自动设置。如果希望手动填写，请使用 `223.5.5.5` 作为首选 DNS，`8.8.8.8` 作为备用 DNS。
6. 点击 **Save**。之后，在浏览器中使用刚设置的新 IP 地址访问摄像头——如果页面能够打开，则说明配置成功。

:::warning
⚠️ 需要注意的是：IP 地址的前三段必须与路由器一致，否则将无法访问摄像头。如果发生这种情况，不必惊慌——使用 USB 线将摄像头连接到电脑，访问 `192.168.42.1` 即可改回原来的设置。
:::

</details>

### 8. 如何转换模型？

请参阅 https://wiki.seeedstudio.com/cn/recamera_pro_sensecraft/

### 9. 在哪里可以找到 3D 文件 / CAD 文件？

我们仍在整理相关文件。

### 10. 如何使用 RTSP？

在 WebUI 中，找到视频/显示设置区域并打开 **Streaming Settings**。选择所需的流媒体协议（例如 RTSP），然后配置流地址以及账户用户名和密码。配置完成后，可以使用 VLC 媒体播放器接收视频流。

## 按症状排查问题

本页面根据**您看到的现象**对 reCamera Pro 的常见问题进行分类，方便您直接找到解决方法。如果以下情况均不匹配，请[收集日志](#收集日志以供支持)并将其提供给支持团队。

| 症状 | 章节 |
| --- | --- |
| WebUI 反复显示 Wi-Fi 错误 / 无法预览 | [1. Wi-Fi 错误且无法预览](#1-Wi-Fi-错误且无法预览) |
| 上传 FP16 模型导致 WebUI 卡死 | [2. 上传 FP16 模型导致 WebUI 卡死](#2-FP16-模型上传导致-WebUI-卡死) |
| Windows 无法通过 USB 访问 `192.168.42.1` | [3. Windows USB 连接失败](#3-Windows-USB-连接失败) |
| macOS 无法通过 USB 访问 `192.168.42.1` | [4. macOS USB 连接失败](#4-macOS-USB-连接失败) |
| 插入 USB 后无法访问互联网 | [5. 主机通过 USB 连接后无法访问互联网](#5-主机通过-USB-连接后无法访问互联网) |
| 设备需要完全重置 | [6. 恢复出厂设置](#6-恢复出厂设置) |

### 1. Wi-Fi 错误且无法预览

**症状**：WebUI 反复提示 Wi-Fi 连接错误，无法显示实时预览。

**解决方案**：

- 检查设备是否正常供电——供电不稳定是最常见的原因。
- 如果通过 Type-C 接口供电，请确保适配器支持 **PD 协议**。
- 为确保运行可靠，请使用原厂提供的直流电源线（12 V，3 A）。
- 解决供电问题后，在 **Device Info → Network Settings** 中检查 Wi-Fi 连接，并确认绿色 LED 常亮，然后重新打开预览。

### 2. 上传 FP16 模型导致 WebUI 卡死

**症状**：在 **V1.1.1 及更早版本**的固件上，上传 FP16 精度模型会导致系统主进程卡死，WebUI 无响应。

:::note 术语说明
此问题适用于 **FP16**（16 位浮点）模型量化。部分旧文档使用了缩写“FB16”——两者指的是同一种量化格式。
:::

**解决方案**——选择可用的方法：

<details>
<summary>显示解决方案</summary>

#### 方案 A：恢复出厂设置

按住**设备侧面的按钮 15 秒**以恢复出厂设置。设备将以全新配置重启，导致问题的模型也会被移除。完整的重置流程请参阅[固件更新与恢复](/cn/recamera_pro_firmware_update/)。

#### 方案 B：通过 SSH 编辑配置文件

1. 通过 USB 连接设备并通过 SSH 登录。
2. 打开 `/userdata/config/rkipc.ini` 进行编辑。
3. 在 `[rc_model.0]` 部分，将 `model` 字段更改为 `yolox_s.rknn`。
4. 保存并重启设备。

{/* TODO(verify): confirm whether this freeze is fixed on firmware versions after V1.1.1, and state the first firmware version where FP16 models can be uploaded without freezing. */}

</details>

### 3. Windows USB 连接失败

**症状**：连接 Type-C 线缆后，Windows 浏览器无法加载 `http://192.168.42.1`。

**解决方案**：通常是 Windows 虚拟网络适配器未自动获取 IP 地址。

<details>
<summary>显示解决方案</summary>

1. 打开 **Control Panel → Network and Internet → Network and Sharing Center → Change adapter settings**。
2. 找到名称类似 `Remote NDIS based Internet Sharing Device` 或与 reCamera 相关的适配器（拔下并重新插入线缆，观察哪个适配器消失后又重新出现——那就是 reCamera Pro 接口）。
3. 右键点击 → **Properties**。
4. 双击 **Internet Protocol Version 4 (TCP/IPv4)**。
5. 选择 **Obtain an IP address automatically** 和 **Obtain DNS server address automatically**。
6. 点击 **OK**，然后再次尝试访问 `http://192.168.42.1`。

<video
  src="https://raw.githubusercontent.com/6zsz6/seeed_wiki_video/main/reCamera-Pro-network_config.mp4"
  controls
  width="100%"
  preload="metadata">
  您的浏览器不支持播放此视频。
</video>

</details>

### 4. macOS USB 连接失败

**症状**：通过 USB 将 reCamera Pro 连接到 Mac 后，浏览器无法加载 `http://192.168.42.1`。

**解决方案**：通常是 macOS 未为 reCamera Pro USB 网络服务分配可用的 IP 地址。请在 `192.168.42.x` 子网上手动分配一个地址。

<details>
<summary>显示解决方案</summary>

1. 使用支持数据传输的 USB-C 线缆将 reCamera Pro 连接到 Mac。如果 macOS 询问是否允许配件连接，请解锁 Mac 并点击 **Allow**。
2. 打开 **Apple menu → System Settings → Network**。在较旧版本的 macOS 上，打开 **System Preferences → Network**。
3. 在网络服务列表中选择 **reCamera Pro**。如果名称不同，请拔下并重新连接 USB 线缆，以确定连接摄像头时出现的服务。
4. 在较新版本的 macOS 上，点击 **Details → TCP/IP**。如果网络面板中已显示 **Configure IPv4**，请直接在那里更改。将 **Configure IPv4** 设置为 **Using DHCP with manual address**，然后在 **IP Address** 中输入 `192.168.42.2`。点击 **OK** 或 **Apply**。
5. 在浏览器中打开 `http://192.168.42.1`——请明确输入 `http://` 前缀，否则浏览器可能会将请求升级为 `https://`，导致访问失败。如果出现 reCamera Pro 系统登录页面，则说明 USB 连接正常。

<iframe width="800" height="450" src="https://www.youtube.com/embed/SLIw6Jm-GSo" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**如果登录页面仍然无法打开：**

- **首先检查连通性。** 在终端中运行 `ping 192.168.42.1`。如果 ping 成功但页面无法加载，则问题出在浏览器；如果 ping 失败，则问题出在网络配置。
- **找不到 reCamera Pro 网络服务。** 将摄像头重新直接连接到 Mac，并尝试其他 USB 端口或确认可用的数据线。打开 Apple 菜单时按住 **Option**，选择 **System Information**，然后检查 **Hardware → USB**，查看 macOS 是否检测到摄像头。
- **服务显示“Not Connected”或自分配 IP（`169.254.x.x`）。** 在 **TCP/IP** 面板中，点击 **Renew DHCP Lease**，或禁用后重新启用 reCamera Pro 网络服务。

{/* TODO(verify): add equivalent steps for Linux if the USB connection exposes a network interface on that platform too. */}

</details>

### 5. 主机通过 USB 连接后无法访问互联网

**症状**：通过 USB 将 reCamera 连接到电脑后，主机无法访问互联网。

这是因为 USB 网络适配器在操作系统路由表中具有更高优先级。请参阅[网络连接故障排查图](https://wiki.seeedstudio.com/cn/recamera_network_connection/#电脑网络错误)了解解决方法。

### 6. 恢复出厂设置

如果以上情况均不适用且设备仍然运行异常，请恢复出厂设置：

- **硬件**：按住侧面按钮约 **15 秒**，直到听到提示音。等待绿色 LED 持续亮起。
- **WebUI**：**Device Info → System Settings → Factory Reset**。

有关哪些内容会保留、哪些内容会被清除，请参阅[固件更新与恢复](/cn/recamera_pro_firmware_update/)。

### 其他问题

- RTSP、录像或存储问题 → [事件录像配置](/cn/recamera_pro_record_settings/)和[查找录像与存储](/cn/recamera_pro_storage/)。
- 模型转换或推理问题 → [AI 推理配置](/cn/recamera_pro_ai_inference/)；自定义模型请参阅[选择模型部署路径](/cn/recamera_pro_model_path/)。
- API 调用失败 → [API 故障排查](#排查-API-调用故障)（B4 / T3 占位内容）。
- 其他问题 → [收集日志](#收集日志以供支持)，然后将日志包、问题描述（您的操作 / 实际情况 / 预期情况）以及硬件和固件版本发送至 **techsupport@seeed.io**。

{/* TODO(verify): 待 T3（api_troubleshooting.md）完成后，根据实际支持工单交叉引用 RTSP、录像、存储和 API 故障排查问题。 */}

## 排查 API 调用故障

### 登录

#### 登录返回 iStatus=-1，该怎么办？

密码不正确。请确认用户名和密码是否正确。默认用户名为 `admin`。

#### 登录返回 iStatus=-3，该怎么办？

多次登录失败触发了基于 IP 的锁定。等待 `sWaittime` 秒，待锁定解除后重试。

#### 登录成功，但后续 API 返回 401，该怎么办？

令牌缺失或已过期。请确保请求头包含 `Cookie: token=<JWT_TOKEN>`，且令牌未超过 24 小时的有效期。如果已过期，请重新登录。

#### 令牌的有效期是多久？

令牌默认有效期为 24 小时（`Max-Age=86400`）。过期后，请重新登录以获取新令牌。

### 网络

#### 更改网络设置后无法访问设备，该怎么办？

更改 IP 地址、网关或 Wi-Fi 参数可能导致设备地址发生变化。请通过新地址访问设备，或通过直接网络连接恢复访问。

#### /network/wlan 和 /network/wifi 有什么区别？

`/network/wlan` 用于无线 IPv4 配置（地址、网关、掩码、DNS）。`/network/wifi` 用于查看当前 Wi-Fi 连接信息、连接和断开连接。

#### 连接 Wi-Fi 时，sSsid 应填写什么？

`sSsid` 是 Wi-Fi 网络的唯一标识符。请先调用 `/network/wifi-list`，然后使用列表中的 `sBssid` 值进行连接。

### HTTPS

#### 通过 HTTPS 访问时，浏览器提示证书不受信任，该怎么办？

设备使用自签名证书。本地测试时，可以忽略警告并继续访问。生产环境部署时，请安装受信任的证书。

#### 启用 HTTPS 后无法通过 HTTP 访问设备，该怎么办？

启用 HTTPS 后，后续所有访问都应使用 `https://<DEVICE_IP>`。

### API 路径

#### 为什么有些路径以 /api/v1/ 开头，而另一些以 /cgi-bin/ 开头？

大多数端点需要 CGI 基础路径 `/cgi-bin/entry.cgi`。串口（`/api/v1/device/serial-port`）、基本文件（`/api/v1/file`）和存储中继（`/storage/relay/...`）端点是绕过 CGI 层的直接路径。

#### 为什么端点返回 404？

当前固件版本可能未实现该端点，或者路径构造不正确。请确认路径是否需要 `/cgi-bin/entry.cgi`，并检查固件版本。

### 存储与抓拍

#### 我的 /storage/relay/... URL 无法使用了，为什么？

中继目录是临时目录，在一段时间未活动后会过期（默认为 300 秒）。请通过 `POST /record/storage/control` 再次请求 `RELAY` 以刷新超时时间，并检查 `dRelayStatus` 中的 `iRelayTimeoutRemain`。存储槽必须处于 `CONFIGURED` 或更高状态。

#### 启动抓拍返回成功，但文件不存在，该检查什么？

抓拍是异步进行的。请轮询 `GET /record/capture/status` 并观察 `dLastCapture.sStatus`（`PENDING` → `WRITING` → `COMPLETED`）。确保 `sOutput` 是 `/mnt` 下的绝对路径，且存储槽处于 `READY` 状态。

#### 固件更新返回代码 10003，该怎么办？

已有固件下载任务正在进行。请检查 `GET /system/firmware-download-progress`，等待下载完成，或使用 `POST /system/firmware-download-cancel` 取消下载。

### 导出日志

#### 如何导出日志以供支持

如果上述步骤无法解决问题，请收集设备日志并发送给技术支持：

1. 确保设备已启用 SSH（通过 Web 界面连接设置，或使用 `POST /system/ssh` 并传入 `{"bRunning": true}`），然后在设备上打包日志：

```bash
ssh root@<DEVICE_IP> "tar -czf /tmp/recamera-pro-logs.tar.gz /var/log"
```

2. 将压缩包拉取到计算机：

```bash
scp root@<DEVICE_IP>:/tmp/recamera-pro-logs.tar.gz .
```

3. 记录固件版本和设备型号：

```bash
curl -s -H "Cookie: token=<JWT_TOKEN>" http://<DEVICE_IP>/cgi-bin/entry.cgi/system/device-info
```

将日志压缩包、问题描述（您的操作 / 实际情况 / 预期情况）以及硬件型号和固件版本发送至 **techsupport@seeed.io**。有关更多日志收集方法，包括通过 Web 界面的 System Log 下载日志，请参阅[收集日志以供支持](#收集日志以供支持)。

有关完整的响应状态代码列表，请参阅 [API 错误代码](/cn/recamera_pro_api_error_codes/)。有关 API 的一般用法，请从 [API 简介](/cn/recamera_pro_api_introduction/)开始。

## 收集日志以供支持

当[按症状排查故障](#按症状排查故障)无法解决问题时，下一步是收集日志和设备信息。支持团队会要求提供：

1. **固件版本和设备基本信息** — 设备运行的内容。
2. **系统日志** — 问题发生时设备正在执行的操作。
3. **复现步骤** — 如何稳定触发问题。

{/* TODO(verify): 确认当前固件中的设备或 WebUI 是否提供一键“导出支持包”功能，如有则在此处记录。 */}

### 1. 固件版本和设备基本信息

在左侧导航栏中打开 **Device Info**：

- **Basic Information** — 硬件和软件版本信息及系统资源使用情况。
- **System Settings** — 当前固件版本。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_aWZqM1cZvA.png" />

记录以下信息，并在支持请求中提供：

| 项目 | 查找位置 |
| --- | --- |
| 固件版本 | Device Info → System Settings |
| 硬件型号 / SKU | Basic Information |
| 软件版本 | Basic Information |
| 系统资源使用情况（CPU、内存、存储） | Basic Information |

### 2. 系统日志

在左侧导航栏中打开 **Terminal**，然后切换到 **System Log** 区域。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/20260708190224_6_2.png" />

在此处可以：

- 实时查看系统日志输出。
- 按日志级别或关键词筛选日志。
- 清除当前显示内容。
- **下载日志文件** — 这是支持团队需要的内容。

#### 日志中需要记录的内容

- 在系统日志实时输出时复现问题。
- 在问题发生后**立即**下载日志，以确保相关条目仍在缓冲区中。
- 如果问题间歇性出现，请在每次出现后下载日志，并记录每次事件的时间戳。

### 3. 终端控制台（可选，适用于高级用户）

Terminal 中的 **Terminal console** 可让您直接从 Web 界面登录 reCamera Pro 系统 Shell，无需单独的 SSH 工具。

<img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/web_ui_wiki/msedge_2dvKqObUbo.png" />

终端控制台的默认凭据：

```
Username: root
Password: recamera
```

:::caution
终端控制台提供完整的系统访问权限。请仅运行您了解的命令，除非支持团队指示，否则不要修改系统文件。

{/* TODO(verify): 确认当前固件的默认终端密码是否仍为 `recamera`，以及更改 WebUI 管理员密码是否也会更改终端 root 密码。 */}
:::

如果您已在 Connection Settings 中[启用 SSH](/cn/recamera_pro_device_info/)，也可以通过 SSH 连接并收集日志 — 这在 WebUI 本身无响应时很有用。

### 4. 复现步骤

支持团队会询问如何触发问题。请记录：

- 问题出现时您正在执行的操作（例如上传模型、开始录像、连接 Wi-Fi）。
- 您的预期结果与实际结果。
- 问题是可复现、间歇性出现还是仅出现一次。
- 固件版本和近期的任何更改（模型上传、配置导入、固件更新）。

### 提交给支持团队

完整的支持请求包括：

| 项目 | 来源 |
| --- | --- |
| 固件版本 | 步骤 1 |
| 设备基本信息截图 | 步骤 1 |
| 下载的系统日志文件 | 步骤 2 |
| 复现步骤 | 步骤 4 |

提交工单时请附上这些内容。初始信息越完整，问题解决得越快。

## 收集日志并联系支持团队

如果上述解答均无法解决您的问题，请收集设备日志并联系我们的技术支持团队。

推荐通过 WebUI 收集：打开 **Terminal** → **System Log**，并在问题发生后立即下载日志文件。完整操作步骤请参阅[收集日志以供支持](#收集日志以供支持)，其中包括固件版本和设备信息的查找位置。

您也可以通过 SSH 收集日志（将 `<device-ip>` 替换为设备的 IP 地址；必须在 Connection Settings 中启用 SSH）：

```bash
# Pack device logs (falls back to /var/log + dmesg if /userdata/log is absent)
ssh root@<device-ip> 'tar czf /tmp/recamera-pro-logs.tar.gz /var/log /userdata/log 2>/dev/null; dmesg > /tmp/recamera-pro-dmesg.log'

# Pull the archives back to your computer
scp root@<device-ip>:/tmp/recamera-pro-logs.tar.gz .
scp root@<device-ip>:/tmp/recamera-pro-dmesg.log .
```

请将日志归档文件通过电子邮件发送至 **techsupport@seeed.io**，并附上：

- 问题描述：您执行了什么操作、发生了什么情况，以及您期望发生什么。
- 您的硬件型号和固件版本。

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您获得尽可能顺畅的产品使用体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
