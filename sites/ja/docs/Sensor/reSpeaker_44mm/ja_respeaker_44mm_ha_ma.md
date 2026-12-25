---
description: 単一ファイルの ESPHome YAML を使用して、XIAO ESP32-S3 Plus 搭載 reSpeaker XVF3800 44mm を Home Assistant 音声サテライト兼 Music Assistant スピーカーに変えます。ローカルの「Okay Nabu」ウェイクワードと Assist 音声操作に加え、Sendspin によるマルチルーム音楽再生に対応します。
title: reSpeaker XVF3800 44mm（XIAO ESP32-S3 Plus）で使う Home Assistant + Music Assistant
keywords:
  - reSpeaker 44mm
  - reSpeaker XVF3800
  - XIAO ESP32-S3 Plus
  - Home Assistant
  - Music Assistant
  - ESPHome
  - Sendspin
  - 音声サテライト
  - ウェイクワード
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png
slug: /respeaker_44mm_ha_ma
sku: 100066841,100065276
last_update:
  date: 12/22/2026
  author: Kasun Thushara
createdAt: '2026-12-22'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/ja/respeaker_44mm_ha_ma/
---

# reSpeaker XVF3800 44mm（XIAO ESP32-S3 Plus）で使う Home Assistant + Music Assistant

## 概要

このチュートリアルでは、**XIAO ESP32-S3 Plus 搭載 reSpeaker XVF3800 4-Mic Array 44mm** を **Home Assistant 音声サテライト**兼 **Music Assistant スピーカー**に変えます。**Raspberry Pi** 上で Home Assistant の **ESPHome Device Builder** アドオンを使って単一ファイルの ESPHome ファームウェアをビルドして書き込み、デバイスを Home Assistant に追加します。その後、ウェイクワード **「Okay Nabu」**で家を操作し、**Sendspin** を使って **Music Assistant** から同期されたマルチルーム音楽をストリーミングします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={400} height="auto" /></p>

このページでは、2 種類のファームウェアを紹介します。どちらも同じ単一ファイルの YAML 形式を使用するため、必要に合ったタブを選んでください。2 回書き込む必要はありません：

| ファームウェア | YAML ファイル | Home Assistant 音声アシスタント | Music Assistant（Sendspin） |
| --- | --- | --- | --- |
| **HA + VA のみ** | `respk44-ha-va-pi.yaml` | 対応 — 「Okay Nabu」+ Assist | 非対応 |
| **HA + VA + MA** | `respk44-ha-va-ma-pi.yaml` | 対応 — 「Okay Nabu」+ Assist | 対応 — Sendspin プレーヤー |
| **音楽のみ** | `respk44-media-player-pi.yaml` | 非対応 | 対応 — Sendspin プレーヤー |

- **HA + VA のみ** — ボードを Home Assistant の音声サテライトにします。音楽再生が不要な場合に使用します。
- **HA + VA + MA** — 音声アシスタントと Music Assistant の Sendspin プレーヤーを 1 つのビルドにまとめます。
- **音楽のみ** — マイク、ウェイクワード、音声アシスタントを含まない軽量なビルドです。[音楽専用ファームウェア](#代替案音楽専用ファームウェア)を参照してください。

:::note
このページの YAML ファイルは**単一ファイルの設定**です。2 つのカスタムコンポーネント（`aic3104`、`respeaker_xvf3800`）は `github://formatBCE/Respeaker-ESPHome-integration@2026.12.0` から取得され、起動チャイムはコンパイル時に URL からダウンロードされるため、`components/` や `sounds/` フォルダーを Raspberry Pi にコピーする必要はありません。プレースホルダーのみを使用し、実際の認証情報は決して公開しないでください。
:::

## 必要なハードウェア

| 項目 | 備考 |
| --- | --- |
| XIAO ESP32-S3 Plus 搭載 reSpeaker XVF3800 44mm | SKU **100066841**（PCBA）または **100065276**（ケース付き） |
| JST コネクターに接続する 4 Ω スピーカー、または 3.5 mm ジャックに接続するヘッドホン | LM48511 アンプは約 2.5～3 W を超えると音が歪みます |
| USB-C **データ**ケーブル | 初回の書き込み用 — **XIAO 本体の USB-C ポート**に接続します |
| 5 V USB 電源 | 書き込み後、ボードは単独で動作します |
| Home Assistant を実行する Raspberry Pi | **ESPHome Device Builder** アドオンが必要です（HA + VA + MA ファームウェアには Music Assistant も必要です） |
| 2.4 GHz Wi-Fi ネットワーク | ESP32-S3 は 5 GHz 無線に対応していません |

## 前提条件

### ソフトウェア

| ソフトウェア | 最小要件 | 備考 |
| --- | --- | --- |
| Home Assistant | 現行リリース | Raspberry Pi 上の Home Assistant OS を使用する構成を前提としています |
| ESPHome Device Builder アドオン | **ESPHome 2026.11** 以降（2026.11.2 でテスト済み） | Sendspin、`speaker_source`、`i2s_mode: secondary` に対応。ビジュアルコンポーネントビューと YAML エディターを備えた新しい Device Builder UI を使用します |
| Music Assistant | **2.11.0b4** 以降 | HA + VA + MA ファームウェアでのみ必要 — Sendspin プロトコル 1.0.0-rc1。Sendspin プレーヤープロバイダーは組み込み済みで、デフォルトで有効です |
| Google Chrome または Microsoft Edge | 現行版 | [web.esphome.io](https://web.esphome.io/) 経由での書き込みに必要です |
| `dfu-util` | 0.11 | XVF3800 ファームウェアの再書き込みが必要な場合のみ必要です（Windows では [Zadig](https://zadig.akeo.ie/) を使用した WinUSB/libusb ドライバーも必要です） |

### ネットワーク

- Raspberry Pi（Home Assistant）、Music Assistant ホスト、reSpeaker は**同じ LAN/VLAN** 上にある必要があります。
- **mDNS**（マルチキャスト）を許可する必要があります。HA + VA + MA ファームウェアでは、ボード（Sendspin サーバー）の TCP **8928** と Music Assistant サーバーの TCP **8927** に接続できる必要があります。
- **2.4 GHz** Wi-Fi の SSID とパスワード（ESP32-S3 は 5 GHz に対応していません）。
- 初回コンパイル時に Raspberry Pi からインターネットにアクセスできること（ESP-IDF ツールチェーン、GitHub コンポーネント、起動チャイムのダウンロードに必要です）。
- 推奨：ボードの **DHCP 予約**（`respeaker-44mm.local` としてネットワークに参加します）。
- Home Assistant / Music Assistant ホストに複数のインターフェースがある場合（異なるサブネット上の Ethernet と Wi-Fi など）は、Music Assistant の手動 IP オプションを使用し、通知 URL / ベース URL をボードから到達可能なアドレスに設定してください。

### ボードファームウェア — 48 kHz I2S ビルド（重要）

XVF3800 では、XVF3800 が BCLK、LRCLK、MCLK を生成する **48 kHz I2S ファームウェア**を実行する**必要があります**。Seeed は 2 種類の I2S イメージを提供しており、**どちらもバージョン `1.0.0` と表示される**ため、「DSP firmware」センサーでは区別できません：

| [`respeaker/reSpeaker_XVF3800_4MIC_44mm`](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) 内のファイル（`xmos_firmwares/i2s/`） | バスクロック | 動作 | 起動ログの `BLD_MSG` |
| --- | --- | --- | --- |
| `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin` | 48 kHz | **対応 — こちらを使用** | `inthost-lr48…` |
| `respeaker_44mm_i2s_c16k2ch_v1.0.0.bin` | 16 kHz | 非対応 — 音声が乱れます | `inthost-lr16-sqr-i2c` |

USB イメージは I2S クロックをまったく生成しません。起動ログに `lr16` と表示される場合、またはボードで USB イメージが動作している場合は、以下の手順で 48 kHz イメージを書き直してください。

## XMOS ファームウェアの更新（必要な場合のみ）

44 mm I2S ファームウェアは通常モードでは USB DFU を公開**しません**。**セーフモード**を使用してください：

1. ボードの電源を完全に切ります。
2. **ミュートボタンを押したまま**電源を再接続します。**赤色 LED が点滅し始める**まで押し続けます。これでボードはセーフモードになります。ボタンを離します。
3. **アレイ本体の USB-C ポート**（3.5 mm ジャックの隣にあるポートで、XIAO の USB-C では*ありません*）をコンピューターに接続します。
4. [Seeed のリポジトリ](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)から 48 kHz イメージ（`xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`）をダウンロードします。*Download ZIP* または `git clone` を使用してください（生の `.bin` を「名前を付けて保存」しないでください）。サイズが **884,736 バイト**、MD5 が `DD400F1956575B7ABD15701048C5955C` であることを確認します。
5. 書き込みを行い、電源を入れ直します：

   ```bash
   dfu-util -l                                  # should list "reSpeaker DFU Upgrade"
   dfu-util -R -e -a 1 -D respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
   ```

   Windows では、[`dfu-util`](https://dfu-util.sourceforge.net/)（`dfu-util-0.11-binaries` リリース）をインストールし、DFU デバイスが検出されない場合は、[Zadig](https://zadig.akeo.ie/) を使用して WinUSB にバインドします。

6. 電源を切り、通常どおり再接続します。ESP32 への書き込み後、起動ログの `BLD_MSG` で `lr48` ビルドであることを確認できます。

:::note
YAML は起動のたびに I2C 経由で DSP パラメーター `I2S_INPUT_PACKED = 0` を強制的に設定し（そうしない場合、44 mm ファームウェアはデフォルトでパック入力となり、ノイズが発生します）、Home Assistant に **Fix I2S input packing** ボタンを表示します。
:::

## ステップ 1 — ESPHome Device Builder をインストールする

1. Home Assistant で **Settings → Add-ons → Add-on Store** に移動します。
2. **Official add-ons** で **ESPHome Device Builder** を検索してインストールします。
3. **Start** をクリックし、**Start on Boot**、**Watchdog**、**Show in Sidebar** を有効にします。
4. Home Assistant のサイドバーから **ESPHome Device Builder** を開きます。

新しい Device Builder UI（ESPHome 2026.6 以降）には、次の機能があります：

- YAML エディターと並んで表示される**ビジュアルコンポーネントビュー**。生の YAML を読まずに、デバイスのコンポーネント（I2C、I2S、スピーカー、マイク、ウェイクワード、音声アシスタント、LED スクリプトなど）を確認できます。
- **SSID とパスワード**を入力できる**初回起動時の Wi-Fi 設定**。
- **Web Serial による書き込み**、**サーバー側 USB**（Raspberry Pi に接続された XIAO 用）、**web.esphome.io からのダウンロード**、**手動での `.bin` ダウンロード**に対応したインストールダイアログ。

## ステップ 2 — デバイスを作成する

1. ESPHome Device Builder で **+ New Device**（または **Create Device**）をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/create_new_project.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. **`respeaker-44mm`** などの任意の名前を付け、ボード **Seeed Studio XIAO ESP32 S3 Plus** を選択します 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_name.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_select.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

3. セットアップで Wi-Fi を求められたら、**2.4 GHz の SSID とパスワード**を入力します（これは新しい UI の初回起動時の Wi-Fi 設定でもあります）。必要に応じてスキップすることもできます。次のステップで YAML に同じ値を設定します。
4. インストールまたは設定の選択を求められたら、**YAML の編集**を選択するか、生成された内容をスキップします。

:::note
新しい UI ウィザードは、入力した内容を `/config/esphome/secrets.yaml`（`wifi_ssid`、`wifi_password`）に保存します。単一ファイルの YAML では、Wi-Fi、API キー、OTA、フォールバック用ホットスポットに**インラインのプレースホルダー**を使用するため、SSID とパスワードを `wifi:` ブロックにコピーしてください。または、ウィザードのシークレットを再利用する場合は、プレースホルダーを `!secret wifi_ssid` / `!secret wifi_password` に置き換えてください。
:::

## ステップ 3 — YAML を貼り付ける

生成された設定を削除し、使用するファームウェアの YAML を YAML エディターに貼り付けます。保存すると、ビジュアルコンポーネントビューが自動的に更新されます。

- ボードを Home Assistant 音声サテライトとして使用するには、**HA + VA のみ**のタブを選択します。
- 音声アシスタントに Music Assistant の Sendspin 再生を追加するには、**HA + VA + MA** のタブを選択します。

**置き換える必要がある値（プレースホルダーのみを使用し、実際の認証情報は決して公開しないでください）：**

| プレースホルダー | 場所 | 入力する内容 |
| --- | --- | --- |
| `YOUR_WIFI_SSID` | `wifi.ssid` | **2.4 GHz** Wi-Fi ネットワーク名 |
| `YOUR_WIFI_PASSWORD` | `wifi.password` | Wi-Fi パスワード |
| `CHANGE_ME_AP_PASSWORD` | `wifi.ap.password` | フォールバック用ホットスポットのパスワード。**8 文字以上** |
| `CHANGE_ME_BASE64_API_KEY` | `api.encryption.key` | base64 形式のランダムな 32 バイト。`openssl rand -base64 32` または ESPHome キージェネレーターで生成します。**有効な base64 形式である必要があります**。そうでない場合、検証時に *「キーの形式が無効です。base64 が使用されていることを確認してください。」*というエラーが発生します。ESPHome インテグレーションを追加すると、Home Assistant からこのキーを求められます |
| `CHANGE_ME_OTA_PASSWORD` | `ota.password` | 今後の無線アップデートに使用する任意のパスワード |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/wifi_and_other.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

必要に応じて変更できるその他の設定：

| 設定 | デフォルト | 備考 |
| --- | --- | --- |
| `name` / `friendly_name`（`substitutions:` 内） | `respeaker-44mm` / `reSpeaker 44mm` | 追加するスピーカーごとに一意の名前にします（例：`respeaker-44mm-2`、`reSpeaker 44mm Kitchen`） |
| `static_pairing_code` | `48293176` | HA + VA + MA ファームウェアのみ — Music Assistant で任意に使用できる検証付きペアリング用の8桁のコードです。ユニットごとに異なるコードを使用してください |
| `volume_max` | `85%` | 大音量でスピーカーの音が歪む場合は下げてください |
| `sample_rate` | `"48000"` | 48 kHz I2S ファームウェアでは 48 kHz のままにしてください |

:::note
統合された HA + VA + MA ファームウェアには、ウェイクワード **Okay Nabu** と音声アシスタントも含まれています。Music Assistant のプレーヤープロバイダー（Sendspin）は Music Assistant に組み込まれており、音声機能と並行して動作します。アシスタントが話している間は音楽の音量が自動的に下がります。HA + VA のみのファームウェアには Sendspin サーバーがないため、スピーカーは Music Assistant に表示されません。
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="ha-va" label="HA + VA のみ" default>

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

## ステップ 4 — `.bin` ファイルのビルドとダウンロード

1. YAML を保存したら、ESPHome Device Builder で **Install**（または **Download**）をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/download_firmware_bin.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. **Manual Download** と **Factory format (.bin)** を選択します。これは**初回の USB 書き込み**に使用するファイルです。
3. コンパイルが完了するまで待ちます：
   - **初回ビルド**では、約 1.5 GB の ESP-IDF ツールチェーン（ESP-IDF 5.5.6）と GitHub から 2 つのコンポーネント（`formatBCE/Respeaker-ESPHome-integration@2026.12.0`）をダウンロードします。Raspberry Pi 4 では **15～30 分以上**かかることがあります。以降のビルドは差分ビルドになります。
   - 起動チャイムもコンパイル時に Home Assistant Voice PE リポジトリから一度だけダウンロードされます。
4. 生成された**ファクトリー `.bin`** ファイルをコンピューターにダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/factory_image.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

代わりにコマンドラインからビルドする場合、出力ファイルは次のとおりです：

- `firmware.factory.bin` — USB / ウェブ経由の書き込み用（初回）
- `firmware.ota.bin` — 無線アップデート専用

:::caution
ファクトリーイメージを Wi-Fi OTA でアップロードしないでください。
:::

## ステップ 5 — USB 経由で書き込む（初回）

OTA は ESPHome がすでに動作している場合にのみ使用できるため、初回の書き込みは USB 経由で行う必要があります。

**方法 A — web.esphome.io（コンピューターから）**

1. **XIAO 本体の USB-C ポート**を USB-C **データ**ケーブルでコンピューターに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/esp32_connect.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Google Chrome または Microsoft Edge で [https://web.esphome.io](https://web.esphome.io/) を開きます。
3. **Connect** をクリックし、ボードのシリアルポートを選択します。
4. **Install** をクリックし、ダウンロードしたファクトリー `.bin` を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/bin_upload.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

5. インストールが完了するまで待ちます。 

**方法 B — サーバー側の USB（Raspberry Pi から）**

XIAO の USB-C ポートを Raspberry Pi に接続し、ESPHome Device Builder で **Install → Plug into the computer running ESPHome Device Builder** を選択して、書き込みが完了するまで待ちます。

書き込み後、ボードは **`respeaker-44mm.local`** として Wi-Fi に接続します（可能であれば、ルーターで DHCP アドレスを予約してください）。

## ステップ 6 — Home Assistant に追加する

1. **Settings → Devices & Services** に移動します。
2. `reSpeaker 44mm` の検出された連携として **ESPHome** が表示されるので、**Configure** をクリックして送信します。
3. 自動検出されない場合は、**Add Integration → ESPHome** をクリックして次の情報を入力します：
   - ホスト：`respeaker-44mm.local` またはボードの IP アドレス
   - 暗号化キー：`CHANGE_ME_BASE64_API_KEY` に設定した値

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/add_intergration.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

4. デバイスページに次の項目が表示されます：

| エンティティ | 機能 |
| --- | --- |
| **reSpeaker 44mm**（`media_player`） | ローカルメディアプレーヤー / アナウンスの出力先 |
| **Microphone mute**（`switch`） | XVF3800 のマイクをミュートし、赤色 LED を点灯 |
| **Wake sound**（`switch`） | アシスタントが聞き取りを開始する前の起動チャイムを有効化（HA + VA および HA + VA + MA ファームウェア） |
| **DSP firmware**（`sensor`） | XVF3800 のファームウェアバージョン（両方の I2S イメージで `1.0.0`） |
| **Restart** / **Safe mode**（`button`） | 通常再起動 / セーフモードで再起動 |
| **Confirm Sendspin pairing**（`button`） | Music Assistant のペアリング受付を 5 分間開始（HA + VA + MA ファームウェアのみ） |
| **Fix I2S input packing**（`button`） | `I2S_INPUT_PACKED = 0` を DSP に再送信 |

## ステップ 7 — 音声アシスタントのパイプラインを設定する

ウェイクワード **「Okay Nabu」** はデバイス上で検出されます（microWakeWord）。Home Assistant には音声認識 / アシスタント / TTS のパイプラインのみが必要です：

1. **Settings → Voice assistants** に移動し、**Add assistant** をクリックします。
2. **Conversation agent**、**Speech-to-text**、**Text-to-speech** の各エンジンを選択します。すぐに始めるには **Home Assistant Cloud**（Nabu Cloud、1 か月の無料トライアル）を使用するか、**Whisper**、**Home Assistant** / **Ollama**、**Piper** などのローカルエンジンを使用します。
3. パイプラインを保存し、**ESPHome** 連携の **reSpeaker 44mm** のデバイスページを開きます。このデバイスに使用するアシスタントパイプラインを選択します（ここで **Okay Nabu** ウェイクワードのバリエーションも選択できます）。
4. **「Okay Nabu」** と話しかけます。起動チャイムの後に質問すると、LED リングに状態が表示されます：
   - **聞き取り中** → シアンの点灯
   - **処理中** → アンバーの明滅
   - **発話中（TTS）** → 緑色の点灯
   - **エラー** → 赤色の明滅
   - **待機中** → 暗い青色の明滅、**音楽再生中** → 緑色の点灯で、明るさは音量に連動

**Microphone mute** がオンの場合、マイクはミュートされ、ウェイクワードの検出は無視されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/home_assistant_esphome.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

## ステップ 8 — Music Assistant に追加する（HA + VA + MA ファームウェア）

:::note
このステップには **HA + VA + MA** ファームウェア（`respk44-ha-va-ma-pi.yaml`）が必要です。HA + VA のみのファームウェアには Sendspin サーバーがないため、Music Assistant には表示されません。
:::

1. **Music Assistant 2.11.0b4 以降**をインストールして有効にし、その画面を開きます。
2. **Settings → Players** に移動します。**Sendspin** プロバイダーは組み込み済みで、デフォルトで有効になっています。数秒以内に **reSpeaker 44mm** が Sendspin プレーヤー（`respeaker-44mm-player`）として表示されます。
   - **検出されない場合**は、Sendspin プロバイダーの設定を開き、**Manual IP addresses for discovery** にボードの **IP アドレス**を追加します。
3. そのプレーヤーを選択した状態で、任意の曲を再生します。**未ペアリングでのアクセス**は初期状態で利用できます（*Connect unpaired*）。
4. **任意の認証済みペアリング：** Home Assistant でデバイスの **Confirm Sendspin pairing** を押し、**5 分以内**に Music Assistant でペアリングコード（デフォルトは `48293176`、または設定した `static_pairing_code`）を入力します。

想定される動作：

- **再生中** → LED リングが**緑色**に点灯し、明るさはメディアプレーヤーの音量に連動します。
- **待機中 / 一時停止中** → **暗い青色の明滅**。
- **Microphone mute** でマイクをオフにします。
- 物理音量ボタン（XVF3800 に接続）はコーデックのゲインを直接変更し、Sendspin 使用時も動作します。ESPHome のソフトウェア音量はさらに乗算されるため、`volume_max` は 85% に設定されています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/music_assistant_interface.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>


### 複数のスピーカー（マルチルーム）

スピーカーは 1 台でも動作します。Sendspin のマルチルームは任意です。追加する各ユニットについて YAML をコピーし、次の項目をそれぞれ固有の値にします：

| 設定 | 変更後の値 |
| --- | --- |
| `name`（ホスト名、エンティティ） | `respeaker-44mm-2`、`-3`、… |
| `friendly_name` | 例：`reSpeaker 44mm Kitchen` |
| `static_pairing_code` | ユニットごとに異なる 8 桁のコード |

同じ LAN 上のすべてのユニットは Music Assistant に個別の Sendspin プレーヤーとして表示されます。同期再生するには、そこでグループ化します。

## ステップ 9 — 初回起動を確認する（ログ）

ESPHome Device Builder でデバイスを開き、**Logs** を表示します（または PC から `esphome logs` を実行します）。正常な起動ログは次のようになります：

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
`[I][sendspin.ws_server] Starting server on port: 8928` の行は、HA + VA + MA ファームウェアでのみ表示されます。
:::

デバイスの YAML に実際の認証情報をすでに追加している場合は、それらを公開イシューや Wiki に貼り付けないでください。共有するコピーには上記のプレースホルダーを使用してください。

## トラブルシューティング

| 症状 | 原因 / 対処法 |
| --- | --- |
| **大きなノイズ / 音楽や TTS の音声が乱れる** | XVF3800 で **16 kHz** の I2S イメージ（`BLD_MSG` に `lr16` が含まれる）または USB イメージが動作しています → `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin` を書き込んでください。また、`I2S_INPUT_PACKED = 0` であることを確認してください（起動時に自動設定されます。**Fix I2S input packing** ボタンもあります）。 |
| 音が出ず、エラーもない | ファームウェアが間違っている（USB イメージには I2S クロックがありません）か、4 Ω JST / 3.5 mm ジャックにスピーカーが接続されていません。ログで `i2s_inactive=0` を確認してください。 |
| `I2S bus write failed` | クロックがない（ファームウェアが間違っている）か、ボードの配線に問題があります。 |
| 大音量時にブーンという音 / 歪みが発生する | `volume_max` を下げてください（デフォルトは 85 %）。LM48511 は約 2.5～3 W を超えると歪みます。 |
| LED リングが消灯したまま | LED ルーティングスイッチ（D11）と電源レール X0D33 を確認してください。設定では I2C 経由で 24 個の LED を駆動します。 |
| Music Assistant でプレーヤーが見つからない | HA + VA のみのファームウェアを書き込んだか、MA が 2.11.0b4 より古い、同じ LAN 上にない、または mDNS と TCP 8928 がブロックされています。Sendspin プロバイダーの設定でボードの IP を手動で追加してください。音楽を再生するには `respk44-ha-va-ma-pi.yaml` を書き込んでください。 |
| 設定の検証に失敗する：*キーの形式が無効です。base64 が使用されていることを確認してください* | `api.encryption.key` の `CHANGE_ME_BASE64_API_KEY` を実際の 32 バイトの base64 キー（`openssl rand -base64 32`）に置き換えてください。 |
| `external_components` のクローン中にビルドが失敗する | 初回ビルドには Raspberry Pi から GitHub へのアクセスが必要です。DNS / インターネット接続を確認するか、ローカルの `components/` フォルダーを使用して PC からコンパイルしてください。 |
| ウェイクワードが反応しない | マイクがミュートされている（**Microphone mute** がオン）、デバイスが Home Assistant API に接続されていない（microWakeWord はクライアント接続時に開始）、またはデバイスログに `Wake word detection stopped, restarting it` が 10 秒ごとに表示されています。 |
| 音声アシスタントが応答しない | デバイスに Assist パイプラインが割り当てられていないか、**Settings → Voice assistants** で STT / TTS / 会話エージェントが設定されていません。 |
| HA がデバイスを検出できない | `respeaker-44mm.local` または IP アドレスと API キーを使用して、ESPHome 連携を手動で追加してください。 |
| OTA が失敗する / タイムアウトする | ボードの DHCP 予約済み IP アドレスと OTA パスワードを使用してください。Wi-Fi 経由で送信できるのは `firmware.ota.bin` のみです。 |
| Wi-Fi に接続できない | 2.4 GHz ネットワークが必要です。設定した AP パスワードで利用できるフォールバックホットスポット **reSpeaker 44mm Fallback Hotspot** が表示されます。 |

DSP の診断：`I2S_INACTIVE`（ResID 35、CmdID 24）で、アレイが I2S サンプルを交換しているかどうかを確認できます（`0` = アクティブ）。

## 代替案 — 音楽専用ファームウェア

ウェイクワードや音声アシスタントが不要な場合は、より軽量な**音楽専用** YAML（`respk44-media-player-pi.yaml`）を書き込むことができます。上記と同じ GitHub コンポーネント、プレースホルダー、ビルドおよび書き込み手順を使用しますが、マイク、ウェイクワード、音声アシスタントのブロックは含まれません。Music Assistant では同じように動作します（Sendspin プレーヤー）。HA のエンティティ一覧には、**Microphone mute**、**DSP firmware**、**Restart**、**Safe mode**、**Confirm Sendspin pairing**、**Fix I2S input packing**、および **reSpeaker 44mm** メディアプレーヤーが引き続き含まれますが、**Wake sound** スイッチと音声アシスタントはありません。音声制御には、上記の HA + VA または HA + VA + MA ファームウェアを使用してください。

## リソース

- プロジェクト（ファームウェア YAML とインストールに関する注意事項）：[KasunThushara/reSpeaker_44mm_music_assistant-](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-) および [INSTALL.md](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-/blob/main/INSTALL.md)
- [reSpeaker XVF3800 44mm と XIAO ESP32-S3 Plus の入門ガイド](https://wiki.seeedstudio.com/ja/respeaker_44mm_xiao_getting_started/)
- [reSpeaker XVF3800 44mm ファームウェアと Python 制御（GitHub）](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)
- [formatBCE/Respeaker-ESPHome-integration](https://github.com/formatBCE/Respeaker-ESPHome-integration) — `aic3104` および `respeaker_xvf3800` コンポーネント（参照 `2026.12.0`、GPL-3.0）
- [Music Assistant — Sendspin プレーヤープロバイダー](https://www.music-assistant.io/player-support/sendspin/)
- [Home Assistant Voice Preview Edition のサウンド](https://github.com/esphome/home-assistant-voice-pe/tree/dev/sounds) — ウェイクチャイム、CC BY 4.0
- ESPHome コンポーネント：[sendspin](https://esphome.io/components/sendspin/)、[speaker_source](https://esphome.io/components/media_player/speaker_source/)、[micro_wake_word](https://esphome.io/components/micro_wake_word/)、[voice_assistant](https://esphome.io/components/voice_assistant/)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
