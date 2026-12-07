---
description: 输入一句话，让编码代理编辑、烧录并测试固件。两个示例，从最简单的开始——你的 Wi-Fi 和一个 hello-world 按钮，然后是一个页面，你在上面画出路径，小车按路径逐段行驶。
title: AI 辅助开发
keywords:
  - xiao robot kit
  - coding agent
  - ai agent
  - vibe coding
  - claude code
  - codex
  - cursor
  - beginner
  - esp32s3
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_ai_assisted_development
sku: 100058302
sidebar_position: 4
last_update:
  date: 11/19/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-19'
url: https://wiki.seeedstudio.com/cn/xiao_robot_kit_ai_assisted_development/
---

# AI 辅助开发

<div class="table-center">
<table align="center">
  <tr>
    <th>XIAO Robot Kit</th>
    <th>XIAO Robot Board</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.jpg" style={{width:320, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/bazaar_xiao_robot_board1.jpg" style={{width:320, height:'auto'}}/></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> 立即获取 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> 立即获取 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

:::info 本页说明

**你输入一句话。编码代理编辑固件、烧录开发板，并把串口日志读回给你。**

:::

## 概览

两个示例，从最简单的开始。两者都是相同的三步：你描述要改什么，代理编写并烧录固件，然后你阅读它回报的日志。

- **[示例 1：你的网络，然后是一个按钮](#example-1)** ——两行配置和一个按钮，大约十分钟。
- **[示例 2：路径绘制遥控器](#example-2)** ——一个页面，你按厘米画出路径，小车按路径逐段行驶。更长一些，大部分工作由代理完成。

这两个示例都在[示例仓库](https://github.com/Seeed-Projects/XIAO-Robot-Kit)中。引脚、接线和供电请参考[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/)和[硬件实验](https://wiki.seeedstudio.com/cn/xiao_robot_kit_hardware_experiments/)。

运行在 Honor Robot Phone 上的漫游车就是基于这个底盘完成的项目——参见快速上手中的[示例 5](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/#example-5-robot-phone)。

这里的*代理*是指一种可以自主行动的工具：Claude Code、Codex、Cursor 或其他任意 AI 编码代理。它会读取项目文件夹，运行编译器和上传工具，并保持串口打开。你决定要改什么；它来编写、烧录，并告诉你板子返回了什么。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/from_code_to_motion.png" style={{width:700, height:'auto'}}/></div>

## 你需要准备什么

- 一套 **XIAO Robot Kit**，电池已充电并接在**电池接口**上——电机的电流需求超过 USB 口所能提供
- Arduino IDE 中安装 **esp32 core 3.x**——[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/)中有详细步骤。如果缺失，只要说明即可：代理会帮你完成安装，并在安装任何东西前先征求你的同意
- 示例代码：[XIAO-Robot-Kit](https://github.com/Seeed-Projects/XIAO-Robot-Kit) ——你不必自己克隆；下面的两个提示词都会让代理检查仓库是否存在，并在缺失时克隆
- 一款 AI 编码工具，已安装并使用你自己的账号登录——例如 **Claude Code** 或 **Codex** 这类终端代理，或 **Cursor** 这类带侧边聊天面板的编辑器

从各自厂商的页面安装你选择的工具——下面的内容都从它运行之后开始。在任意你有写入权限的文件夹中启动它，不一定要在仓库目录。先输入 `test`：如果有回复，说明工具已在运行。

所有示例都使用同一辆小车底盘。如果你想自己打印，3D 文件位于[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/#resources)的 **Resources** 部分下的 **Mechanical Design** 中。

:::tip
示例 1 和 2 让代理来烧录开发板并读取其串口。若想改为手动上传，请按照[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/)中的 Arduino IDE 步骤操作。
:::

## 1. 你的网络，然后是一个按钮 {#example-1}

示例 1 是一个提示词，完成两件事。首先代理把你的 Wi-Fi 写入示例中，烧录后读取板子打印出的地址。然后它再添加一个按钮，用来打印 hello world。

第一件事只是在一个头文件里改两个字符串，所以就和第二件事放在一起，而不是单独占一节。

### 提示词

插上电池，连接 USB 线，然后粘贴下面的内容：

```text
First check where you are: run git remote -v and look for github.com/Seeed-Projects/XIAO-Robot-Kit.
If that remote is not there, clone https://github.com/Seeed-Projects/XIAO-Robot-Kit.git and do
everything below inside it.

The repository holds three example projects: examples/xiao_robot_kit_web_remote (Arduino,
a Wi-Fi remote control), examples/xiao_robot_kit_ble_control (ESP-IDF, BLE commands) and
examples/xiao_robot_kit_ble_skill (the BLE firmware plus a phone agent skill).
Work on the Wi-Fi remote one.

Step 1, the network: put my home network into it — name MyHome-2.4G, password 12345678.
Tell me which file and which lines you changed. Then flash the board, keep watching its
serial port until it joins the network, and tell me the address it printed — both the IP
and the name it answers to.

Step 2, the button: still in examples/xiao_robot_kit_web_remote, add a button to the web
page. Pressing it prints hello world in the serial log. Leave the motors and the driving
page alone. Then flash again, open the page, press the new button, and keep reading the
serial port until hello world appears. Tell me which files you touched and whether the
test passed.
```

在粘贴之前，把这两个值换成你自己的网络。只有当名称和密码都与路由器匹配时，开发板才会成功加入。

### 返回结果

- **它修改过的文件和行号**，以及开发板加入网络后打印出的地址。
- **检查位置**：这两个值位于 `examples/xiao_robot_kit_web_remote/src/app/car_config.h` 顶部，在 `WIFI_SSID` 和 `WIFI_PASS` 中——除此之外不应该有任何改动。
- **这个地址** 是某一块板子在某个网络上的地址，所以你的会不同，并且随网络变化而改变。
- **`xiaorobot.local`** 是 mDNS 名称：先尝试它，如果你的网络丢失了这个名称，再退回到 IP 地址。

:::tip
开发板只能加入 **2.4 GHz** 网络。如果名称和密码都正确却仍然无法连接，你的路由器很可能为两个频段共用一个名称——请给 2.4 GHz 频段单独设置一个 SSID。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_hello_button_report.jpg" style={{width:700, height:'auto'}}/></div>

自己按下新按钮，`hello world` 就会出现在串口监视器中。如果能编译通过却没有任何输出，把串口输出粘贴回聊天窗口。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_hello_button.jpg" style={{width:320, height:'auto'}}/></div>

:::note
你看到的界面可能会不同——按钮会出现在你的代理决定放置的位置，所以把这里当作一种可能的结果即可。必须满足的只有一点：按下按钮，`hello world` 会出现在串口监视器中。
:::

## 2. 路径绘制遥控器 {#example-2}

示例 1 只改了两行并添加了一个按钮。现在来做点更大的：一辆按你画出的路径行驶的小车。

你先描述需求，代理来构建并烧录，然后在交给你之前先自测——这也是下面的提示词稍长一些的原因。你也可以跳过自己写提示词：和代理把想法聊清楚，让它自己写提示词并运行。

### 项目应具备的内容

1. **一个画布**——用鼠标或手指绘制，以厘米为单位，并且比例尺必须有实际意义。
2. **一个调试视图**——一个日志窗口，承载固件串口输出和协议事件。
3. **这些按钮**——校准、运行、急停、清除和进度。旧的遥控器也要继续可用。
4. **验收标准**——在写任何代码之前就先约定好，什么才算完成。

下图仅用于说明——你实际得到的界面会因提示词和所用 AI 的不同而有所差异。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_path_drawing_page.jpg" style={{width:620, height:'auto'}}/></div>

### 提示词

这个提示词里带有 `COM59` 和 `HelloWorld`——也就是编写它的那台机器的串口和网络。粘贴前请把这两处都改掉，并且不要把密码提交到 git。

```text
First locate the repo: run `git remote -v` and check for `github.com/Seeed-Projects/XIAO-Robot-Kit`. If that remote
is not there, `git clone https://github.com/Seeed-Projects/XIAO-Robot-Kit.git` and do everything below inside it.
Inside the repo use relative paths only — no absolute paths.

You are a senior embedded firmware + web engineer and an autonomous lead. Own the whole feature end to end — do not
ask for step-by-step details.

**Task.** Build a "path-drawing remote" web page for the XIAO Robot Kit (ESP32-S3, Arduino):
- Draw a path on a canvas (mouse + touch); scale in **cm** with a grid ruler (changing scale changes real distance).
- The page converts the path to motion commands and drives the car segment-by-segment over WebSocket.
- Controls: **zero/calibrate**, **start/run**, **e-stop**, clear — plus live progress (done/remaining cm, current
segment).
- Built-in **log window** (mirrors firmware serial + protocol events), so I can send you "log + symptom" for a
round-2 iteration.

**Reference & hardware reuse.** `examples/xiao_robot_kit_web_remote` — reuse its hardware layer (pins, motors,
encoders, IMU) and its drive / encoder-odometry / heading-hold algorithm directly; implement in a **new standalone
folder**, don't modify the example's original files. The new feature **must also keep the example's original remote
control** working: directional keys / joystick, e-stop, calibrate, etc.

**Environment.** Board is **suspended for debug — no real motion**; verify via logs / protocol acks, not movement.
Serial `COM59`. The car joins the same Wi-Fi as this PC: SSID `HelloWorld`, password `HelloWorld` (in your own config
header; don't commit credentials).

**Deliverable.** Flash the final firmware to the board **yourself** (via COM59). Then provide me with: (1) the
**URL / IP address** where the web page is served (e.g., `http://<device-ip>/`) , obtained from the serial log after
the device joins Wi-Fi, and (2) a concise **usage guide** explaining how to open the page, draw a path, set the scale,
calibrate, run, and e-stop — so I can open the page and use it directly. Mark clearly anything not hardware-verified.

**How to work.** Interpret the requirements → write a full spec (architecture, protocol, units, task split) →
dispatch sub-agents per sub-task (firmware closed-loop drive, canvas, scale, send-down state machine, integration) →
each sub-task leaves evidence (real commands + output) → **create your own test agent to run black-box tests**
(drawing, scaling, send-down, e-stop, link-loss, etc.), **and only release after black-box tests pass** → **flash
the final firmware yourself** → then **report the URL and device IP** along with usage instructions.

**Hard requirements.** UI in cm, firmware in mm/deg; waypoint execution = turn angle + straight segment; implement
an encoder-odometry closed-loop "drive N mm"; confirm each segment before sending the next; auto-stop on link loss /
timeout.
```

### 返回了什么

拿到它给出的使用指南，打开页面开始玩起来。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_path_drawing.gif" style={{width:320, height:'auto'}}/></div>

### 如果它行为异常

第一次运行时预期会有 bug。LLM 很少能一次性搞定复杂项目。持续和它对话：说明哪里出错了，对比较棘手的问题，把最近的日志粘贴给它看。

```text
<the symptom, in one sentence — for example: the path turns left but the car turns right>
<the recent log output, pasted>
```

代理自己写了测试和日志输出，所以它可以读自己的输出并进行修补。提示词里的五个黑盒测试也是首要怀疑对象：绘制、缩放、下发、急停、链路丢失。

## 常见问题

### Q1：它报告已编辑，但什么都没变

A：Arduino 会缓存构建结果。让它执行 `compile --clean`，然后再上传一次。

### Q2：代理说已经烧录，但页面打不开

A：查看烧录步骤中的串口日志，使用那里打印出来的地址，而不是你记住的那个。如果没有出现地址，说明开发板从未加入网络——检查名称和密码，然后再检查上面关于 2.4 GHz 的说明。

### Q3：开发板始终没有作为 COM 端口出现

A：把它重新置于 bootloader 模式：按住 XIAO 上的 **BOOT**，插入 USB-C 线，松开，然后再烧录一次。

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，确保您在使用我们产品的过程中尽可能顺畅。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>