---
description: 在 SenseCAP MeshTracker X1 上使用 ESPHome 配置 Semtech LR2021，发送和检查 LoRa 数据包，并协调两个或五个追踪器。
title: 使用 ESPHome 在 MeshTracker X1 上开发 LR2021 应用
sidebar_label: 在 ESPHome 中使用 LR2021
keywords:
  - ESPHome
  - LR2021
  - SenseCAP MeshTracker X1
  - LoRa
  - Zephyr PWM
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png
sku: 100087698
slug: /meshtracker_x1_lr2021_esphome_meshtastic
sidebar_position: 2
last_update:
  date: 12/15/2026
  author: Michelle
createdAt: '2026-12-15'
updatedAt: '2026-12-15'
url: https://wiki.seeedstudio.com/cn/meshtracker_x1_lr2021_esphome_meshtastic/
---

[ESPHome](https://esphome.io/) 是一个用于构建微控制器固件的开源工具。你可以在 YAML 文件中描述硬件和所需的操作。ESPHome 会将该配置转换为 C++，并编译成可安装到设备上的固件。

## ESPHome 在 X1 上的工作原理

设想按下一个追踪器上的按钮，让另一个追踪器上的 LED 亮起。ESPHome 允许你用两个简短的自动化规则描述这一交互。在第一个追踪器上，点击按钮会触发无线电发送；在第二个追踪器上，收到数据包后会先进行检查，再点亮 LED。

[SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/cn/meshtracker_x1_intro/) 的三个部分使这一功能成为可能。

| 硬件 | 功能 | 在 ESPHome 中的使用方式 |
| --- | --- | --- |
| Nordic nRF52840 | 在 Zephyr 下本地运行应用程序 | 在 `nrf52` 下选择构建目标 |
| Semtech LR2021 | 通过无线方式收发 LoRa 数据包 | 配置 `spi` 和 `lr2021` |
| 按钮、RGB LED 和压电蜂鸣器 | 将物理事件转化为输入和反馈 | 连接 `binary_sensor`、`zephyr_pwm` 和 `rtttl` 自动化规则 |

![显示 LR2021 和 nRF52840 连接关系的 MeshTracker X1 框图](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/HardwareDiagram729.png)

ESPHome 通常与 Home Assistant 配合使用。在这里，X1 自行运行自动化规则。两个无线电模块直接通信，因此无需 Home Assistant、Wi-Fi 网络或 LoRaWAN 网关即可运行这两个示例。

## 选择开发方式

你需要两台已充电的 [SenseCAP MeshTracker X1 设备](https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html)、USB-C 数据线和一台计算机。以下步骤使用 Windows 11 以及桌面版 Edge 或 Chrome。使用波特率为 115200 的串口终端可以查看 USB 日志。

**先试用固件。** 选择下面的一个项目，解压压缩包并为每台设备烧录镜像。无需安装编译器，即可更改各演示中介绍的运行时设置。

**构建自己的应用程序。** 从[双字节 LR2021 入门项目](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/First-packet.zip)开始。编辑 YAML，编译后检查接收端日志。该入门项目将无线链路单独分离出来，以便你在添加声音、配对或多个参与者之前进行调试。

| 应用 | 设备 | 开发问题 |
| --- | --- | --- |
| [演示 1 · 寻找 Xixi](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip) | 两台 X1 和一只毛绒猫 | 接收端如何识别发给它的新呼叫？ |
| [演示 2 · LoRa 乐团 V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip) | 两台或五台 X1 | 多个节点如何就轮次和开始时间达成一致？ |
| [演示 3 · 智慧农场](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip) | 两台 X1、一块配备 Wio-SX1262 的 XIAO ESP32S3 和一个土壤探针 | LR2021 如何在接收传感器数据时优先处理呼叫？ |

### 确定哪些内容应放在 YAML 中

使用 YAML 定义接线和简单规则，例如“点击时发送这些字节”。对于依赖先前数据包的规则，使用 C++ lambda 或头文件来跟踪状态。Finder 会记住上一个序列号。Orchestra 会记住哪些参与者已回复。

<details>
<summary>了解入门项目的 YAML 和开发板文件</summary>

ESPHome 根据 YAML 生成固件。包是存储在另一个文件中的一部分配置。在本教程中，请在解压后的项目中进行修改并重新构建。仅编辑 YAML 文件不会改变已安装的固件。

```yaml
esphome:
  name: x1-ping

packages:
  base: !include packages/base.yaml
  demo: !include packages/demo.yaml
```

- **demo/x1-ping.yaml** 加载两个包。
- **demo/packages/base.yaml** 设置 nRF52840、USB 日志、电源和 PWM 输出。
- **demo/packages/demo.yaml** 将 LR2021 与按钮和 LED 连接起来。
- **demo/components/x1_board** 通过禁用未使用的 QSPI 设备并将主栈设置为 8192 字节，适配 ItsyBitsy 构建目标。请将此目录与 YAML 文件放在一起。

</details>

### 编译修改

在 Windows 上，你可以直接烧录随附的 UF2 文件。要修改代码，请打开 Linux x86-64 shell 或 WSL2，将项目解压到 Linux 目录中，并安装 Git、curl、tar 和 uv。在项目目录中运行以下命令。

```bash
bash build.sh
```

脚本会验证 ESPHome 源码压缩包，运行配置验证和编译，然后检查最终的 UF2 文件。烧录 `rebuilt/zephyr.uf2`。[固定版本](https://github.com/esphome/esphome/tree/7cd1ba8a1758e599e594859a876be5ad245fa1d3)为 ESPHome 2027.1.0-dev，包含 LR2021 和 Zephyr PWM 的相关更改。无需额外获取这两个拉取请求的副本。

<details>
<summary>应该编辑哪个文件？</summary>

| 项目 | 入口文件 | 应用逻辑 |
| --- | --- | --- |
| 首个数据包 | `demo/x1-ping.yaml` | `demo/packages/demo.yaml` |
| Finder | `demo/x1-cat.yaml` | `demo/finder.h` |
| Orchestra | `demo/x1-bells.yaml` | `demo/bells.h` 和 `demo/score.h` |
| 智慧农场 | `sensor/soil.yaml`、`x1/monitor.yaml`、`x1/worker.yaml` | `sensor/moisture.h` 和 `x1/farm.h` |

每个入口文件还会加载相应的开发板和无线电包。请将每个项目保存在各自的目录中。

</details>

首次构建后，你可以在重新编译之前验证对 YAML 的修改。在入门项目中，使用脚本创建的虚拟环境。

```bash
source .tools/env/bin/activate
esphome config demo/x1-ping.yaml
```

验证可以发现配置错误。再次运行 `bash build.sh`，以编译 C++ 更改并更新经过检查的 UF2 文件。每个项目都会生成一个名为 `zephyr.uf2` 的文件。请将它们的目录分开保存。

## 了解当前限制

这些限制适用于此处使用的 X1 项目和 ESPHome 版本。其他 ESPHome 平台和固件版本可能提供不同的功能。

> **烧录前** — 保存现有设置。这些应用会替换 Meshtastic，并直接交换原始 LoRa 数据包。它们不会加入 Meshtastic 网状网络。要恢复使用 Meshtastic，请重新安装官方 X1 固件并恢复配置。

| 方面 | 需要考虑的事项 |
| --- | --- |
| 开发板支持 | 项目适配了一个 nRF52840 构建目标。请将 X1 引脚映射、本地开发板组件和引导加载程序设置放在一起。 |
| 更新和日志 | 这些构建版本使用 USB 进行烧录和记录日志。它们不提供 Wi-Fi OTA 更新或 Home Assistant 仪表板。 |
| 无线电模式 | 示例每次在一个固定信道上使用亚 GHz LoRa。它们不涵盖 FSK、2.4 GHz 或多跳路由。 |
| 送达与隐私 | 本地发送结果无法证明接收成功。示例帧未加密，也未经身份验证。请使用接收端日志或应用回复检查是否送达。 |
| 时序 | X1 在发送时无法接收数据包。请为回复留出时间。本地时钟会产生漂移，因此共同的开始时间无法保证音频达到采样级精度。 |
| 电源和设置 | 持续接收和 LED 会消耗电池电量。演示角色和运行时设置会在断电后重置。 |

> **发送前** — 首个数据包项目使用固定的 915.000 MHz 中心频率。其他项目还提供 868.000 MHz。两者均使用 250 kHz 带宽，配置的功率放大器功率为 −9 dBm。请确认频率、天线、带宽、功率和占空比符合当地规定并获得实验室授权。如果不确定是否获得批准，请勿启用设备，也不要按下发送按钮。

## 启用 LR2021 链路

开发自己的固件时，可以选择进行此台架检查。如果只想运行应用程序，请使用相应演示中列出的 ZIP 文件和浏览器页面，按照相同的烧录流程操作。

### 烧录一对匹配的设备

1. 解压**首个数据包**项目，并将追踪器标记为 A 和 B。仅连接 A。关闭其他串口应用程序。
2. 打开 `Start.html` 并点击 **Enter DFU**。选择 A 的 USB 日志端口。页面会以 1200 波特率短暂打开该端口。
3. 当 **X1** 驱动器出现时，将 `firmware/zephyr.uf2` 复制到其中。等待传输完成并等待驱动器消失。
4. 对 B 重复上述操作。连接两个追踪器，并以 115200 波特率打开 B 的日志端口。再次请求进入 DFU 之前，请关闭终端。

<details>
<summary>没有出现 X1 驱动器？检查引导加载程序和 USB 连接</summary>

这些构建版本面向使用 S140 v7、应用程序起始地址为 `0x27000` 的 Adafruit nRF52 UF2 引导加载程序。X1 没有复位按钮。请检查数据线，释放 COM 端口，然后在日志端口上重试。Finder 提供第二个命令端口。如果驱动器已经可见，请跳过触发步骤。切勿格式化驱动器或烧录中间 Zephyr 镜像。

</details>

### 通过 SPI 连接无线电模块

打开 `demo/packages/demo.yaml`。第一个代码块定义 SPI 总线。第二个代码块告诉 LR2021 驱动程序哪些引脚控制芯片，以及如何调制数据包。以下所有代码片段均来自可下载的项目。

```yaml
spi:
  - id: radio_spi
    interface: hardware
    clk_pin: P0.11
    mosi_pin: P1.09
    miso_pin: P1.08

# Fixed 915 MHz. Only press the button in an authorized lab.
lr2021:
  id: radio
  spi_id: radio_spi
  cs_pin: P0.12
  rst_pin: P1.10
  busy_pin: P0.07
  irq_pin: P1.01
  irq_dio: 8
  tcxo_voltage: 1_6V
  tcxo_delay: 100ms
  regulator: LDO
  frequency: 915MHz
  modulation: LORA
  spreading_factor: 7
  bandwidth: 250_0kHz
  preamble_size: 16
  crc_enable: true
  pa_power: -9
  rx_start: true
```

**为什么有两个 IRQ 设置？** LR2021 将其中断信号路由到 DIO8。X1 将该信号连接到 nRF52840 的 P1.01。在无线电模块侧设置 `irq_dio: 8`，在微控制器侧设置 `irq_pin: P1.01`。使用 `dio1_pin` 的 SX126x 示例需要进行适配。

| 设置 | 用途 | 检查事项 |
| --- | --- | --- |
| `spi_id`、CS、复位、忙碌 | 与物理芯片通信 | 与上述 X1 接线保持一致 |
| `tcxo_voltage`、`tcxo_delay` | 启动参考振荡器 | 此构建版本使用 1.6 V 和 100 ms |
| `frequency`、`bandwidth`、`spreading_factor` | 定义信道和 LoRa 符号时序 | 两端保持一致 |
| 前导码和 CRC | 帮助检测帧并检查其完整性 | 保持 16 个符号并启用 CRC |
| `rx_start` | 设置完成后开始监听 | 在两块开发板上均保持启用 |

<details>
<summary>为什么是 100 毫秒？如何将两个无线电设备切换到另一个信道？</summary>

[X1 设备预览](https://deploy-preview-2112--esphome-devices.netlify.app/devices/seeed-sensecap-meshtracker-x1/)显示为 5 毫秒。[PR #24062](https://github.com/esphome/esphome/pull/24062)指出 X1 应使用 100 毫秒。固定版本的驱动程序接受的最大值为 100 毫秒。如果日志报告 TCXO 启动失败，请先检查电源、电压、复位、BUSY 和 SPI，再更改延迟。

对于首个数据包示例，请在 YAML 中编辑 `frequency`，并针对获授权的信道重新构建两个端点。在 Finder 中，浏览器会将所选预设传递给固件。在 Orchestra 中，选择角色时使用按钮切换预设。当新频率与上次校准频率相差至少 20 MHz 时，[无线电驱动程序](https://github.com/esphome/esphome/blob/7cd1ba8a1758e599e594859a876be5ad245fa1d3/esphome/components/lr2021/lr2021.cpp)会重新校准接收器前端。两个预设相差 47 MHz。通过接收新数据包来验证更改。

</details>

### 通过按钮发送

P0.06 上的用户按钮为高电平有效，带有下拉电阻和 20 毫秒消抖。按下 50 毫秒至一秒后释放会运行 `lr2021.send_packet` 操作。两个十六进制值是有效载荷。

```yaml
binary_sensor:
  - platform: gpio
    id: user_button
    pin:
      number: P0.06
      mode:
        input: true
        pulldown: true
    filters:
      - delayed_on_off: 20ms
    on_click:
      - min_length: 50ms
        max_length: 1s
        then:
          - logger.log: "TX requested: 58 31"
          - lr2021.send_packet:
              id: radio
              data: [0x58, 0x31]
```

### 检查接收器

以下代码块位于 `lr2021:` **内部**。ESPHome 在 `x` 中提供字节，在 `rssi` 和 `snr` 中提供信号测量值。索引缓冲区之前请先检查长度。此示例会记录每个收到的数据包，仅当收到预期的两个字节时才点亮 LED。

```yaml
  on_packet:
    then:
      - lambda: |-
          ESP_LOGI("link", "RX size=%u RSSI=%.1f SNR=%.1f hex=%s",
                   unsigned(x.size()), rssi, snr, format_hex(x).c_str());
      - if:
          condition:
            lambda: return x.size() == 2 && x[0] == 0x58 && x[1] == 0x31;
          then:
            - output.turn_on: led_g
            - delay: 350ms
            - output.turn_off: led_g
```

**试一试。** 按住 A 约 0.3 秒后释放。观察 B 是否闪烁绿灯 350 毫秒。交换 A 和 B 并重复操作。发送端会在传输前输出一条请求。通过另一台设备的日志确认数据包已送达。

| 接收字段 | 预期结果 |
| --- | --- |
| 大小 | 恰好 2 字节 |
| 十六进制 | 58 后跟 31，分隔符不限 |
| RSSI | 接收信号强度，单位为 dBm |
| SNR | 信噪比，单位为 dB |

**尝试不匹配的情况。** 仅将 A 发送的第二个字节改为 `0x32`，重新构建并烧录 A。B 应记录新字节，但 LED 保持熄灭。这有助于区分无线链路问题和过滤器拒绝有效载荷的情况。继续之前请恢复 A 的设置。

<details>
<summary>什么时候应该改用数据包接口？</summary>

当您需要控制字节并使用自己的帧格式时，请使用原始发送操作和接收回调。LR2021 还通过其数据包接口支持 ESPHome 的[数据包传输](https://esphome.io/components/packet_transport/)，用于共享实体状态。通信双方都需要使用兼容的协议。这些示例实现了自己的帧格式，不使用自动路由或送达确认。

</details>

## 演示 1 · 寻找西西

**目标** — 将接收器藏在毛绒猫旁边，用另一台 X1 让它响铃。工程上的挑战是即使收到重复呼叫，也只接受一次。

**硬件** — 两台 X1、两根 USB 数据线和一个毛绒玩具。请让蜂鸣器远离耳朵和活体动物。

[下载寻找西西](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Finder.zip)

### 配对手持设备和标签

1. 将 Finder UF2 烧录到两台 X1。使用 `web/X1.html` 进行 DFU 和设置。烧录后只保留 B 的连接。
2. 选择 **Connect cat tag**，然后选择 B 的命令端口。如果看到 **No reply**，请尝试另一个 COM 端口。连接 A 并选择 **Connect handheld**。
3. 选择获授权的预设和一个四位数代码。勾选 **Authorized lab use** 并选择 **Apply to both**。确认 A 显示 **Armed**、B 显示 **Listening**，且两者频率相同。
4. 轻按 A。两声短音和一次蓝灯闪烁表示本地发送成功。B 上的绿灯和较长的旋律表示接收成功。核对 **Radio activity** 下的序列号。两次呼叫之间等待五秒。

![连接两个追踪器之前的 Finder 控制台](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Xixi.png)

### 追踪从按钮到蜂鸣器的呼叫过程

轻按手持设备会运行 `find_cat`。它会构建并发送一个帧，本地发送成功后播放两声短音。标签在播放旋律之前会检查收到的字节。USB 控制台分别读取每个追踪器的数据。

**无线传输的是什么？** 配对码为 1225 时，第一次呼叫包含以下字节。

| 标识 | 版本 | ASCII 格式的配对码 | 序列号，高字节在前 |
| --- | --- | --- | --- |
| `43 41 54` | `01` | `31 32 32 35` | `00 01` |

<details>
<summary>了解接收过滤器并自定义旋律</summary>

在 `demo/finder.h` 中，标签会先检查会话、角色、冷却时间、长度和配对码，然后才接受更新的序列号。配对码以明文发送，不提供身份验证。

```cpp
  bool accept(const uint8_t *p, size_t n, uint32_t now) {
    if (!ready("CAT", now) || n != 10) return false;
    if (p[0]!='C' || p[1]!='A' || p[2]!='T' || p[3]!=1) return false;
    if (pair.compare(0, 4, reinterpret_cast<const char *>(p+4), 4)) return false;
    unsigned number = (unsigned(p[8]) << 8) | p[9];
    if (number <= seq) return false;
    record(number, now);
    return true;
  }
```

发送端调用 `id(radio).transmit_packet(packet)`，以便检查驱动程序的返回值。接收端不会发送无线确认消息。浏览器通过 USB 单独获取 B 的计数。

在 `demo/packages/demo.yaml` 中，接收回调会运行以下脚本。编辑第二个冒号之后的 RTTTL 音符，然后重新构建标签固件。

```yaml
script:
  - id: christmas_bells
    then:
      - output.turn_on: led_g
      - rtttl.play: "Snow:d=8,o=6,b=160:e,e,4e,e,e,4e,e,g,c,d,2e"
      - wait_until:
          lambda: return !id(melody).is_playing();
      - output.turn_off: led_g
      - logger.log: "CAT melody complete"
```

[PR #24070](https://github.com/esphome/esphome/pull/24070)增加了 RTTTL 播放和动态音高控制。A 的两声短音使用 `output.zephyr_pwm.set_frequency`。RGB 在 PWM0 上以 1 kHz 启动，P0.25 上的压电蜂鸣器在 PWM1 上以 2 kHz 启动。独立的 PWM 模块使蜂鸣器能够在不改变 LED 周期的情况下改变音高。

</details>

一次会话持续十分钟。拔掉 USB 后将无法查看实时读数。已充电的追踪器只要保持通电，就可以继续运行直至超时。在两台设备均已连接时选择 **Stop** 可提前结束会话。复位后，请重新配置两台设备。

**检查结果。** 核对发送的序列号与标签收到的序列号是否一致。在五秒内再次轻按，冷却机制应阻止再次呼叫。等待至少五秒后再试一次。下一次被接受的呼叫应具有新的序列号。

{/* 照片 1 • 寻找西西，显示匹配的发送和接收序列号以及标签上的绿色 LED */}

## 演示 2 · LoRa Orchestra V2

**目标** — 将旋律从一个追踪器传递到下一个，然后让所有演奏设备一起演奏《铃儿响叮当》的不同声部。先从两台 X1 开始，再增加三台分别演奏低音、琶音和铃声。

接下来的挑战是确定**谁接着演奏**以及**所有设备何时开始**。每台 X1 都存储自己的乐谱。LoRa 传输控制消息，因此每个音符不需要通过无线电往返传输。

[下载 Orchestra V2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Orchestra-V2.zip)

### 先设置二重奏

使用 `Start.html` 在**每台设备上烧录 V2**。Finder 和 Orchestra V1 无法参与。开始时两台设备的 LED 均应为红色常亮。选择角色时，按住六秒后释放可切换预设。两次白色闪烁表示 868 MHz，一次表示 915 MHz。上电默认使用 915 MHz。锁定角色前请确认已获授权，因为演奏设备可能会发送回复。

| 演奏设备 | 上电后的轻按次数 | 选择颜色 | 二重奏 | 五台设备 |
| --- | --- | --- | --- | --- |
| B | 1 | 绿色 | 和声 | 和声 |
| C | 2 | 蓝色 | — | 低音 |
| D | 3 | 黄色 | — | 琶音 |
| E | 4 | 紫色 | — | 铃声 |
| A | 5 | 白色 | 指挥 | — |
| A | 0 | 红色 | — | 指挥 |

1. **先锁定 B。** 轻按一次选择绿色。按住两秒后释放。每 2.2 秒短暂闪烁一次表示已就绪。
2. **最后锁定 A。** 对于二重奏，轻按五次选择白色，然后按住两秒。对于五台设备，先锁定 B 至 E，再为 A 选择红色。
3. **轻按 A 一次。** 聆听逐渐升高的音符以及在演奏设备之间传递的旋律。随后开始合奏，并以绿灯结束。演奏期间轻按 A 可广播停止指令。如果某台设备未收到指令，按住其按钮两秒可在本地退出。

**检查结果。** 交接过程应依次演奏五个逐渐升高的音符和五个短乐句。二重奏中，A 和 B 轮流演奏。合奏期间，每台设备演奏各自的声部。所有设备亮起绿灯表示约 76 秒的演奏结束。

{/* 照片 2 • 合奏期间按角色顺序排列的五台 X1 */}

### 了解无线电消息

| 操作 | 发送方 | 接收方的操作 |
| --- | --- | --- |
| 1 · 准备 | A | 记录会话和组内设备数量 |
| 2 · 就绪 | 每台演奏设备 | A 为每个角色累积一个响应位 |
| 3 · 传递 | 当前独奏设备 | 下一台设备接受新的演奏轮次并忽略重复消息 |
| 4 · 开始 | A | 将剩余延迟加到自身时钟上，并安排本地乐谱的演奏 |
| 5 · 停止 | A | 退出当前演奏 |

<details>
<summary>解码 12 字节数据包并检查就绪状态</summary>

阅读 `demo/bells.h`。前三个字节用于标识 Orchestra V2，接下来依次是操作、演奏者数量和发送者索引。最后六个字节包含一个 32 位会话 ID 和一个 16 位值，例如轮次编号或以毫秒为单位的剩余延迟。

```cpp
 template<class IO> bool send(IO &io,int op,int val){
   uint8_t b[12]={'X','B',2,uint8_t(op),uint8_t(n),uint8_t(role())};
   for(int i=0;i<4;i++)b[6+i]=uint8_t(session>>(24-8*i));
   b[10]=uint8_t(val>>8);b[11]=uint8_t(val);
   return io.tx(b,12);
 }
```

对于二重奏，A 期望第 0 位和第 1 位被置位，即 `0x03`。对于五人演奏，期望值为 `0x1F`。如果有演奏者缺席，A 会闪烁红灯，而不会开始演奏。检查 USB 日志中是否有 `mask=03` 或 `mask=1f`。不要让同一区域内的两个组使用同一频率。该系统没有组身份验证。

A 发送三个倒计时数据包。每个演奏者使用收到的第一个有效数据包。后续数据包按 26 毫秒估算传输时间。开始后，设备时钟可能发生漂移。各设备的本地时间基准起点不同，因此比较其数值无法衡量声音同步情况。

</details>

<details>
<summary>试听 V2 并编辑速度表</summary>

这些是根据乐谱生成的合成预览音频。实际 X1 蜂鸣器的声音有所不同。

**二重奏**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Duet.mp3"></audio>

**五人演奏**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Five.mp3"></audio>

**终曲**

<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/V2-Finale.mp3"></audio>

在 `demo/score.h` 中，`tick` 的每个条目表示一个小节中八分音符的时长，单位为毫秒。值为 240 时速度为每分钟 125 拍；值为 160 时速度达到每分钟 187.5 拍。在完整预览音频约 56 秒处，演奏者交替演奏短乐句，然后加速。

```cpp
constexpr int tick[]={
 240,240,236,236,228,224,218,214,
 210,206,202,198,194,190,186,220,
 208,208,200,200,192,188,184,220,
 288,252,
 188,180,174,168,164,160,208,282
};
```

合奏使用 Zephyr PWM 驱动的 `update_frequency()` 和本地定时器。在每个追踪器上修改相同的速度表，然后为整个组重新构建固件。开场接力使用单独的固定节拍。

</details>

**尝试缺少一名演奏者的情况。** 如果只有两个追踪器可用，请选择红色的五人演奏指挥模式，并将 B 锁定为绿色。就绪检查后，A 应闪烁红灯。在空闲状态下长按两秒，让 A 返回选择状态，然后选择白色的二重奏模式。

### 排查 Find Xixi 和 LoRa Orchestra 的问题

| 现象 | 首先检查 |
| --- | --- |
| 发送端打印了请求，接收端没有任何日志 | 检查接收端日志端口、固件是否匹配，以及频率、带宽、SF、同步字和报头设置 |
| 接收端记录了字节，但 LED 始终不亮 | 对照接收过滤器检查有效载荷的确切长度和字节内容 |
| 查找器显示的计数不同 | 检查序列号、冷却时间和会话过期时间。任一开发板重置后重新应用设置 |
| Orchestra 闪烁红灯 | 检查就绪掩码、角色和信道。接力信号丢失后可能在约 21 秒后超时 |
| 之前分配的角色消失 | 空闲时，Orchestra 在锁定 30 分钟后返回选择状态。断电重启也会重置角色 |

## 演示 3 · 带优先呼叫按钮的土壤监测器

X1 上的 LR2021 能否接收来自 SX1262 的数据？在这个项目中，XIAO 每隔几百毫秒测量一次土壤湿度，并每分钟发送一次读数。作为监测器的 X1 将读数转换为颜色。第二台 X1 让工作人员能够发起呼叫。监测器在呼叫期间继续接收土壤读数，因此确认呼叫后即可显示最新读数。

[下载智能农场项目 · 固件、ESPHome 源码和 USB 仪表板](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/X1-Smart-Farm.zip)

:::caution
这些固件镜像使用 **915 MHz** 进行经授权的实验室测试。使用前，请确认您已获准使用该频率、带宽、功率和传输间隔。这是一个供一名工作人员使用的直接 LoRa 通信原型。它不提供身份验证、送达保证或持久化报警存储。切勿依赖它进行紧急响应。烧录会替换现有应用，包括 Meshtastic。
:::

### 组装三个节点

![土壤节点、监测器和工作人员无线设备的角色](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Nodes.png)

| 角色 | 硬件 | `firmware/` 中的文件 |
| --- | --- | --- |
| 土壤传感器 | [搭配 Wio-SX1262 的 XIAO ESP32S3](https://wiki.seeedstudio.com/cn/wio_sx1262_with_xiao_esp32s3_kit/)、<br/>[XIAO 扩展板](https://wiki.seeedstudio.com/cn/Seeeduino-XIAO-Expansion-Board/) <br/>[Grove 土壤湿度传感器](https://www.seeedstudio.com/Grove-Moisture-Sensor.html) | `XIAO-Farm.factory.bin` |
| 监测器 | 放在桌上的 SenseCAP MeshTracker X1 | `X1-monitor.uf2` |
| 工作人员设备 | 在田间随身携带的 SenseCAP MeshTracker X1 | `X1-worker.uf2` |

![硬件安装](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/20261216-141052.jpg)

1. 将 Grove 土壤湿度传感器探头连接到模拟 **A0/D0** Grove 接口。 
2. 按住 XIAO 上的 BOOT 按钮，同时连接 USB，然后松开按钮。在 [Espressif 网页烧录工具](https://espressif.github.io/esptool-js/)中连接 XIAO，在 **0x0** 地址选择唯一的出厂镜像，烧录后重置开发板。
3. 每次连接一台 X1。在桌面版 Chrome 或 Edge 中打开解压后的 `Farm.html`，点击 **X1 • Enter DFU** 并选择其串口。将对应的 UF2 文件复制到 **X1** 驱动器。每台设备重启后为其贴上标签。如果驱动器未出现，请重复第 4 节中的 1200 波特率操作。

<details>
<summary>OLED 和无线模块为何能够同时运行</summary>

OLED 在 D4/D5（GPIO5/6）上使用 I²C，地址为 0x3C。扩展板按钮使用 D1（GPIO2）。无线模块在 GPIO7/8/9 上使用 SPI，并通过底部连接器连接片选、复位、忙碌、DIO1 和接收使能引脚（GPIO41/42/40/39/38）。传感器节点只发送数据。GPIO3 使 SD 卡保持未选中状态。如果 Wio-SX1262 的引脚布局不同，则需要检查接线和配置。

</details>

### 使用两份土壤样本进行校准

![干土长按 USER 两秒，湿土长按五秒，短按发送](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Calibration.png)

使用**扩展板上的 USER 按钮**。操作在松开按钮时生效。开始时保持传输暂停。

| 步骤 | 操作 | OLED |
| --- | --- | --- |
| 干土参考值 | 将探头插入干土，等待约 5 秒直至电压稳定，然后长按 USER 2 秒 | DRY SAVED |
| 湿土参考值 | 使用浇水后沥干的土壤，插入相同深度。等待读数稳定，然后长按 5 秒 | WET SAVED |
| 开始 | 等待 3 秒以完成存储，然后短按 USER | TX 60s 和尝试次数计数器 |
| 暂停 | 再次短按 | PAUSED / TAP |

如果看到 **CHECK DRY/WET**，则湿土读数必须比干土读数至少高出 0.10 V。保存新的干土参考值会清除湿土参考值。该指数将两个电压值映射到 0–100%，其结果取决于土壤和插入深度。演示结束后请关闭探头电源，以减少电极腐蚀。校准数据在重启后仍会保留。传输启动时始终处于暂停状态。

### 跟踪数据包进入 ESPHome 的过程

比较 `sensor/soil.yaml` 和 `x1/packages/demo.yaml`。两个无线模块均使用 SF7、250 kHz 带宽、CRC 和 16 符号前导码。SX1262 写入扩展同步寄存器 `[0x14, 0x24]`。LR2021 接受对应的字节 `[0x12]`。传感器使用 −3 dBm，X1 使用 −9 dBm。这些是台架测试设置。

下面的 LR2021 回调将每一帧传递给 `x1/farm.h` 中的状态机。完整回调还会记录 RSSI 和 SNR，并触发工作人员设备的确认提示音。

```yaml
# Excerpt from the monitor configuration
lr2021:
  irq_pin: P1.01
  irq_dio: 8
  tcxo_delay: 100ms
  sync_value: [0x12]
  on_packet:
    then:
      - lambda: |-
          farm::state.rx(x.data(), x.size(), millis());
```

<details>
<summary>手动解码示例帧</summary>

`46 4D 01 25 01 00 00 00 01 3D` 表示样本 1 的读数为 61%。前四个字节标识协议、版本和组。第 5 个字节选择操作。第 6–9 个字节存放大端序的序列号或事件 ID。第 10 个字节在土壤数据包中存放指数，在呼叫数据包中为零。

| 操作 | 方向 | 含义 |
| --- | --- | --- |
| 01 | 传感器 → 监测器 | 新读数 |
| 02 | 工作人员设备 → 监测器 | 请求关注 |
| 03 | 监测器 → 工作人员设备 | 无线模块已收到请求 |
| 04 | 监测器 → 工作人员设备 | 有人按下了监测器按钮 |
| 05 | 工作人员设备 → 监测器 | 工作人员设备已收到确认 |

</details>

### 运行演示

![显示模拟湿度数据的农场监测仪表板](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-Dashboard.png)

打开 `Farm.html`，点击 **Connect monitor** 并选择监测器 X1。等待下一个数据包。页面显示最近 60 个样本，并可保存 USB 日志。三个设备也都可以在不使用该页面的情况下运行。

1. **给土壤浇水。** 首先观察 OLED 的变化。下次传输时，监测器在读数为 20–29% 时显示橙色，30–49% 时显示黄色，50–79% 时显示绿色，80–100% 时显示蓝色。紫色脉冲表示尚无读数或 180 秒内没有更新。
2. **将探头移至干土。** 低于 20% 时，监测器闪烁橙灯、播放下降音调并振动两次。读数达到 25% 时解除干燥状态，以防止在阈值附近反复报警。
3. **从田间发起呼叫。** 长按工作人员设备的按钮 2 秒后松开。橙色脉冲表示正在重试。蓝色脉冲表示监测器已收到呼叫。监测器闪烁红灯、反复振动，并使用 `output.zephyr_pwm.set_frequency` 交替播放 1 kHz 和 2 kHz 音调。
4. **在呼叫期间更换土壤样本。** 等待新的数据包，然后短按监测器按钮。监测器恢复显示最新的土壤状态。收到确认后，工作人员的 X1 会短暂亮起绿灯、振动并播放三个上升音符。

![呼叫和确认时工作端 LED 的预期闪烁顺序](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/Farm-SOS.png)

:::tip
如果在允许使用更短间隔的实验室中拍摄，请暂停传感器并按住 USER 按钮 8 秒，以每 5 秒发送一次。轻按停止，再次轻按即可恢复正常上报。OLED 计数器会记录发送尝试次数。请在监控端确认是否收到。
:::

<details>
<summary>如果监控端对呼叫没有反应怎么办？</summary>

脱离土壤节点，单独测试两台 X1。按住工作端按钮 2–3 秒后松开。如果 LED 没有反应，请检查固件标签。如果它闪烁橙色，请将监控端连接到 `Farm.html`，查找以 `464D012502` 开头的接收帧。15 秒后保存日志。蓝色表示已收到无线电消息。等待绿色亮起，以确认工作端已收到手动确认。

</details>

## 技术支持与产品讨论

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>


<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>

