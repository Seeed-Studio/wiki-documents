---
description: Connect the SenseCAP Watcher to Muse, the AI assistant in the Muse app - back up factory data, flash the Muse firmware, bind the device, and chat with Muse by voice on your Watcher.
title: SenseCAP Watcher for Muse
keywords:
  - SenseCAP
  - Watcher
  - Muse
  - muse.ai
  - AI voice assistant
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.webp
slug: /sensecap_watcher_for_muse
sidebar_position: 9
last_update:
  date: 12/03/2026
  author: Clair
createdAt: '2026-12-03'
url: https://wiki.seeedstudio.com/sensecap_watcher_for_muse/
updatedAt: '2026-12-03'
---

# SenseCAP Watcher for Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" alt="The SenseCAP Watcher running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) is the AI assistant in the Muse app. With the open source [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk), your SenseCAP Watcher becomes a **Muse gadget**: it joins your Wi-Fi and talks to Muse, so you can chat **by voice** — hold the wheel button and speak, and Muse's reply shows on the round display. The SDK also lets you add your own firmware commands, so Muse can do things the stock device never could — read on for the whole journey.

This page walks you through the whole journey:

- **For everyone** — back up the factory data, flash the Muse firmware with the web flasher, bind the device in the Muse app, and start talking to Muse.
- **For developers** — the three repositories of the Muse Gadget ecosystem, how to brief your AI coding agent (Claude Code, Codex, GLM Coding, …) with the SDK's AGENTS.md, and a complete worked example: adding a pomodoro timer to the firmware with one sentence.

:::caution
Flashing the Muse firmware **overwrites the Watcher's factory data** — the identity SenseCraft APP uses. Back it up first (one command, shown in Step 1) and keep the file: with it, you can always return to the stock firmware.
:::

## Prerequisites

- SenseCAP Watcher
- USB Type-C data cable
- The Muse app, logged in with your muse.ai account
- A 2.4 GHz Wi-Fi network (enterprise networks with secondary authentication are not supported)

## Step 1: Get a token, back up the factory data, flash the firmware

Every Muse gadget needs your **SDK token** to pair — it is sent to the device over USB by the web flasher in the flashing step below, and the device keeps it through updates. Get it first:

1. Log in at [gadgets.muse.ai](https://gadgets.muse.ai) with your muse.ai account and open **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Tick the terms checkbox and click **Generate token** — it is free:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copy** the generated `mgst_…` token and keep it (you can copy it again later from **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

The Watcher keeps its factory identity in a flash partition that the Muse firmware replaces. **Back it up before the first flash** — do not use any "erase flash" option, or the data is gone.

3. Connect the Watcher to your computer with the USB-C cable.
4. In a terminal, run the SDK's paced flashing tool from the [SDK repository](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) (it sends data slowly enough for the Watcher's USB bridge):

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk/esp32
python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT read-flash 0x9000 0x32000 nvsfactory.bin
```

Replace `PORT` with the Watcher's serial port (`/dev/ttyUSB*` on Linux/WSL, `COMx` on Windows). This writes `nvsfactory.bin` — keep it safe.

Now flash the Muse firmware with the [web flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

5. Open the web flasher in Chrome/Edge and **paste your SDK token** into the **SDK token** field, then pick **Seeed Studio SenseCAP Watcher** from the board list. The flasher itself walks you through the two Watcher-specific gotchas — pick the **second** USB Dual_Serial port (the first belongs to the camera chip) and keep the tab in front, since flashing takes **about 4 minutes**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" alt="Web flasher: paste the SDK token before installing" width="500"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" alt="Web flasher: choose the SenseCAP Watcher and connect to the second USB serial port" width="500"/></p></a>
</div>

6. Click **Install Muse Gadget (Seeed Studio SenseCAP Watcher)** and wait for **Done**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" alt="Install Muse Gadget on the Watcher" width="500"/></p></a>
</div>

7. When the flash finishes, the Watcher reboots into Muse and shows **Set up Wi-Fi** with its `MuseGadget-XXXXXX` name.

To return to the stock Seeed firmware later: follow the Watcher [getting started guide](https://wiki.seeedstudio.com/getting_started_with_watcher/) to re-flash the stock agent firmware, then restore the backup with `python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT write-flash 0x9000 nvsfactory.bin`.

## Step 2: Bind the device in the Muse app

1. In the Muse app, open **Settings > Devices > Developer mode**, then **Add Device** (the **+** icon):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Pick `MuseGadget-XXXXXX` from the list (the Watcher screen shows the same name under **Set up Wi-Fi**), and confirm on the Watcher when prompted — the screen asks you to **press the wheel button**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_07_pair_press.jpg" alt="Pair with Muse app: press the wheel button" width="400"/></p>
</div>

3. Choose your Wi-Fi network and enter the password in the app. When the Watcher shows **Connected** and the app lists it as **Active**, you are done.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" alt="Set up Wi-Fi: MuseGadget waiting for the app" width="400"/></p></a>
</div>

## Step 3: Talk to Muse

**Hold the wheel button and speak** — the ring turns red while recording, and the screen shows **Listening**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_press_wheel_listening.jpg" alt="Hold the wheel button and speak: the Watcher is listening" width="400"/></p>
</div>

Release, and the Watcher sends your voice to Muse — the screen shows **Note sent, waiting for Muse**:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_11_note_sent.jpg" alt="Note sent, waiting for Muse" width="400"/></p>
</div>

Muse's reply arrives shortly after and **scrolls on the Watcher's screen**. Try asking about the weather:

> How is the weather today?

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_12_dialog_sunny.jpg" alt="Muse answers the weather on the Watcher" width="400"/></p>
</div>

The same exchange shows up in the Muse app with the voice note:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_app_weather.jpg" alt="The same weather exchange in the Muse app, with the voice note and Muse's reply" width="300"/></p>
</div>

## For Developers: Build Your Own Muse Application

The steps above flash pre-built firmware and control the device by chatting in the Muse app. This section shows you how to go one step further: **add your own feature to the firmware and let Muse use it** — with your AI coding agent doing most of the work.

### The three repositories

The Muse Gadget ecosystem spans three repositories. Knowing which one you are working in is the first thing to get straight:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — the upstream. Meta's official open source SDK: the core firmware that turns a board into a Muse gadget (Wi-Fi, BLE pairing, the encrypted session to Muse, the command framework, the on-screen UI). It carries only Meta-supported boards, and you rarely touch it directly — general, board-neutral fixes land here.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed's copy, and **the repository you clone and build from**. It is the upstream SDK plus Seeed's device support: board configurations for the SenseCAP Watcher, the reTerminal E1001/E1002/Sticky, SenseCAP Indicator and XIAO displays, the web flasher, and this project's daily documentation. Everything in this section happens inside a checkout of it.

**Your own fork** — your public GitHub copy of the Seeed repository, where your project code lives. You develop on a branch from it, and when you build something generally useful — device support, board-neutral features, fixes — you submit it back to the Seeed repository as a pull request. If you join the [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) (see the SDK's [challenge guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)), the same fork is what you publish to CodeCraft Hub.

### Let your coding agent do the work

The SDK was built for this: its root [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) is a machine-readable map of the whole repository — build commands, board identification, where code goes, the async-command pattern, test conventions, token safety. Instead of reading all of it yourself, you hand it to your coding agent and review what it does.

Two AIs play different roles here, and it is worth telling them apart:

- **Muse** — the AI assistant in the Muse app. It runs in the cloud, reads the device's advertised commands at connection time, and calls them for the end user. You never program Muse, and you never write "if the user says X" in firmware.
- **Your coding agent** — Claude Code, Codex, GLM Coding, or any agent you run in your terminal. It reads AGENTS.md, navigates the SDK, writes your feature, builds, and flashes. This is the one you drive.

Your job shifts from "know every file" to **briefing and reviewing**. Four steps:

**1. Clone the SDK and start your agent in it.**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. Tell it your device.** One sentence is enough — the agent reads AGENTS.md and runs the whole setup on its own: installs **ESP-IDF v6.0.1** (the only version that works), identifies which board is attached, asks for your SDK token, and flashes the firmware.

> Read AGENTS.md. I have a SenseCAP Watcher. Set up the build environment and flash the firmware to my device. Ask me before large downloads or flashing.

:::note
The Watcher needs the SDK's paced flashing tool (`tools/muse/paced_esptool.py`) — its USB bridge corrupts data at high baud rates — and the factory-data backup from Step 1. AGENTS.md covers both; make sure the agent mentions them before flashing.
:::

**3. Check the link works.** The Watcher supports the SDK's serial tools — ask the agent to run them, or run them yourself from `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Describe the project, not the steps.** From the [application development guidance](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), say what you want in plain language:

> Add a pomodoro timer to the SenseCAP Watcher firmware: a `pomodoro.start` command that takes minutes, counts down on the display title line, and reports back to Muse when it finishes, plus `pomodoro.stop`. Follow AGENTS.md's conventions — async task, Kconfig gating, host test.

The agent reads the relevant docs, writes the code where it belongs, builds, and asks before flashing. You approve, watch, and review the diff — then test on hardware and, if something misbehaves, paste the serial log back to the agent.

### Example: the pomodoro app

Now the part that matters: **making the device do something it couldn't do before**. We gave the agent a one-sentence brief, and it built a complete pomodoro application for the Watcher — two new commands (`pomodoro.start` / `pomodoro.stop`) that Muse can call, with the countdown drawn on the Watcher's display. Here is the whole story.

**How it works at runtime:**

```
Muse app: "Start a 1-minute pomodoro on my Watcher."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Watcher display title line: "Pomodoro 01:00" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**The whole change, start to finish.** We gave the agent the one-sentence brief from Step 4 above, and it did everything else — created two files (`main/pomodoro.h`, `main/pomodoro.c`), made three small diffs (`noise_control.cpp` to advertise the commands, `app.c` to dispatch them, `CMakeLists.txt` to compile the new file), and built the firmware. This was the agent's complete reply:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" alt="The coding agent's reply to the pomodoro brief: files changed, Watcher build passed, flash instructions" width="700"/></p></a>
</div>

**Build, flash, re-pair, try it** — the same commands the agent finished with:

```sh
tools/board.sh watcher build
tools/board.sh watcher flash
```

:::note
The same factory-data caution from Step 1 applies every time you re-flash: keep `nvsfactory.bin` safe. Re-pair after flashing — the firmware changed, so Muse must re-read the command registry to see `pomodoro.start`: remove the device in the app and add it again. Then say:

> Start a 1-minute pomodoro on my Watcher.
:::

What you should see: Muse confirms the start, the Watcher's display counts down, `Time is up!` when it finishes, and the Muse app receives the completion notification — pushed by *your* code, not by anything built into the SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" alt="The Watcher counting down a 1-minute pomodoro started by voice" width="300"/></p></a>
</div>

### Stock firmware vs. your firmware: who designs the experience?

The pomodoro app also shows where the line between Muse and your code sits. Say "Start a 1-minute pomodoro" to a Watcher running the **stock web-flasher firmware** and you get something completely different: `pomodoro.start` is not in that device's toolbox, so Muse improvises — it picks whatever generic commands the stock firmware advertises, and it designs what appears on the screen by itself. That is the stock experience: **Muse does the designing**, and it is different every time.

Modify the SDK and the roles shift. Your `pomodoro.start` puts a purpose-built tool in Muse's hands: the countdown UI is fixed, deterministic and repeatable — *you* designed that part — while Muse still owns the part it is good at, deciding **when** to call the command and phrasing the answer for the user. The device advertises what it *can* do; the AI decides *when* to do it. You never program Muse itself — you give it better tools.

That is what makes SDK modification worth it: everything creative you want to be reliable — the screen layout, the sensor loop, the relay logic — you build into the firmware, and everything that benefits from intelligence Muse handles. Swap the pomodoro logic for a relay, a sensor poller or a robot arm and nothing else changes.

### Where your code goes next

That's the whole loop — and it repeats for any feature you can imagine. Brief the agent with what you want; this table (from [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) tells it — and you — where each kind of change lands:

| You want... | Build it as |
|---|---|
| Muse to read a sensor | A reading in `sensors.read` |
| Muse to switch or trigger something | A new command (e.g. `relay.set`) |
| Muse to show something on screen | `display.draw_url` / a new screen command |
| Muse to use the Watcher camera | `camera.capture` (enable it in menuconfig first) |
| A different screen UI | Changes in `components/muse/` |
| Muse to control devices on your network | A skill: one Markdown file, no firmware change |
| The same on a Raspberry Pi | The Linux SDK |

Deeper references when you need them: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adding commands, tests), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) (Watcher power behavior, camera, partition layout), and the [challenge guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publishing to CodeCraft Hub). The Seeed repository welcomes PRs for device support and board-neutral features — the agent you just used is also the best tool for preparing one.

## Resource

- **[Muse Gadget SDK repository](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — source code, supported boards, and build-it-yourself instructions
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — the browser-based flashing tool used in Step 1
- **[SDK tokens](https://gadgets.muse.ai/settings/sdk-tokens)** — create and manage your Muse SDK tokens
- **[Gadget SDK Terms](https://gadgets.muse.ai/sdk-terms)** — the SDK terms of use
- **[SenseCAP Watcher wiki](https://wiki.seeedstudio.com/watcher/)** — the Watcher's main product page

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
