---
description: 将 SenseCAP Watcher 连接到 Muse 应用中的 AI 助手 Muse：备份出厂数据、烧录 Muse 固件、绑定设备，并通过 Watcher 与 Muse 进行语音对话。
title: 适用于 Muse 的 SenseCAP Watcher
keywords:
  - SenseCAP
  - Watcher
  - Muse
  - muse.ai
  - AI 语音助手
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.webp
slug: /sensecap_watcher_for_muse
sidebar_position: 9
last_update:
  date: 12/03/2026
  author: Clair
createdAt: '2026-12-03'
url: https://wiki.seeedstudio.com/cn/sensecap_watcher_for_muse/
updatedAt: '2026-12-03'
---

# 适用于 Muse 的 SenseCAP Watcher

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" alt="The SenseCAP Watcher running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) 是 Muse 应用中的 AI 助手。借助开源的 [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)，你的 SenseCAP Watcher 可以变成一台 **Muse 设备**：它连接到你的 Wi-Fi 并与 Muse 通信，让你能够**通过语音**对话——按住滚轮按钮说话，Muse 的回复就会显示在圆形屏幕上。SDK 还允许你添加自己的固件命令，让 Muse 实现原厂设备无法完成的功能——继续阅读，了解完整过程。

本页面将引导你完成整个过程：

- **适合所有用户**——备份出厂数据、使用网页烧录工具烧录 Muse 固件、在 Muse 应用中绑定设备，然后开始与 Muse 对话。
- **适合开发者**——了解 Muse Gadget 生态系统的三个代码仓库、如何使用 SDK 的 AGENTS.md 向 AI 编程代理（Claude Code、Codex、GLM Coding 等）提供指导，以及一个完整的实践示例：用一句话为固件添加番茄钟计时器。

:::caution
烧录 Muse 固件会**覆盖 Watcher 的出厂数据**，即 SenseCraft APP 使用的设备身份信息。请先备份（只需一条命令，见步骤 1）并妥善保存文件：有了它，你随时可以恢复原厂固件。
:::

## 准备工作

- SenseCAP Watcher
- USB Type-C 数据线
- Muse 应用，并已使用 muse.ai 账户登录
- 2.4 GHz Wi-Fi 网络（不支持需要二次认证的企业网络）

## 步骤 1：获取令牌、备份出厂数据并烧录固件

每台 Muse 设备都需要你的 **SDK 令牌**才能配对——在下方的烧录步骤中，网页烧录工具会通过 USB 将令牌发送到设备，设备在更新后仍会保留该令牌。请先获取令牌：

1. 使用 muse.ai 账户登录 [gadgets.muse.ai](https://gadgets.muse.ai)，然后打开 **SDK tokens**（[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)）。勾选条款复选框并点击 **Generate token**——此操作免费：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. **复制**生成的 `mgst_…` 令牌并保存（之后也可以从 **Your tokens** 再次复制）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Watcher 将出厂身份信息保存在一个闪存分区中，Muse 固件会替换该分区。**首次烧录前请先备份**——不要使用任何“擦除闪存”选项，否则数据将丢失。

3. 使用 USB-C 数据线将 Watcher 连接到电脑。
4. 在终端中运行 [SDK 仓库](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)中的 SDK 限速烧录工具（该工具以足够慢的速度发送数据，以适应 Watcher 的 USB 桥接芯片）：

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk/esp32
python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT read-flash 0x9000 0x32000 nvsfactory.bin
```

将 `PORT` 替换为 Watcher 的串口（Linux/WSL 上为 `/dev/ttyUSB*`，Windows 上为 `COMx`）。此操作会写入 `nvsfactory.bin`——请妥善保存该文件。

现在使用[网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)烧录 Muse 固件：

5. 在 Chrome/Edge 中打开网页烧录工具，将 **SDK 令牌粘贴**到 **SDK token** 字段中，然后从开发板列表中选择 **Seeed Studio SenseCAP Watcher**。烧录工具会引导你处理 Watcher 特有的两个注意事项：选择**第二个** USB Dual_Serial 端口（第一个属于摄像头芯片），并将标签页保持在前台，因为烧录需要**约 4 分钟**：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" alt="Web flasher: paste the SDK token before installing" width="500"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" alt="Web flasher: choose the SenseCAP Watcher and connect to the second USB serial port" width="500"/></p></a>
</div>

6. 点击 **Install Muse Gadget (Seeed Studio SenseCAP Watcher)**，等待显示 **Done**：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" alt="Install Muse Gadget on the Watcher" width="500"/></p></a>
</div>

7. 烧录完成后，Watcher 会重启并进入 Muse，屏幕显示 **Set up Wi-Fi** 及其 `MuseGadget-XXXXXX` 名称。

如需日后恢复 Seeed 原厂固件：按照 Watcher [入门指南](https://wiki.seeedstudio.com/cn/getting_started_with_watcher/)重新烧录原厂代理固件，然后使用 `python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT write-flash 0x9000 nvsfactory.bin` 恢复备份。

## 步骤 2：在 Muse 应用中绑定设备

1. 在 Muse 应用中，打开 **Settings > Devices > Developer mode**，然后选择 **Add Device**（**+** 图标）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. 从列表中选择 `MuseGadget-XXXXXX`（Watcher 屏幕上的 **Set up Wi-Fi** 下方会显示相同的名称），并在收到提示时在 Watcher 上确认——屏幕会要求你**按下滚轮按钮**：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_07_pair_press.jpg" alt="Pair with Muse app: press the wheel button" width="400"/></p>
</div>

3. 在应用中选择你的 Wi-Fi 网络并输入密码。当 Watcher 显示 **Connected** 且应用中将其列为 **Active** 时，即表示设置完成。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" alt="Set up Wi-Fi: MuseGadget waiting for the app" width="400"/></p></a>
</div>

## 步骤 3：与 Muse 对话

**按住滚轮按钮并说话**——录音时光环会变红，屏幕显示 **Listening**：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_press_wheel_listening.jpg" alt="Hold the wheel button and speak: the Watcher is listening" width="400"/></p>
</div>

松开按钮后，Watcher 会将你的语音发送给 Muse——屏幕显示 **Note sent, waiting for Muse**：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_11_note_sent.jpg" alt="Note sent, waiting for Muse" width="400"/></p>
</div>

Muse 的回复很快就会到达，并**在 Watcher 屏幕上滚动显示**。试着询问天气：

> 今天天气怎么样？

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_12_dialog_sunny.jpg" alt="Muse answers the weather on the Watcher" width="400"/></p>
</div>

同一段对话及语音消息也会显示在 Muse 应用中：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_app_weather.jpg" alt="The same weather exchange in the Muse app, with the voice note and Muse's reply" width="300"/></p>
</div>

## 开发者指南：构建自己的 Muse 应用

上述步骤介绍了如何烧录预构建固件，并通过在 Muse 应用中对话来控制设备。本节将介绍如何更进一步：**为固件添加自己的功能并让 Muse 使用它**——大部分工作由你的 AI 编程代理完成。

### 三个代码仓库

Muse Gadget 生态系统涉及三个代码仓库。首先需要弄清楚你正在使用哪一个：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)**——上游仓库。Meta 的官方开源 SDK：包含将开发板变成 Muse 设备的核心固件（Wi-Fi、BLE 配对、与 Muse 的加密会话、命令框架和屏幕界面）。它只包含 Meta 支持的开发板，你很少需要直接修改它——通用的、与开发板无关的修复会提交到这里。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)**——Seeed 的副本，也是**你需要克隆并用于构建的仓库**。它在上游 SDK 的基础上增加了对 Seeed 设备的支持：SenseCAP Watcher、reTerminal E1001/E1002/Sticky、SenseCAP Indicator 和 XIAO 显示屏的开发板配置、网页烧录工具，以及本项目的日常文档。本节中的所有操作都在该仓库的检出副本中进行。

**你自己的派生仓库**——Seeed 仓库在 GitHub 上的公开副本，你的项目代码就存放在这里。你在其分支上进行开发，当你构建出具有普遍用途的内容时——例如设备支持、与开发板无关的功能或修复——可以通过拉取请求将其提交回 Seeed 仓库。如果你参加 [Muse Gadget 挑战赛](https://codecraft.seeed.cc/hub/)（参见 SDK 的[挑战赛指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)），发布到 CodeCraft Hub 的也是这个派生仓库。

### 让你的编程智能体完成工作

SDK 正是为此而构建的：其根目录下的 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) 是整个仓库的机器可读地图，涵盖构建命令、开发板识别、代码存放位置、异步命令模式、测试规范和令牌安全。你无需亲自阅读所有内容，只需将其交给编程智能体，然后审查它的工作。

这里有两个 AI 扮演不同的角色，值得加以区分：

- **Muse**——Muse 应用中的 AI 助手。它在云端运行，连接时读取设备公布的命令，并为最终用户调用这些命令。你无需对 Muse 编程，也无需在固件中编写“如果用户说了 X”这样的逻辑。
- **你的编程智能体**——Claude Code、Codex、GLM Coding 或你在终端中运行的任何智能体。它读取 AGENTS.md、浏览 SDK、编写你的功能、构建并烧录固件。这才是由你指挥的智能体。

你的工作从“了解每个文件”转变为**提出需求和审查结果**。分为四步：

**1. 克隆 SDK 并在其中启动你的智能体。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. 告诉它你的设备型号。** 一句话就够了——智能体会读取 AGENTS.md 并自行完成整个设置：安装 **ESP-IDF v6.0.1**（唯一可用的版本）、识别连接的开发板、向你索取 SDK 令牌并烧录固件。

> 阅读 AGENTS.md。我有一台 SenseCAP Watcher。请设置构建环境并将固件烧录到我的设备。在下载大型文件或烧录之前，请先征求我的同意。

:::note
Watcher 需要使用 SDK 的限速烧录工具（`tools/muse/paced_esptool.py`）——其 USB 桥接芯片在高波特率下会损坏数据——以及第 1 步中的出厂数据备份。AGENTS.md 涵盖了这两点；请确保智能体在烧录前提及它们。
:::

**3. 检查连接是否正常。** Watcher 支持 SDK 的串口工具——让智能体运行它们，或在 `esp32/` 目录下自行运行：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. 描述项目，而不是步骤。** 参考[应用开发指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)，用通俗的语言说明你的需求：

> 为 SenseCAP Watcher 固件添加一个番茄钟：提供一个 `pomodoro.start` 命令，接收分钟数，在显示屏标题行显示倒计时，并在结束时向 Muse 报告；另外提供 `pomodoro.stop` 命令。遵循 AGENTS.md 的规范——异步任务、Kconfig 功能开关和主机测试。

智能体会阅读相关文档、在适当的位置编写代码、构建固件，并在烧录前征求同意。你负责批准、观察并审查代码差异，然后在硬件上测试；如果出现异常，将串口日志粘贴给智能体。

### 示例：番茄钟应用

现在来到关键部分：**让设备完成以前无法完成的事情**。我们向智能体提供了一句话的需求说明，它就为 Watcher 构建了一个完整的番茄钟应用——两个可供 Muse 调用的新命令（`pomodoro.start` / `pomodoro.stop`），并在 Watcher 的显示屏上绘制倒计时。以下是完整过程。

**运行时的工作原理：**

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

**从头到尾的全部更改。** 我们向智能体提供了上面第 4 步中的一句话需求说明，其余工作都由它完成——创建了两个文件（`main/pomodoro.h`、`main/pomodoro.c`），进行了三处小修改（在 `noise_control.cpp` 中公布命令、在 `app.c` 中分发命令、在 `CMakeLists.txt` 中编译新文件），并构建了固件。以下是智能体的完整回复：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" alt="The coding agent's reply to the pomodoro brief: files changed, Watcher build passed, flash instructions" width="700"/></p></a>
</div>

**构建、烧录、重新配对并试用**——使用智能体最后给出的相同命令：

```sh
tools/board.sh watcher build
tools/board.sh watcher flash
```

:::note
第 1 步中关于出厂数据的注意事项在每次重新烧录时都适用：请妥善保管 `nvsfactory.bin`。烧录后重新配对——固件已更改，因此 Muse 必须重新读取命令注册表才能识别 `pomodoro.start`：在应用中移除设备，然后重新添加。接着说：

> 在我的 Watcher 上启动一个 1 分钟的番茄钟。
:::

你应该看到：Muse 确认启动，Watcher 的显示屏显示倒计时，结束时显示 `Time is up!`，Muse 应用收到完成通知——该通知由*你的*代码推送，而不是由 SDK 的内置功能推送。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" alt="The Watcher counting down a 1-minute pomodoro started by voice" width="300"/></p></a>
</div>

### 原版固件与自定义固件：谁来设计体验？

番茄钟应用还展示了 Muse 与你的代码之间的分工。对运行**网页烧录工具原版固件**的 Watcher 说“启动一个 1 分钟的番茄钟”，你会得到完全不同的结果：该设备的工具集中没有 `pomodoro.start`，因此 Muse 会即兴发挥——它会从原版固件公布的通用命令中选择可用命令，并自行设计屏幕上显示的内容。这就是原版体验：**由 Muse 负责设计**，而且每次都不一样。

修改 SDK 后，角色分工就会改变。你的 `pomodoro.start` 为 Muse 提供了一个专门构建的工具：倒计时界面固定、结果确定且可重复——这部分由*你*设计——而 Muse 仍然负责它擅长的部分，即决定**何时**调用命令以及如何向用户组织回复。设备公布自己*能*做什么；AI 决定*何时*去做。你无需对 Muse 本身编程——只需为它提供更好的工具。

这就是修改 SDK 的价值所在：你希望可靠运行的所有创意功能——屏幕布局、传感器循环、继电器逻辑——都由你构建到固件中，而所有受益于智能的工作则由 Muse 处理。将番茄钟逻辑替换为继电器、传感器轮询程序或机械臂，其他部分都无需改变。

### 接下来代码该放在哪里

这就是完整的开发循环——你能想到的任何功能都可以重复这一过程。向智能体说明你的需求；下表（来自 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)）会告诉它和你每类更改应放在哪里：

| 你想要…… | 实现方式 |
|---|---|
| 让 Muse 读取传感器 | 在 `sensors.read` 中添加一个读数 |
| 让 Muse 切换或触发某个设备 | 添加一个新命令（例如 `relay.set`） |
| 让 Muse 在屏幕上显示内容 | `display.draw_url` / 新的屏幕命令 |
| 让 Muse 使用 Watcher 摄像头 | `camera.capture`（先在 menuconfig 中启用） |
| 使用不同的屏幕界面 | 修改 `components/muse/` |
| 让 Muse 控制网络中的设备 | 创建一项技能：一个 Markdown 文件，无需修改固件 |
| 在 Raspberry Pi 上实现相同功能 | 使用 Linux SDK |

需要时可查阅更深入的参考资料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（添加命令、测试）、[esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md)（Watcher 电源行为、摄像头、分区布局）以及[挑战赛指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（发布到 CodeCraft Hub）。Seeed 仓库欢迎提交有关设备支持和与开发板无关的功能的拉取请求——你刚才使用的智能体也是准备此类请求的最佳工具。

## 资源

- **[Muse Gadget SDK 仓库](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)**——源代码、支持的开发板和自行构建说明
- **[Muse Gadget 网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)**——第 1 步中使用的基于浏览器的烧录工具
- **[SDK 令牌](https://gadgets.muse.ai/settings/sdk-tokens)**——创建和管理你的 Muse SDK 令牌
- **[Gadget SDK 条款](https://gadgets.muse.ai/sdk-terms)**——SDK 使用条款
- **[SenseCAP Watcher Wiki](https://wiki.seeedstudio.com/cn/watcher/)**——Watcher 的主要产品页面

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供各种支持，确保您使用我们的产品时获得尽可能顺畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
