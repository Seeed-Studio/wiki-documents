---
description: Connect the SenseCAP Indicator to Muse, the AI assistant in the Muse app - flash the Muse firmware, bind the device, chat by text, let Muse draw on the 4-inch screen and read the built-in sensors.
title: SenseCAP Indicator for Muse
keywords:
  - SenseCAP Indicator
  - Muse
  - muse.ai
  - AI assistant
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.webp
slug: /sensecap_indicator_for_muse
sidebar_position: 10
last_update:
  date: 12/04/2026
  author: Clair
createdAt: '2026-12-04'
url: https://wiki.seeedstudio.com/sensecap_indicator_for_muse/
updatedAt: '2026-12-07'
---

# SenseCAP Indicator for Muse

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" alt="The SenseCAP Indicator running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) is the AI assistant in the Muse app. With the open source [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk), your SenseCAP Indicator becomes a **Muse gadget**: it joins your Wi-Fi and talks to Muse, and you control everything by **chatting in plain language** in the app. Here is what the pair can do:

- **Show things on the 4-inch, 480×480 colour screen** — the main event. Muse designs and pushes what fits your request: a weather card, a photo as a desk frame, a note or checklist, a countdown. Each screen update takes a few seconds to arrive, so think **slow slideshow, not live video** — every screen is a snapshot Muse pushed.
- **Chat by text** — the Indicator has no microphone or speaker, so you type in the app; the answer appears on both the app and the device screen.
- **Read the room's air (D1S / D1Pro)** — Muse reads the built-in CO₂ and tVOC sensors, plus temperature and humidity from the Grove AHT20, and answers with live numbers. The D1 and D1L variants have no sensors.
- **Watch your home network** — the firmware can scan your LAN, and Muse can tell you what is online.
- **Do things the stock device never could** — the SDK lets you add your own firmware commands, and Muse will use them like any built-in one.

This page walks you through the whole journey:

- **For everyone** — flash the Muse firmware with the web flasher, bind the device in the Muse app, and start chatting.
- **For developers** — the three repositories of the Muse Gadget ecosystem, how to brief your AI coding agent with the SDK's AGENTS.md, and a complete worked example: adding a pomodoro timer to the firmware with one sentence.

## Prerequisites

- SenseCAP Indicator (D1, D1S, D1Pro, D1L) — air-sensor features need a D1S or D1Pro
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

3. Open the web flasher in Chrome/Edge and **paste your SDK token** into the **SDK token** field, then pick **Seeed Studio SenseCAP Indicator** from the board list and click **Connect & install** — pick the port with **USB-SERIAL CH340** in its name (`COMx` on Windows, `/dev/ttyUSB*` on Linux/WSL; the other USB device the Indicator shows is its RP2040 sensor core, not the flash port):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" alt="Web flasher: pick the SenseCAP Indicator and Connect & install" width="500"/></p></a>
</div>

4. In the pop-up, click **Install Muse Gadget (Seeed Studio SenseCAP Indicator)**:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" alt="Install Muse Gadget (Seeed Studio SenseCAP Indicator)" width="500"/></p></a>
</div>

5. The installer asks to **erase the device** — tick **Erase device** and click **Next**, then confirm with **Install**. Unlike the Watcher, the Indicator keeps no factory pairing data that the Muse firmware would overwrite, so erasing is safe. (To return to the stock Seeed firmware later, flash it back with [Flash Download Tool](https://wiki.seeedstudio.com/SenseCAP_Indicator_How_To_Flash_The_Default_Firmware).)

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_03_erase.png" alt="Erase device: tick and Next" width="450"/></p>
</div>

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_04_confirm.png" alt="Confirm Installation: click Install" width="450"/></p>
</div>

6. The flash takes **about 2 minutes** — keep the tab in front. When it says **Done**, the Indicator reboots into Muse with your token already sent:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" alt="Done: the web flasher finishes" width="400"/></p></a>
</div>

The device side, live — the Indicator reboots straight into Muse:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" alt="The Indicator reboots into Muse" width="400"/></p></a>
</div>

## Step 2: Bind the device in the Muse app

1. In the Muse app, open **Settings > Devices > Developer mode**, then **Add Device** (the **+** icon):

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. Pick `MuseGadget-Disp-XXXXXX` from the list (the Indicator screen shows the same name), and confirm on the Indicator when prompted — **press the button on top of the case**; the screen flashes while pairing:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_08_pair_button.gif" alt="Pairing on the Indicator: the screen flashes while waiting for the button" width="400"/></p>
</div>

3. Choose your Wi-Fi network and enter the password in the app. When the Indicator shows the Muse mascot and the app lists it as **Active**, you are done:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_07_pair_ready.jpg" alt="Paired: the Indicator shows the Muse mascot" width="500"/></p>
</div>

## Step 3: Chat with Muse

Type in the Muse app — the answer arrives on both the app and the Indicator screen. Try asking about the weather, and let Muse put it on the screen:

> How has the weather been in LA recently? Display it on the SenseCAP Indicator.

Muse writes the answer in the app and, on its own, designs a weather card for the 480×480 display — recent days and the week ahead, sourced and timestamped:

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_09_chat_app.jpg" alt="Muse answers in the app and says the card is on the Indicator" width="300"/></p>
</div>
<div class="get_one_now_container" align="center">

    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_10_weather_card.jpg" alt="The weather card Muse designed, shown on the Indicator" width="500"/></p>
</div>

That is the pattern to remember: **you ask in plain language, Muse decides how to use the device** — a text answer, a drawing on the screen, a sensor reading — whatever fits the request.

On the **D1S and D1Pro**, the Indicator also has built-in air sensors (CO₂ and tVOC; temperature and humidity come from the Grove AHT20 in the box — plug it in). Muse reads them all at once with `sensors.read` and answers with live numbers — try "What's the CO₂ level in this room right now?"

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

> Read AGENTS.md. I have a SenseCAP Indicator. Set up the build environment and flash the firmware to my device. Ask me before large downloads or flashing.

**3. Check the link works.** The Indicator supports the SDK's serial tools — ask the agent to run them, or run them yourself from `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. Describe the project, not the steps.** From the [application development guidance](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), say what you want in plain language:

> Add a pomodoro timer to the SenseCAP Indicator firmware: a `pomodoro.start` command that takes minutes, counts down on the display, and reports back to Muse when it finishes, plus `pomodoro.stop`. Follow AGENTS.md's conventions — async task, Kconfig gating, host test.

The agent reads the relevant docs, writes the code where it belongs, builds, and asks before flashing. You approve, watch, and review the diff — then test on hardware and, if something misbehaves, paste the serial log back to the agent.

### Example: the pomodoro app

Now the part that matters: **making the device do something it couldn't do before**. We gave the agent a one-sentence brief, and it built a complete pomodoro application for the Indicator — two new commands (`pomodoro.start` / `pomodoro.stop`) that Muse can call, with the countdown drawn on the Indicator's display. Here is the whole story.

**How it works at runtime:**

```
Muse app: "Start a 1-minute pomodoro on my Indicator."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Indicator display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**The whole change, start to finish.** We gave the agent the one-sentence brief from Step 4 above, and it did everything else — created two files (`main/pomodoro.h`, `main/pomodoro.c`), made three small diffs (`noise_control.cpp` to advertise the commands, `app.c` to dispatch them, `CMakeLists.txt` to compile the new file), and built the firmware. This was the agent's complete reply:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**Build, flash, re-pair, try it** — the same commands the agent finished with:

```sh
tools/board.sh sensecap-indicator build
tools/board.sh sensecap-indicator flash
```

:::note
Re-pair after flashing — the firmware changed, so Muse must re-read the command registry to see `pomodoro.start`: remove the device in the app and add it again. Then say:

> Start a 1-minute pomodoro on my Indicator.
:::

What you should see: Muse confirms the start, the Indicator's display counts down, `Time is up!` when it finishes, and the Muse app receives the completion notification — pushed by *your* code, not by anything built into the SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" alt="The Indicator counting down a 1-minute pomodoro started from the app" width="450"/></p></a>
</div>

### Stock firmware vs. your firmware: who designs the experience?

The pomodoro app also shows where the line between Muse and your code sits. Ask an Indicator running the **stock web-flasher firmware** to start a pomodoro and you get something completely different: `pomodoro.start` is not in that device's toolbox, so Muse improvises — it picks whatever generic commands the stock firmware advertises, and it designs what appears on the screen by itself. That is the stock experience: **Muse does the designing**, and it is different every time.

Modify the SDK and the roles shift. Your `pomodoro.start` puts a purpose-built tool in Muse's hands: the countdown UI is fixed, deterministic and repeatable — *you* designed that part — while Muse still owns the part it is good at, deciding **when** to call the command and phrasing the answer for the user. The device advertises what it *can* do; the AI decides *when* to do it. You never program Muse itself — you give it better tools.

That is what makes SDK modification worth it: everything creative you want to be reliable — the screen layout, the sensor loop, the relay logic — you build into the firmware, and everything that benefits from intelligence Muse handles. Swap the pomodoro logic for a relay, a sensor poller or a robot arm and nothing else changes.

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

Deeper references when you need them: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adding commands, tests), [esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) (Indicator sensor chain, display driver details), and the [challenge guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publishing to CodeCraft Hub). The Seeed repository welcomes PRs for device support and board-neutral features — the agent you just used is also the best tool for preparing one.

## Resource

- **[Muse Gadget SDK repository](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — source code, supported boards, and build-it-yourself instructions
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — the browser-based flashing tool used in Step 1
- **[SDK tokens](https://gadgets.muse.ai/settings/sdk-tokens)** — create and manage your Muse SDK tokens
- **[Gadget SDK Terms](https://gadgets.muse.ai/sdk-terms)** — the SDK terms of use
- **[SenseCAP Indicator wiki](https://wiki.seeedstudio.com/Sensor/SenseCAP/SenseCAP_Indicator/Get_started_with_SenseCAP_Indicator/)** — the Indicator's main product page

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
