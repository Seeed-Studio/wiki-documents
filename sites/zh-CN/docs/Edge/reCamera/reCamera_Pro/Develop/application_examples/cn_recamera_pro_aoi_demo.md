---
description: 使用 reCamera Pro 和 XIAO ESP32-C5 构建桌面 AOI（自动光学检测）工作站，具备设备端 34 类 PCB 元件检测、舵机驱动的四工位转盘和显示通过/失败结果的 WS2812B LED 灯环。
title: AOI 演示 - 四工位 PCB 元件检测
keywords:
  - reCamera
  - reCamera Pro
  - AOI
  - 自动光学检测
  - PCB 检测
  - XIAO ESP32-C5
  - RKNN
  - 边缘 AI
image: https://files.seeedstudio.com/wiki/reCamera-Pro/getting_started/reCamera_Pro_LOG.png
slug: /recamera_pro_aoi_demo
sku: 10003420
sidebar_position: 3
last_update:
  date: 12/28/2026
  author: Rick
url: https://wiki.seeedstudio.com/cn/recamera_pro_aoi_demo/
createdAt: '2026-11-13'
updatedAt: '2026-12-03'
---

# AOI 演示：四工位 PCB 元件检测

:::warning 演示范围——请先阅读
**reCamera Pro 完全能够胜任实际的 AOI 检测。** 要获得良好的效果，需要使用您自己的 PCB 图像对检测器进行微调，或训练专用的 PCB 模型，并配合受控照明和夹具。本演示有意采用**未经微调的通用模型**，因此这里展示的是开箱即用的工作流程，**而非硬件最终能够达到的检测精度**。

本项目**演示端到端流程**，**并非严谨的生产级 AOI（自动光学检测）方法**。由于设备端检测器是**未经针对这些特定 PCB 微调的通用元件模型**，有时会出现：

- **缺失元件的“幽灵框”与实际元件位置不对齐**；
- **误检**——完整电路板被判定为失败，或真正缺失的元件被漏检。

检测质量还取决于照明、电路板摆放位置和标准模板。生产级 AOI 系统需要针对任务训练或调优的模型、受控照明和夹具，以及经过验证的判定规则。请仅将此处展示的所有内容视为可行性演示。
:::

本项目将 [reCamera Pro](/cn/recamera_pro)（RV1126B）变成桌面**自动光学检测（AOI）**工作站：舵机驱动的四工位转盘将 PCB 送至摄像头下方，设备端 34 类元件检测器通过 NPU 检测每块电路板，规则引擎则通过 WS2812B LED 灯环显示**通过（绿色）/失败（红色）**。除了简单计数，演示还能定位每块电路板上**缺失的具体元件**，并可在选配的 MIPI 显示屏上用红色虚线“幽灵框”标注。所有内容——摄像头应用、RKNN 模型、MCU 固件、电路板脚本、接线和物料清单——均在 **[xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)** 仓库中开源。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_14.gif" alt="Desktop AOI station in action" /></div>

:::tip 源代码
复现本项目所需的一切——摄像头应用和 RKNN 模型、XIAO 固件、电路板脚本（包括**中英文双语舵机校准网页界面**）、接线图和完整物料清单——均在 **[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)** 开源。
:::

## 简介

按照本教程，您将构建一个完全独立的检测闭环，**全部在边缘端运行**——演示部署完成后，无需电脑或云端：

- **视觉**：原生 reCamera Pro 应用（`aoi-pcb-detect`）在 RV1126B NPU 上以约 4–5 帧/秒的速度运行 YOLOv8n RKNN 模型（34 类电子元件，FP16），并通过本地 WebSocket（`ws://127.0.0.1:8124`）发布每帧的检测框。
- **运动与判定**：Seeed **XIAO ESP32-C5**（MicroPython）通过 UART 接收来自摄像头的 ASCII 命令，驱动 **DS3218** 舵机转盘在 4 个 PCB 工位之间转动，并通过 **WS2812B 16 灯 LED 灯环**显示检测结果。
- **缺失元件检测**：摄像头上的“调度”脚本对检测框进行采样，将其与从完整参考 PCB 一次性采集的**标准模板**进行匹配，并将缺失元件列表写入 `/userdata/aoi-missing.json`。
- **演示循环**（每轮依次经过工位 1→4，采用 M8b 快速配置）：转动舵机 → 短暂停顿 0.5 秒 → 对检测框采样 5 秒 → 模板匹配（ROI 过滤 + 平移对齐 + 共模过滤）→ 写入缺失列表 → LED 显示判定结果（通过为绿色常亮 / 失败为红色闪烁 3 次 / 无数据为琥珀色）→ 保持 3.5 秒 → 下一个工位。**每个工位约 10 秒，完整一轮约 44 秒**——参见[调度程序与时序](#调度程序与时序-M8b)。

```
┌──────────────────────────────────────────────────────────────────┐
│                        reCamera Pro (RV1126B)                    │
│  aoi-pcb-detect app ── RKNN NPU inference ──► det boxes WS :8124   │
│                              ▲                                   │
│  aoi_conductor.py ── samples WS boxes, golden-template matching  │
│        │ SERVO <angle>                     LED ALL 0 200 0 / red │
│        ▼ UART4 (/dev/ttyS4, 115200 8N1)                          │
│  aoi_cal_server.py ── web UI :8899 for servo calibration         │
└────────┼─────────────────────────────────────────────────────────┘
         ▼ 3 wires (TX/RX/GND) via base board J7
┌─────────────────────────────┐
│  XIAO ESP32-C5 (main.py)    │──PWM──► DS3218 servo ──► 4-slot turntable
│  fw v0.3-c5, MicroPython    │──DIN──► WS2812B 16-LED ring (verdict)
└─────────────────────────────┘
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_10.jpg" alt="System architecture diagram of the AOI station" /></div>

整个搭建过程大约需要一个下午：只需使用杜邦线接线，无需焊接；摄像头端只需运行一个一键安装脚本。

## 硬件准备

本项目的核心是一台带底板的 **reCamera Pro**（RV1126B），以及一块作为转盘控制器的 **XIAO ESP32-C5**：

<div align="center">
<table align="center">
 <tr>
  <th>reCamera Pro</th>
  <th>Seeed Studio XIAO ESP32-C5</th>
 </tr>
 <tr>
  <td><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/a/gallery_img_1_1.png" style={{width:300, height:'auto'}}/></div></td>
  <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_ESP32C5/Getting_started/Seeed-Studio-XIAO-ESP32C5_Start.jpg" style={{width:300, height:'auto'}}/></div></td>
 </tr>
 <tr>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/reCamera-Pro-2GB.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即购买 🖱️</font></span></strong>
   </a>
  </div></td>
  <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
   <a class="get_one_now_item" href="https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C5-Pre-Soldered-p-6610.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}> 立即购买 🖱️</font></span></strong>
   </a>
  </div></td>
 </tr>
</table>
</div>

将下方物料清单中的部件组装完成后，工作站如下所示：reCamera Pro 安装在 2020 铝型材框架上，垂直朝下对准四槽舵机转盘，XIAO ESP32-C5 和 WS2812B 判定指示灯环则位于底座上。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_1.jpg" alt="Completed desktop AOI station: reCamera Pro over the 4-slot servo turntable, XIAO ESP32-C5 and WS2812B LED ring" /></div>

### 物料清单（BOM）

> 📷 **[图片 3] 占位符**——桌面上平铺所有物料清单部件的照片：reCamera Pro 和底板、XIAO ESP32-C5、DS3218 舵机、WS2812B 16 灯 LED 灯环、5 V/4 A 直流电源和直流电源插座、2020 铝型材（2×15 cm + 1×30 cm）和 9 cm 手柄、1/4" 转 M5 转接件、MX1.25 线缆、杜邦线、3D 打印四槽转盘、4 块 PCB 样板。每个部件均标有与表格对应的编号。

| 编号 | 部件 | 规格 | 数量 | 备注 |
|---|------|------|-----|-------|
| 1 | reCamera Pro | RV1126B、reCamera OS | 1 | 视觉处理和应用运行 |
| 2 | reCamera Pro 底板 | 带 J7 10 针 MX1.25 接口 | 1 | 提供 UART4 和电源 |
| 3 | Seeed XIAO ESP32-C5 | 支持 MicroPython 的开发板 | 1 | 转盘控制器 |
| 4 | DS3218 数字舵机 | 20 kg·cm，**270° 版本**，50 Hz PWM | 1 | 驱动转盘旋转 |
| 5 | WS2812B LED 灯环 | 16 个灯珠，5 V | 1 | 通过/失败判定指示灯 |
| 6 | 电源 | 5 V / 4 A 直流适配器 | 1 | 为舵机和 LED 灯环供电（不是 USB！） |
| 7 | MX1.25 线缆 | 10 针线缆或单根引线 | 1 | 引出 J7 接口 |
| 8 | 杜邦线 | 根据需要选择母头/公头 | 约 6 | XIAO ↔ J7 / 舵机 / LED |
| 9 | 舵机转盘（3D 打印） | Ø160 × 5 mm，PETG（也可使用 PLA） | 1 | 仓库中的 STL 文件：[`hardware/servo_disc_160mm_DS3218_v4.stl`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/hardware/servo_disc_160mm_DS3218_v4.stl)——层高 0.2 mm，3 层壁，**100% 填充**，无需支撑；使用 4 颗 **M3×5** 螺钉安装在 DS3218 25T 舵盘上 |
| 10 | PCB 测试样板 | 元件数量已知的电路板 | 4 | 1 块完整 + 3 块移除部分元件 |
| 11 | 2020 铝型材 | 15 cm | 2 | 框架立柱 |
| 12 | 2020 铝型材 | 30 cm | 1 | 框架底部横梁 |
| 13 | 2020 型材手柄 | 9 cm | 1 | 提手 |
| 14 | 直流电源插座 | 面板安装式，与电源插头匹配 | 1 | 5 V 输入接口 |
| 15 | 1/4"-20 转 M5 螺纹转接件 | 摄像头螺纹转接件 | 1 | 安装摄像头 |

软件版本已在仓库中固定：适用于 XIAO ESP32-C5 的 MicroPython **v1.29.0**（包含二进制文件）和 `components34.rknn` 模型（打包在摄像头应用压缩包中）。发布版本的校验和已在[仓库自述文件](https://github.com/xr686/recamera-pro-aoi-demo#release-checksums)中公布——如果想确认软件包完整无损，可在克隆后进行验证。

## 工作原理

系统分为三个层次，每层均可独立替换：

1. **检测层（摄像头应用）**。`aoi-pcb-detect` 应用采集图像帧，在 NPU 上运行 RKNN 模型，并通过 `ws://127.0.0.1:8124` 将每帧的检测结果作为 JSON 消息广播。每条消息的格式类似 `{"type":"results","frame":{"width":1280,"height":720},"results":[{"cls_name":"ic","box":[x1,y1,x2,y2]}, ...]}`，其中使用像素坐标。应用还会将每帧的计数写入日志（`/userdata/local/apps/aoi-pcb-detect/logs/app.log`），供调度程序在需要时作为仅计数的备用数据。
2. **判定层（调度程序）**。设备上的 `aoi_conductor.py` 驱动整个循环：通过 UART4 发送 `SERVO <angle>` 命令定位各工位，在固定时间窗口内对 WebSocket 数据采样，将检测框归一化为 0–1 坐标，过滤 ROI 外、尺寸过大或接触边缘的检测框，使用平移偏移量的中位数（上限为 0.15）将实时检测结果与标准模板对齐，检查每个模板框是否有对应的实时检测结果，剔除共模“缺失”框（即使在完整参考板上检测器也无法识别的弱特征元件），并将结果以原子方式写入 `/userdata/aoi-missing.json`。
3. **运动与指示层（XIAO 固件）**。MicroPython 固件（`main.py`，固件版本 v0.3-c5）通过 UART（以及 USB 串口）监听基于行的 ASCII 协议（`SERVO`、`GOTO`、`LED`、`STATUS` 等），为 DS3218 舵机生成 50 Hz PWM 信号并驱动 WS2812B 灯环。该层不维护检测状态——所有判定均在摄像头端完成。

**可选的第四层**是设备端 MIPI 显示界面（`aoi_display`），它会轮询 `aoi-missing.json`，并在缺失位置绘制红色虚线轮廓框。这是开发板端的定制功能，**不属于开源软件包**——参见[可选：MIPI 显示屏](#可选-MIPI-显示屏-开发板端界面)。

### 前提条件

- 一台带底板的 **reCamera Pro**，运行 reCamera OS，且可从电脑通过 SSH 访问（参见[终端、SSH 和调试 UART](/cn/recamera_pro_terminal/)）。你需要开发板的 IP 地址和 root 密码。
- 一台配备 **Python 3.8+**、`pip` 和 SSH/SCP 客户端的电脑（Linux/macOS/Windows）。`install.py` 还需要 `paramiko`；XIAO 烧录脚本需要 `esptool` 和 `mpremote`（由 `prep.sh` 安装）。
- 上方[物料清单](#硬件准备)中列出的部件，包括用于舵机和 LED 灯环的 **5 V / 4 A 电源**。
- 4 块 PCB 测试样板：一块**完好的参考板**（工位 1）和三块移除了部分元件的板（工位 2–4）。使用相同布局的板效果最佳——所有工位共用同一个标准模板。
- 一个 3D 打印转盘，安装在 DS3218 舵机摇臂上，使每块 PCB 平放在镜头下方——最终版 STL（v4，Ø160 × 5 mm）位于仓库的 [`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware) 目录中（建议使用 PETG，100% 填充；使用 **M3×5** 螺钉固定——M3×8 会碰到舵机外壳）。
## 接线

reCamera Pro 与 XIAO 之间只连接**三根信号线**（TX、RX、GND）。舵机和 LED 灯环由外部 5 V 电源供电，绝不能由 XIAO 或相机供电。

### reCamera Pro 底板 J7（10 针，MX1.25）

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_9.jpg" alt="reCamera Pro base board J7 10-pin MX1.25 header close-up" /></div>

| 引脚 | 功能 | 备注 |
|-----|----------|------|
| 1–4 | CAN0_RXD / CAN0_TXD / CAN1_RXD / CAN1_TXD（M0） | 本演示中未使用 |
| 5 | UART4_TX（GPIO5_A2） | 开发板 → XIAO（RX 端） |
| 6 | UART4_RX（GPIO5_A3） | 开发板 ← XIAO（TX 端） |
| 7–8 | 12–24 V 电源（12to24V_IO1 / IO2） | ⚠️ **高电压——绝不能将这些引脚连接到 XIAO** |
| 9 | GND | 共地 |
| 10 | DC_IN（开发板直流输入电源轨，配有 1.5 A 保险丝） | ⚠️ 电源轨——**不要连接到 XIAO** |

:::danger
J7 的 **7 和 8 号引脚带有 12–24 V 电压**，**10 号引脚是开发板直流输入电源轨**（位于 1.5 A 保险丝之后）。插入任何连接线之前，请仔细核对引脚定义——将其中任何一个引脚连接到 XIAO 都会损坏 XIAO。J7 排针**没有 3.3 V/5 V 电源引脚**，因此必须通过 USB-C 端口单独为 XIAO 供电。
:::

在开发板端，UART4 显示为 `/dev/ttyS4`（115200 8N1，原始模式）。

### XIAO ESP32-C5 端

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_4.jpg" alt="XIAO ESP32-C5 pin wiring close-up" /></div>

| XIAO 引脚 | GPIO | 功能 | 连接至 |
|----------|------|----------|-----------|
| D7 | GPIO12 | UART 接收 | J7 5 号引脚（UART4_TX） |
| D6 | GPIO11 | UART 发送 | J7 6 号引脚（UART4_RX） |
| D0 | GPIO1 | 舵机 PWM（50 Hz） | DS3218 信号线（橙色） |
| D1 | GPIO0 | WS2812 数据输入 | LED 灯环 DIN |
| 5V | — | 舵机 + LED 电源 | 外部 5 V 4 A 电源（+） |
| GND | — | 共地 | 外部电源（−）**和** J7 9 号引脚 |

:::caution
ESP32-C5 **没有 UART2**（与经典 ESP32 不同）。固件使用重映射到 **GPIO11（TX）/ GPIO12（RX）** 的 UART0/UART1。请使用外部 5 V 4 A 电源为舵机和 LED 灯环供电，不要使用 XIAO 的 USB/3V3 电源轨——舵机堵转电流会导致 MCU 欠压。
:::

### 连接汇总

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_5.jpg" alt="DC 5V power input wiring close-up" /></div>

```
reCamera Pro J7 pin5 (UART4_TX) ──► XIAO D7 (GPIO12 RX)
reCamera Pro J7 pin6 (UART4_RX) ◄── XIAO D6 (GPIO11 TX)
reCamera Pro J7 pin9 (GND)      ─── XIAO GND ─── PSU GND   (three-way common ground)
XIAO 5V                         ─── PSU 5V (+)
DS3218: orange=D0(GPIO1), red=PSU 5V, brown=PSU GND
WS2812B ring: DIN=D1(GPIO0), VCC=PSU 5V, GND=PSU GND
```

波特率为 **115200，8N1**，无流控，使用基于行的 ASCII 协议。接线参考照片位于 [`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md)。

:::tip 上电前检查
1. J7 的 7/8 号引脚（12–24 V）**未**连接到 XIAO 端的任何部件。
2. 电源（−）、XIAO GND 和 J7 9 号引脚全部连接在一起——未共地是舵机抖动的首要原因（参见故障排除）。
3. XIAO 有独立的 USB-C 电源；舵机和 LED 灯环由电源提供 5 V，而不是由 XIAO 供电。
:::
## 烧录 XIAO ESP32-C5 固件

:::danger 变砖警告
ESP32-C5 引导加载程序的偏移地址为 **`0x2000`**。将 MicroPython 二进制文件烧录到 `0x0` 或 `0x1000`（经典 ESP32 的偏移地址）会覆盖引导/分区区域，导致开发板看起来无法启动。提供的 `flash.sh` 已使用正确的偏移地址——如果使用 esptool 手动烧录，请仔细核对。
:::

通过 USB-C 将 XIAO 连接到电脑后，在电脑上执行：

```bash
git clone https://github.com/xr686/recamera-pro-aoi-demo.git
cd recamera-pro-aoi-demo/xiao-firmware
./prep.sh                       # once per host PC: installs esptool/mpremote/pyserial
PORT=/dev/ttyACM0 ./flash.sh    # Linux; macOS: /dev/cu.usbmodem*, Windows: COMx
python3 verify.py               # optional: full USB-serial command self-test
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_11.jpg" alt="Terminal output of a successful XIAO flash.sh run" /></div>

`flash.sh` 按顺序执行四项操作：

1. **擦除闪存**（`esptool --chip esp32c5 erase_flash`）。
2. 使用 `--flash_mode dio --flash_freq 80m --flash_size 8MB`，将随附的 `SEEED_XIAO_ESP32C5-v1.29.0.bin` 中的 **MicroPython v1.29.0 写入**偏移地址 **`0x2000`**。
3. 通过 `mpremote` 将**固件** `main.py`（固件 v0.3-c5）上传到 MicroPython 文件系统。
4. **重置开发板**，使 `main.py` 立即运行。

如果找不到串口或串口不可写：在 Linux 上将当前用户添加到 `dialout` 组（`sudo usermod -aG dialout $USER`，然后重新登录）。如果完全检测不到开发板，请进入下载模式：按住 **BOOT**，轻按 **RESET**，松开 BOOT，然后重新运行 `flash.sh`。

**上电自检**：每次启动时，固件会将舵机转到 90°，让 LED 灯环显示一轮彩虹效果，熄灭 LED，然后输出 `AOI-TEST-FW v0.3 XIAO-ESP32C5 READY (type HELP)`——上电时看到彩虹效果表示舵机、LED 和固件均正常。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_6.jpg" alt="WS2812B LED ring rainbow self-test at XIAO power-on" /></div>

:::note 手动烧录（高级）
如果你更喜欢直接使用 esptool 命令，`flash.sh` 使用的完整命令如下：

```bash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 erase_flash
esptool --chip esp32c5 --port /dev/ttyACM0 --baud 460800 \
  --before default_reset --after hard_reset \
  write_flash -z --flash_mode dio --flash_freq 80m --flash_size 8MB \
  0x2000 SEEED_XIAO_ESP32C5-v1.29.0.bin
mpremote connect /dev/ttyACM0 fs cp main.py :main.py
mpremote connect /dev/ttyACM0 reset
```

芯片（`esp32c5`）、偏移地址（`0x2000`）和闪存参数必须与示例完全一致——照搬经典 ESP32 或 ESP32-S3 教程中的设置，是手动烧录后开发板“变砖”的常见原因。
:::

## 安装相机应用

检测模型和应用以**单个软件包**（`camera-app/aoi-pcb-detect.tar.gz`，5.4 MB）提供：包含应用代码、清单、完整性锁定文件**以及** RKNN 模型（`components34.rknn`，YOLOv8n，34 个类别，FP16，目标平台 `rv1126b`）。无需单独下载或转换模型。

### 一键安装（推荐）

在能够通过 SSH 访问开发板的电脑上执行：

```bash
cd recamera-pro-aoi-demo/camera-app
pip install paramiko
export BOARD_PASS='<your board root secret>'
python3 install.py --host <BOARD_IP>
```

`install.py` 一次运行即可完成所有操作：

1. **绕过签名验证（仅限开发）**——将 `APPMGR_REQUIRE_SIGNATURE=0` 持久写入 `/etc/profile.d/RkEnv.sh`，并使用该环境变量重启 `appmgr`（会先备份原文件）。如果开发板已接受未签名的软件包，可使用 `--no-fix-sig` 跳过此步骤。
2. 通过 SFTP 将软件包上传到 `/userdata/appstage/`。
3. 调用本地 appMgr API：`upload` → `install` → `switch`（激活）。
4. 验证最多持续 150 秒：应用出现在 `running_apps` 中，**并且**在 `/userdata/local/apps/aoi-pcb-detect/logs/app.log` 中生成 `frame#` 推理日志行。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_12.jpg" alt="Terminal output of a successful install.py one-click installation" /></div>

完成后，你应该能在开发板的 Web 界面中看到实时检测画面（App Center → **AOI PCB Detect**），对 34 类元件的推理速度约为 4–5 帧/秒。

> 📷 **[图片 10] 占位符**——reCamera Pro Web 界面 App Center 中运行 AOI PCB Detect 应用的截图：实时视频中的 PCB 元件上显示彩色检测框和类别标签，并可见帧率指示。

实用的 `install.py` 选项：`--user`（SSH 用户，默认为 `root`）、`--tar`（其他软件包的路径）、`--no-fix-sig`（跳过签名验证绕过）、`--timeout`（SSH 连接超时时间）。密码**仅**从 `BOARD_PASS` 环境变量读取，绝不会通过命令行传递。

### 手动安装（备选方案）

如果无法运行 `install.py`（例如电脑上没有 Python），可以通过开发板的 Web 界面安装软件包：

1. 通过 SSH 登录开发板，执行与安装程序相同的开发者签名验证绕过操作：将 `export APPMGR_REQUIRE_SIGNATURE=0` 添加到 `/etc/profile.d/RkEnv.sh`（先备份该文件），然后重启 `appmgr` 以加载该环境变量。
2. 将 `camera-app/aoi-pcb-detect.tar.gz` 复制到开发板（例如使用 `scp` 复制到 `/userdata/appstage/`）。
3. 在开发板的 Web 界面中，打开 **App Center**，使用本地上传/安装流程安装软件包，然后激活（切换到）该应用。
4. 确认应用正在运行：`tail -f /userdata/local/apps/aoi-pcb-detect/logs/app.log` 应显示 `frame#` 推理日志行。

:::caution
`APPMGR_REQUIRE_SIGNATURE=0` 会禁用应用包签名验证，以便安装此未签名的演示包——**仅可在开发或演示设备上使用**，切勿用于出货产品。恢复方法：从 `/etc/profile.d/RkEnv.sh` 中删除 `export APPMGR_REQUIRE_SIGNATURE=0` 这一行（安装程序会自动创建 `.bak` 备份），然后重启。
:::

:::tip 进阶：使用自己的模型
该应用包中的模型由 [lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) v.5 使用 rknn-toolkit2 2.3.2 转换而来（`target_platform="rv1126b"`、FP16、无量化、均值 0 / 标准差 255）。如需重新训练或转换自己的检测模型，请参阅 [`model-conversion/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/model-conversion) 目录，其中包含导出和转换脚本以及完整的转换报告。有关通用转换流程，请参阅[使用 RKNN-Toolkit2 转换模型](/cn/recamera_pro_rknn_model_conversion/)。
:::
## 部署开发板脚本

演示脚本位于 [`board-scripts/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/board-scripts) 中。其中三个脚本在 **reCamera Pro 上**运行（reCamera OS，busybox 用户空间）；`calibration.html` 在**你的电脑上**运行，无需安装：

| 文件 | 安装位置 | 用途 |
|------|-----------|---------|
| `calibration.html` | （无需安装——在电脑上的 Chrome/Edge 中打开） | **免安装**舵机校准页面：通过 USB 使用 Web Serial 直接连接 XIAO，无需 Python |
| `aoi_cal_server.py` | `/userdata/aoi_cal_server.py` | 端口 **8899** 上的舵机校准网页界面（开发板端 UART 替代方案） |
| `aoi_conductor.py` | `/userdata/aoi_conductor.py` | 主演示循环（M8b）：旋转 → 采样 WS 检测结果 → 标准模板匹配 → 缺失元件列表 → LED 判定结果 |
| `aoi_conductor_legacy.py` | （仅供参考） | 原始的基于计数的控制程序（持续读取 `app.log`，使用精确的中位数计数规则），保留以供参考或回退 |
| `S98aoi_autostart` | `/etc/init.d/S98aoi_autostart`（chmod +x） | 开机自启动及 UART/GPIO 设置 |

从可通过 SSH 访问设备的电脑进行安装：

```bash
cd recamera-pro-aoi-demo/board-scripts
scp aoi_cal_server.py aoi_conductor.py root@<BOARD_IP>:/userdata/
scp S98aoi_autostart root@<BOARD_IP>:/etc/init.d/
ssh root@<BOARD_IP> 'chmod +x /etc/init.d/S98aoi_autostart && /etc/init.d/S98aoi_autostart start'
```

检测应用本身**不是**由这些脚本启动的——appmgr 的 `boot_restore` 会在每次开机时自动启动它（参见[开机自启动](#开机自启动)）。

## 校准

### 第 1 步——校准转盘角度

有两种校准方式，请选择更方便的一种：

**方案 A——免安装 HTML 页面（推荐）。** 从演示仓库下载 [`board-scripts/calibration.html`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/calibration.html)，然后**直接在桌面版 Chrome 或 Edge 中打开**——无需 Python，也无需在开发板上部署。使用 USB 线将 XIAO ESP32-C5 连接到电脑，点击 **🔌 Connect XIAO (USB)** 并选择其串口（波特率为 115200）。该页面使用浏览器的 Web Serial API 发送固件 USB 控制台已支持的命令。将每个工位逐一移动到镜头下方，记录其角度，然后点击 **💾 Export aoi-cal.json** 并将文件复制到摄像头开发板：

```bash
scp aoi-cal.json root@<BOARD_IP>:/userdata/aoi-cal.json
```

:::note
Web Serial 需要桌面版 Chrome/Edge（不支持 Firefox、Safari 和手机浏览器）。通过 USB 校准时，请先停止控制程序（`touch /tmp/aoi_conductor.stop`），以免开发板的 UART 连接与 USB 命令争抢舵机控制权；完成后再重新启动。
:::

**方案 B——开发板端网页界面（:8899）。** 在同一网络中的浏览器中打开 `http://<BOARD_IP>:8899/`——如果希望保持 XIAO 与底板的有线连接，并通过开发板的 UART 连接进行校准，请使用此方案。校准服务器仅通过 `/dev/ttyS4` 向 XIAO 转发白名单中的命令（`STATUS`、`HELP`、`SERVO 0-180`、`GOTO 0-3`），角度会自动持久保存到 `/userdata/aoi-cal.json`。

两个页面均支持**双语（英语 / 中文）**——默认显示英语，使用页面顶部的语言切换按钮可立即切换为中文（浏览器会记住你的选择）。

> 📷 **[图片 11] 占位符**——校准页面（calibration.html 或 :8899）的截图：带有 ±1°/±5° 微调按钮的舵机滑块、四个工位的记录按钮（“记录当前角度”）以及当前角度读数。

1. 使用滑块微调舵机，直到**工位 1 的 PCB 插槽位于摄像头镜头正下方的中心位置**。
2. 点击工位 1 的**记录当前角度**。
3. 对工位 2、3 和 4 重复操作——每块 PCB 到达镜头下方时必须具有**相同的朝向和位置**，因为四个工位共用一个标准模板。
4. 角度最终保存在 `/userdata/aoi-cal.json` 中（方案 A 需导出并复制，方案 B 自动持久保存）：

```json
{"slots": {"1": 45, "2": 90, "3": 135, "4": 180}}
```

:::tip
校准角度是真实角度（0–270）；控制程序在发送前会将其转换为固件使用的 0–180 舵机单位。如果某块板停靠时偏离中心，请重新记录该工位的角度——不要通过软件补偿，否则共用模板会发生错位。
:::

### 第 2 步——采集标准模板

标准模板 `/userdata/aoi-template.json` 是一个元件框列表，从工位 1 镜头下方的**完好参考 PCB** 中**采样一次**得到。格式如下（归一化坐标范围为 0–1）：

```json
{"meta": {"station": 1, "note": "intact reference PCB"},
 "single": [{"cls_name": "ic", "x1": 0.12, "y1": 0.08, "x2": 0.18, "y2": 0.14}]}
```

要采集模板，请将工位 1 移至镜头下方（通过第 1 步中的校准界面），然后**在开发板上**收集应用通过 WebSocket 实时发布的检测结果。应用在 `ws://127.0.0.1:8124` 上发布 `{"type":"results","frame":{"width":W,"height":H},"results":[{"cls_name":...,"box":[x1,y1,x2,y2]},...]}` 消息；根据帧尺寸对每个框进行归一化。以下是一个精简的采集脚本（使用与控制程序相同的 Python 环境运行，该环境已安装 `websockets`）：

```python
import asyncio, json, websockets

async def main():
    boxes = {}
    async with websockets.connect("ws://127.0.0.1:8124",
                                  close_timeout=0.5) as ws:
        try:
            for _ in range(60):          # ~60 frames is plenty
                j = json.loads(await asyncio.wait_for(ws.recv(), 5))
                if j.get("type") != "results":
                    continue
                fr = j.get("frame") or {}
                fw, fh = fr.get("width", 1280), fr.get("height", 720)
                for it in j.get("results") or []:
                    b = it.get("box")
                    if not b or len(b) < 4:
                        continue
                    key = (it.get("cls_name"), round(b[0]/fw, 3),
                           round(b[1]/fh, 3))
                    boxes[key] = {"cls_name": it["cls_name"],
                                  "x1": b[0]/fw, "y1": b[1]/fh,
                                  "x2": b[2]/fw, "y2": b[3]/fh}
        finally:
            ws.transport.abort()         # kit WS server ignores close handshake
    tpl = {"meta": {"station": 1}, "single": list(boxes.values())}
    with open("/userdata/aoi-template.json", "w") as f:
        json.dump(tpl, f)
    print("template boxes:", len(tpl["single"]))

asyncio.run(main())
```

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_3.jpg" alt="Four PCBs arranged in a cross pattern on the servo turntable" /></div>

对跨帧的检测框进行去重（代码片段以类别和四舍五入后的左上角坐标作为键），并在与演示时**相同的光照条件**下采集——检测灵敏度会随环境光变化，采集时漏检的弱特征元件之后会成为共模“缺失”框。

为保持照明稳定，本方案在镜头旁增加了一盏**白色补光灯**。它为 PCB 提供均匀、中性的光照，使模板采集和实时演示时的检测分数保持一致，不受室内光照影响：

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_2.jpg" alt="Close-up of the white fill light mounted next to the reCamera Pro lens" /></div>

### 第 3 步——设置检测规则

`/userdata/aoi-rules.json` 为每个元件组保存单侧计数容差：

```json
{"single": {"ic": 26, "capacitor": 8}}
```

实时计数低于 `want − 1` 时判定为不合格；低阈值产生的额外“杂项”检测结果不会导致完好板被判为不合格。如果没有模板文件，控制程序会回退到基于 `app.log` 的旧版纯计数判定方式（各工位使用精确匹配规则，与 `aoi_conductor_legacy.py` 中相同）。

### 匹配原理（每个工位）

1. **ROI 过滤**——丢弃模板包络 ROI 之外的实时检测框、过大的框（归一化面积 > 0.06）以及接触帧边缘的框（< 0.01 或 > 0.99）。
2. **平移对齐**——根据实时检测框与模板框之间最近邻位移的中位数估算全局偏移量（上限为 0.15；样本过少时回退为零偏移），然后平移模板。
3. **存在性检查**——如果同一类别组的实时检测框在足够多的采样帧中命中某个模板框（中心距离 ≤ 0.5 × 模板对角线长度，或 IoU > 0.2），则该模板框被视为*存在*。
4. **共模过滤**——从工位 2–4 的结果中减去完好参考板上已“缺失”的框（从工位 1 缓存于 `/userdata/aoi-missing-st1.json`），因此检测器无法识别的弱特征元件不会被报告为已移除的元件。
5. **原子写入**——通过临时文件加重命名的方式将缺失列表写入 `/userdata/aoi-missing.json`，因此轮询该文件的显示界面不会读到写入了一半的 JSON。
## 可选：MIPI 显示屏（开发板端界面）

:::note 功能范围说明
参考构建中使用的设备端 MIPI 显示界面（`aoi_display`）是**板端定制功能，不属于开源软件包**。复现演示无需使用它——即使没有显示屏，LED 灯环判定结果和 `/userdata/aoi-missing.json` 也能正常工作。本节介绍其功能和公开数据接口，以便您在此基础上构建自己的界面。
:::

在参考构建中，一个小型原生界面显示在连接至 reCamera Pro 的 720×1280 MIPI DSI 面板上：

- 带检测框的实时摄像头画面；
- 在缺失元件位置绘制的**红色虚线轮廓框**，以及缺失元件列表和状态栏（注意：由于检测器是未经调优的通用模型，轮廓框可能偏离元件的实际位置——请参阅顶部的[演示范围警告](#AOI-演示-4-工位-PCB-元件检测)）；
- 每个工位的判定结果和状态信息。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_7.jpg" alt="Inspection screen showing a red FAIL verdict with the missing-parts list (Capacitor MISS / IC MISS)" /></div>

**公开数据接口**是控制程序在每个工位完成后写入的文件：

```json
{"station": 4, "ts": 1764000000000, "verdict": "FAIL",
 "missing": [{"cls_name": "ic", "x1": 0.31, "y1": 0.22, "x2": 0.36, "y2": 0.27}],
 "counts": {"ic": 9, "capacitor": 16}}
```

- `station` — 1–4，刚完成判定的工位；`ts` — 自 Unix 纪元起的毫秒数。
- `verdict` — 控制程序判定的 `PASS` / `FAIL` / `NODATA`。
- `missing` — 标准模板中存在但实时检测未发现的元件的归一化（0–1）边界框；坐标已完成平移对齐，因此界面可以直接将其绘制在视频帧上。
- `counts` — 该工位实时检测到的各组数量的中位数。

任何界面（LVGL、原生 DRM/KMS 应用，甚至由开发板提供的网页）都可以轮询此文件——文件以原子方式替换，因此使用普通读取循环是安全的。在参考构建中，显示界面由 `S99aoi_display` 初始化脚本在启动时运行（位于 `S98aoi_autostart` 之后），其启动程序会先验证 PID 对应的 `/proc/<pid>/cmdline`，再信任 PID 文件——有关这在 busybox 系统上为何重要，请参阅下方关于 PID 复用的问答。

## 控制程序与时序（M8b）

### 运行循环

安装应用、部署脚本、校准转盘并设置模板和规则后，启动循环（`/etc/init.d/S98aoi_autostart start` 或直接重启），然后观察 LED 灯环：

- **绿色常亮** — 通过。
- **红色闪烁 3 次** — 未通过。
- **琥珀色** — 检测应用未产生数据（检查应用日志）。

控制程序日志（`/userdata/aoi-conductor.log`）会记录每一轮的舵机移动、采样帧、对齐偏移、缺失数量和判定结果。使用 `touch /tmp/aoi_conductor.stop` 可正常停止。循环暂停时，如需手动判定单个工位：

```bash
python3 /userdata/aoi_conductor.py --once <1|2|3|4> [--rotate]
```

`--once` 不会修改停止标志，也不会启动循环；不使用 `--rotate` 时，它会判定当前位于摄像头下方的工位。

:::note 演示判定结果由脚本预设——以及如何切换到真实判定
在随附的演示配置中，LED 判定结果**为展示而由脚本预设**：工位 1 放置完整的参考 PCB（始终通过），工位 2–4 放置移除了元件的电路板（始终未通过）。这一行为由 `aoi_conductor.py` 顶部附近的两个标志硬编码控制：

```python
ST1_FORCE_PASS = True    # station 1 verdict hardwired PASS
ST234_FORCE_FAIL = True  # stations 2/3/4 hardwired FAIL
```

无论这些标志如何设置，**缺失元件标注始终通过模板匹配实时计算**——原始匹配结果仍会记录在日志中。要让匹配引擎决定判定结果（真实检测模式），请将 `/userdata/aoi_conductor.py` 中的两个标志都设为 `False`，然后重启控制程序（`/etc/init.d/S98aoi_autostart restart`）。在真实模式下，判定结果取决于模板匹配和单侧数量规则，因此如果光照降低了检测灵敏度，完整电路板也可能被判定为未通过（参阅下方的权衡说明）。
:::

### 检测节奏与性能

M8b 快速配置**仅更改参数**——匹配和判定代码与原始 30 秒窗口版本逐字节相同：

| 指标 | 原始配置 | M8b 快速配置 |
|--------|------------------|------------------|
| 每个工位 | 约 72–75 秒 | **约 10 秒**（实测 9.4–10.9 秒） |
| 完整一轮（4 个工位） | 约 295 秒 | **约 44 秒**（速度提升 6.7 倍） |
| 采样窗口 | 30 秒 | 5 秒（约 25 帧，帧率约 4–5 帧/秒） |
| 舵机稳定等待时间 | 3.5 秒 | 0.5 秒（未完全稳定） |

| 参数 | 原始值 | M8b | 说明 |
|-----------|----------|-----|------|
| `SAMPLE_S` | 30.0 | **5.0** | 如果帧数 < `MIN_FRAMES`，则增加一个重试窗口 |
| `MIN_FRAMES` | 5 | **3** | |
| `SETTLE_S` | 3.5 | **0.5** | 转盘可能仍在移动 |
| `HOLD_S` | 6.0 | **3.5** | 闪烁 1.05 秒 + 保持 3.5 秒 ≤ 5 秒 |
| 红灯亮起/熄灭时间 | 0.4 / 0.3 秒 | **0.2 / 0.15 秒** | ×3 |
| 主循环休眠时间 | 1.0 秒 | **0.3 秒** | |

所有参数都位于 `board-scripts/aoi_conductor.py` 顶部——编辑后重新使用 `scp` 传输并重启。

:::caution 已接受的权衡
较短的采样窗口以及在转盘完全稳定前采样，会导致*缺失元件数量*在各轮之间波动（例如，在参考配置中，工位 2/3/4 分别为 13–15 / 18–21 / 21–26）。脚本预设的演示判定结果不受影响；轮廓框标注仍是核心成果。如果需要稳定的数量，请将 `SAMPLE_S` 和 `SETTLE_S` 调高至接近原始值。
:::

### WebSocket 关闭握手修复（必需）

套件的 WS 服务器不会响应 RFC 6455 关闭握手，因此正常关闭 `websockets` 会阻塞整整 30 秒，直到超时——“5 秒”窗口实际上需要约 35 秒。随附的控制程序使用 `close_timeout=0.5` 建立连接，并在采样后立即调用 `ws.transport.abort()`（非正常断开；服务器将其视为普通掉线，已通过多次重连验证）。**如果修改采样代码，请保留此修复的两个部分**，否则每个工位的耗时会在不知不觉中增加 30 秒。上方的模板采集代码片段也包含相同的修复。
## 开机自动启动

`S98aoi_autostart`（安装在 `/etc/init.d/` 中，由 busybox init 在 `S94appmgr` 之后运行）依次执行以下操作：

1. 导出 **GPIO201**（外部 LED）并设为高电平。
2. 将 `/dev/ttyS4` 设置为 **115200 原始模式**（`stty`）。
3. 如果 `aoi_cal_server.py`（:8899）尚未运行，则启动它。
4. 如果 `aoi_conductor.py` 尚未运行，则启动它（启动日志：`/userdata/aoi-conductor-boot.log`）。

通过扫描 `/proc/*/cmdline` 检查是否“已运行”——busybox 的 `pgrep` 在 reCamera OS 上不可靠，单纯通过 PID 文件检查进程是否存活（`kill -0`）也不够，因为**重启后 PID 会被复用**（参阅问答）。使用以下命令管理：

```bash
/etc/init.d/S98aoi_autostart start|stop|restart
# logs: /userdata/aoi-autostart.log, /userdata/aoi_cal_server.log, /userdata/aoi-conductor-boot.log
```

检测应用本身由 appmgr 的 `boot_restore` 在每次开机时自动恢复——无需额外配置。如果使用可选的 MIPI 显示界面，请为其配置独立的 `S99aoi_display` 初始化脚本（启动顺序晚于 S98），并在处理 PID 文件时验证命令行。

## 验证演示

部署后请逐项完成以下检查；每一步都用于单独检查系统的一个层面。

1. **XIAO 自检**：将 XIAO 断电后重新上电 → 舵机转至 90° + 彩虹灯效运行一遍 + USB 串口显示 `AOI-TEST-FW v0.3 … READY` 启动信息。
2. **开发板串口节点**：在 reCamera Pro 上运行 `ls /dev/ttyS4` 和 `stty -F /dev/ttyS4 115200 raw`。
3. **UART 连通性测试**：运行 `echo STATUS > /dev/ttyS4` 并捕获回复（busybox 没有 `timeout`；在后台使用 `cat /dev/ttyS4 > /tmp/uart.log &`）——预期回复为 `OK angle=… leds=… uart=1 fw=v0.3-c5`。
4. **可见反馈**：发送 `LED ALL 255 0 0`（灯环变红）和 `GOTO 2`（舵机转至 120°）——如果硬件有反应，则开发板→XIAO 方向通信正常。
5. **应用推理**：`tail /userdata/local/apps/aoi-pcb-detect/logs/app.log` 显示 `frame#` 行；Web 界面的实时画面以约 4–5 帧/秒的速度绘制检测框。
6. **完整循环**：启动控制程序并观察完整一轮：4 个工位，每个约 10 秒，**总计约 44 秒**；使用随附的演示标志时，判定结果为绿色（工位 1）/红色闪烁 3 次（工位 2–4）。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_8.jpg" alt="Inspection screen showing a green PASS verdict with the LED ring lit green" /></div>

7. **缺失列表**：一轮结束后，`cat /userdata/aoi-missing.json` 显示最近一个工位的判定结果和缺失元件边界框；控制程序日志显示舵机移动、采样帧数（每个 5 秒窗口约 25 帧）、对齐偏移和各工位耗时。

<div align="center"><img width={800} src="https://files.seeedstudio.com/wiki/reCamera-Pro/Application/AOI/AOI_13.jpg" alt="Conductor log terminal covering one full inspection round" /></div>

### XIAO 命令协议参考（115200 8N1，每行一条命令）

| 命令 | 操作 | 回复 |
|---------|--------|-------|
| `HELP` | 列出命令 | 用法字符串 |
| `STATUS` | 报告状态 | `OK angle=<n> leds=<n> uart=<0\|1> fw=v0.3-c5` |
| `SERVO <0-180>` | 将舵机转至指定角度 | `OK SERVO <angle>` |
| `GOTO <0-3>` | 移动至指定工位（0=0°，1=60°，2=120°，3=180°） | `OK GOTO <i> angle=<n>` |
| `SWEEP` | 扫动演示 0→60→120→180→90 | `OK SWEEP done angle=<n>` |
| `LED <idx\|ALL> <r> <g> <b>` | 设置 LED 颜色（0-255） | `OK LED ...` |
| `RAINBOW [cycles]` | 彩虹灯效演示 | `OK RAINBOW` |
| `OFF` | 关闭所有 LED | `OK OFF` |
| `LEDCOUNT <n>` | 更改 LED 数量（默认 16） | `OK LEDCOUNT <n>` |

XIAO USB 串口控制台和连接 reCamera Pro 的 UART 链路**均**支持相同的协议。

## 故障排除

| 现象 | 原因 / 解决方法 |
|---------|-------------|
| 舵机抖动或左右来回摆动 | 缺少**共地**。舵机电源、XIAO 和 reCamera Pro 必须共地（三方连接：电源负极 ↔ XIAO GND ↔ J7 引脚 9）。修改固件前先修复接地问题。 |
| 开发板 TX 计数增加，但 RX 始终为 0 | XIAO 很可能**未供电**——J7 没有 3.3 V/5 V 引脚，因此信号线无法为其供电。为 XIAO 单独提供 USB-C 电源并按下复位键；此时应能在开发板的串口捕获输出中看到启动信息。 |
| 烧录时未检测到 XIAO | 进入下载模式：按住 **BOOT**，轻按 **RESET**，松开 BOOT，然后重新运行 `flash.sh`。在 Linux 上还需检查 dialout 组权限。 |
| 手动使用 esptool 烧录后 XIAO 无法工作 | 引导加载程序偏移量或闪存参数错误——ESP32-C5 要求使用 **0x2000** 和 `dio/80m/8MB`，而不是经典 ESP32/S3 的配置。使用提供的 `flash.sh` 重新烧录。 |
| 向 XIAO 输入命令时出现 `SyntaxError` | 您正在 MicroPython REPL（`>>>`）中输入——`main.py` 已中断。按 Ctrl-D 进行软复位，然后发送协议命令。 |
| LED 灯环的 16 个灯珠中只有 12 个亮起 | 固件的 `led_count` 默认值不匹配——发送 `LEDCOUNT 16`（在 v0.3-c5 中已是默认值）。 |
| 灯环呈琥珀色（无数据） | 检测应用未运行或未记录日志。检查 `/userdata/local/apps/aoi-pcb-detect/logs/app.log` 和 Web 界面中的应用状态。 |
| 安装在签名检查时失败 | `appmgr` 对未签名的软件包要求设置 `APPMGR_REQUIRE_SIGNATURE=0`；重新运行 `install.py` 时不要使用 `--no-fix-sig`，并注意 appmgr 不会自动重启——安装程序会为您重启它。 |
| 数量在规则阈值附近波动 | M8b 控制程序每个工位需要至少 3 帧；使用 5 秒窗口时，出现一定波动是正常的（参阅上方的权衡说明）。改善光照、保持 PCB 平放在卡槽中，或调高 `SAMPLE_S`/`SETTLE_S`。 |
| 尽管采样窗口为 5 秒，每个工位仍需约 35 秒 | 套件的 WS 服务器不会响应 WebSocket 关闭握手——正常关闭会阻塞整整 30 秒，直到超时。请保留控制程序中的 `close_timeout=0.5` 和采样后的 `ws.transport.abort()`。 |
| 在真实（非脚本预设）模式下，完整参考板被判定为未通过 | 检测灵敏度会随环境光变化——采集模板时可见的元件现在可能无法检测到（得分低于阈值）。在演示光照条件下重新采集模板，或改善并统一光照。 |
| 自动启动提示“已运行”，但重启后没有任何反应 | **PID 复用陷阱**：重启后，过期 PID 文件中的 PID 可能被其他进程占用，导致简单的 `kill -0` 检查错误通过。信任 PID 文件前，请验证 `/proc/<pid>/cmdline` 确实包含您的脚本名称；删除过期的 PID 文件并重启。 |
| 重启后 MIPI 显示屏保持黑屏，但其他功能正常 | 显示界面启动程序遇到了相同的 PID 复用陷阱：面板、背光和 DRM 均正常，但过期的 PID 文件“证明”界面进程正在运行，导致它从未启动。为启动程序添加命令行验证，清除过期的 PID 文件，然后重启界面服务。 |
## 常见问题

**问：舵机抖动或持续左右摆动。是固件损坏了吗？**

答：几乎不可能。这是**未共地**的表现。舵机电源、XIAO 和 reCamera Pro 必须共用 GND（电源负极 ↔ XIAO GND ↔ J7 引脚 9）。在调整任何软件之前，请先修正接线。

**问：开发板发送了命令，但 XIAO 始终没有回复（rx = 0）。首先该检查什么？**

答：检查 XIAO 是否**已供电**。J7 不提供 3.3 V/5 V 引脚，信号线无法为开发板供电。请为 XIAO 单独提供 USB-C 电源，按下复位键，然后查找启动提示 `AOI-TEST-FW v0.3 … READY`。

**问：我用 esptool 手动烧录固件后，XIAO 看起来没有反应。我把它变砖了吗？**

答：你可能使用了错误的烧录偏移地址或闪存参数。ESP32-C5 的引导加载程序偏移地址是 **`0x2000`**（不是经典 ESP32 使用的 `0x0`/`0x1000`），参数为 `--flash_mode dio --flash_freq 80m --flash_size 8MB`；从 ESP32-S3 教程复制的烧录方法并不适用。请使用提供的 `flash.sh` 重新烧录，该脚本使用正确的参数组合。

**问：LED 灯环显示琥珀色，而不是通过或失败。**

答：琥珀色表示协调程序**没有收到检测数据**。打开开发板 Web 界面中的 App Center，确认 `aoi-pcb-detect` 正在运行，然后检查 `/userdata/local/apps/aoi-pcb-detect/logs/app.log` 中是否有 `frame#` 行。

**问：演示程序总是判定工位 1 通过、工位 2–4 失败，即使我在工位 2 放入一块完好的电路板也是如此。匹配功能出问题了吗？**

答：没有，这是**预设展示模式**：`ST1_FORCE_PASS` / `ST234_FORCE_FAIL`（位于 `aoi_conductor.py` 顶部附近）固定了 LED 判定结果，而缺失元件标注始终实时计算。要运行基于模板的真实判定，请将两个标志都设为 `False` 并重启协调程序。参见[协调程序与时序](#协调程序与时序-M8b)。

**问：我可以使用自己训练的模型替代随附的 34 类检测模型吗？**

答：可以。仓库中的 `model-conversion/` 目录包含导出和转换脚本以及完整报告（rknn-toolkit2、`target_platform="rv1126b"`、FP16）。使用自己的数据集重新训练、转换，然后重新打包应用。

**问：保持启用 `APPMGR_REQUIRE_SIGNATURE=0` 安全吗？**

答：不安全，它会禁用应用签名验证，**仅适用于开发或演示设备**。要恢复验证，请从 `/etc/profile.d/RkEnv.sh` 中删除 `export APPMGR_REQUIRE_SIGNATURE=0` 这一行（系统会自动创建 `.bak` 备份），然后重启。

**问：我缩短了采样窗口，但每个工位仍然需要约 35 秒。为什么？**

答：这是 **WebSocket 关闭握手陷阱**。套件的 WS 服务器不会响应 RFC 6455 关闭握手，因此 `websockets` 的正常关闭会等待完整的 30 秒超时——“5 秒”的窗口实际上需要约 35 秒。随附的协调程序通过连接时设置 `close_timeout=0.5`，并在采样后立即调用 `ws.transport.abort()` 来解决此问题（这是非正常断开；服务器将其视为普通掉线，已通过多次重连验证）。如果修改采样代码，请保留这两部分修复，否则每个工位的耗时会在不知不觉中增加 30 秒。

**问：缺失元件数量在不同轮次之间会变化。检测功能出问题了吗？**

答：不一定。在 M8b 快速配置中，5 秒窗口在转盘完全稳定之前就已开始，因此平移估计值和报告的缺失框数量会波动（例如不同轮次分别为 13–15 个和 18–21 个）。演示判定结果是预设的，不受影响。要获得稳定的数量，请增大 `SAMPLE_S` 和 `SETTLE_S`；对于展示演示，这种波动是可以接受的权衡。

**问：在真实（非预设）模式下，我完好的参考电路板被判定为失败，并显示有几个元件“缺失”。**

答：这是检测灵敏度漂移，而不是模板或阈值错误：在不同环境光下，检测器对某些较难检测元件的评分会低于置信度阈值（即使阈值很低，它们也可能无法被检出）。这些元件在工位 1 被记录后，共模过滤器会在工位 2–4 中将其过滤。实用的解决方法包括：统一或改善照明，在演示所用的相同照明条件下重新采集标准模板，并保持 PCB 在卡槽中平整居中。

**问：重启后 MIPI 显示屏（或开发板上的其他服务）仍然黑屏，但面板、背光和 DRM 测试均正常。**

答：这是 busybox 系统中典型的 **PID 复用陷阱**：仅使用 `kill -0` 检查 PID 文件的启动程序在重启后可能被误导，因为另一个进程（在参考案例中是摄像头守护进程）可能继承了过期的 PID，导致启动程序认为界面“已经运行”而跳过启动。解决方法：验证 `/proc/<pid>/cmdline` 确实包含预期的程序名称，删除过期的 PID 文件，然后重新启动。切勿让 `stop` 脚本在未进行此检查的情况下仅凭 PID 文件终止进程——在参考构建中，这种错误曾终止错误的进程，必须完全重启才能恢复。

### 仍未解决？导出日志并联系技术支持

如果上述常见问题和故障排除部分无法解决你的问题，请收集演示日志并发送给 Seeed 技术支持，这是获得帮助的最快方式。

1. 在能够通过 SSH 连接开发板的电脑上运行以下命令（一次性复制粘贴整个代码块）：

```bash
ssh root@<BOARD_IP> '
  mkdir -p /tmp/aoi-logs
  cp /userdata/local/apps/aoi-pcb-detect/logs/app.log \
     /userdata/aoi-conductor.log \
     /userdata/aoi-conductor-boot.log \
     /userdata/aoi_cal_server.log \
     /userdata/aoi-autostart.log \
     /userdata/aoi-cal.json /userdata/aoi-rules.json \
     /userdata/aoi-template.json /userdata/aoi-missing.json \
     /tmp/aoi-logs/ 2>/dev/null
  dmesg > /tmp/aoi-logs/dmesg.log
  cd /tmp && tar czf aoi-logs.tar.gz aoi-logs/'
scp root@<BOARD_IP>:/tmp/aoi-logs.tar.gz .
```

2. 将下载的 `aoi-logs.tar.gz` 通过电子邮件发送至 **techsupport@seeed.io**，并附上：
   - 问题描述（你执行了什么操作、发生了什么、预期结果是什么）；
   - 硬件清单（reCamera Pro 固件版本——显示在 Web 界面的 System 页面上——XIAO 型号、舵机和 LED 灯环类型）；
   - 本教程中出现问题的步骤。

压缩包包含检测应用日志、协调程序日志、校准服务器日志、自动启动日志、内核消息（`dmesg`）以及校准、规则、模板和缺失列表 JSON 文件，涵盖技术支持定位问题所需的全部信息。

## 资源

- 完整源代码、脚本和文档：**[github.com/xr686/recamera-pro-aoi-demo](https://github.com/xr686/recamera-pro-aoi-demo)**
- 接线表和照片：[`docs/wiring.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/wiring.md) · 物料清单：[`docs/bom.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/docs/bom.md) · 转盘圆盘 STL 文件和打印说明：[`hardware/`](https://github.com/xr686/recamera-pro-aoi-demo/tree/main/hardware)
- 开发板脚本指南：[`board-scripts/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/board-scripts/README.md) · 固件指南：[`xiao-firmware/README.md`](https://github.com/xr686/recamera-pro-aoi-demo/blob/main/xiao-firmware/README.md)
- 相关 Wiki 页面：[通过 HTTP 或 UART 发送检测结果](/cn/recamera_pro_http_uart/) · [上传和配置 RKNN 模型](/cn/recamera_pro_rknn_upload/) · [终端、SSH 和调试 UART](/cn/recamera_pro_terminal/)
- 模型来源：[lukemitter7/Component-Detection](https://huggingface.co/datasets/lukemitter7/Component-Detection) 第 5 版 · 流程灵感来源：[MukeshSankhla/Edge-Ai-Vision-Inspection](https://github.com/MukeshSankhla/Edge-Ai-Vision-Inspection)

## 技术支持与产品讨论

感谢你选择我们的产品！我们致力于为你提供各种支持，确保你使用我们的产品时拥有尽可能顺畅的体验。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
