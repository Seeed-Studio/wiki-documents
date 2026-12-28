---
description: 本指南介绍 TapTap 如何在 MeshTracker X1 上将收到的 MeshCore 文本转换为摩尔斯电码音频、适用场景以及如何使用按钮预设回复。
title: 使用 SenseCAP MeshTracker X1 发送摩尔斯电码消息
sidebar_label: 摩尔斯电码消息
keywords:
  - 摩尔斯电码
  - CW
  - MeshCore
  - MeshTracker X1
  - LoRa Mesh
  - TapTap
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png
slug: /morsecode_transmission_x1
sku: 100019795,100093876
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Michelle Huang
createdAt: 2026-11-13T00:00:00.000Z
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/cn/morsecode_transmission_x1/
---

## X1 上的摩尔斯电码消息如何工作

当队友通过 MeshCore 发送**确认**时，SenseCAP MeshTracker X1 可以通过蜂鸣器播放该消息。TapTap 处于 CW 模式时，你会听到代表字母 **O**（`---`）的三个长音，接着是字母间隔，然后是代表字母 **K**（`-.-`）的长音、短音、长音。消息前可能会播放发送者前缀。摩尔斯电码播放最适合在能听到蜂鸣器的地方接收简短、熟悉的消息。它适用于：

- 徒步或野外报平安：约定使用 `OK` 和 `WAIT` 等简短消息。
- 摩尔斯电码听音练习
- 检查双节点配置

本教程将介绍如何烧录 TapTap 固件并使用它发送摩尔斯电码。

## 安装 TapTap 固件

### 通过 USB 使用 MTools Flasher

**步骤 1. 选择 X1 固件版本**

打开 [MTools Firmware Flasher](https://mtoolstec.com/flasher/)，选择 **nRF52840** -> **MeshTracker X1 TapTapFW**。

![MTools Flasher 中已选择 MeshTracker X1 TapTapFW，发行说明中列出了 ADS-B 支持](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash1.png)

**步骤 2. 连接到引导加载程序**

1. 将 X1 连接到计算机。点击 **Enter DFU Mode**，如果出现提示，请选择 X1 的串口。
2. 等待 X1 重启并进入引导加载程序。原串口可能会短暂消失。新端口出现后，点击 **Connect**，选择 X1 的引导加载程序端口并在浏览器中确认。
3. 检查连接状态。

![连接 X1 前的设备连接面板，显示 Connect 和 Enter DFU Mode 控件](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash2.png)

**步骤 3. 烧录并等待重启**

点击一次 **Flash Firmware**。保持浏览器标签页打开并保持线缆连接，直到传输完成。

![连接引导加载程序前的 Flash Firmware 按钮](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/flash3.png)

等待 X1 重启后再断开连接。如果日志显示 `Flash failed`，请在重试前检查所选目标和引导加载程序端口。

## 准备两个节点

| 节点 | 固件 |
| --- | --- |
| A · 接收端 | TapTapFW |
| B · 发送端 | MeshCore BLE Companion|

## 验证双向文本消息

1. 保持 A 处于 MeshCore 模式。在每部手机的 MeshCore 应用中，选择 **Connect → Bluetooth** 并连接到对应节点。
2. 在两个节点上选择相同的、所在地区允许使用的无线电预设。保存、重启并重新连接。
3. 在两部手机上打开 **Public**。从 B 发送 `HELLO`，检查它是否出现在 A 上。从 A 回复 `OK`，并在 B 上查看。

如果只看到发出的消息气泡，请先排查无线电链路，再更改蜂鸣器设置。

## 在 A 上启用摩尔斯电码播放

在 A 的 **Public** 中分别发送每条命令。每条命令发送后都要等待设备回复。仅有 **Sent** 勾选标记并不能确认设置已更改。

| 命令 | 检查内容 |
| --- | --- |
| `/wpm` | 记录原始速度和支持的范围。 |
| `/buz` | 记下频道和全局模式，以便稍后恢复。 |
| `/buz cw` | 为此频道的传入消息启用摩尔斯电码播放。命令本身可能不会发出声音。 |
| `/wpm 5` | 将播放速度降至每分钟五词，以便进行听音测试。 |
| `/wpm` 然后 `/buz` | 确认 Public 频道的设置为 5 WPM 和 CW。 |

![三段录制的传输内容按第一个长音对齐。蓝色标记 MESHCORE X1，绿色标记各条消息。](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/Basic_Test_CW.png)

以下回复来自一台降低播放速度之前的 X1。

```text
CW speed: 20 WPM (range 5-60)
Usage: /wpm [5-60]
Buzzer CH0(Public): cw, global=rtttl
```

[TapTap 网站](https://taptap.mtoolstec.com/)列出的范围为 5–50 WPM。示例固件报告的范围为 5–60 WPM。请使用设备报告的范围。频道值和全局值可能不同，因此请通过接收消息验证结果。

## 听辨 E、T 和 EEE

从 B 发送每条内容。等待播放结束后再发送下一条。低速播放时，带前缀的消息可能需要 30 秒以上。

| B 发送的文本 | 摩尔斯电码 | 听辨以下结尾 |
| --- | --- | --- |
| `E` | `.` | 一个短音 |
| `T` | `-` | 一个长音 |
| `EEE` | `. . .` | 三个短音，字母间隔清晰 |

![三段录制的传输内容按第一个长音对齐。蓝色标记 MESHCORE X1，绿色标记各条消息。](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/recording.png)

共同的序列解码后为 **MESHCORE X1**。三条消息的结尾分别从原始录音的约 35.20、83.50 和 124.78 秒处开始。在 EEE 中，短音的起始时间间隔约为 0.96 秒。单个字母 S 中的三个点会更紧凑。

### 缩短发送者前缀

如果 TapTap 在每条频道消息前播放你的用户名，使用较短的名称可以让其他人更快听到消息。请在**发送节点**（本测试中的 B）上更改名称。

1. 在连接到 B 的 MeshCore 应用中，打开 **Settings → Public Info → Name**。
2. 将 `MeshCore X1` 等较长名称替换为群组成员能够识别的短名称，例如 `1` 或 `A`。点击右上角的**勾选标记**保存。

<div align="center">
  <img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/cw/CW_Name.png" width="290" loading="lazy" alt="MTools BLE radar in North up mode with aircraft markers" />
</div>

3. 再次从 B 发送 `T`。在 A 上听辨较短的开头序列，随后应是相同的代表 T 的长音。

如果需要特别短的前缀，请选择 `E` 这样的字母（一个点）。数字 `1` 需要五个摩尔斯电码元素（`.----`）。如果希望收到的消息前缀更短，也请其他发送者缩短他们的名称。

### 不使用手机测试播放

断开 A 的手机连接，同时保持 X1 通电。从 B 发送 `A`。如果结尾处先听到一个短音，再听到一个长音，即可确认这台 X1 无需连接手机也能播放收到的文本。

## 使用 X1 按钮回复

重新连接 A。发送 `/msg` 并保存当前列表，然后使用 `/tap` 记录目标位置。在允许发送测试消息的频道中，发送 `/tap here` 并使用 `/tap` 验证目标位置。

以下命令会**替换现有预设**。请将其作为一行输入。

```text
/msg TEST0|TEST1|TEST2|TEST3|TEST4|TEST5|TEST6|TEST7
```

1. 使用 `/msg` 确认全部八个条目。双击 X1 按钮进入选择模式。
2. 按一次前进一个槽位。两种音高分别表示从 `000` 到 `111` 的各槽位编号中的三个二进制位。
3. 长按确认，听到反馈音后松开。长按五秒可能会关闭设备。
4. 检查 B 收到了哪条测试消息。恢复预设、目标位置和播放速度。

## 参考资料与故障排除

<details>
<summary>消息丢失、播放无声或播放铃声而非摩尔斯电码</summary>

| 现象 | 尝试方法 |
| --- | --- |
| 两个节点都收不到文本 | 确认两者均以网状网络模式运行 MeshCore。确保频率、带宽、扩频因子、编码率和频道密钥一致。 |
| 收到文本但没有声音 | 在接收频道中检查 `/buz`。断开 A 的手机连接，然后从 B 发送新文本。如果支持，可使用 `/play Test:d=4,o=5,b=120:c,e,g` 单独测试本地声音。 |
| 播放了旋律 | 检查频道和全局设置。如果回复明确报告存在全局覆盖，请在测试 `/buz cw --global` 前保存原设置。这会影响所有频道。 |
| 希望重新使用铃声 | 查询 `/ringtone`。如需替换铃声，请尝试 `/ringtone Test:d=4,o=5,b=120:c,e,g`，然后选择 `/buz rtttl`。使用 `/buz off` 将提示音静音。 |
| 只显示自己的消息 | 从另一个节点发送新消息。发出的消息可能不会触发传入消息播放。 |

</details>

<details>
<summary>国际摩尔斯电码与时序</summary>

点是短音，划是长音。对标点符号、表情符号和非拉丁文字的支持因固件而异。

| 字母 | 电码 | 字母 | 电码 | 数字 | 电码 |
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

标准 PARIS 时序中，点的时长为 `1200 / WPM` 毫秒。划占三个单位。字母内部、字母之间和单词之间的间隔分别占一个、三个和七个单位。

在这段录音中，点的时长约为 240 毫秒，划的时长约为 960 毫秒。测得的划比 5 WPM 时的标准时长 720 毫秒更长。此结果仅代表对该样本的测量。

参见 [ITU-R M.1677，国际摩尔斯电码](https://www.itu.int/rec/R-REC-M.1677/en)。

</details>
