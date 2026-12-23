---
description: XIAO Robot Kit 的应用示例——烧录网页遥控项目，通过浏览器页面驾驶小车；或烧录 BLE 固件，通过任意 BLE 工具驾驶小车。
title: 应用
keywords:
  - xiao robot kit
  - esp32s3
  - wi-fi remote control
  - web remote
  - battery monitoring
  - ble gatt
  - esp-idf
  - arduino sketch
  - robot application
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_application
sku: 100058302
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/cn/xiao_robot_kit_application/
---

# 应用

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

## 概览

两个示例，从最简单的开始——先通过浏览器页面驾驶小车，再通过 BLE 工具驾驶。两者都是相同的三步：烧录固件、连接设备、驾驶小车。

- **[应用 1：通过浏览器驾驶](#app-1-browser)** —— 开发板通过 Wi-Fi 提供自己的网页。无需安装任何东西。
- **[应用 2：发送 BLE 命令](#app-2-ble)** —— 开发板变成一个 BLE 外设，任何 BLE 客户端都可以向它写入命令。

两个项目都在[示例仓库](https://github.com/Seeed-Projects/XIAO-Robot-Kit)中，各占一个文件夹。想要修改小车的运动方式时再打开它们。引脚、接线和供电在[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/)和[硬件实验](https://wiki.seeedstudio.com/cn/xiao_robot_kit_hardware_experiments/)中已有介绍。

## 应用 1：通过 Wi-Fi 使用浏览器驾驶 {#app-1-browser}

烧录一个项目后，这套套件就会变成一个 Web 服务器：它提供的网页就是完整的遥控器，因此无需安装 App，也无需添加任何库。

### 所需器件

- 一套 **XIAO Robot Kit**，电池已充电并接在**电池接口**上——电机的电流需求超过 USB 口所能提供
- 一台与开发板处于同一 Wi-Fi 网络的手机或笔记本电脑
- 已按[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/)说明安装好 **esp32 core 3.x** 的 Arduino IDE
- 本项目运行所用的小车车体——如果你想自行打印，3D 文件位于[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/#resources)的 **Resources** 部分下的 **Mechanical Design**

### 设置你的 Wi-Fi

Wi-Fi 只在一个地方配置：`WIFI_SSID` 和 `WIFI_PASS`，位于 `examples/xiao_robot_kit_web_remote/src/app/car_config.h` 顶部的两行，目前都设为 `HelloWorld`。将它们替换为你自己的网络名称和密码——只有两者都与路由器匹配时开发板才会加入网络，而重新烧录到另一个网络时，也会改变开发板在启动时打印的地址。

:::tip
开发板只能加入 **2.4 GHz** 网络。如果你的路由器对两个频段使用同一个名称，请给 2.4 GHz 频段单独设置一个 SSID，并使用那个。
:::

### 烧录项目

- 在 Arduino IDE 中打开 `examples/xiao_robot_kit_web_remote/xiao_robot_kit_web_remote.ino`。
- 将 **工具 > 开发板 (Tools > Board)** 设置为 `XIAO_ESP32S3_PLUS`。
- 将 **工具 > 端口 (Tools > Port)** 设置为插入开发板后出现的那个端口。
- 点击 **Upload**（→）。

### 打开网页

以 115200 波特率打开串口监视器。开发板加入网络后会打印两行：分配到的 IP，以及网页的地址。路由器会分配自己的地址，因此下方截图中的地址不会与你的一致。

从你自己的日志中复制地址并粘贴到浏览器中。那一个一定可用。

先试试 `http://xiaorobot.local`：它更短、更好输入，而且即使 IP 变化也仍然可用，因为固件会通过 mDNS 自行广播这个名称。有些网络会屏蔽 mDNS，在那种情况下名称将无法解析——此时日志中的 IP 就是唯一入口。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_serial_log.jpg" style={{width:700, height:'auto'}}/></div>

### 驾驶小车

1. 打开小车电源并让它静止 3–5 秒：陀螺仪需要一次不受干扰的零速读数，如果这次被打扰，会再重试一次。
2. 按住某个方向键即可行驶，松开则停止。
3. 每当小车被拿起或碰撞后，在页面上按下 **CALIBRATE**，并保持小车静止直到 *Calibrating* 提示消失——这一步会重新对陀螺仪归零。
4. 按下中间的按键可立即停车——空格键和 Esc 也有同样效果。
5. **SET FORWARD** 将当前朝向设为新的前进方向；**HOLD** 会在没有按键时重复上一次的方向。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_phone_driving.gif" style={{width:320, height:'auto'}}/></div>

### 你应该看到什么

- 遥测数据以每秒五次的频率到达，一个日志窗口会镜像固件打印的所有内容，因此即使没有 USB 线连接也能观察小车。
- 电池一行会在电压旁显示原始 ADC 计数，例如 `ADC 2312 · 8.47 V`。
- 断开 Wi-Fi 链路后，小车会在 1.5 秒内自动停止。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_page_on_phone.jpg" style={{width:320, height:'auto'}}/></div>

:::tip
电池检测连接在**电池接口**上，而不是 5 V 输入上。BQ25886 PMIC 会对电池组进行充电和升压，因此仅接 USB-C 时，该接口就会读到 8.3–8.4 V——8.5 V 是正常值，而不是校准错误。固件将 8.40 V 视为满电，6.00 V 视为空电。
:::

## 应用 2：通过工具发送 BLE 命令 {#app-2-ble}

这个项目是一个 ESP-IDF 工程，而不是 Arduino sketch。它让套件变成一个带单个可写特征值的 BLE 外设，你写入的任何内容都会作为 `robot>` shell 接受的同一条命令来执行——手机就成了你现有固件的遥控器。

### 所需器件

- 一套 **XIAO Robot Kit** 和一根 USB-C 线
- 安装了 **ESP-IDF extension** 和 ESP-IDF **v6.1** 的 **VS Code**
- 手机上的 BLE 扫描器 App，例如 nRF Connect
- 本项目运行所用的小车车体——如果你想自行打印，3D 文件位于[快速上手](https://wiki.seeedstudio.com/cn/xiao_robot_kit_getting_started/#resources)的 **Resources** 部分下的 **Mechanical Design**

### 烧录固件

- 右键 `examples/xiao_robot_kit_ble_control` 文件夹并选择 **Open with Code**——从这一步开始扩展会接管该项目。
- 如果它询问目标芯片，请选择 `esp32s3`；如果询问端口，请选择插入开发板后出现的那个端口。
- 在 ESP-IDF 状态栏中点击 **Build**，然后点击 **Flash**。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_idf_build_bar.jpg" style={{width:700, height:'auto'}}/></div>

无需再做其他配置：16 MB Flash、8 MB PSRAM 和 USB Serial/JTAG 控制台都已经在 `sdkconfig.defaults` 中固定好了。

烧录完成后打开监视器——它会进入 `robot>` 提示符。输入 `drive 20 20`，然后输入 `stop`。如果小车会沿着线缆开走，说明固件没问题，剩下需要排查的就是无线部分。

### 连接并写入

1. 扫描并连接 **XIAO Robot Kit**——下方截图使用的是 **nRF Connect**，而[硬件实验中的实验 2](https://wiki.seeedstudio.com/cn/xiao_robot_kit_hardware_experiments/#exp-2-ble)对该 App 有更详细的介绍。
2. 打开服务 `a2f39c10-7e4b-4d21-8a61-0f3bc9d15001`，在其下选择唯一的特征值 `a2f39c11-7e4b-4d21-8a61-0f3bc9d15001`，并订阅通知。
3. 将写入格式保持为 **UTF-8**，并写入 `drive 20 20`。

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_scan.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write_format.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

两个车轮都会转动，并且该特征值会通知返回 `OK|drive 20 20|$`。写入 `stop` 以结束运行。

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_reply.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

Shell 不认识的命令会回复 `ERR|UNKNOWN|$`，运行失败的命令会回复 `ERR|EXEC|$`，而超过 63 字节的写入会回复 `ERR|LENGTH|$`——63 字节是单次写入所能承载的全部，因此一条满长度命令需要 66 的 ATT MTU。

开发板出厂时的名称是 **XIAO Robot Kit**。通过写入 `btname set XIAO-Robot-Kit-01` 来重命名它：名称长度为 1 到 26 个字符，可用字符为 `A-Z`、`a-z`、`0-9`、`.`、`_` 和 `-`，保存在 NVS 中，因此断电和重新烧录后仍会保留。

### 值得一试的命令

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>命令</th><th>作用</th></tr>
  </thead>
  <tbody>
    <tr><td>`drive <left> <right>`</td><td>开环 PWM，范围 `-100` 到 `100`，一直运行直到 `stop`</td></tr>
    <tr><td>`speed <left> <right>`</td><td>编码器 PID 上的同一范围：`100` 对应 5766 计数/秒的目标</td></tr>
    <tr><td>`stop`</td><td>取消当前运行的动作并关闭两个车轮</td></tr>
    <tr><td>`move_forward`, `spin_clockwise`</td><td>基于 IMU 测量：前者直行一秒，后者原地旋转 360°</td></tr>
    <tr><td>`rgb <r> <g> <b>`</td><td>10 像素灯带</td></tr>
  </tbody>
</table>

固件总共接受 45 条命令，仓库中的 `examples/xiao_robot_kit_ble_control/README.md` 文档记录了每一条命令。每条命令也都可以在 `robot>` shell 中使用，这是调试速度最快的地方。

### 安全

- 第一次测试时请将车轮抬离桌面，并让电源开关保持在触手可及的位置。
- 没有空闲超时：`drive`、`speed` 和预设会一直运行，直到收到 `stop` 或其他驱动命令。
- BLE 断开连接或 NimBLE 重置会停止所有电机并取消任何正在运行的预设。

## 常见问题

### Q1：页面无法在浏览器中打开

A：请先查看串口日志。如果没有 IP 行，说明开发板从未加入网络——请检查 SSID、密码以及 2.4 GHz 频段。如果日志中确实显示了 IP，但页面仍然无法加载，则说明请求没有到达开发板：可能是地址错误、手机在不同的网络上，或者路由器开启了 AP 隔离。

## 技术支持与产品讨论

感谢您选择我们的产品！我们将为您提供多种支持，以确保您在使用我们产品时的体验尽可能顺畅。我们提供多种沟通渠道，以满足不同的偏好和需求。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>