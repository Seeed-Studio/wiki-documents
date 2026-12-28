---
description: 将 reTerminal E1001/E1002 电子纸显示屏连接到 Muse 应用中的 AI 助手 Muse——烧录固件、绑定设备，并在电子纸上显示图片、天气等内容。
title: 与 Muse 配合使用
keywords:
  - 电子纸显示屏
  - Muse
  - muse.ai
  - AI 语音助手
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
url: https://wiki.seeedstudio.com/cn/epaper_work_with_muse/
updatedAt: '2026-12-01'
---

# 与 Muse 配合使用

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_00_device_scene.jpg" style={{width:800, height:'auto'}}/></div>

[**Muse**](https://gadgets.muse.ai) 是 Muse 应用中的 AI 助手。借助开源的 [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)，您的 Seeed 电子纸显示屏可以变成一台 **Muse 设备**：它会连接您的 Wi-Fi 并与 Muse 通信，让您在应用中与 Muse 对话，并直接在电子纸屏幕上显示图片、时间、天气等内容。reTerminal E1001 和 E1002 还会向 Muse 报告室内温度和湿度，因此您只需询问“我房间里的温度是多少？”。

本页面将引导您完成整个过程：使用网页烧录工具安装固件、在应用中将设备绑定到您的 Muse 账户，以及让 Muse 在显示屏上显示内容。

## 兼容硬件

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
      <td align="center">7.5 英寸单色屏<br/>一体式终端<br/>显示 Muse 的状态和黑白图片，以及温度和湿度</td>
      <td align="center">7.3 英寸 Spectra 6（彩色）<br/>一体式终端<br/>显示 Muse 的状态和图片，以及温度和湿度，支持 Muse 的彩色图片</td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1002-p-6533.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## 准备工作

- **您的 reTerminal E1001 或 E1002**，已充电或已接通电源。
- **一根支持数据传输的 USB-C 线缆。** 
- **一台电脑**，安装了 **Chrome** 或 **Edge** 浏览器（Windows、macOS 或 Linux）。
- 在 iPhone 或 Android 手机上安装 **Muse 应用**，并登录您的 Muse 账户。
- **您的 2.4 GHz Wi-Fi 名称和密码。** 该设备仅支持 2.4 GHz 网络。
- 从 Muse 获取的 **SDK 令牌**——请参阅下方步骤 1。

:::caution
安装此固件会替换设备出厂时自带的软件。
:::

## 步骤 1：安装固件

整个过程都通过浏览器中的 [Muse Gadget 网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)完成，无需编程经验。

### 获取 SDK 令牌

每台 Muse 设备都需要一个 SDK 令牌才能连接到 Muse。该令牌是一个以 `mgst_` 开头的 48 字符代码，用于将设备与您的账户关联。

1. 打开 [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens)，并使用您的 Muse 账户登录。
2. 前往 **Account > SDK tokens**，同意令牌条款，然后点击 **Generate token**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" style={{width:600, height:'auto'}}/></div>

3. 复制令牌并保存在方便取用的地方，稍后需要将其粘贴到网页烧录工具中。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" style={{width:600, height:'auto'}}/></div>

### 使用网页烧录工具烧录

1. **连接设备**——使用 USB 线缆将 reTerminal 连接到电脑。
2. **打开网页烧录工具**——在 Chrome 或 Edge 中访问 [Muse Gadget 网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)。
3. **粘贴 SDK 令牌**——在页面顶部的 **SDK token** 输入框中，粘贴上面生成的令牌。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" style={{width:500, height:'auto'}}/></div>

4. **选择开发板并连接**——在 **Install** 下，从 **Board** 下拉菜单中选择 **Seeed Studio reTerminal E1001 (7.5" e-paper)** 或 **E1002 (7.3" colour e-paper)**，然后点击 **Connect & install**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_04_choose_device.jpg" style={{width:500, height:'auto'}}/></div>

5. **选择串口**——浏览器会要求您选择串口。选择设备对应的串口，然后点击 **Connect**。 

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_05_install.png" style={{width:500, height:'auto'}}/></div>

6. **开始安装**——点击 **Install** 并确认。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_06_install2.png" style={{width:500, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_07_confirm_install.png" style={{width:500, height:'auto'}}/></div>

7. **等待完成**——固件写入期间，请保持标签页处于前台并保持线缆连接。此过程需要一两分钟。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_08_waitforinstalling.png" style={{width:500, height:'auto'}}/></div>

8. **完成**——显示完成后，关闭安装程序窗口。随后页面会将您的 SDK 令牌发送到设备，设备将重新启动。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_09_install_done.png" style={{width:500, height:'auto'}}/></div>

重启后，电子纸屏幕会显示 **Ready to pair over Bluetooth**，表示设备正在等待通过 Muse 应用进行设置。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_10_installed_device_show.jpg" style={{width:600, height:'auto'}}/></div>

## 步骤 2：绑定与配置

### 在 Muse 应用中添加设备

1. 将手机放在设备附近，并开启蓝牙。
2. 在 Muse 应用中，点击左下角的 **Settings** 图标，打开 **Devices**。
3. 点击 **Add Device**（右上角的 **+**）。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" style={{width:800, height:'auto'}}/></div>

### 连接并在设备上确认

1. 选择名称以 **MuseGadget** 开头且与您的设备匹配的设备（例如 `MuseGadget-Disp-A6AE44`），然后点击 **Connect**。
2. 当应用要求您在设备上确认时，按下 reTerminal 上的**绿色按钮**。屏幕上也会显示 **Press the green button to confirm**。
3. 选择您的 2.4 GHz Wi-Fi 网络并输入密码。


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_12_app_bind2.jpg" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_13_bind_device_show.jpg" style={{width:600, height:'auto'}}/></div>

4. 等待应用将设备状态显示为 **Active**。Muse 的状态会显示在电子纸屏幕上。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_14_bind_success.jpg" style={{width:400, height:'auto'}}/></div>

## 步骤 3：上传图片

每台设备都会向 Muse 注册其支持的功能，因此您只需在 Muse 应用中用自然语言提出请求。例如，告诉 Muse：

> 在我刚添加的 reTerminal E1001 设备上，显示旧金山今天的当前时间和日期，以及天气、环境温度和湿度，还有下方的标志。

Muse 会绘制内容并将其推送到设备——回复中会显示绘制的内容和所用时间，电子纸屏幕会在几秒后刷新。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_15_talkwithmuse.jpg" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_16_uploadimage.jpg" style={{width:600, height:'auto'}}/></div>

您也可以要求显示图片——*“在我的 reTerminal 上显示一张日落图片。”* 电子纸屏幕刷新需要几秒钟，而 E1002 显示全彩图片最多需要约 30 秒。reTerminal 还配备了温湿度传感器，因此也可以询问 *“我房间里的温度和湿度是多少？”*

---

## 开发者指南：构建您自己的 Muse 应用

上述步骤介绍了如何烧录预构建固件，并通过在 Muse 应用中对话来控制设备。本节将介绍如何更进一步：**在固件中添加您自己的功能并让 Muse 使用它**——大部分工作由您的 AI 编程代理完成。

### 三个代码仓库

Muse Gadget 生态系统涉及三个代码仓库。首先需要弄清楚您正在使用哪一个：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)**——上游仓库。Meta 的官方开源 SDK：将开发板变成 Muse 设备的核心固件（Wi-Fi、BLE 配对、与 Muse 的加密会话、命令框架、屏幕界面）。它仅包含 Meta 支持的开发板，您很少需要直接修改它——通用的、与开发板无关的修复会提交到这里。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed 的副本，也是**供你克隆和构建的仓库**。它在上游 SDK 的基础上增加了 Seeed 的设备支持：适用于 reTerminal E1001/E1002/Sticky、SenseCAP Watcher/Indicator 和 XIAO 显示屏的开发板配置、网页烧录工具，以及本项目的日常文档。本节中的所有操作都在该仓库的本地副本中进行。

**你自己的派生仓库** — Seeed 仓库在你 GitHub 账户下的公开副本，用于存放你的项目代码。你在该仓库的分支上开发，当你构建出具有普遍用途的内容时——例如设备支持、与开发板无关的功能或修复——可以通过拉取请求将其提交回 Seeed 仓库。如果你参加 [Muse Gadget Challenge](https://codecraft.seeed.cc/hub/)（参见 SDK 的[挑战指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)），发布到 CodeCraft Hub 的也是这个派生仓库。

### 让你的编程智能体完成工作

SDK 正是为此而构建的：其根目录下的 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) 是整个仓库的机器可读指南，涵盖构建命令、开发板识别、代码存放位置、异步命令模式、测试约定和令牌安全。你不必亲自阅读全部内容，只需将其交给编程智能体，然后审查它的工作。

这里有两个 AI 扮演不同的角色，值得加以区分：

- **Muse** — Muse 应用中的 AI 助手。它在云端运行，连接时读取设备公布的命令，并为最终用户调用这些命令。你无需为 Muse 编程，也无需在固件中编写“如果用户说了 X”这样的逻辑。
- **你的编程智能体** — Claude Code、Codex、GLM Coding 或你在终端中运行的任何智能体。它读取 AGENTS.md、浏览 SDK、编写你的功能、构建并烧录固件。这是由你指挥的智能体。

你的工作从“了解每个文件”转变为**说明需求和审查结果**。分为四步：

**1. 克隆 SDK 并在其目录中启动你的智能体。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. 告诉它你的设备型号。** 一句话就够了——智能体会读取 AGENTS.md 并自行完成整个设置：安装 **ESP-IDF v6.0.1**（唯一可用的版本）、识别连接的开发板、向你索取 SDK 令牌并烧录固件。

> 阅读 AGENTS.md。我有一台 reTerminal E1001。请设置构建环境并将固件烧录到我的设备。在进行大型下载或烧录之前请先征求我的同意。

有三件事仍由你负责，而不是智能体：**SDK 令牌**（从 [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) 获取的 `mgst_…`——由你粘贴，智能体将其放入构建配置且绝不提交）、**硬件操作**（插入设备、按下绿色按钮、观察屏幕），以及对智能体提出的每一步作出**是否执行的决定**。

:::note
**Windows + WSL 用户：** WSL 默认无法识别你的 USB 串口。请使用 [usbipd-win](https://learn.microsoft.com/windows/wsl/connect-usb) 共享串口：在管理员权限的 PowerShell 中运行 `usbipd list`，找到开发板的 BUSID（reTerminal 的 CH340 对应 `1a86:7523`），然后运行 `usbipd bind --busid <BUSID>` 和 `usbipd attach --wsl --busid <BUSID>`。每次重新插拔设备或重启 WSL 后，都要重新运行 `attach`。
:::

烧录完成后，设备会显示**已准备好通过蓝牙配对**——按照上方[步骤 2](#步骤-2-绑定--配置)中的说明在 Muse 应用中绑定设备。

**3. 检查连接是否正常。** 请智能体运行 SDK 的工具，或在 `esp32/` 目录中自行运行：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

如果 Muse 回复了设备的功能（在显示屏上绘图、温湿度），则整个链路——开发板 → 加密会话 → Muse 虚拟机 → 命令注册表——都在正常工作。在 reTerminal E1001 等状态屏开发板上，`chat.py` 无法使用——请改为在 Muse 应用中聊天来检查相同内容。

**4. 描述项目，而不是步骤。** 参考[应用开发指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)，用通俗语言说明你的需求：

> 为 reTerminal E1001 固件添加一个番茄钟：提供一个 `pomodoro.start` 命令，接收分钟数，在电子纸屏幕上倒计时，并在结束时向 Muse 报告；另外提供 `pomodoro.stop` 命令。遵循 AGENTS.md 的约定——异步任务、Kconfig 条件控制和主机测试。

智能体会阅读相关文档、在适当的位置编写代码、构建固件，并在烧录前征求你的同意。你批准操作、观察过程并审查代码差异，然后在硬件上测试；如果出现异常，将串口日志粘贴给智能体。

### 示例：番茄钟应用

现在来到关键部分：**让设备完成以前无法完成的事情**。我们正是通过这种方式在 reTerminal E1001 上构建了一个完整的番茄钟应用：新增两个固件命令——`pomodoro.start`（在电子纸屏幕的标题行显示倒计时）和 `pomodoro.stop`——计时结束时，设备会主动向 Muse 推送事件，用户会在应用中看到通知。

**运行时的工作原理：**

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

**从头到尾的全部更改。** 我们向智能体提供了上方步骤 4 中的一句话需求，其余工作都由它完成——创建两个文件（`main/pomodoro.h`、`main/pomodoro.c`），进行三处小改动（在 `noise_control.cpp` 中公布命令、在 `app.c` 中分发命令、在 `CMakeLists.txt` 中编译新文件），并构建固件。以下是智能体的完整回复：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**构建、烧录、重新配对并试用** — 以下是智能体最后给出的命令：

```sh
tools/board.sh reterminal-e1001 build
tools/board.sh reterminal-e1001 flash
```

**烧录后重新配对** — 固件已更改，因此 Muse 必须重新读取命令注册表才能识别 `pomodoro.start`：在应用中移除设备并重新添加（[步骤 2](#步骤-2-绑定--配置)）。然后说：

> 在我的 reTerminal 上启动一个 1 分钟的番茄钟。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" alt="Muse confirms the pomodoro.start command" width="300"/></p></a>
</div>

你应该看到：Muse 确认启动，电子纸屏幕的标题显示 `Pomodoro 00:59` 并开始倒计时，结束时显示 `Time is up!`，Muse 应用收到完成通知——该通知由*你的*代码推送，而不是由 SDK 的内置功能推送。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" alt="Pomodoro countdown on the reTerminal E1001" width="500"/></p></a>
</div>

一分钟后——任务正常结束，并向 Muse 推送了完成事件：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" alt="Time is up! when the pomodoro finishes" width="500"/></p></a>
</div>

设备的串口日志显示了 Muse 调用*你的*代码的确切时刻：

```
I (55779) link.noise_ctrl: invoke request: command=pomodoro.start
I (55784) link.noise_ctrl: sent control message (137 bytes)
I (58574) link.led: e-paper fast refresh in 920 ms
I (60151) link.heartbeat: hb t=59s setup=done wifi=up ws=up raw=up ble=off ...
```

查看这三行：Muse 请求了 `pomodoro.start`（第 1 行），固件接受请求并作出响应（第 2 行），电子纸屏幕刷新并显示倒计时（第 3 行）。前后的心跳信息是 SDK 例行发送的“一切正常”信号——`setup=done wifi=up ws=up`——你的命令就在正常运行过程中执行。

**各部分由谁设计？** Muse 没有参与任何绘图。Muse 只做两件事：理解你的话（“用户想要一个 1 分钟的番茄钟”）并选择一个工具。工具箱就是固件连接时公布的命令注册表——即智能体对 `noise_control.cpp` 所做的修改，其中每个命令都用通俗的英文描述，以便 Muse 判断何时使用。调用 `pomodoro.start` 后，屏幕上的所有内容——计时任务、标题更新、完成事件——都由编译进固件的*你的* C 代码执行。Muse 从不编写代码，也看不到屏幕。

:::tip
**相同的指令，不同的工具箱。** 对运行原版网页烧录工具固件的 E1001 说“启动一个 1 分钟的番茄钟”，你会得到完全不同的结果——Muse 会利用该设备声明的通用命令随机应变，因为它的工具箱中没有 `pomodoro.start`。这个对比概括了整个模式：设备声明自己*能*做什么，AI 决定*何时*执行。编写固件命令就是为 Muse 提供新工具的方式——你无需对 Muse 本身进行编程。将番茄钟逻辑替换为继电器、传感器轮询程序或机械臂，其他部分都无需改变。
:::


### 接下来代码放在哪里

这就是完整的循环——你能想到的任何功能都可以重复这一过程。向智能体说明你的需求；下表（来自 [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md)）会告诉它和你每类更改应放在哪里：

| 你想要…… | 实现方式 |
|---|---|
| 让 Muse 读取传感器 | 在 `sensors.read` 中添加一个读数 |
| 让 Muse 切换或触发某个设备 | 添加一条新命令（例如 `relay.set`） |
| 让 Muse 在屏幕上显示内容 | `display.draw_url` / 一条新的屏幕命令 |
| 使用不同的屏幕界面 | 修改 `components/muse/` |
| 让 Muse 控制网络中的设备 | 创建一个技能：一个 Markdown 文件，无需修改固件 |
| 在 Raspberry Pi 上实现相同功能 | 使用 Linux SDK |

需要时可查阅更深入的参考资料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（添加命令、测试）、[esp32/devices/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/AGENTS.md)（移植新开发板）以及[挑战指南](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（发布到 CodeCraft Hub）。Seeed 仓库欢迎提交有关设备支持和开发板无关功能的拉取请求——你刚才使用的智能体也是准备拉取请求的最佳工具。

## 资源

- **[Muse Gadget SDK 仓库](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — 源代码、支持的开发板和自行构建说明
- **[Muse Gadget 网页烧录工具](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — 步骤 1 中使用的基于浏览器的烧录工具
- **[SDK 令牌](https://gadgets.muse.ai/settings/sdk-tokens)** — 创建和管理你的 Muse SDK 令牌
- **[Gadget SDK 条款](https://gadgets.muse.ai/sdk-terms)** — SDK 使用条款

## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您尽可能顺畅地使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
