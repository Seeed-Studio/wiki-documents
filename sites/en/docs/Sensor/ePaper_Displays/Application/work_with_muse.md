---
description: Connect the reTerminal E1001/E1002 ePaper display to Muse, the AI assistant in the Muse app - flash the firmware, bind the device, and show pictures, weather and more on your e-paper.
title: Work with Muse
keywords:
  - ePaper display
  - Muse
  - muse.ai
  - AI voice assistant
  - reTerminal
  - XIAO
  - TRMNL
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/44.webp
slug: /epaper_work_with_muse
sidebar_position: 13
last_update:
  date: 12/01/2026
  author: Clair
createdAt: '2026-12-01'
url: https://wiki.seeedstudio.com/epaper_work_with_muse/
updatedAt: '2026-12-01'
---

# Work with Muse

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_00_device_scene.jpg" style={{width:800, height:'auto'}}/></div>

[**Muse**](https://muse.ai) is the AI assistant in the Muse app. With the open source [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk), your Seeed ePaper display becomes a **Muse gadget**: it joins your Wi-Fi and talks to Muse, so you can chat with Muse in the app and have it show pictures, time, weather and more right on the e-paper screen. The reTerminal E1001 and E1002 also report the room's temperature and humidity to Muse, so you can simply ask "What's the temperature in my room?".

This page walks you through the whole process: installing the firmware with the web flasher, binding the device to your Muse account in the app, and asking Muse to put content on the display.

## Compatible Hardware

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/145.jpg" style={{width:200, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/146.jpg" style={{width:200, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center">7.5" Monochrome<br/>Integrated terminal<br/>Status and black-and-white pictures from Muse, temperature and humidity</td>
      <td align="center">7.3" Spectra 6 (Color)<br/>Integrated terminal<br/>Status and pictures from Muse, temperature and humidity, with colour pictures from Muse</td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1002-p-6533.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> Get One Now 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## Prerequisites

- **Your reTerminal E1001 or E1002**, charged or plugged in.
- **A USB-C cable that carries data.** 
- **A computer** with the **Chrome** or **Edge** browser (Windows, macOS or Linux).
- **The Muse app** on your iPhone or Android phone, signed in to your Muse account.
- **Your 2.4 GHz Wi-Fi name and password.** The gadget only works on 2.4 GHz networks.
- **An SDK token** from Muse — see Step 1 below.

:::caution
Installing this firmware replaces the software your device came with.
:::

## Step 1: Install Firmware

Everything happens in your browser with the [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) — no programming experience needed.

### Get your SDK token

Every Muse gadget needs an SDK token to connect to Muse. It's a 48-character code starting with `mgst_`, and it ties the gadget to your account.

1. Open [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) and sign in with your Muse account.
2. Go to **Account > SDK tokens**, agree to the token terms and click **Generate token**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" style={{width:600, height:'auto'}}/></div>

3. Copy the token and keep it somewhere handy — you'll paste it in the web flasher.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" style={{width:600, height:'auto'}}/></div>

### Flash with the web flasher

1. **Plug in the device** — connect the reTerminal to your computer with the USB cable.
2. **Open the web flasher** — visit the [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) in Chrome or Edge.
3. **Paste your SDK token** — in the **SDK token** box at the top of the page, paste the token you generated above.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" style={{width:500, height:'auto'}}/></div>

4. **Choose your board and connect** — under **Install**, select **Seeed Studio reTerminal E1001 (7.5" e-paper)** or **E1002 (7.3" colour e-paper)** from the **Board** dropdown, then click **Connect & install**.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_04_choose_device.jpg" style={{width:500, height:'auto'}}/></div>

5. **Pick the serial port** — the browser asks you to choose a serial port. Select the one for your device and click **Connect**. 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_05_install.png" style={{width:500, height:'auto'}}/></div>

6. **Start the installation** — click **Install** and confirm.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_06_install2.png" style={{width:500, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_07_confirm_install.png" style={{width:500, height:'auto'}}/></div>

7. **Wait for it to finish** — keep the tab in front and the cable plugged in while the firmware is written. It takes a minute or two.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_08_waitforinstalling.png" style={{width:500, height:'auto'}}/></div>

8. **Done** — when it says it's done, close the installer window. The page then sends your SDK token to the device, which restarts.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_09_install_done.png" style={{width:500, height:'auto'}}/></div>

After the restart, the e-paper screen shows **Ready to pair over Bluetooth** — the device is waiting to be set up in the Muse app.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_10_installed_device_show.jpg" style={{width:600, height:'auto'}}/></div>

## Step 2: Binding & Configure

### Add the device in the Muse app

1. Keep your phone near the device, with Bluetooth on.
2. In the Muse app, tap the **Settings** icon (bottom left), open **Devices**.
3. Tap **Add Device** (the **+** at the top right).

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" style={{width:800, height:'auto'}}/></div>

### Connect and confirm on the device

1. Pick the device whose name starts with **MuseGadget** and matches your device (for example `MuseGadget-Disp-A6AE44`), then tap **Connect**.
2. When the app asks you to confirm on the device, press the **green button** on the reTerminal. The screen also shows **Press the green button to confirm**.
3. Choose your 2.4 GHz Wi-Fi network and type its password.


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_12_app_bind2.jpg" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_13_bind_device_show.jpg" style={{width:600, height:'auto'}}/></div>

4. Wait until the app shows the device as **Active**. Muse's status appears on the e-paper screen.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_14_bind_success.jpg" style={{width:400, height:'auto'}}/></div>

## Step 3: Upload Images

Every gadget registers what it can do with Muse, so in the Muse app you just ask in plain words. For example, tell Muse:

> On the reTerminal E1001 device I just added, display the current time and date in San Francisco today, along with the weather, ambient temperature and humidity, and the logo below.

Muse draws the content and pushes it to the device — the reply shows what was drawn and how long it took, and the e-paper refreshes a few seconds later.

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_15_talkwithmuse.jpg" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_16_uploadimage.jpg" style={{width:600, height:'auto'}}/></div>

You can also ask for pictures — *"Show a picture of a sunset on my reTerminal."* E-paper takes a few seconds to refresh, and up to about 30 seconds for a full-colour image on the E1002. The reTerminal also has a temperature and humidity sensor, so *"What's the temperature and humidity in my room?"* works too.

---

## For Developers: Build Your Own Muse Application

The steps above flash pre-built firmware and control the device by chatting in the Muse app. This section shows you how to go one step further: **add your own feature to the firmware and let Muse use it** — with your AI coding agent doing most of the work.

### The three repositories

The Muse Gadget ecosystem spans three repositories. Knowing which one you are working in is the first thing to get straight:

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — the upstream. Meta's official open source SDK: the core firmware that turns a board into a Muse gadget (Wi-Fi, BLE pairing, the encrypted session to Muse, the command framework, the on-screen UI). It carries only Meta-supported boards, and you rarely touch it directly — general, board-neutral fixes land here.

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed's copy, and **the repository you clone and build from**. It is the upstream SDK plus Seeed's device support: board configurations for the reTerminal E1001/E1002/Sticky, SenseCAP Watcher/Indicator and XIAO displays, the web flasher, and this project's daily documentation. Everything in this section happens inside a checkout of it.

**Your own fork** — your public GitHub copy of the Seeed repository, where your project code lives. You develop on a branch from it, and when you build something generally useful — device support, board-neutral features, fixes — you submit it back to the Seeed repository as a pull request. If you join the [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/contest/muse-gadget-challenge), the same fork is what you publish to [CodeCraft Hub](https://codecraft.seeed.cc/hub/); the [challenge guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) covers that setup.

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

> Read AGENTS.md. I have a reTerminal E1001. Set up the build environment and flash the firmware to my device. Ask me before large downloads or flashing.

Three things stay with you, not the agent: **the SDK token** (`mgst_…` from [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) — you paste it, the agent puts it in the build config and never commits it), **the hardware** (plugging in, pressing the green button, watching the screen), and **the go/no-go call** on every step the agent proposes.

:::note
**Windows + WSL users:** WSL cannot see your USB serial port by default. Share it with [usbipd-win](https://learn.microsoft.com/windows/dev-environment/wsl/connect-usb): in an admin PowerShell run `usbipd list`, find the board's BUSID (`1a86:7523` for the reTerminal's CH340), then `usbipd bind --busid <BUSID>` and `usbipd attach --wsl --busid <BUSID>`. Re-run `attach` after every replug or WSL restart.
:::

After flashing, the device shows **Ready to pair over Bluetooth** — bind it in the Muse app exactly as in [Step 2](#step-2-binding--configure) above.

**3. Check the link works.** Ask the agent to run the SDK's tools, or run them yourself from `esp32/`:

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

If Muse replies with the device's capabilities (drawing on the display, temperature/humidity), the whole chain — board → encrypted session → Muse VM → command registry — is working. On status-screen boards like the reTerminal E1001, `chat.py` doesn't work — check the same thing by chatting in the Muse app instead.

**4. Describe the project, not the steps.** From the [application development guidance](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos), say what you want in plain language:

> Add a pomodoro timer to the reTerminal E1001 firmware: a `pomodoro.start` command that takes minutes, counts down on the e-paper, and reports back to Muse when it finishes, plus `pomodoro.stop`. Follow AGENTS.md's conventions — async task, Kconfig gating, host test.

The agent reads the relevant docs, writes the code where it belongs, builds, and asks before flashing. You approve, watch, and review the diff — then test on hardware and, if something misbehaves, paste the serial log back to the agent.

### Example: the pomodoro app

Now the part that matters: **making the device do something it couldn't do before**. We built a complete pomodoro application on the reTerminal E1001 exactly this way: two new firmware commands — `pomodoro.start` (counts down on the e-paper title line) and `pomodoro.stop` — and when the timer finishes, the device itself pushes an event back to Muse, which the user sees as a notification in the app.

**How it works at runtime:**

```
Muse app: "Start a 1-minute pomodoro on my reTerminal."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
E-paper title line: "Pomodoro 00:59" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**The whole change, start to finish.** We gave the agent the one-sentence brief from Step 4 above, and it did everything else — created two files (`main/pomodoro.h`, `main/pomodoro.c`), made three small diffs (`noise_control.cpp` to advertise the commands, `app.c` to dispatch them, `CMakeLists.txt` to compile the new file), and built the firmware. This was the agent's complete reply:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**Build, flash, re-pair, try it** — the same commands the agent finished with:

```sh
tools/board.sh reterminal-e1001 build
tools/board.sh reterminal-e1001 flash
```

**Re-pair after flashing** — the firmware changed, so Muse must re-read the command registry to see `pomodoro.start`: remove the device in the app and add it again ([Step 2](#step-2-binding--configure)). Then say:

> Start a 1-minute pomodoro on my reTerminal.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" alt="Muse confirms the pomodoro.start command" width="300"/></p></a>
</div>

What you should see: Muse confirms the start, the e-paper title shows `Pomodoro 00:60` counting down, `Time is up!` when it finishes, and the Muse app receives the completion notification — pushed by *your* code, not by anything built into the SDK.

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" alt="Pomodoro countdown on the reTerminal E1001" width="500"/></p></a>
</div>

A minute later — the task finished naturally and pushed the completion event to Muse:

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" alt="Time is up! when the pomodoro finishes" width="500"/></p></a>
</div>

The device's serial log shows the exact moment Muse calls *your* code:

```
I (55779) link.noise_ctrl: invoke request: command=pomodoro.start
I (55784) link.noise_ctrl: sent control message (137 bytes)
I (58574) link.led: e-paper fast refresh in 920 ms
I (60151) link.heartbeat: hb t=59s setup=done wifi=up ws=up raw=up ble=off ...
```

Read the three lines: Muse asked for `pomodoro.start` (line 1), the firmware accepted and answered (line 2), and the e-paper refreshed with the countdown (line 3). The heartbeats around it are the SDK's routine "all is well" pings — `setup=done wifi=up ws=up` — your command ran right in the middle of normal operation.

**Who designed what?** Muse did none of the drawing. Muse only does two things: understand your sentence ("user wants a 1-minute pomodoro") and pick a tool. The toolbox is the command registry the firmware advertises when it connects — the `noise_control.cpp` diff the agent made, each command described in plain English so Muse can judge when to use it. Once `pomodoro.start` is invoked, everything on screen — the counting task, the title updates, the completion event — is executed by *your* C code, compiled into the firmware. Muse never writes code and never sees the screen.

<!-- TODO: 截图（可选补充）：App 完成通知（pomodoro.finished 推送弹窗） -->

:::tip
**Same sentence, different toolbox.** Say "Start a 1-minute pomodoro" to an E1001 running the stock web-flasher firmware and you get something completely different — Muse improvises with whatever generic commands that device advertises, because `pomodoro.start` is not in its toolbox. That is the whole pattern in one comparison: the device advertises what it *can* do, the AI decides *when* to do it. Writing firmware commands is how you put new tools into Muse's hands — you never program Muse itself. Swap the pomodoro logic for a relay, a sensor poller or a robot arm and nothing else changes.
:::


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

Deeper references when you need them: [esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md) (adding commands, tests), [esp32/devices/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/AGENTS.md) (porting a new board), and the [challenge guide](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md) (publishing to CodeCraft Hub). The Seeed repository welcomes PRs for device support and board-neutral features — the agent you just used is also the best tool for preparing one.

## Resource

- **[Muse Gadget SDK repository](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — source code, supported boards, and build-it-yourself instructions
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — the browser-based flashing tool used in Step 1
- **[SDK tokens](https://gadgets.muse.ai/settings/sdk-tokens)** — create and manage your Muse SDK tokens
- **[Gadget SDK Terms](https://gadgets.muse.ai/sdk-terms)** — the SDK terms of use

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
