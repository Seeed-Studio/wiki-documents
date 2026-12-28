---
description: Wio-LR2021 Dev Kit 上基于 Zephyr 的开发板自检、使用 LVGL 的 SH1106 OLED、Grove SHT40 和 GC2145 摄像头示例。
title: Wio-LR2021 Dev Kit 外设示例
keywords:
  - Wio-LR2021
  - Zephyr
  - OLED
  - SH1106
  - LVGL
  - Grove
  - SHT40
  - GC2145
  - 摄像头
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_zephyr_peripheral_samples
sku: 100038329
type: project
sidebar_position: 2
toc_max_heading_level: 4
last_update:
  date: 11/26/2026
  author: David Du
createdAt: '2026-11-26'
updatedAt: '2026-11-26'
url: https://wiki.seeedstudio.com/cn/wio_lr2021_dev_kit_zephyr_peripheral_samples/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit 上的 Zephyr 外设示例

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

## 简介

工作区提供了多个用于测试套件非无线电硬件的示例，包括**开发板自检**、**OLED 显示屏测试**、**Grove 接口**和**摄像头测试**。每个示例都是完整的 Zephyr 应用程序，因此可以独立阅读、修改和烧录。

所有示例都遵循相同的流程：构建、烧录、查看控制台。每个示例都提供了构建命令；有关命令参数的说明，请参阅[使用 Zephyr 开发](/cn/wio_lr2021_dev_kit_zephyr_getting_started)。

:::tip
请按以下顺序运行示例。自检会验证其他三个应用程序所依赖的 I2C 和 SPI 接线。
:::

## 1. 开发板自检

这是新开发板上首先要运行的应用程序。它会检查`buses`、`GPIO expander`、`OLED`、`LED`、两个`buttons`和`LR2021 transceiver`，然后输出每个测试用例的结果。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_test -- -DBOARD_ROOT=../
west flash -d build_test
```

除按键测试要求您先按 **USER** 再按 **BOOT** 外，整个过程完全自动运行。按下复位按钮可重新运行全部测试。

:::note
本页面的控制台输出摘录省略了 Zephyr 前缀（`[00:00:00.320,000] <inf> board_test:`），仅保留消息文本，以便各行内容适合屏幕显示。
:::

如果所有外设均正常工作，您应该会在控制台中看到以下日志：

```bash title="Serial Output"
--- I2C0 bus, PCA9535 expander and SH1106 OLED ---
[PASS] I2C0 controller is ready
I2C scan found 2 device(s)
  0x21
  0x3d
[PASS] PCA9535 registers can be written and read back
--- User LED (PCA9535 P06, active low) ---
[PASS] LED reads back as on
...
--- USER (GPIO46) and BOOT (GPIO0) buttons ---
Press and hold the USER button (waiting up to 5000 ms)...
USER button press detected, release it now
--- SPI2 bus and LR2021 transceiver ---
LR2021 firmware version: 1.24
[PASS] Two consecutive GetVersion reads return the same version
================ TEST SUMMARY ================
  25 checks, 0 failed
```

每项检查都通过同一个辅助函数执行，因此计数器和日志格式始终保持一致：

```c title="src/main.c"
static bool check(bool condition, const char *description)
{
	checks_run++;

	if (condition) {
		LOG_INF("  [PASS] %s", description);
	} else {
		checks_failed++;
		LOG_ERR("  [FAIL] %s", description);
	}

	return condition;
}
```

I2C 扫描无需驱动支持：零长度写入仅传输地址字节，并报告设备是否应答。这就是 SMBus“快速命令”，它不会访问任何寄存器：

```c title="src/main.c"
static int i2c_probe_addr(uint16_t addr)
{
	return i2c_write(i2c0, NULL, 0, addr);
}
```

:::caution
如果 LR2021 缺失或 SPI 总线卡住，测试会报告 `FAIL` 并显示原始的 `GetVersion` 响应。测试会有意读取两次版本：如果结果始终为 `0x00` 或 `0xFF`，则表示总线短路或悬空，而不是无线电工作正常。
:::

## 2. OLED 和 LVGL

Wio-LR2021 Dev Kit 使用的 OLED 是一块 128x64 SH1106 显示屏，位于 I2C0 地址 `0x3d`。由于它使用 `ssd1306` 驱动，其设备树节点名为 `ssd1306_128x64`；它也是选定的 `zephyr,display` 设备，因此显示应用程序无需指定名称即可找到它。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_display_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_display -- -DBOARD_ROOT=../
west flash -d build_display
```

该应用程序运行五个测试用例：`device probe`、`blanking`、`six full-frame patterns`、`a LVGL screen` 和 `visual confirmation`，其中最后一项会等待 15 秒供您按下 **USER**。超时会标记为 `SKIP`，而不是失败，因此无人值守时测试仍可完成。

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/zephyr_oled_test.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

<br />

```bash title="Serial Output"
--- framebuffer patterns ---
[PASS] pattern 3: checkerboard
[PASS] pattern 6: border and cross
--- LVGL ---
[PASS] LVGL width matches the panel
[PASS] label widget created
[PASS] line widget created
--- visual confirmation ---
press the USER button within 15 s to confirm
[PASS] operator confirmed the panel output
```

LVGL 测试用例简要展示了 API 的用法：获取活动屏幕、创建控件，然后让 LVGL 进行渲染。单色显示屏除了 `CONFIG_LV_COLOR_DEPTH_1` 之外无需其他颜色设置：

```c title="src/main.c"
screen = lv_screen_active();

label = lv_label_create(screen);
lv_label_set_text(label, "LVGL OK");
lv_obj_set_style_text_color(label, lv_color_white(), 0);

line = lv_line_create(screen);
lv_line_set_points(line, line_points, ARRAY_SIZE(line_points));

/* Run a few refresh cycles so the widgets reach the panel. */
for (int i = 0; i < 5; i++) {
	lv_timer_handler();
	k_msleep(20);
}
```

:::tip
`lv_timer_handler()` 仅推进 LVGL 的内部状态。请定期调用它；如果无法等待，则调用 `lv_refr_now(NULL)`，否则显示屏会显示上一帧。
:::

## 3. Grove 传感器

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/grove_sht40.jpg" style={{width:400, height:'auto'}}/>
</div>

<br />

本示例使用 **Grove SHT40 传感器**。Grove 接口使用 `GPIO43` 和 `GPIO44` 上的 **I2C1**。这些引脚也与 **UART0** 共用，因此开发板设备树（DTS）中的 I2C1 默认禁用，示例必须通过覆盖配置启用它。控制台使用 USB-JTAG 控制器，因此禁用 UART0 不会造成影响。

```c title="boards/wio_lr2021_dev_kit_esp32s3_procpu.overlay"
/ {
	aliases {
		grove-sensor = &grove_sht40;
	};
};

&i2c1 {
	status = "okay";
	clock-frequency = <I2C_BITRATE_STANDARD>;
	pinctrl-0 = <&i2c1_default>;
	pinctrl-names = "default";

	grove_sht40: sht40@44 {
		compatible = "sensirion,sht4x";
		reg = <0x44>;
		repeatability = <2>;
		power-domains = <&grove_power_enable>;
	};
};

&uart0 {
	status = "disabled";
};

&pinctrl {
	i2c1_default: i2c1_default {
		group1 {
			pinmux = <I2C1_SDA_GPIO43>, <I2C1_SCL_GPIO44>;
			bias-pull-up;
			drive-open-drain;
			output-high;
		};
	};
};
```

`grove-sensor` 别名为应用程序提供了一个稳定的查找名称，接口由 **PCA9535** 的输出 `P04` 供电，该输出被建模为 `grove_power_enable` 稳压器，并作为电源域关联到传感器。稳压器核心会在驱动访问总线之前开启供电，因此应用程序无需手动控制 GPIO。

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_grove_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_grove -- -DBOARD_ROOT=../
west flash -d build_grove
```

自检通过后，应用程序每两秒采样一次，按下 **USER** 会立即额外采样一次：

```bash title="Serial Output"
--- Grove power rail (PCA9535 P04) ---
[PASS] Grove power rail is enabled
I2C1 scan found 1 device(s)
  0x44
[PASS] CRC-checked sample fetch completed
Temperature: 24.531250 C
Humidity:    41.187500 %RH
Sampling every 2000 ms, press the USER button for an immediate sample
Periodic sample: temperature=24.531250 C, humidity=41.187500 %RH
```

<br />

:::caution
切勿在中断上下文中访问 SHT40。示例的按键处理程序只会调度一个可延迟的工作项，同时对按键触点进行消抖：已处于待处理状态的按键操作不会被重复调度。
:::

## 4. 摄像头查看器

摄像头测试示例需要 **Media Hat**、扩展板和 Wi-Fi 二进制固件。它从 `GC2145` 采集 QVGA RGB565 帧，在 Wi-Fi 接入点上运行一个小型 HTTP 服务器，并允许同一网络上的任何浏览器观看视频流。

```c 
/* you will need the espressif hal blob for this sample */
west blobs fetch hal_espressif  
```

```bash
cd .../wio-lr2021-dev-kit-zephyr/wio_lr2021_dev_kit_camera_test
west build -p always -b wio_lr2021_dev_kit/esp32s3/procpu -d build_camera -- -DBOARD_ROOT=../ -DSHIELD=seeed_wio_lr2021_dev_kit_media_hat
west flash -d build_camera
```

应用程序首先运行包含五个用例的自检，只有通过后才会启动查看器。随后控制台会输出接入点的详细信息：

1. 将计算机连接到 Wi-Fi 网络 **Wio-LR2021-CAM**，密码为 **12345678**。
2. 在浏览器中打开 `http://192.168.4.1`。
3. 保持页面打开。上一帧绘制完成后，页面会立即获取新的一帧。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/camera_test.png" style={{width:1000, height:'auto'}}/>
</div>

<br />

```console
Wio-LR2021 Dev Kit camera test
--- device ---
  [PASS] GC2145 camera device is ready
  sensor: gc2145@3c
  negotiated RGB565 320x240, pitch 640, size 153600
  3 frames in 250 ms (12 fps), 0 truncated frame(s), 0 byte(s) lost
  15 checks, 0 failed
AP enabled: SSID "Wio-LR2021-CAM", browse to http://192.168.4.1
```

`GET /` 返回一个嵌入式 HTML 页面，`GET /frame` 返回一个 20 字节的帧头，后面紧跟直接来自摄像头缓冲区的原始 RGB565 帧：

| 字段 | 大小 | 含义 |
| --- | --- | --- |
| `magic` | 4 字节 | 帧标记，用于拒绝过期响应 |
| `width`, `height` | 各 2 字节 | 320 x 240 |
| `format` | 2 字节 | `CAMERA_FRAME_FMT_RGB565` |
| `flags` | 2 字节 | 保留，值为零 |
| `seq` | 4 字节 | 发布计数器；不连续表示丢帧 |
| `len` | 4 字节 | 负载字节数，`width * height * 2` |

服务器可同时为三个浏览器提供服务（`CONFIG_APP_MAX_HTTP_CLIENTS`），因此在第四台设备上打开页面之前，请先关闭一个标签页。

:::caution
摄像头使用 PSRAM 运行，示例针对 40 MHz 八线 PSRAM 进行了调优。请勿提高 PSRAM 时钟频率：此代码树中尚未为 ESP32-S3 实现 80 MHz 时序，帧处理流水线会开始丢失缓冲区。除非同时重新测量吞吐量，否则请保持 `CONFIG_ESP_SPIRAM_HEAP_SIZE` 和 DMA 描述符数量不变。
:::

## 故障排除

**问题 1：自检报告 I2C0 总线出现 `FAIL`**

地址为 `0x21` 的扩展器和地址为 `0x3d` 的 OLED 都必须响应。如果扫描结果为空，请检查开发板是否通过 USB-C 而非 Grove 接口供电，然后检查是否有在开发板通电时插入的扩展板：先断开电源，重新插好扩展板后再试。

**问题 2：未检测到 Grove 传感器**

**I2C1** 默认处于禁用状态，因此未使用覆盖配置构建时，扫描结果为空。请确认构建时使用了 `-DBOARD_ROOT=../`，并且模块插在 Grove 接口上，而不是排针上。扫描结果必须显示 `0x44`。

**问题 3：“west build”失败并提示“SHIELD ... not found”**

扩展板位于 `wio-lr2021-dev-kit-zephyr/boards/shields/` 中，因此只有同时传入 `-DBOARD_ROOT=../` 和 `-DSHIELD=` 时才能找到它。这两个参数都应放在 `west build` 命令行的 `--` 之后。

**问题 4：Wi-Fi 网络未出现**

只有自检通过且二进制文件就绪后，接入点才会启动。运行 `west blobs fetch hal_espressif`，使用 `-p always` 重新构建，并在出现 `AP enabled: SSID "Wio-LR2021-CAM"` 这一行后等待几秒，让无线模块完成启动，然后再次扫描网络。

## 资源

- 🔗 [Wio-LR2021 Dev Kit 的 Zephyr 工作区](https://github.com/DavidDu-Seeed/wio-lr2021-dev-kit-zephyr)

- 🔗 [Zephyr 设备驱动程序 API](https://docs.zephyrproject.org/latest/doxygen/html/group__io__interfaces.html)

- 📄 [Wio-LR2021 Dev Kit 主板原理图](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Schematic.pdf)

- 📄 [Wio-LR2021 Dev Kit Media HAT 原理图](https://files.seeedstudio.com/products/100038329/doc/Wio-LR2021_Dev_Kit_Media_HAT_Schematic.pdf)

- 🗃️ [硬件组件文档](https://files.seeedstudio.com/products/100038329/doc/Hardware_Component_Documentation.zip)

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
