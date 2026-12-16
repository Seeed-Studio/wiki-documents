---
description: Build a Muse Gadget on the reSpeaker XVF3800 + XIAO ESP32-S3 — flash the XMOS I2S firmware, build the upstream Muse Gadget SDK with ESP-IDF v6.0.3, pair over BLE, and send push-to-talk voice notes to your Muse VM.
title: Muse Gadget on reSpeaker XVF3800
keywords:
  - reSpeaker
  - reSpeaker XVF3800
  - XIAO ESP32-S3
  - Muse
  - Voice Assistant
  - Push-to-talk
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
url: https://wiki.seeedstudio.com/respeaker_xvf3800_muse_gadget/
---

## Introduction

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

This project turns the **reSpeaker XVF3800** 4-mic array and a **XIAO ESP32-S3** into a **Muse Gadget**. The gadget pairs with the Muse phone app over BLE, joins your Wi-Fi network, and holds an encrypted Noise session to your Muse VM in the cloud.

- **Hold** the button: record a voice note. Muse transcribes it and replies in the Muse app.
- **Tap** (release within about 0.3 s): start a live voice call, only if the firmware is built with `CONFIG_MUSE_REALTIME_VOICE`.
- **Tap** again: hang up.

At a glance, the data path looks like this:

```text
XIAO ESP32-S3 ──BLE──> Muse app (pairing)
      │
      └──Wi-Fi──> encrypted Noise session ──> Muse VM
                        │
                        ├── /link-control : device.health, voice.configure, …
                        └── /chat/stream  : voice note → transcript → reply
```

The XIAO is the **I2S master**; the XVF3800 runs the **I2S slave 16 kHz** firmware and owns its 12-LED ring and amplifier. The `seeed-respeaker-xvf3800` port is **upstream**: PR [#592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592) (ring, talk button, mute, volume, I2S audio) and PR [#612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612) (TCP MSS and idle-session liveness) are merged, so **no fork is needed**.



<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/front-xiao.jpg" alt="reSpeaker XVF3800 with XIAO ESP32-S3" width={600} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
    </a>
</div>

## Features

- **Quad-microphone far-field capture** — the XVF3800 handles AEC, AGC, beamforming, de-reverberation, DoA and noise suppression.
- **Push-to-talk voice notes** — hold the XIAO BOOT button, speak, release.
- **Status ring** — the XVF3800's 12 WS2812 LEDs show advertising, connecting, connected and error states.
- **Hardware mute** — the XVF3800's Mute button is read over I2C through `X0D30`; muted or unreadable audio is dropped before it reaches Muse.
- **Volume control** — 0–100% mapped evenly in dB from −36 dB to +9 dB; 0% mutes the DAC.
- **Encrypted session** — BLE for setup, then a Noise session over Wi-Fi.
- **Text replies in the Muse app** — the stock upstream build shows replies as text. Spoken replies are an optional firmware addition (see [Optional: spoken replies](#optional-spoken-replies-tts)).
- **Optional live calls** — with `CONFIG_MUSE_REALTIME_VOICE` built in, a short tap starts or ends a half-duplex call.

## What You Need

| Item | Notes |
|---|---|
| **reSpeaker XVF3800 4-Mic Array with XIAO ESP32-S3** | Use the SKU with the **pre-soldered XIAO ESP32-S3**, 8 MB flash and 8 MB octal PSRAM. Versions without the XIAO are not supported. |
| **USB-C data cable** | The XIAO exposes native USB Serial/JTAG (`303a:1001`). |
| **JST 5 W speaker** (or 3.5 mm headphones) | The XVF3800's amplifier drives the JST connector. |
| **2.4 GHz Wi-Fi** | 5 GHz-only networks will not work. |
| **Phone with the Muse app** | Android or iPhone, signed in to your Muse account. |
| **Computer** | Windows, macOS or Linux, with a free USB port. |
| **Muse SDK token** | Starts with `mgst_` and is 48 characters long. |
| **Optional: AssemblyAI or Groq key** | Only for the optional spoken-reply (TTS) build. |
| **Optional: Grove Button** | External push-to-talk button. See [Optional external talk button](#optional-external-talk-button-grove-button). |

## Hardware Preparation

### Antenna

The XIAO has its own PCB antenna; attach the external antenna if your kit includes one. Keep the board clear of metal and use a 2.4 GHz access point.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/antenna.PNG" alt="XIAO antenna connection" width={600} height="auto" /></p>

### Microphone orientation

The microphone inlet (the side with the Seeed Studio logo) should face the room or the person speaking. Keep the 66 mm array unobstructed.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/mic-outlet.png" alt="Microphone inlet on the reSpeaker XVF3800" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/xiao-xvf.jpg" alt="reSpeaker XVF3800 with the XIAO ESP32-S3 fitted" width={600} height="auto" /></p>

### Pinout

The XIAO is the I2S master. The XVF3800 runs the 16 kHz I2S-slave firmware and keeps ownership of its LEDs, mute button and amplifier.

| Signal | XIAO GPIO |
|---|---|
| I2S BCLK | 8 |
| I2S WS / LRCLK | 7 |
| I2S data out (ESP32 → XVF3800) | 44 |
| I2S data in (XVF3800 → ESP32) | 43 |
| I2C SDA | 5 |
| I2C SCL | 6 |
| XMOS I2C address | `0x2C` |
| AIC3104 codec address | `0x18` |
| BOOT button | 0 (active low, internal pull-up) |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/respeaker_xvf3800_usb/pinout.jpg" alt="XIAO ESP32-S3 pinout on the reSpeaker XVF3800" width={900} height="auto" /></p>

### Optional external talk button (Grove Button)

You can add a [Grove Button](https://www.seeedstudio.com/Grove-Button.html) for push-to-talk instead of the XIAO's BOOT button.

| Grove Button | XIAO | GPIO |
|---|---|---|
| GND | GND | — |
| VCC | **D3** | 4 (driven high) |
| SIG | **D0** | 1 (input, active high) |
| NC | — | — |

The stock overlay keeps XIAO BOOT enabled on GPIO0 and active low. To use the Grove Button, comment out the two BOOT lines in `devices/sdkconfig.seeed-respeaker-xvf3800` and add these options to the **build** `sdkconfig`, then rebuild:

```ini
CONFIG_HOMEHUB_BUTTON_GPIO=1
CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH=y
CONFIG_HOMEHUB_BUTTON_POWER_GPIO=4
CONFIG_HOMEHUB_BUTTON_LABEL="TALK"
```

The firmware drives GPIO4 high to power the module and reads GPIO1 with a pull-down. Other free GPIOs work if you change the values.

## Software Preparation

### 1. Install the Muse app

Install **Muse from Meta** (developer: **Meta Platforms, Inc.**):

- **iPhone / iPad:** [Muse from Meta on the App Store](https://apps.apple.com/us/app/muse-from-meta/id6760173601) (iOS/iPadOS 18.0 or later).
- **Android:** search for **Muse from Meta** on Google Play, or use the official download hub at [muse.ai/join](https://muse.ai/join).

Sign in with your Muse account. The phone app is required for BLE pairing even if you also use Muse on the web. Muse launched in the US and Canada; if the app is unavailable in your region, the phone pairing flow will not be available.

### 2. Create an SDK token

1. Open [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) and sign in.
2. Create a new **SDK token**.
3. Copy the token. It starts with `mgst_` and is 48 characters long.

> **Important:** Treat the SDK token as a secret. It is embedded in the firmware image, so do not commit it, paste it into an issue, or share a build directory that contains it. Revoke and rotate it at the same page if it leaks.

You will put the token into the **build directory's generated `sdkconfig`** (which is gitignored), never into a tracked overlay file.

### 3. Turn on Developer mode in the app

In the Muse app:

1. Open **Settings → Devices**.
2. Turn on **Developer mode**.
3. Make sure **Allow community devices** is enabled.

Community pairing uses an explicit button press on the gadget instead of manufacturer attestation, so set the gadget up on a trusted network.

### 4. Install the build tools

You need:

- **Git**
- **Python 3**
- **ESP-IDF v6.0.3** with the `esp32s3` target
- **dfu-util** only if you need to update the XVF3800's XMOS firmware

Install ESP-IDF v6.0.3:

```sh
git clone -b v6.0.3 --recursive https://github.com/espressif/esp-idf.git
cd esp-idf
./install.sh esp32s3      # Windows: install.bat esp32s3
. ./export.sh             # Windows: export.bat
```

> **Note:** ESP-IDF v6.0.3 is required. v6.0.2 can compile with `CONFIG_MBEDTLS_CERTIFICATE_BUNDLE_CROSS_SIGNED_VERIFY=n`, but that is not a production configuration.

On Windows, `tools/board.sh` is a bash script. Either run it from **Git Bash** after sourcing ESP-IDF's `export.sh`, or use the `idf.py` commands shown below from the **ESP-IDF PowerShell** shortcut.

### 5. Install dfu-util

Install `dfu-util` for the XMOS firmware update:

- **Windows:** download the `dfu-util` binaries, add `dfu-util.exe` to `PATH`, and use **Zadig** to install **WinUSB** if `dfu-util -l` cannot open the device.
- **macOS:** `brew install dfu-util`
- **Linux:** `sudo apt install dfu-util` and add the vendor udev rule:

  ```sh
  SUBSYSTEM=="usb", ATTRS{idVendor}=="2886", MODE="0666", GROUP="plugdev"
  ```

## Update the XVF3800 Firmware

The XIAO is the I2S master, so the XVF3800 must run the **I2S-slave, 16 kHz** image. The default USB-audio image, the 48 kHz image and the I2S-master image do not work with this firmware.

Use Seeed's baseline image:

```text
xmos_firmwares/i2s/respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

from [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY). Newer same-major 16 kHz I2S-slave images may work; keep the stock two-channel output routing.

### Enter Safe Mode

The I2S image does not expose USB audio, so DFU is done from Safe Mode:

1. Power the reSpeaker off completely.
2. Press and hold the **Mute** button.
3. Reconnect power while holding Mute.
4. The red LED blinks: Safe Mode is active.

Connect the USB-C cable to the **XMOS USB-C port** (the one near the 3.5 mm jack), not the XIAO's port.

### Flash the image

```sh
dfu-util -R -e -a 1 -D respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin
```

If your image requires I2C DFU instead, follow the [vendor DFU guide](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY/blob/master/xmos_firmwares/dfu_guide.md).

### Verify

The Muse firmware logs the version at boot:

```text
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
```

You can also run `xvf_host VERSION` with the vendor's control tool.

> **Note:** Flashing the XIAO does **not** update the XMOS firmware. The ESP32 accepts a same-major image with a minimum version of 1.0.9, but `VERSION` alone does not prove the image family, channel routing or output configuration.

### Firmware summary

| Part | Firmware | Notes |
|---|---|---|
| XMOS XVF3800 | `respeaker_xvf3800_i2s_slave_v1.0.9_16k.bin` | 16 kHz I2S slave; newer same-major 16 kHz I2S-slave images may work |
| XIAO ESP32-S3 | upstream `main`, December 2026 or later | Includes #592 and #612 |
| Optional TTS | PR #593 / a fork build | Not merged upstream; replies are text-only without it |

## Build the Firmware

### 1. Clone the repository

```sh
git clone https://github.com/facebookincubator/muse-gadget-sdk.git
cd muse-gadget-sdk/esp32
```

### 2. Build the XVF3800 profile

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

On Windows without a bash shell, use `idf.py` directly from `esp32/`:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" build
```

### 3. Add your SDK token

```sh
idf.py -B build-seeed-respeaker-xvf3800 menuconfig
```

Go to **ESP32 Device SDK → Muse Gadgets SDK token**, paste the `mgst_…` token, save, and exit. Rebuild:

```sh
tools/board.sh seeed-respeaker-xvf3800 build
```

> **Tip:** You can also edit `build-seeed-respeaker-xvf3800/sdkconfig` directly and set `CONFIG_GADGET_SDK_TOKEN="mgst_…"`. That file is gitignored. Do not put the token in `devices/sdkconfig.seeed-respeaker-xvf3800`, which is tracked.

The generated `build-*/sdkconfig` overrides the overlay. After changing `devices/sdkconfig.seeed-respeaker-xvf3800`, update or delete the generated `sdkconfig`.

The image is written to:

```text
esp32/build-seeed-respeaker-xvf3800/muse-gadget.bin
```

## Flash and Monitor

Find the XIAO's port first. On Windows it is a `COM` port; on macOS `/dev/cu.usbmodem*`; on Linux `/dev/ttyACM*`.

```sh
tools/board.sh seeed-respeaker-xvf3800 flash COM8
```

Or, with `idf.py`:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -DIDF_TARGET=esp32s3 -DSDKCONFIG=build-seeed-respeaker-xvf3800/sdkconfig -DSDKCONFIG_DEFAULTS="sdkconfig.defaults;devices/sdkconfig.seeed-respeaker-xvf3800" -p COM8 flash
```

Replace `COM8` with the XIAO's port. If flashing cannot connect, hold **BOOT**, tap **RESET**, release **BOOT**, and try again. Close any serial monitor that is holding the port.

> **Note:** Reflashing keeps the pairing and Wi-Fi credentials in NVS. `idf.py erase-flash` wipes them.

Open the monitor:

```sh
tools/board.sh seeed-respeaker-xvf3800 monitor COM8
```

or:

```sh
idf.py -B build-seeed-respeaker-xvf3800 -p COM8 monitor
```

Press `Ctrl+]` to exit the monitor.

## Pair and Test

1. Power the reSpeaker. The ring should breathe **orange**, which means the XIAO is advertising over BLE.
2. In the Muse app, open **Settings → Devices** and tap **Add device**.
3. Choose **`MuseGadget-xvf3800-XXXXXX`**.
4. When the app asks, **press the XIAO BOOT button** to confirm the pairing.
5. Choose your **2.4 GHz** Wi-Fi network and enter the password.
6. The ring goes **blue** while Wi-Fi and the session come up, then **green** for a few seconds when connected, then dark.

> **Note:** With the XIAO's silver label facing you and USB-C at the top, BOOT is the small button marked **B** to the right of USB-C. **R** resets the ESP32.

If the device does not appear:

- Confirm **Allow community devices** is on.
- Confirm the phone's Bluetooth is on and the gadget is powered.
- Check the serial log for `advertising as MuseGadget-xvf3800-XXXXXX`.
- Hold BOOT for 5 seconds to forget the old pairing and Wi-Fi, then retry.

### App-side settings

- **Volume:** use the gadget's volume control in the Muse app (or ask Muse to set it). 0% mutes; 100% is the loudest.
- **Replies:** shown as text in the app in a stock build.
- **Developer mode:** can stay on while you are testing.

## Using the Gadget

### Sending a voice note

1. **Hold** the XIAO BOOT button for at least about 0.5 s.
2. Speak.
3. **Release** to send.

A tap (release before about 0.3 s) does not send a note. In a Link-only build it is ignored; in a build with `CONFIG_MUSE_REALTIME_VOICE` it starts a call instead. Hold until you are done speaking.

The expected log sequence:

```text
link.voice: recorded 4.4s
muse_chat_session: voice note: 4.42s, 188834 byte request
muse_chat_session: chat/stream ack: user message 036f9b79-...
muse_chat_session: timing (ms after release): sent +3 ack +1175 text +12780 done +13721
```

The reply text appears in the Muse app. In a stock build the speaker is silent during the reply; `link.voice: reply: … of speech` counts the paced silence, not audio.

### Optional live calls

The standard Link-only build does not include live voice calls. If you build with `CONFIG_MUSE_REALTIME_VOICE`:

- a tap (release within about 0.3 s) starts a call;
- a second tap hangs up;
- calls are half duplex because this port does not claim a verified AEC playback-reference route.

### Mute, reset and volume

| Control | Action |
|---|---|
| **Mute** (on the reSpeaker) | Mutes the microphones. While muted, BOOT keeps its setup role. |
| **Hold BOOT 5 s** | Forgets the pairing and Wi-Fi. |
| **Volume 0–100%** | Set in the Muse app; 0% mutes the DAC. |
| **BOOT** | Hold to record; release to send. |
| **Grove Button** (optional) | Same as BOOT when the button options are set. |

### Check the status

**Ring:**

| Ring | Meaning |
|---|---|
| Orange, breathing | BLE advertising, waiting for setup |
| Blue, breathing | Wi-Fi or the Muse session is coming up |
| Green (a few seconds) | Connected |
| Dark | Connected and idle |
| Yellow, blinking | Link lost or VM switching |
| Red, blinking | Error |

**App:** the device appears online in **Settings → Devices**, and replies appear in the chat.

**Serial:** a healthy boot and connection looks like this:

```text
link.main: Muse Gadget starting
link.xvf3800: XVF3800 firmware 1.0.9; 16 kHz I2S slave, ESP32 is master
link.led: LED status ready: XVF3800 12-LED ring (I2C 0x2c)
link.voice: ready
link.ble: advertising as MuseGadget-xvf3800-XXXXXX
link.heartbeat: hb t=... setup=done wifi=up ws=up
```

`wifi=up ws=up` in the heartbeat means the Wi-Fi link and the Muse session are both up.

### Limitations

- Validation was done on one unit: pairing and Wi-Fi join, the ring's status colours, hold-to-record, tap-to-call and tap-to-hang-up.
- Mute during capture, the full volume range and a long-idle reconnect were not re-checked.
- AEC is not claimed, so calls stay half duplex.
- The stock build does not speak replies; the speaker is used for calls and the optional TTS patch.
- The driver captures the left I2S slot; firmware 1.0.7 and later carry ASR beam 0 on both slots.
- The driver does not reset the XMOS, rewrite output routes or save XMOS configuration.

## Optional: spoken replies (TTS)

The upstream `main` firmware does **not** speak replies. Muse's text is shown in the app, and the speaker plays silence at reading pace. Spoken replies are an optional patch, proposed upstream in [PR #593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593). That PR is open and currently conflicts with `main`, so treat this as an add-on for a personal build, not as part of the stock guide.

If you build a firmware with the TTS patch (for example, a fork that carries it on top of `main`), set the TTS options in the **build** `sdkconfig`:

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

Groq alternative (Orpheus, 200-character input limit):

```ini
CONFIG_MUSE_TTS_URL="https://api.groq.com/openai/v1/audio/speech"
CONFIG_MUSE_TTS_MODEL="canopylabs/orpheus-v1-english"
CONFIG_MUSE_TTS_VOICE="hannah"
CONFIG_MUSE_TTS_RESPONSE_FORMAT="wav"
CONFIG_MUSE_TTS_MAX_CHARS=200
CONFIG_MUSE_TTS_API_KEY="gsk_..."
```

> **Notes:**
> - The phone app has no TTS provider setting; TTS is entirely firmware-side.
> - An AssemblyAI key is 32 characters and does not start with `gsk_`.
> - The TTS key lives in the gitignored build `sdkconfig`. Do not commit it.
> - The `CONFIG_MUSE_TTS_*` options do not exist in stock `main`; they come from the optional patch.

## Troubleshooting

| Symptom | What to check |
|---|---|
| **No COM port** | Use a USB **data** cable; hold BOOT, tap RESET, release BOOT; check Device Manager / `lsusb`. |
| **Build fails on ESP-IDF** | Use **v6.0.3**. Errors about missing headers usually mean the wrong IDF version. |
| **Ring stays dark** | Check I2C on GPIO5/6 and the log line `LED status ready: XVF3800 12-LED ring`. |
| **No pairing** | **Allow community devices** on; 2.4 GHz Wi-Fi; a valid SDK token in the build; press BOOT to confirm. |
| **Notes fail with `send failed (8235 bytes)`** | Update to `main` with PR #612 (`CONFIG_LWIP_TCP_MSS=1200`). |
| **`disconnect: server went quiet`** | A phone hotspot or carrier NAT dropped the flow. #612's probe reconnects before a turn, but a drop during the upload can still fail that turn. Retry. |
| **`/voice/realtime` returns 404** | Live calls are not enabled for your Muse VM/account. This is server-side, not a firmware fault. |
| **No sound from replies** | Expected in a stock build: replies are text. The speaker is used for calls and the optional TTS patch. |
| **No sound at all** | Seat the JST speaker; check the amplifier (`X0D31` low is on), the volume, and the `XVF3800 firmware 1.0.9` log line. |
| **TTS silent** (TTS build only) | Check `TTS: N chars` in the log, the API key, and whether the network can reach the TTS host. |
| **Mic silent** | Confirm the XVF3800 runs the 1.0.9 I2S-slave image. Capture uses the left slot; firmware 1.0.7+ carries ASR beam 0 on both. If it is still silent, try the other slot (`s_raw[2 * i + 1]`) in `voice_board_xvf3800.c`. |
| **Volume stuck at 0** | Set it in the Muse app. A saved 0 in NVS keeps the DAC muted across reboots. |
| **Button not detected** | The overlay uses XIAO BOOT on GPIO0, active low. For an active-high module set `CONFIG_HOMEHUB_BUTTON_ACTIVE_HIGH`, and `CONFIG_HOMEHUB_BUTTON_POWER_GPIO` if a GPIO powers it. |

## Security Notes

- The SDK token is embedded in the firmware image; revoke and rotate it at [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens) if it leaks. Never share a build directory that contains it.
- Never commit `build-*/sdkconfig` or a TTS API key.
- Community pairing has no manufacturer attestation and does not stop an active man-in-the-middle. Pair on a trusted network.
- Secure Boot and flash encryption stay **off**, so you can reflash the board freely. Do not enable them unless you intend to burn eFuses.
- NVS encryption (`CONFIG_HOMEHUB_NVS_ENCRYPTION`) is recommended and derives its key from an eFuse HMAC key automatically; decide before storing credentials.
- Do not enable `CONFIG_HOMEHUB_PAIRING_EFUSE_AUTH` unless you have Secure Boot.

## Resources

- **Muse Gadget SDK (upstream):** [facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)
- **XVF3800 device guide (upstream):** [seeed-respeaker-xvf3800.md](https://github.com/facebookincubator/muse-gadget-sdk/blob/main/esp32/devices/seeed-respeaker-xvf3800.md)
- **PR #592 — XVF3800 port:** [pull/592](https://github.com/facebookincubator/muse-gadget-sdk/pull/592)
- **PR #612 — MSS and liveness fixes:** [pull/612](https://github.com/facebookincubator/muse-gadget-sdk/pull/612)
- **PR #593 — optional TTS:** [pull/593](https://github.com/facebookincubator/muse-gadget-sdk/pull/593)
- **reSpeaker XVF3800 + XIAO getting started:** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_getting_started](https://wiki.seeedstudio.com/respeaker_xvf3800_xiao_getting_started/)
- **XMOS firmware and DFU guide:** [reSpeaker_XVF3800_USB_4MIC_ARRAY](https://github.com/respeaker/reSpeaker_XVF3800_USB_4MIC_ARRAY)
- **I2S playback and recording:** [wiki.seeedstudio.com/respeaker_xvf3800_xiao_i2s](https://wiki.seeedstudio.com/respeaker_xvf3800_xiao_i2s/)
- **I2C control list:** [wiki.seeedstudio.com/respeaker_xvf_3800_i2c_list](https://wiki.seeedstudio.com/respeaker_xvf_3800_i2c_list/)
- **AssemblyAI TTS API:** [AssemblyAI HTTP TTS reference](https://www.assemblyai.com/docs/tts/api-reference/http-api/create-speech-openai)
- **Groq text-to-speech:** [Groq TTS docs](https://console.groq.com/docs/text-to-speech)
- **Muse SDK tokens:** [gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)
- **Muse Gadgets Discord:** [discord.gg/3bhjCkZdd6](https://discord.gg/3bhjCkZdd6)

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
