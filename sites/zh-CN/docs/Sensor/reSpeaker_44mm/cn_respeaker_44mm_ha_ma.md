---
description: 使用单文件 ESPHome YAML，将搭载 XIAO ESP32-S3 Plus 的 reSpeaker XVF3800 44mm 变成 Home Assistant 语音卫星设备和 Music Assistant 扬声器，支持本地“Okay Nabu”唤醒词、Assist 语音控制以及 Sendspin 多房间音乐播放。
title: 使用 reSpeaker XVF3800 44mm（XIAO ESP32-S3 Plus）搭建 Home Assistant + Music Assistant
keywords:
  - reSpeaker 44mm
  - reSpeaker XVF3800
  - XIAO ESP32-S3 Plus
  - Home Assistant
  - Music Assistant
  - ESPHome
  - Sendspin
  - 语音卫星设备
  - 唤醒词
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png
slug: /respeaker_44mm_ha_ma
sku: 100066841,100065276
last_update:
  date: 12/22/2026
  author: Kasun Thushara
createdAt: '2026-12-22'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/cn/respeaker_44mm_ha_ma/
---

# 使用 reSpeaker XVF3800 44mm（XIAO ESP32-S3 Plus）搭建 Home Assistant + Music Assistant

## 概述

在本教程中，你将把**搭载 XIAO ESP32-S3 Plus 的 reSpeaker XVF3800 4 麦克风阵列 44mm**变成 **Home Assistant 语音卫星设备**和 **Music Assistant 扬声器**。你将在 **Raspberry Pi** 上使用 Home Assistant 的 **ESPHome Device Builder** 插件构建单文件 ESPHome 固件并将其烧录，然后将设备添加到 Home Assistant，使用 **“Okay Nabu”** 唤醒词控制家居，并通过 **Sendspin** 从 **Music Assistant** 串流同步的多房间音乐。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={400} height="auto" /></p>

本页面介绍两种固件变体。它们都使用相同的单文件 YAML 格式，因此请选择符合需求的选项卡，无需烧录两次：

| 固件 | YAML 文件 | Home Assistant 语音助手 | Music Assistant（Sendspin） |
| --- | --- | --- | --- |
| **仅 HA + VA** | `respk44-ha-va-pi.yaml` | 是 — “Okay Nabu” + Assist | 否 |
| **HA + VA + MA** | `respk44-ha-va-ma-pi.yaml` | 是 — “Okay Nabu” + Assist | 是 — Sendspin 播放器 |
| **仅音乐** | `respk44-media-player-pi.yaml` | 否 | 是 — Sendspin 播放器 |

- **仅 HA + VA** — 将开发板变成 Home Assistant 的语音卫星设备。如果不需要播放音乐，请使用此固件。
- **HA + VA + MA** — 在一个固件中结合语音助手和 Music Assistant Sendspin 播放器。
- **仅音乐** — 更轻量的固件，不包含麦克风、唤醒词或语音助手；请参阅[仅音乐固件](#替代方案仅音乐固件)。

:::note
本页面中的 YAML 文件均为**单文件配置**。两个自定义组件（`aic3104`、`respeaker_xvf3800`）从 `github://formatBCE/Respeaker-ESPHome-integration@2026.12.0` 获取，唤醒提示音在编译时从 URL 下载，因此无需将 `components/` 或 `sounds/` 文件夹复制到 Raspberry Pi。此处仅使用占位符，切勿公开真实凭据。
:::

## 所需硬件

| 物品 | 说明 |
| --- | --- |
| 搭载 XIAO ESP32-S3 Plus 的 reSpeaker XVF3800 44mm | SKU **100066841**（PCBA）或 **100065276**（带外壳） |
| 连接到 JST 接口的 4 Ω 扬声器，或连接到 3.5 mm 插孔的耳机 | LM48511 功放在功率超过约 2.5–3 W 时会产生失真 |
| USB-C **数据线** | 用于首次烧录，连接到 **XIAO 自身的 USB-C 端口** |
| 5 V USB 电源 | 烧录完成后，开发板可独立运行 |
| 运行 Home Assistant 的 Raspberry Pi | 安装 **ESPHome Device Builder** 插件（使用 HA + VA + MA 固件时还需安装 Music Assistant） |
| 2.4 GHz Wi-Fi 网络 | ESP32-S3 不支持 5 GHz 无线网络 |

## 前提条件

### 软件

| 软件 | 最低版本 | 说明 |
| --- | --- | --- |
| Home Assistant | 当前版本 | 本教程假定在 Raspberry Pi 上运行 Home Assistant OS |
| ESPHome Device Builder 插件 | **ESPHome 2026.11** 或更高版本（已使用 2026.11.2 测试） | 支持 Sendspin、`speaker_source` 和 `i2s_mode: secondary`；使用带有可视化组件视图和 YAML 编辑器的新 Device Builder 界面 |
| Music Assistant | **2.11.0b4** 或更高版本 | 仅 HA + VA + MA 固件需要 — Sendspin 协议版本为 1.0.0-rc1；Sendspin 播放器提供程序已内置并默认启用 |
| Google Chrome 或 Microsoft Edge | 当前版本 | 通过 [web.esphome.io](https://web.esphome.io/) 烧录时需要 |
| `dfu-util` | 0.11 | 仅在需要重新烧录 XVF3800 固件时使用（Windows 还需要通过 [Zadig](https://zadig.akeo.ie/) 安装 WinUSB/libusb 驱动程序） |

### 网络

- Raspberry Pi（Home Assistant）、Music Assistant 主机和 reSpeaker 必须位于**同一 LAN/VLAN**。
- 必须允许 **mDNS**（多播）。对于 HA + VA + MA 固件，必须能够访问开发板（Sendspin 服务器）的 TCP **8928** 端口和 Music Assistant 服务器的 TCP **8927** 端口。
- 一个 **2.4 GHz** Wi-Fi SSID 及其密码（ESP32-S3 不支持 5 GHz）。
- 首次编译时，Raspberry Pi 需要能够访问互联网（以下载 ESP-IDF 工具链、GitHub 组件和唤醒提示音）。
- 建议：为开发板设置 **DHCP 地址保留**（它以 `respeaker-44mm.local` 加入网络）。
- 如果 Home Assistant / Music Assistant 主机有多个网络接口（例如位于不同子网的以太网和 Wi-Fi），请在 Music Assistant 中使用手动 IP 选项，并将其通告地址或基础 URL 设置为开发板可以访问的地址。

### 开发板固件 — 48 kHz I2S 版本（重要）

XVF3800 **必须**运行 **48 kHz I2S 固件**，由 XVF3800 生成 BCLK、LRCLK 和 MCLK。Seeed 提供两种 I2S 固件镜像，**两者报告的版本均为 `1.0.0`**，因此“DSP 固件”传感器无法区分它们：

| [`respeaker/reSpeaker_XVF3800_4MIC_44mm`](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) 中的文件（`xmos_firmwares/i2s/`） | 总线时钟 | 是否可用？ | 启动日志 `BLD_MSG` |
| --- | --- | --- | --- |
| `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin` | 48 kHz | **是 — 使用此版本** | `inthost-lr48…` |
| `respeaker_44mm_i2s_c16k2ch_v1.0.0.bin` | 16 kHz | 否 — 音频失真 | `inthost-lr16-sqr-i2c` |

USB 固件镜像完全不产生 I2S 时钟。如果启动日志显示 `lr16`，或者开发板运行的是 USB 固件镜像，请按照以下步骤重新烧录 48 kHz 固件镜像。

## 更新 XMOS 固件（仅在需要时）

44 mm I2S 固件在正常模式下**不**提供 USB DFU；请使用**安全模式**：

1. 完全关闭开发板电源。
2. 按住**静音按钮**，然后重新接通电源。持续按住，直到**红色 LED 开始闪烁**，此时开发板已进入安全模式。松开按钮。
3. 将**阵列自身的 USB-C 端口**（位于 3.5 mm 插孔旁边，*不是* XIAO 的 USB-C 端口）连接到计算机。
4. 从 [Seeed 的代码仓库](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)下载 48 kHz 固件镜像（`xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`）— 使用 *Download ZIP* 或 `git clone`（不要对原始 `.bin` 文件使用“另存为”）。确认文件大小为 **884,736 字节**，MD5 为 `DD400F1956575B7ABD15701048C5955C`。
5. 烧录固件并重新上电：

   ```bash
   dfu-util -l                                  # should list "reSpeaker DFU Upgrade"
   dfu-util -R -e -a 1 -D respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
   ```

   在 Windows 上，安装 [`dfu-util`](https://dfu-util.sourceforge.net/)（`dfu-util-0.11-binaries` 发行版）；如果未检测到 DFU 设备，请使用 [Zadig](https://zadig.akeo.ie/) 将其绑定到 WinUSB。

6. 断开电源，然后正常重新接通。烧录 ESP32 后，可以通过启动日志中的 `BLD_MSG` 确认固件为 `lr48` 版本。

:::note
YAML 还会在每次启动时通过 I2C 强制将 DSP 参数设置为 `I2S_INPUT_PACKED = 0`（否则 44 mm 固件默认使用打包输入，也会产生噪声），并在 Home Assistant 中提供 **Fix I2S input packing** 按钮。
:::

## 步骤 1 — 安装 ESPHome Device Builder

1. 在 Home Assistant 中，进入 **Settings → Add-ons → Add-on Store**。
2. 在 **Official add-ons** 下，搜索并安装 **ESPHome Device Builder**。
3. 点击 **Start**，并启用 **Start on Boot**、**Watchdog** 和 **Show in Sidebar**。
4. 从 Home Assistant 侧边栏打开 **ESPHome Device Builder**。

新的 Device Builder 界面（ESPHome 2026.6 及更高版本）提供：

- 与 YAML 编辑器并列的**可视化组件视图**，无需阅读原始 YAML 即可查看设备组件（I2C、I2S、扬声器、麦克风、唤醒词、语音助手、LED 脚本等）；
- **首次运行时的 Wi-Fi 配置流程**，可输入 **SSID 和密码**；
- 安装对话框，提供 **Web Serial 烧录**、**服务器端 USB**（适用于连接到 Raspberry Pi 的 XIAO）、**web.esphome.io 下载**和**手动下载 `.bin` 文件**选项。

## 步骤 2 — 创建设备

1. 在 ESPHome Device Builder 中点击 **+ New Device**（或 **Create Device**）。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/create_new_project.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. 将设备命名为 **`respeaker-44mm`** 或其他你喜欢的名称，然后选择开发板 **Seeed Studio XIAO ESP32 S3 Plus** 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_name.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_select.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

3. 当设置向导询问 Wi-Fi 信息时，输入你的 **2.4 GHz SSID 和密码**（这也是新界面中首次运行时的 Wi-Fi 配置流程）。如果愿意，也可以跳过此步骤，在下一步的 YAML 中设置相同的值。
4. 当系统提示安装或选择配置时，选择**编辑 YAML** / 跳过生成的内容。

:::note
新界面向导会将你输入的信息存储在 `/config/esphome/secrets.yaml` 中（`wifi_ssid`、`wifi_password`）。单文件 YAML 对 Wi-Fi、API 密钥、OTA 和备用热点使用**内联占位符**，因此请将 SSID 和密码复制到 `wifi:` 配置块中。或者，如果想复用向导保存的密钥，可以将占位符替换为 `!secret wifi_ssid` / `!secret wifi_password`。
:::

## 步骤 3 — 粘贴 YAML

删除生成的配置，然后将所需固件变体的 YAML 粘贴到 YAML 编辑器中。保存文件（可视化组件视图会自动刷新）。

- 选择**仅 HA + VA** 选项卡，将开发板用作 Home Assistant 语音卫星设备。
- 选择 **HA + VA + MA** 选项卡，在语音助手的基础上添加 Music Assistant Sendspin 播放功能。

**必须替换的值（仅为占位符，切勿公开真实凭据）：**

| 占位符 | 位置 | 输入内容 |
| --- | --- | --- |
| `YOUR_WIFI_SSID` | `wifi.ssid` | 你的 **2.4 GHz** Wi-Fi 网络名称 |
| `YOUR_WIFI_PASSWORD` | `wifi.password` | 你的 Wi-Fi 密码 |
| `CHANGE_ME_AP_PASSWORD` | `wifi.ap.password` | 备用热点密码，**至少 8 个字符** |
| `CHANGE_ME_BASE64_API_KEY` | `api.encryption.key` | 32 个随机字节，以 base64 编码 — 使用 `openssl rand -base64 32` 或 ESPHome 密钥生成器生成。**必须是有效的 base64**，否则验证会失败并提示*“密钥格式无效，请检查是否使用了 base64。”*添加 ESPHome 集成时，Home Assistant 会要求输入此密钥 |
| `CHANGE_ME_OTA_PASSWORD` | `ota.password` | 用于日后无线更新的任意密码 |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/wifi_and_other.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

您可能还需要更改以下设置：

| 设置 | 默认值 | 说明 |
| --- | --- | --- |
| `name` / `friendly_name`（位于 `substitutions:` 中） | `respeaker-44mm` / `reSpeaker 44mm` | 为每个额外的扬声器设置唯一名称（例如 `respeaker-44mm-2`、`reSpeaker 44mm Kitchen`） |
| `static_pairing_code` | `48293176` | 仅适用于 HA + VA + MA 固件——用于 Music Assistant 可选验证配对的 8 位代码；每台设备使用不同的代码 |
| `volume_max` | `85%` | 如果扬声器在高音量下出现失真，请调低此值 |
| `sample_rate` | `"48000"` | 对于 48 kHz I2S 固件，保持 48 kHz |

:::note
组合版 HA + VA + MA 固件还包含 **Okay Nabu** 唤醒词和语音助手。Music Assistant 播放器提供程序（Sendspin）内置于 Music Assistant 中，可与语音功能同时运行；助手说话时，音乐音量会自动降低。仅含 HA + VA 的固件没有 Sendspin 服务器，因此扬声器不会出现在 Music Assistant 中。
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="ha-va" label="仅 HA + VA" default>

```yaml
# =============================================================================
# reSpeaker XVF3800 44 mm + XIAO ESP32-S3 Plus
# Home Assistant + Voice Assistant (no Music Assistant / Sendspin)
#
# Audio path
#   HA Assist / TTS / announcements -> media_player speaker_source -> mixer
#     -> resampler -> i2s_audio (secondary / slave) -> XVF3800 -> AIC3104
#     -> LM48511 -> speaker
#
# Voice
#   XVF3800 mic (I2S DIN) -> resampler -> micro_wake_word ("Okay Nabu")
#     -> voice_assistant -> Home Assistant Assist pipeline
#
# LED ring (24 x WS2812, driven by the XVF3800 over I2C)
#   idle / playing -> dim blue breathing / solid green
#   voice phases   -> listening cyan, thinking amber, speaking green, error red
#
# Requirements
#   ESPHome            >= 2026.11
#   Board firmware      Seeed I2S build (XVF3800 drives BCLK/LRCLK/MCLK)
#                       xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
#
# Variant: HA + VA only. Single-file build for the Home Assistant ESPHome
# Device Builder add-on on a Raspberry Pi (or any host with GitHub access).
# Components and wake chime are downloaded at compile time; no local
# components/ or sounds/ folder is required. Replace the CHANGE_ME / YOUR_*
# placeholders first. For Music Assistant over Sendspin use
# respk44-ha-va-ma-pi.yaml instead.
# =============================================================================

substitutions:
  name: respeaker-44mm
  friendly_name: reSpeaker 44mm
  log_level: INFO
  sample_rate: "48000"
  # formatBCE components (aic3104 codec + respeaker_xvf3800 control).
  # Components only: the repository's DSP DFU binary is NOT used here, it is a
  # 12-LED / 66 mm build. The 44 mm keeps Seeed's own I2S firmware.
  respeaker_ref: "2026.12.0"

esphome:
  name: ${name}
  friendly_name: ${friendly_name}
  min_version: "2026.11.0"
  project:
    name: seeed.respeaker-44mm-voice-assistant
    version: "1.0.0"
  on_boot:
    # Let the XVF3800 finish its own boot animation before taking the ring over
    - priority: -100
      then:
        - delay: 3s
        # The 44 mm I2S firmware powers up with I2S_INPUT_PACKED = 1, so the
        # XVF3800 expects a packed stream and turns plain 32-bit I2S samples
        # into noise. Force unpacked (0) once the DSP is up.
        - script.execute: xvf_i2s_unpacked
        - script.execute: led_apply

esp32:
  board: seeed_xiao_esp32_s3_plus    # XIAO ESP32-S3 Plus = ESP32-S3R8, 16 MB flash
  variant: esp32s3
  cpu_frequency: 240MHz
  flash_size: 16MB                   # Plus = 16 MB flash. Plain XIAO ESP32-S3 = 8MB
  framework:
    type: esp-idf
    version: recommended
    sdkconfig_options:
      CONFIG_ESP32S3_DATA_CACHE_64KB: "y"
      CONFIG_ESP32S3_DATA_CACHE_LINE_64B: "y"
      CONFIG_ESP32S3_INSTRUCTION_CACHE_32KB: "y"
      # Keep code/rodata in PSRAM so flash writes (OTA) do not stall audio
      CONFIG_SPIRAM_RODATA: "y"
      CONFIG_SPIRAM_FETCH_INSTRUCTIONS: "y"
      CONFIG_BT_ALLOCATION_FROM_SPIRAM_FIRST: "y"
      CONFIG_BT_BLE_DYNAMIC_ENV_MEMORY: "y"
      CONFIG_MBEDTLS_EXTERNAL_MEM_ALLOC: "y"
    advanced:
      flash_chip: gd                 # XIAO uses GigaDevice flash; saves IRAM

psram:
  mode: octal                        # 8 MB octal PSRAM on the S3R8
  speed: 80MHz
  ignore_not_found: false

logger:
  level: ${log_level}
  logs:
    sensor: WARN
    i2s_audio: WARN
    respeaker_xvf3800: INFO

api:
  encryption:
    key: "CHANGE_ME_BASE64_API_KEY"   # 32 random bytes, base64. HA asks for this when you add the ESPHome integration

ota:
  - platform: esphome
    password: "CHANGE_ME_OTA_PASSWORD"

wifi:
  ssid: "YOUR_WIFI_SSID"              # must be a 2.4 GHz network
  password: "YOUR_WIFI_PASSWORD"
  power_save_mode: none              # required for glitch-free audio
  reboot_timeout: 10min
  ap:                                # fallback hotspot for recovery
    ssid: "${friendly_name} Fallback Hotspot"
    password: "CHANGE_ME_AP_PASSWORD" # min. 8 characters

captive_portal:

external_components:
  # Pulled from GitHub, pinned to the same ref as the vendored copy (GPL-3.0).
  # ESPHome clones this into .esphome/external_components on the first build,
  # so only this one YAML has to exist on the Home Assistant / Raspberry Pi host.
  - source: github://formatBCE/Respeaker-ESPHome-integration@${respeaker_ref}
    components: [aic3104, respeaker_xvf3800]
    refresh: never

# -----------------------------------------------------------------------------
# I2C: XVF3800 (0x2C) and AIC3104 (0x18) share the bus. `scan: true` prints
# both addresses at boot, use that to confirm the board revision.
# -----------------------------------------------------------------------------
i2c:
  - id: internal_i2c
    sda: GPIO5                       # XIAO D4
    scl: GPIO6                       # XIAO D5
    scan: true
    frequency: 400kHz

# -----------------------------------------------------------------------------
# I2S: the XVF3800 drives all clocks, the ESP32 is the slave (secondary).
# MCLK (GPIO9 / D10) is generated by the XVF3800, the slave does not use it.
# -----------------------------------------------------------------------------
i2s_audio:
  - id: i2s_bus
    full_duplex: true                # playback (DOUT) + record (DIN) share the clocks
    i2s_lrclk_pin: GPIO7             # XIAO D8  - I2S_LRCK
    i2s_bclk_pin: GPIO8              # XIAO D9  - I2S_BCLK

# -----------------------------------------------------------------------------
# Microphones: the XVF3800 sends the processed 2-channel array audio on GPIO43
# at ${sample_rate}. Channel 0 = Conference/comms (STT), channel 1 = ASR
# (wake word). Resampled to 16 kHz for micro_wake_word and voice_assistant.
# -----------------------------------------------------------------------------
microphone:
  - platform: i2s_audio
    id: i2s_mics_raw
    i2s_din_pin: GPIO43              # XIAO D6 - I2S_DATA1 (record into ESP32)
    adc_type: external
    pdm: false
    sample_rate: ${sample_rate}
    bits_per_sample: 32bit
    i2s_mode: secondary
    i2s_audio_id: i2s_bus
    channel: stereo
  - platform: resampler
    id: i2s_mics
    microphone:
      microphone: i2s_mics_raw
      channels: [0, 1]
    sample_rate: 16000

audio_dac:
  - platform: aic3104
    id: aic3104_dac
    i2c_id: internal_i2c
    # address: 0x18                  # default

speaker:
  # Hardware output: 32-bit slots at 48 kHz, as the 44 mm I2S firmware expects
  - platform: i2s_audio
    id: hw_speaker
    i2s_audio_id: i2s_bus
    i2s_dout_pin: GPIO44             # XIAO D7 - I2S_DATA0 (playback into XVF3800)
    dac_type: external
    i2s_mode: secondary
    sample_rate: ${sample_rate}
    bits_per_sample: 32bit
    channel: stereo
    timeout: never
    buffer_duration: 120ms
    audio_dac: aic3104_dac

  # Media + announcements summed into the one hardware output
  - platform: mixer
    id: output_mixer
    output_speaker: hw_speaker
    num_channels: 2
    task_stack_in_psram: true
    source_speakers:
      - id: media_mixer_in
        timeout: never
      - id: announcement_mixer_in
        timeout: never

  # The mixer needs matching sample rates, so each pipeline gets a resampler
  - platform: resampler
    id: media_resampler
    output_speaker: media_mixer_in
    sample_rate: ${sample_rate}
    bits_per_sample: 16
  - platform: resampler
    id: announcement_resampler
    output_speaker: announcement_mixer_in
    sample_rate: ${sample_rate}
    bits_per_sample: 16

# Wake chime embedded in the firmware (played as an announcement, like the
# formatBCE voice satellite). Source: Home Assistant Voice PE sounds, CC BY 4.0
# — see sounds/LICENSE.md. Fetched from the web at compile time so that no
# local sounds/ folder is needed on the Home Assistant / Raspberry Pi host.
audio_file:
  - id: wake_word_triggered_sound
    file: "https://raw.githubusercontent.com/esphome/home-assistant-voice-pe/dev/sounds/wake_word_triggered.flac"

switch:
  - platform: template
    id: wake_sound
    name: Wake sound
    icon: "mdi:bullhorn"
    entity_category: config
    optimistic: true
    restore_mode: RESTORE_DEFAULT_ON

media_source:
  - platform: audio_file
    id: audio_file_announcement_source
  - platform: audio_http
    id: http_media_source
    buffer_size: 500000
  - platform: audio_http
    id: http_announcement_source
    buffer_size: 250000

media_player:
  - platform: speaker_source
    id: main_player
    name: ${friendly_name}
    media_pipeline:
      speaker: media_resampler
      format: FLAC                   # least CPU-heavy codec
      sample_rate: ${sample_rate}
      num_channels: 2
      sources: [http_media_source]
    announcement_pipeline:
      speaker: announcement_resampler
      format: FLAC
      sample_rate: ${sample_rate}
      num_channels: 1                # mono is enough for TTS
      sources: [audio_file_announcement_source, http_announcement_source]
    volume_increment: 2%
    volume_initial: 60%
    volume_min: 40%                  # keep the LM48511 below clipping
    volume_max: 85%
    on_announcement:
      - mixer_speaker.apply_ducking:
          id: media_mixer_in
          decibel_reduction: 25
          duration: 0.2s
    on_state:
      # Release the ducking once the announcement / voice assistant is over
      - if:
          condition:
            and:
              - not:
                  media_player.is_announcing: main_player
              - not:
                  voice_assistant.is_running:
          then:
            - mixer_speaker.apply_ducking:
                id: media_mixer_in
                decibel_reduction: 0
                duration: 0.5s
      - if:
          condition:
            or:
              - media_player.is_playing: main_player
              - media_player.is_announcing: main_player
          then:
            - lambda: id(led_playing) = true;
          else:
            - lambda: id(led_playing) = false;
      - script.execute: led_apply
    on_volume:
      - lambda: |-
          id(led_level) = (int) (30 + x * 200);   // 30..230
      - script.execute: led_apply

# -----------------------------------------------------------------------------
# Voice assistant: on-device wake word (microWakeWord) + Home Assistant Assist
#   mic channel 1 (ASR)   -> micro_wake_word  ("Okay Nabu")
#   mic channel 0 (comms) -> voice_assistant -> HA Assist (STT / conversation / TTS)
#   TTS plays as an announcement on main_player (same speaker path as music)
# -----------------------------------------------------------------------------
micro_wake_word:
  id: mww
  microphone:
    microphone: i2s_mics
    channels: 1
    gain_factor: 1                   # XVF3800 already does AGC
  stop_after_detection: false
  models:
    - model: okay_nabu
      id: okay_nabu
  on_wake_word_detected:
    - if:
        condition:
          switch.is_off: mic_mute
        then:
          - if:
              condition:
                switch.is_on: wake_sound
              then:
                - script.execute:
                    id: play_sound
                    priority: true
                    sound_file: "wake_word_triggered_sound"
                - delay: 300ms
          - voice_assistant.start:
              wake_word: !lambda return wake_word;
        else:
          - logger.log:
              level: INFO
              format: "Wake word ignored: microphone is muted"

voice_assistant:
  id: va
  microphone:
    microphone: i2s_mics
    channels: 0
  media_player: main_player
  micro_wake_word: mww
  use_wake_word: false               # wake word is detected locally
  noise_suppression_level: 0         # XVF3800 already does NS / AEC
  auto_gain: 0 dbfs
  volume_multiplier: 1
  on_client_connected:
    - micro_wake_word.start:
  on_start:
    - mixer_speaker.apply_ducking:
        id: media_mixer_in
        decibel_reduction: 25
        duration: 0.2s
  on_listening:
    - lambda: id(va_phase) = 1;
    - script.execute: led_apply
  on_stt_vad_start:
    - lambda: id(va_phase) = 1;
    - script.execute: led_apply
  on_stt_vad_end:
    - lambda: id(va_phase) = 2;
    - script.execute: led_apply
  on_tts_start:
    - lambda: id(va_phase) = 3;
    - script.execute: led_apply
  on_error:
    - lambda: |-
        ESP_LOGW("va", "Voice assistant error: %s", code.c_str());
        id(va_phase) = 4;
    - script.execute: led_apply
  on_end:
    - wait_until:
        not:
          voice_assistant.is_running:
    - mixer_speaker.apply_ducking:
        id: media_mixer_in
        decibel_reduction: 0
        duration: 0.5s
    - lambda: id(va_phase) = 0;
    - script.execute: led_apply

interval:
  # micro_wake_word stops after an inference/allocation error; restart it
  - interval: 10s
    then:
      - if:
          condition:
            and:
              - voice_assistant.connected:
              - not:
                  micro_wake_word.is_running:
          then:
            - logger.log:
                level: WARN
                format: "Wake word detection stopped, restarting it"
            - micro_wake_word.start:

# -----------------------------------------------------------------------------
# XVF3800 control over the shared I2C bus
#   mute_switch  -> GPO X0D30 (mutes the microphones, lights the red LED)
#   dfu_version  -> DSP firmware version
# The mute BUTTON read (IO_CONFIG servicer) is not exposed by the 44 mm
# firmware, so it is not configured here.
# -----------------------------------------------------------------------------
respeaker_xvf3800:
  id: respeaker
  address: 0x2C
  mute_switch:
    id: mic_mute
    name: Microphone mute
    update_interval: 2s
  dfu_version:
    name: DSP firmware
    update_interval: 120s

button:
  - platform: restart
    name: Restart
  - platform: safe_mode
    name: Safe mode
  - platform: template
    name: Fix I2S input packing
    entity_category: config
    icon: "mdi:waveform"
    on_press:
      - script.execute: xvf_i2s_unpacked

# -----------------------------------------------------------------------------
# LED ring: 24 x WS2812, driven by the XVF3800 through the GPO servicer (resid 20)
#   20/1  GPO write     pin 33 = LED power rail
#   20/12 LED effect    0 off, 1 breathing, 2 rainbow, 3 solid, 4 DoA, 5 ring
#   20/13 LED brightness 0-255
#   20/16 LED colour    B, G, R, 0x00 (little endian)
# Note: setting a colour replaces the DSP's own DoA animation until reboot.
# -----------------------------------------------------------------------------
globals:
  - id: led_playing
    type: bool
    restore_value: no
    initial_value: "false"
  - id: led_level                     # 0-255, follows the media player volume
    type: int
    restore_value: no
    initial_value: "110"
  - id: va_phase                      # 0 idle, 1 listening, 2 thinking, 3 speaking, 4 error
    type: int
    restore_value: no
    initial_value: "0"

script:
  # Play an embedded audio_file as an announcement on main_player
  # (used for the wake chime; same approach as formatBCE's play_sound).
  - id: play_sound
    mode: restart
    parameters:
      priority: bool
      sound_file: string
    then:
      - if:
          condition:
            lambda: return priority;
          then:
            - media_player.stop:
                id: main_player
                announcement: true
      - lambda: |-
          if ((id(main_player).state != media_player::MediaPlayerState::MEDIA_PLAYER_STATE_ANNOUNCING) || priority) {
            id(main_player)
              ->make_call()
              .set_media_url("audio-file://" + sound_file)
              .set_announcement(true)
              .perform();
          }

  # XVF3800 Audio Manager (ResID 35), CmdID 10 = I2S_INPUT_PACKED (uint8).
  # 1 = the DSP expects packed, LSB-marked I2S input; the ESP32 sends plain
  # 32-bit stereo slots, so 1 turns music into noise. The DSP resets this
  # parameter on power-up, so it is written again on every boot.
  - id: xvf_i2s_unpacked
    mode: restart
    then:
      - lambda: |-
          uint8_t unpacked[] = {35, 10, 1, 0};
          if (id(internal_i2c).write(0x2C, unpacked, sizeof(unpacked)) == i2c::ERROR_OK) {
            ESP_LOGI("xvf_i2s", "I2S_INPUT_PACKED set to 0");
          } else {
            ESP_LOGW("xvf_i2s", "Failed to set I2S_INPUT_PACKED=0");
          }
      - delay: 1s
      - lambda: |-
          // Read with retries: the DSP answers CTRL_WAIT (64) while busy.
          auto rd = [](uint8_t resid, uint8_t cmd, uint8_t n, uint8_t *out) -> uint8_t {
            uint8_t req[3] = {resid, (uint8_t) (cmd | 0x80), (uint8_t) (n + 1)};
            uint8_t buf[64];
            for (int i = 0; i < 10; i++) {
              memset(buf, 0, sizeof(buf));
              if (id(internal_i2c).write_readv(0x2C, req, sizeof(req), buf, n + 1) == i2c::ERROR_OK && buf[0] == 0) {
                memcpy(out, &buf[1], n);
                return 0;
              }
              delay(20);
            }
            memcpy(out, &buf[1], n);
            return buf[0] == 0 ? 0xFF : buf[0];
          };
          uint8_t packed = 0xFF, op[2] = {0, 0}, inactive = 0xFF, far_dsp = 0xFF, dac_dsp = 0xFF;
          uint8_t s1 = rd(35, 10, 1, &packed);
          uint8_t s2 = rd(35, 13, 2, op);
          uint8_t s3 = rd(35, 24, 1, &inactive);
          uint8_t s4 = rd(35, 25, 1, &far_dsp);
          uint8_t s5 = rd(35, 27, 1, &dac_dsp);
          ESP_LOGI("xvf_i2s", "in_packed=%u(st%u) out_packed=%u/%u(st%u) i2s_inactive=%u(st%u) far_dsp=%u(st%u) dac_dsp=%u(st%u)",
                   packed, s1, op[0], op[1], s2, inactive, s3, far_dsp, s4, dac_dsp, s5);
          char msg[51] = {0};
          uint8_t sm = rd(48, 1, 50, (uint8_t *) msg);
          ESP_LOGI("xvf_i2s", "BLD_MSG(st%u)='%.50s'", sm, msg);
          char host[31] = {0};
          uint8_t sh = rd(48, 2, 30, (uint8_t *) host);
          ESP_LOGI("xvf_i2s", "BLD_HOST(st%u)='%.30s'", sh, host);
          char hash[41] = {0};
          uint8_t sr = rd(48, 3, 40, (uint8_t *) hash);
          ESP_LOGI("xvf_i2s", "BLD_HASH(st%u)='%.40s'", sr, hash);
      - delay: 5s
      - lambda: |-
          // Re-check after the XVF3800's own late boot init (it configures the
          // codec about 5 s after power-up); re-apply if it defaulted back.
          uint8_t req[] = {35, (uint8_t) (10 | 0x80), 2};
          uint8_t resp[2] = {0, 0};
          for (int i = 0; i < 10; i++) {
            if (id(internal_i2c).write_readv(0x2C, req, sizeof(req), resp, sizeof(resp)) == i2c::ERROR_OK && resp[0] == 0) break;
            delay(20);
          }
          ESP_LOGI("xvf_i2s", "I2S_INPUT_PACKED late check: %u (status %u)", resp[1], resp[0]);
          if (resp[0] == 0 && resp[1] != 0) {
            uint8_t unpacked[] = {35, 10, 1, 0};
            id(internal_i2c).write(0x2C, unpacked, sizeof(unpacked));
            ESP_LOGI("xvf_i2s", "I2S_INPUT_PACKED had defaulted, set to 0 again");
          }

  - id: led_apply
    mode: restart
    then:
      - lambda: |-
          const int va = id(va_phase);
          const bool playing = id(led_playing);
          uint32_t color;
          uint8_t effect;                 // 1 breathing, 3 solid
          uint8_t level;
          if (va == 1) {                  // listening
            color = 0x00BFFF; effect = 3; level = 170;
          } else if (va == 2) {           // thinking
            color = 0xFFAB00; effect = 1; level = 150;
          } else if (va == 3) {           // speaking (TTS)
            color = 0x00C853; effect = 3; level = 200;
          } else if (va == 4) {           // error
            color = 0xFF1744; effect = 1; level = 180;
          } else if (playing) {           // music
            color = 0x00C853; effect = 3; level = (uint8_t) id(led_level);
          } else {                        // idle
            color = 0x0B2E4F; effect = 1; level = 40;
          }
          uint8_t rail[] = {20, 1, 2, 33, 1};
          uint8_t eff[]  = {20, 12, 1, effect};
          uint8_t bri[]  = {20, 13, 1, level};
          uint8_t col[]  = {20, 16, 4, (uint8_t) (color & 0xFF),
                            (uint8_t) ((color >> 8) & 0xFF),
                            (uint8_t) ((color >> 16) & 0xFF), 0x00};
          id(internal_i2c).write(0x2C, rail, sizeof(rail));
          id(internal_i2c).write(0x2C, eff,  sizeof(eff));
          id(internal_i2c).write(0x2C, bri,  sizeof(bri));
          id(internal_i2c).write(0x2C, col,  sizeof(col));
```

</TabItem>
<TabItem value="ha-va-ma" label="HA + VA + MA (Sendspin)">

```yaml
# =============================================================================
# reSpeaker XVF3800 44 mm + XIAO ESP32-S3 Plus
# Music Assistant / Sendspin media player (music only)
#
# Audio path
#   Sendspin (MA) -> media_player speaker_source -> mixer -> resampler
#     -> i2s_audio (secondary / slave) -> XVF3800 -> AIC3104 -> LM48511 -> speaker
#
# LED ring (24 x WS2812, driven by the XVF3800 over I2C)
#   playing -> solid green, brightness follows the media player volume
#   idle    -> breathing dim blue, fixed brightness
#
# Requirements
#   ESPHome            >= 2026.11
#   Music Assistant    >= 2.11.0b4 (Sendspin 1.0.0-rc1 server)
#   Board firmware      Seeed I2S build (XVF3800 drives BCLK/LRCLK/MCLK)
#                       xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
#
# Variant: single-file build for the Home Assistant ESPHome Device Builder
# add-on on a Raspberry Pi (or any host with GitHub access). Components and
# wake chime are downloaded at compile time; no local components/ or sounds/
# folder is required. Replace the CHANGE_ME / YOUR_* placeholders first.
# =============================================================================

substitutions:
  name: respeaker-44mm
  friendly_name: reSpeaker 44mm
  log_level: INFO
  sample_rate: "48000"
  # formatBCE components (aic3104 codec + respeaker_xvf3800 control).
  # Components only: the repository's DSP DFU binary is NOT used here, it is a
  # 12-LED / 66 mm build. The 44 mm keeps Seeed's own I2S firmware.
  respeaker_ref: "2026.12.0"

esphome:
  name: ${name}
  friendly_name: ${friendly_name}
  min_version: "2026.11.0"
  project:
    name: seeed.respeaker-44mm-sendspin
    version: "1.0.0"
  on_boot:
    # Let the XVF3800 finish its own boot animation before taking the ring over
    - priority: -100
      then:
        - delay: 3s
        # The 44 mm I2S firmware powers up with I2S_INPUT_PACKED = 1, so the
        # XVF3800 expects a packed stream and turns plain 32-bit I2S samples
        # into noise. Force unpacked (0) once the DSP is up.
        - script.execute: xvf_i2s_unpacked
        - script.execute: led_apply

esp32:
  board: seeed_xiao_esp32_s3_plus    # XIAO ESP32-S3 Plus = ESP32-S3R8, 16 MB flash
  variant: esp32s3
  cpu_frequency: 240MHz
  flash_size: 16MB                   # Plus = 16 MB flash. Plain XIAO ESP32-S3 = 8MB
  framework:
    type: esp-idf
    version: recommended
    sdkconfig_options:
      CONFIG_ESP32S3_DATA_CACHE_64KB: "y"
      CONFIG_ESP32S3_DATA_CACHE_LINE_64B: "y"
      CONFIG_ESP32S3_INSTRUCTION_CACHE_32KB: "y"
      # Keep code/rodata in PSRAM so flash writes (OTA) do not stall audio
      CONFIG_SPIRAM_RODATA: "y"
      CONFIG_SPIRAM_FETCH_INSTRUCTIONS: "y"
      CONFIG_BT_ALLOCATION_FROM_SPIRAM_FIRST: "y"
      CONFIG_BT_BLE_DYNAMIC_ENV_MEMORY: "y"
      CONFIG_MBEDTLS_EXTERNAL_MEM_ALLOC: "y"
    advanced:
      flash_chip: gd                 # XIAO uses GigaDevice flash; saves IRAM

psram:
  mode: octal                        # 8 MB octal PSRAM on the S3R8
  speed: 80MHz
  ignore_not_found: false

logger:
  level: ${log_level}
  logs:
    sensor: WARN
    i2s_audio: WARN
    respeaker_xvf3800: INFO
    sendspin: INFO

api:
  encryption:
    key: "CHANGE_ME_BASE64_API_KEY"   # 32 random bytes, base64. HA asks for this when you add the ESPHome integration

ota:
  - platform: esphome
    password: "CHANGE_ME_OTA_PASSWORD"

wifi:
  ssid: "YOUR_WIFI_SSID"              # must be a 2.4 GHz network
  password: "YOUR_WIFI_PASSWORD"
  power_save_mode: none              # required for glitch-free Sendspin
  reboot_timeout: 10min
  ap:                                # fallback hotspot for recovery
    ssid: "${friendly_name} Fallback Hotspot"
    password: "CHANGE_ME_AP_PASSWORD" # min. 8 characters

captive_portal:

external_components:
  # Pulled from GitHub, pinned to the same ref as the vendored copy (GPL-3.0).
  # ESPHome clones this into .esphome/external_components on the first build,
  # so only this one YAML has to exist on the Home Assistant / Raspberry Pi host.
  - source: github://formatBCE/Respeaker-ESPHome-integration@${respeaker_ref}
    components: [aic3104, respeaker_xvf3800]
    refresh: never

# -----------------------------------------------------------------------------
# I2C: XVF3800 (0x2C) and AIC3104 (0x18) share the bus. `scan: true` prints
# both addresses at boot, use that to confirm the board revision.
# -----------------------------------------------------------------------------
i2c:
  - id: internal_i2c
    sda: GPIO5                       # XIAO D4
    scl: GPIO6                       # XIAO D5
    scan: true
    frequency: 400kHz

# -----------------------------------------------------------------------------
# I2S: the XVF3800 drives all clocks, the ESP32 is the slave (secondary).
# MCLK (GPIO9 / D10) is generated by the XVF3800, the slave does not use it.
# -----------------------------------------------------------------------------
i2s_audio:
  - id: i2s_bus
    full_duplex: true                # playback (DOUT) + record (DIN) share the clocks
    i2s_lrclk_pin: GPIO7             # XIAO D8  - I2S_LRCK
    i2s_bclk_pin: GPIO8              # XIAO D9  - I2S_BCLK

# -----------------------------------------------------------------------------
# Microphones: the XVF3800 sends the processed 2-channel array audio on GPIO43
# at ${sample_rate}. Channel 0 = Conference/comms (STT), channel 1 = ASR
# (wake word). Resampled to 16 kHz for micro_wake_word and voice_assistant.
# -----------------------------------------------------------------------------
microphone:
  - platform: i2s_audio
    id: i2s_mics_raw
    i2s_din_pin: GPIO43              # XIAO D6 - I2S_DATA1 (record into ESP32)
    adc_type: external
    pdm: false
    sample_rate: ${sample_rate}
    bits_per_sample: 32bit
    i2s_mode: secondary
    i2s_audio_id: i2s_bus
    channel: stereo
  - platform: resampler
    id: i2s_mics
    microphone:
      microphone: i2s_mics_raw
      channels: [0, 1]
    sample_rate: 16000

audio_dac:
  - platform: aic3104
    id: aic3104_dac
    i2c_id: internal_i2c
    # address: 0x18                  # default

speaker:
  # Hardware output: 32-bit slots at 48 kHz, as the 44 mm I2S firmware expects
  - platform: i2s_audio
    id: hw_speaker
    i2s_audio_id: i2s_bus
    i2s_dout_pin: GPIO44             # XIAO D7 - I2S_DATA0 (playback into XVF3800)
    dac_type: external
    i2s_mode: secondary
    sample_rate: ${sample_rate}
    bits_per_sample: 32bit
    channel: stereo
    timeout: never
    buffer_duration: 120ms
    audio_dac: aic3104_dac

  # Media + announcements summed into the one hardware output
  - platform: mixer
    id: output_mixer
    output_speaker: hw_speaker
    num_channels: 2
    task_stack_in_psram: true
    source_speakers:
      - id: media_mixer_in
        timeout: never
      - id: announcement_mixer_in
        timeout: never

  # The mixer needs matching sample rates, so each pipeline gets a resampler
  - platform: resampler
    id: media_resampler
    output_speaker: media_mixer_in
    sample_rate: ${sample_rate}
    bits_per_sample: 16
  - platform: resampler
    id: announcement_resampler
    output_speaker: announcement_mixer_in
    sample_rate: ${sample_rate}
    bits_per_sample: 16

# -----------------------------------------------------------------------------
# Sendspin: Music Assistant's own synchronised audio protocol
# -----------------------------------------------------------------------------
sendspin:
  id: sendspin_hub
  task_stack_in_psram: true
  manufacturer: Seeed Studio
  model: reSpeaker XVF3800 44 mm
  # Pairing is optional: unpaired access is on by default, so MA can play
  # immediately. To get a verified pairing, enter this code in MA and press
  # "Confirm Sendspin pairing" on the device within 5 minutes.
  static_pairing_code: "48293176"

# Wake chime embedded in the firmware (played as an announcement, like the
# formatBCE voice satellite). Source: Home Assistant Voice PE sounds, CC BY 4.0
# — see sounds/LICENSE.md. Fetched from the web at compile time so that no
# local sounds/ folder is needed on the Home Assistant / Raspberry Pi host.
audio_file:
  - id: wake_word_triggered_sound
    file: "https://raw.githubusercontent.com/esphome/home-assistant-voice-pe/dev/sounds/wake_word_triggered.flac"

switch:
  - platform: template
    id: wake_sound
    name: Wake sound
    icon: "mdi:bullhorn"
    entity_category: config
    optimistic: true
    restore_mode: RESTORE_DEFAULT_ON

media_source:
  - platform: audio_file
    id: audio_file_announcement_source
  - platform: sendspin
    id: sendspin_source
    sample_rate: ${sample_rate}
    bits_per_sample: 16
    buffer_size: 500000
    decode_memory: psram
    task_stack_in_psram: false
  - platform: audio_http
    id: http_media_source
    buffer_size: 500000
  - platform: audio_http
    id: http_announcement_source
    buffer_size: 250000

media_player:
  # Group entity for multi-room / MA group addressing
  - platform: sendspin
    id: sendspin_group_player

  - platform: speaker_source
    id: main_player
    name: ${friendly_name}
    media_pipeline:
      speaker: media_resampler
      format: FLAC                   # least CPU-heavy codec
      sample_rate: ${sample_rate}
      num_channels: 2
      sources: [sendspin_source, http_media_source]
    announcement_pipeline:
      speaker: announcement_resampler
      format: FLAC
      sample_rate: ${sample_rate}
      num_channels: 1                # mono is enough for TTS
      sources: [audio_file_announcement_source, http_announcement_source]
    volume_increment: 2%
    volume_initial: 60%
    volume_min: 40%                  # keep the LM48511 below clipping
    volume_max: 85%
    on_announcement:
      - mixer_speaker.apply_ducking:
          id: media_mixer_in
          decibel_reduction: 25
          duration: 0.2s
    on_state:
      # Release the ducking once the announcement / voice assistant is over
      - if:
          condition:
            and:
              - not:
                  media_player.is_announcing: main_player
              - not:
                  voice_assistant.is_running:
          then:
            - mixer_speaker.apply_ducking:
                id: media_mixer_in
                decibel_reduction: 0
                duration: 0.5s
      - if:
          condition:
            or:
              - media_player.is_playing: main_player
              - media_player.is_announcing: main_player
          then:
            - lambda: id(led_playing) = true;
          else:
            - lambda: id(led_playing) = false;
      - script.execute: led_apply
    on_volume:
      - lambda: |-
          id(led_level) = (int) (30 + x * 200);   // 30..230
      - script.execute: led_apply

# -----------------------------------------------------------------------------
# Voice assistant: on-device wake word (microWakeWord) + Home Assistant Assist
#   mic channel 1 (ASR)   -> micro_wake_word  ("Okay Nabu")
#   mic channel 0 (comms) -> voice_assistant -> HA Assist (STT / conversation / TTS)
#   TTS plays as an announcement on main_player (same speaker path as music)
# -----------------------------------------------------------------------------
micro_wake_word:
  id: mww
  microphone:
    microphone: i2s_mics
    channels: 1
    gain_factor: 1                   # XVF3800 already does AGC
  stop_after_detection: false
  models:
    - model: okay_nabu
      id: okay_nabu
  on_wake_word_detected:
    - if:
        condition:
          switch.is_off: mic_mute
        then:
          - if:
              condition:
                switch.is_on: wake_sound
              then:
                - script.execute:
                    id: play_sound
                    priority: true
                    sound_file: "wake_word_triggered_sound"
                - delay: 300ms
          - voice_assistant.start:
              wake_word: !lambda return wake_word;
        else:
          - logger.log:
              level: INFO
              format: "Wake word ignored: microphone is muted"

voice_assistant:
  id: va
  microphone:
    microphone: i2s_mics
    channels: 0
  media_player: main_player
  micro_wake_word: mww
  use_wake_word: false               # wake word is detected locally
  noise_suppression_level: 0         # XVF3800 already does NS / AEC
  auto_gain: 0 dbfs
  volume_multiplier: 1
  on_client_connected:
    - micro_wake_word.start:
  on_start:
    - mixer_speaker.apply_ducking:
        id: media_mixer_in
        decibel_reduction: 25
        duration: 0.2s
  on_listening:
    - lambda: id(va_phase) = 1;
    - script.execute: led_apply
  on_stt_vad_start:
    - lambda: id(va_phase) = 1;
    - script.execute: led_apply
  on_stt_vad_end:
    - lambda: id(va_phase) = 2;
    - script.execute: led_apply
  on_tts_start:
    - lambda: id(va_phase) = 3;
    - script.execute: led_apply
  on_error:
    - lambda: |-
        ESP_LOGW("va", "Voice assistant error: %s", code.c_str());
        id(va_phase) = 4;
    - script.execute: led_apply
  on_end:
    - wait_until:
        not:
          voice_assistant.is_running:
    - mixer_speaker.apply_ducking:
        id: media_mixer_in
        decibel_reduction: 0
        duration: 0.5s
    - lambda: id(va_phase) = 0;
    - script.execute: led_apply

interval:
  # micro_wake_word stops after an inference/allocation error; restart it
  - interval: 10s
    then:
      - if:
          condition:
            and:
              - voice_assistant.connected:
              - not:
                  micro_wake_word.is_running:
          then:
            - logger.log:
                level: WARN
                format: "Wake word detection stopped, restarting it"
            - micro_wake_word.start:

# -----------------------------------------------------------------------------
# XVF3800 control over the shared I2C bus
#   mute_switch  -> GPO X0D30 (mutes the microphones, lights the red LED)
#   dfu_version  -> DSP firmware version
# The mute BUTTON read (IO_CONFIG servicer) is not exposed by the 44 mm
# firmware, so it is not configured here.
# -----------------------------------------------------------------------------
respeaker_xvf3800:
  id: respeaker
  address: 0x2C
  mute_switch:
    id: mic_mute
    name: Microphone mute
    update_interval: 2s
  dfu_version:
    name: DSP firmware
    update_interval: 120s

button:
  - platform: restart
    name: Restart
  - platform: safe_mode
    name: Safe mode
  - platform: template
    name: Confirm Sendspin pairing
    entity_category: config
    icon: "mdi:link-variant"
    on_press:
      - sendspin.confirm_pairing_window:
  - platform: template
    name: Fix I2S input packing
    entity_category: config
    icon: "mdi:waveform"
    on_press:
      - script.execute: xvf_i2s_unpacked

# -----------------------------------------------------------------------------
# LED ring: 24 x WS2812, driven by the XVF3800 through the GPO servicer (resid 20)
#   20/1  GPO write     pin 33 = LED power rail
#   20/12 LED effect    0 off, 1 breathing, 2 rainbow, 3 solid, 4 DoA, 5 ring
#   20/13 LED brightness 0-255
#   20/16 LED colour    B, G, R, 0x00 (little endian)
# Note: setting a colour replaces the DSP's own DoA animation until reboot.
# -----------------------------------------------------------------------------
globals:
  - id: led_playing
    type: bool
    restore_value: no
    initial_value: "false"
  - id: led_level                     # 0-255, follows the media player volume
    type: int
    restore_value: no
    initial_value: "110"
  - id: va_phase                      # 0 idle, 1 listening, 2 thinking, 3 speaking, 4 error
    type: int
    restore_value: no
    initial_value: "0"

script:
  # Play an embedded audio_file as an announcement on main_player
  # (used for the wake chime; same approach as formatBCE's play_sound).
  - id: play_sound
    mode: restart
    parameters:
      priority: bool
      sound_file: string
    then:
      - if:
          condition:
            lambda: return priority;
          then:
            - media_player.stop:
                id: main_player
                announcement: true
      - lambda: |-
          if ((id(main_player).state != media_player::MediaPlayerState::MEDIA_PLAYER_STATE_ANNOUNCING) || priority) {
            id(main_player)
              ->make_call()
              .set_media_url("audio-file://" + sound_file)
              .set_announcement(true)
              .perform();
          }

  # XVF3800 Audio Manager (ResID 35), CmdID 10 = I2S_INPUT_PACKED (uint8).
  # 1 = the DSP expects packed, LSB-marked I2S input; the ESP32 sends plain
  # 32-bit stereo slots, so 1 turns music into noise. The DSP resets this
  # parameter on power-up, so it is written again on every boot.
  - id: xvf_i2s_unpacked
    mode: restart
    then:
      - lambda: |-
          uint8_t unpacked[] = {35, 10, 1, 0};
          if (id(internal_i2c).write(0x2C, unpacked, sizeof(unpacked)) == i2c::ERROR_OK) {
            ESP_LOGI("xvf_i2s", "I2S_INPUT_PACKED set to 0");
          } else {
            ESP_LOGW("xvf_i2s", "Failed to set I2S_INPUT_PACKED=0");
          }
      - delay: 1s
      - lambda: |-
          // Read with retries: the DSP answers CTRL_WAIT (64) while busy.
          auto rd = [](uint8_t resid, uint8_t cmd, uint8_t n, uint8_t *out) -> uint8_t {
            uint8_t req[3] = {resid, (uint8_t) (cmd | 0x80), (uint8_t) (n + 1)};
            uint8_t buf[64];
            for (int i = 0; i < 10; i++) {
              memset(buf, 0, sizeof(buf));
              if (id(internal_i2c).write_readv(0x2C, req, sizeof(req), buf, n + 1) == i2c::ERROR_OK && buf[0] == 0) {
                memcpy(out, &buf[1], n);
                return 0;
              }
              delay(20);
            }
            memcpy(out, &buf[1], n);
            return buf[0] == 0 ? 0xFF : buf[0];
          };
          uint8_t packed = 0xFF, op[2] = {0, 0}, inactive = 0xFF, far_dsp = 0xFF, dac_dsp = 0xFF;
          uint8_t s1 = rd(35, 10, 1, &packed);
          uint8_t s2 = rd(35, 13, 2, op);
          uint8_t s3 = rd(35, 24, 1, &inactive);
          uint8_t s4 = rd(35, 25, 1, &far_dsp);
          uint8_t s5 = rd(35, 27, 1, &dac_dsp);
          ESP_LOGI("xvf_i2s", "in_packed=%u(st%u) out_packed=%u/%u(st%u) i2s_inactive=%u(st%u) far_dsp=%u(st%u) dac_dsp=%u(st%u)",
                   packed, s1, op[0], op[1], s2, inactive, s3, far_dsp, s4, dac_dsp, s5);
          char msg[51] = {0};
          uint8_t sm = rd(48, 1, 50, (uint8_t *) msg);
          ESP_LOGI("xvf_i2s", "BLD_MSG(st%u)='%.50s'", sm, msg);
          char host[31] = {0};
          uint8_t sh = rd(48, 2, 30, (uint8_t *) host);
          ESP_LOGI("xvf_i2s", "BLD_HOST(st%u)='%.30s'", sh, host);
          char hash[41] = {0};
          uint8_t sr = rd(48, 3, 40, (uint8_t *) hash);
          ESP_LOGI("xvf_i2s", "BLD_HASH(st%u)='%.40s'", sr, hash);
      - delay: 5s
      - lambda: |-
          // Re-check after the XVF3800's own late boot init (it configures the
          // codec about 5 s after power-up); re-apply if it defaulted back.
          uint8_t req[] = {35, (uint8_t) (10 | 0x80), 2};
          uint8_t resp[2] = {0, 0};
          for (int i = 0; i < 10; i++) {
            if (id(internal_i2c).write_readv(0x2C, req, sizeof(req), resp, sizeof(resp)) == i2c::ERROR_OK && resp[0] == 0) break;
            delay(20);
          }
          ESP_LOGI("xvf_i2s", "I2S_INPUT_PACKED late check: %u (status %u)", resp[1], resp[0]);
          if (resp[0] == 0 && resp[1] != 0) {
            uint8_t unpacked[] = {35, 10, 1, 0};
            id(internal_i2c).write(0x2C, unpacked, sizeof(unpacked));
            ESP_LOGI("xvf_i2s", "I2S_INPUT_PACKED had defaulted, set to 0 again");
          }

  - id: led_apply
    mode: restart
    then:
      - lambda: |-
          const int va = id(va_phase);
          const bool playing = id(led_playing);
          uint32_t color;
          uint8_t effect;                 // 1 breathing, 3 solid
          uint8_t level;
          if (va == 1) {                  // listening
            color = 0x00BFFF; effect = 3; level = 170;
          } else if (va == 2) {           // thinking
            color = 0xFFAB00; effect = 1; level = 150;
          } else if (va == 3) {           // speaking (TTS)
            color = 0x00C853; effect = 3; level = 200;
          } else if (va == 4) {           // error
            color = 0xFF1744; effect = 1; level = 180;
          } else if (playing) {           // music
            color = 0x00C853; effect = 3; level = (uint8_t) id(led_level);
          } else {                        // idle
            color = 0x0B2E4F; effect = 1; level = 40;
          }
          uint8_t rail[] = {20, 1, 2, 33, 1};
          uint8_t eff[]  = {20, 12, 1, effect};
          uint8_t bri[]  = {20, 13, 1, level};
          uint8_t col[]  = {20, 16, 4, (uint8_t) (color & 0xFF),
                            (uint8_t) ((color >> 8) & 0xFF),
                            (uint8_t) ((color >> 16) & 0xFF), 0x00};
          id(internal_i2c).write(0x2C, rail, sizeof(rail));
          id(internal_i2c).write(0x2C, eff,  sizeof(eff));
          id(internal_i2c).write(0x2C, bri,  sizeof(bri));
          id(internal_i2c).write(0x2C, col,  sizeof(col));
```

</TabItem>
</Tabs>

## 第 4 步 — 构建并下载 `.bin` 文件

1. 保存 YAML 后，在 ESPHome Device Builder 中点击 **Install**（或 **Download**）。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/download_firmware_bin.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. 选择 **Manual Download** 和 **Factory format (.bin)** — 这是用于**首次 USB 烧录**的文件。
3. 等待编译完成：
   - **首次构建**会下载约 1.5 GB 的 ESP-IDF 工具链（ESP-IDF 5.5.6）以及 GitHub 上的两个组件（`formatBCE/Respeaker-ESPHome-integration@2026.12.0`）；在 Raspberry Pi 4 上可能需要 **15–30 分钟或更长时间**。后续构建为增量构建。
   - 唤醒提示音也会在编译时从 Home Assistant Voice PE 仓库下载一次。
4. 将生成的**出厂 `.bin`** 文件下载到计算机。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/factory_image.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

如果改用命令行构建，输出文件如下：

- `firmware.factory.bin` — 用于 USB / 网页烧录（首次）
- `firmware.ota.bin` — 仅用于无线更新

:::caution
切勿通过 Wi-Fi OTA 上传出厂镜像。
:::

## 第 5 步 — 通过 USB 烧录（首次）

OTA 仅在 ESPHome 已运行时才可用，因此首次烧录必须通过 USB 进行。

**选项 A — web.esphome.io（从计算机操作）**

1. 使用 USB-C **数据线**将 **XIAO 自带的 USB-C 接口**连接到计算机。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/esp32_connect.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. 在 Google Chrome 或 Microsoft Edge 中打开 [https://web.esphome.io](https://web.esphome.io/)。
3. 点击 **Connect** 并选择开发板的串口。
4. 点击 **Install** 并选择下载的出厂 `.bin` 文件。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/bin_upload.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

5. 等待安装完成。 

**选项 B — 服务端 USB（从 Raspberry Pi 操作）**

将 XIAO 的 USB-C 接口连接到 Raspberry Pi，然后在 ESPHome Device Builder 中选择 **Install → Plug into the computer running ESPHome Device Builder**，等待烧录完成。

烧录后，开发板将以 **`respeaker-44mm.local`** 的名称连接 Wi-Fi（如有可能，请在路由器中为其预留 DHCP 地址）。

## 第 6 步 — 添加到 Home Assistant

1. 前往 **Settings → Devices & Services**。
2. **ESPHome** 应显示为发现的 `reSpeaker 44mm` 集成 — 点击 **Configure** 并提交。
3. 如果未自动发现，请点击 **Add Integration → ESPHome** 并输入：
   - 主机：`respeaker-44mm.local` 或开发板的 IP 地址
   - 加密密钥：为 `CHANGE_ME_BASE64_API_KEY` 设置的值

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/add_intergration.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

4. 设备页面现在会显示：

| 实体 | 功能 |
| --- | --- |
| **reSpeaker 44mm**（`media_player`） | 本地媒体播放器 / 播报目标 |
| **Microphone mute**（`switch`） | 将 XVF3800 麦克风静音并点亮红色 LED |
| **Wake sound**（`switch`） | 在助手开始聆听前启用唤醒提示音（HA + VA 和 HA + VA + MA 固件） |
| **DSP firmware**（`sensor`） | XVF3800 固件版本（两个 I2S 镜像均为 `1.0.0`） |
| **Restart** / **Safe mode**（`button`） | 正常重启 / 重启进入安全模式 |
| **Confirm Sendspin pairing**（`button`） | 打开持续 5 分钟的 Music Assistant 配对窗口（仅限 HA + VA + MA 固件） |
| **Fix I2S input packing**（`button`） | 向 DSP 重新发送 `I2S_INPUT_PACKED = 0` |

## 第 7 步 — 配置语音助手流水线

唤醒词 **“Okay Nabu”** 在设备上检测（microWakeWord）。Home Assistant 只需配置语音识别/助手/语音合成流水线：

1. 前往 **Settings → Voice assistants** 并点击 **Add assistant**。
2. 选择 **Conversation agent**、**Speech-to-text** 和 **Text-to-speech** 引擎。要快速入门，可使用 **Home Assistant Cloud**（Nabu Cloud，免费试用一个月），或使用 **Whisper**、**Home Assistant** / **Ollama** 和 **Piper** 等本地引擎。
3. 保存流水线，并打开 **ESPHome** 集成中 **reSpeaker 44mm** 的设备页面。为设备选择此助手流水线（也可以在那里选择 **Okay Nabu** 唤醒词变体）。
4. 说出 **“Okay Nabu”**。听到唤醒提示音后提出问题 — LED 灯环会显示状态：
   - **聆听中** → 青色常亮
   - **思考中** → 琥珀色呼吸灯
   - **说话中（TTS）** → 绿色常亮
   - **错误** → 红色呼吸灯
   - **空闲** → 暗蓝色呼吸灯；**音乐播放中** → 绿色常亮，亮度随音量变化

启用 **Microphone mute** 时麦克风处于静音状态 — 静音期间不会检测唤醒词。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/home_assistant_esphome.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

## 第 8 步 — 添加到 Music Assistant（HA + VA + MA 固件）

:::note
此步骤需要 **HA + VA + MA** 固件（`respk44-ha-va-ma-pi.yaml`）。仅含 HA + VA 的固件没有 Sendspin 服务器，因此不会出现在 Music Assistant 中。
:::

1. 安装/启用 **Music Assistant 2.11.0b4 或更高版本**并打开其界面。
2. 前往 **Settings → Players** — **Sendspin** 提供程序已内置并默认启用。几秒钟内，**reSpeaker 44mm** 应显示为 Sendspin 播放器（`respeaker-44mm-player`）。
   - **未发现设备？**打开 Sendspin 提供程序设置，在 **Manual IP addresses for discovery** 下添加开发板的 **IP 地址**。
3. 选中该播放器后，播放任意曲目。**未配对访问**开箱即用（*Connect unpaired*）。
4. **可选的验证配对：**在 Home Assistant 中按下设备上的 **Confirm Sendspin pairing**，然后在 **5 分钟**内于 Music Assistant 中输入配对码（默认为 `48293176`，或使用你的 `static_pairing_code`）。

预期表现：

- **播放中** → LED 灯环**绿色**常亮；亮度随媒体播放器音量变化。
- **空闲 / 暂停** → **暗蓝色呼吸灯**。
- **Microphone mute** 会关闭麦克风。
- 物理音量按钮（连接至 XVF3800）直接改变编解码器增益，并可继续与 Sendspin 配合使用；ESPHome 的软件音量在此基础上进行乘算，因此 `volume_max` 为 85%。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/music_assistant_interface.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>


### 多个扬声器（多房间）

单个扬声器可独立工作 — Sendspin 多房间功能为可选项。每增加一台设备，请复制 YAML 并确保以下设置各不相同：

| 设置 | 更改为 |
| --- | --- |
| `name`（主机名、实体） | `respeaker-44mm-2`、`-3`、…… |
| `friendly_name` | 例如 `reSpeaker 44mm Kitchen` |
| `static_pairing_code` | 每台设备使用不同的 8 位数字代码 |

同一局域网上的所有设备都会在 Music Assistant 中显示为独立的 Sendspin 播放器；可在那里将它们分组以实现同步播放。

## 第 9 步 — 验证首次启动（日志）

在 ESPHome Device Builder 中打开设备并查看 **Logs**（或在电脑上运行 `esphome logs`）。正常启动的日志如下：

```text
[I][i2c]                found 0x2C, 0x18
[I][respeaker_xvf3800]  DFU version: 1.0.0
[I][xvf_i2s]            I2S_INPUT_PACKED set to 0
[I][xvf_i2s]            in_packed=0(st0) ... i2s_inactive=0 ...     # 0 = I2S active
[I][xvf_i2s]            BLD_MSG(st0)='inthost-lr48-...'             # must NOT contain lr16
[I][wifi]               Connected
[I][sendspin.ws_server] Starting server on port: 8928
```

:::note
`[I][sendspin.ws_server] Starting server on port: 8928` 这一行仅出现在 HA + VA + MA 固件中。
:::

如果已在设备的 YAML 中填入真实凭据，请勿将其粘贴到公开的问题报告或 Wiki 中。在任何共享副本中都应使用上面的占位符。

## 故障排除

| 现象 | 原因 / 解决方法 |
| --- | --- |
| **噪声很大 / 音乐或 TTS 声音失真** | XVF3800 运行的是 **16 kHz** I2S 镜像（`BLD_MSG` 包含 `lr16`）或 USB 镜像 → 烧录 `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`。还要确保 `I2S_INPUT_PACKED = 0`（启动时自动设置；也可使用 **Fix I2S input packing** 按钮）。 |
| 无声音，也无错误 | 固件错误（USB 镜像没有 I2S 时钟），或 4 Ω JST / 3.5 mm 插孔未连接扬声器。检查日志中是否有 `i2s_inactive=0`。 |
| `I2S bus write failed` | 缺少时钟信号（固件错误）或开发板接线故障。 |
| 大音量时出现嗡嗡声 / 失真 | 降低 `volume_max`（默认为 85%）— LM48511 在超过约 2.5–3 W 时会失真。 |
| LED 灯环始终不亮 | 检查 LED 路由开关（D11）和电源轨 X0D33；配置通过 I2C 驱动 24 个 LED。 |
| Music Assistant 无法发现播放器 | 可能烧录了仅含 HA + VA 的固件，或 MA 版本低于 2.11.0b4、未处于同一局域网，或 mDNS + TCP 8928 被阻止；请在 Sendspin 提供程序下手动添加开发板 IP。要播放音乐，请烧录 `respk44-ha-va-ma-pi.yaml`。 |
| 配置验证失败：*密钥格式无效，请检查是否使用 base64* | 将 `api.encryption.key` 中的 `CHANGE_ME_BASE64_API_KEY` 替换为有效的 32 字节 base64 密钥（`openssl rand -base64 32`）。 |
| 构建时克隆 `external_components` 失败 | 首次构建需要 Raspberry Pi 能够访问 GitHub。检查 DNS/互联网连接，或使用本地 `components/` 文件夹在电脑上编译。 |
| 唤醒词无法触发 | 麦克风已静音（**Microphone mute** 已启用）、设备未连接到 Home Assistant API（microWakeWord 在客户端连接时启动），或设备日志每 10 秒显示一次 `Wake word detection stopped, restarting it`。 |
| 语音助手没有回应 | 未为设备分配 Assist 流水线，或未在 **Settings → Voice assistants** 中配置 STT/TTS/对话代理。 |
| HA 无法发现设备 | 使用 `respeaker-44mm.local` 或 IP 地址 + API 密钥手动添加 ESPHome 集成。 |
| OTA 失败 / 超时 | 使用开发板的 DHCP 预留 IP 地址和 OTA 密码。只有 `firmware.ota.bin` 可以通过 Wi-Fi 发送。 |
| Wi-Fi 无法连接 | 必须使用 2.4 GHz 网络。备用热点 **reSpeaker 44mm Fallback Hotspot** 会出现，其 AP 密码为你配置的密码。 |

DSP 诊断：`I2S_INACTIVE`（资源 ID 35，命令 ID 24）可指示阵列是否正在交换 I2S 采样数据（`0` = 活跃）。

## 替代方案——纯音乐固件

如果不需要唤醒词或语音助手，可以烧录更轻量的**纯音乐** YAML（`respk44-media-player-pi.yaml`）。它使用与上述相同的 GitHub 组件、占位符以及构建和烧录步骤，但移除了麦克风、唤醒词和语音助手模块。在 Music Assistant 中，它的行为相同（Sendspin 播放器）。其 HA 实体列表仍包含 **Microphone mute**、**DSP firmware**、**Restart**、**Safe mode**、**Confirm Sendspin pairing** 和 **Fix I2S input packing**，以及 **reSpeaker 44mm** 媒体播放器，但没有 **Wake sound** 开关和语音助手。如需语音控制，请使用上述 HA + VA 或 HA + VA + MA 固件。

## 资源

- 项目（固件 YAML 和安装说明）：[KasunThushara/reSpeaker_44mm_music_assistant-](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-) 和 [INSTALL.md](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-/blob/main/INSTALL.md)
- [reSpeaker XVF3800 44mm 与 XIAO ESP32-S3 Plus 入门指南](https://wiki.seeedstudio.com/cn/respeaker_44mm_xiao_getting_started/)
- [reSpeaker XVF3800 44mm 固件和 Python 控制（GitHub）](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)
- [formatBCE/Respeaker-ESPHome-integration](https://github.com/formatBCE/Respeaker-ESPHome-integration) — `aic3104` 和 `respeaker_xvf3800` 组件（引用 `2026.12.0`，GPL-3.0）
- [Music Assistant — Sendspin 播放器提供程序](https://www.music-assistant.io/player-support/sendspin/)
- [Home Assistant Voice Preview Edition 音效](https://github.com/esphome/home-assistant-voice-pe/tree/dev/sounds) — 唤醒提示音，CC BY 4.0
- ESPHome 组件：[sendspin](https://esphome.io/components/sendspin/)、[speaker_source](https://esphome.io/components/media_player/speaker_source/)、[micro_wake_word](https://esphome.io/components/micro_wake_word/)、[voice_assistant](https://esphome.io/components/voice_assistant/)

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时获得尽可能流畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
