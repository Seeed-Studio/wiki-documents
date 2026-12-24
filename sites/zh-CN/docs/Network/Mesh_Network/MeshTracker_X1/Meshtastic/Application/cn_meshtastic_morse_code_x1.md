---
description: 了解如何在 SenseCAP MeshTracker X1 上烧录 Meshtastic 摩尔斯电码演示程序，并以点和划的形式收听收到的文本。
title: 在 SenseCAP MeshTracker X1 上使用 Meshtastic 播放摩尔斯电码
sidebar_label: 摩尔斯电码
keywords:
  - Meshtastic
  - MeshTracker X1
  - 摩尔斯电码
  - CW
  - LoRa 网状网络
  - 蜂鸣器
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/timing.png
slug: /meshtastic_morse_code_x1
sku: 100093876,100019795
sidebar_position: 3
last_update:
  date: 12/18/2026
  author: Michelle Huang
createdAt: 2026-12-18T00:00:00.000Z
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/cn/meshtastic_morse_code_x1/
---

## 工作原理

从普通 Meshtastic 节点发送 **OK**。运行 CW 接收演示程序的 SenseCAP MeshTracker X1 会播放 **O**（三个长音），暂停后再播放 **K**（长、短、长）。发送方输入普通文本。只有接收端 X1 需要安装自定义固件。

1. **发送文本。** Meshtastic 应用通过蓝牙将消息传给发送端。节点通过 LoRa 将其作为 Meshtastic 数据包发送。
2. **读取消息。** 接收端 X1 检查目标地址、静音设置和通知偏好。对于符合条件的文本数据包，它只读取消息正文，不会添加发送者的名称。
3. **播放摩尔斯电码。** nRF52840 控制内置蜂鸣器按计划发出 1,100 Hz 的音调。固件依次处理每个音调和停顿，以便在播放期间继续处理网状网络流量。

此处的 CW 指 X1 生成的声音。无线电传输的是数字数据包，传统的连续波接收机无法直接从空中信号中听到这些字母。

## 适用场景

| 场景 | 如何使用演示程序 |
| --- | --- |
| 徒步途中报平安 | 约定使用 `OK` 和 `WAIT` 等简短消息。收起手机前先熟悉它们的节奏。 |
| 摩尔斯电码听力练习 | 让同伴交替发送 `E`、`T`、`S` 和 `EEE`。聆听字母内部的短间隔与字母之间较长间隔的区别。 |
| 双节点演示 | 在发送端手机上显示文本，同时让观众听到 X1 播放的声音。断开接收端手机的连接并重复操作，以演示本地播放。 |

请使用应用传递较长的指令、坐标和私人信息。附近的人可以听到蜂鸣器的声音。消息过于频繁或过长时可能会被跳过，不予播放，因此请勿依赖此演示程序发出紧急警报。

## 所需物品

| 物品 | 用途 |
| --- | --- |
| **节点 A** · [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/cn/meshtracker_x1_intro/) | 接收端，配备内置蜂鸣器和兼容的 nRF52840 S140 v7 UF2 引导加载程序 |
| **节点 B** · 另一个 Meshtastic 节点 | 运行标准 Meshtastic 固件的发送端 |
| 电脑和 USB-C 数据线 | 在 A 上安装演示程序 |
| [Meshtastic 应用](https://meshtastic.org/docs/software/) | 配置两个节点并发送测试消息。使用两部手机可以更方便地查看两端的情况。 |

两个节点都必须运行 Meshtastic。MeshCore 或 TapTap 节点无法直接向此演示程序发送消息。

## 1. 通过 USB 烧录接收端

此社区演示程序基于 [Meshtastic 2.8.4，提交 4a85983](https://github.com/meshtastic/firmware/tree/4a8598314d4abc541f21f5481d331ce0dbeedd4f)。接收和播放流程已在 X1 上经过测试。此构建版本**仅适用于 MeshTracker X1**。请勿将其烧录到 T1000-E 或其他开发板上。

:::caution
擦除前请备份节点身份、频道密钥和设置。擦除会删除已存储的配置。请保留一份标准 X1 固件的恢复副本。按照 [X1 入门指南](https://wiki.seeedstudio.com/cn/x1_get_started_for_meshtastic/)使用 USB DFU。Seeed 提醒用户不要在 X1 上使用 OTA 更新。
:::

### 进入 DFU 模式

按住设备按钮，然后**快速**使用 USB 线将 X1 连接到电脑。继续按住按钮，直到白色 LED 亮起。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

进入 DFU 模式后，白色 LED 保持亮起，电脑上会出现一个名为 `X1` 的驱动器。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

如果驱动器未出现，请尝试使用数据线并重复上述步骤。或者，在 [Meshtastic Web Flasher](https://flasher.meshtastic.org/) 中选中 X1，然后使用 **Enter DFU Mode**。

### 安装 CW 演示程序

1. 下载 [X1-Meshtastic-CW-RX-v1.uf2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-Meshtastic-CW-RX-v1.uf2)
2. 将该文件复制到 **X1** 驱动器。
3. 等待传输完成并让 X1 重启。驱动器应会消失。使用 Meshtastic 应用重新连接。如果旧的蓝牙配对失败，请将其移除并重新配对。

## 2. 配置 Meshtastic

### 匹配无线电和频道设置

开启两个节点。在 Meshtastic 应用中，选择您所在地区允许使用的区域。确保调制解调器预设、频率槽、频道名称和频道密钥一致。保存设置，并在重启后重新连接。尽可能使用私有测试频道。

### 在 A 上启用消息声音通知

打开 **Settings → Module configuration → External Notification**，启用外部通知和蜂鸣器。下方截图显示的是 Android 界面。不同应用版本中的标签可能有所不同。

![Android 设置和模块配置界面，其中外部通知选项已突出显示](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/settings.png)

## 3. 发送消息并收听

在两部手机上打开同一频道。从 **B** 将每个测试字符串作为单独的消息发送。确认文本已到达 **A**，然后收听蜂鸣器。等待每段序列播放完毕后再发送下一条消息。

| 从 B 发送 | 摩尔斯电码 | A 上听到的声音 |
| --- | --- | --- |
| `E` | `.` | 一个短音 |
| `T` | `-` | 一个长音 |
| `S` | `...` | 三个间隔很短的短音 |
| `EEE` | `. . .` | 三个短音，间隔较长 |
| `OK` | `--- -.-` | 三个长音，然后是长、短、长 |
| `X1` | `-..- .----` | 一个字母后跟一个数字 |

收听 E、T、S、EEE 和 OK 的合成参考音频
<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/reference.wav"></audio>

## 自定义固件

要为 Meshtastic 添加摩尔斯电码播放功能，请从**接收端的通知处理程序**入手。Meshtastic 已经将解码后的文本传递给该处理程序。无需更改发送端、数据包格式或 LoRa 驱动程序，即可将文本转换为声音。

[X1 演示程序源码](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-CW-Demo.zip)包含 `demo/X1-CW.patch`，其中展示了对下列四个文件的所有更改。路径均相对于 `demo/mesh/`。演示程序使用 `MESH_TRACKER_X1` 条件编译保护，使这些更改仅适用于 X1。

### 1. 确定应播放哪些消息

在 `src/modules/ExternalNotificationModule.cpp` 中找到 `ExternalNotificationModule::handleReceived()`。在 Meshtastic 通常决定是否播放消息提示音的位置添加一个分支。

- 保留现有检查，包括本地发送的消息、已静音的通知、已静音的发送者或频道，以及用户的蜂鸣器设置。
- 对于普通的 `TEXT_MESSAGE_APP` 数据包，接受发往本节点的私信，以及当前蜂鸣器模式允许的频道广播。包含响铃字符的消息仍使用标准提醒流程。
- 对于符合条件的文本，将有效载荷及其字节数传递给摩尔斯电码编码器。跳过该消息的普通提示音，避免两种声音争用蜂鸣器。

```cpp
cwPlayer.start(p.payload.bytes, p.payload.size, isDmToUs, millis());
```

仅传递正文可避免在音频中播放发送者的名称。编码器会立即读取字节并存储生成的序列，因此数据包处理程序返回后仍可继续播放。

### 2. 对音调和静音进行编码

添加 `src/modules/X1Morse.h`。为编码器分配两项职责。在 `lookup()` 中，将小写字母规范化，并将每个受支持的字符映射为点和划。在 `start()` 中，插入停顿，让听众能够分辨字母或单词的结束位置。

演示程序将点和划存储为 `.` 和 `-`。**内部序列**中的数字 `1`、`3` 和 `7` 表示以时间单位计量的静音时长。它们不会被传输。

| 收到的文本 | 内部序列 | 听众听到的声音 |
| --- | --- | --- |
| `S` | `.1.1.` | 三个点，间隔为一个时间单位 |
| `EEE` | `.3.3.` | 三个独立的字母，间隔为三个时间单位 |
| `E T` | `.7-` | 一个点和一个划，中间以单词间隔分开 |

每个边界只使用一个间隔。例如，七个时间单位的单词间隔会替代三个时间单位的字母间隔。如果两者都加上，停顿就会过长。

### 3. 每次播放一个事件

在 `src/modules/TextMessageModule.cpp` 中，定义一个共享的 `X1Morse cwPlayer` 并实现 `x1MorseTick()`。播放器跟踪下一个事件及其开始时间。时间到达时，它会读取一个事件，计算其持续时间，然后开始播放指定时长的音调或静音等待。

```cpp
// e is the next event. left is the duration in milliseconds.
bool sound = e == '.' || e == '-';
left = cw.unit * (sound ? (e == '.' ? 1 : 3) : e - '0');
if (sound) tone(PIN_BUZZER, 1100, left);
cw.due = now + left;
```

在 `src/main.cpp` 中，在调度器计算出可休眠时长后，立即从 `loop()` 调用播放器：

```cpp
long delayMsec = mainController.runOrDelay();
#ifdef MESH_TRACKER_X1
    extern long x1MorseTick(long);
    delayMsec = x1MorseTick(delayMsec);
#endif
```

播放器返回调度器等待时间与距离下一个摩尔斯电码事件的时间中较短的那个。这样，无线电和其他任务就能在音调间隙运行。如果循环对每个点和划都调用 `delay()`，则会在整条消息播放期间阻塞这些任务。

<details>
<summary>调整速度、音高或字符集</summary>

- **速度：** 将 `X1Morse.h` 中的 `unit` 设置为 `1200 / WPM` 毫秒。在每分钟 10 词的速度下，一个点持续 120 毫秒，一个划持续 360 毫秒。要达到每分钟 20 词，请将 `unit` 设置为 60。
- **音高：** 将 `x1MorseTick()` 中 `tone()` 的第二个参数从 `1100` 改为 `800`，即可发出 800 Hz 的音调。持续时间和 X1 蜂鸣器引脚保持不变。
- **字符：** 要支持问号，请在 `lookup()` 的开头添加 `if (c == '?') return "..--..";`。编码器会自动插入停顿。如果没有此映射，演示程序会将问号视为单词边界。

</details>

## 参考资料与故障排除

<details>
<summary>国际摩尔斯电码速查表</summary>

| 字母 | 代码 | 字母 | 代码 | 数字 | 代码 |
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

</details>
