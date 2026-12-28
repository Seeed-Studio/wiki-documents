---
description: XIAO Robot Kit 的硬件实验——使用欧拉角融合进行 IMU 零点校准、通过 BLE 控制编码电机，以及用按键切换 WS2812 灯板。
title: 硬件实验
keywords:
  - xiao robot kit
  - esp32s3
  - imu
  - mahony
  - euler angle
  - roll pitch yaw
  - ble
  - servo
  - encoder motor
  - ws2812
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_hardware_experiments
sku: 100058302
sidebar_position: 2
last_update:
  date: 11/11/2026
  author: Atul
createdAt: '2026-11-11'
updatedAt: '2026-11-11'
url: https://wiki.seeedstudio.com/cn/xiao_robot_kit_hardware_experiments/
---

# 硬件实验

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/XIAO_Robot_Board_Overview_all_annotated_261126.png" style={{width:700, height:'auto'}} /></div>

## 概览

三个实验，从最简单的开始——从 IMU 读取角度，通过 Bluetooth LE 驱动一个电机，然后用板载按键切换 RGB 灯带。每个实验都是一个独立的草图：准备、烧录、观察。

- **[实验 1：IMU 零点校准 + 欧拉角融合](#exp-1-imu)** —— 开发板以度为单位打印横滚、俯仰和偏航角，并在静止时通过自我重新归零来保持偏航角平稳。
- **[实验 2：编码电机的 BLE 控制](#exp-2-ble)** —— 开发板变成一个 BLE 外设；写入 `set 1`，M1 电机就会精确转动十圈。
- **[实验 3：按键切换 RGB LED](#exp-3-led)** —— 按下 KEY 键，WS2812 灯带会依次在红、绿、蓝和熄灭之间切换，每次点亮一个 LED。

实验 1 和实验 3 只需要套件本身。实验 2 还需要电机线缆，以及手机上的 BLE 扫描器应用。

## 入门指南

### 硬件准备

你需要 **XIAO Robot Kit**、一根 USB-C **数据**线和一台电脑——这就涵盖了实验 1 和实验 2。实验 3 还要增加一个部件：一块接到 `D13` 的 WS2812 灯板（照片中使用的是 CH Maker Ed 的灯板；任何灯板都可以，只要让 `LED_COUNT` 与其 LED 数量一致）。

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

:::tip
电机和舵机会消耗较大的电流。仅靠电脑的 USB 口可能功率不足，因此在驱动它们时，请通过**电池接口**为套件供电。
:::

### 软件准备

安装了 ESP32 开发板包的 Arduino IDE，并在 **Tools > Board** 下选择 `XIAO_ESP32S3_PLUS`——如果你还没有安装，请参考[入门指南](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/#软件准备)。除了 ESP32 内核之外，无需额外安装任何内容：这三个草图都只使用开发板包自带的内容即可编译。

## 实验 1：IMU 零点校准 + 欧拉角融合 {#exp-1-imu}

该草图将 IMU 的原始加速度和旋转速率转换为三个角度——横滚、俯仰和偏航——以度为单位，并以每秒 50 次的频率打印出来。这里没有使用任何传感器库：`Wire` 直接读取寄存器，姿态滤波器也完整写在文件中，因此即使你从不修改它，也很值得通读一遍。

有两部分完成主要工作。`readImu()` 按照 ±2 g 和 ±2000 dps 量程的灵敏度，将原始计数缩放为 `g` 和 `dps`。随后 `mahony_update()` 运行 Mahony 互补滤波器：用陀螺积分获得快速响应，再用 `KP` 将结果拉回到测得的重力向量方向，并始终以四元数形式保存姿态，这样就不会出现万向节死锁。`quat_to_euler()` 在每次打印前把四元数转换为三个角度，而 `fmtAng()` 则把每个角度填充到固定宽度，以便在数值变化时列对齐不乱。

**步骤 1. 创建草图**

在 Arduino IDE 中打开 **File > New Sketch**，删除模板代码，然后粘贴下面的草图：

<details>

<summary> 完整代码 </summary>

```c
/* SPDX-License-Identifier: MIT */
/* Experiment 1: LSM6DS3TR-C + Mahony AHRS -> roll/pitch/yaw (deg), zero-lib.
 * Warm-up 12s -> auto-cal 6s (hold still). Still-tracker nulls yaw drift.
 * Press KEY (D11) to re-zero. I2C SDA=D4 SCL=D5, addr 0x6A, Serial 115200.
 *
 * The whole chain is four calls: readImu() -> mahony_update() ->
 * quat_to_euler() -> Serial. Everything between them is written out here. */

#include <Arduino.h>
#include <Wire.h>
#include <math.h>
#include <stdlib.h>

/* The seven registers this sketch touches; names follow the LSM6DS3TR-C
 * datasheet, so you can look any of them up. */
#define ADDR       0x6A     /* I2C address, fixed by the chip */
#define WHO_AM_I   0x0F     /* identity register, always reads 0x6A */
#define CTRL1_XL   0x10     /* accelerometer: output rate + full scale */
#define CTRL2_G    0x11     /* gyroscope: output rate + full scale */
#define CTRL3_C    0x12     /* block data update + register auto-increment */
#define OUT_TEMP_L 0x20     /* temperature, first byte of the output block */
#define OUTX_L_G   0x22     /* gyro X/Y/Z, 6 bytes */
#define OUTX_L_XL  0x28     /* accel X/Y/Z, 6 bytes */

#define PIN_SDA    5      // D4
#define PIN_SCL    6      // D5
#define PIN_BUTTON 38     // KEY (D11), active low

#define ACCEL_LSB  0.000061f  // +-2g, g/LSB
#define GYRO_LSB   0.070f     // +-2000dps, dps/LSB

#define ODR_HZ     104                    // output data rate set in setup()
#define PERIOD_US  (1000000u / ODR_HZ)    // one sample every 9.6 ms
#define CALIB_MS   6000                   // length of the zero-offset average
#define SETTLE_MS  12000                  // warm-up before that average starts

/* Filter gains: KP pulls the attitude toward the measured gravity vector,
 * KI would trim a residual rate and is left at zero here. */
#define KP         2.0f
#define KI         0.0f
#define STILL_DPS  1.0f    // sum|gyro| under this = still
#define STILL_MS   1500    // still time before auto-null
#define BIAS_ALPHA 0.01f   // bias leak per tick

#define RAD2DEG    57.2958f
#define PI         3.14159265f

/* Attitude is carried as a quaternion: four numbers, no gimbal lock.
 * ImuSample / ImuBias hold the scaled sensor values in g and dps. */
struct Quat { float w, x, y, z; };
struct Mahony { Quat q; float kp, ki, dt; float integral[3]; };
struct ImuSample { float gx, gy, gz, ax, ay, az; };
struct ImuBias { float gx, gy, gz, ax, ay, az; };

static Mahony    mahony;
static ImuBias   bias;         /* offset subtracted from every reading */
static ImuSample cur;          /* last sample, in g and dps */
static float     imuTemp;
static unsigned long gLastUs;  /* timestamp of the previous filter update */

/* Write one 8-bit register. */
static void wr(uint8_t r, uint8_t v) {
    Wire.beginTransmission(ADDR); Wire.write(r); Wire.write(v); Wire.endTransmission(true);
}
/* Read n bytes from register r; false = the bus did not answer. */
static bool rd(uint8_t r, uint8_t *b, uint8_t n) {
    Wire.beginTransmission(ADDR); Wire.write(r);
    if (Wire.endTransmission(false)) return false;
    if (Wire.requestFrom((int)ADDR, (int)n) != n) return false;
    for (uint8_t i = 0; i < n; i++) b[i] = Wire.read();
    return true;
}
/* Two little-endian bytes -> one signed 16-bit sample. */
static int16_t i16(const uint8_t *p) { return (int16_t)(p[0] | p[1] << 8); }

/* Grab one full sample: gyro, accel, temperature. Counts are multiplied by the
 * sensitivity of the +-2 g / +-2000 dps ranges, so cur is already in g and dps. */
static bool readImu() {
    uint8_t b[6];
    if (!rd(OUTX_L_G, b, 6)) return false;
    cur.gx = i16(&b[0]) * GYRO_LSB;
    cur.gy = i16(&b[2]) * GYRO_LSB;
    cur.gz = i16(&b[4]) * GYRO_LSB;
    if (!rd(OUTX_L_XL, b, 6)) return false;
    cur.ax = i16(&b[0]) * ACCEL_LSB;
    cur.ay = i16(&b[2]) * ACCEL_LSB;
    cur.az = i16(&b[4]) * ACCEL_LSB;
    uint8_t t[2];
    if (rd(OUT_TEMP_L, t, 2)) imuTemp = 25.0f + (float)i16(t) / 256.0f;
    return true;
}

/* w = 1, x = y = z = 0: the quaternion that means "no rotation". */
static void quat_identity() { mahony.q.w = 1.0f; mahony.q.x = mahony.q.y = mahony.q.z = 0.0f; }

/* A quaternion has to stay unit length, or the rotation it describes stretches.
 * Renormalize after every integration step; a zero-length q means broken state. */
static void quat_normalize() {
    float n = sqrtf(mahony.q.w * mahony.q.w + mahony.q.x * mahony.q.x
                  + mahony.q.y * mahony.q.y + mahony.q.z * mahony.q.z);
    if (n < 1e-6f) { quat_identity(); return; }
    mahony.q.w /= n; mahony.q.x /= n; mahony.q.y /= n; mahony.q.z /= n;
}

// quaternion -> ZYX euler (rad)
/* roll about X, pitch about Y, yaw about Z, in that order. asinf() is clamped
 * because rounding can push its argument just past +-1. */
static void quat_to_euler(float *roll, float *pitch, float *yaw) {
    float w = mahony.q.w, x = mahony.q.x, qy = mahony.q.y, z = mahony.q.z;
    *roll  = atan2f(2.0f * (w * x + qy * z), 1.0f - 2.0f * (x * x + qy * qy));
    float sp = 2.0f * (w * qy - z * x);
    *pitch = (sp >= 1.0f) ? PI * 0.5f : (sp <= -1.0f) ? -PI * 0.5f : asinf(sp);
    *yaw   = atan2f(2.0f * (w * z + x * qy), 1.0f - 2.0f * (qy * qy + z * z));
}

/* Reset the filter to "level, not turning" and seed it with the gains.
 * dt starts at the nominal 1/ODR; loop() replaces it with the measured one. */
static void mahony_init() {
    quat_identity();
    mahony.kp = KP; mahony.ki = KI; mahony.dt = 1.0f / ODR_HZ;
    mahony.integral[0] = mahony.integral[1] = mahony.integral[2] = 0.0f;
}

/* One complementary-filter step: the gyro says how fast the board is turning,
 * the accelerometer says where "down" is. Blend them, integrate, renormalize. */
static void mahony_update(float ax, float ay, float az, float gx, float gy, float gz) {
    const float dt = mahony.dt;
    const float twoKp = 2.0f * mahony.kp, twoKi = 2.0f * mahony.ki;

    /* Normalize the measured gravity vector; a zero vector carries no direction,
     * which happens during a hard shake, so skip that step. */
    float n = sqrtf(ax * ax + ay * ay + az * az);
    if (n < 1e-6f) return;
    ax /= n; ay /= n; az /= n;

    float q0 = mahony.q.w, q1 = mahony.q.x, q2 = mahony.q.y, q3 = mahony.q.z;

    // estimated gravity dir, error = cross(measured, estimated)
    /* v = where gravity should point for the current attitude; the cross product
     * with the measured vector is the correction the filter has to apply. */
    float vx = 2.0f * (q1 * q3 - q0 * q2);
    float vy = 2.0f * (q0 * q1 + q2 * q3);
    float vz = q0 * q0 - q1 * q1 - q2 * q2 + q3 * q3;
    float ex = ay * vz - az * vy;
    float ey = az * vx - ax * vz;
    float ez = ax * vy - ay * vx;

    /* KI is zero here, so this stays at zero; kept so raising KI works. */
    mahony.integral[0] += twoKi * ex * dt;
    mahony.integral[1] += twoKi * ey * dt;
    mahony.integral[2] += twoKi * ez * dt;

    /* Corrected rate in rad/s: gyro reading + KP * attitude error. */
    const float d2r = PI / 180.0f;   // dps -> rad/s
    gx = gx * d2r + twoKp * ex + mahony.integral[0];
    gy = gy * d2r + twoKp * ey + mahony.integral[1];
    gz = gz * d2r + twoKp * ez + mahony.integral[2];

    // first-order quaternion integration
    /* q_dot = 0.5 * q ⊗ w, stepped by dt. Simple, and accurate enough at 104 Hz. */
    float hdt = 0.5f * dt;
    mahony.q.w += hdt * (-q1 * gx - q2 * gy - q3 * gz);
    mahony.q.x += hdt * ( q0 * gx + q2 * gz - q3 * gy);
    mahony.q.y += hdt * ( q0 * gy - q1 * gz + q3 * gx);
    mahony.q.z += hdt * ( q0 * gz + q1 * gy - q2 * gx);

    quat_normalize();
}

/* Average the sensor for CALIB_MS while the board sits still, and store that
 * average as the offset. Held still, a gyro should read zero and the accel
 * should read exactly 1 g on one axis: whatever is left over is the error. */
static void calibrateImu() {
    float gxs = 0, gys = 0, gzs = 0, axs = 0, ays = 0, azs = 0;
    int n = 0;
    unsigned long t0 = millis(), tick = micros();
    while (millis() - t0 < CALIB_MS) {
        if ((unsigned long)(micros() - tick) >= PERIOD_US) {
            tick = micros();
            if (readImu()) {
                gxs += cur.gx; gys += cur.gy; gzs += cur.gz;
                axs += cur.ax; ays += cur.ay; azs += cur.az;
                n++;
            }
        }
    }
    if (n == 0) return;                 /* no sample landed - keep the old offsets */
    float inv = 1.0f / n;
    float gxm = gxs * inv, gym = gys * inv, gzm = gzs * inv;
    float axm = axs * inv, aym = ays * inv, azm = azs * inv;

    // remove 1g from the dominant accel axis
    /* Whichever axis carries the largest reading is the one pointing down;
     * subtract 1 g from it so a level board reads 0 / 0 / 0 afterwards. */
    float aa[3] = { fabsf(axm), fabsf(aym), fabsf(azm) };
    int axis = 0;
    if (aa[1] > aa[0]) axis = 1;
    if (aa[2] > aa[axis]) axis = 2;
    float av[3] = { axm, aym, azm };
    float sign = (av[axis] > 0.0f) ? 1.0f : -1.0f;

    bias.gx = gxm; bias.gy = gym; bias.gz = gzm;
    bias.ax = axm; bias.ay = aym; bias.az = azm;
    if (axis == 0)       bias.ax -= sign * 1.0f;
    else if (axis == 1)  bias.ay -= sign * 1.0f;
    else                 bias.az -= sign * 1.0f;
}

/* The KEY handler: say so, measure again, and restart the filter from level. */
static void recalibrate() {
    Serial.println("re-cal (keep still...)");
    calibrateImu();
    mahony_init();
    gLastUs = micros();
}

// right-aligned, fixed-width "+12.3" style
/* dtostrf() pads on the left, which would put the spaces between the sign and
 * the digits. Move the sign in front of them so the columns line up. */
static void fmtAng(char *out, float deg, int width) {
    char m[12];
    dtostrf(deg < 0.0f ? -deg : deg, width - 1, 1, m);
    int i = 0;
    while (i < width - 1 && m[i] == ' ') i++;   // skip dtostrf pad
    int o = 0;
    while (o < i) out[o++] = ' ';
    out[o++] = (deg < 0.0f) ? '-' : '+';
    for (int k = i; k < width - 1; k++) out[o++] = m[k];
    out[o] = '\0';
}

void setup() {
    Serial.begin(115200);
    delay(200);
    Wire.begin(PIN_SDA, PIN_SCL);   /* I2C on D4 / D5 */
    Wire.setClock(400000);          /* 400 kHz fast mode */
    pinMode(PIN_BUTTON, INPUT_PULLUP);

    uint8_t id = 0;
    /* Talk to the chip before trusting anything it sends. */
    if (!rd(WHO_AM_I, &id, 1) || id != 0x6A) {
        Serial.println("IMU init failed");
        while (1) delay(1000);
    }
    /* Output rate and full scale, matching ACCEL_LSB / GYRO_LSB above. */
    wr(CTRL1_XL, 0x40);   // +-2g @104Hz
    wr(CTRL2_G,  0x4C);   // +-2000dps @104Hz
    wr(CTRL3_C,  0x44);   // BDU + IF_INC
    mahony_init();

    /* Warm-up: the temperature sensor needs a moment, and the user needs a
     * visible countdown before being asked to hold the board still. */
    Serial.println("warm-up...");
    for (unsigned long s = millis(); millis() - s < SETTLE_MS; ) {
        readImu(); delay(500);
        Serial.print("temp="); Serial.println(imuTemp, 1);
    }
    Serial.println("keep still...");
    calibrateImu();
    gLastUs = micros();
    Serial.println("roll=deg pitch=deg yaw=deg temp=C");
}

void loop() {
    static unsigned long tPrint = 0;
    static uint32_t stillSince = 0;

    // button: debounce + falling edge -> re-zero
    /* Same debounce as Example 1 in Getting Started: a level counts only after
     * it has held for 10 ms, and only the press edge starts a re-calibration. */
    static bool lastRaw = HIGH, lastStable = HIGH;
    static uint32_t lastChange = 0;
    uint32_t bNow = millis();
    bool bCur = (digitalRead(PIN_BUTTON) == LOW);
    if (bCur != lastRaw) { lastRaw = bCur; lastChange = bNow; }
    if ((uint32_t)(bNow - lastChange) >= 10 && bCur != lastStable) {
        lastStable = bCur;
        if (lastStable) recalibrate();
    }

    // non-blocking tick, measured dt
    /* Run the filter only when a new sensor sample is due. dt is measured, not
     * assumed, so a slow print or a busy Wi-Fi stack cannot shift the angles. */
    unsigned long nowUs = micros();
    if (nowUs - gLastUs >= PERIOD_US) {
        mahony.dt = (float)(nowUs - gLastUs) / 1000000.0f;
        gLastUs = nowUs;
        if (readImu()) {
            float gx = cur.gx - bias.gx;
            float gy = cur.gy - bias.gy;
            float gz = cur.gz - bias.gz;

            // still-tracker: null residual zero-rate so yaw holds flat
            /* A gyro never reads exactly zero, and any leftover rate is
             * integrated into yaw forever. While the board is still, leak a
             * little of that leftover into the stored offset instead. */
            if (fabsf(gx) + fabsf(gy) + fabsf(gz) < STILL_DPS) {
                if (stillSince == 0) stillSince = millis();
                if (millis() - stillSince >= STILL_MS) {
                    bias.gx += BIAS_ALPHA * gx;
                    bias.gy += BIAS_ALPHA * gy;
                    bias.gz += BIAS_ALPHA * gz;
                }
            } else {
                stillSince = 0;
            }

            mahony_update(cur.ax - bias.ax, cur.ay - bias.ay, cur.az - bias.az,
                          gx, gy, gz);
        }
    }

    /* Print 50 times a second: the angles are filtered, so a faster line on the
     * Serial Monitor would only repeat the same numbers. */
    uint32_t now = millis();
    if (now - tPrint >= 20) {
        tPrint = now;
        float roll, pitch, yaw;
        quat_to_euler(&roll, &pitch, &yaw);
        char rb[12], pb[12], yb[12];
        fmtAng(rb, roll  * RAD2DEG, 6);
        fmtAng(pb, pitch * RAD2DEG, 6);
        fmtAng(yb, yaw   * RAD2DEG, 7);
        Serial.print("roll=");   Serial.print(rb);
        Serial.print("  pitch="); Serial.print(pb);
        Serial.print("  yaw=");   Serial.print(yb);
        Serial.print("  temp=");  Serial.print(imuTemp, 1);
        Serial.println("C");
    }
    delay(0);   // yield to RTOS (loop is non-blocking but time-stamped)
}
```

</details>

**步骤 2. 上传示例程序**

确认 **Tools > Board** 为 `XIAO_ESP32S3_PLUS` 且 **Tools > Port** 显示你的开发板，然后点击 **Upload**（→）。

**步骤 3. 观察结果**

打开 **Serial Monitor**（右上角放大镜图标），并将波特率设置为 **115200**。在最初的 12 秒内，示例程序会以每秒两次的频率打印芯片温度；接下来的 6 秒用于测量陀螺仪偏移；之后角度数据就会开始滚动输出：

```
warm-up...
temp=27.4
keep still...
roll=deg pitch=deg yaw=deg temp=C
roll=  +0.3  pitch=  -1.2  yaw=   +0.0  temp=27.9C
roll=  +0.4  pitch=  -1.1  yaw=   +0.1  temp=27.9C
```

将开发板前后倾斜，然后左右翻滚，观察是哪一个角度在响应：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/example2_imu_demo.gif" style={{width:700, height:'auto'}}/></div>

现在看看 **Serial Monitor** —— 相同的倾斜动作，以数字形式显示：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment1_imu_euler_log.gif" style={{width:700, height:'auto'}}/></div>

将开发板平放在桌面上，按下板载 **KEY** 按钮：示例程序会打印 `re-cal (keep still...)`，再次测量偏移量，然后角度会回到接近零的位置。

:::tip
`yaw` 是相对值，而不是绝对值。板子上没有磁力计，所以示例程序只知道自从上次重置滤波器以来转过了多少角度——它完全不知道哪边是北。按下 **KEY** 可以重新归零，并且在长时间运行时要预期会有缓慢漂移。
:::

### 重新归零与调参

陀螺仪的读数永远不会完全为零，剩余的偏移会被积分成缓慢漂移的 `yaw`。示例程序会在开发板保持静止时测量该偏移（也就是那 18 秒的预热时间），并且可以通过 **KEY** 按需重新测量——无需重新烧录程序。

示例程序顶部的四个 `#define` 用于在默认值不合适时进行调整。上面的日志就是使用默认值得到的。

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>常量</th><th>默认值</th><th>在以下情况调整</th></tr>
  </thead>
  <tbody>
    <tr><td>`KP`</td><td>2.0</td><td>倾斜动作跟随太慢（调高），或者角度抖动（调低）。</td></tr>
    <tr><td>`STILL_DPS`</td><td>1.0</td><td>在开发板平放时 `yaw` 仍然漂移（调低），或者缓慢而刻意的转动被误判为静止（调高）。</td></tr>
    <tr><td>`BIAS_ALPHA`</td><td>0.01</td><td>漂移很快又出现（调高）——但真正的缓慢旋转会被拉向零。</td></tr>
    <tr><td>`CALIB_MS`</td><td>6000</td><td>重新归零的重复性不够好（调高），代价是按下 **KEY** 后需要等待更久。</td></tr>
  </tbody>
</table>

## 实验 2：通过 BLE 控制编码器电机 {#exp-2-ble}

该示例程序将开发板变成一个 BLE 外设，并通过计数编码器边沿来驱动 M1 电机，因此指令会对应精确的转数，而不是固定的运行时间。写入 `set 1` 时，它会转动十圈后停止；写入 `set 1 20` 时，它会转动二十圈。

位置环是其中有趣的部分。`execCmd()` 从当时的编码器计数中取得参考值（`gTarget = gStart + dir × revs × 4848`），而 `loop()` 会在计数达到该值时停止电机，因此不会把一次的超调累积到下一次动作中。编码器边沿在中断中通过一个 16 项的正交表进行解码。BLE 写入发生在 Bluetooth 任务中，因此它们会被推入一个 4 槽队列，由 `loop()` 执行——电机始终只在一个线程中被驱动。`MOTOR_INVERT` 用于修正驱动极性，使得正占空比始终增加计数，如果计数反向变化，保护机制会中止本次动作。

硬件连接只需要一根线缆——无需跳线、无需面包板：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment2_hardware_connection.jpg" style={{width:700, height:'auto'}}/></div>

**步骤 1. 创建示例程序**

在 Arduino IDE 中，打开 **File > New Sketch**，删除模板代码，然后粘贴下面的示例程序：

<details>

<summary> 完整代码 </summary>

```c
/* SPDX-License-Identifier: MIT */
/* Experiment 2: BLE Encoder Motor, BLE | Serial -> M1 encoder motor, exact position move.
 *   set 1  forward 10 rev    set 0  stop (coast)    set 1 20  forward 20 rev
 *   set -1 reverse 10 rev    revs = 1..255, default REVS_PER_CMD
 * target = count_now + dir * revs * 4848 counts, so overshoot never accumulates.
 * The move is measured when the command is executed (BLE writes are queued, so
 * that is at most one loop period after arrival). Encoder: 4848 counts/rev (x4
 * quadrature). Commands are case-insensitive.
 * BLE: "XIAO Robot Kit", service d3f1e2a4-0000-..., char d3f1e2a4-0001-... (WRITE|WRITE_NR). */

#include <Arduino.h>
#include <string.h>
#include <stdio.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEAdvertising.h>

#define PIN_M1_IN1          2      /* D1 */
#define PIN_M1_IN2          3      /* D2 */
#define PIN_ENC_A           4      /* D3 */
#define PIN_ENC_B           41     /* D14 */

#define MOTOR_PWM_FREQ      20000
#define MOTOR_PWM_RES       10
#define DEAD_ZONE           15     /* |duty| below this coasts */
#define RUN_DUTY            70     /* duty % while moving */
/* Drive polarity calibration: +duty MUST increase the encoder count, otherwise the
 * position loop can never converge. Measured on this board: +duty decreased the
 * count, hence MOTOR_INVERT = 1. If `set 1` spins the wrong way physically, swap
 * the two M1 wires AND set this to 0 (both changes together keep the loop valid). */
#define MOTOR_INVERT        1

#define REVS_PER_CMD        10     /* default travel of `set ±1`; `set 1 <n>` overrides */
#define COUNTS_PER_REV      4848   /* 12 PPR x 4 quadrature x 101 gear */
#define GUARD_REVS          2      /* max wrong-way travel before abort (capped by revs) */
#define CMD_MAX_LEN         32     /* longest accepted command line, Serial and BLE */

#define SERVICE_UUID        "d3f1e2a4-0000-4b6e-9c1d-5a7b8c9d0e1f"
#define CHARACTERISTIC_UUID "d3f1e2a4-0001-4b6e-9c1d-5a7b8c9d0e1f"
#define BLE_DEVICE_NAME     "XIAO Robot Kit"

/* command = run state; "stop" is simply the command to go back to idle */
enum : uint8_t { CMD_NONE = 0, CMD_FWD, CMD_REV };
/* Names printed in the telemetry line, indexed by the run state. */
static const char *const kStateName[] = { "IDLE", "FWD", "REV" };

/* The move is a target count, not a duration: execCmd() sets gTarget from the
 * count at that instant, and loop() stops the motor when the count gets there. */
static uint8_t gState  = CMD_NONE;   /* loop only */
static int32_t gTarget = 0;          /* absolute encoder count to reach */
static int32_t gStart  = 0;          /* count when the current move began */
static int32_t gGuard  = 0;          /* wrong-way abort distance, in counts */

/* 4-slot queue of packed commands ((revs<<8)|cmd): BLE task writes, loop reads */
#define CMD_QUEUE_LEN 4
static volatile uint16_t gQueue[CMD_QUEUE_LEN];
static volatile uint8_t gQHead = 0, gQTail = 0;

/* quadrature x4 transition table: (prev<<2)|next -> step */
static const int8_t kQuad[16] = { 0, 1, -1, 0,  -1, 0, 0, 1,  1, 0, 0, -1,  0, -1, 1, 0 };
static volatile int32_t encCount = 0;
static volatile uint8_t encState = 0;

static void IRAM_ATTR onEncoderChange() {
    uint8_t n = (uint8_t)((digitalRead(PIN_ENC_A) << 1) | digitalRead(PIN_ENC_B));
    encCount += kQuad[(encState << 2) | n];
    encState  = n;
}

static int32_t readEnc() { noInterrupts(); int32_t c = encCount; interrupts(); return c; }

/* Called from the BLE task. Producers only append; loop() is the consumer, so
 * the motor is driven from one thread. A full queue drops the command. */
static void pushCmd(uint16_t packed) {
    uint8_t h = gQHead;
    if ((uint8_t)(h - gQTail) >= CMD_QUEUE_LEN) return;   /* full: drop */
    gQueue[h % CMD_QUEUE_LEN] = packed;
    gQHead = (uint8_t)(h + 1);
}

/* duty -100..100, 0 = coast, +duty = count increasing */
static void motorSet(int duty) {
    if (MOTOR_INVERT) duty = -duty;
    if (duty >  100) duty =  100;
    if (duty < -100) duty = -100;
    if (duty > -DEAD_ZONE && duty < DEAD_ZONE) duty = 0;
    uint32_t d = (uint32_t)((duty < 0 ? -duty : duty) * ((1u << MOTOR_PWM_RES) - 1) / 100);
    ledcWrite(PIN_M1_IN1, duty > 0 ? d : 0);
    ledcWrite(PIN_M1_IN2, duty < 0 ? d : 0);
}

/* all motor action happens here, in the loop task. packed = (revs<<8)|cmd,
 * with revs already guaranteed to be 1..255 by parseCmd() */
static void execCmd(uint16_t packed) {
    uint8_t cmd  = (uint8_t)(packed & 0xFF);
    int32_t revs = (int32_t)(packed >> 8);
    if (cmd == CMD_NONE) {
        gState = CMD_NONE;
        motorSet(0);
        Serial.println("stop (coast)");
        return;
    }
    gState = cmd;
    int8_t  dir = (cmd == CMD_FWD) ? +1 : -1;
    gStart  = readEnc();
    /* Reference from the current count, so a past overshoot never adds up. */
    gTarget = gStart + dir * revs * COUNTS_PER_REV;
    gGuard  = (revs < GUARD_REVS ? revs : GUARD_REVS) * COUNTS_PER_REV;
    motorSet(dir * RUN_DUTY);
    Serial.printf("go %s %ld rev (from %ld target %ld)\n", dir > 0 ? "fwd" : "rev",
                  (long)revs, (long)gStart, (long)gTarget);
}

/* parse "set N [revs]" -> packed (revs<<8)|CMD_*, 0 if invalid (case tolerant) */
static uint16_t parseCmd(const char *s) {
    char buf[CMD_MAX_LEN];
    strncpy(buf, s, sizeof(buf) - 1);
    buf[sizeof(buf) - 1] = '\0';
    for (char *p = buf; *p; p++) if (*p >= 'a' && *p <= 'z') *p -= 32;

    int n = 0, revs = 0;
    /* 3-digit width caps keep a long digit run from overflowing int */
    if (sscanf(buf, "SET %3d %3d", &n, &revs) < 1) {
        Serial.println("bad cmd (set 1 | set 0 | set -1 [revs])");
        return 0;
    }
    uint8_t cmd = (n > 0) ? CMD_FWD : (n < 0) ? CMD_REV : CMD_NONE;   /* 0 = stop */
    if (revs < 1 || revs > 255) revs = REVS_PER_CMD;   /* out of range -> default */
    return (uint16_t)(((uint16_t)revs << 8) | cmd);
}

/* BLE write -> parse -> queue. Runs in the Bluetooth task, never in loop(). */
class CmdCallbacks : public BLECharacteristicCallbacks {
    void onWrite(BLECharacteristic *p) override {
        String v = p->getValue();
        uint16_t c = v.length() ? parseCmd(v.c_str()) : (uint16_t)0;
        if (c) pushCmd(c);
    }
};

/* BLE stops advertising on connect and never resumes it: re-arm every time */
static volatile bool gConnected = false;   /* written from the BLE task */
static volatile bool gAdvActive = false;

static void startAdvertising() {
    BLEAdvertising *adv = BLEDevice::getAdvertising();
    adv->setScanResponse(true);

    BLEAdvertisementData advData;                       /* primary packet */
    advData.setFlags(0x06);                             /* general discoverable */
    advData.setCompleteServices(BLEUUID(SERVICE_UUID));
    adv->setAdvertisementData(advData);

    BLEAdvertisementData respData;                      /* scan response: full name */
    respData.setName(BLE_DEVICE_NAME);
    adv->setScanResponseData(respData);

    BLEDevice::startAdvertising();
    gAdvActive = true;
}

class ServerCallbacks : public BLEServerCallbacks {
    void onConnect(BLEServer *) override {
        gConnected = true;
        gAdvActive = false;            /* the stack stopped advertising */
        Serial.println("[BLE] connected");
    }
    void onDisconnect(BLEServer *) override {
        gConnected = false;
        gAdvActive = false;            /* loop() re-arms the advertising */
        Serial.println("[BLE] disconnected -> will re-advertise");
    }
};

static bool bleInit() {
    if (!BLEDevice::init(BLE_DEVICE_NAME)) return false;
    BLEServer *srv = BLEDevice::createServer();
    srv->setCallbacks(new ServerCallbacks());
    BLEService *svc = srv->createService(SERVICE_UUID);
    BLECharacteristic *ch = svc->createCharacteristic(
        CHARACTERISTIC_UUID, BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR);
    ch->setCallbacks(new CmdCallbacks());
    svc->start();
    startAdvertising();
    return true;
}

void setup() {
    Serial.begin(115200);
    delay(200);
    Serial.println("Experiment 2: BLE Encoder Motor (M1 D1/D2, enc D3/D14)");

    pinMode(PIN_M1_IN1, OUTPUT); digitalWrite(PIN_M1_IN1, LOW);
    pinMode(PIN_M1_IN2, OUTPUT); digitalWrite(PIN_M1_IN2, LOW);
    pinMode(PIN_ENC_A, INPUT_PULLUP);
    pinMode(PIN_ENC_B, INPUT_PULLUP);
    encState = (uint8_t)((digitalRead(PIN_ENC_A) << 1) | digitalRead(PIN_ENC_B));
    attachInterrupt(digitalPinToInterrupt(PIN_ENC_A), onEncoderChange, CHANGE);
    attachInterrupt(digitalPinToInterrupt(PIN_ENC_B), onEncoderChange, CHANGE);

    /* 20 kHz sits above the audible range, so the motor does not whine. */
    ledcAttach(PIN_M1_IN1, MOTOR_PWM_FREQ, MOTOR_PWM_RES);
    ledcAttach(PIN_M1_IN2, MOTOR_PWM_FREQ, MOTOR_PWM_RES);
    motorSet(0);

    if (!bleInit()) { Serial.println("BLE init failed"); while (1) delay(1000); }

    Serial.printf("BLE up: name=%s\n  service=%s\n  char(WRITE)=%s\n",
                  BLE_DEVICE_NAME, SERVICE_UUID, CHARACTERISTIC_UUID);
    Serial.println("phone: scan with nRF Connect / LightBlue (not system Bluetooth)");
    Serial.println("cmds: set 1 | set 0 | set -1   (optional revs: set 1 20)");
}

void loop() {
    static String   line;
    static uint32_t tPrint = 0, tBlue = 0;
    static int32_t  lastCount = 0;
    uint32_t now = millis();

    /* local Serial command (same task as the consumer, so run it directly) */
    while (Serial.available()) {
        char c = (char)Serial.read();
        if (c == '\n' || c == '\r') {
            line.trim();
            if (line.length()) {
                uint16_t cmd = parseCmd(line.c_str());
                if (cmd) execCmd(cmd);
            }
            line = "";
        } else if (line.length() < CMD_MAX_LEN - 1) {
            line += c;
        }
    }

    /* drain BLE commands */
    while (gQTail != gQHead) {
        uint16_t cmd = gQueue[gQTail % CMD_QUEUE_LEN];
        gQTail = (uint8_t)(gQTail + 1);
        execCmd(cmd);
    }

    /* reached target? also abort if it runs the wrong way (polarity/encoder fault) */
    if (gState != CMD_NONE) {
        int32_t c   = readEnc();
        int32_t dir = (gState == CMD_FWD) ? +1 : -1;
        if (dir * (gTarget - c) <= 0) {
            Serial.printf("done: %.2f rev, enc=%ld (%.2f rev past target)\n",
                          (double)(dir * (c - gStart)) / COUNTS_PER_REV, (long)c,
                          (double)(dir * (c - gTarget)) / COUNTS_PER_REV);
            execCmd(CMD_NONE);
        } else if (dir * (c - gStart) < -gGuard) {
            Serial.println("ABORT: motor turns the wrong way (check MOTOR_INVERT / wiring)");
            execCmd(CMD_NONE);
        }
    }

    /* keep the device discoverable */
    if (now - tBlue >= 1000 && !gConnected && !gAdvActive) {
        tBlue = now;
        startAdvertising();
        Serial.println("[BLE] advertising restarted");
    }

    /* telemetry: one line every 200 ms, so a move can be watched converging */
    if (now - tPrint >= 200) {
        int32_t c  = readEnc();
        float   dt = (now - tPrint) / 1000.0f;
        float   rpm = dt > 0.0f
                    ? (float)(c - lastCount) * 60.0f / ((float)COUNTS_PER_REV * dt) : 0.0f;
        lastCount = c;
        tPrint    = now;
        Serial.printf("state=%s count=%ld rpm=%.1f remain=%ld (%.2f rev) target=%ld\n",
                      kStateName[gState], (long)c, rpm,
                      (long)(gTarget - c),
                      (double)(gTarget - c) / COUNTS_PER_REV, (long)gTarget);
    }

    delay(5);
}
```

</details>

**步骤 2. 上传草稿**

确认 **Tools > Board** 为 `XIAO_ESP32S3_PLUS`，并且 **Tools > Port** 显示你的开发板，然后点击 **Upload**（→）。

**步骤 3. 通过 Bluetooth LE 发送指令**

该草稿会以 **XIAO Robot Kit** 的名称进行广播并等待写入。你手机系统的蓝牙设置无法向特征写入数据，因此你需要一个 BLE 扫描器应用——下面的演示使用 **nRF Connect**：

- Android: [nRF Connect](https://play.google.com/store/apps/details?id=no.nordicsemi.android.mcp&hl=en)
- iOS: [nRF Connect](https://apps.apple.com/us/app/nrf-connect-for-mobile/id1054362403)

:::note
nRF Connect 是由 Nordic Semiconductor 发布的第三方应用。它不是套件的一部分，Seeed Studio 不对其进行维护，上面两个链接指向的是官方应用商店页面。*nRF Connect* 是 Nordic Semiconductor 的商标。
:::

然后按照这四张截图操作：扫描并连接 **XIAO Robot Kit**，打开 **Unknown Service**，并在写入字段中输入一条指令。保持数据格式为 **UTF-8** 而不是十六进制。

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment2_nrfconnect_scan_and_connect.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment2_nrfconnect_open_characteristic.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment2_nrfconnect_write_format.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment2_nrfconnect_send_command.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

写入以下任意一行——串口监视器也接受相同的指令，因此你可以完全跳过手机：

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>指令</th><th>电机的动作</th></tr>
  </thead>
  <tbody>
    <tr><td>`set 1`</td><td>正转 10 圈，然后停止。</td></tr>
    <tr><td>`set -1`</td><td>反转 10 圈，然后停止。</td></tr>
    <tr><td>`set 1 20`</td><td>正转 20 圈。第二个数字是转数，范围 1–255。</td></tr>
    <tr><td>`set 0`</td><td>立即停止并让电机滑行。</td></tr>
  </tbody>
</table>

指令不区分大小写，如果指令中没有指定圈数，则使用默认的 10 圈。

### 读取日志

以 **115200** 打开 **Serial Monitor**。草稿在启动时会打印一次其 BLE 名称和 UUID，然后每条指令打印一行，并且每 200 ms 打印一行遥测数据。下面是从手机开始的一次会话示例：

```
[BLE] connected
go fwd 10 rev (from 0 target 48480)
state=FWD count=14400 rpm=150.0 remain=34080 (7.03 rev) target=48480
done: 10.00 rev, enc=48480 (0.00 rev past target)
```

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment2_ble_encoder_motor_log.gif" style={{width:700, height:'auto'}}/></div>

## 实验 3：按键切换 RGB LED {#exp-3-led}

这里同样没有使用 LED 库：`show()` 手动构建比特流并将其交给 ESP32-S3 的 RMT 外设，由硬件定时重放。WS2812 协议几乎不允许抖动，忙等待循环根本无法满足要求。

各个部分都很小。`putBit()` 将一位转换为一个 1.25 µs 的 RMT 符号，`putByte()` 以 MSB 优先的顺序发出 8 位，而每个 LED 需要按绿、红、蓝的顺序接收数据。`sweepStep()` 每隔 `SWEEP_MS` 重绘一次灯带，使颜色变化沿着灯带缓慢爬行，`pollButton()` 对 KEY 进行消抖并请求下一个调色板条目，这两者都从 `loop()` 中被调用——没有任何阻塞，因此在读取按键的同时，扫动效果会持续运行。

:::note
本实验中使用的灯板是来自 **CH Maker Ed** 的 WS2812 灯板，是第三方产品。它不是套件的一部分——需要你自备——并且不要求一定是这块板：草稿只发送标准的 WS2812 比特流，因此任何接到 `D13` 的 WS2812 灯板都会有相同的表现。
:::

**步骤 1. 创建草稿**

在 Arduino IDE 中打开 **File > New Sketch**，删除模板代码，然后粘贴下面的草稿。

在上传前，将 `LED_COUNT` 设置为你灯板上的 LED 数量；草稿默认值为 `8`。只会为这么多 LED 生成数据，因此更长的灯带在 `LED_COUNT` 之后会保持熄灭，而对于更短的灯带，多余的数据不会被任何 LED 接收。

<details>

<summary> 完整代码 </summary>

```c
/* SPDX-License-Identifier: MIT */
/* Experiment 3: Button-Switched RGB LED - press KEY and the whole WS2812 strip switches to the next color,
 * but the LEDs turn over one at a time: LED0 first, then one more every
 * SWEEP_MS, so the change crawls along the strip instead of jumping. The palette
 * loops OFF -> RED -> GREEN -> BLUE. The sweep is non-blocking, so a press
 * arriving mid-sweep is simply ignored.
 * Zero library, core RMT only. Button KEY = D11/GPIO38 (active low), strip = D13.
 */

#include <Arduino.h>
#include <esp32-hal-rmt.h>

/* ── pins ── */
#define PIN_WS2812  40          /* D13, strip data in */
#define PIN_BUTTON  38          /* D11 / KEY, low while pressed */

/* ── strip size and WS2812 bit timing ── */
#define LED_COUNT   8           /* raise if your strip has more LEDs */
#define RMT_TICK_HZ 20000000u   /* 20 MHz: one RMT tick is 50 ns */
#define T1H         16          /* 16 * 50 ns = 800 ns high */
#define T1L         9           /*  9 * 50 ns = 450 ns low */
#define T0H         8           /*  8 * 50 ns = 400 ns high */
#define T0L         17          /* 17 * 50 ns = 850 ns low */
#define RESET_US    60          /* low for > 50 us latches the frame */

/* ── behavior ── */
#define SWEEP_MS    60          /* time between two LEDs during a change */
#define DEBOUNCE_MS 10          /* the button must be stable that long */

/* Palette, cycled in order; index 0 is "off". */
static const uint8_t kPalette[][3] = {
    {0, 0, 0}, {255, 0, 0}, {0, 255, 0}, {0, 0, 255},
};
#define N_COLOR ((uint8_t)(sizeof(kPalette) / sizeof(kPalette[0])))

/* 24 RMT symbols per LED: 8 bits each of G, R and B. */
static uint8_t sPix[LED_COUNT][3];              /* r, g, b of every LED */
static rmt_data_t sFrame[LED_COUNT * 24];       /* RMT symbols, 24 bits per LED */

/* Sweep state: which palette entry, which LED is next, when it is due. */
static uint8_t gColor = 0;          /* palette index being painted */
static uint8_t gNext = LED_COUNT;   /* next LED to paint; LED_COUNT = idle */
static unsigned long gStepAt = 0;   /* millis() when the next LED is due */

/* One bit = level0/duration0 then level1/duration1, 1.25 us in total. */
static void putBit(rmt_data_t *d, uint8_t b) {
    d->duration0 = b ? T1H : T0H;
    d->duration1 = b ? T1L : T0L;
    d->level0 = 1;
    d->level1 = 0;
}

/* Encode 8 bits MSB first and return the next free symbol. */
static rmt_data_t *putByte(rmt_data_t *d, uint8_t v) {
    for (int8_t i = 7; i >= 0; i--) putBit(d++, (uint8_t)((v >> i) & 1u));
    return d;
}

/* Push the whole strip as GRB, then hold the line low to latch the frame. */
static void show() {
    rmt_data_t *d = sFrame;
    for (uint8_t n = 0; n < LED_COUNT; n++) {
        d = putByte(d, sPix[n][1]);   /* G */
        d = putByte(d, sPix[n][0]);   /* R */
        d = putByte(d, sPix[n][2]);   /* B */
    }
    /* One call sends the whole frame; the RMT hardware holds the bit timing. */
    rmtWrite(PIN_WS2812, sFrame, (size_t)LED_COUNT * 24, 100);
    delayMicroseconds(RESET_US);
}

/* Switch to the next palette color; ignored while a sweep is still running. */
static void nextColor() {
    if (gNext < LED_COUNT) return;
    gColor = (uint8_t)((gColor + 1) % N_COLOR);
    gNext = 0;
    gStepAt = millis();             /* the next loop paints LED0 */
}

/* Paint the next LED once its slot has come up. */
static void sweepStep() {
    if (gNext >= LED_COUNT) return;
    unsigned long now = millis();
    if ((long)(now - gStepAt) < 0) return;          /* wrap-safe "not yet" */
    for (uint8_t k = 0; k < 3; k++) sPix[gNext][k] = kPalette[gColor][k];
    show();
    gNext++;
    gStepAt = now + SWEEP_MS;
}

/* Falling edge = one trigger (raw/stable start as "released", so a button held
 * down at power-up counts as one press and then waits for a new edge). */
static void pollButton() {
    static bool raw = false, stable = false;
    static unsigned long changedAt = 0;
    bool pressed = (digitalRead(PIN_BUTTON) == LOW);
    if (pressed != raw) { raw = pressed; changedAt = millis(); }
    if (raw == stable || millis() - changedAt < DEBOUNCE_MS) return;
    stable = raw;
    if (stable) nextColor();
}

void setup() {
    pinMode(PIN_BUTTON, INPUT_PULLUP);
    pinMode(PIN_WS2812, OUTPUT);
    digitalWrite(PIN_WS2812, LOW);   /* idle low until the first frame */
    rmtInit(PIN_WS2812, RMT_TX_MODE, RMT_MEM_NUM_BLOCKS_4, RMT_TICK_HZ);
    rmtSetEOT(PIN_WS2812, 0);        /* keep the line low between frames */
    show();                          /* sPix is zero-initialized = dark strip */
}

void loop() {
    pollButton();
    sweepStep();
    delay(1);
}
```

</details>

**步骤 2. 上传草稿**

确认 **Tools > Board** 为 `XIAO_ESP32S3_PLUS`，并且 **Tools > Port** 显示你的开发板，然后点击 **Upload**（→）。

**步骤 3. 按下 KEY**

电路板一开始是熄灭的。每按一次 **KEY**，调色板前进一个步骤，LED 会依次变为新颜色，而不是同时全部改变：

- 第一次按：红色
- 第二次按：绿色
- 第三次按：蓝色
- 第四次按：再次熄灭

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Hardware_Experiments/Image/experiment3_button_rgb_sweep.gif" style={{width:700, height:'auto'}}/></div>

:::tip
如果在扫动效果尚未完成时按下按键，这次按压会被忽略——请等到最后一个 LED 完成变色后再按。
:::

## 常见问题

### 问题 1：横滚和俯仰正常，但偏航有漂移

答：有三种不同情况都会表现为偏航漂移，只有第一种是真正的故障。

- **在电路板移动时进行了归零。** 6 秒平均值存储了错误的偏移量。请保持电路板静止，然后再次按下 **KEY**。
- **仍处于前 18 秒内。** 目前还没有进行任何补偿，因此原始陀螺仪偏移会直接进入角度计算。一旦出现标题行 `roll=deg pitch=deg yaw=deg temp=C`，这一阶段就结束了。
- **在这块板子上，偏航是相对量。** 没有磁力计，所以它只知道自上次复位以来电路板转过了多少角度，长时间运行会产生漂移。当电路板保持静止时，静止跟踪器（`STILL_DPS` / `STILL_MS` / `BIAS_ALPHA`）会把剩余的角速度折回到偏置中，从而保持偏航稳定。一旦开始移动，它就无法再提供帮助。

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，确保您在使用我们产品的过程中尽可能顺畅。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
