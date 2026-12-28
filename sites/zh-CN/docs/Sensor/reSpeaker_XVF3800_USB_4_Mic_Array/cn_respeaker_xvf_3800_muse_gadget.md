---
description: 在 reSpeaker XVF3800 + XIAO ESP32-S3 上构建 Muse Gadget——烧录 XMOS I2S 固件，使用 ESP-IDF v6.0.3 构建上游 Muse Gadget SDK，通过 BLE 配对，并向 Muse 虚拟机发送按键通话语音便笺。
title: 在 reSpeaker XVF3800 上构建 Muse Gadget
keywords:
  - reSpeaker
  - reSpeaker XVF3800
  - XIAO ESP32-S3
  - Muse
  - 语音助手
  - 按键通话
  - BLE
  - ESP-IDF
  - TTS
image: https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/respeaker-xvf3800-4-mic-array-with-xiao-esp32s3.webp
slug: /respeaker_xvf3800_muse_gadget
last_update:
  date: 12/14/2026
  author: Kasun Thushara
createdAt: '2026-11-09'
updatedAt: '2026-12-14'
url: https://wiki.seeedstudio.com/cn/respeaker_xvf3800_muse_gadget/
---

## 简介

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/WEcYu1k428E"
          title="Muse Gadget on reSpeaker XVF3800"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

本项目将 **reSpeaker XVF3800** 四麦克风阵列和 **XIAO ESP32-S3** 打造成一个 **Muse Gadget**。该设备通过 BLE 与 Muse 手机应用配对，连接到你的 Wi-Fi 网络，并与云端的 Muse 虚拟机保持加密的 Noise 会话。

- **按住**按钮：录制语音便笺。Muse 会将其转录并在 Muse 应用中回复。
- **轻按**（约 0.3 秒内松开）：发起实时语音通话，仅在构建固件时启用 `CONFIG_MUSE_REALTIME_VOICE` 才可使用。
- 再次**轻按**：挂断。

数据路径概览如下：

```text
XIAO ESP32-S3 ──BLE──> Muse app (pairing)
      │
      └──Wi-Fi──> encrypted Noise session ──> Muse VM
                        │
                        ├── /link-control : device.health, voice.configure, …
                        └── /chat/stream  : voice note → transcript → reply
```

XIAO 是 **I2S 主设备**；XVF3800 运行 **16 kHz I2S 从设备**固件，并控制其 12 灯 LED 环和放大器。`seeed-respeaker-xvf3800` 移植版本已进入**上游**：PR [#592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)（灯环、通话按钮、静音、音量、I2S 音频）和 PR [#612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)（TCP MSS 和空闲会话存活检测）均已合并，因此**无需使用分支**。



<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.jpg" alt="reSpeaker XVF3800 with XIAO ESP32-S3" width={600} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

## 功能特性

- **四麦克风远场拾音**——XVF3800 负责 AEC、AGC、波束成形、去混响、DoA 和噪声抑制。
- **按键通话语音便笺**——按住 XIAO 的 BOOT 按钮，说话后松开。
- **状态灯环**——XVF3800 的 12 颗 WS2812 LED 显示广播、连接中、已连接和错误状态。
- **硬件静音**——通过 I2C 经由 `X0D30` 读取 XVF3800 的静音按钮；静音或无法读取的音频会在到达 Muse 之前被丢弃。
- **音量控制**——0–100% 均匀映射到 −36 dB 至 +9 dB；0% 时 DAC 静音。
- **加密会话**——使用 BLE 进行设置，然后通过 Wi-Fi 建立 Noise 会话。
- **Muse 应用中的文本回复**——上游默认构建以文本形式显示回复。语音回复是可选的固件扩展（参见[可选：语音回复](#可选语音回复-TTS)）。
- **可选实时通话**——构建时启用 `CONFIG_MUSE_REALTIME_VOICE` 后，轻按即可开始或结束半双工通话。

## 所需物品

| 物品 | 说明 |
|---|---|
| **带 XIAO ESP32-S3 的 reSpeaker XVF3800 四麦克风阵列** | 使用**预焊接 XIAO ESP32-S3**、配备 8 MB 闪存和 8 MB 八线 PSRAM 的型号。不支持不带 XIAO 的版本。 |
| **USB-C 数据线** | XIAO 提供原生 USB 串口/JTAG（`303a:1001`）。 |
| **JST 5 W 扬声器**（或 3.5 mm 耳机） | XVF3800 的放大器驱动 JST 接口。 |
| **2.4 GHz Wi-Fi** | 仅支持 5 GHz 的网络无法使用。 |
| **安装了 Muse 应用的手机** | Android 手机或 iPhone，已登录你的 Muse 账户。 |
| **计算机** | Windows、macOS 或 Linux 计算机，带有一个空闲 USB 端口。 |
| **Muse SDK 令牌** | 以 `mgst_` 开头，长度为 48 个字符。 |
| **可选：AssemblyAI 或 Groq 密钥** | 仅用于可选的语音回复（TTS）构建。 |
| **可选：Grove Button** | 外部按键通话按钮。参见[可选外部通话按钮](#可选外部通话按钮-Grove-Button)。 |

## 硬件准备

### 天线

XIAO 自带 PCB 天线；如果套件包含外置天线，请将其连接。让开发板远离金属，并使用 2.4 GHz 接入点。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="XIAO antenna connection" width={600} height="auto" /></p>

### 麦克风朝向

麦克风拾音口（带有 Seeed Studio 标志的一侧）应朝向房间或说话的人。保持 66 mm 阵列无遮挡。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="Microphone inlet on the reSpeaker XVF3800" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="reSpeaker XVF3800 with the XIAO ESP32-S3 fitted" width={600} height="auto" /></p>

### 引脚定义

XIAO 是 I2S 主设备。XVF3800 运行 16 kHz I2S 从设备固件，并继续控制其 LED、静音按钮和放大器。

| 信号 | XIAO GPIO |
|---|---|
| I2S BCLK | 8 |
| I2S WS / LRCLK | 7 |
| I2S 数据输出（ESP32 → XVF3800） | 44 |
| I2S 数据输入（XVF3800 → ESP32） | 43 |
| I2C SDA | 5 |
| I2C SCL | 6 |
| XMOS I2C 地址 | `0x2C` |
| AIC3104 编解码器地址 | `0x18` |
| BOOT 按钮 | 0（低电平有效，内部上拉） |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="XIAO ESP32-S3 pinout on the reSpeaker XVF3800" width={900} height="auto" /></p>

### 可选外部通话按钮（Grove Button）

你可以添加一个 [Grove Button](https://www.seeedstudio.com/Grove-Button.html)，代替 XIAO 的 BOOT 按钮进行按键通话。

| Grove Button | XIAO | GPIO |
|---|---|---|
| GND | GND | — |
| VCC | **D3** | 4（驱动为高电平） |
| SIG | **D0** | 1（输入，高电平有效） |
| NC | — | — |

默认覆盖配置保持 XIAO BOOT 在 GPIO0 上启用，且低电平有效。要使用 Grove Button，请注释掉 `devices/sdkconfig.seeed-respeaker-xvf3800` 中的两行 BOOT 配置，并将以下选项添加到**构建目录的** `sdkconfig` 中，然后重新构建：

```ini
CONFIG_HOMEHUB_BUTTON_GPIO=1
CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH=y
CONFIG_HOMEHUB_BUTTON_POWER_GPIO=4
CONFIG_HOMEHUB_BUTTON_LABEL="TALK"
```

固件将 GPIO4 驱动为高电平以给模块供电，并通过下拉电阻读取 GPIO1。修改相应值后，也可以使用其他空闲 GPIO。

## 软件准备

### 1. 安装 Muse 应用

安装 **Muse from Meta**（开发者：**Meta Platforms, Inc.**）：

- **iPhone / iPad：**[App Store 上的 Muse from Meta](https://apps.apple.com/us/app/muse-from-meta/id6760173601)（iOS/iPadOS 18.0 或更高版本）。
- **Android：**在 Google Play 上搜索 **Muse from Meta**，或使用官方[下载中心](https://muse.ai/join)。

使用你的 Muse 账户登录。即使你也在网页上使用 Muse，BLE 配对仍需要手机应用。Muse 已在美国和加拿大推出；如果该应用在你所在的地区不可用，则无法使用手机配对流程。

### 2. 创建 SDK 令牌

1. 打开 [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) 并登录。
2. 创建一个新的 **SDK 令牌**。
3. 复制令牌。它以 `mgst_` 开头，长度为 48 个字符。

> **重要：**请将 SDK 令牌视为机密。它会嵌入固件镜像，因此不要提交该令牌、将其粘贴到问题报告中，或分享包含该令牌的构建目录。如果令牌泄露，请在同一页面撤销并更换。

你需要将令牌放入**构建目录中生成的 `sdkconfig`**（已被 Git 忽略），切勿放入受版本控制的覆盖配置文件。

### 3. 在应用中开启开发者模式

在 Muse 应用中：

1. 打开 **Settings → Devices**。
2. 开启 **Developer mode**。
3. 确保已启用 **Allow community devices**。

社区设备配对通过明确按下设备上的按钮来代替制造商认证，因此请在可信网络上设置设备。

### 4. 安装构建工具

你需要：

- **Git**
- **Python 3**
- 支持 `esp32s3` 目标的 **ESP-IDF v6.0.3**
- **dfu-util**，仅在需要更新 XVF3800 的 XMOS 固件时使用

安装 ESP-IDF v6.0.3：

```sh
git clone -b v6.0.3 --recursive https://github.com/espressif/esp-idf.git
cd esp-idf
./install.sh esp32s3      # Windows: install.bat esp32s3
. ./export.sh             # Windows: export.bat
```

> **注意：**必须使用 ESP-IDF v6.0.3。v6.0.2 可以通过设置 `CONFIG_MBEDTLS_CERTIFICATE_BUNDLE_CROSS_SIGNED_VERIFY=n` 进行编译，但这不是生产环境配置。

在 Windows 上，`tools/board.sh` 是一个 bash 脚本。你可以在加载 ESP-IDF 的 `export.sh` 后从 **Git Bash** 运行它，也可以通过 **ESP-IDF PowerShell** 快捷方式使用下方所示的 `idf.py` 命令。

### 5. 安装 dfu-util

安装 `dfu-util` 以更新 XMOS 固件：

- **Windows：**下载 `dfu-util` 二进制文件，将 `dfu-util.exe` 添加到 `PATH`；如果 `dfu-util -l` 无法打开设备，请使用 **Zadig** 安装 **WinUSB**。
- **macOS：**`brew install dfu-util`
- **Linux：**执行 `sudo apt install dfu-util` 并添加厂商 udev 规则：

  ```sh
  SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
  ```

## 更新 XVF3800 固件

XIAO 是 I2S 主设备，因此 XVF3800 必须运行 **16 kHz I2S 从设备**镜像。默认 USB 音频镜像、48 kHz 镜像和 I2S 主设备镜像均无法与此固件配合使用。

使用 Seeed 的基准镜像：

```text
xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

该镜像来自 [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)。主版本号相同的较新 16 kHz I2S 从设备镜像可能也可用；请保留默认的双通道输出路由。

### 进入安全模式

I2S 镜像不提供 USB 音频，因此需要在安全模式下执行 DFU：

1. 完全关闭 reSpeaker 的电源。
2. 按住**静音**按钮。
3. 按住静音按钮的同时重新接通电源。
4. 红色 LED 闪烁：安全模式已启用。

将 USB-C 线缆连接到 **XMOS USB-C 端口**（靠近 3.5 mm 插孔的端口），而不是 XIAO 的端口。

### 烧录镜像

```sh
dfu-util -R -e -a 1 -D respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

如果你的镜像需要使用 I2C DFU，请参阅[厂商 DFU 指南](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/dfu_guide.md)。

### 验证

Muse 固件会在启动时记录版本：

```text
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
```

你也可以使用厂商的控制工具运行 `xvf_host VERSION`。

> **注意：**烧录 XIAO **不会**更新 XMOS 固件。ESP32 接受主版本号相同且版本不低于 1.0.9 的镜像，但仅凭 `VERSION` 无法确认镜像系列、通道路由或输出配置。

### 固件概览

| 部件 | 固件 | 说明 |
|---|---|---|
| XMOS XVF3800 | `respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin` | 16 kHz I2S 从设备；主版本号相同的较新 16 kHz I2S 从设备镜像也可能适用 |
| XIAO ESP32-S3 | 上游 `main`，2026 年 12 月或之后的版本 | 包含 #592 和 #612 |
| 可选 TTS | PR #593 / 分支构建版本 | 尚未合并到上游；没有它时回复仅为文本 |

## 构建固件

### 1. 克隆仓库

```sh
git clone https://github.com/facebookincubator/muse-gadget-sdk.git
cd muse-gadget-sdk/esp32
```

### 2. 构建 XVF3800 配置

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

在没有 bash shell 的 Windows 上，直接从 `esp32/` 使用 `idf.py`：

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" build
```

### 3. 添加 SDK 令牌

```sh
idf.py -B build-seeed-respeaker-xvf3800 menuconfig
```

进入 **ESP32 Device SDK → Muse Gadgets SDK token**，粘贴 `mgst_…` 令牌，保存并退出。重新构建：

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

> **提示：**你也可以直接编辑 `build-seeed-respeaker-xvf3800/sdkconfig` 并设置 `CONFIG_GADGET_SDK_TOKEN="mgst_…"`。该文件已被 Git 忽略。不要将令牌放入受版本控制的 `devices/sdkconfig.seeed-respeaker-xvf3800` 中。

生成的 `build-*/sdkconfig` 会覆盖叠加配置。修改 `devices/sdkconfig.seeed-respeaker-xvf3800` 后，请更新或删除生成的 `sdkconfig`。

镜像将写入：

```text
esp32/build-seeed-respeaker-xvf3800/muse-gadget.bin
```

## 烧录与监视

首先找到 XIAO 的端口。在 Windows 上是 `COM` 端口；在 macOS 上是 `/dev/cu.usbmodem*`；在 Linux 上是 `/dev/ttyACM*`。

```sh
tools/board.sh seeed-respeaker-xvf3800 flash COM8
```

或者使用 `idf.py`：

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" -p COM8 flash
```

将 `COM8` 替换为 XIAO 的端口。如果烧录时无法连接，请按住 **BOOT**，轻按 **RESET**，松开 **BOOT**，然后重试。关闭所有占用该端口的串口监视器。

> **注意：**重新烧录会保留 NVS 中的配对信息和 Wi-Fi 凭据。`idf.py erase-flash` 会将其清除。

打开监视器：

```sh
tools/board.sh seeed-respeaker-xvf3800 monitor COM8
```

或者：

```sh
idf.py -B build-seeed-respeaker-xvf3800 -p COM8 monitor
```

按 `Ctrl+]` 退出监视器。

## 配对与测试

1. 为 reSpeaker 接通电源。灯环应呈**橙色**呼吸状态，表示 XIAO 正在通过 BLE 广播。
2. 在 Muse 应用中，打开 **Settings → Devices** 并点击 **Add device**。
3. 选择 **`MuseGadget-xvf3800-XXXXXX`**。
4. 应用提示时，**按下 XIAO 的 BOOT 按钮**以确认配对。
5. 选择你的 **2.4 GHz** Wi-Fi 网络并输入密码。
6. Wi-Fi 和会话建立时，灯环变为**蓝色**；连接成功后变为**绿色**并持续几秒钟，然后熄灭。

> **注意：**将 XIAO 的银色标签朝向自己、USB-C 端口朝上时，BOOT 是 USB-C 右侧标有 **B** 的小按钮。**R** 用于重置 ESP32。

如果设备未出现：

- 确认已开启 **Allow community devices**。
- 确认手机蓝牙已开启且设备已通电。
- 检查串口日志中是否有 `advertising as MuseGadget-xvf3800-XXXXXX`。
- 按住 BOOT 5 秒以清除旧的配对信息和 Wi-Fi 凭据，然后重试。

### 应用端设置

- **音量：**使用 Muse 应用中的设备音量控制（或让 Muse 设置）。0% 为静音；100% 为最大音量。
- **回复：**在标准构建版本中以文本形式显示在应用内。
- **开发者模式：**测试期间可以保持开启。

## 使用设备

### 发送语音消息

1. **按住** XIAO 的 BOOT 按钮至少约 0.5 秒。
2. 说话。
3. **松开**以发送。

轻按（约 0.3 秒内松开）不会发送消息。在仅含 Link 的构建版本中，轻按会被忽略；在启用 `CONFIG_MUSE_REALTIME_VOICE` 的构建版本中，轻按会发起通话。请按住按钮直到说完。

预期的日志顺序：

```text
link.voice: recorded 4.4s
muse_chat_session: voice note: 4.42s, 188834 byte request
muse_chat_session: chat/stream ack: user message 036f9b79-...
muse_chat_session: timing (ms after release): sent +3 ack +1175 text +12780 done +13721
```

回复文本会显示在 Muse 应用中。在标准构建版本中，回复期间扬声器不会发声；`link.voice: reply: … of speech` 统计的是按语速计时的静音，而非音频。

### 可选实时通话

标准的仅含 Link 的构建版本不包含实时语音通话。如果构建时启用了 `CONFIG_MUSE_REALTIME_VOICE`：

- 轻按一次（约 0.3 秒内松开）可发起通话；
- 再次轻按可挂断；
- 由于此移植版本未声明具有经过验证的 AEC 播放参考路径，通话采用半双工模式。

### 静音、重置和音量

| 控件 | 操作 |
|---|---|
| **静音**（位于 reSpeaker 上） | 将麦克风静音。静音时，BOOT 仍保留其设置功能。 |
| **按住 BOOT 5 秒** | 清除配对信息和 Wi-Fi 凭据。 |
| **音量 0–100%** | 在 Muse 应用中设置；0% 会将 DAC 静音。 |
| **BOOT** | 按住录音；松开发送。 |
| **Grove 按钮**（可选） | 设置按钮选项后，功能与 BOOT 相同。 |

### 检查状态

**灯环：**

| 灯环 | 含义 |
|---|---|
| 橙色，呼吸 | 正在进行 BLE 广播，等待设置 |
| 蓝色，呼吸 | 正在建立 Wi-Fi 连接或 Muse 会话 |
| 绿色（持续几秒钟） | 已连接 |
| 熄灭 | 已连接且空闲 |
| 黄色，闪烁 | 连接丢失或正在切换 VM |
| 红色，闪烁 | 错误 |

**应用：**设备在 **Settings → Devices** 中显示为在线，回复显示在聊天中。

**串口：**正常启动和连接的日志如下：

```text
link.main: Muse Gadget starting
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
link.led: LED status ready: XVF3800 12-LED ring (I2C 0x2c)
link.voice: ready
link.ble: advertising as MuseGadget-xvf3800-XXXXXX
link.heartbeat: hb t=... setup=done wifi=up ws=up
```

心跳信息中的 `wifi=up ws=up` 表示 Wi-Fi 连接和 Muse 会话均已建立。

### 限制

- 已在一台设备上验证：配对和连接 Wi-Fi、灯环状态颜色、按住录音、轻按发起通话以及轻按挂断。
- 未重新检查采集期间的静音、完整音量范围以及长时间空闲后的重新连接。
- 未声明支持 AEC，因此通话保持半双工模式。
- 标准构建版本不会语音播报回复；扬声器用于通话和可选的 TTS 补丁。
- 驱动采集左侧 I2S 时隙；固件 1.0.7 及更高版本在两个时隙上均承载 ASR 波束 0。
- 驱动不会重置 XMOS、重写输出路由或保存 XMOS 配置。

## 可选：语音回复（TTS）

上游 `main` 固件**不会**语音播报回复。Muse 的文本显示在应用中，扬声器按阅读速度播放静音。语音回复是一个可选补丁，已通过 [PR #593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593) 向上游提出。该 PR 尚未合并，目前与 `main` 存在冲突，因此请将其视为个人构建版本的附加功能，而非标准指南的一部分。

如果构建包含 TTS 补丁的固件（例如在 `main` 基础上包含该补丁的分支），请在**构建目录的** `sdkconfig` 中设置 TTS 选项：

```ini
CONFIG_MUSE_TTS_ENABLE=y
CONFIG_MUSE_TTS_URL="https://tts.us.assemblyai.com/v1/openai/audio/speech"
CONFIG_MUSE_TTS_MODEL="assemblyai-tts-en"
CONFIG_MUSE_TTS_VOICE="alloy"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="mp3"
CONFIG_MUSE_TTS_MAX_CHARS=800
CONFIG_MUSE_TTS_TIMEOUT_MS=15000
CONFIG_MUSE_TTS_API_KEY="YOUR_ASSEMBLYAI_KEY"
```

Groq 替代方案（Orpheus，输入限制为 200 个字符）：

```ini
CONFIG_MUSE_TTS_URL="https://api.groq.com/openai/v1/audio/speech"
CONFIG_MUSE_TTS_MODEL="canopylabs/orpheus-v1-english"
CONFIG_MUSE_TTS_VOICE="hannah"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="wav"
CONFIG_MUSE_TTS_MAX_CHARS=200
CONFIG_MUSE_TTS_API_KEY="gsk_..."
```

> **注意：**
> - 手机应用没有 TTS 服务提供商设置；TTS 完全由固件处理。
> - AssemblyAI 密钥为 32 个字符，且不以 `gsk_` 开头。
> - TTS 密钥保存在被 Git 忽略的构建目录 `sdkconfig` 中。不要提交该密钥。
> - 标准 `main` 中不存在 `CONFIG_MUSE_TTS_*` 选项；这些选项来自可选补丁。

## 故障排除

| 现象 | 检查事项 |
|---|---|
| **没有 COM 端口** | 使用 USB **数据线**；按住 BOOT，轻按 RESET，松开 BOOT；检查设备管理器 / `lsusb`。 |
| **ESP-IDF 构建失败** | 使用 **v6.0.3**。缺少头文件的错误通常意味着 IDF 版本不正确。 |
| **灯环始终不亮** | 检查 GPIO5/6 上的 I2C 和日志行 `LED status ready: XVF3800 12-LED ring`。 |
| **无法配对** | 开启 **Allow community devices**；使用 2.4 GHz Wi-Fi；在构建配置中提供有效的 SDK 令牌；按 BOOT 确认。 |
| **消息发送失败并出现 `send failed (8235 bytes)`** | 更新到包含 PR #612 的 `main`（`CONFIG_LWIP_TCP_MSS=1200`）。 |
| **`disconnect: server went quiet`** | 手机热点或运营商 NAT 中断了数据流。#612 的探测机制会在一轮交互前重新连接，但上传期间断线仍可能导致该轮交互失败。请重试。 |
| **`/voice/realtime` 返回 404** | 你的 Muse VM/账户未启用实时通话。这是服务器端问题，并非固件故障。 |
| **回复没有声音** | 这是标准构建版本的预期行为：回复为文本。扬声器用于通话和可选的 TTS 补丁。 |
| **完全没有声音** | 插紧 JST 扬声器；检查功放（`X0D31` 为低电平时开启）、音量以及日志行 `XVF3800 firmware 1.0.9`。 |
| **TTS 无声**（仅限 TTS 构建版本） | 检查日志中的 `TTS: N chars`、API 密钥以及网络是否能够访问 TTS 主机。 |
| **麦克风无声** | 确认 XVF3800 运行的是 1.0.9 I2S 从设备镜像。采集使用左侧时隙；固件 1.0.7 及更高版本在两个时隙上均承载 ASR 波束 0。如果仍然无声，请在 `voice_board_xvf3800.c` 中尝试另一个时隙（`s_raw[2 * i + 1]`）。 |
| **音量始终为 0** | 在 Muse 应用中设置音量。NVS 中保存的 0 会使 DAC 在重启后仍保持静音。 |
| **未检测到按钮** | 叠加配置使用 GPIO0 上的 XIAO BOOT，低电平有效。对于高电平有效的模块，请设置 `CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH`；如果由 GPIO 为其供电，还需设置 `CONFIG_HOMEHUB_BUTTON_POWER_GPIO`。 |

## 安全注意事项

- SDK 令牌嵌入在固件镜像中；如果泄露，请在 [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) 撤销并更换令牌。切勿分享包含该令牌的构建目录。
- 切勿提交 `build-*/sdkconfig` 或 TTS API 密钥。
- 社区配对没有制造商认证，也无法阻止主动中间人攻击。请在可信网络上进行配对。
- 安全启动和闪存加密保持**关闭**，因此您可以自由地重新烧录开发板。除非您打算烧写 eFuse，否则不要启用它们。
- 建议启用 NVS 加密（`CONFIG_HOMEHUB_NVS_ENCRYPTION`），它会自动从 eFuse HMAC 密钥派生加密密钥；请在存储凭据之前决定是否启用。
- 除非已启用安全启动，否则不要启用 `CONFIG_HOMEHUB_PAIRING_EFUSE_AUTH`。

## 资源

- **Muse Gadget SDK（上游）：** [facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)
- **XVF3800 设备指南（上游）：** [seeed-respeaker-xvf3800.md](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/esp32/devices/seeed-respeaker-xvf3800.md)
- **PR #592 — XVF3800 移植：** [pull/592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)
- **PR #612 — MSS 和活性问题修复：** [pull/612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)
- **PR #593 — 可选 TTS：** [pull/593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593)
- **reSpeaker XVF3800 + XIAO 入门指南：** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_getting_started](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_xiao_getting_started/)
- **XMOS 固件和 DFU 指南：** [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)
- **I2S 播放和录音：** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_i2s](https://wiki.seeedstudio.com/cn/respeaker_xvf3800_xiao_i2s/)
- **I2C 控制列表：** [wiki.seeedstudio.com/respeaker_xvf_3800_i2c_list](https://wiki.seeedstudio.com/cn/respeaker_xvf_3800_i2c_list/)
- **AssemblyAI TTS API：** [AssemblyAI HTTP TTS 参考文档](https://www.assemblyai.com/docs/tts/api-reference/http-api/create-speech-openai)
- **Groq 文本转语音：** [Groq TTS 文档](https://console.groq.com/docs/text-to-speech)
- **Muse SDK 令牌：** [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)
- **Muse Gadgets Discord：** [discord.gg/3bhjCkZdd6](https://discord.gg/3bhjCkZdd6)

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
