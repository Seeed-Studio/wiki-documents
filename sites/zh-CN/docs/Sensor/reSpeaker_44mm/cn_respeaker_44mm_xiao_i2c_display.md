---
description: 在 reSpeaker XVF3800 44mm 上，使用 XIAO ESP32-S3 Plus 通过空闲的 D13 和 D3 焊盘及 U8g2 软件 I2C 驱动 128x64 SSD1306 OLED，避免干扰 D4/D5 上的 XVF3800 总线。
title: 适用于搭载 XIAO ESP32-S3 Plus 的 reSpeaker XVF3800 44mm 的 I2C OLED 显示屏
keywords:
  - reSpeaker 44mm
  - XIAO ESP32-S3 Plus
  - I2C 显示屏
  - SSD1306
  - U8g2
  - xvf3800
image: https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_case.png
slug: /respeaker_44mm_xiao_i2c_display
sku: 100066841,100065276
last_update:
  date: 11/25/2026
  author: Kasun Thushara
createdAt: '2026-11-25'
updatedAt: '2026-11-25'
url: https://wiki.seeedstudio.com/cn/respeaker_44mm_xiao_i2c_display/
---
# 适用于搭载 XIAO ESP32-S3 Plus 的 reSpeaker XVF3800 44mm 的 I2C OLED 显示屏

此程序使用 XIAO ESP32-S3 Plus 驱动一块 128×64 SSD1306 OLED，并在屏幕上显示 **你好！**。显示屏连接到空闲的 **D13** 和 **D3** 焊盘，U8g2 通过软件模拟 I2C 驱动与其通信，因此不会干扰 XIAO 与 XVF3800 在 D4/D5 上共享的 I2C 总线。在向更复杂的音频程序添加状态输出之前，可使用此程序确认显示屏接线和 U8g2 库是否正常。

<div class="video-container">
  <iframe width="800" height="400"
          src="https://www.youtube.com/embed/HLTmz5p59SM"
          title="reSpeaker XVF3800 44mm XIAO I2C OLED Display"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
  </iframe>
</div>

<p style={{textAlign: 'center'}}>
  <img src="https://files.seeedstudio.com/wiki/reSpeaker_44mm/respeaker_44mm_pcb_xiao.png" alt="reSpeaker XVF3800 44mm with XIAO ESP32-S3 Plus" width={300} height="auto" />
</p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reSpeaker-XMOS-XVF3800-4-Mics-Array-44mm-With-XIAO-ESP32S3-Plus-p-7088.html" target="_blank">
        <strong><span><font color={'FFFFFF'} size={"4"}> 立即获取 🖱️</font></span></strong>
    </a>
</div>

## 前提条件

- 已安装 ESP32 开发板支持包的 Arduino IDE。请参阅[软件准备](https://wiki.seeedstudio.com/cn/respeaker_44mm_xiao_getting_started/#软件准备)。
- 通过 **Sketch > Include Library > Manage Libraries** 安装 oliver 开发的 **U8g2** 库。
- 一块 128×64 SSD1306 I2C OLED 模块，默认地址为 `0x3C`。
- 四根跳线，分别用于 3V3、GND、SDA 和 SCL。
- 将开发板选择为 **XIAO_ESP32S3_Plus**，并选择端口号。

:::note
此程序不与 XVF3800 通信，因此任何固件镜像均可使用，包括 I2S 镜像。D4/D5 承载连接 XVF3800 的 I2C 总线，D12 承载其中断信号，因此显示屏改用空闲的 D13/D3 焊盘。
:::

## 接线

| OLED 引脚 | XIAO 焊盘 | ESP32-S3 GPIO |
|----------|----------|---------------|
| `VCC` | `3V3` | — |
| `GND` | `GND` | — |
| `SDA` | `D13` | GPIO40 |
| `SCL` | `D3` | GPIO4 |

请尽量使用较短的跳线。软件 I2C 驱动通过 CPU 控制信号线电平，因此导线过长或连接松动通常会导致显示屏空白或显示乱码。



## Arduino 程序

```c
#include <U8g2lib.h>

#define SDA_PIN D13
#define SCL_PIN D3

U8G2_SSD1306_128X64_NONAME_F_SW_I2C u8g2(
  U8G2_R0,
  SCL_PIN,
  SDA_PIN,
  U8X8_PIN_NONE
);

void setup() {
  u8g2.setI2CAddress(0x3C << 1);
  u8g2.begin();

  u8g2.clearBuffer();
  u8g2.setFont(u8g2_font_ncenB14_tr);
  u8g2.drawStr(10, 30, "HELLO!");
  u8g2.sendBuffer();
}

void loop() {
}
```

## 预期输出

OLED 亮起，并在屏幕上半部分显示 **你好！**：

```text
HELLO!
```




## 技术支持与产品讨论

感谢您选择我们的产品！我们致力于为您提供多种支持，确保您顺利使用我们的产品。我们提供多个沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
