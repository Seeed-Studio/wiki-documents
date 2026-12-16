---
description: Configure the Semtech LR2021 in ESPHome on a SenseCAP MeshTracker X1, send and inspect LoRa packets, and coordinate two or five trackers.
title: Develop with the LR2021 on MeshTracker X1 using ESPHome
sidebar_label: LR2021 with ESPHome
keywords:
  - ESPHome
  - LR2021
  - SenseCAP MeshTracker X1
  - LoRa
  - Zephyr PWM
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png
sku: 100093876,100019795
slug: /meshtracker_x1_lr2021_esphome_meshcore
sidebar_position: 3
last_update:
  date: 12/16/2026
  author: Michelle
createdAt: '2026-12-16'
updatedAt: '2026-12-16'
url: https://wiki.seeedstudio.com/meshtracker_x1_lr2021_esphome_meshcore/
---

[ESPHome](https://esphome.io/) is an open-source tool for building firmware for microcontrollers. You describe the hardware and the actions you want in a YAML file. ESPHome turns that configuration into C++ and compiles it into firmware you can install on the device.

## How ESPHome works on the X1

Imagine pressing the button on one tracker to light the LED on another. ESPHome lets you describe that interaction as two short automations. On the first tracker, a button click triggers a radio transmission. On the second, a received packet triggers a check before the LED turns on.

Three parts of the [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/meshtracker_x1_intro/) make this possible.

| Hardware | What it does | How you use it in ESPHome |
| --- | --- | --- |
| Nordic nRF52840 | Runs the application locally under Zephyr | Select the build target under `nrf52` |
| Semtech LR2021 | Sends and receives LoRa packets over the air | Configure `spi` and `lr2021` |
| Button, RGB LED and piezo buzzer | Turn physical events into input and feedback | Connect `binary_sensor`, `zephyr_pwm` and `rtttl` automations |

![MeshTracker X1 block diagram showing the LR2021 and nRF52840 connections](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png)

ESPHome is often used with Home Assistant. Here, the X1 runs the automation itself. The two radios communicate directly, so you can run both examples without Home Assistant, a Wi-Fi network or a LoRaWAN gateway.

## Choose how to develop

You need two charged [SenseCAP MeshTracker X1 devices](https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html), USB-C data cables and a computer. The steps below use Windows 11 and desktop Edge or Chrome. A serial terminal at 115200 baud lets you inspect the USB logs.

**Try the firmware first.** Choose a project below, extract the archive and flash the image for each device. You can change the runtime settings described in each demo without installing a compiler.

**Build your own application.** Start with the [two-byte LR2021 starter project](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/First-packet.zip). Edit the YAML, compile it and inspect the receiver log. The starter isolates the radio link so you can debug it before adding sound, pairing or multiple players.

| Application | Equipment | Development question |
| --- | --- | --- |
| [Demo 1 · Find Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip) | Two X1s and a plush cat | How does a receiver recognize a new call addressed to it? |
| [Demo 2 · LoRa Orchestra V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip) | Two or five X1s | How do several nodes agree on a turn and a start time? |
| [Demo 3 · Smart Farm](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip) | Two X1s and a XIAO ESP32S3 with Wio-SX1262 and a soil probe | How can the LR2021 prioritize a call while receiving sensor data? |

### Decide what belongs in YAML

Use YAML for wiring and simple rules such as “on click, send these bytes.” For a rule that depends on previous packets, use a C++ lambda or a header file to keep track of state. Finder remembers the last sequence number. Orchestra remembers which players have replied.

<details>
<summary>Explore the starter YAML and board files</summary>

ESPHome generates firmware from YAML. A package is a section of the configuration stored in another file. For this tutorial, make changes in the extracted project and rebuild. Editing a YAML file alone leaves the installed firmware unchanged.

```yaml
esphome:
  name: x1-ping

packages:
  base: !include packages/base.yaml
  demo: !include packages/demo.yaml
```

- **demo/x1-ping.yaml** loads the two packages.
- **demo/packages/base.yaml** sets up the nRF52840, USB logging, power and PWM outputs.
- **demo/packages/demo.yaml** connects the LR2021 to the button and LED.
- **demo/components/x1_board** adapts the ItsyBitsy build target by disabling its unused QSPI device and setting an 8192-byte main stack. Keep this directory with the YAML.

</details>

### Compile a change

On Windows you can flash the included UF2 directly. To modify the code, open a Linux x86-64 shell or WSL2, extract the project into a Linux directory and install Git, curl, tar and uv. From the project directory run the following command.

```bash
bash build.sh
```

The script verifies the ESPHome source archive, runs configuration validation and compilation, then checks the final UF2. Flash `rebuilt/zephyr.uf2`. The [pinned revision](https://github.com/esphome/esphome/tree/7cd1ba8a1758e599e594859a876be5ad245fa1d3) is ESPHome 2027.1.0-dev and includes both LR2021 and Zephyr PWM changes. No external copy of either PR is required.

<details>
<summary>Which file should I edit?</summary>

| Project | Entry point | Application logic |
| --- | --- | --- |
| First packet | `demo/x1-ping.yaml` | `demo/packages/demo.yaml` |
| Finder | `demo/x1-cat.yaml` | `demo/finder.h` |
| Orchestra | `demo/x1-bells.yaml` | `demo/bells.h` and `demo/score.h` |
| Smart Farm | `sensor/soil.yaml`, `x1/monitor.yaml`, `x1/worker.yaml` | `sensor/moisture.h` and `x1/farm.h` |

Each entry point also loads the corresponding board and radio packages. Keep each project in its own directory.

</details>

After the first build, you can validate a YAML edit before recompiling. In the starter project, use the virtual environment created by the script.

```bash
source .tools/env/bin/activate
esphome config demo/x1-ping.yaml
```

Validation catches configuration errors. Run `bash build.sh` again to compile C++ changes and refresh the checked UF2. Each project produces a file named `zephyr.uf2`. Keep their directories separate.

## Understand the current limits

These limits apply to the X1 projects and ESPHome revision used here. Other ESPHome platforms and firmware versions may offer different features.

> **Before flashing** — Save your existing settings. These applications replace Meshtastic and exchange raw LoRa packets directly. They do not join a Meshtastic mesh. To return to Meshtastic, reinstall the official X1 firmware and restore your configuration.

| Area | What to plan for |
| --- | --- |
| Board support | The project adapts an nRF52840 build target. Keep the X1 pin mapping, local board component and bootloader settings together. |
| Updates and logs | These builds use USB for flashing and logs. They do not provide Wi-Fi OTA updates or a Home Assistant dashboard. |
| Radio mode | The examples use sub-GHz LoRa on one fixed channel at a time. They do not cover FSK, 2.4 GHz or multi-hop routing. |
| Delivery and privacy | A local send result cannot prove reception. The example frames are unencrypted and unauthenticated. Use receiver logs or application replies to check delivery. |
| Timing | The X1 cannot receive a packet while transmitting. Leave time for replies. Local clocks drift, so a shared start cannot guarantee sample-accurate audio. |
| Power and settings | Continuous reception and LEDs consume battery power. The demo roles and runtime settings reset on power loss. |

> **Before transmitting** — First packet uses a fixed 915.000 MHz center. The other projects also offer 868.000 MHz. Both use 250 kHz bandwidth and a configured PA power of −9 dBm. Confirm local rules and lab authorization for the frequency, antenna, bandwidth, power and duty cycle. Leave the device unarmed and avoid pressing the transmit button if approval is uncertain.

## Bring up the LR2021 link

Use this optional bench check when developing your own firmware. If you only want to run an application, follow the same flashing procedure with the ZIP and browser page listed in that demo.

### Flash a matched pair

1. Extract **First packet** and label the trackers A and B. Connect A only. Close other serial applications.
2. Open `Start.html` and click **Enter DFU**. Choose A’s USB log port. The page briefly opens the port at 1200 baud.
3. When the **X1** drive appears, copy `firmware/zephyr.uf2` to it. Let the transfer finish and wait for the drive to disappear.
4. Repeat with B. Connect both trackers and open B’s log port at 115200 baud. Close the terminal before requesting DFU again.

<details>
<summary>No X1 drive? Check the bootloader and USB connection</summary>

These builds target the Adafruit nRF52 UF2 bootloader with S140 v7 and an application start of `0x27000`. The X1 has no reset button. Check the data cable, release the COM port, and retry on the log port. Finder exposes a second command port. If the drive is already visible, skip the touch. Never format the drive or flash an intermediate Zephyr image.

</details>

### Connect the radio over SPI

Open `demo/packages/demo.yaml`. The first block defines the SPI bus. The second tells the LR2021 driver which pins control the chip and how to modulate the packet. All code excerpts below come from the downloadable projects.

```yaml
spi:
  - id: radio_spi
    interface: hardware
    clk_pin: P0.11
    mosi_pin: P1.09
    miso_pin: P1.08

# Fixed 915 MHz. Only press the button in an authorized lab.
lr2021:
  id: radio
  spi_id: radio_spi
  cs_pin: P0.12
  rst_pin: P1.10
  busy_pin: P0.07
  irq_pin: P1.01
  irq_dio: 8
  tcxo_voltage: 1_6V
  tcxo_delay: 100ms
  regulator: LDO
  frequency: 915MHz
  modulation: LORA
  spreading_factor: 7
  bandwidth: 250_0kHz
  preamble_size: 16
  crc_enable: true
  pa_power: -9
  rx_start: true
```

**Why two IRQ settings?** The LR2021 routes its interrupt to DIO8. The X1 connects that signal to P1.01 on the nRF52840. Set `irq_dio: 8` on the radio side and `irq_pin: P1.01` on the microcontroller side. An SX126x example using `dio1_pin` needs adapting.

| Setting | Purpose | What to check |
| --- | --- | --- |
| `spi_id`, CS, reset, busy | Communicate with the physical chip | Match the X1 wiring above |
| `tcxo_voltage`, `tcxo_delay` | Start the reference oscillator | Use 1.6 V and 100 ms on this build |
| `frequency`, `bandwidth`, `spreading_factor` | Define the channel and LoRa symbol timing | Match both ends |
| Preamble and CRC | Help detect the frame and check its integrity | Keep 16 symbols and CRC enabled |
| `rx_start` | Start listening after setup | Keep enabled on both boards |

<details>
<summary>Why 100 ms? How do I move both radios to another channel?</summary>

The [X1 device preview](https://deploy-preview-2112--esphome-devices.netlify.app/devices/seeed-sensecap-meshtracker-x1/) shows 5 ms. [PR #24062](https://github.com/esphome/esphome/pull/24062) calls out 100 ms for the X1. The pinned driver accepts up to 100 ms. If the log reports a TCXO startup failure, check power, voltage, reset, BUSY and SPI before changing the delay.

For First packet, edit `frequency` in the YAML and rebuild both endpoints for an authorized channel. In Finder, the browser passes the selected preset to the firmware. In Orchestra, use the button while selecting roles. The [radio driver](https://github.com/esphome/esphome/blob/7cd1ba8a1758e599e594859a876be5ad245fa1d3/esphome/components/lr2021/lr2021.cpp) recalibrates the receiver front end when the new frequency is at least 20 MHz from the last calibration frequency. The two presets are 47 MHz apart. Verify the change by receiving a new packet.

</details>

### Transmit from the button

The active-high user button on P0.06 has a pull-down and 20 ms debounce. A click between 50 ms and one second runs the `lr2021.send_packet` action. The two hexadecimal values are the payload.

```yaml
binary_sensor:
  - platform: gpio
    id: user_button
    pin:
      number: P0.06
      mode:
        input: true
        pulldown: true
    filters:
      - delayed_on_off: 20ms
    on_click:
      - min_length: 50ms
        max_length: 1s
        then:
          - logger.log: "TX requested: 58 31"
          - lr2021.send_packet:
              id: radio
              data: [0x58, 0x31]
```

### Inspect the receiver

The following block sits **inside** `lr2021:`. ESPHome supplies the bytes in `x` and the signal measurements in `rssi` and `snr`. Check the length before indexing the buffer. This example logs every delivered packet and lights the LED only for the expected two bytes.

```yaml
  on_packet:
    then:
      - lambda: |-
          ESP_LOGI("link", "RX size=%u RSSI=%.1f SNR=%.1f hex=%s",
                   unsigned(x.size()), rssi, snr, format_hex(x).c_str());
      - if:
          condition:
            lambda: return x.size() == 2 && x[0] == 0x58 && x[1] == 0x31;
          then:
            - output.turn_on: led_g
            - delay: 350ms
            - output.turn_off: led_g
```

**Try it.** Press A for about 0.3 seconds and release. Watch B for a 350 ms green flash. Swap A and B and repeat. The sender prints a request before transmission. Use the opposite device’s log to confirm delivery.

| Receiver field | Expected result |
| --- | --- |
| Size | Exactly 2 bytes |
| Hex | 58 followed by 31, regardless of separator |
| RSSI | Received signal strength in dBm |
| SNR | Signal-to-noise ratio in dB |

**Try a mismatch.** Change only A’s transmitted second byte to `0x32`, rebuild and flash A. B should log the new bytes but leave its LED off. This distinguishes a radio link problem from a filter rejecting the payload. Restore A before continuing.

<details>
<summary>When would I use packet_interface instead?</summary>

Use the raw send action and receive callback when you control the bytes and need your own frame format. The LR2021 also supports ESPHome’s [packet transport](https://esphome.io/components/packet_transport/) through its packet interface for sharing entity state. Both peers need a compatible protocol. These examples implement their own frames and use no automatic routing or delivery confirmation.

</details>

## Demo 1 · Find Xixi

**Goal** — Hide a receiver beside a plush cat and use a second X1 to make it ring. The engineering challenge is to accept a call once, even if a duplicate arrives.

**Hardware** — Two X1s, two USB data cables and a plush toy. Keep the buzzer away from ears and live animals.

[Download Find Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip)

### Pair the handheld and tag

1. Flash both X1s with the Finder UF2. Use `web/X1.html` for DFU and setup. Leave only B connected after flashing.
2. Select **Connect cat tag** and choose B’s command port. If you see **No reply**, try the other COM port. Connect A and select **Connect handheld**.
3. Choose the authorized preset and a four-digit code. Check **Authorized lab use** and select **Apply to both**. Confirm **Armed** on A and **Listening** on B with the same frequency.
4. Tap A. Two short notes and a blue flash indicate local transmission. A green light and a longer tune on B indicate reception. Match the sequence numbers under **Radio activity**. Wait five seconds between calls.

![Finder console before the two trackers are connected](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Xixi.png)

### Trace a call from button to buzzer

A tap on the handheld runs `find_cat`. It builds a frame, transmits it and plays two short notes on local success. The tag checks the incoming bytes before it starts the melody. The USB console reads each tracker independently.

**What travels over the air?** For pair code 1225, the first call contains the following bytes.

| Signature | Version | Pair code in ASCII | Sequence, high byte first |
| --- | --- | --- | --- |
| `43 41 54` | `01` | `31 32 32 35` | `00 01` |

<details>
<summary>Read the receive filter and customize the tune</summary>

In `demo/finder.h`, the tag checks the session, role, cooldown, length and pair code before accepting a newer sequence number. The code is sent in clear text and provides no authentication.

```cpp
  bool accept(const uint8_t *p, size_t n, uint32_t now) {
    if (!ready("CAT", now) || n != 10) return false;
    if (p[0]!='C' || p[1]!='A' || p[2]!='T' || p[3]!=1) return false;
    if (pair.compare(0, 4, reinterpret_cast<const char *>(p+4), 4)) return false;
    unsigned number = (unsigned(p[8]) << 8) | p[9];
    if (number <= seq) return false;
    record(number, now);
    return true;
  }
```

The sender calls `id(radio).transmit_packet(packet)` so it can check the driver’s return value. The receiver sends no radio acknowledgment. The browser obtains B’s count separately over USB.

In `demo/packages/demo.yaml`, the receive callback runs the following script. Edit the RTTTL notes after the second colon and rebuild the tag.

```yaml
script:
  - id: christmas_bells
    then:
      - output.turn_on: led_g
      - rtttl.play: "Snow:d=8,o=6,b=160:e,e,4e,e,e,4e,e,g,c,d,2e"
      - wait_until:
          lambda: return !id(melody).is_playing();
      - output.turn_off: led_g
      - logger.log: "CAT melody complete"
```

[PR #24070](https://github.com/esphome/esphome/pull/24070) adds RTTTL playback and dynamic pitch control. A’s two notes use `output.zephyr_pwm.set_frequency`. RGB starts at 1 kHz on PWM0 and the piezo on P0.25 starts at 2 kHz on PWM1. Separate PWM blocks let the buzzer change pitch without changing the LED period.

</details>

A session lasts ten minutes. Unplugging USB removes live readings. Charged trackers can continue until timeout if they stay powered. Select **Stop** while both are connected to end the session early. After a reset, configure both again.

**Check your result.** Match a sent sequence number with the tag’s received sequence. Tap again within five seconds. The cooldown should suppress another call. Wait at least five seconds and try once more. The next accepted call should have a new sequence number.

{/* Photo 1 • Find Xixi with matching TX and RX sequence numbers and the green tag LED */}

## Demo 2 · LoRa Orchestra V2

**Goal** — Pass a melody from one tracker to the next, then have all players perform different parts of *Jingle Bells* together. Start with two X1s. Add three more for bass, arpeggios and bells.

The next challenge is deciding **who plays next** and **when everyone starts**. Each X1 stores its own score. LoRa carries control messages, so a note does not need a round trip over the radio.

[Download Orchestra V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip)

### Set up a duet first

Flash **V2 on every device** using `Start.html`. Finder and Orchestra V1 cannot participate. Start with both LEDs solid red. While selecting roles, hold for six seconds and release to toggle presets. Two white pulses indicate 868 MHz and one indicates 915 MHz. Power-up defaults to 915 MHz. Confirm authorization before locking roles because a player may transmit a reply.

| Player | Taps from power-up | Selection color | Duet | Five players |
| --- | --- | --- | --- | --- |
| B | 1 | Green | Harmony | Harmony |
| C | 2 | Blue | — | Bass |
| D | 3 | Yellow | — | Arpeggio |
| E | 4 | Purple | — | Bells |
| A | 5 | White | Conductor | — |
| A | 0 | Red | — | Conductor |

1. **Lock B first.** Tap once for green. Hold for two seconds and release. A brief pulse every 2.2 seconds means ready.
2. **Lock A last.** For a duet, tap five times for white and hold for two seconds. For five players, lock B through E first and use red for A.
3. **Tap A once.** Listen for the rising notes and the melody passing between players. The ensemble follows and ends on a green light. Tap A during the show to broadcast a stop. If a player misses it, hold its button for two seconds to exit locally.

**Check your result.** The handoff should move through five rising notes and five short phrases. In a duet, A and B alternate turns. During the ensemble, each player follows its own part. A shared green light marks the end of the roughly 76-second performance.

{/* Photo 2 • Five X1s in role order during the ensemble */}

### Follow the radio messages

| Operation | Sender | What the receiver does |
| --- | --- | --- |
| 1 · PREP | A | Records the session and group size |
| 2 · READY | Each player | A accumulates a response bit for each role |
| 3 · PASS | Current soloist | The next player accepts a new turn and ignores a duplicate |
| 4 · START | A | Adds the remaining delay to its own clock and schedules the local score |
| 5 · STOP | A | Exits the active performance |

<details>
<summary>Decode the 12-byte packet and check readiness</summary>

Read `demo/bells.h`. The first three bytes identify Orchestra V2. Then come the operation, number of players and sender index. The last six bytes carry a 32-bit session ID and a 16-bit value such as the turn number or remaining delay in milliseconds.

```cpp
 template<class IO> bool send(IO &io,int op,int val){
   uint8_t b[12]={'X','B',2,uint8_t(op),uint8_t(n),uint8_t(role())};
   for(int i=0;i<4;i++)b[6+i]=uint8_t(session>>(24-8*i));
   b[10]=uint8_t(val>>8);b[11]=uint8_t(val);
   return io.tx(b,12);
 }
```

For a duet, A expects bits 0 and 1, giving `0x03`. For five players it expects `0x1F`. If a player is absent, A flashes red instead of starting. Check the USB log for `mask=03` or `mask=1f`. Do not use two groups in the same area on one frequency. There is no group authentication.

A sends three countdown packets. Each player uses the first valid one it receives. The later packets estimate 26 ms of transmit time. Device clocks can drift after the start. Local epoch values have different origins, so comparing their numeric values does not measure acoustic sync.

</details>

<details>
<summary>Listen to V2 and edit the tempo map</summary>

These are synthesized previews generated from the score. The actual X1 buzzer has a different sound.

**Duet**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Duet.mp3"></audio>

**Five players**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Five.mp3"></audio>

**Finale**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Finale.mp3"></audio>

In `demo/score.h`, each entry in `tick` is the length of one eighth note in milliseconds for a bar. A value of 240 gives 125 BPM. At 160, the tempo reaches 187.5 BPM. Around 56 seconds into the full preview, the players trade short phrases before accelerating.

```cpp
constexpr int tick[]={
 240,240,236,236,228,224,218,214,
 210,206,202,198,194,190,186,220,
 208,208,200,200,192,188,184,220,
 288,252,
 188,180,174,168,164,160,208,282
};
```

The ensemble uses the Zephyr PWM driver’s `update_frequency()` with a local timer. Change the same tempo map on every tracker and rebuild the group. The introductory relay uses a separate fixed beat.

</details>

**Try a missing player.** With only two trackers available, select the red five-player conductor and lock B in green. A should flash red after the readiness check. Return A to selection with a two-second hold while idle, then choose white for a duet.

### Troubleshooting Find Xixi and LoRa Orchestra

| Symptom | First check |
| --- | --- |
| Sender prints a request, receiver logs nothing | Check the receiver log port, matching firmware, frequency, bandwidth, SF, sync word and header settings |
| Receiver logs bytes but the LED stays off | Check the exact payload length and bytes against the receive filter |
| Finder shows different counts | Check sequence numbers, cooldown and session expiry. Reapply after either board resets |
| Orchestra flashes red | Check the readiness mask, roles and channel. A lost relay can time out after about 21 seconds |
| Previously assigned roles disappear | Orchestra returns to selection after 30 minutes from locking when idle. Power cycling also resets roles |

## Demo 3 · A soil monitor with a priority call button

Can the LR2021 on the X1 receive data from an SX1262? In this project, a XIAO measures soil moisture once every few hundred milliseconds and sends a reading every minute. A monitor X1 turns that reading into a color. A second X1 lets a worker call for attention. The monitor keeps receiving soil readings during a call, so it can show the latest reading as soon as you acknowledge the call.

[Download the Smart Farm project · firmware, ESPHome source and USB dashboard](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip)

:::caution
These images use **915 MHz** for authorized lab testing. Check your authorization for this frequency, bandwidth, power and transmission interval before use. This is a direct LoRa prototype with one worker. It has no authentication, guaranteed delivery or persistent alarm storage. Never rely on it for emergency response. Flashing replaces the existing application, including Meshtastic.
:::

### Assemble the three nodes

![Soil node, monitor and worker radio roles](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Nodes.png)

| Role | Hardware | File in `firmware/` |
| --- | --- | --- |
| Soil sensor | [XIAO ESP32S3 with Wio-SX1262](https://wiki.seeedstudio.com/wio_sx1262_with_xiao_esp32s3_kit/), <br/>[XIAO Expansion Board](https://wiki.seeedstudio.com/Seeeduino-XIAO-Expansion-Board/) <br/>[Grove Moisture Sensor](https://www.seeedstudio.com/Grove-Moisture-Sensor.html) | `XIAO-Farm.factory.bin` |
| Monitor | SenseCAP MeshTracker X1 at the desk | `X1-monitor.uf2` |
| Worker | SenseCAP MeshTracker X1 carried in the field | `X1-worker.uf2` |

![Hardware Installation](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/20261216-141052.jpg)

1. Connect the grove moisture sensor probe to the analog **A0/D0** Grove port. 
2. Hold BOOT on the XIAO while connecting USB, then release it. In [Espressif's web flasher](https://espressif.github.io/esptool-js/), connect the XIAO, select the single factory image at **0x0**, program it and reset the board.
3. Connect one X1 at a time. Open the extracted `Farm.html` in desktop Chrome or Edge, click **X1 • Enter DFU** and select its serial port. Copy the corresponding UF2 to the **X1** drive. Label each unit after it restarts. For a missing drive, repeat the 1200 baud procedure in Section 4.

<details>
<summary>Why the OLED and the radio can run together</summary>

The OLED uses I²C at 0x3C on D4/D5 (GPIO5/6). The expansion board button uses D1 (GPIO2). The radio uses SPI on GPIO7/8/9 and the underside connector for CS, reset, busy, DIO1 and RX enable (GPIO41/42/40/39/38). The sensor node only transmits. GPIO3 keeps the SD card deselected. A different Wio-SX1262 pin layout requires a wiring and configuration review.

</details>

### Calibrate with two soil samples

![Hold USER for two seconds for dry soil, five for wet soil and tap to transmit](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Calibration.png)

Use the **USER button on the expansion board**. Actions take effect on release. Start with transmission paused.

| Step | Action | OLED |
| --- | --- | --- |
| Dry reference | Insert the probe in dry soil, wait for a stable voltage for about 5 seconds and hold USER for 2 seconds | DRY SAVED |
| Wet reference | Use watered, drained soil at the same depth. Wait for the reading to settle and hold for 5 seconds | WET SAVED |
| Start | Wait 3 seconds for storage, then tap USER | TX 60s and an attempt counter |
| Pause | Tap again | PAUSED / TAP |

If you see **CHECK DRY/WET**, the wet reading must exceed the dry reading by at least 0.10 V. Saving a new dry reference clears the wet reference. The index scales the two voltages to 0–100%. It is relative to your soil and insertion depth. Power down the probe after the demo to reduce electrode corrosion. Calibration survives a restart. Transmission always starts paused.

### Follow the packet into ESPHome

Compare `sensor/soil.yaml` with `x1/packages/demo.yaml`. Both radios use SF7, 250 kHz bandwidth, CRC and a 16-symbol preamble. The SX1262 writes the expanded sync registers `[0x14, 0x24]`. The LR2021 accepts the corresponding byte `[0x12]`. The sensor uses −3 dBm and the X1 uses −9 dBm. These are bench settings.

The LR2021 callback below passes each frame to the state machine in `x1/farm.h`. The full callback also logs RSSI and SNR and triggers the worker's acknowledgment melody.

```yaml
# Excerpt from the monitor configuration
lr2021:
  irq_pin: P1.01
  irq_dio: 8
  tcxo_delay: 100ms
  sync_value: [0x12]
  on_packet:
    then:
      - lambda: |-
          farm::state.rx(x.data(), x.size(), millis());
```

<details>
<summary>Decode a sample frame by hand</summary>

`46 4D 01 25 01 00 00 00 01 3D` represents sample 1 at 61%. The first four bytes identify the protocol, version and group. Byte 5 selects the operation. Bytes 6–9 hold a big-endian sequence or event ID. Byte 10 holds the index for soil packets and zero for calls.

| Operation | Direction | Meaning |
| --- | --- | --- |
| 01 | Sensor → monitor | New reading |
| 02 | Worker → monitor | Request attention |
| 03 | Monitor → worker | Radio received the request |
| 04 | Monitor → worker | A person pressed the monitor button |
| 05 | Worker → monitor | Worker device received the acknowledgment |

</details>

### Run the demo

![Farm Monitor dashboard with simulated moisture data](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Dashboard.png)

Open `Farm.html`, click **Connect monitor** and select the monitor X1. Wait for the next packet. The page displays the last 60 samples and can save USB logs. All three devices also operate without the page.

1. **Water the soil.** Watch the OLED change first. At the next transmission the monitor shows orange at 20–29%, yellow at 30–49%, green at 50–79% and blue at 80–100%. Purple pulses mean no reading yet or no update for 180 seconds.
2. **Move the probe to dry soil.** Below 20%, the monitor flashes orange, plays a descending tune and vibrates twice. The dry state clears at 25% to prevent repeated alerts near the threshold.
3. **Call from the field.** Hold the worker button for 2 seconds and release. Orange pulses indicate retries. Blue pulses mean the monitor received the call. The monitor flashes red, vibrates repeatedly and alternates 1 kHz and 2 kHz tones using `output.zephyr_pwm.set_frequency`.
4. **Change the soil sample during the call.** Wait for a fresh packet, then tap the monitor button. The monitor returns to the latest soil state. When the acknowledgment arrives, the worker X1 turns green briefly, vibrates and plays three rising notes.

![Expected worker LED sequence for a call and acknowledgment](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-SOS.png)

:::tip
For filming in a lab that permits the faster interval, pause the sensor and hold USER for 8 seconds to send every 5 seconds. Tap to stop, then tap again for normal reporting. The OLED counter records attempts. Verify reception on the monitor.
:::

<details>
<summary>What if the monitor does not react to a call?</summary>

Test the two X1s independently of the soil node. Hold the worker button for 2–3 seconds and release it. If the LED stays idle, check the firmware labels. If it flashes orange, connect the monitor to `Farm.html` and look for an RX frame starting with `464D012502`. Save the log after 15 seconds. Blue indicates a radio receipt. Wait for green to verify that the worker received the manual acknowledgment.

</details>

## Tech Support & Product Discussion

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>


<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

