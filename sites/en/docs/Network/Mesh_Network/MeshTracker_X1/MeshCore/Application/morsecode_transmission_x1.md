---
description: This guide explains how TapTap turns incoming MeshCore text into Morse audio on MeshTracker X1, when to use it and how to reply with button presets.
title: MorseCode Messaging with SenseCAP MeshTracker X1
sidebar_label: MorseCode Messaging
keywords:
  - Morse Code
  - CW
  - MeshCore
  - MeshTracker X1
  - LoRa Mesh
  - TapTap
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png
slug: /morsecode_transmission_x1
sku: 100019795,100093876
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-11-13T00:00:00.000Z
updatedAt: '2026-12-17'
url: https://wiki.seeedstudio.com/morsecode_transmission_x1/
---

## How Morse messaging works on X1

When a teammate sends **OK** over MeshCore, your SenseCAP MeshTracker X1 can play the message through its buzzer. With TapTap in CW mode, you hear three long tones for **O** (`---`), a letter gap, then long–short–long for **K** (`-.-`). A sender prefix may play before the message. Morse playback works best for short, familiar messages in places where you can hear the buzzer. It is suitable for:

- Trail or field check-ins: Agree on short messages such as `OK` and `WAIT`. 
- Morse listening practice
- Check a two-node setup

This tutorial will show you how to flash taptap firmware and use it to send morse code.

## Install TapTap firmware

### USB with MTools Flasher

**Step 1. Select the X1 build**

Open the [MTools Firmware Flasher](https://mtoolstec.com/flasher/) and select **nRF52840** -> **MeshTracker X1 TapTapFW**.

![MTools Flasher with MeshTracker X1 TapTapFW selected and ADS-B support listed in the release notes](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**Step 2. Connect to the bootloader**

1. Connect X1 to the computer. Click **Enter DFU Mode** and select the X1 serial port if prompted.
2. Wait for X1 to restart in its bootloader. The original serial port may disappear briefly. When the new port appears, click **Connect**, select the X1 bootloader port and confirm in the browser.
3. Check the connection status. 

![Connect device panel with Connect and Enter DFU Mode controls before connecting X1](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**Step 3. Flash and wait for reboot**

Cclick **Flash Firmware** once. Leave the browser tab open and keep the cable connected until the transfer finishes.

![Flash Firmware button before connecting the bootloader](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

Wait for X1 to restart before disconnecting. If the log shows `Flash failed`, check the selected target and bootloader port before retrying.

## Prepare two nodes

| Node | Firmware |
| --- | --- |
| A · Receiver | TapTapFW |
| B · Sender | MeshCore BLE Companion|

## Verify two-way text messaging

1. Keep A in MeshCore mode. In each phone's MeshCore app, choose **Connect → Bluetooth** and connect to the corresponding node.
2. Select the same radio preset permitted in your region on both nodes. Save, reboot and reconnect.
3. Open **Public** on both phones. Send `HELLO` from B and check that it appears on A. Reply with `OK` from A and read it on B.

If you see only outgoing bubbles, troubleshoot the radio link before changing the buzzer settings.

## Enable Morse playback on A

Send each command separately in **Public** on A. Wait for the device reply after each command. A **Sent** check mark alone does not confirm a setting change.

| Command | What to check |
| --- | --- |
| `/wpm` | Record the original speed and the supported range. |
| `/buz` | Note the channel and global modes so you can restore them later. |
| `/buz cw` | Enable Morse playback for incoming messages on this channel. The command itself may be silent. |
| `/wpm 5` | Slow playback to five words per minute for the listening test. |
| `/wpm` then `/buz` | Confirm 5 WPM and CW for Public. |

![Three recorded transmissions aligned at the first dash. Blue marks MESHCORE X1 and green marks each message.](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/Basic_Test_CW.png)

The following replies came from an X1 before slowing playback.

```text
CW speed: 20 WPM (range 5-60)
Usage: /wpm [5-60]
Buzzer CH0(Public): cw, global=rtttl
```

The [TapTap website](https://taptap.mtoolstec.com/) lists 5–50 WPM. The example firmware reports 5–60 WPM. Use the range your device reports. Channel and global values can differ, so verify the result with an incoming message.

## Listen for E, T and EEE

Send each entry from B. Wait for playback to finish before sending the next one. At low speed, a message with a prefix can take over 30 seconds.

| Text from B | Morse text | Listen for this ending |
| --- | --- | --- |
| `E` | `.` | One short tone |
| `T` | `-` | One long tone |
| `EEE` | `. . .` | Three short tones with clear letter gaps |

![Three recorded transmissions aligned at the first dash. Blue marks MESHCORE X1 and green marks each message.](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png)

The shared sequence decodes as **MESHCORE X1**. The three message endings begin around 35.20, 83.50 and 124.78 seconds into the original recording. In EEE, the short tones start about 0.96 seconds apart. The three dots in a single S would be closer together.

### Shorten the sender prefix

If TapTap plays your username before each channel message, a shorter name lets other people hear the message sooner. Change the name on the **sending node** (B in this test).

1. In the MeshCore app connected to B, open **Settings → Public Info → Name**.
2. Replace a long name such as `MeshCore X1` with a short name your group can recognize, such as `1` or `A`. Tap the **check mark** in the upper-right corner to save.

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/CW_Name.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

3. Send `T` again from B. Listen on A for a shorter opening sequence followed by the same long tone for T.

For an especially short prefix, choose a letter such as `E` (one dot). The digit `1` takes five Morse elements (`.----`). If you want shorter prefixes on incoming messages, ask the other senders to shorten their names too.

### Test playback without a phone

Disconnect A's phone while leaving X1 powered on. Send `A` from B. A short tone followed by a long one at the end confirms that this X1 can play incoming text without a connected phone.

## Reply with the X1 button

Reconnect A. Send `/msg` and save the current list, then use `/tap` to record the destination. In a channel where test traffic is welcome, send `/tap here` and verify the destination with `/tap`.

The following command **replaces the existing presets**. Enter it as one line.

```text
/msg TEST0|TEST1|TEST2|TEST3|TEST4|TEST5|TEST6|TEST7
```

1. Confirm all eight entries with `/msg`. Double-press the X1 button to enter selection mode.
2. Press once to advance one slot. Two pitches represent the three binary digits of each slot number from `000` to `111`.
3. Press and hold to confirm, then release when you hear feedback. Holding for five seconds can power off the device.
4. Check which TEST message arrived on B. Restore your presets, destination and playback speed.

## Reference and troubleshooting

<details>
<summary>Missing messages, silent playback or a ringtone instead of Morse</summary>

| Symptom | What to try |
| --- | --- |
| Neither node receives text | Confirm both run MeshCore in mesh mode. Match frequency, bandwidth, spreading factor, coding rate and channel key. |
| Text arrives silently | Check `/buz` in the receiving channel. Disconnect A's phone and send fresh text from B. If supported, use `/play Test:d=4,o=5,b=120:c,e,g` to test local sound separately. |
| A melody plays | Check the channel and global settings. If the reply explicitly reports a global override, save the old setting before testing `/buz cw --global`. This affects all channels. |
| You want a ringtone again | Query `/ringtone`. To replace it, try `/ringtone Test:d=4,o=5,b=120:c,e,g`, then select `/buz rtttl`. Use `/buz off` to mute alerts. |
| Only your own messages appear | Send a new message from the other node. Outgoing messages may not trigger inbound playback. |

</details>

<details>
<summary>International Morse code and timing</summary>

A dot is a short tone and a dash is a long one. Support for punctuation, emoji and non-Latin scripts varies by firmware.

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

Standard PARIS timing gives a dot length of `1200 / WPM` milliseconds. A dash takes three units. Gaps within a letter, between letters and between words take one, three and seven units respectively.

In this recording, dots lasted about 240 ms and dashes about 960 ms. The measured dash is longer than the standard 720 ms at 5 WPM. Treat this as a measurement of this sample only.

See [ITU-R M.1677, International Morse code](https://www.itu.int/rec/R-REC-M.1677/en).

</details>
