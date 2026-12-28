---
description: Learn how to flash a Meshtastic Morse code demo on SenseCAP MeshTracker X1 and hear incoming text as dots and dashes.
title: Morse Code Playback with Meshtastic on SenseCAP MeshTracker X1
sidebar_label: Morse Code
keywords:
  - Meshtastic
  - MeshTracker X1
  - Morse Code
  - CW
  - LoRa Mesh
  - Buzzer
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/timing.png
slug: /meshtastic_morse_code_x1
sku: 100093876,100019795
sidebar_position: 3
last_update:
  date: 12/18/2026
  author: Michelle Huang
createdAt: 2026-12-18T00:00:00.000Z
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/meshtastic_morse_code_x1/
---

## How it works

Send **OK** from a regular Meshtastic node. A SenseCAP MeshTracker X1 running the CW RX demo plays **O** (three long tones), pauses, then plays **K** (long, short, long). The sender types ordinary text. Only the receiving X1 needs the custom firmware.

1. **Send text.** The Meshtastic app passes the message to the sender over Bluetooth. The node sends it as a Meshtastic packet over LoRa.
2. **Read the message.** The receiving X1 checks the destination, mute settings and notification preferences. For an eligible text packet, it reads only the message body. It does not add the sender's name.
3. **Play Morse code.** The nRF52840 schedules 1,100 Hz tones on the built-in buzzer. The firmware handles each tone and pause in turn so it can continue processing mesh traffic during playback.

Here, CW refers to the sound generated on X1. The radio carries digital packets. A conventional continuous-wave receiver cannot hear the letters directly over the air.

## When to use it

| Situation | How to use the demo |
| --- | --- |
| Trail check-ins | Agree on short messages such as `OK` and `WAIT`. Learn their rhythms before putting your phone away. |
| Morse listening practice | Have a partner alternate `E`, `T`, `S` and `EEE`. Listen for the difference between a short gap inside a letter and the longer gap between letters. |
| A two-node demonstration | Show the text on the sending phone while the audience hears it on X1. Disconnect the receiver's phone and repeat to demonstrate local playback. |

Use the app for long instructions, coordinates and private information. People nearby can hear the buzzer. Busy or lengthy messages may be omitted from audio playback, so do not rely on this demo for emergency alerts.

## What you need

| Item | Role |
| --- | --- |
| **Node A** · [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/meshtracker_x1_intro/) | Receiver with the built-in buzzer and a compatible nRF52840 S140 v7 UF2 bootloader |
| **Node B** · another Meshtastic node | Sender running standard Meshtastic firmware |
| Computer and USB-C data cable | Install the demo on A |
| [Meshtastic app](https://meshtastic.org/docs/software/) | Configure both nodes and send test messages. Two phones make it easier to see both ends. |

Both nodes must run Meshtastic. A MeshCore or TapTap node cannot send directly to this demo.

## 1. Flash the receiver over USB

This community demo is based on [Meshtastic 2.8.4, commit 4a85983](https://github.com/meshtastic/firmware/tree/4a8598314d4abc541f21f5481d331ce0dbeedd4f). The receive-and-play workflow has been tested on X1. This build is for **MeshTracker X1 only**. Do not flash it onto a T1000-E or another board.

:::caution
Back up your node identity, channel keys and settings before erasing. Erasing removes stored configuration. Keep a recovery copy of the standard X1 firmware. Follow the [X1 Get Started guide](https://wiki.seeedstudio.com/x1_get_started_for_meshtastic/) and use USB DFU. Seeed warns against OTA updates on X1.
:::

### Enter DFU mode

Press and hold the device button, then **quickly** connect X1 to your computer with a USB cable. Keep holding the button until the white LED turns on.

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

In DFU mode, the white LED stays on and a drive named `X1` appears on your computer.
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

If the drive does not appear, try a data cable and repeat the sequence. Alternatively, use **Enter DFU Mode** in the [Meshtastic Web Flasher](https://flasher.meshtastic.org/) with X1 selected.

### Install the CW demo

1. Download [X1-Meshtastic-CW-RX-v1.uf2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-Meshtastic-CW-RX-v1.uf2)
2. Copy that file to the **X1** drive.
3. Wait for the transfer to finish and X1 to restart. The drive should disappear. Reconnect with the Meshtastic app. If an old Bluetooth pairing fails, remove it and pair again.

## 2. Configure Meshtastic

### Match the radio and channel settings

Power on both nodes. In the Meshtastic app, select the region permitted at your location. Match the modem preset, frequency slot, channel name and channel key. Save the settings and reconnect after any restart. Use a private test channel where possible.

### Enable audible message notifications on A

Open **Settings → Module configuration → External Notification** and enable external notification and buzzer. The screenshots below show the Android interface. Labels can vary across app versions.

![Android Settings and Module configuration with External Notification highlighted](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/settings.png)

## 3. Send a message and listen

Open the same channel on both phones. From **B**, send each test string as a separate message. Confirm that the text arrives on **A**, then listen to the buzzer. Wait for each sequence to finish before sending the next message.

| Send from B | Morse code | What to hear on A |
| --- | --- | --- |
| `E` | `.` | One short tone |
| `T` | `-` | One long tone |
| `S` | `...` | Three closely spaced short tones |
| `EEE` | `. . .` | Three short tones with longer pauses |
| `OK` | `--- -.-` | Three long tones, then long, short, long |
| `X1` | `-..- .----` | A letter followed by a digit |

Listen to the synthesized reference for E, T, S, EEE and OK
<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/reference.wav"></audio>

## Customize the firmware

To add Morse playback to Meshtastic, start with the **receiver's notification handler**. Meshtastic already delivers decoded text to this handler. You can turn the text into sound without changing the sender, the packet format or the LoRa driver.

The [X1 demo source](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-CW-Demo.zip) includes `demo/X1-CW.patch`, which shows the changes to all four files below. Paths are relative to `demo/mesh/`. The demo uses `MESH_TRACKER_X1` guards to keep the changes specific to X1.

### 1. Decide which messages should play

In `src/modules/ExternalNotificationModule.cpp`, find `ExternalNotificationModule::handleReceived()`. Add a branch where Meshtastic normally decides whether to play the message ringtone.

- Keep the existing checks for locally sent messages, silenced notifications, muted senders or channels, and the user's buzzer settings.
- For ordinary `TEXT_MESSAGE_APP` packets, accept direct messages addressed to this node and channel broadcasts allowed by the current buzzer mode. Leave messages containing the bell character on the standard alert path.
- For eligible text, pass the payload and its byte count to the Morse encoder. Skip the normal ringtone for that message so both sounds do not compete for the buzzer.

```cpp
cwPlayer.start(p.payload.bytes, p.payload.size, isDmToUs, millis());
```

Passing only the body keeps the sender's name out of the audio. The encoder reads the bytes immediately and stores the resulting sequence, so playback can continue after the packet handler returns.

### 2. Encode both tones and silence

Add `src/modules/X1Morse.h`. Give the encoder two responsibilities. In `lookup()`, normalize lowercase letters and map each supported character to dots and dashes. In `start()`, insert the pauses that tell the listener where one letter or word ends.

The demo stores dots and dashes as `.` and `-`. The digits `1`, `3` and `7` in the **internal sequence** represent silence measured in time units. They are never transmitted.

| Incoming text | Internal sequence | What the listener hears |
| --- | --- | --- |
| `S` | `.1.1.` | Three dots with one-unit gaps |
| `EEE` | `.3.3.` | Three separate letters with three-unit gaps |
| `E T` | `.7-` | A dot and a dash separated by a word gap |

Use one gap at each boundary. For example, the seven-unit word gap replaces the three-unit letter gap. Adding both would make the pause too long.

### 3. Play one event at a time

In `src/modules/TextMessageModule.cpp`, define a shared `X1Morse cwPlayer` and implement `x1MorseTick()`. The player tracks the next event and its start time. When that time arrives, it reads one event, calculates its duration and starts a timed tone or waits in silence.

```cpp
// e is the next event. left is the duration in milliseconds.
bool sound = e == '.' || e == '-';
left = cw.unit * (sound ? (e == '.' ? 1 : 3) : e - '0');
if (sound) tone(PIN_BUZZER, 1100, left);
cw.due = now + left;
```

In `src/main.cpp`, call the player from `loop()` immediately after the scheduler calculates how long it can sleep:

```cpp
long delayMsec = mainController.runOrDelay();
#ifdef MESH_TRACKER_X1
    extern long x1MorseTick(long);
    delayMsec = x1MorseTick(delayMsec);
#endif
```

The player returns the shorter of the scheduler's wait and the time until the next Morse event. This lets the radio and other tasks run between tones. A loop that calls `delay()` for every dot and dash would hold up those tasks for the entire message.

<details>
<summary>Adjust the speed, pitch or character set</summary>

- **Speed:** Set `unit` in `X1Morse.h` to `1200 / WPM` milliseconds. At 10 WPM a dot lasts 120 ms and a dash lasts 360 ms. For 20 WPM, set `unit` to 60.
- **Pitch:** Change the second argument of `tone()` in `x1MorseTick()` from `1100` to `800` for an 800 Hz tone. Leave the duration and X1 buzzer pin unchanged.
- **Characters:** To support a question mark, add `if (c == '?') return "..--..";` at the start of `lookup()`. The encoder inserts the pauses automatically. Without this mapping, the demo treats the question mark as a word boundary.

</details>

## Reference and troubleshooting

<details>
<summary>International Morse code quick reference</summary>

| Letter | Code | Letter | Code | Digit | Code |
| --- | --- | --- | --- | --- | --- |
| A | `.-` | N | `-.` | 0 | `-----` |
| B | `-...` | O | `---` | 1 | `.----` |
| C | `-.-.` | P | `.--.` | 2 | `..---` |
| D | `-..` | Q | `--.-` | 3 | `...--` |
| E | `.` | R | `.-.` | 4 | `....-` |
| F | `..-.` | S | `...` | 5 | `.....` |
| G | `--.` | T | `-` | 6 | `-....` |
| H | `....` | U | `..-` | 7 | `--...` |
| I | `..` | V | `...-` | 8 | `---..` |
| J | `.---` | W | `.--` | 9 | `----.` |
| K | `-.-` | X | `-..-` |  |  |
| L | `.-..` | Y | `-.--` |  |  |
| M | `--` | Z | `--..` |  |  |

</details>
