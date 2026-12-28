---
description: Turn the reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus into a Home Assistant voice satellite and Music Assistant speaker using single-file ESPHome YAML — local "Okay Nabu" wake word and Assist voice control, plus Sendspin multi-room music playback.
title: Home Assistant + Music Assistant with reSpeaker XVF3800 44mm (XIAO ESP32-S3 Plus)
keywords:
  - reSpeaker 44mm
  - reSpeaker XVF3800
  - XIAO ESP32-S3 Plus
  - Home Assistant
  - Music Assistant
  - ESPHome
  - Sendspin
  - voice satellite
  - wake word
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/music_assistant_interface.jpg
slug: /respeaker_44mm_ha_ma
sku: 100066841,100065276
last_update:
  date: 12/22/2026
  author: Kasun Thushara
createdAt: '2026-12-22'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/respeaker_44mm_ha_ma/
---

# Home Assistant + Music Assistant with reSpeaker XVF3800 44mm (XIAO ESP32-S3 Plus)

## Overview

In this tutorial, you will turn the **reSpeaker XVF3800 4-Mic Array 44mm with XIAO ESP32-S3 Plus** into a **Home Assistant voice satellite** and a **Music Assistant speaker**. You will build a single-file ESPHome firmware on a **Raspberry Pi** with the Home Assistant **ESPHome Device Builder** add-on, flash it, add the device to Home Assistant, control your home with the **“Okay Nabu”** wake word, and stream synchronised multi-room music from **Music Assistant** using **Sendspin**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={400} height="auto" /></p>

Two firmware variants are covered on this page. Both use the same single-file YAML format, so pick the tab that matches what you need — there is no need to flash twice:

| Firmware | YAML file | Home Assistant Voice Assistant | Music Assistant (Sendspin) |
| --- | --- | --- | --- |
| **HA + VA only** | `respk44-ha-va-pi.yaml` | Yes — “Okay Nabu” + Assist | No |
| **HA + VA + MA** | `respk44-ha-va-ma-pi.yaml` | Yes — “Okay Nabu” + Assist | Yes — Sendspin player |
| **Music only** | `respk44-media-player-pi.yaml` | No | Yes — Sendspin player |

- **HA + VA only** — turns the board into a voice satellite for Home Assistant. Use this if you do not need music playback.
- **HA + VA + MA** — combines the voice assistant and the Music Assistant Sendspin player in one build.
- **Music only** — a lighter build without microphone, wake word or voice assistant; see [Music-Only Firmware](#alternative--music-only-firmware).

:::note
The YAML files on this page are **single-file configurations**. The two custom components (`aic3104`, `respeaker_xvf3800`) are pulled from `github://formatBCE/Respeaker-ESPHome-integration@2026.12.0` and the wake chime is downloaded from a URL at compile time, so you do not need to copy a `components/` or `sounds/` folder to the Raspberry Pi. Only placeholders are used — never publish real credentials.
:::

## Hardware Required

| Item | Notes |
| --- | --- |
| reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus | SKU **100066841** (PCBA) or **100065276** (with case) |
| 4 Ω speaker on the JST connector, or headphones on the 3.5 mm jack | The LM48511 amplifier distorts above ~2.5–3 W |
| USB-C **data** cable | For the first flash — connect to the **XIAO's own USB-C port** |
| 5 V USB power supply | The board runs standalone once flashed |
| Raspberry Pi running Home Assistant | With the **ESPHome Device Builder** add-on (and Music Assistant for the HA + VA + MA firmware) |
| 2.4 GHz Wi-Fi network | The ESP32-S3 has no 5 GHz radio |

## Prerequisites

### Software

| Software | Minimum | Notes |
| --- | --- | --- |
| Home Assistant | Current release | Home Assistant OS on a Raspberry Pi is the assumed setup |
| ESPHome Device Builder add-on | **ESPHome 2026.11** or newer (tested with 2026.11.2) | Sendspin, `speaker_source` and `i2s_mode: secondary`; uses the new Device Builder UI with the visual component view and YAML editor |
| Music Assistant | **2.11.0b4** or newer | Only for the HA + VA + MA firmware — Sendspin protocol 1.0.0-rc1; the Sendspin player provider is built in and enabled by default |
| Google Chrome or Microsoft Edge | Current | Needed for flashing via [web.esphome.io](https://web.esphome.io/) |
| `dfu-util` | 0.11 | Only needed if the XVF3800 firmware must be re-flashed (Windows also needs a WinUSB/libusb driver via [Zadig](https://zadig.akeo.ie/)) |

### Network

- The Raspberry Pi (Home Assistant), the Music Assistant host and the reSpeaker must be on the **same LAN/VLAN**.
- **mDNS** (multicast) must be allowed. For the HA + VA + MA firmware, TCP **8928** must be reachable on the board (Sendspin server) and TCP **8927** on the Music Assistant server.
- A **2.4 GHz** Wi-Fi SSID and password (the ESP32-S3 does not support 5 GHz).
- Internet access from the Raspberry Pi during the first compile (to download the ESP-IDF toolchain, the GitHub components and the wake chime).
- Recommended: a **DHCP reservation** for the board (it joins as `respeaker-44mm.local`).
- If the Home Assistant / Music Assistant host has multiple interfaces (for example Ethernet + Wi-Fi on different subnets), use the manual-IP option in Music Assistant and set its advertised/base URL to an address the board can reach.

### Board Firmware — 48 kHz I2S Build (Important)

The XVF3800 **must** run the **48 kHz I2S firmware**, where the XVF3800 generates BCLK, LRCLK and MCLK. Seeed ships two I2S images and **both report version `1.0.0`**, so the “DSP firmware” sensor cannot tell them apart:

| File in [`respeaker/reSpeaker_XVF3800_4MIC_44mm`](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) (`xmos_firmwares/i2s/`) | Bus clock | Works? | Boot log `BLD_MSG` |
| --- | --- | --- | --- |
| `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin` | 48 kHz | **Yes — use this** | `inthost-lr48…` |
| `respeaker_44mm_i2s_c16k2ch_v1.0.0.bin` | 16 kHz | No — garbled audio | `inthost-lr16-sqr-i2c` |

The USB image produces no I2S clocks at all. If the boot log shows `lr16` or the board runs the USB image, re-flash it with the 48 kHz image using the steps below.

## XMOS Firmware Update (Only if Needed)

The 44 mm I2S firmware does **not** expose USB DFU in normal mode; use **Safe Mode**:

1. Power the board off completely.
2. Press and **hold the Mute button**, then reconnect power. Keep holding until the **red LED starts blinking** — the board is now in Safe Mode. Release the button.
3. Connect the **array's own USB-C port** (next to the 3.5 mm jack — *not* the XIAO's USB-C) to your computer.
4. Download the 48 kHz image from [Seeed's repository](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) (`xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`) — use *Download ZIP* or `git clone` (do not “Save as” the raw `.bin`). Verify it is **884,736 bytes**, MD5 `DD400F1956575B7ABD15701048C5955C`.
5. Flash it and power-cycle:

   ```bash
   dfu-util -l                                  # should list "reSpeaker DFU Upgrade"
   dfu-util -R -e -a 1 -D respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
   ```

   On Windows, install [`dfu-util`](https://dfu-util.sourceforge.net/) (`dfu-util-0.11-binaries` release), and if the DFU device is not detected, bind it to WinUSB with [Zadig](https://zadig.akeo.ie/).

6. Disconnect power, reconnect normally. After flashing the ESP32 you can confirm the boot log `BLD_MSG` is the `lr48` build.

:::note
The YAML also forces the DSP parameter `I2S_INPUT_PACKED = 0` over I2C on every boot (the 44 mm firmware otherwise defaults to packed input, which also produces noise), and exposes a **Fix I2S input packing** button in Home Assistant.
:::

## Step 1 — Install ESPHome Device Builder

1. In Home Assistant go to **Settings → Add-ons → Add-on Store**.
2. Under **Official add-ons**, search for and install **ESPHome Device Builder**.
3. Click **Start**, and enable **Start on Boot**, **Watchdog** and **Show in Sidebar**.
4. Open **ESPHome Device Builder** from the Home Assistant sidebar.

The new Device Builder UI (ESPHome 2026.6+) provides:

- a **visual component view** alongside the YAML editor, so you can see the device's components (I2C, I2S, speaker, microphone, wake word, voice assistant, LED scripts, …) without reading raw YAML;
- **first-run Wi-Fi onboarding** where you can enter your **SSID and password**;
- an install dialog with **Web Serial flashing**, **server-side USB** (for a XIAO plugged into the Raspberry Pi), **web.esphome.io download** and **manual `.bin` download**.

## Step 2 — Create the Device

1. In ESPHome Device Builder click **+ New Device** (or **Create Device**).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/create_new_project.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Give it the name like **`respeaker-44mm`** or what ever you want and select the board **Seeed Studio XIAO ESP32 S3 Plus** 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_name.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_select.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

3. When the setup asks for Wi-Fi, enter your **2.4 GHz SSID and password** (this is also the first-run Wi-Fi onboarding in the new UI). If you prefer, skip it — you will set the same values in the YAML in the next step.
4. When prompted to install or pick a configuration, choose to **edit the YAML** / skip the generated content.

:::note
The new UI wizard stores what you type in `/config/esphome/secrets.yaml` (`wifi_ssid`, `wifi_password`). The single-file YAML uses **inline placeholders** for Wi-Fi, API key, OTA and fallback hotspot, so copy your SSID and password into the `wifi:` block. Alternatively, replace the placeholders with `!secret wifi_ssid` / `!secret wifi_password` if you want to reuse the wizard's secrets.
:::

## Step 3 — Paste the YAML

Delete the generated configuration and paste the YAML for the firmware variant you want into the YAML editor. Save it (the visual component view refreshes automatically).

- Choose the **HA + VA only** tab to use the board as a Home Assistant voice satellite.
- Choose the **HA + VA + MA** tab to add Music Assistant Sendspin playback on top of the voice assistant.

**Values you must replace (placeholders only — never publish real credentials):**

| Placeholder | Where | What to enter |
| --- | --- | --- |
| `YOUR_WIFI_SSID` | `wifi.ssid` | Your **2.4 GHz** Wi-Fi network name |
| `YOUR_WIFI_PASSWORD` | `wifi.password` | Your Wi-Fi password |
| `CHANGE_ME_AP_PASSWORD` | `wifi.ap.password` | Fallback hotspot password, **minimum 8 characters** |
| `CHANGE_ME_BASE64_API_KEY` | `api.encryption.key` | 32 random bytes, base64 — generate with `openssl rand -base64 32` or the ESPHome key generator. **Must be valid base64** or validation fails with *“Invalid key format, please check it's using base64.”* Home Assistant asks for this key when you add the ESPHome integration |
| `CHANGE_ME_OTA_PASSWORD` | `ota.password` | Any password for future over-the-air updates |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/wifi_and_other.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

Additional settings you may want to change:

| Setting | Default | Notes |
| --- | --- | --- |
| `name` / `friendly_name` (in `substitutions:`) | `respeaker-44mm` / `reSpeaker 44mm` | Make unique for each additional speaker (e.g. `respeaker-44mm-2`, `reSpeaker 44mm Kitchen`) |
| `static_pairing_code` | `48293176` | HA + VA + MA firmware only — 8-digit code for optional verified pairing in Music Assistant; use a different code per unit |
| `volume_max` | `85%` | Lower it if the speaker distorts at high volume |
| `sample_rate` | `"48000"` | Keep 48 kHz for the 48 kHz I2S firmware |

:::note
The combined HA + VA + MA firmware also contains the **Okay Nabu** wake word and voice assistant. The Music Assistant player provider (Sendspin) is built into Music Assistant and works alongside voice; music ducks automatically while the assistant speaks. The HA + VA only firmware has no Sendspin server, so the speaker will not appear in Music Assistant.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="ha-va" label="HA + VA only" default>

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

## Step 4 — Build and Download the `.bin` File

1. With the YAML saved, click **Install** (or **Download**) in ESPHome Device Builder.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/download_firmware_bin.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Choose **Manual Download** and the **Factory format (.bin)** — this is the file for the **first USB flash**.
3. Wait for the compile to finish:
   - The **first build** downloads ~1.5 GB of the ESP-IDF toolchain (ESP-IDF 5.5.6) and the two components from GitHub (`formatBCE/Respeaker-ESPHome-integration@2026.12.0`); on a Raspberry Pi 4 this can take **15–30+ minutes**. Later builds are incremental.
   - The wake chime is also downloaded once at compile time from the Home Assistant Voice PE repository.
4. Download the generated **factory `.bin`** file to your computer.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/factory_image.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

If you build from the command line instead, the output files are:

- `firmware.factory.bin` — for USB / web flashing (first time)
- `firmware.ota.bin` — for over-the-air updates only

:::caution
Never upload the factory image over Wi-Fi OTA.
:::

## Step 5 — Flash over USB (First Time)

OTA only works once ESPHome is already running, so the first flash must be over USB.

**Option A — web.esphome.io (from your computer)**

1. Connect the **XIAO's own USB-C port** to your computer with a USB-C **data** cable.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/esp32_connect.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Open [https://web.esphome.io](https://web.esphome.io/) in Google Chrome or Microsoft Edge.
3. Click **Connect** and select the board's serial port.
4. Click **Install** and choose the factory `.bin` you downloaded.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/bin_upload.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

5. Wait for the installation to finish. 

**Option B — server-side USB (from the Raspberry Pi)**

Plug the XIAO's USB-C port into the Raspberry Pi, then in ESPHome Device Builder choose **Install → Plug into the computer running ESPHome Device Builder** and wait for the flash to complete.

After flashing, the board joins Wi-Fi as **`respeaker-44mm.local`** (give it a DHCP reservation in your router if possible).

## Step 6 — Add to Home Assistant

1. Go to **Settings → Devices & Services**.
2. **ESPHome** should appear as a discovered integration for `reSpeaker 44mm` — click **Configure** and submit.
3. If it is not auto-discovered, click **Add Integration → ESPHome** and enter:
   - Host: `respeaker-44mm.local` or the board's IP address
   - Encryption key: the value you set for `CHANGE_ME_BASE64_API_KEY`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/add_intergration.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

4. The device page now exposes:

| Entity | Function |
| --- | --- |
| **reSpeaker 44mm** (`media_player`) | Local media player / announcement target |
| **Microphone mute** (`switch`) | Mutes the XVF3800 microphones and lights the red LED |
| **Wake sound** (`switch`) | Enables the wake chime before the assistant listens (HA + VA and HA + VA + MA firmware) |
| **DSP firmware** (`sensor`) | XVF3800 firmware version (`1.0.0` for both I2S images) |
| **Restart** / **Safe mode** (`button`) | Reboot normally / into safe mode |
| **Confirm Sendspin pairing** (`button`) | Opens the 5-minute Music Assistant pairing window (HA + VA + MA firmware only) |
| **Fix I2S input packing** (`button`) | Re-sends `I2S_INPUT_PACKED = 0` to the DSP |

## Step 7 — Configure the Voice Assistant Pipeline

The wake word **“Okay Nabu”** is detected on the device (microWakeWord). Home Assistant only needs the speech/assistant/TTS pipeline:

1. Go to **Settings → Voice assistants** and click **Add assistant**.
2. Choose your **Conversation agent**, **Speech-to-text** and **Text-to-speech** engines. For a quick start use **Home Assistant Cloud** (Nabu Cloud, one-month free trial), or local engines such as **Whisper**, **Home Assistant** / **Ollama** and **Piper**.
3. Save the pipeline and open the **ESPHome** integration device page for **reSpeaker 44mm**. Select this assistant pipeline for the device (you can also pick the **Okay Nabu** wake word variant there).
4. Say **“Okay Nabu”**. After the wake chime, ask your question — the LED ring shows the state:
   - **listening** → solid cyan
   - **thinking** → breathing amber
   - **speaking (TTS)** → solid green
   - **error** → breathing red
   - **idle** → dim blue breathing; **music playing** → solid green with brightness following the volume

The microphone is muted when **Microphone mute** is on — wake word detection is ignored while muted.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/home_assistant_esphome.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

## Step 8 — Add to Music Assistant (HA + VA + MA Firmware)

:::note
This step needs the **HA + VA + MA** firmware (`respk44-ha-va-ma-pi.yaml`). The HA + VA only firmware has no Sendspin server, so it will not appear in Music Assistant.
:::

1. Install/enable **Music Assistant 2.11.0b4 or newer** and open its UI.
2. Go to **Settings → Players** — the **Sendspin** provider is built in and enabled by default. Within a few seconds **reSpeaker 44mm** should appear as a Sendspin player (`respeaker-44mm-player`).
   - **Not discovered?** Open the Sendspin provider settings and add the board's **IP address** under **Manual IP addresses for discovery**.
3. Press play on any track with that player selected. **Unpaired access** works out of the box (*Connect unpaired*).
4. **Optional verified pairing:** in Home Assistant press **Confirm Sendspin pairing** on the device, then enter the pairing code (`48293176` by default, or your `static_pairing_code`) in Music Assistant within **5 minutes**.

Expected behaviour:

- **Playing** → LED ring solid **green**; brightness follows the media player volume.
- **Idle / paused** → **breathing dim blue**.
- **Microphone mute** turns the mics off.
- The physical volume buttons (routed to the XVF3800) change the codec gain directly and keep working with Sendspin; ESPHome's software volume multiplies on top, which is why `volume_max` is 85%.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/music_assistant_interface.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>


### Multiple Speakers (Multi-Room)

One speaker works on its own — Sendspin multi-room is optional. For each additional unit, copy the YAML and make these unique:

| Setting | Change to |
| --- | --- |
| `name` (hostname, entities) | `respeaker-44mm-2`, `-3`, … |
| `friendly_name` | e.g. `reSpeaker 44mm Kitchen` |
| `static_pairing_code` | a different 8-digit code per unit |

All units on the same LAN appear as separate Sendspin players in Music Assistant; group them there for synchronised playback.

## Step 9 — Verify the First Boot (Logs)

Open the device in ESPHome Device Builder and view **Logs** (or `esphome logs` from a PC). A healthy boot looks like this:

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
The `[I][sendspin.ws_server] Starting server on port: 8928` line only appears on the HA + VA + MA firmware.
:::

If you already added the device's YAML with real credentials, do not paste them into public issues or wikis. Use the placeholders above in any shared copy.

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| **Loud noise / garbled music or TTS** | The XVF3800 runs the **16 kHz** I2S image (`BLD_MSG` contains `lr16`) or the USB image → flash `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`. Also make sure `I2S_INPUT_PACKED = 0` (set automatically at boot; there is a **Fix I2S input packing** button). |
| No sound, no errors | Wrong firmware (the USB image has no I2S clocks) or no speaker on the 4 Ω JST / 3.5 mm jack. Check `i2s_inactive=0` in the log. |
| `I2S bus write failed` | Clocks missing (wrong firmware) or board wiring fault. |
| Buzzing / distortion at loud volume | Lower `volume_max` (default 85 %) — the LM48511 distorts above ~2.5–3 W. |
| LED ring stays dark | Check the LED routing switch (D11) and power rail X0D33; the config drives the 24 LEDs over I2C. |
| Music Assistant cannot see the player | You flashed the HA + VA only firmware, or MA is older than 2.11.0b4, not on the same LAN, or mDNS + TCP 8928 are blocked; add the board IP manually under the Sendspin provider. For music, flash `respk44-ha-va-ma-pi.yaml`. |
| Config validation fails: *Invalid key format, please check it's using base64* | Replace `CHANGE_ME_BASE64_API_KEY` in `api.encryption.key` with a real 32-byte base64 key (`openssl rand -base64 32`). |
| Build fails cloning `external_components` | The first build needs GitHub access from the Raspberry Pi. Check DNS/internet, or compile from a PC using the local `components/` folder. |
| Wake word does not trigger | The microphone is muted (**Microphone mute** on), the device is not connected to the Home Assistant API (microWakeWord starts on client connect), or the device log shows `Wake word detection stopped, restarting it` every 10 s. |
| Voice assistant does not answer | No Assist pipeline assigned to the device, or STT/TTS/conversation agent not configured in **Settings → Voice assistants**. |
| HA cannot discover the device | Add the ESPHome integration manually with `respeaker-44mm.local` or the IP + API key. |
| OTA fails / times out | Use the board's DHCP-reserved IP and the OTA password. Only `firmware.ota.bin` can be sent over Wi-Fi. |
| Wi-Fi will not connect | Must be a 2.4 GHz network. A fallback hotspot **reSpeaker 44mm Fallback Hotspot** appears with the AP password you configured. |

Diagnostics on the DSP: `I2S_INACTIVE` (ResID 35, CmdID 24) tells you whether the array is exchanging I2S samples (`0` = active).

## Alternative — Music-Only Firmware

If you do not need the wake word or voice assistant, you can flash the lighter **music-only** YAML (`respk44-media-player-pi.yaml`). It uses the same GitHub components, placeholders and build/flash steps as above, but drops the microphone, wake-word and voice-assistant blocks. In Music Assistant it behaves the same way (Sendspin player). Its HA entity list still includes **Microphone mute**, **DSP firmware**, **Restart**, **Safe mode**, **Confirm Sendspin pairing** and **Fix I2S input packing**, plus the **reSpeaker 44mm** media player, but there is no **Wake sound** switch and no voice assistant. For voice control, use the HA + VA or HA + VA + MA firmware above.

## Resources

- Project (firmware YAML and installation notes): [KasunThushara/reSpeaker_44mm_music_assistant-](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-) and [INSTALL.md](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-/blob/main/INSTALL.md)
- [Getting Started with reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus](https://wiki.seeedstudio.com/respeaker_44mm_xiao_getting_started/)
- [reSpeaker XVF3800 44mm firmware and Python control (GitHub)](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)
- [formatBCE/Respeaker-ESPHome-integration](https://github.com/formatBCE/Respeaker-ESPHome-integration) — `aic3104` and `respeaker_xvf3800` components (ref `2026.12.0`, GPL-3.0)
- [Music Assistant — Sendspin player provider](https://www.music-assistant.io/player-support/sendspin/)
- [Home Assistant Voice Preview Edition sounds](https://github.com/esphome/home-assistant-voice-pe/tree/dev/sounds) — wake chime, CC BY 4.0
- ESPHome components: [sendspin](https://esphome.io/components/sendspin/), [speaker_source](https://esphome.io/components/media_player/speaker_source/), [micro_wake_word](https://esphome.io/components/micro_wake_word/), [voice_assistant](https://esphome.io/components/voice_assistant/)

## Tech Support & Product Discussion

Thank you for choosing our products! We are here to provide you with different support to ensure that your experience with our products is as smooth as possible. We offer several communication channels to cater to different preferences and needs.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
