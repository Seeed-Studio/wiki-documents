---
description: Transforme o reSpeaker XVF3800 44mm com XIAO ESP32-S3 Plus em um satélite de voz do Home Assistant e uma caixa de som do Music Assistant usando um único arquivo YAML do ESPHome — palavra de ativação local "Okay Nabu" e controle por voz com Assist, além de reprodução de música sincronizada em vários ambientes com Sendspin.
title: Home Assistant + Music Assistant com reSpeaker XVF3800 44mm (XIAO ESP32-S3 Plus)
keywords:
  - reSpeaker 44mm
  - reSpeaker XVF3800
  - XIAO ESP32-S3 Plus
  - Home Assistant
  - Music Assistant
  - ESPHome
  - Sendspin
  - satélite de voz
  - palavra de ativação
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png
slug: /respeaker_44mm_ha_ma
sku: 100066841,100065276
last_update:
  date: 12/22/2026
  author: Kasun Thushara
createdAt: '2026-12-22'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/pt-br/respeaker_44mm_ha_ma/
---

# Home Assistant + Music Assistant com reSpeaker XVF3800 44mm (XIAO ESP32-S3 Plus)

## Visão geral

Neste tutorial, você transformará o **reSpeaker XVF3800 4-Mic Array 44mm com XIAO ESP32-S3 Plus** em um **satélite de voz do Home Assistant** e uma **caixa de som do Music Assistant**. Você compilará um firmware ESPHome em um único arquivo em um **Raspberry Pi** com o complemento **ESPHome Device Builder** do Home Assistant, gravará o firmware, adicionará o dispositivo ao Home Assistant, controlará sua casa com a palavra de ativação **“Okay Nabu”** e transmitirá música sincronizada para vários ambientes a partir do **Music Assistant** usando **Sendspin**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={400} height="auto" /></p>

Esta página aborda duas variantes de firmware. Ambas usam o mesmo formato YAML de arquivo único, então escolha a aba que atende às suas necessidades — não é necessário gravar o firmware duas vezes:

| Firmware | Arquivo YAML | Assistente de voz do Home Assistant | Music Assistant (Sendspin) |
| --- | --- | --- | --- |
| **Somente HA + VA** | `respk44-ha-va-pi.yaml` | Sim — “Okay Nabu” + Assist | Não |
| **HA + VA + MA** | `respk44-ha-va-ma-pi.yaml` | Sim — “Okay Nabu” + Assist | Sim — reprodutor Sendspin |
| **Somente música** | `respk44-media-player-pi.yaml` | Não | Sim — reprodutor Sendspin |

- **Somente HA + VA** — transforma a placa em um satélite de voz para o Home Assistant. Use esta opção se não precisar reproduzir música.
- **HA + VA + MA** — combina o assistente de voz e o reprodutor Sendspin do Music Assistant em uma única compilação.
- **Somente música** — uma compilação mais leve, sem microfone, palavra de ativação ou assistente de voz; consulte [Firmware somente para música](#alternativa--firmware-somente-para-música).

:::note
Os arquivos YAML nesta página são **configurações de arquivo único**. Os dois componentes personalizados (`aic3104`, `respeaker_xvf3800`) são obtidos de `github://formatBCE/Respeaker-ESPHome-integration@2026.12.0` e o som de ativação é baixado de uma URL durante a compilação, portanto você não precisa copiar uma pasta `components/` ou `sounds/` para o Raspberry Pi. São usados apenas marcadores de posição — nunca publique credenciais reais.
:::

## Hardware necessário

| Item | Observações |
| --- | --- |
| reSpeaker XVF3800 44mm com XIAO ESP32-S3 Plus | SKU **100066841** (PCBA) ou **100065276** (com gabinete) |
| Alto-falante de 4 Ω no conector JST ou fones de ouvido na entrada de 3,5 mm | O amplificador LM48511 apresenta distorção acima de ~2,5–3 W |
| Cabo USB-C de **dados** | Para a primeira gravação — conecte à **própria porta USB-C do XIAO** |
| Fonte de alimentação USB de 5 V | A placa funciona de forma independente após a gravação |
| Raspberry Pi executando o Home Assistant | Com o complemento **ESPHome Device Builder** (e o Music Assistant para o firmware HA + VA + MA) |
| Rede Wi-Fi de 2,4 GHz | O ESP32-S3 não possui rádio de 5 GHz |

## Pré-requisitos

### Software

| Software | Mínimo | Observações |
| --- | --- | --- |
| Home Assistant | Versão atual | A configuração considerada é o Home Assistant OS em um Raspberry Pi |
| Complemento ESPHome Device Builder | **ESPHome 2026.11** ou mais recente (testado com 2026.11.2) | Sendspin, `speaker_source` e `i2s_mode: secondary`; usa a nova interface do Device Builder com a visualização de componentes e o editor YAML |
| Music Assistant | **2.11.0b4** ou mais recente | Somente para o firmware HA + VA + MA — protocolo Sendspin 1.0.0-rc1; o provedor do reprodutor Sendspin é integrado e ativado por padrão |
| Google Chrome ou Microsoft Edge | Versão atual | Necessário para gravar o firmware via [web.esphome.io](https://web.esphome.io/) |
| `dfu-util` | 0.11 | Necessário apenas se o firmware do XVF3800 precisar ser gravado novamente (no Windows, também é necessário um driver WinUSB/libusb via [Zadig](https://zadig.akeo.ie/)) |

### Rede

- O Raspberry Pi (Home Assistant), o host do Music Assistant e o reSpeaker devem estar na **mesma LAN/VLAN**.
- O **mDNS** (multicast) deve ser permitido. Para o firmware HA + VA + MA, a porta TCP **8928** deve estar acessível na placa (servidor Sendspin) e a porta TCP **8927** no servidor Music Assistant.
- Um SSID e uma senha de Wi-Fi de **2,4 GHz** (o ESP32-S3 não oferece suporte a 5 GHz).
- Acesso à internet a partir do Raspberry Pi durante a primeira compilação (para baixar o conjunto de ferramentas ESP-IDF, os componentes do GitHub e o som de ativação).
- Recomendado: uma **reserva DHCP** para a placa (ela se conecta como `respeaker-44mm.local`).
- Se o host do Home Assistant / Music Assistant tiver várias interfaces (por exemplo, Ethernet + Wi-Fi em sub-redes diferentes), use a opção de IP manual no Music Assistant e defina sua URL anunciada/base como um endereço que a placa possa acessar.

### Firmware da placa — compilação I2S de 48 kHz (importante)

O XVF3800 **deve** executar o **firmware I2S de 48 kHz**, no qual o XVF3800 gera BCLK, LRCLK e MCLK. A Seeed fornece duas imagens I2S e **ambas informam a versão `1.0.0`**, portanto o sensor “firmware DSP” não consegue diferenciá-las:

| Arquivo em [`respeaker/reSpeaker_XVF3800_4MIC_44mm`](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) (`xmos_firmwares/i2s/`) | Clock do barramento | Funciona? | `BLD_MSG` do registro de inicialização |
| --- | --- | --- | --- |
| `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin` | 48 kHz | **Sim — use este** | `inthost-lr48…` |
| `respeaker_44mm_i2s_c16k2ch_v1.0.0.bin` | 16 kHz | Não — áudio distorcido | `inthost-lr16-sqr-i2c` |

A imagem USB não gera nenhum sinal de clock I2S. Se o registro de inicialização mostrar `lr16` ou a placa estiver executando a imagem USB, grave novamente a imagem de 48 kHz seguindo as etapas abaixo.

## Atualização do firmware XMOS (somente se necessário)

O firmware I2S de 44 mm **não** disponibiliza USB DFU no modo normal; use o **modo de segurança**:

1. Desligue completamente a placa.
2. Pressione e **mantenha pressionado o botão Mute** e reconecte a alimentação. Continue pressionando até que o **LED vermelho comece a piscar** — a placa estará no modo de segurança. Solte o botão.
3. Conecte a **própria porta USB-C do conjunto de microfones** (ao lado da entrada de 3,5 mm — *não* a porta USB-C do XIAO) ao computador.
4. Baixe a imagem de 48 kHz do [repositório da Seeed](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) (`xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`) — use *Download ZIP* ou `git clone` (não use “Salvar como” no arquivo `.bin` bruto). Verifique se ele tem **884.736 bytes**, MD5 `DD400F1956575B7ABD15701048C5955C`.
5. Grave a imagem e desligue e ligue a alimentação:

   ```bash
   dfu-util -l                                  # should list "reSpeaker DFU Upgrade"
   dfu-util -R -e -a 1 -D respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
   ```

   No Windows, instale o [`dfu-util`](https://dfu-util.sourceforge.net/) (versão `dfu-util-0.11-binaries`) e, se o dispositivo DFU não for detectado, associe-o ao WinUSB com o [Zadig](https://zadig.akeo.ie/).

6. Desconecte a alimentação e reconecte-a normalmente. Após gravar o firmware no ESP32, você poderá confirmar no `BLD_MSG` do registro de inicialização que se trata da compilação `lr48`.

:::note
O YAML também força o parâmetro DSP `I2S_INPUT_PACKED = 0` via I2C a cada inicialização (caso contrário, o firmware de 44 mm usa entrada compactada por padrão, o que também produz ruído) e disponibiliza um botão **Fix I2S input packing** no Home Assistant.
:::

## Etapa 1 — Instalar o ESPHome Device Builder

1. No Home Assistant, acesse **Settings → Add-ons → Add-on Store**.
2. Em **Official add-ons**, procure e instale o **ESPHome Device Builder**.
3. Clique em **Start** e ative **Start on Boot**, **Watchdog** e **Show in Sidebar**.
4. Abra o **ESPHome Device Builder** na barra lateral do Home Assistant.

A nova interface do Device Builder (ESPHome 2026.6+) oferece:

- uma **visualização de componentes** ao lado do editor YAML, para que você possa ver os componentes do dispositivo (I2C, I2S, alto-falante, microfone, palavra de ativação, assistente de voz, scripts de LED, …) sem ler o YAML bruto;
- uma **configuração inicial de Wi-Fi** na qual você pode inserir seu **SSID e sua senha**;
- uma janela de instalação com **gravação via Web Serial**, **USB no servidor** (para um XIAO conectado ao Raspberry Pi), **download pelo web.esphome.io** e **download manual do arquivo `.bin`**.

## Etapa 2 — Criar o dispositivo

1. No ESPHome Device Builder, clique em **+ New Device** (ou **Create Device**).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/create_new_project.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Dê a ele um nome como **`respeaker-44mm`** ou outro de sua preferência e selecione a placa **Seeed Studio XIAO ESP32 S3 Plus** 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_name.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_select.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

3. Quando a configuração solicitar o Wi-Fi, insira seu **SSID e sua senha de 2,4 GHz** (esta também é a configuração inicial de Wi-Fi na nova interface). Se preferir, pule esta etapa — você definirá os mesmos valores no YAML na próxima etapa.
4. Quando solicitado a instalar ou escolher uma configuração, opte por **editar o YAML** / ignorar o conteúdo gerado.

:::note
O assistente da nova interface armazena o que você digita em `/config/esphome/secrets.yaml` (`wifi_ssid`, `wifi_password`). O YAML de arquivo único usa **marcadores de posição no próprio arquivo** para Wi-Fi, chave de API, OTA e ponto de acesso alternativo, portanto copie seu SSID e sua senha para o bloco `wifi:`. Como alternativa, substitua os marcadores por `!secret wifi_ssid` / `!secret wifi_password` se quiser reutilizar os segredos do assistente.
:::

## Etapa 3 — Colar o YAML

Exclua a configuração gerada e cole no editor YAML o YAML da variante de firmware desejada. Salve-o (a visualização de componentes é atualizada automaticamente).

- Escolha a aba **Somente HA + VA** para usar a placa como um satélite de voz do Home Assistant.
- Escolha a aba **HA + VA + MA** para adicionar a reprodução Sendspin do Music Assistant ao assistente de voz.

**Valores que você deve substituir (apenas marcadores de posição — nunca publique credenciais reais):**

| Marcador de posição | Onde | O que inserir |
| --- | --- | --- |
| `YOUR_WIFI_SSID` | `wifi.ssid` | O nome da sua rede Wi-Fi de **2,4 GHz** |
| `YOUR_WIFI_PASSWORD` | `wifi.password` | Sua senha de Wi-Fi |
| `CHANGE_ME_AP_PASSWORD` | `wifi.ap.password` | Senha do ponto de acesso alternativo, **mínimo de 8 caracteres** |
| `CHANGE_ME_BASE64_API_KEY` | `api.encryption.key` | 32 bytes aleatórios em base64 — gere com `openssl rand -base64 32` ou com o gerador de chaves do ESPHome. **Deve ser base64 válido**, caso contrário a validação falhará com a mensagem *“Formato de chave inválido, verifique se está usando base64.”* O Home Assistant solicita essa chave quando você adiciona a integração ESPHome |
| `CHANGE_ME_OTA_PASSWORD` | `ota.password` | Qualquer senha para futuras atualizações sem fio |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/wifi_and_other.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

Configurações adicionais que você pode querer alterar:

| Configuração | Padrão | Observações |
| --- | --- | --- |
| `name` / `friendly_name` (em `substitutions:`) | `respeaker-44mm` / `reSpeaker 44mm` | Defina valores exclusivos para cada alto-falante adicional (por exemplo, `respeaker-44mm-2`, `reSpeaker 44mm Kitchen`) |
| `static_pairing_code` | `48293176` | Somente firmware HA + VA + MA — código de 8 dígitos para o pareamento verificado opcional no Music Assistant; use um código diferente para cada unidade |
| `volume_max` | `85%` | Reduza-o se o alto-falante apresentar distorção em volume alto |
| `sample_rate` | `"48000"` | Mantenha 48 kHz para o firmware I2S de 48 kHz |

:::note
O firmware combinado HA + VA + MA também inclui a palavra de ativação **Okay Nabu** e o assistente de voz. O provedor de reprodução do Music Assistant (Sendspin) é integrado ao Music Assistant e funciona junto com o assistente de voz; o volume da música é reduzido automaticamente enquanto o assistente fala. O firmware somente HA + VA não possui servidor Sendspin, portanto o alto-falante não aparecerá no Music Assistant.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="ha-va" label="Somente HA + VA" default>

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

## Etapa 4 — Compile e baixe o arquivo `.bin`

1. Com o YAML salvo, clique em **Install** (ou **Download**) no ESPHome Device Builder.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/download_firmware_bin.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Escolha **Manual Download** e **Factory format (.bin)** — este é o arquivo para a **primeira gravação via USB**.
3. Aguarde a compilação terminar:
   - A **primeira compilação** baixa cerca de 1,5 GB da cadeia de ferramentas ESP-IDF (ESP-IDF 5.5.6) e os dois componentes do GitHub (`formatBCE/Respeaker-ESPHome-integration@2026.12.0`); em um Raspberry Pi 4, isso pode levar **15 a 30 minutos ou mais**. As compilações posteriores são incrementais.
   - O som de ativação também é baixado uma única vez durante a compilação, a partir do repositório Home Assistant Voice PE.
4. Baixe o arquivo **`.bin` de fábrica** gerado para o seu computador.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/factory_image.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

Se você compilar pela linha de comando, os arquivos gerados serão:

- `firmware.factory.bin` — para gravação via USB / navegador (primeira vez)
- `firmware.ota.bin` — somente para atualizações sem fio

:::caution
Nunca envie a imagem de fábrica por OTA via Wi-Fi.
:::

## Etapa 5 — Grave via USB (primeira vez)

A atualização OTA só funciona quando o ESPHome já está em execução, portanto a primeira gravação deve ser feita via USB.

**Opção A — web.esphome.io (pelo seu computador)**

1. Conecte a **própria porta USB-C do XIAO** ao computador com um cabo USB-C **de dados**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/esp32_connect.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Abra [https://web.esphome.io](https://web.esphome.io/) no Google Chrome ou Microsoft Edge.
3. Clique em **Connect** e selecione a porta serial da placa.
4. Clique em **Install** e escolha o arquivo `.bin` de fábrica que você baixou.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/bin_upload.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

5. Aguarde a instalação terminar. 

**Opção B — USB no servidor (pelo Raspberry Pi)**

Conecte a porta USB-C do XIAO ao Raspberry Pi e, no ESPHome Device Builder, escolha **Install → Plug into the computer running ESPHome Device Builder** e aguarde a conclusão da gravação.

Após a gravação, a placa se conecta ao Wi-Fi como **`respeaker-44mm.local`** (se possível, reserve um endereço DHCP para ela no roteador).

## Etapa 6 — Adicione ao Home Assistant

1. Acesse **Settings → Devices & Services**.
2. **ESPHome** deve aparecer como uma integração descoberta para `reSpeaker 44mm` — clique em **Configure** e confirme.
3. Se não for descoberto automaticamente, clique em **Add Integration → ESPHome** e informe:
   - Host: `respeaker-44mm.local` ou o endereço IP da placa
   - Chave de criptografia: o valor definido para `CHANGE_ME_BASE64_API_KEY`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/add_intergration.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

4. A página do dispositivo agora disponibiliza:

| Entidade | Função |
| --- | --- |
| **reSpeaker 44mm** (`media_player`) | Reprodutor de mídia local / destino de anúncios |
| **Microphone mute** (`switch`) | Silencia os microfones do XVF3800 e acende o LED vermelho |
| **Wake sound** (`switch`) | Ativa o som de ativação antes de o assistente começar a ouvir (firmware HA + VA e HA + VA + MA) |
| **DSP firmware** (`sensor`) | Versão do firmware do XVF3800 (`1.0.0` para ambas as imagens I2S) |
| **Restart** / **Safe mode** (`button`) | Reinicia normalmente / em modo de segurança |
| **Confirm Sendspin pairing** (`button`) | Abre a janela de pareamento do Music Assistant por 5 minutos (somente firmware HA + VA + MA) |
| **Fix I2S input packing** (`button`) | Reenvia `I2S_INPUT_PACKED = 0` ao DSP |

## Etapa 7 — Configure o pipeline do assistente de voz

A palavra de ativação **“Okay Nabu”** é detectada no dispositivo (microWakeWord). O Home Assistant precisa apenas do pipeline de fala/assistente/TTS:

1. Acesse **Settings → Voice assistants** e clique em **Add assistant**.
2. Escolha os mecanismos de **Conversation agent**, **Speech-to-text** e **Text-to-speech**. Para começar rapidamente, use o **Home Assistant Cloud** (Nabu Cloud, teste gratuito de um mês) ou mecanismos locais como **Whisper**, **Home Assistant** / **Ollama** e **Piper**.
3. Salve o pipeline e abra a página do dispositivo **reSpeaker 44mm** na integração **ESPHome**. Selecione esse pipeline de assistente para o dispositivo (você também pode escolher a variante da palavra de ativação **Okay Nabu** nessa página).
4. Diga **“Okay Nabu”**. Após o som de ativação, faça sua pergunta — o anel de LEDs mostra o estado:
   - **ouvindo** → ciano fixo
   - **pensando** → âmbar pulsante
   - **falando (TTS)** → verde fixo
   - **erro** → vermelho pulsante
   - **ocioso** → azul fraco pulsante; **reproduzindo música** → verde fixo com brilho proporcional ao volume

O microfone fica silenciado quando **Microphone mute** está ativado — a detecção da palavra de ativação é ignorada enquanto ele estiver silenciado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/home_assistant_esphome.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

## Etapa 8 — Adicione ao Music Assistant (firmware HA + VA + MA)

:::note
Esta etapa requer o firmware **HA + VA + MA** (`respk44-ha-va-ma-pi.yaml`). O firmware somente HA + VA não possui servidor Sendspin, portanto não aparecerá no Music Assistant.
:::

1. Instale/ative o **Music Assistant 2.11.0b4 ou mais recente** e abra sua interface.
2. Acesse **Settings → Players** — o provedor **Sendspin** é integrado e ativado por padrão. Em alguns segundos, **reSpeaker 44mm** deve aparecer como um reprodutor Sendspin (`respeaker-44mm-player`).
   - **Não foi descoberto?** Abra as configurações do provedor Sendspin e adicione o **endereço IP** da placa em **Manual IP addresses for discovery**.
3. Com esse reprodutor selecionado, inicie a reprodução de qualquer faixa. O **acesso sem pareamento** funciona imediatamente (*Connect unpaired*).
4. **Pareamento verificado opcional:** no Home Assistant, pressione **Confirm Sendspin pairing** no dispositivo e, em seguida, insira o código de pareamento (`48293176` por padrão, ou seu `static_pairing_code`) no Music Assistant em até **5 minutos**.

Comportamento esperado:

- **Reproduzindo** → anel de LEDs **verde** fixo; o brilho acompanha o volume do reprodutor de mídia.
- **Ocioso / pausado** → **azul fraco pulsante**.
- **Microphone mute** desliga os microfones.
- Os botões físicos de volume (conectados ao XVF3800) alteram diretamente o ganho do codec e continuam funcionando com o Sendspin; o volume de software do ESPHome é aplicado como multiplicador adicional, por isso `volume_max` é 85%.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/music_assistant_interface.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>


### Vários alto-falantes (vários ambientes)

Um alto-falante funciona sozinho — o uso do Sendspin em vários ambientes é opcional. Para cada unidade adicional, copie o YAML e defina valores exclusivos para:

| Configuração | Altere para |
| --- | --- |
| `name` (nome do host, entidades) | `respeaker-44mm-2`, `-3`, … |
| `friendly_name` | por exemplo, `reSpeaker 44mm Kitchen` |
| `static_pairing_code` | um código diferente de 8 dígitos para cada unidade |

Todas as unidades na mesma LAN aparecem como reprodutores Sendspin separados no Music Assistant; agrupe-as nele para reprodução sincronizada.

## Etapa 9 — Verifique a primeira inicialização (registros)

Abra o dispositivo no ESPHome Device Builder e visualize **Logs** (ou use `esphome logs` em um PC). Uma inicialização normal se parece com isto:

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
A linha `[I][sendspin.ws_server] Starting server on port: 8928` aparece somente no firmware HA + VA + MA.
:::

Se você já adicionou o YAML do dispositivo com credenciais reais, não as cole em relatos de problemas públicos ou wikis. Use os marcadores acima em qualquer cópia compartilhada.

## Solução de problemas

| Sintoma | Causa / solução |
| --- | --- |
| **Ruído alto / música ou TTS distorcidos** | O XVF3800 está executando a imagem I2S de **16 kHz** (`BLD_MSG` contém `lr16`) ou a imagem USB → grave `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`. Verifique também se `I2S_INPUT_PACKED = 0` (definido automaticamente na inicialização; há um botão **Fix I2S input packing**). |
| Sem som, sem erros | Firmware incorreto (a imagem USB não possui sinais de clock I2S) ou nenhum alto-falante conectado ao conector JST de 4 Ω / conector de 3,5 mm. Verifique `i2s_inactive=0` no registro. |
| `I2S bus write failed` | Sinais de clock ausentes (firmware incorreto) ou falha na fiação da placa. |
| Zumbido / distorção em volume alto | Reduza `volume_max` (padrão de 85%) — o LM48511 apresenta distorção acima de aproximadamente 2,5–3 W. |
| O anel de LEDs permanece apagado | Verifique a chave de roteamento dos LEDs (D11) e a linha de alimentação X0D33; a configuração controla os 24 LEDs via I2C. |
| O Music Assistant não encontra o reprodutor | Você gravou o firmware somente HA + VA, ou o MA é anterior à versão 2.11.0b4, não está na mesma LAN ou mDNS + TCP 8928 estão bloqueados; adicione o IP da placa manualmente no provedor Sendspin. Para música, grave `respk44-ha-va-ma-pi.yaml`. |
| Falha na validação da configuração: *Formato de chave inválido, verifique se está usando base64* | Substitua `CHANGE_ME_BASE64_API_KEY` em `api.encryption.key` por uma chave base64 real de 32 bytes (`openssl rand -base64 32`). |
| Falha na compilação ao clonar `external_components` | A primeira compilação precisa de acesso ao GitHub a partir do Raspberry Pi. Verifique o DNS/a internet ou compile em um PC usando a pasta local `components/`. |
| A palavra de ativação não é acionada | O microfone está silenciado (**Microphone mute** ativado), o dispositivo não está conectado à API do Home Assistant (o microWakeWord inicia quando o cliente se conecta) ou o registro do dispositivo mostra `Wake word detection stopped, restarting it` a cada 10 s. |
| O assistente de voz não responde | Nenhum pipeline Assist foi atribuído ao dispositivo ou o agente de STT/TTS/conversação não está configurado em **Settings → Voice assistants**. |
| O HA não consegue descobrir o dispositivo | Adicione a integração ESPHome manualmente com `respeaker-44mm.local` ou o IP + chave de API. |
| A atualização OTA falha / expira | Use o IP reservado por DHCP da placa e a senha OTA. Somente `firmware.ota.bin` pode ser enviado via Wi-Fi. |
| O Wi-Fi não conecta | A rede deve ser de 2,4 GHz. Um ponto de acesso alternativo **reSpeaker 44mm Fallback Hotspot** aparece com a senha de AP que você configurou. |

Diagnóstico no DSP: `I2S_INACTIVE` (ResID 35, CmdID 24) informa se o conjunto está trocando amostras I2S (`0` = ativo).

## Alternativa — Firmware somente para música

Se você não precisa da palavra de ativação nem do assistente de voz, pode gravar o YAML mais leve **somente para música** (`respk44-media-player-pi.yaml`). Ele usa os mesmos componentes do GitHub, marcadores de posição e etapas de compilação e gravação descritos acima, mas remove os blocos de microfone, palavra de ativação e assistente de voz. No Music Assistant, ele funciona da mesma maneira (reprodutor Sendspin). Sua lista de entidades do HA ainda inclui **Microphone mute**, **DSP firmware**, **Restart**, **Safe mode**, **Confirm Sendspin pairing** e **Fix I2S input packing**, além do reprodutor de mídia **reSpeaker 44mm**, mas não há o interruptor **Wake sound** nem assistente de voz. Para controle por voz, use o firmware HA + VA ou HA + VA + MA descrito acima.

## Recursos

- Projeto (YAML do firmware e notas de instalação): [KasunThushara/reSpeaker_44mm_music_assistant-](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-) e [INSTALL.md](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-/blob/main/INSTALL.md)
- [Primeiros passos com o reSpeaker XVF3800 44mm com XIAO ESP32-S3 Plus](https://wiki.seeedstudio.com/pt-br/respeaker_44mm_xiao_getting_started/)
- [Firmware e controle em Python do reSpeaker XVF3800 44mm (GitHub)](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)
- [formatBCE/Respeaker-ESPHome-integration](https://github.com/formatBCE/Respeaker-ESPHome-integration) — componentes `aic3104` e `respeaker_xvf3800` (ref. `2026.12.0`, GPL-3.0)
- [Music Assistant — provedor do reprodutor Sendspin](https://www.music-assistant.io/player-support/sendspin/)
- [Sons do Home Assistant Voice Preview Edition](https://github.com/esphome/home-assistant-voice-pe/tree/dev/sounds) — som de ativação, CC BY 4.0
- Componentes do ESPHome: [sendspin](https://esphome.io/components/sendspin/), [speaker_source](https://esphome.io/components/media_player/speaker_source/), [micro_wake_word](https://esphome.io/components/micro_wake_word/), [voice_assistant](https://esphome.io/components/voice_assistant/)

## Suporte técnico e discussão sobre produtos

Agradecemos por escolher nossos produtos! Estamos aqui para oferecer diferentes tipos de suporte e garantir que sua experiência com nossos produtos seja a mais tranquila possível. Oferecemos vários canais de comunicação para atender a diferentes preferências e necessidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
