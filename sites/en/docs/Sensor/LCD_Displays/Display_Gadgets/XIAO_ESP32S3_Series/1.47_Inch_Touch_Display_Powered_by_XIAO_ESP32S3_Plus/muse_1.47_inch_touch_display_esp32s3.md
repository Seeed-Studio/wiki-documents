---
description: Connect the XIAO 1.47'' IPS Touch Display (ESP32-S3) to Muse - flash the Muse firmware, bind the device, talk to Muse with the onboard microphone, and add your own firmware features with an AI coding agent.
title: 1.47'' IPS Touch Display for Muse
keywords:
  - XIAO
  - ESP32-S3
  - 1.47 IPS Display
  - Muse
  - muse.ai
  - AI assistant
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.webp
slug: /147_inch_touch_display_for_muse
sidebar_position: 3
last_update:
  date: 12/07/2026
  author: Clair
createdAt: '2026-12-07'
url: https://wiki.seeedstudio.com/147_inch_touch_display_for_muse/
updatedAt: '2026-12-07'
---

# 1.47'' IPS Touch Display for Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" alt="The display on a desk showing a week of weather drawn by Muse" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) is the AI assistant in the Muse app. With the open source [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk), your XIAO 1.47'' IPS Touch Display becomes a **Muse gadget**. Here is what the pair can do:

- **Talk to Muse, hands on the board** — the board has a built-in PDM microphone: hold **USR1**, speak, release, and your voice goes to Muse as a voice note. There is no speaker, so **Muse's reply is text, scrolling on the 172×320 screen**.
- **Touch and buttons** — swipe to open Settings (microphone gain, Wi-Fi, pairing), scroll with swipes, and press **USR2** to sleep and wake the screen.
- **Do things the stock demo never could** — the SDK lets you add your own firmware commands, and Muse will use them like any built-in one. The board's IMU, MicroSD slot and battery input are not used by the Muse firmware yet — they are yours to wire up.

This page walks you through the whole journey:

- **For everyone** — flash the Muse firmware with the web flasher, bind the device in the Muse app, and start talking to Muse.
- **For developers** — the three repositories of the Muse Gadget ecosystem, how to brief your AI coding agent (Claude Code, Codex, GLM Coding, …) with the SDK's AGENTS.md, and a complete worked example: adding a pomodoro timer to the firmware with one sentence.

## Prerequisites

- XIAO 1.47'' IPS Touch Display (ESP32-S3)
- USB Type-C data cable
- The Muse app, logged in with your muse.ai account
- A 2.4 GHz Wi-Fi network (enterprise networks with secondary authentication are not supported)

## Step 1: Get a token, then flash the firmware

Every Muse gadget needs your **SDK token** to pair — it is sent to the device over USB by the web flasher in the flashing step below, and the device keeps it through updates. Get it first:

1. Log in at [gadgets.muse.ai](https://gadgets.muse.ai) with your muse.ai account and open **SDK tokens** ([gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)). Tick the terms checkbox and click **Generate token** — it is free:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **Copy** the generated `mgst_…` token and keep it (you can copy it again later from **Your tokens**):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Now flash the Muse firmware with the [web flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/):

3. Connect the board to your computer with the USB-C cable, open the web flasher in Chrome/Edge and **paste your SDK token** into the **SDK token** field, then pick **Seeed Studio XIAO ESP32-S3 1.47" Touch Display** from the board list and click **Connect & install**. The board shows up over its **native USB port** — there is no separate USB-UART bridge to tell apart, so just pick the port the browser offers:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" alt="Web flasher: pick the XIAO 1.47-inch touch display and Connect & install" width="500"/></p></a>
</div>

4. The browser asks to install the flasher's serial driver — click **Install** and approve the prompt:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" alt="The browser asks to install the flasher's serial driver — click Install" width="450"/></p></a>
</div>

5. The installer asks to **erase the device** — tick it and continue. The board keeps no factory pairing data that the Muse firmware would overwrite, so erasing is safe (and it gives the firmware a clean NVS to start from):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" alt="Erase device: safe on this board" width="450"/></p></a>
</div>

6. Confirm the installation — the browser shows exactly what will be written to the board:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" alt="Confirm Installation dialog listing the files to be flashed" width="450"/></p></a>
</div>

7. The flash takes **about a minute** — keep the tab in front and watch the progress:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" alt="Installing: the flash progress bar" width="450"/></p></a>
</div>

8. When it says **Done**, the board reboots straight into Muse and shows its `MuseGadget-XXXXXX` name:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" alt="Installer showing Done — the board reboots into Muse" width="450"/></p></a>
</div>

## Step 2: Bind the device in the Muse app

1. In the Muse app, open **Settings > Devices > +**, then **Add Device** :

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Pick `MuseGadget-XXXXXX` from the list (the screen shows the same name), and confirm on the board when prompted — **tap Confirm on the touchscreen**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" alt="Phone asking to connect to MuseGadget-XXXXXX, with Confirm on the board's touchscreen" width="400"/></p></a>
</div>

3. Choose your Wi-Fi network and enter the password in the app. The board shows **Set up Wi-Fi** while it waits for the credentials; when the app lists the device as **Active**, you are done:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" alt="The board waiting for Wi-Fi credentials, showing Set up Wi-Fi and its MuseGadget name" width="400"/></p></a>
</div>

## Step 3: Talk to Muse

**Hold USR1 and speak** — within about 20 cm in a quiet room works best. While you hold it, the screen frames itself in red:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" alt="Holding USR1: the screen is framed in red while recording" width="400"/></p></a>
</div>

Release, and your voice goes to Muse as a voice note. Try asking about the weather:

> How is the weather today?

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" alt="Muse's reply scrolls on the 1.47-inch screen" width="400"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" alt="The Muse app showing the voice note, the question and Muse's reply" width="400"/></p></a>
</div>


## For Developers: Build Your Own Muse Application

The steps above flash pre-built firmware and control the device by chatting in the Muse app. This section shows you how to go one step further: **add your own feature to the firmware and let Muse use it** — with your AI coding agent doing most of the work.

### The three repositories

The Muse Gadget ecosystem spans three repositories. Knowing which one you are working in is the first thing to get straight:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — the upstream. Meta's official open source SDK: the core firmware that turns a board into a Muse gadget (Wi-Fi, BLE pairing, the encrypted session to Muse, the command framework, the on-screen UI). It carries only Meta-supported boards, and you rarely touch it directly — general, board-neutral fixes land here.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed's copy, and **the repository you clone and build from**. It is the upstream SDK plus Seeed's device support: board configurations for the SenseCAP Watcher, the reTerminal E1001/E1002/Sticky, SenseCAP Indicator, this display and the other XIAO boards, the web flasher, and this project's daily documentation. 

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

**2. Tell it your device.** One sentence is enough — the agent reads AGENTS.md and runs the whole setup on its own: installs **ESP-IDF v6.0.1** (the only version that works), identifies which board is attached (this one identifies itself over its native USB), asks for your SDK token, and flashes the firmware.

> Read AGENTS.md. I have a Seeed XIAO ESP32-S3 1.47 Touch Display. Set up the build environment and flash the firmware to my device. Ask me before large downloads or flashing.

**3. Check the link works.** The SDK's serial tools talk to the board over the same native USB cable — ask the agent to run them, or run them yourself from `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Describe the project, not the steps.** From the [application development guidance](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), say what you want in plain language:

> Add a pomodoro timer to the firmware: a `pomodoro.start` command that takes minutes, counts down on the display, and reports back to Muse when it finishes, plus `pomodoro.stop`. Follow AGENTS.md's conventions — async task, host test.

The agent reads the relevant docs, writes the code where it belongs, builds, and asks before flashing. You approve, watch, and review the diff — then test on hardware and, if something misbehaves, paste the serial log back to the agent.

### Example: the pomodoro app

Now the part that matters: **making the device do something it couldn't do before**. We gave the agent a one-sentence brief, and it built a complete pomodoro application — two new commands (`pomodoro.start` / `pomodoro.stop`) that Muse can call, with the countdown drawn on the display. Here is the whole story.

**How it works at runtime:**

```
Muse app: "Start a 1-minute pomodoro on my display."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**The whole change, start to finish.** We gave the agent the one-sentence brief from Step 4 above, and it did everything else — created two files (`main/pomodoro.h`, `main/pomodoro.c`), made three small diffs (`noise_control.cpp` to advertise the commands, `app.c` to dispatch them, `CMakeLists.txt` to compile the new file), and built the firmware. This was the agent's complete reply:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: build passed, binary size, flash instructions" width="700"/></p></a>
</div>

**Build, flash, re-pair, try it** — the same commands the agent finished with (note the argument order: this board uses the SDK's `tools/muse/board.sh`, which takes `build|flash` first):

```sh
tools/muse/board.sh build xiao147
tools/muse/board.sh flash xiao147
```

:::note
Re-pair after flashing — the firmware changed, so Muse must re-read the command registry to see `pomodoro.start`: remove the device in the app and add it again. Then say:

> Start a 1-minute pomodoro on my display.
:::

What you should see: Muse confirms the start, the display counts down as `Pomodoro 00:59`, `Time is up!` when it finishes, and the Muse app receives the completion notification — pushed by *your* code, not by anything built into the SDK.

### Stock firmware vs. your firmware: who designs the experience?

The pomodoro app also shows where the line between Muse and your code sits. Ask a board running the **stock web-flasher firmware** to start a pomodoro and you get something completely different: `pomodoro.start` is not in that device's toolbox, so Muse improvises — it picks whatever generic commands the stock firmware advertises, and it designs what appears on the screen by itself ("it has no built-in timer, so I'm flipping frames"). That is the stock experience: **Muse does the designing**, and it is different every time.

Modify the SDK and the roles shift. Your `pomodoro.start` puts a purpose-built tool in Muse's hands: the countdown UI is fixed, deterministic and repeatable — *you* designed that part — while Muse still owns the part it is good at, deciding **when** to call the command and phrasing the answer for the user. The device advertises what it *can* do; the AI decides *when* to do it. You never program Muse itself — you give it better tools.

### Where your code goes next

That's the whole loop — and it repeats for any feature you can imagine. Brief the agent with what you want; this table (from [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)) tells it — and you — where each kind of change lands:

| You want... | Build it as |
|---|---|
| Muse to read a sensor | A reading in `sensors.read` |
| Muse to switch or trigger something | A new command (e.g. `relay.set`) |
| Muse to show something on screen | `display.draw_url` / a new screen command |
| A different screen UI | Changes in `components/muse/` |
| Muse to control devices on your network | A skill: one Markdown file, no firmware change |
| The same on a Raspberry Pi | The Linux SDK |

And this board gives you an obvious next move: its **LSM6DS3 IMU and MicroSD slot are not used by the Muse firmware yet**. "Muse, did someone just pick the display up?" is one `sensors.read` entry away — brief the agent, review the diff, flash.

Deeper references when you need them: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adding commands, tests), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) and this board's [setup guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/seeed-xiao-s3-147.md) (panel sequence, PDM microphone, pins), and the [challenge guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publishing to CodeCraft Hub). The Seeed repository welcomes PRs for device support and board-neutral features — the agent you just used is also the best tool for preparing one.

## Resource

- **[Muse Gadget SDK repository](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — source code, supported boards, and build-it-yourself instructions
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — the browser-based flashing tool used in Step 1
- **[SDK tokens](https://gadgets.muse.ai/settings/sdk-tokens)** — create and manage your Muse SDK tokens
- **[Gadget SDK Terms](https://gadgets.muse.ai/sdk-terms)** — the SDK terms of use
- **[Getting Started with XIAO 1.47'' IPS Display](https://wiki.seeedstudio.com/getting_started_1.47_inch_touch_display_esp32s3/)** — the board's main wiki page (Arduino demos, hardware overview)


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
