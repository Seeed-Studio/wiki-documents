---
description: 将 XIAO 1.47 英寸 IPS 触摸显示屏（ESP32-S3）连接到 Muse——烧录 Muse 固件、绑定设备、使用板载麦克风与 Muse 对话，并借助 AI 编程智能体添加自己的固件功能。
title: 适用于 Muse 的 1.47 英寸 IPS 触摸显示屏
keywords:
  - XIAO
  - ESP32-S3
  - 1.47 英寸 IPS 显示屏
  - Muse
  - muse.ai
  - AI 助手
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.webp
slug: /147_inch_touch_display_for_muse
sidebar_position: 3
last_update:
  date: 12/07/2026
  author: Clair
createdAt: '2026-12-07'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/cn/147_inch_touch_display_for_muse/
---

# 适用于 Muse 的 1.47 英寸 IPS 触摸显示屏

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" alt="The display on a desk showing a week of weather drawn by Muse" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) 是 Muse 应用中的 AI 助手。借助开源的 [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)，你的 XIAO 1.47 英寸 IPS 触摸显示屏就能成为一台 **Muse 设备**。两者配合可以实现以下功能：

- **通过开发板与 Muse 对话**——开发板内置 PDM 麦克风：按住 **USR1**，说话后松开，你的语音就会以语音消息的形式发送给 Muse。开发板没有扬声器，因此 **Muse 的回复会以文本形式在 172×320 屏幕上滚动显示**。
- **触摸和按键操作**——滑动打开 Settings（麦克风增益、Wi-Fi、配对），通过滑动滚动内容，按 **USR2** 使屏幕休眠或唤醒。
- **实现原版演示程序无法做到的功能**——SDK 允许你添加自己的固件命令，Muse 会像使用内置命令一样使用它们。Muse 固件目前尚未使用开发板的 IMU、MicroSD 卡槽和电池输入接口，你可以自行接入并使用。

本页面将引导你完成整个过程：

- **适合所有用户**——使用网页烧录工具烧录 Muse 固件，在 Muse 应用中绑定设备，然后开始与 Muse 对话。
- **适合开发者**——介绍 Muse Gadget 生态系统的三个代码仓库、如何使用 SDK 的 AGENTS.md 向 AI 编程智能体（Claude Code、Codex、GLM Coding 等）说明需求，以及一个完整的实战示例：用一句话为固件添加番茄钟。

## 准备工作

- XIAO 1.47 英寸 IPS 触摸显示屏（ESP32-S3）
- USB Type-C 数据线
- Muse 应用，并已使用 muse.ai 账户登录
- 2.4 GHz Wi-Fi 网络（不支持需要二次认证的企业网络）

## 第 1 步：获取令牌并烧录固件

每台 Muse 设备都需要你的 **SDK 令牌**才能配对——在下方的烧录步骤中，网页烧录工具会通过 USB 将令牌发送到设备，设备会在更新后保留该令牌。请先获取令牌：

1. 使用 muse.ai 账户登录 [gadgets.muse.ai](https://gadgets.muse.ai)，然后打开 **SDK tokens**（[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)）。勾选条款复选框并点击 **Generate token**——这是免费的：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **复制**生成的 `mgst_…` 令牌并妥善保存（之后也可以从 **Your tokens** 再次复制）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

现在使用[网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)烧录 Muse 固件：

3. 使用 USB-C 数据线将开发板连接到电脑，在 Chrome 或 Edge 中打开网页烧录工具，将 **SDK 令牌粘贴**到 **SDK token** 字段中，然后从开发板列表中选择 **Seeed Studio XIAO ESP32-S3 1.47" Touch Display**，点击 **Connect & install**。开发板通过其**原生 USB 端口**显示——没有需要区分的独立 USB-UART 桥接器，因此只需选择浏览器提供的端口：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" alt="Web flasher: pick the XIAO 1.47-inch touch display and Connect & install" width="500"/></p></a>
</div>

4. 浏览器会要求安装烧录工具的串口驱动——点击 **Install** 并确认提示：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" alt="The browser asks to install the flasher's serial driver — click Install" width="450"/></p></a>
</div>

5. 安装程序会询问是否**擦除设备**——勾选该选项并继续。开发板没有保存会被 Muse 固件覆盖的出厂配对数据，因此擦除是安全的（而且可以让固件从干净的 NVS 开始运行）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" alt="Erase device: safe on this board" width="450"/></p></a>
</div>

6. 确认安装——浏览器会显示将要写入开发板的具体内容：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" alt="Confirm Installation dialog listing the files to be flashed" width="450"/></p></a>
</div>

7. 烧录大约需要 **1 分钟**——请保持标签页处于前台并留意进度：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" alt="Installing: the flash progress bar" width="450"/></p></a>
</div>

8. 显示 **Done** 后，开发板会重启并直接进入 Muse，显示其 `MuseGadget-XXXXXX` 名称：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" alt="Installer showing Done — the board reboots into Muse" width="450"/></p></a>
</div>

## 第 2 步：在 Muse 应用中绑定设备

1. 在 Muse 应用中，打开 **Settings > Devices > +**，然后选择 **Add Device**：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. 从列表中选择 `MuseGadget-XXXXXX`（屏幕上显示相同的名称），并在出现提示时在开发板上确认——**点击触摸屏上的 Confirm**：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" alt="Phone asking to connect to MuseGadget-XXXXXX, with Confirm on the board's touchscreen" width="400"/></p></a>
</div>

3. 在应用中选择你的 Wi-Fi 网络并输入密码。开发板等待网络凭据时会显示 **Set up Wi-Fi**；当应用中设备的状态显示为 **Active** 时，即表示设置完成：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" alt="The board waiting for Wi-Fi credentials, showing Set up Wi-Fi and its MuseGadget name" width="400"/></p></a>
</div>

## 第 3 步：与 Muse 对话

**按住 USR1 并说话**——在安静的房间内，距离约 20 厘米以内效果最佳。按住期间，屏幕会显示红色边框：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" alt="Holding USR1: the screen is framed in red while recording" width="400"/></p></a>
</div>

松开按键后，你的语音会以语音消息的形式发送给 Muse。试着询问天气：

> 今天天气怎么样？

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" alt="Muse's reply scrolls on the 1.47-inch screen" width="400"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" alt="The Muse app showing the voice note, the question and Muse's reply" width="400"/></p></a>
</div>


## 开发者指南：构建自己的 Muse 应用

上述步骤介绍了如何烧录预构建固件，并通过在 Muse 应用中对话来控制设备。本节将介绍如何更进一步：**为固件添加自己的功能并让 Muse 使用它**——大部分工作由你的 AI 编程智能体完成。

### 三个仓库

Muse Gadget 生态系统涉及三个仓库。首先要弄清楚你正在使用哪一个：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — 上游仓库。Meta 官方开源 SDK：将开发板变成 Muse 设备的核心固件（Wi-Fi、BLE 配对、与 Muse 的加密会话、命令框架和屏幕界面）。它只包含 Meta 支持的开发板，你很少需要直接修改它；通用的、与开发板无关的修复会提交到这里。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed 的副本，也是**你克隆并用于构建的仓库**。它在上游 SDK 的基础上增加了 Seeed 的设备支持：SenseCAP Watcher、reTerminal E1001/E1002/Sticky、SenseCAP Indicator、这款显示屏及其他 XIAO 开发板的配置，以及网页烧录工具和本项目的日常文档。

**你自己的派生仓库** — 你在 GitHub 上创建的 Seeed 仓库公开副本，用于存放你的项目代码。你在其中的分支上进行开发，完成具有普遍用途的内容后（如设备支持、与开发板无关的功能或修复），通过拉取请求将其提交回 Seeed 仓库。如果你参加 [Muse Gadget 挑战赛](https://codecraft.seeed.cc/hub/)（参见 SDK 的[挑战赛指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)），发布到 CodeCraft Hub 的也是这个派生仓库。

### 让你的编程智能体完成工作

SDK 正是为此而构建的：其根目录下的 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) 是整个仓库的机器可读指南，涵盖构建命令、开发板识别、代码存放位置、异步命令模式、测试规范和令牌安全。你不必亲自阅读全部内容，只需将其交给编程智能体，然后审查它的工作。

这里有两个 AI 扮演不同的角色，值得区分：

- **Muse** — Muse 应用中的 AI 助手。它在云端运行，连接时读取设备公布的命令，并为最终用户调用这些命令。你无需对 Muse 编程，也无需在固件中编写“如果用户说了 X”这样的逻辑。
- **你的编程智能体** — Claude Code、Codex、GLM Coding 或你在终端中运行的任何智能体。它读取 AGENTS.md、浏览 SDK、编写功能、构建并烧录固件。这是由你指挥的智能体。

你的工作从“了解每个文件”转变为**说明需求和审查结果**。分为四步：

**1. 克隆 SDK 并在其中启动你的智能体。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. 告诉它你的设备型号。** 一句话就够了——智能体会读取 AGENTS.md 并自行完成整个设置：安装 **ESP-IDF v6.0.1**（唯一可用的版本）、识别连接的开发板（这款开发板通过原生 USB 标识自身）、向你索取 SDK 令牌并烧录固件。

> 请阅读 AGENTS.md。我有一块 Seeed XIAO ESP32-S3 1.47 Touch Display。请设置构建环境并将固件烧录到我的设备。在下载大型文件或烧录之前，请先征求我的同意。

**3. 检查连接是否正常。** SDK 的串口工具通过同一根原生 USB 线缆与开发板通信——让智能体运行这些工具，或在 `esp32/` 目录下自行运行：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. 描述项目，而不是步骤。** 参考[应用开发指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)，用自然语言说明你的需求：

> 为固件添加一个番茄钟：提供一个 `pomodoro.start` 命令，接收分钟数，在显示屏上倒计时，并在结束时向 Muse 报告；另外提供 `pomodoro.stop` 命令。遵循 AGENTS.md 的规范——使用异步任务和主机测试。

智能体会阅读相关文档、在适当的位置编写代码、构建固件，并在烧录前征求同意。你负责批准、观察和审查代码差异，然后在硬件上测试；如果出现异常，将串口日志粘贴给智能体。

### 示例：番茄钟应用

现在来到关键部分：**让设备实现以前无法实现的功能**。我们用一句话向智能体说明需求，它便构建了一个完整的番茄钟应用——新增两个可供 Muse 调用的命令（`pomodoro.start` / `pomodoro.stop`），并在显示屏上绘制倒计时。以下是完整过程。

**运行时的工作方式：**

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

**从头到尾的全部更改。** 我们向智能体提供了上面第 4 步中的一句话需求，其余工作都由它完成——创建两个文件（`main/pomodoro.h`、`main/pomodoro.c`），对三个文件进行小幅修改（在 `noise_control.cpp` 中公布命令、在 `app.c` 中分发命令、在 `CMakeLists.txt` 中编译新文件），并构建固件。以下是智能体的完整回复：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: build passed, binary size, flash instructions" width="700"/></p></a>
</div>

**构建、烧录、重新配对并试用** — 使用智能体最后给出的相同命令（注意参数顺序：这块开发板使用 SDK 的 `tools/muse/board.sh`，该脚本首先接收 `build|flash` 参数）：

```sh
tools/muse/board.sh build xiao147
tools/muse/board.sh flash xiao147
```

:::note
烧录后重新配对——固件已更改，因此 Muse 必须重新读取命令注册表才能看到 `pomodoro.start`：在应用中移除设备，然后重新添加。接着说：

> 在我的显示屏上启动一个 1 分钟的番茄钟。
:::

你应该看到：Muse 确认启动，显示屏以 `Pomodoro 00:59` 的形式倒计时，结束时显示 `Time is up!`，Muse 应用收到完成通知——该通知由*你的*代码推送，而不是由 SDK 的内置功能推送。

### 原厂固件与自定义固件：谁来设计体验？

番茄钟应用还展示了 Muse 与你的代码之间的分工。让运行**网页烧录工具提供的原厂固件**的开发板启动番茄钟，你会得到完全不同的结果：该设备的工具箱中没有 `pomodoro.start`，因此 Muse 会临时发挥——它从原厂固件公布的通用命令中选择可用命令，自行设计屏幕上显示的内容（“它没有内置计时器，所以我在切换画面”）。这就是原厂体验：**由 Muse 负责设计**，而且每次都不一样。

修改 SDK 后，角色分工就会改变。你的 `pomodoro.start` 为 Muse 提供了一个专用工具：倒计时界面固定、确定且可重复——这部分由*你*设计——而 Muse 仍负责它擅长的部分，即决定**何时**调用命令以及如何向用户组织回复。设备公布自己*能*做什么；AI 决定*何时*去做。你无需对 Muse 本身编程，只需为它提供更好的工具。

### 接下来代码应该放在哪里

这就是完整的开发循环——你能想到的任何功能都可以重复这一过程。向智能体说明你的需求；下表（来自 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)）会告诉它和你各类更改应该放在哪里：

| 你希望…… | 实现方式 |
|---|---|
| Muse 读取传感器 | 在 `sensors.read` 中添加一个读数 |
| Muse 切换或触发某个设备 | 新增命令（例如 `relay.set`） |
| Muse 在屏幕上显示内容 | `display.draw_url` / 新增屏幕命令 |
| 使用不同的屏幕界面 | 修改 `components/muse/` |
| Muse 控制网络中的设备 | 创建一个技能：只需一个 Markdown 文件，无需修改固件 |
| 在 Raspberry Pi 上实现相同功能 | 使用 Linux SDK |

这块开发板为你提供了一个显而易见的下一步：它的 **LSM6DS3 IMU 和 MicroSD 卡槽目前尚未被 Muse 固件使用**。只需在 `sensors.read` 中添加一个条目，就能实现“ Muse，刚才有人拿起显示屏了吗？”——向智能体说明需求、审查代码差异并烧录即可。

需要时可查阅更深入的参考资料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（添加命令、测试）、[esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) 和这块开发板的[设置指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/seeed-xiao-s3-147.md)（面板初始化序列、PDM 麦克风、引脚），以及[挑战赛指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（发布到 CodeCraft Hub）。Seeed 仓库欢迎提交设备支持和与开发板无关的功能的拉取请求——你刚才使用的智能体也是准备拉取请求的最佳工具。

## 资源

- **[Muse Gadget SDK 仓库](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — 源代码、支持的开发板和自行构建说明
- **[Muse Gadget 网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — 第 1 步中使用的基于浏览器的烧录工具
- **[SDK 令牌](https://gadgets.muse.ai/settings/sdk-tokens)** — 创建和管理你的 Muse SDK 令牌
- **[Gadget SDK 条款](https://gadgets.muse.ai/sdk-terms)** — SDK 使用条款
- **[XIAO 1.47'' IPS 显示屏入门指南](https://wiki.seeedstudio.com/cn/getting_started_1.47_inch_touch_display_esp32s3/)** — 开发板的主要 Wiki 页面（Arduino 示例、硬件概述）


## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
