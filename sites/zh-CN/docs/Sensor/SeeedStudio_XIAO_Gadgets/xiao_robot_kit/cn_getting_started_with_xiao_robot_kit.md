---
description: XIAO Robot Kit 入门指南——逐步完成设置、按钮、IMU、舵机和编码电机示例。
title: XIAO Robot Kit 入门指南
keywords:
  - xiao robot kit
  - esp32s3
  - arduino
  - servo
  - encoder motor
  - imu
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_getting_started
sku: 100058302
sidebar_position: 1
type: gettingstarted
last_update:
  date: 11/17/2026
  author: Atul
createdAt: '2026-11-11'
updatedAt: '2026-11-17'
url: https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/
---

# XIAO Robot Kit 入门指南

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

## 介绍

XIAO Robot Kit 是一款围绕 **Seeed Studio XIAO ESP32-S3 Plus** 打造的模块化机器人开发套件。载板已经集成了一台小型移动机器人的电子部分：带 Wi-Fi 和 Bluetooth LE 的 ESP32-S3 控制器、两路带正交编码器的 N20 减速电机、四路舵机通道、一个 6 轴 IMU 和电池管理。套件中还包含两个 Feetech FT1190M 金属齿轮舵机，以及用于后续扩展的 Grove 接口。机身结构由你自行设计和打印——运动硬件已经全部集成在板子上。

### 规格参数

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>组件</th><th>规格</th><th>详细信息</th></tr>
  </thead>
  <tbody>
    <tr><td rowspan="22"><strong>XIAO Robot Board</strong></td><td>主控制器</td><td>Seeed Studio XIAO ESP32-S3 Plus</td></tr>
    <tr><td>处理器</td><td>ESP32-S3R8，Xtensa LX7 双核 32 位处理器，最高 240 MHz</td></tr>
    <tr><td>PSRAM</td><td>8 MB</td></tr>
    <tr><td>Flash</td><td>16 MB</td></tr>
    <tr><td>无线连接</td><td>2.4 GHz Wi-Fi（802.11 b/g/n），Bluetooth LE 5.0</td></tr>
    <tr><td>电机驱动</td><td>2 × GC9112 H 桥驱动器</td></tr>
    <tr><td>直流电机通道</td><td>2 × 独立 5V 直流电机通道</td></tr>
    <tr><td>电机接口</td><td>2 × 2 针标准直流电机端口<br />2 × 6 针编码电机端口</td></tr>
    <tr><td>编码器反馈</td><td>2 × 正交编码器接口（A/B，3.3V 逻辑）</td></tr>
    <tr><td>PWM 舵机接口</td><td>4 × PWM 舵机端口（5V 供电，3.3V 信号）</td></tr>
    <tr><td>板载 IMU</td><td>LSM6DS3TR-C 6 轴 IMU（3 轴加速度计 + 3 轴陀螺仪）</td></tr>
    <tr><td>Grove 扩展</td><td>2 × I²C<br />1 × UART<br />1 × RGB</td></tr>
    <tr><td>USB 接口</td><td>2 × USB-C（主板和 XIAO）</td></tr>
    <tr><td>电源输入</td><td>5V USB-C / 7.4V（2S）LiPo 电池</td></tr>
    <tr><td>电池连接器</td><td>JST-PH 2.0，2 针</td></tr>
    <tr><td>电池充电</td><td>通过主 USB-C 进行板载电池充电</td></tr>
    <tr><td>电源管理</td><td>集成 DC-DC 转换和电源来源管理</td></tr>
    <tr><td>电源开关</td><td>1 × 开/关滑动开关</td></tr>
    <tr><td>板载按键</td><td>1 × 用户按键<br />1 × 复位按键</td></tr>
    <tr><td>状态指示</td><td>1 × 电源 LED<br />1 × 充电 LED</td></tr>
    <tr><td>开发环境</td><td>Arduino / ESP-IDF</td></tr>
    <tr><td>尺寸</td><td>65 × 72 × 10 mm</td></tr>
    <tr><td rowspan="11"><strong>N20 编码电机</strong></td><td>电机类型</td><td>带正交编码器的有刷直流减速电机</td></tr>
    <tr><td>工作电压</td><td>2.5–5.5 V DC</td></tr>
    <tr><td>减速比</td><td>101:1</td></tr>
    <tr><td>空载转速</td><td>170 RPM ±10%</td></tr>
    <tr><td>空载电流</td><td>≤90 mA</td></tr>
    <tr><td>堵转扭矩</td><td>0.4 kgf·cm</td></tr>
    <tr><td>堵转电流</td><td>≤1.3 A</td></tr>
    <tr><td>起动电压</td><td>≤2.0 V</td></tr>
    <tr><td>输出轴</td><td>Ø3 mm D 形轴，长度 8 mm</td></tr>
    <tr><td>连接方式</td><td>6 针电机与编码器线束</td></tr>
    <tr><td>重量</td><td>约 14.8 g</td></tr>
    <tr><td rowspan="16"><strong>Feetech FT1190M 舵机</strong></td><td>型号</td><td>定制 FT1190M（FT-1190-C016）</td></tr>
    <tr><td>电机与齿轮</td><td>空心杯电机，金属齿轮</td></tr>
    <tr><td>输入电压</td><td>3.3–7.4 V DC</td></tr>
    <tr><td>控制方式</td><td>PWM</td></tr>
    <tr><td>脉宽范围</td><td>500–2500 μs</td></tr>
    <tr><td>中位脉宽</td><td>1500 μs</td></tr>
    <tr><td>堵转扭矩</td><td>2.8 kgf·cm @ 4.8V；3.5 kgf·cm @ 6V</td></tr>
    <tr><td>额定扭矩</td><td>0.9 kgf·cm @ 4.8V；1.15 kgf·cm @ 6V</td></tr>
    <tr><td>空载速度</td><td>0.125 s/60° @ 4.8V；0.10 s/60° @ 6V</td></tr>
    <tr><td>空载电流</td><td>≤150 mA @ 4.8V；≤170 mA @ 6V</td></tr>
    <tr><td>额定电流</td><td>250 mA @ 4.8V；300 mA @ 6V</td></tr>
    <tr><td>堵转电流</td><td>900 mA @ 4.8V；1100 mA @ 6V</td></tr>
    <tr><td>连接器</td><td>PHR-4P（Signal / NC / VCC / GND）</td></tr>
    <tr><td>线缆长度</td><td>150 ± 5 mm</td></tr>
    <tr><td>尺寸</td><td>23.2 × 12.1 × 25.25 mm</td></tr>
    <tr><td>重量</td><td>13 ± 2 g</td></tr>
    <tr><td rowspan="2"><strong>车轮</strong></td><td>驱动轮</td><td>Ø34 × 6.5 mm，3 mm D 形轴安装</td></tr>
    <tr><td>万向球</td><td>25 × 25 × 13 mm（长 × 宽 × 高），带钢球</td></tr>
  </tbody>
</table>

> **注意：** XIAO Robot Board 上的舵机端口提供 5V 供电。电机和舵机的性能会随供电电压和机械负载而变化。

### 特性

- **一体化机器人控制器**

- **带反馈地运动，自由地执行。**

- **感知更多，构建更多。**

- **以你的方式为机器人供电。**

- **为连接而生的设计**

- **从代码到运动**

<div style={{display:'flex', justifyContent:'space-between', alignItems:'center', width:'90%', marginLeft:'5%'}}>
  <div style={{flex:1}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/all_in_one_robot_controller.png" style={{width:'100%', height:'auto'}}/></div>
  <div style={{flex:1}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/one_kit_endless_creations.png" style={{width:'100%', height:'auto'}}/></div>
</div>

## 硬件概览

### XIAO Robot Board

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/XIAO_Robot_Board_Overview_all_annotated_261126.png" style={{width:700, height:'auto'}}/></div>

电机和舵机连接器、IMU、两个 USB-C 接口、电源开关以及电池连接器都位于这块板子上。后续章节会使用相同的命名。

:::tip
电机和舵机会消耗较大的电流。仅靠电脑的 USB 口可能功率不足，因此在示例 3 和示例 4 中，请通过**电池连接器**为套件供电。
:::

### 板载外设引脚映射

**XIAO ESP32-S3 Plus** 模组是套件的核心。下表将每个板载硬件功能映射到其专用引脚。

:::caution `Dxx` is a silkscreen marking, not a GPIO number
A `Dxx` marking is **not** a GPIO number. For example, `D11` maps to `GPIO38`.
:::

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>功能</th><th>引脚</th><th>GPIO</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td>SERVO3</td><td>D0</td><td>GPIO1</td><td>舵机 3</td></tr>
    <tr><td>M1 PWM1</td><td>D1</td><td>GPIO2</td><td>电机 1 驱动</td></tr>
    <tr><td>M1 PWM2</td><td>D2</td><td>GPIO3</td><td>电机 1 驱动</td></tr>
    <tr><td>M1 Encoder A</td><td>D3</td><td>GPIO4</td><td>电机 1 编码器 A</td></tr>
    <tr><td>I²C SDA</td><td>D4</td><td>GPIO5</td><td>板载 IMU</td></tr>
    <tr><td>I²C SCL</td><td>D5</td><td>GPIO6</td><td>板载 IMU</td></tr>
    <tr><td>UART TX</td><td>D6</td><td>GPIO43</td><td>Grove UART TX</td></tr>
    <tr><td>UART RX</td><td>D7</td><td>GPIO44</td><td>Grove UART RX</td></tr>
    <tr><td>SERVO4</td><td>D8</td><td>GPIO7</td><td>舵机 4</td></tr>
    <tr><td>SERVO2</td><td>D9</td><td>GPIO8</td><td>舵机 2</td></tr>
    <tr><td>M2 Encoder B</td><td>D10</td><td>GPIO9</td><td>电机 2 编码器 B</td></tr>
    <tr><td>KEY</td><td>D11</td><td>GPIO38</td><td>用户按键</td></tr>
    <tr><td>IMU Heater PWM</td><td>D12</td><td>GPIO39</td><td>驱动 IMU 旁边的加热电阻</td></tr>
    <tr><td>RGB</td><td>D13</td><td>GPIO40</td><td>Grove RGB / 数字</td></tr>
    <tr><td>M1 Encoder B</td><td>D14</td><td>GPIO41</td><td>电机 1 编码器 B</td></tr>
    <tr><td>SERVO1</td><td>D15</td><td>GPIO42</td><td>舵机 1</td></tr>
    <tr><td>ADC</td><td>D16</td><td>GPIO10</td><td>板载 ADC</td></tr>
    <tr><td>M2 Encoder A</td><td>D17</td><td>GPIO13</td><td>电机 2 编码器 A</td></tr>
    <tr><td>M2 PWM2</td><td>D18</td><td>GPIO12</td><td>电机 2 驱动</td></tr>
    <tr><td>M2 PWM1</td><td>D19</td><td>GPIO11</td><td>电机 2 驱动</td></tr>
  </tbody>
</table>

## 入门

### 硬件准备

**步骤 1. 连接到电脑**

##### 方法 1

使用一根 **USB-C 数据线** 将 **XIAO ESP32-S3 Plus** 上的 USB-C 接口连接到电脑，然后使用单独的电源（例如充电宝或电池）为套件底部的 USB-C / 电池接口供电。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/demo_hardware_connection1.png" style={{width:700, height:'auto'}}/></div>

##### 方法 2

使用一根**USB-C 数据线**通过底部的 USB-C 接口将套件连接到电脑，保持 **XIAO ESP32-S3 Plus** 上的 USB-C 接口不连接。将电源开关拨到 **ON**。注意：此方法要求电脑的 USB-C 接口连接到自供电的扩展坞或集线器，以保证供电电流充足。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/demo_hardware_connection2.png" style={{width:700, height:'auto'}}/></div>

:::caution 使用数据线
仅支持充电的线缆会导致没有 COM 端口，或者设备完全没有响应——请先换成数据线。
:::

### 软件准备

之前从未使用过 **XIAO ESP32-S3 Plus** 或 Arduino IDE？请先停在这里，阅读该开发板的[入门指南](https://wiki.seeedstudio.com/cn/xiao_esp32s3_getting_started/)。该指南会带你完成 Arduino IDE 的安装、添加 ESP32 开发板包，并选择带有正确端口的 **XIAO_ESP32S3_PLUS**。

当 **Tools > Port** 中已经列出你的开发板时再回到这里。本页中的每个示例上传方式都相同。

## 示例 1：按键 + Hello World 串口打印

这是本套件的 “hello world”，也是验证工具链是否工作的最快方式：它每秒打印一次 `hello world N`，并统计板载 **KEY** 按钮被按下的次数。无需连接任何线。

`setup()` 打开串口并将 KEY 引脚设置为 `INPUT_PULLUP`，因此该引脚在空闲时读取为 `HIGH`，只有在按住按钮时才为 `LOW`。`loop()` 从不调用 `delay(1000)`：它将 `millis()` 与下一个截止时间进行比较，因此打印和按键检测可以并行持续运行。只有当一个新电平保持 10 ms 之后才会被计数，这样一次物理按压就对应一行输出。

**步骤 1. 创建草图**

在 Arduino IDE 中，打开 **File > New Sketch**，删除模板代码，然后粘贴下面的草图：

<details>

<summary> 完整代码 </summary>

```c
/* Example 1: prints "hello world N" once per second,
 * and counts presses of the on-board KEY button.
 *
 * Nothing to wire: the KEY button and the USB serial port are on the board. */
#include <Arduino.h>

#define PIN_BUTTON  38          /* silkscreen KEY = GPIO38 */

void setup()
{
    Serial.begin(115200);       /* must match the Serial Monitor baud rate */
    delay(200);                 /* give the port a moment to come up */

    /* KEY shorts to ground when pressed, so the internal pull-up holds the
     * pin HIGH at rest and lets it drop to LOW while the button is held. */
    pinMode(PIN_BUTTON, INPUT_PULLUP);

    Serial.println("01 button + hello world");
    Serial.println("press the on-board key to count");
}

void loop()
{
    uint32_t now = millis();

    /* ---- print one line every 1000 ms, without blocking the loop ---- */
    static uint32_t nextHello = 0;      /* when the next line is due */
    static uint32_t n = 0;              /* how many lines printed so far */
    if ((int32_t)(now - nextHello) >= 0) {
        nextHello = now + 1000;
        Serial.print("hello world ");
        Serial.println(++n);
    }

    /* ---- watch the button ---- */
    static bool     lastRaw    = HIGH;  /* last level seen on the pin */
    static bool     lastStable = HIGH;  /* last level we accepted */
    static uint32_t lastChange = 0;     /* when that level last moved */
    static uint32_t presses    = 0;

    bool cur = (digitalRead(PIN_BUTTON) == LOW);    /* true = pressed */
    if (cur != lastRaw) { lastRaw = cur; lastChange = now; }

    /* A new level counts only after it has held for 10 ms, so one press
     * becomes one line instead of a burst of them. */
    if (now - lastChange >= 10 && cur != lastStable) {
        lastStable = cur;
        if (lastStable) {               /* count on press */
            presses++;
            Serial.print("button pressed = ");
            Serial.println(presses);
        }
    }

    delay(10);                  /* keeps the loop light for everything else */
}
```

</details>

**步骤 2. 上传草图**

确认 **Tools > Board** 为 `XIAO_ESP32S3_PLUS`，并且 **Tools > Port** 显示了你的开发板，然后点击 **Upload**（→）。

**步骤 3. 观察结果**

打开 **Serial Monitor**（右上角放大镜图标），并将波特率设置为 **115200**。你应该能看到每秒一行 `hello world N`。现在多次按下板载 **KEY** 按钮——每按一次都会追加一行 `button pressed = N`：

```
01 button + hello world
press the on-board key to count
hello world 1
hello world 2
button pressed = 1
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example1_button_demo.gif" style={{width:700, height:'auto'}}/></div>

现在查看 **Serial Monitor**——同一次运行看起来是这样的：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example1_button_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip
如果 Serial Monitor 一直空白或输出乱码，请检查所选端口以及 115200 波特率设置——参见 [FAQs](#faqs)。
:::

## 示例 2：IMU 六轴原始数据 + 温度

通过 I2C 读取板载 **LSM6DS3TR-C** 六轴 IMU，并以 20 Hz 打印全部七个通道：加速度（单位 `g`）、角速度（单位 `dps`）以及芯片温度（单位 `°C`）。

该芯片位于 `D4`/`D5` 上的双线总线上，因此草图只需要三个小工具函数：`wr()` 写入一个寄存器，`rd()` 从中连续读出字节，`i16()` 将两个小端字节拼接成一个有符号 16 位采样值。`setup()` 先读取 `WHO_AM_I`——如果返回错误，说明总线有问题，草图会停止并输出 `IMU init failed`，而不是一直输出零——然后设置输出速率和满量程范围。每次循环会在一次 14 字节的突发读取中获取温度、陀螺仪和加速度计数据，并根据这些设置所对应的灵敏度对计数值进行缩放。

**步骤 1. 创建草图**

创建一个新的草图（**File > New Sketch**），并粘贴下面的完整代码：

<details>

<summary> 完整代码 </summary>

```c
/* Example 2: streams 6-axis acceleration (g), angular rate (dps)
 * and temperature (C) from the LSM6DS3TR-C IMU over I2C.
 *
 * The IMU is on the board: SDA = D4, SCL = D5, address 0x6A. */
#include <Arduino.h>
#include <Wire.h>
#include <stdlib.h>

#define ADDR     0x6A      /* I2C address of the on-board IMU */
#define PIN_SDA  5         /* silkscreen D4 */
#define PIN_SCL  6         /* silkscreen D5 */

/* Registers used below, straight out of the LSM6DS3TR-C datasheet. */
#define WHO_AM_I 0x0F      /* identity register, always reads 0x6A */
#define CTRL1_XL 0x10      /* accelerometer: output rate + full scale */
#define CTRL2_G  0x11      /* gyroscope: output rate + full scale */
#define CTRL3_C  0x12      /* block data update + register auto-increment */
#define OUT_TEMP 0x20      /* first of the 14 output bytes read here */

/* Write one 8-bit register. */
static void wr(uint8_t r, uint8_t v) {
    Wire.beginTransmission(ADDR); Wire.write(r); Wire.write(v); Wire.endTransmission(true);
}

/* Read n bytes starting at register r; false = the bus did not answer. */
static bool rd(uint8_t r, uint8_t *b, uint8_t n) {
    Wire.beginTransmission(ADDR); Wire.write(r);
    if (Wire.endTransmission(false)) return false;
    if (Wire.requestFrom((int)ADDR, (int)n) != n) return false;
    for (uint8_t i = 0; i < n; i++) b[i] = Wire.read();
    return true;
}

/* Join two little-endian bytes into one signed 16-bit sample. */
static int16_t i16(const uint8_t *p) { return (int16_t)(p[0] | p[1] << 8); }

/* Print one "tag=value" field: value right-aligned in w characters,
 * d digits after the decimal point. */
static void p(const char *tag, float v, int w, int d) {
    char s[10];
    Serial.print(tag);
    Serial.print(dtostrf(v, w, d, s));
    Serial.print(' ');
}

void setup() {
    Serial.begin(115200);
    delay(200);

    Wire.begin(PIN_SDA, PIN_SCL);   /* start the I2C bus on D4 / D5 */
    Wire.setClock(400000);          /* 400 kHz fast mode, plenty for this */

    /* Read the identity register first: a wrong answer means the bus or the
     * address is wrong, so stop with a clear message instead of streaming
     * meaningless zeros forever. */
    uint8_t id = 0;
    if (!rd(WHO_AM_I, &id, 1) || id != 0x6A) {
        Serial.println("IMU init failed");
        while (1) delay(1000);
    }

    wr(CTRL1_XL, 0x40);     /* accel 104 Hz, +/-2 g     -> 0.061 mg/LSB */
    wr(CTRL2_G,  0x4C);     /* gyro  104 Hz, +/-2000 dps -> 0.070 dps/LSB */
    wr(CTRL3_C,  0x44);     /* block data update + register auto-increment */
    Serial.println("IMU ready  (ax/ay/az in g, gx/gy/gz in dps, t in C)");
}

void loop() {
    /* One burst covers temperature, gyro and accelerometer: 14 bytes. */
    uint8_t b[14];
    if (!rd(OUT_TEMP, b, 14)) { delay(50); return; }

    /* Convert the raw counts with the sensitivity set in setup(). */
    float t  = 25.0f + i16(&b[0])  / 256.0f;
    float gx = i16(&b[2])  * 0.070f;
    float gy = i16(&b[4])  * 0.070f;
    float gz = i16(&b[6])  * 0.070f;
    float ax = i16(&b[8])  * 0.000061f;
    float ay = i16(&b[10]) * 0.000061f;
    float az = i16(&b[12]) * 0.000061f;

    /* All seven channels on one line, so a plotter sees one sample per row. */
    p("ax=", ax, 6, 3);
    p("ay=", ay, 6, 3);
    p("az=", az, 6, 3);
    p("gx=", gx, 8, 2);
    p("gy=", gy, 8, 2);
    p("gz=", gz, 8, 2);
    p("t=",  t,  6, 2);
    Serial.println("C");

    delay(50);      /* 50 ms + the read time is about 20 Hz */
}
```

</details>

**步骤 2. 上传草图**

上传方式与示例 1 相同。启动时草图会检查 IMU 的 `WHO_AM_I` 寄存器，如果芯片没有响应则打印 `IMU init failed`——否则你会看到 `IMU ready`。

**步骤 3. 观察结果**

当开发板平放在桌面上时，串口监视器会以 20 Hz 的频率稳定输出数据流。请尝试以下检查：

- **平放且静止**：`az ≈ 1.0`（重力方向向下），`ax ≈ ay ≈ 0`，三个陀螺仪轴都接近 `0`。
- **倾斜开发板**：当你旋转开发板时，`ax`/`ay` 会发生变化——它们测量的是重力的方向。
- **摇晃开发板**：陀螺仪读数会随着运动出现尖峰。

```
IMU ready  (ax/ay/az in g, gx/gy/gz in dps, t in C)
ax= 0.012 ay= 0.008 az= 0.995 gx=   0.12 gy=  -0.03 gz=   0.05 t=25.31 C
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_demo.gif" style={{width:700, height:'auto'}}/></div>

现在查看**串口监视器**——同一次运行看起来如下所示：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_data.gif" style={{width:700, height:'auto'}}/></div>

## 示例 3：舵机最小示例

使用 50 Hz 的 PWM 信号驱动 **SERVO1** 上的角度舵机，其脉宽在 500 µs 和 2500 µs 之间往返扫动——每 4 秒完成一个完整周期。

业余舵机并不是接收角度，而是接收脉宽。`servoPulseUs()` 将 -1.0 到 +1.0 之间的位置转换为 500–2500 µs，并对超出该范围的值进行钳制，而 `servoWrite()` 则把脉宽转换为 LEDC 外设在 20 ms 周期、14 位分辨率下所需的占空比。`loop()` 向它输入经过时间的 `sinf()`，因此舵臂是平滑滑动而不是跳变。

### 硬件连接

只需将附带的舵机及其线缆连接到板上的 **SERVO1** 接口。

**步骤 1. 创建草图**

创建一个新的草图，并粘贴下面的完整代码：

<details>

<summary> 完整代码 </summary>

```c
/* Example 3: sweeps a position servo smoothly across its full range
 * (one sine cycle every 4 s) on servo port SERVO1.
 *
 * Plug the servo cable into SERVO1; nothing else to wire. */
#include <Arduino.h>
#include <math.h>

#define PIN_SERVO      42          /* silkscreen SERVO1 = GPIO42 */

#define PWM_FREQ       50          /* hobby servos expect 50 Hz, i.e. 20 ms */
#define PWM_RES_BITS   14          /* 16384 steps across one period */
#define PWM_PERIOD_US  20000       /* 1 / 50 Hz, in microseconds */

#define SERVO_PULSE_CENTER   1500  /* center position */
#define SERVO_PULSE_MIN      500   /* full travel one way */
#define SERVO_PULSE_MAX      2500  /* full travel the other way */

#define SWEEP_PERIOD         4000  /* one complete sweep, milliseconds */
#define TWO_PI               6.2831853f

/* Map a position between -1.0 and +1.0 to a pulse width in microseconds.
 * Anything outside that range is clamped, so a bad number cannot drive the
 * servo past its mechanical stop. */
static float servoPulseUs(float normPos) {
    if (normPos < -1.0f) normPos = -1.0f;
    if (normPos >  1.0f) normPos =  1.0f;
    return (normPos < 0.0f)
        ? (float)SERVO_PULSE_CENTER + normPos * (float)(SERVO_PULSE_CENTER - SERVO_PULSE_MIN)
        : (float)SERVO_PULSE_CENTER + normPos * (float)(SERVO_PULSE_MAX - SERVO_PULSE_CENTER);
}

/* Move the servo: -1.0 = one end, 0.0 = center, +1.0 = the other end.
 * The pulse width becomes a duty cycle out of 2^14 steps. */
static void servoWrite(float normPos) {
    float us = servoPulseUs(normPos);
    uint32_t duty = (uint32_t)(us * (1u << PWM_RES_BITS) / (float)PWM_PERIOD_US + 0.5f);
    ledcWrite(PIN_SERVO, duty);
}

void setup() {
    Serial.begin(115200);
    delay(200);

    Serial.println("servo - full-range sweep (SERVO1)");
    Serial.println("WARN: servos on Motor_5V rail - use battery / external 5V");

    /* Park the pin low first, then hand it to the LEDC peripheral at 50 Hz
     * with 14-bit resolution. */
    pinMode(PIN_SERVO, OUTPUT); digitalWrite(PIN_SERVO, LOW);
    ledcAttach(PIN_SERVO, PWM_FREQ, PWM_RES_BITS);
    servoWrite(0.0f);       /* start from the center position */
}

void loop() {
    static unsigned long tPrint = 0;
    uint32_t now = millis();

    /* sinf() of the elapsed time gives a smooth -1 .. +1 over SWEEP_PERIOD;
     * the modulo keeps the argument small so precision never degrades. */
    float normPos = sinf(TWO_PI * (float)(now % SWEEP_PERIOD) / (float)SWEEP_PERIOD);
    servoWrite(normPos);

    /* Print 10 times a second: enough to follow, not enough to flood. */
    if (now - tPrint >= 100) {
        tPrint = now;
        Serial.print("normPos=");   Serial.print(normPos, 2);
        Serial.print("  us=");      Serial.println(servoPulseUs(normPos), 0);
    }

    delay(20);
}
```

</details>

**步骤 2. 上传草图**

像之前一样上传。上电时舵机会先被命令回到中位（`normPos = 0`，1500 µs），然后才开始扫动。

**步骤 3. 观察结果**

上电后舵臂会先移动到中位，然后开始扫动。串口监视器每 100 ms 打印一行：`normPos=` 是 -1.00 到 1.00 之间的指令位置，`us=` 是对应的脉宽（微秒）。同时观察舵臂和这些数值——它们同步升降，如下方两幅图所示。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example3_servo_demo.gif" style={{width:700, height:'auto'}}/></div>

现在查看**串口监视器**——同一次运行看起来如下所示：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example3_servo_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip 校准脉宽
三个宏 `SERVO_PULSE_MIN / CENTER / MAX` 会把归一化的位置映射到脉宽。如果你的舵机在行程末端发出嗡嗡声，请缩小 `MIN`/`MAX`——不同舵机型号的机械极限不同，也取决于连杆结构。
:::

## 示例 4：编码器电机最小示例

以正弦形占空比驱动 **M1** 齿轮电机，并读取其正交编码器，这样串口监视器就可以打印指令占空比、编码器计数以及测得的转速。

`motorSet()` 接收 -100 到 +100，并将其幅值输出到两个方向引脚中的一个。编码器在中断中解码：`onEncoderChange()` 读取两个通道，并根据 16 项的正交表加上 -1、0 或 +1，而 `readEnc()` 在关闭中断的情况下复制总计数，以避免 32 位读操作被打断。转速来自两次打印之间获得的计数，再除以车轮一圈产生的 4848 个计数。

### 硬件连接

只需将附带的电机及其线缆连接到**编码器电机接口**。

**步骤 1. 创建草图**

创建一个新的草图，并粘贴下面的完整代码：

<details>

<summary> 完整代码 </summary>

```c
/* Example 4: drives the M1 gear motor with a sine-shaped duty cycle
 * (one cycle every 4 s) and prints encoder count and speed (rpm).
 *
 * Plug the motor cable into the M1 connector; nothing else to wire. */
#include <Arduino.h>
#include <math.h>

#define PIN_M1_IN1  2       /* silkscreen M1 PWM1, D1 */
#define PIN_M1_IN2  3       /* silkscreen M1 PWM2, D2 */
#define PIN_ENC_A   4       /* silkscreen M1 Encoder A, D3 */
#define PIN_ENC_B   41      /* silkscreen M1 Encoder B, D14 */

#define DRIVE_PERIOD 4000   /* one drive cycle, milliseconds */
#define TWO_PI       6.2831853f
#define DEAD_ZONE    15     /* duty below this cannot move the gearbox */

/* 12 pulses per motor revolution x 4 (quadrature x4) x 101 (gear ratio). */
const uint32_t kCountsPerRev = 4848;

/* Quadrature table: index = (previous state << 2) | new state, where a state
 * is (A << 1) | B. The value is the direction of that one step: -1, 0 or +1. */
static const int8_t kQuad[16] = {
     0,  1, -1,  0,
    -1,  0,  0,  1,
     1,  0,  0, -1,
     0, -1,  1,  0
};
static volatile int32_t encCount = 0;   /* written by the ISR, read by loop */
static volatile uint8_t  encState = 0;  /* previous A/B level */

/* Runs on every edge of A or B and adds -1, 0 or +1 to the count. */
void IRAM_ATTR onEncoderChange() {
    uint8_t a    = (uint8_t)digitalRead(PIN_ENC_A);
    uint8_t b    = (uint8_t)digitalRead(PIN_ENC_B);
    uint8_t next = (uint8_t)((a << 1) | b);
    encCount += kQuad[(encState << 2) | next];
    encState  = next;
}

/* Copy the count with interrupts off, so a 32-bit read cannot be torn. */
static int32_t readEnc() {
    noInterrupts();
    int32_t c = encCount;
    interrupts();
    return c;
}

/* Apply a duty cycle from -100 (reverse) to +100 (forward); 0 = coast.
 * The magnitude goes to one direction pin, the other one stays at zero. */
static void motorSet(int duty) {
    if (duty >  100) duty =  100;
    if (duty < -100) duty = -100;
    if (duty > -DEAD_ZONE && duty < DEAD_ZONE) duty = 0;

    uint32_t d = (uint32_t)((duty < 0 ? -duty : duty) * 1023 / 100);   /* 10-bit */
    if (duty > 0)      { ledcWrite(PIN_M1_IN1, d); ledcWrite(PIN_M1_IN2, 0); }
    else if (duty < 0) { ledcWrite(PIN_M1_IN1, 0); ledcWrite(PIN_M1_IN2, d); }
    else               { ledcWrite(PIN_M1_IN1, 0); ledcWrite(PIN_M1_IN2, 0); }
}

void setup() {
    Serial.begin(115200);
    delay(200);

    Serial.println("encoder motor - auto duty");

    /* Both direction pins low = motor stopped. */
    pinMode(PIN_M1_IN1, OUTPUT); digitalWrite(PIN_M1_IN1, LOW);
    pinMode(PIN_M1_IN2, OUTPUT); digitalWrite(PIN_M1_IN2, LOW);

    /* Encoder channels use the internal pull-ups and interrupt on any edge. */
    pinMode(PIN_ENC_A, INPUT_PULLUP);
    pinMode(PIN_ENC_B, INPUT_PULLUP);
    encState = (uint8_t)((digitalRead(PIN_ENC_A) << 1) | digitalRead(PIN_ENC_B));
    attachInterrupt(digitalPinToInterrupt(PIN_ENC_A), onEncoderChange, CHANGE);
    attachInterrupt(digitalPinToInterrupt(PIN_ENC_B), onEncoderChange, CHANGE);

    /* 20 kHz PWM sits above the audible range, so the motor does not whine. */
    ledcAttach(PIN_M1_IN1, 20000, 10);
    ledcAttach(PIN_M1_IN2, 20000, 10);
    motorSet(0);
}

void loop() {
    static unsigned long tPrint   = 0;
    static int32_t      lastCount = 0;
    uint32_t now = millis();

    /* The sine takes the duty from 0 up to 100, back through 0 down to -100:
     * the wheel speeds up, stops and reverses with no abrupt step. */
    int duty = (int)(100.0f * sinf(TWO_PI * (float)(now % DRIVE_PERIOD) / (float)DRIVE_PERIOD));
    motorSet(duty);

    /* Every 200 ms: turn the counts gained since the last print into rpm. */
    if (now - tPrint >= 200) {
        int32_t c  = readEnc();
        float   dt = (now - tPrint) / 1000.0f;
        int32_t d  = c - lastCount;
        lastCount  = c;
        tPrint     = now;
        float rpm  = dt > 0.0f ? (float)d * 60.0f / ((float)kCountsPerRev * dt) : 0.0f;

        Serial.print("duty="); Serial.print(duty);
        Serial.print("  count="); Serial.print(c);
        Serial.print("  rpm="); Serial.println(rpm, 1);
    }

    delay(5);
}
```

</details>

**步骤 2. 上传示例程序**

像之前一样上传。电机会保持静止，直到正弦波的第一个上升四分之一周期将占空比逐渐升高。

**步骤 3. 观察结果**

车轮会加速、停止，然后反转，与正弦波同步。串口监视器每 200 ms 打印一行：`duty=` 是下发的指令值，`count=` 是编码器累计计数，`rpm=` 是由此计算出的转速。`count` 会随着车轮正反转而上升和下降；`rpm` 会和 `duty` 一起改变正负号。对照下面两张图进行比较。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example4_motor_demo.gif" style={{width:700, height:'auto'}}/></div>

现在看看 **串口监视器（Serial Monitor）** —— 同一次运行看起来是这样的：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example4_motor_log.gif" style={{width:700, height:'auto'}}/></div>

:::tip 每转计数（Counts per revolution）
`kCountsPerRev = 4848` = 12 PPR × 4（正交 ×4 解码）× 101（减速比）。如果你更换了减速电机，请更新这个常量，以保证 rpm 读数仍然正确。
:::

## 示例 5：手机也可以是机器人 {#example-5-robot-phone}

**Honor Robot Phone** 是 AI 大脑，**XIAO Robot Kit** 是身体。它们组合在一起就是一辆联合品牌的小车：手机负责决策，套件负责行动。

在 8 月 12 日广州的 Honor Robot Phone 发布会上，这辆小车在舞台上挥手、跳舞、行驶和泊车。其设计是开放的，你可以复现、改造并进一步扩展。

连接两者的是一套蓝牙指令集。手机把一句口语转换成固件指令，并通过一个特征值发送出去——这与 `robot>` shell 接受的指令完全相同，因此为了实现新的行为，无需重新烧录固件。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/AI_Assisted_Development/Image/ai_agent_honor_robot_phone_demo.gif" style={{width:1000, height:'auto'}}/></div>

想了解完整故事，请阅读 Seeed Studio 的帖子：**[Seeed Studio put the Honor Robot Phone in motion](https://x.com/seeedstudio/status/2089915461253402929)**。

### 使用方法

1. 在开发板上，按原样烧录 `examples/xiao_robot_kit_ble_skill/` —— 这是一个 ESP-IDF 工程；[应用篇，应用篇 2](https://wiki.seeedstudio.com/cn/xiao_robot_kit_application/#app-2-ble) 介绍了安装方式、目标板选择和烧录步骤。
2. 在手机上，从 YOYO 智能体商店安装基础技能——搜索中文关键词 **机甲小车**。小车连接成功后会做出回应，这一步不需要开发者账号。
3. 像和人说话一样对 YOYO 说话：“cheer up”、“happy dance”。它会自行解析意图，小车就会开始行动。

如果你想发布自己的版本，请登录 [Honor 开发者平台](https://developer.honor.com/)，打开 **管理中心 → 生态服务 → 智能体服务**。然后进入 **我的技能 → 导入技能**，上传 ZIP，审核后以 **私密发布** 的方式发布。

:::note
菜单名称和蓝牙能力以 Honor 自身的文档为准——当某个标签发生变化时，请查阅 [技能接入指南](https://developer.honor.com/cn/doc/guides/101776)。
:::

## 常见问题（FAQs）

### Q1：插上开发板后没有出现 COM 端口

答：你很可能在使用仅充电的 USB 线——请换一根带数据功能的线。如果端口仍然没有出现，尝试电脑上的另一个 USB 口。

### Q2：上传失败，控制台一直重复 `Connecting.....`

答：按住 XIAO 上的 **BOOT** 按钮，点按一下 **RST**，然后松开 **BOOT**，强制让开发板进入 bootloader 模式，再重新开始上传。

### Q3：串口监视器输出的是乱码

答：示例程序使用 **115200** 波特率——请确认串口监视器右下角选择的波特率与之匹配。

### Q4：舵机或电机抽动，开发板复位

答：仅使用 USB 供电时，Motor_5V 电源轨电流不足。请在电池座上接入锂电池，或使用外部 5 V 电源——参见《硬件概览》中的电源说明。

### Q5：示例 4 打印 `rpm=0.0`，但车轮在转动

答：请确认线缆已经完全插入插座并锁紧。如果 `rpm` 仍然保持为 0，请换上一台从未摔落或撞击过的电机——电机内部的编码器损坏后将无法继续上报数据。

## 资源 {#resources}

**硬件设计**
- **📄[原理图]** [XIAO Robot Board V1.0 Schematic](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Board_V1_0_SCH_261111.pdf)
- **🗃️[PCB 设计文件]**
  - [XIAO Robot Board V1.0 KiCad Project](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Board_V1_0_KICAD_261111.zip)
- **📄[数据手册]** [N20 Encoder Motor with Cable Harness Spec (5 V / 170 RPM)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/HR-N20-1218-5V-170-101_Encoder_Motor_with_Cable_Spec_261111.pdf)
- **📄[数据手册]** [FT-1190-C016 Digital Servo Spec (6 V / 3.5 kg·cm)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/FT-1190-C016_Servo_6V_1.8kgcm_Spec_261111.pdf)
<!-- - **[PDF]** [HD-N20 Encoder Motor Datasheet (6 V / 270 RPM, short shaft)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/HD_N20_Encoder_Motor_1218_ShortShaft_6V_270RPM_Datasheet_261111.pdf) -->

**机械设计**
- **📄[3D 模型]** [XIAO Robot Kit 3D Print Files (0924 optimized version)](https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Resources/XIAO_Robot_Kit_3D_Print_Files_0924_Optimized.stp)
