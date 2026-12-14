---
description: 将 SenseCAP Indicator 连接到 Muse 应用中的 AI 助手 Muse：烧录 Muse 固件、绑定设备、通过文字聊天，让 Muse 在 4 英寸屏幕上绘图并读取内置传感器。
title: 适用于 Muse 的 SenseCAP Indicator
keywords:
  - SenseCAP Indicator
  - Muse
  - muse.ai
  - AI 助手
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.webp
slug: /sensecap_indicator_for_muse
sidebar_position: 10
last_update:
  date: 12/04/2026
  author: Clair
createdAt: '2026-12-04'
url: https://wiki.seeedstudio.com/cn/sensecap_indicator_for_muse/
---

# 适用于 Muse 的 SenseCAP Indicator

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" alt="The SenseCAP Indicator running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) 是 Muse 应用中的 AI 助手。借助开源的 [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)，你的 SenseCAP Indicator 可以变成一台 **Muse 设备**：它连接到你的 Wi-Fi 并与 Muse 通信，你可以在应用中**用自然语言聊天**来控制一切。两者配合可以实现以下功能：

- **在 4 英寸、480×480 彩色屏幕上显示内容**——这是主要功能。Muse 会根据你的请求设计并推送合适的内容：天气卡片、作为桌面相框的照片、便签或清单、倒计时。每次屏幕更新需要几秒钟才能到达，因此它更像是**缓慢播放的幻灯片，而非实时视频**——每个画面都是 Muse 推送的快照。
- **通过文字聊天**——Indicator 没有麦克风或扬声器，因此你需要在应用中输入文字；回答会同时显示在应用和设备屏幕上。
- **读取室内空气数据（D1S / D1Pro）**——Muse 读取内置的 CO₂ 和 tVOC 传感器，以及 Grove AHT20 的温湿度数据，并以实时数值作答。D1 和 D1L 型号没有传感器。
- **监测家庭网络**——固件可以扫描局域网，Muse 可以告诉你哪些设备在线。
- **实现原厂设备无法实现的功能**——SDK 允许你添加自己的固件命令，Muse 会像使用内置命令一样使用它们。

本页面将引导你完成整个过程：

- **适合所有用户**——使用网页烧录工具烧录 Muse 固件，在 Muse 应用中绑定设备，然后开始聊天。
- **适合开发者**——介绍 Muse Gadget 生态系统的三个代码仓库、如何使用 SDK 的 AGENTS.md 向 AI 编程代理提供指导，以及一个完整的实践示例：用一句话为固件添加番茄钟。

## 准备工作

- SenseCAP Indicator（D1、D1S、D1Pro、D1L）——空气传感器功能需要 D1S 或 D1Pro
- USB Type-C 数据线
- Muse 应用，并使用你的 muse.ai 账户登录
- 2.4 GHz Wi-Fi 网络（不支持需要二次认证的企业网络）

## 第 1 步：获取令牌，然后烧录固件

每台 Muse 设备都需要你的 **SDK 令牌**才能配对——在下面的烧录步骤中，网页烧录工具会通过 USB 将其发送到设备，设备会在更新后保留该令牌。首先获取令牌：

1. 使用你的 muse.ai 账户登录 [gadgets.muse.ai](https://gadgets.muse.ai)，然后打开 **SDK tokens**（[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)）。勾选条款复选框并点击 **Generate token**——这是免费的：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **复制**生成的 `mgst_…` 令牌并保存（之后也可以从 **Your tokens** 再次复制）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

现在使用[网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)烧录 Muse 固件：

3. 在 Chrome/Edge 中打开网页烧录工具，将 **SDK 令牌粘贴**到 **SDK token** 字段中，然后从开发板列表中选择 **Seeed Studio SenseCAP Indicator** 并点击 **Connect & install**——选择名称中包含 **USB-SERIAL CH340** 的端口（Windows 上为 `COMx`，Linux/WSL 上为 `/dev/ttyUSB*`；Indicator 显示的另一个 USB 设备是其 RP2040 传感器核心，而不是烧录端口）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" alt="Web flasher: pick the SenseCAP Indicator and Connect & install" width="500"/></p></a>
</div>

4. 在弹出窗口中，点击 **Install Muse Gadget (Seeed Studio SenseCAP Indicator)**：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" alt="Install Muse Gadget (Seeed Studio SenseCAP Indicator)" width="500"/></p></a>
</div>

5. 安装程序会要求**擦除设备**——勾选 **Erase device** 并点击 **Next**，然后点击 **Install** 确认。与 Watcher 不同，Indicator 不保存会被 Muse 固件覆盖的出厂配对数据，因此可以安全擦除。（如果之后要恢复 Seeed 原厂固件，请使用 [Flash Download Tool](https://wiki.seeedstudio.com/cn/SenseCAP_Indicator_How_To_Flash_The_Default_Firmware) 将其重新烧录。）

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_03_erase.png" alt="Erase device: tick and Next" width="450"/></p>
</div>

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_04_confirm.png" alt="Confirm Installation: click Install" width="450"/></p>
</div>

6. 烧录需要**约 2 分钟**——请保持标签页处于前台。当显示 **Done** 时，Indicator 会重启并进入 Muse，此时你的令牌已发送到设备：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" alt="Done: the web flasher finishes" width="400"/></p></a>
</div>

设备端的实际过程——Indicator 重启后直接进入 Muse：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" alt="The Indicator reboots into Muse" width="400"/></p></a>
</div>

## 第 2 步：在 Muse 应用中绑定设备

1. 在 Muse 应用中，打开 **Settings > Devices > Developer mode**，然后选择 **Add Device**（**+** 图标）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. 从列表中选择 `MuseGadget-Disp-XXXXXX`（Indicator 屏幕上显示相同的名称），并在收到提示时在 Indicator 上确认——**按下外壳顶部的按钮**；配对期间屏幕会闪烁：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_08_pair_button.gif" alt="Pairing on the Indicator: the screen flashes while waiting for the button" width="400"/></p>
</div>

3. 在应用中选择你的 Wi-Fi 网络并输入密码。当 Indicator 显示 Muse 吉祥物且应用中将其列为 **Active** 时，即表示完成：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_07_pair_ready.jpg" alt="Paired: the Indicator shows the Muse mascot" width="500"/></p>
</div>

## 第 3 步：与 Muse 聊天

在 Muse 应用中输入文字——回答会同时显示在应用和 Indicator 屏幕上。试着询问天气，并让 Muse 将其显示在屏幕上：

> 洛杉矶最近的天气怎么样？请将其显示在 SenseCAP Indicator 上。

Muse 会在应用中写出回答，并自行设计一张适合 480×480 显示屏的天气卡片——包含最近几天和未来一周的天气，并标注来源和时间：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_09_chat_app.jpg" alt="Muse answers in the app and says the card is on the Indicator" width="300"/></p>
</div>
<div class="get_one_now_container" align="center">

    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_10_weather_card.jpg" alt="The weather card Muse designed, shown on the Indicator" width="500"/></p>
</div>

请记住这种交互方式：**你用自然语言提出请求，Muse 决定如何使用设备**——文字回答、在屏幕上绘图或读取传感器数据——选择最适合请求的方式。

在 **D1S 和 D1Pro** 上，Indicator 还内置了空气传感器（CO₂ 和 tVOC；温湿度数据来自包装盒中的 Grove AHT20——请将其接入）。Muse 使用 `sensors.read` 一次读取所有传感器，并以实时数值作答——试着问“这个房间现在的 CO₂ 浓度是多少？”

## 开发者指南：构建自己的 Muse 应用

上述步骤介绍了如何烧录预构建固件，并通过在 Muse 应用中聊天来控制设备。本节将向你展示如何更进一步：**为固件添加自己的功能并让 Muse 使用它**——大部分工作由你的 AI 编程代理完成。

### 三个代码仓库

Muse Gadget 生态系统涵盖三个代码仓库。首先需要弄清楚你正在使用哪一个：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — 上游仓库。Meta 官方开源 SDK：将开发板变成 Muse 设备的核心固件（Wi-Fi、BLE 配对、与 Muse 的加密会话、命令框架和屏幕界面）。它只包含 Meta 支持的开发板，你很少需要直接修改它——通用的、与开发板无关的修复会提交到这里。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed 的副本，也是**你克隆和构建所用的仓库**。它在上游 SDK 的基础上增加了 Seeed 的设备支持：SenseCAP Watcher、reTerminal E1001/E1002/Sticky、SenseCAP Indicator 和 XIAO 显示设备的开发板配置、网页烧录工具，以及本项目的日常文档。本节中的所有操作都在该仓库的本地副本中进行。

**你自己的派生仓库** — 你在 GitHub 上创建的 Seeed 仓库公开副本，用于存放项目代码。你在其中的分支上进行开发，当你构建出具有普遍用途的内容——设备支持、与开发板无关的功能或修复——就可以通过拉取请求将其提交回 Seeed 仓库。如果你参加 [Muse Gadget 挑战赛](https://codecraft.seeed.cc/hub/)（参见 SDK 的[挑战赛指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)），你也会将同一个派生仓库发布到 CodeCraft Hub。

### 让你的编程智能体完成工作

SDK 正是为此而构建的：其根目录下的 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) 是整个仓库的机器可读指南，涵盖构建命令、开发板识别、代码存放位置、异步命令模式、测试规范和令牌安全。你不必亲自阅读全部内容，只需将它交给编程智能体，然后审查它的工作。

这里有两个 AI 扮演不同的角色，值得区分：

- **Muse** — Muse 应用中的 AI 助手。它在云端运行，连接时读取设备公布的命令，并为最终用户调用这些命令。你无需对 Muse 编程，也无需在固件中编写“如果用户说了 X”这样的逻辑。
- **你的编程智能体** — Claude Code、Codex、GLM Coding 或你在终端中运行的任何智能体。它读取 AGENTS.md、浏览 SDK、编写功能、构建并烧录固件。这是由你操控的智能体。

你的工作从“了解每个文件”转变为**说明需求和审查结果**。分为四步：

**1. 克隆 SDK 并在其目录中启动智能体。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. 告诉它你的设备。** 一句话就够了——智能体会读取 AGENTS.md 并自行完成整个设置：安装 **ESP-IDF v6.0.1**（唯一可用的版本）、识别连接的开发板、向你索取 SDK 令牌并烧录固件。

> 阅读 AGENTS.md。我有一台 SenseCAP Indicator。请设置构建环境并将固件烧录到我的设备。在进行大型下载或烧录之前，请先征求我的同意。

**3. 检查连接是否正常。** Indicator 支持 SDK 的串口工具——让智能体运行这些工具，或在 `esp32/` 目录中自行运行：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. 描述项目，而不是步骤。** 根据[应用开发指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)，用通俗的语言说明你的需求：

> 为 SenseCAP Indicator 固件添加一个番茄钟：提供一个 `pomodoro.start` 命令，接收分钟数，在显示屏上倒计时，并在结束时向 Muse 报告；另外提供 `pomodoro.stop` 命令。遵循 AGENTS.md 的规范——异步任务、Kconfig 功能开关和主机测试。

智能体会阅读相关文档、在适当的位置编写代码、构建固件，并在烧录前征求同意。你批准操作、观察过程并审查代码差异，然后在硬件上测试；如果出现异常，就将串口日志粘贴给智能体。

### 示例：番茄钟应用

现在来到关键部分：**让设备完成以前做不到的事情**。我们用一句话向智能体说明需求，它就为 Indicator 构建了一个完整的番茄钟应用——两个可供 Muse 调用的新命令（`pomodoro.start` / `pomodoro.stop`），并在 Indicator 的显示屏上绘制倒计时。以下是完整过程。

**运行时的工作原理：**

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

**从头到尾的全部更改。** 我们向智能体提供了上面第 4 步中的一句话需求，它完成了其余所有工作——创建两个文件（`main/pomodoro.h`、`main/pomodoro.c`），进行三处小修改（在 `noise_control.cpp` 中公布命令、在 `app.c` 中分发命令、在 `CMakeLists.txt` 中编译新文件），并构建固件。以下是智能体的完整回复：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**构建、烧录、重新配对并尝试** — 使用智能体最后给出的相同命令：

```sh
tools/board.sh sensecap-indicator build
tools/board.sh sensecap-indicator flash
```

:::note
烧录后重新配对——固件已更改，因此 Muse 必须重新读取命令注册表才能识别 `pomodoro.start`：在应用中移除设备，然后重新添加。接着说：

> 在我的 Indicator 上启动一个 1 分钟的番茄钟。
:::

你应该看到：Muse 确认启动，Indicator 的显示屏开始倒计时，结束时显示 `Time is up!`，Muse 应用收到完成通知——该通知由*你的*代码推送，而不是由 SDK 的内置功能推送。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" alt="The Indicator counting down a 1-minute pomodoro started from the app" width="450"/></p></a>
</div>

### 原厂固件与自定义固件：由谁设计体验？

番茄钟应用还展示了 Muse 与你的代码之间的分工。让运行**网页烧录工具提供的原厂固件**的 Indicator 启动番茄钟，你会得到完全不同的结果：`pomodoro.start` 不在该设备的工具集中，因此 Muse 会即兴发挥——它会选用原厂固件公布的通用命令，并自行设计屏幕上显示的内容。这就是原厂体验：**由 Muse 负责设计**，而且每次都不一样。

修改 SDK 后，角色分工就会改变。你的 `pomodoro.start` 为 Muse 提供了一个专用工具：倒计时界面固定、结果确定且可重复——这部分由*你*设计——而 Muse 仍负责它擅长的部分，即决定**何时**调用命令以及如何向用户组织回复。设备公布自己*能*做什么；AI 决定*何时*去做。你无需对 Muse 本身编程——只需为它提供更好的工具。

这就是修改 SDK 的价值：你希望可靠运行的所有创意功能——屏幕布局、传感器循环、继电器逻辑——都由你构建到固件中，而所有需要智能处理的部分则交给 Muse。将番茄钟逻辑替换为继电器、传感器轮询程序或机械臂，其他部分都无需改变。

### 接下来代码该放在哪里

这就是完整的开发循环——你能想到的任何功能都可以重复这一过程。向智能体说明你的需求；下表（来自 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)）会告诉它和你每类更改应放在哪里：

| 你希望…… | 实现方式 |
|---|---|
| Muse 读取传感器 | 在 `sensors.read` 中添加一个读数 |
| Muse 切换或触发某个设备 | 添加新命令（例如 `relay.set`） |
| Muse 在屏幕上显示内容 | `display.draw_url` / 新的屏幕命令 |
| 使用不同的屏幕界面 | 修改 `components/muse/` |
| Muse 控制网络中的设备 | 创建一项技能：一个 Markdown 文件，无需修改固件 |
| 在 Raspberry Pi 上实现相同功能 | 使用 Linux SDK |

需要时可查阅更深入的参考资料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（添加命令、测试）、[esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md)（Indicator 传感器链、显示驱动详情），以及[挑战赛指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（发布到 CodeCraft Hub）。Seeed 仓库欢迎提交设备支持和与开发板无关的功能的拉取请求——你刚才使用的智能体也是准备拉取请求的最佳工具。

## 资源

- **[Muse Gadget SDK 仓库](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — 源代码、支持的开发板和自行构建说明
- **[Muse Gadget 网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — 第 1 步中使用的基于浏览器的烧录工具
- **[SDK 令牌](https://gadgets.muse.ai/settings/sdk-tokens)** — 创建和管理你的 Muse SDK 令牌
- **[Gadget SDK 条款](https://gadgets.muse.ai/sdk-terms)** — SDK 使用条款
- **[SenseCAP Indicator Wiki](https://wiki.seeedstudio.com/cn/Sensor/SenseCAP/SenseCAP_Indicator/Get_started_with_SenseCAP_Indicator/)** — Indicator 的主要产品页面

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
