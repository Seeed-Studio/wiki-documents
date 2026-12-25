---
description: "Convierte el reSpeaker XVF3800 de 44 mm con XIAO ESP32-S3 Plus en un satélite de voz de Home Assistant y un altavoz de Music Assistant mediante un único archivo YAML de ESPHome: palabra de activación local \"Okay Nabu\" y control por voz con Assist, además de reproducción de música sincronizada en varias habitaciones con Sendspin."
title: Home Assistant + Music Assistant con reSpeaker XVF3800 de 44 mm (XIAO ESP32-S3 Plus)
keywords:
  - reSpeaker 44mm
  - reSpeaker XVF3800
  - XIAO ESP32-S3 Plus
  - Home Assistant
  - Music Assistant
  - ESPHome
  - Sendspin
  - satélite de voz
  - palabra de activación
  - ESP32S3
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png
slug: /respeaker_44mm_ha_ma
sku: 100066841,100065276
last_update:
  date: 12/22/2026
  author: Kasun Thushara
createdAt: '2026-12-22'
updatedAt: '2026-12-22'
url: https://wiki.seeedstudio.com/es/respeaker_44mm_ha_ma/
---

# Home Assistant + Music Assistant con reSpeaker XVF3800 de 44 mm (XIAO ESP32-S3 Plus)

## Descripción general

En este tutorial, convertirás el **reSpeaker XVF3800 4-Mic Array de 44 mm con XIAO ESP32-S3 Plus** en un **satélite de voz de Home Assistant** y un **altavoz de Music Assistant**. Compilarás un firmware de ESPHome en un único archivo en una **Raspberry Pi** con el complemento **ESPHome Device Builder** de Home Assistant, lo flashearás, añadirás el dispositivo a Home Assistant, controlarás tu hogar con la palabra de activación **“Okay Nabu”** y reproducirás música sincronizada en varias habitaciones desde **Music Assistant** mediante **Sendspin**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={400} height="auto" /></p>

Esta página presenta dos variantes de firmware. Ambas utilizan el mismo formato YAML de un único archivo, así que elige la pestaña que se ajuste a tus necesidades: no es necesario flashear dos veces:

| Firmware | Archivo YAML | Asistente de voz de Home Assistant | Music Assistant (Sendspin) |
| --- | --- | --- | --- |
| **Solo HA + VA** | `respk44-ha-va-pi.yaml` | Sí — “Okay Nabu” + Assist | No |
| **HA + VA + MA** | `respk44-ha-va-ma-pi.yaml` | Sí — “Okay Nabu” + Assist | Sí — reproductor Sendspin |
| **Solo música** | `respk44-media-player-pi.yaml` | No | Sí — reproductor Sendspin |

- **Solo HA + VA** — convierte la placa en un satélite de voz para Home Assistant. Úsalo si no necesitas reproducir música.
- **HA + VA + MA** — combina el asistente de voz y el reproductor Sendspin de Music Assistant en una sola compilación.
- **Solo música** — una compilación más ligera sin micrófono, palabra de activación ni asistente de voz; consulta [Firmware solo para música](#alternativa--firmware-solo-para-música).

:::note
Los archivos YAML de esta página son **configuraciones de un único archivo**. Los dos componentes personalizados (`aic3104`, `respeaker_xvf3800`) se obtienen de `github://formatBCE/Respeaker-ESPHome-integration@2026.12.0` y el sonido de activación se descarga desde una URL durante la compilación, por lo que no necesitas copiar una carpeta `components/` o `sounds/` a la Raspberry Pi. Solo se utilizan marcadores de posición: nunca publiques credenciales reales.
:::

## Hardware necesario

| Elemento | Notas |
| --- | --- |
| reSpeaker XVF3800 de 44 mm con XIAO ESP32-S3 Plus | SKU **100066841** (PCBA) o **100065276** (con carcasa) |
| Altavoz de 4 Ω en el conector JST o auriculares en la toma de 3,5 mm | El amplificador LM48511 distorsiona por encima de ~2,5–3 W |
| Cable USB-C de **datos** | Para el primer flasheo: conéctalo al **puerto USB-C del propio XIAO** |
| Fuente de alimentación USB de 5 V | La placa funciona de forma autónoma una vez flasheada |
| Raspberry Pi con Home Assistant | Con el complemento **ESPHome Device Builder** (y Music Assistant para el firmware HA + VA + MA) |
| Red Wi-Fi de 2,4 GHz | El ESP32-S3 no dispone de radio de 5 GHz |

## Requisitos previos

### Software

| Software | Mínimo | Notas |
| --- | --- | --- |
| Home Assistant | Versión actual | Se presupone una instalación de Home Assistant OS en una Raspberry Pi |
| Complemento ESPHome Device Builder | **ESPHome 2026.11** o posterior (probado con 2026.11.2) | Sendspin, `speaker_source` e `i2s_mode: secondary`; utiliza la nueva interfaz de Device Builder con la vista visual de componentes y el editor YAML |
| Music Assistant | **2.11.0b4** o posterior | Solo para el firmware HA + VA + MA: protocolo Sendspin 1.0.0-rc1; el proveedor del reproductor Sendspin está integrado y habilitado de forma predeterminada |
| Google Chrome o Microsoft Edge | Versión actual | Necesario para flashear mediante [web.esphome.io](https://web.esphome.io/) |
| `dfu-util` | 0.11 | Solo es necesario si hay que volver a flashear el firmware del XVF3800 (Windows también necesita un controlador WinUSB/libusb mediante [Zadig](https://zadig.akeo.ie/)) |

### Red

- La Raspberry Pi (Home Assistant), el equipo que aloja Music Assistant y el reSpeaker deben estar en la **misma LAN/VLAN**.
- Debe permitirse **mDNS** (multidifusión). Para el firmware HA + VA + MA, el puerto TCP **8928** de la placa (servidor Sendspin) y el puerto TCP **8927** del servidor Music Assistant deben ser accesibles.
- Un SSID y una contraseña de Wi-Fi de **2,4 GHz** (el ESP32-S3 no admite 5 GHz).
- Acceso a Internet desde la Raspberry Pi durante la primera compilación (para descargar la cadena de herramientas ESP-IDF, los componentes de GitHub y el sonido de activación).
- Recomendado: una **reserva DHCP** para la placa (se conecta como `respeaker-44mm.local`).
- Si el equipo que aloja Home Assistant / Music Assistant tiene varias interfaces (por ejemplo, Ethernet + Wi-Fi en distintas subredes), utiliza la opción de IP manual en Music Assistant y configura su URL anunciada/base con una dirección a la que la placa pueda acceder.

### Firmware de la placa — Compilación I2S de 48 kHz (importante)

El XVF3800 **debe** ejecutar el **firmware I2S de 48 kHz**, en el que el XVF3800 genera BCLK, LRCLK y MCLK. Seeed distribuye dos imágenes I2S y **ambas indican la versión `1.0.0`**, por lo que el sensor “DSP firmware” no puede distinguirlas:

| Archivo en [`respeaker/reSpeaker_XVF3800_4MIC_44mm`](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) (`xmos_firmwares/i2s/`) | Reloj del bus | ¿Funciona? | `BLD_MSG` del registro de arranque |
| --- | --- | --- | --- |
| `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin` | 48 kHz | **Sí — usa esta** | `inthost-lr48…` |
| `respeaker_44mm_i2s_c16k2ch_v1.0.0.bin` | 16 kHz | No — audio distorsionado | `inthost-lr16-sqr-i2c` |

La imagen USB no genera ninguna señal de reloj I2S. Si el registro de arranque muestra `lr16` o la placa ejecuta la imagen USB, vuelve a flashearla con la imagen de 48 kHz siguiendo los pasos que se indican a continuación.

## Actualización del firmware XMOS (solo si es necesario)

El firmware I2S de 44 mm **no** expone USB DFU en modo normal; utiliza el **modo seguro**:

1. Apaga la placa por completo.
2. Pulsa y **mantén pulsado el botón de silencio** y vuelve a conectar la alimentación. Mantenlo pulsado hasta que el **LED rojo empiece a parpadear**: la placa estará entonces en modo seguro. Suelta el botón.
3. Conecta el **puerto USB-C del propio conjunto de micrófonos** (junto a la toma de 3,5 mm, *no* el USB-C del XIAO) a tu ordenador.
4. Descarga la imagen de 48 kHz desde el [repositorio de Seeed](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm) (`xmos_firmwares/i2s/respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`): utiliza *Download ZIP* o `git clone` (no uses “Save as” con el archivo `.bin` sin procesar). Comprueba que tenga **884.736 bytes**, MD5 `DD400F1956575B7ABD15701048C5955C`.
5. Flashea la imagen y reinicia la alimentación:

   ```bash
   dfu-util -l                                  # should list "reSpeaker DFU Upgrade"
   dfu-util -R -e -a 1 -D respeaker_44mm_i2s_c48k2ch_v1.0.0.bin
   ```

   En Windows, instala [`dfu-util`](https://dfu-util.sourceforge.net/) (versión `dfu-util-0.11-binaries`) y, si no se detecta el dispositivo DFU, asígnale WinUSB con [Zadig](https://zadig.akeo.ie/).

6. Desconecta la alimentación y vuelve a conectarla normalmente. Después de flashear el ESP32, puedes confirmar que el `BLD_MSG` del registro de arranque corresponde a la compilación `lr48`.

:::note
El YAML también fuerza el parámetro DSP `I2S_INPUT_PACKED = 0` mediante I2C en cada arranque (de lo contrario, el firmware de 44 mm utiliza de forma predeterminada la entrada empaquetada, que también produce ruido) y expone un botón **Fix I2S input packing** en Home Assistant.
:::

## Paso 1 — Instalar ESPHome Device Builder

1. En Home Assistant, ve a **Settings → Add-ons → Add-on Store**.
2. En **Official add-ons**, busca e instala **ESPHome Device Builder**.
3. Haz clic en **Start** y activa **Start on Boot**, **Watchdog** y **Show in Sidebar**.
4. Abre **ESPHome Device Builder** desde la barra lateral de Home Assistant.

La nueva interfaz de Device Builder (ESPHome 2026.6+) ofrece:

- una **vista visual de componentes** junto al editor YAML, para que puedas ver los componentes del dispositivo (I2C, I2S, altavoz, micrófono, palabra de activación, asistente de voz, scripts de LED, etc.) sin leer el YAML sin procesar;
- una **configuración inicial de Wi-Fi** en la que puedes introducir tu **SSID y contraseña**;
- un cuadro de diálogo de instalación con **flasheo mediante Web Serial**, **USB del lado del servidor** (para un XIAO conectado a la Raspberry Pi), **descarga desde web.esphome.io** y **descarga manual del archivo `.bin`**.

## Paso 2 — Crear el dispositivo

1. En ESPHome Device Builder, haz clic en **+ New Device** (o **Create Device**).

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/create_new_project.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Asígnale un nombre como **`respeaker-44mm`** o el que prefieras y selecciona la placa **Seeed Studio XIAO ESP32 S3 Plus** 

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_name.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/device_select.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

3. Cuando la configuración solicite los datos de Wi-Fi, introduce tu **SSID y contraseña de 2,4 GHz** (esta es también la configuración inicial de Wi-Fi en la nueva interfaz). Si lo prefieres, omítelo: establecerás los mismos valores en el YAML en el siguiente paso.
4. Cuando se te pida instalar o elegir una configuración, elige **editar el YAML** / omitir el contenido generado.

:::note
El asistente de la nueva interfaz guarda lo que escribes en `/config/esphome/secrets.yaml` (`wifi_ssid`, `wifi_password`). El YAML de un único archivo utiliza **marcadores de posición en línea** para Wi-Fi, la clave API, OTA y el punto de acceso de respaldo, así que copia tu SSID y contraseña en el bloque `wifi:`. También puedes sustituir los marcadores por `!secret wifi_ssid` / `!secret wifi_password` si quieres reutilizar los secretos del asistente.
:::

## Paso 3 — Pegar el YAML

Elimina la configuración generada y pega en el editor YAML el archivo YAML de la variante de firmware que quieras. Guárdalo (la vista visual de componentes se actualiza automáticamente).

- Elige la pestaña **Solo HA + VA** para usar la placa como satélite de voz de Home Assistant.
- Elige la pestaña **HA + VA + MA** para añadir la reproducción mediante Sendspin de Music Assistant al asistente de voz.

**Valores que debes sustituir (solo marcadores de posición: nunca publiques credenciales reales):**

| Marcador de posición | Dónde | Qué introducir |
| --- | --- | --- |
| `YOUR_WIFI_SSID` | `wifi.ssid` | El nombre de tu red Wi-Fi de **2,4 GHz** |
| `YOUR_WIFI_PASSWORD` | `wifi.password` | Tu contraseña de Wi-Fi |
| `CHANGE_ME_AP_PASSWORD` | `wifi.ap.password` | Contraseña del punto de acceso de respaldo, **mínimo 8 caracteres** |
| `CHANGE_ME_BASE64_API_KEY` | `api.encryption.key` | 32 bytes aleatorios en base64: genéralos con `openssl rand -base64 32` o con el generador de claves de ESPHome. **Debe ser base64 válido** o la validación fallará con el mensaje *“Formato de clave no válido; comprueba que utiliza base64.”* Home Assistant solicita esta clave cuando añades la integración de ESPHome |
| `CHANGE_ME_OTA_PASSWORD` | `ota.password` | Cualquier contraseña para futuras actualizaciones inalámbricas |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/wifi_and_other.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

Otros ajustes que puedes cambiar:

| Ajuste | Valor predeterminado | Notas |
| --- | --- | --- |
| `name` / `friendly_name` (en `substitutions:`) | `respeaker-44mm` / `reSpeaker 44mm` | Usa un nombre único para cada altavoz adicional (p. ej., `respeaker-44mm-2`, `reSpeaker 44mm Kitchen`) |
| `static_pairing_code` | `48293176` | Solo para el firmware HA + VA + MA: código de 8 dígitos para el emparejamiento verificado opcional en Music Assistant; usa un código diferente para cada unidad |
| `volume_max` | `85%` | Redúcelo si el altavoz distorsiona a un volumen alto |
| `sample_rate` | `"48000"` | Mantén 48 kHz para el firmware I2S de 48 kHz |

:::note
El firmware combinado HA + VA + MA también incluye la palabra de activación **Okay Nabu** y el asistente de voz. El proveedor de reproductor de Music Assistant (Sendspin) está integrado en Music Assistant y funciona junto con el asistente de voz; el volumen de la música se reduce automáticamente mientras habla el asistente. El firmware solo con HA + VA no tiene servidor Sendspin, por lo que el altavoz no aparecerá en Music Assistant.
:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="ha-va" label="Solo HA + VA" default>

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

## Paso 4 — Compilar y descargar el archivo `.bin`

1. Una vez guardado el YAML, haz clic en **Install** (o **Download**) en ESPHome Device Builder.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/download_firmware_bin.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Elige **Manual Download** y **Factory format (.bin)**: este es el archivo para el **primer flasheo por USB**.
3. Espera a que termine la compilación:
   - La **primera compilación** descarga aproximadamente 1,5 GB de la cadena de herramientas ESP-IDF (ESP-IDF 5.5.6) y los dos componentes de GitHub (`formatBCE/Respeaker-ESPHome-integration@2026.12.0`); en una Raspberry Pi 4 esto puede tardar **15–30 minutos o más**. Las compilaciones posteriores son incrementales.
   - El sonido de activación también se descarga una sola vez durante la compilación desde el repositorio de Home Assistant Voice PE.
4. Descarga en tu ordenador el archivo **`.bin` de fábrica** generado.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/factory_image.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

Si compilas desde la línea de comandos, los archivos de salida son:

- `firmware.factory.bin` — para flashear por USB o desde la web (primera vez)
- `firmware.ota.bin` — solo para actualizaciones inalámbricas

:::caution
Nunca cargues la imagen de fábrica mediante OTA por Wi-Fi.
:::

## Paso 5 — Flashear por USB (primera vez)

OTA solo funciona cuando ESPHome ya está en ejecución, por lo que el primer flasheo debe realizarse por USB.

**Opción A — web.esphome.io (desde tu ordenador)**

1. Conecta el **puerto USB-C del propio XIAO** a tu ordenador con un cable USB-C de **datos**.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/esp32_connect.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

2. Abre [https://web.esphome.io](https://web.esphome.io/) en Google Chrome o Microsoft Edge.
3. Haz clic en **Connect** y selecciona el puerto serie de la placa.
4. Haz clic en **Install** y elige el archivo `.bin` de fábrica que descargaste.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/bin_upload.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

5. Espera a que termine la instalación. 

**Opción B — USB del lado del servidor (desde la Raspberry Pi)**

Conecta el puerto USB-C del XIAO a la Raspberry Pi y, en ESPHome Device Builder, elige **Install → Plug into the computer running ESPHome Device Builder** y espera a que termine el flasheo.

Después del flasheo, la placa se conecta a la red Wi-Fi como **`respeaker-44mm.local`** (si es posible, asígnale una reserva DHCP en tu router).

## Paso 6 — Añadir a Home Assistant

1. Ve a **Settings → Devices & Services**.
2. **ESPHome** debería aparecer como una integración detectada para `reSpeaker 44mm`: haz clic en **Configure** y confirma.
3. Si no se detecta automáticamente, haz clic en **Add Integration → ESPHome** e introduce:
   - Host: `respeaker-44mm.local` o la dirección IP de la placa
   - Clave de cifrado: el valor que estableciste para `CHANGE_ME_BASE64_API_KEY`

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/add_intergration.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

4. La página del dispositivo muestra ahora:

| Entidad | Función |
| --- | --- |
| **reSpeaker 44mm** (`media_player`) | Reproductor multimedia local / destino de anuncios |
| **Microphone mute** (`switch`) | Silencia los micrófonos del XVF3800 y enciende el LED rojo |
| **Wake sound** (`switch`) | Activa el sonido de activación antes de que el asistente escuche (firmware HA + VA y HA + VA + MA) |
| **DSP firmware** (`sensor`) | Versión del firmware del XVF3800 (`1.0.0` para ambas imágenes I2S) |
| **Restart** / **Safe mode** (`button`) | Reinicia normalmente / en modo seguro |
| **Confirm Sendspin pairing** (`button`) | Abre la ventana de emparejamiento de Music Assistant durante 5 minutos (solo firmware HA + VA + MA) |
| **Fix I2S input packing** (`button`) | Vuelve a enviar `I2S_INPUT_PACKED = 0` al DSP |

## Paso 7 — Configurar la canalización del asistente de voz

La palabra de activación **«Okay Nabu»** se detecta en el dispositivo (microWakeWord). Home Assistant solo necesita la canalización de voz/asistente/TTS:

1. Ve a **Settings → Voice assistants** y haz clic en **Add assistant**.
2. Elige los motores de **Conversation agent**, **Speech-to-text** y **Text-to-speech**. Para empezar rápidamente, usa **Home Assistant Cloud** (Nabu Cloud, prueba gratuita de un mes), o motores locales como **Whisper**, **Home Assistant** / **Ollama** y **Piper**.
3. Guarda la canalización y abre la página del dispositivo **reSpeaker 44mm** en la integración **ESPHome**. Selecciona esta canalización del asistente para el dispositivo (también puedes elegir allí la variante de la palabra de activación **Okay Nabu**).
4. Di **«Okay Nabu»**. Después del sonido de activación, haz tu pregunta: el anillo LED muestra el estado:
   - **escuchando** → cian fijo
   - **pensando** → ámbar pulsante
   - **hablando (TTS)** → verde fijo
   - **error** → rojo pulsante
   - **inactivo** → azul tenue pulsante; **reproduciendo música** → verde fijo con brillo que sigue el volumen

El micrófono está silenciado cuando **Microphone mute** está activado; mientras esté silenciado, se ignora la detección de la palabra de activación.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/home_assistant_esphome.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>

## Paso 8 — Añadir a Music Assistant (firmware HA + VA + MA)

:::note
Este paso requiere el firmware **HA + VA + MA** (`respk44-ha-va-ma-pi.yaml`). El firmware solo HA + VA no tiene servidor Sendspin, por lo que no aparecerá en Music Assistant.
:::

1. Instala o activa **Music Assistant 2.11.0b4 o posterior** y abre su interfaz.
2. Ve a **Settings → Players**: el proveedor **Sendspin** está integrado y activado de forma predeterminada. En unos segundos, **reSpeaker 44mm** debería aparecer como reproductor Sendspin (`respeaker-44mm-player`).
   - **¿No se detecta?** Abre la configuración del proveedor Sendspin y añade la **dirección IP** de la placa en **Manual IP addresses for discovery**.
3. Inicia la reproducción de cualquier pista con ese reproductor seleccionado. El **acceso sin emparejar** funciona sin configuración adicional (*Connect unpaired*).
4. **Emparejamiento verificado opcional:** en Home Assistant, pulsa **Confirm Sendspin pairing** en el dispositivo y, a continuación, introduce el código de emparejamiento (`48293176` de forma predeterminada, o tu `static_pairing_code`) en Music Assistant antes de que transcurran **5 minutos**.

Comportamiento esperado:

- **Reproduciendo** → anillo LED **verde** fijo; el brillo sigue el volumen del reproductor multimedia.
- **Inactivo / en pausa** → **azul tenue pulsante**.
- **Microphone mute** apaga los micrófonos.
- Los botones físicos de volumen (conectados al XVF3800) cambian directamente la ganancia del códec y siguen funcionando con Sendspin; el volumen por software de ESPHome se multiplica sobre ese valor, por lo que `volume_max` es del 85 %.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/HA/music_assistant_interface.jpg" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={800} height="auto" /></p>


### Varios altavoces (multihabitación)

Un altavoz funciona por sí solo; la función multihabitación de Sendspin es opcional. Para cada unidad adicional, copia el YAML y asigna valores únicos a estos campos:

| Ajuste | Cambiar a |
| --- | --- |
| `name` (nombre de host, entidades) | `respeaker-44mm-2`, `-3`, … |
| `friendly_name` | p. ej., `reSpeaker 44mm Kitchen` |
| `static_pairing_code` | un código diferente de 8 dígitos por unidad |

Todas las unidades de la misma LAN aparecen como reproductores Sendspin independientes en Music Assistant; agrúpalas allí para reproducir contenido de forma sincronizada.

## Paso 9 — Verificar el primer arranque (registros)

Abre el dispositivo en ESPHome Device Builder y consulta **Logs** (o ejecuta `esphome logs` desde un PC). Un arranque correcto tiene este aspecto:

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
La línea `[I][sendspin.ws_server] Starting server on port: 8928` solo aparece en el firmware HA + VA + MA.
:::

Si ya añadiste las credenciales reales al YAML del dispositivo, no las pegues en incidencias públicas ni en wikis. Usa los marcadores anteriores en cualquier copia compartida.

## Solución de problemas

| Síntoma | Causa / solución |
| --- | --- |
| **Ruido fuerte / música o TTS distorsionados** | El XVF3800 ejecuta la imagen I2S de **16 kHz** (`BLD_MSG` contiene `lr16`) o la imagen USB → flashea `respeaker_44mm_i2s_c48k2ch_v1.0.0.bin`. Asegúrate también de que `I2S_INPUT_PACKED = 0` (se establece automáticamente al arrancar; hay un botón **Fix I2S input packing**). |
| Sin sonido ni errores | Firmware incorrecto (la imagen USB no tiene señales de reloj I2S) o no hay ningún altavoz conectado al conector JST de 4 Ω / jack de 3,5 mm. Comprueba `i2s_inactive=0` en el registro. |
| `I2S bus write failed` | Faltan las señales de reloj (firmware incorrecto) o hay un fallo en el cableado de la placa. |
| Zumbido / distorsión a volumen alto | Reduce `volume_max` (85 % de forma predeterminada): el LM48511 distorsiona por encima de aproximadamente 2,5–3 W. |
| El anillo LED permanece apagado | Comprueba el interruptor de enrutamiento de los LED (D11) y la línea de alimentación X0D33; la configuración controla los 24 LED mediante I2C. |
| Music Assistant no detecta el reproductor | Has flasheado el firmware solo HA + VA, o MA es anterior a la versión 2.11.0b4, no está en la misma LAN o mDNS + TCP 8928 están bloqueados; añade manualmente la IP de la placa en el proveedor Sendspin. Para música, flashea `respk44-ha-va-ma-pi.yaml`. |
| Falla la validación de la configuración: *Invalid key format, please check it's using base64* | Sustituye `CHANGE_ME_BASE64_API_KEY` en `api.encryption.key` por una clave base64 real de 32 bytes (`openssl rand -base64 32`). |
| La compilación falla al clonar `external_components` | La primera compilación necesita acceso a GitHub desde la Raspberry Pi. Comprueba el DNS y la conexión a Internet, o compila desde un PC usando la carpeta local `components/`. |
| La palabra de activación no funciona | El micrófono está silenciado (**Microphone mute** activado), el dispositivo no está conectado a la API de Home Assistant (microWakeWord se inicia cuando se conecta el cliente) o el registro del dispositivo muestra `Wake word detection stopped, restarting it` cada 10 s. |
| El asistente de voz no responde | No hay ninguna canalización de Assist asignada al dispositivo, o el agente de STT/TTS/conversación no está configurado en **Settings → Voice assistants**. |
| HA no puede detectar el dispositivo | Añade manualmente la integración ESPHome con `respeaker-44mm.local` o la IP y la clave de API. |
| OTA falla / agota el tiempo de espera | Usa la IP reservada por DHCP de la placa y la contraseña OTA. Solo se puede enviar `firmware.ota.bin` por Wi-Fi. |
| No se conecta a Wi-Fi | Debe ser una red de 2,4 GHz. Aparece un punto de acceso alternativo **reSpeaker 44mm Fallback Hotspot** con la contraseña de AP que configuraste. |

Diagnóstico en el DSP: `I2S_INACTIVE` (ResID 35, CmdID 24) indica si la matriz está intercambiando muestras I2S (`0` = activo).

## Alternativa: firmware solo para música

Si no necesitas la palabra de activación ni el asistente de voz, puedes flashear el YAML más ligero **solo para música** (`respk44-media-player-pi.yaml`). Utiliza los mismos componentes de GitHub, marcadores de posición y pasos de compilación y flasheo descritos anteriormente, pero elimina los bloques del micrófono, la palabra de activación y el asistente de voz. En Music Assistant se comporta de la misma manera (reproductor Sendspin). Su lista de entidades de HA sigue incluyendo **Microphone mute**, **DSP firmware**, **Restart**, **Safe mode**, **Confirm Sendspin pairing** y **Fix I2S input packing**, además del reproductor multimedia **reSpeaker 44mm**, pero no hay ningún interruptor **Wake sound** ni asistente de voz. Para el control por voz, utiliza el firmware HA + VA o HA + VA + MA descrito anteriormente.

## Recursos

- Proyecto (YAML del firmware y notas de instalación): [KasunThushara/reSpeaker_44mm_music_assistant-](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-) y [INSTALL.md](https://github.com/KasunThushara/reSpeaker_44mm_music_assistant-/blob/main/INSTALL.md)
- [Primeros pasos con reSpeaker XVF3800 44mm con XIAO ESP32-S3 Plus](https://wiki.seeedstudio.com/es/respeaker_44mm_xiao_getting_started/)
- [Firmware y control mediante Python de reSpeaker XVF3800 44mm (GitHub)](https://github.com/respeaker/reSpeaker_XVF3800_4MIC_44mm)
- [formatBCE/Respeaker-ESPHome-integration](https://github.com/formatBCE/Respeaker-ESPHome-integration) — componentes `aic3104` y `respeaker_xvf3800` (ref. `2026.12.0`, GPL-3.0)
- [Music Assistant — proveedor del reproductor Sendspin](https://www.music-assistant.io/player-support/sendspin/)
- [Sonidos de Home Assistant Voice Preview Edition](https://github.com/esphome/home-assistant-voice-pe/tree/dev/sounds) — sonido de activación, CC BY 4.0
- Componentes de ESPHome: [sendspin](https://esphome.io/components/sendspin/), [speaker_source](https://esphome.io/components/media_player/speaker_source/), [micro_wake_word](https://esphome.io/components/micro_wake_word/), [voice_assistant](https://esphome.io/components/voice_assistant/)

## Soporte técnico y debate sobre productos

¡Gracias por elegir nuestros productos! Estamos aquí para ofrecerte diferentes tipos de asistencia y garantizar que tu experiencia con nuestros productos sea lo más fluida posible. Ofrecemos varios canales de comunicación para atender diferentes preferencias y necesidades.

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
