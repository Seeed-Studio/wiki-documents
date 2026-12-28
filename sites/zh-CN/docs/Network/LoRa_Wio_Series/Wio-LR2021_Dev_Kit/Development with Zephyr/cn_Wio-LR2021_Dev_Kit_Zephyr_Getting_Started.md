---
description: 为 Wio-LR2021 Dev Kit 设置 Zephyr 工作区，安装 SDK，并构建、烧录和运行第一个示例。
title: 在 Wio-LR2021 Dev Kit 上使用 Zephyr 进行开发
keywords:
  - Wio-LR2021
  - Zephyr
  - ESP32-S3
  - LR2021
  - west
  - 工具链
  - LoRaWAN
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_getting_started
sku: 100038329
type: project
sidebar_position: 1
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/cn/wio_lr2021_dev_kit_zephyr_getting_started
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 在 Wio-LR2021 Dev Kit 上使用 Zephyr 进行开发

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/Zephyr_color-13.png" style={{width:400, height:'auto'}}/>
</div>

## 简介

Wio-LR2021 Dev Kit 将 **ESP32-S3** 与 **Semtech LR2021** 亚 GHz 收发器相结合。该开发板的 Zephyr 仓库将这些硬件封装到一个标准的 west 工作区中：包含一个树外 `BOARD` 定义、一个用于摄像头和音频扩展板的 `SHIELD`，以及多个可供构建、烧录和验证的示例应用。

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>从 GitHub 下载</font></span></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

<br />

你无需具备 Zephyr 使用经验，但应熟悉 C 语言、命令行和免焊接开发套件。本页面将指导你从空文件夹开始，直至开发板成功启动。示例的说明请参阅以下两篇配套文档：

- [Zephyr 外设示例](/cn/wio_lr2021_dev_kit_zephyr_peripheral_samples)：开发板自检、OLED 和 LVGL、Grove 传感器、摄像头查看器。
- [Zephyr 无线电示例](/cn/wio_lr2021_dev_kit_zephyr_radio_samples)：LR2021 移植测试、FLRC 链路测试、LoRaWAN 上行。

:::note
这里使用的全部是原版上游 Zephyr：没有厂商分支，也没有隐藏的 SDK。开发板支持采用标准的树外开发板方式，示例也都是标准的 Zephyr 应用。
:::

## 准备工作

| 项目 | 说明 |
| --- | --- |
| Wio-LR2021 Dev Kit | 带有 LR2021 收发器的 ESP32-S3 主板 |
| USB-C 数据线 | 必须支持数据传输，不能仅支持供电 |
| 亚 GHz 天线 | 拧到 `SUB-1G` 接口上；运行任何无线电示例前都要安装 |
| Media Hat（可选） | 仅媒体示例需要 |
| Grove SHT40（可选） | 仅 Grove 示例需要 |
| LoRaWAN 网关（可选） | 仅上行示例需要 |

软件方面，你需要 **Git**、**CMake**、**Ninja**、**dtc**、**Python 3.10 或更高版本**以及约 5 GB 的磁盘空间。支持 macOS、Linux 和 WSL2。不支持原生 Windows，因为构建过程使用的主机工具需要 POSIX shell。

:::caution
LR2021 在未连接天线时发射信号可能会损坏。烧录或运行任何无线电示例之前，请将亚 GHz 天线拧到 `SUB-1G` 接口上，并在首次测试时让开发板远离网关天线。本教程不使用 `LR-2.4G` 接口，但在运行任何涉及 2.4 GHz 信道的应用之前，也应确保已为其连接相应的天线。
:::

## Zephyr 工作区简介

检出的代码构成一个采用 Zephyr 项目 *T2 星型拓扑*的 **west 工作区**：清单仓库 `wio-lr2021-dev-kit-zephyr/` 包含开发板定义、扩展板和示例，并描述其他各个仓库的来源及要检出的版本。

```text
wio-lr2021-workspace/             west workspace root
├── wio-lr2021-dev-kit-zephyr/    ★ manifest repository, the one you clone and edit
│   └── west.yml                  pins zephyr v4.4.0, usp_zephyr v1.0.0, usp v1.0.0
├── zephyr/                       ┐
├── usp_zephyr/                   ├ cloned by `west update` from those pins
├── modules/lib/usp/              ┘
└── modules/...                   other imported modules
```

`west init` 读取该清单，`west update` 则在其旁边克隆或检出每个固定版本的项目。你无需编辑这些上游代码树，也无需将它们复制到自己的仓库中。

| 项目 | 路径 | 版本 | 用途 |
| --- | --- | --- | --- |
| `zephyr` | `zephyr/` | v4.4.0 | RTOS、驱动程序、设备树、LVGL 和网络协议栈 |
| `usp_zephyr` | `usp_zephyr/` | v1.0.0 | 适用于 Zephyr 的 Semtech USP：LR2021 驱动程序、LoRa Basics Modem、RAC API、扩展板 |
| `usp` | `modules/lib/usp/` | v1.0.0 | 通过 `usp_zephyr` 使用的 LoRa Basics Modem 库 |
| `mcuboot` | `bootloader/mcuboot/` | 由 Zephyr 固定版本 | 引导加载程序源代码，这些示例不使用 |
| Espressif HAL | `modules/hal/` | 由 Zephyr 固定版本 | SoC 支持、Wi-Fi 和蓝牙二进制组件 |

清单仅导入此工作区所需的模块（`hal_espressif`、`hal_xtensa`、`mcuboot`、`mbedtls`、`tf-psa-crypto`、`tinycrypt`、`lvgl`、`hostap`、`lora-basics-modem`），因此代码树保持精简。如果需要其他模块，可以在 `west.yml` 中添加它们及其对应的仓库元数据：

```text
manifest:
  projects:
    - name: zephyr
      url: https://github.com/zephyrproject-rtos/zephyr
      revision: v4.4.0
      import:
        name-allowlist:
          - hal_espressif
          - hal_xtensa
          - mcuboot
          - mbedtls
          - tf-psa-crypto
          - tinycrypt
          - lvgl
          - hostap
          - lora-basics-modem
          ...     <--- Add the modules you need starting with '- '
```

执行 `west update` 后，文件夹结构如下：

```text
wio-lr2021-workspace/                  # west workspace root
├── .west/config                       # manifest path, Zephyr base, build options
├── .venv/                             # Python virtual environment (not in git)
├── wio-lr2021-dev-kit-zephyr/         # ★ the manifest repository you edit
│   ├── west.yml                       # workspace manifest
│   ├── boards/
│   │   ├── seeed/wio_lr2021_dev_kit/  # out-of-tree board definition
│   │   │   ├── board.yml
│   │   │   ├── wio_lr2021_dev_kit_procpu.dts
│   │   │   ├── wio_lr2021_dev_kit-pinctrl.dtsi
│   │   │   ├── wio_lr2021_dev_kit_procpu_defconfig
│   │   │   ├── wio_lr2021_dev_kit_appcpu.dts      # second core, peripherals stripped
│   │   │   ├── board.cmake                        # west flash via OpenOCD
│   │   │   └── support/openocd.cfg
│   │   └── shields/seeed_wio_lr2021_dev_kit_media_hat/
│   │       ├── shield.yml
│   │       └── seeed_wio_lr2021_dev_kit_media_hat.overlay
│   ├── wio_lr2021_dev_kit_test/       # board self-test
│   ├── wio_lr2021_dev_kit_display_test/
│   ├── wio_lr2021_dev_kit_grove_test/
│   ├── wio_lr2021_dev_kit_camera_test/
│   ├── wio_lr2021_dev_kit_RF_test/
│   ├── wio_lr2021_dev_kit_flrc_test/
│   └── wio_lr2021_dev_kit_lorawan_uplink/
├── zephyr/                            # Zephyr v4.4.0
├── bootloader/mcuboot/
├── modules/
│   ├── hal/{espressif,xtensa}/
│   ├── crypto/{mbedtls,tf-psa-crypto}/
│   └── lib/{gui/lvgl,hostap,lora-basics-modem,usp}/
└── usp_zephyr/                        # Semtech USP for Zephyr
```

每个应用文件夹的结构都相同：包含 `CMakeLists.txt`、`prj.conf`、`README.md`、`src/`，以及在需要添加设备树节点时使用的可选文件 `boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay`。

### 构建的组成方式

Zephyr 构建由四个独立层合并而成。了解每一层负责什么，可以在后续节省时间。

| 层 | 所在位置 | 提供的内容 |
| --- | --- | --- |
| 开发板 | `wio-lr2021-dev-kit-zephyr/boards/seeed/wio_lr2021_dev_kit/` | 引脚、总线、稳压器、别名、控制台和闪存布局 |
| 扩展板 | `wio-lr2021-dev-kit-zephyr/boards/shields/seeed_wio_lr2021_dev_kit_media_hat/` | 摄像头、音频和扩展板电源轨 |
| 应用设备树 | `<app>/boards/*.overlay` | 仅此示例需要的节点，例如 `i2c1` |
| 应用配置 | `<app>/prj.conf` 和 `<app>/Kconfig` | 指定要编译进应用的驱动程序和库 |

有两个细节容易被忽略：

- 该开发板是**树外开发板**（设备树尚未合并到 Zephyr 主线），因此每次构建都需要 `-DBOARD_ROOT=../`（相对于应用文件夹，指向 `wio-lr2021-dev-kit-zephyr/`）。如果没有它，CMake 会报告开发板不存在。
- 开发板目标有两个限定符。凡是涉及硬件的操作都应使用 `wio_lr2021_dev_kit/esp32s3/procpu`；`appcpu` 没有外设，仅用于第二个核心。

## 设置环境

### 安装构建所需的依赖

<Tabs>
<TabItem value="macos" label="macOS" default>

```bash
brew install cmake ninja dtc gperf python3 git
```

</TabItem>
<TabItem value="ubuntu" label="Ubuntu 22.04 及更高版本">

```bash
sudo apt update
sudo apt install --no-install-recommends git cmake ninja-build gperf \
  device-tree-compiler python3-dev python3-venv python3-pip wget xz-utils
```

</TabItem>
<TabItem value="windows" label="Windows">

安装带有 Ubuntu 24.04 的 WSL2，并在 WSL shell 中按照 Ubuntu 的步骤操作。Zephyr 不支持原生 Windows 构建。

</TabItem>
</Tabs>

### 克隆并初始化工作区

```bash
mkdir wio-lr2021-workspace
cd wio-lr2021-workspace
git clone github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr
```

工作区根目录仅包含克隆的仓库、模块和虚拟环境。接下来创建 Python 环境，因为 `west` 本身安装在该环境中：

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip west
```

然后让清单填充工作区的其余内容：

```bash
west init -l wio-lr2021-dev-kit-zephyr
west update
pip install -r zephyr/scripts/requirements.txt
```

`west init -l wio-lr2021-dev-kit-zephyr` 将克隆的仓库注册为其所在现有工作区的清单仓库，因此此步骤不需要 URL。随后，`west update` 会克隆 Zephyr v4.4.0、Semtech 模块和所有导入的模块，首次运行可能需要五到十分钟。

:::tip
在每个新 shell 中继续使用 `.venv/bin/west` 或重新激活 `.venv`。Espressif 构建系统会在 `PATH` 中查找 `esptool`，如果环境未激活，就会报错 `esptool>=5.0.2 not found in PATH` 并停止。
:::

### 安装 Zephyr SDK

SDK 提供 Xtensa 交叉编译器和主机工具。只安装 ESP32-S3 工具链，可将下载量从数 GB 降至数百 MB：

```bash
west sdk install -t xtensa-espressif_esp32s3_zephyr-elf
```

SDK 会安装到 `~/zephyr-sdk-<version>`，这是 Zephyr 默认查找的位置。如果将其安装在其他位置，请导出该路径，或在每次构建时传入该路径：

```bash
export ZEPHYR_SDK_INSTALL_DIR=/opt/zephyr-sdk-1.0.1
```

### 获取 Espressif Wi-Fi 二进制文件

摄像头示例会运行一个 Wi-Fi 接入点，而 Espressif 以预构建库的形式提供 Wi-Fi 固件：

```bash
west blobs fetch hal_espressif
```

:::note
其他示例不需要这些二进制文件。整个工作区只需获取一次。
:::

### 验证工作区

```bash
west topdir
west list
```

`west topdir` 输出工作区根目录，`west list` 输出每个项目及其修订版本。

## 构建、烧录并查看输出

所有示例的构建和烧录方式都相同。此示例从应用程序目录 `wio_lr2021_dev_kit_test` 构建开发板自检程序：

```bash
cd wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -d build_test -b wio_lr2021_dev_kit/esp32s3/procpu -- -DBOARD_ROOT=../
west flash
```

| 参数 | 用途 |
| --- | --- |
| `-p always` | 先清空构建文件夹，避免配置更改后残留过时的设备树 |
| `-d build_test` | 为每个示例保留单独的构建文件夹；不指定时，所有内容都会放入 `./build` |
| `-DBOARD_ROOT=../` | 告诉 CMake 外部开发板定义的位置，路径相对于应用程序文件夹 |
| `-b wio_lr2021_dev_kit/esp32s3/procpu` | 选择开发板和主核心 |

:::note
Semtech 的 `usp_zephyr` 模块自带 LR2021 的设备树，而此工作区有意禁用了该层。下一小节将解释原因。
:::

`west flash` 通过 ESP32-S3 的 USB-JTAG 接口使用 Espressif OpenOCD，因此无需按特定顺序操作按钮。控制台使用同一根 USB 线缆：以 **115200 波特率、8 个数据位、无校验、1 个停止位**打开端口。

```bash
# macOS
screen /dev/tty.usbmodem* 115200
# Linux
picocom -b 115200 /dev/ttyACM0
```

自检程序会为每项检查输出一行，最后输出汇总信息。正常的开发板输出如下：

```console
*** Booting Zephyr OS build v4.4.0 ***
[00:00:00.320,000] <inf> board_test: Wio-LR2021 Dev Kit board test
[00:00:00.321,000] <inf> board_test: --- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[00:00:00.322,000] <inf> board_test:   [PASS] I2C0 controller is ready
[00:00:00.331,000] <inf> board_test:   I2C scan found 2 device(s)
[00:00:00.332,000] <inf> board_test:     0x3d
[00:00:00.332,000] <inf> board_test:   [PASS] SH1106 OLED answers
...
[00:00:05.481,000] <inf> board_test: --- SPI2 bus and LR2021 transceiver ---
[00:00:05.492,000] <inf> board_test:   [PASS] GetVersion command completed
[00:00:05.492,000] <inf> board_test:   LR2021 firmware version: 1.24
[00:00:05.495,000] <inf> board_test: ================ TEST SUMMARY ================
[00:00:05.496,000] <inf> board_test:   I2C0 bus     : PASS
[00:00:05.496,000] <inf> board_test:   User LED     : PASS
[00:00:05.497,000] <inf> board_test:   Buttons      : PASS
[00:00:05.497,000] <inf> board_test:   SPI2 bus     : PASS
[00:00:05.498,000] <inf> board_test:   25 checks, 0 failed
```

:::caution
如果日志在 `Booting Zephyr` 后停止，说明固件正在运行，但控制台端口不正确。请先关闭其他串口终端：同一时间只有一个程序可以占用该端口。
:::

### 为什么禁用 Semtech 扩展板

`usp_zephyr` 模块是 Semtech 的上游集成模块，自带 LR2021 的设备树：`semtech_wio_lr2021` 扩展板在 XIAO SPI 接口上放置了一个 `lora@0` 节点，并设置了 `zephyr,lorawan-transceiver` 选定节点。该描述不适用于此开发板，因为收发器位于 `spi2` 上，具有独立的复位、忙碌和中断引脚，且开发板设备树自行定义了该节点。

因此，工作区通过两处上游版本中没有的本地修改，关闭了该模块的开发板和扩展板层：

| 修改 | 文件 | 效果 |
| --- | --- | --- |
| 注释掉 `board_root` | `usp_zephyr/zephyr/module.yml` | Zephyr 不再扫描该模块中的开发板或扩展板 |
| 将 `boards/` 重命名为 `boards.bak/` | `usp_zephyr/` | 扩展板和 XIAO nRF54L15 开发板不参与构建，但仍可查看 |

`dts_root: .` 有意保持启用：该模块仍提供开发板设备树所需的绑定（`semtech,lr2021`、`semtech,lr20xx-dios`），只是移除了扩展板 DTS 文件。

有两点影响值得注意：

- 只传入开发板目标。添加 `-DSHIELD=semtech_wio_lr2021` 会导致配置步骤报错 `Invalid SHIELD; see above.` 并停止，因为该扩展板已不再注册。
- `usp_zephyr/samples/usp/` 下的示例是为搭配该扩展板的 `xiao_nrf54l15` 编写的，因此其 README 中的命令不适用于此处。`wio-lr2021-dev-kit-zephyr/` 中的应用程序取代了这些示例，并自带设备树覆盖文件。

:::caution
重新获取或重置模块（执行 `west update`，或在 `usp_zephyr` 中重新执行 `git checkout`）会恢复这两个文件，因此重置后需要重新进行上述两处修改。
:::

## 应用程序概览

| 应用程序 | 验证内容 | 额外构建参数 |
| --- | --- | --- |
| `wio_lr2021_dev_kit_test` | 开发板初始调试：I2C、扩展器、OLED、LED、按钮、LR2021 版本 | 无 |
| `wio_lr2021_dev_kit_display_test` | SH1106 帧缓冲区、六种测试图案、LVGL 控件 | 无 |
| `wio_lr2021_dev_kit_grove_test` | Grove 电源轨、I2C1 扫描、SHT40 采样 | 无 |
| `wio_lr2021_dev_kit_camera_test` | GC2145 图像采集、Wi-Fi 接入点、浏览器查看器 | `-DSHIELD=seeed_wio_lr2021_dev_kit_media_hat` |
| `wio_lr2021_dev_kit_RF_test` | LR2021 SPI、IRQ、定时器、发送和接收路径 | 无 |
| `wio_lr2021_dev_kit_flrc_test` | 两块开发板之间的 FLRC 链路、PER 和 BER 模式 | 接收端使用 `-DEXTRA_CONF_FILE=rx.conf` |
| `wio_lr2021_dev_kit_lorawan_uplink` | 通过 LoRa Basics Modem 进行 OTAA 入网和周期性上行传输 | 凭据位于 `boards/user_keys.overlay.local` |

请按上述顺序运行。每个示例都会使开发板处于已知状态，而无线电示例假定总线和 IRQ 路径已通过自检验证。

## 故障排除

**问题 1：CMake 找不到开发板**

常见原因是缺少 `-DBOARD_ROOT` 或其位置不正确。该路径必须相对于**应用程序文件夹**，因此从 `wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test` 出发，`../` 指向包含 `boards/` 的 `wio-lr2021-dev-kit-zephyr/`。从其他目录运行构建或省略该参数会导致 `Board "wio_lr2021_dev_kit" not found` 错误。

**问题 2：构建因“esptool>=5.0.2 not found in PATH”错误而停止**

构建前请激活虚拟环境：

```bash
source .venv/bin/activate
```

该检查在 Espressif SoC 的 CMake 代码中运行，因此当 `esptool` 不在 `PATH` 中时，直接调用 `.venv/bin/west` 还不够。

**问题 3：“west update”因 git 错误而停止**

Semtech 项目使用 Git 子模块。请删除未完整获取的项目并重试：

```bash
rm -rf usp_zephyr modules/lib/usp
west update
```

如果失败是由网络超时引起的，请使用 `west update --narrow -o=--depth=1` 重试，以获取浅克隆。

**问题 4：“west flash”无法打开调试器**

检查 USB 线缆是否支持数据传输，然后手动将开发板置于下载模式：按住 **BOOT**，按下并松开 **RESET**，松开 **BOOT**，然后再次运行 `west flash`。在 Linux 上，如果只有 root 用户可以写入该端口，请为 ESP32-S3 USB-JTAG 设备添加 udev 规则。

**问题 5：控制台没有输出或输出乱码**

请确认三点：端口在 macOS 上匹配 `/dev/tty.usbmodem*`，或在 Linux 上匹配 `/dev/ttyACM*`；终端设置为 115200 波特率和 8N1；没有其他程序占用该端口。刚烧录完成的开发板会自行重启，因此请在 `west flash` 后重新打开终端。

**问题 6：Zephyr 报告未找到工具链**

SDK 不在 Zephyr 预期的位置。运行 `west sdk list` 查看已安装的 SDK，然后显式传入其位置：

```bash
west build ... -- -DBOARD_ROOT=../ -DZEPHYR_SDK_INSTALL_DIR=/path/to/zephyr-sdk-1.0.1
```

## 资源

- 🔗 [Wio-LR2021 Dev Kit 的 Zephyr 工作区](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)
- 🔗 [Zephyr 项目文档](https://docs.zephyrproject.org/latest/)
- 🔗 [Zephyr SDK 发布版本](https://github.com/zephyrproject-rtos/sdk-ng/releases)
- 🔗 [适用于 Zephyr 的 Semtech USP](https://github.com/Lora-net/usp_zephyr) 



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
