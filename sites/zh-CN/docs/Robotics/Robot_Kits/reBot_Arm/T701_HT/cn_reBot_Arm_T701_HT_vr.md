---
title: reBot Arm T701 HT VR 遥操作
sidebar_label: VR 遥操作
description: 使用 VR 手柄通过 USB 或 WiFi 串流控制 reBot Arm T701 HT 双臂，完成手柄数据检查、末端位姿跟随和夹爪控制。
keywords:
  - reBot
  - T701 HT
  - VR
  - Quest
  - Pico
  - 双臂遥操作
  - WebXR
slug: /rebot_t701_ht_vr
aliases: ["/rebot_t701_ht_quest"]
last_update:
  date: 12/22/2026
  author: liujunjie
---

import '/src/css/rebot-wiki-style.css';
import GitHubStarButton from '@site/src/components/robotics/GitHubStarButton';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reBot Arm T701 HT VR 遥操作

<div className="rebot-page">

<div align="center">
  <img
    width={800}
    height={586}
    style={{ height: 'auto', aspectRatio: '800 / 586', objectFit: 'contain', backgroundColor: '#000' }}
    src="https://files.seeedstudio.com/wiki/robotics/projects/rebot_arm/Getting_start/T701_HT/rebot-t701-ht-cover.webp"
    alt="reBot Arm T701 HT 双臂机器人"
  />
</div>

<GitHubStarButton
  owner="Seeed-Projects"
  repo="reBot-Arm-T701-SDK"
  fallbackCount={0}
  ariaLabel="在 GitHub 上为 T701-HT SDK 点亮 Star"
/>

使用 VR 左右手柄控制 T701 HT 对应侧的机械臂，支持末端位姿跟随和夹爪控制。头显浏览器通过 WebXR 读取手柄数据，经 WebSocket 发送到电脑，再由串流服务通过 UDP 转发给双臂控制程序。

:::note[设备支持]

本 Demo 已在 Quest 和 Pico 4 头显上测试，均可正常使用。两者均使用支持 WebXR 的头显浏览器，通过 WebXR → WebSocket → UDP 链路接入。下文以 Quest 为例，提供 USB 和 WiFi 两种连接方式。

:::

:::warning[Pico 安全空间与朝向要求]

使用 Pico 时，操作人员必须处于头显设置的 VR 安全空间内，并面向头显开机时的方向。若不在安全空间内，或朝向与开机时不一致，会导致关节映射错误。开始遥操作前，请先确认站位和朝向均符合要求。

:::

<section className="section-card">

## 环境与连接

按[快速开始](https://wiki.seeedstudio.com/cn/rebot_t701_ht_getting_started/#安装-sdk)安装 SDK，检查关节和夹爪反馈，确认零点。左臂接 CAN1，右臂接 CAN2。

准备 VR 头显和左右手柄。USB 模式另需 USB 数据线，WiFi 模式需头显与电脑连接同一局域网。

以下命令从 SDK 根目录执行。每次打开新终端后，先回到该目录并激活 `t701-ht` 环境。

```bash
conda activate t701-ht
```

### 检查连接

选择 USB 或 WiFi，完成对应的检查后再启动串流界面。

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB 有线">

Ubuntu 上如果尚未安装 ADB，先执行 `sudo apt install adb`。在头显上开启开发者模式和 USB 调试，用 USB 数据线连接电脑，然后运行以下命令。

```bash
adb devices
```

如果显示 `unauthorized`，在头显内允许 USB 调试，再次运行 `adb devices`。确认设备状态为 `device` 后再继续。

</TabItem>
<TabItem value="wifi" label="WiFi 无线">

将头显与电脑连接到同一局域网。WiFi 模式无需 USB 数据线或 ADB。

Ubuntu 上如果尚未安装 OpenSSL，先执行 `sudo apt install openssl`。然后查看电脑的局域网 IP 并检查 OpenSSL 版本。

```bash
hostname -I
openssl version
```

记下电脑与头显所在局域网的 IP 地址，跳过 Docker、VPN 等虚拟网卡地址。

</TabItem>
</Tabs>

</section>

<section className="section-card">

## 启动串流

在同一终端启动串流界面。

```bash
python Quest_controller_stream/quest_stream_tui.py
```

使用方向键上下选择字段、左右调整值，按 `E` 编辑地址或端口，按 `Enter` 执行按钮。首次启动默认为 WiFi / 8080；界面会保存设置，切换方式时先选择 **Stop Server**，再按对应标签设置模式和端口。

<Tabs defaultValue="usb" groupId="t701-vr-connection">
<TabItem value="usb" label="USB 有线">

#### 串流参数

| 设置 | 值 |
| --- | --- |
| Mode | USB |
| Force HTTPS | False |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |

#### 启动与访问

选择 **Start Server**。程序通过 `adb reverse` 将头显的 8080、8765 端口转发到电脑。在头显浏览器打开：

```text
http://localhost:8080/index.html?ws=ws://localhost:8765
```

网页的 WebSocket 输入框设为 `ws://localhost:8765`。USB 模式使用 **HTTP / WS**，无需 HTTPS 证书；这里的 `localhost` 通过 USB 转发到电脑。

#### 命令行启动（可选）

不使用串流界面时，可从 SDK 根目录执行以下命令，不要与界面服务同时运行：

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb auto
```

</TabItem>
<TabItem value="wifi" label="WiFi 无线">

#### 串流参数

| 设置 | 值 |
| --- | --- |
| Mode | WiFi |
| Force HTTPS | True |
| HTTP Host / Port | 0.0.0.0 / 8080 |
| WS Host / Port | 0.0.0.0 / 8765 |
| UDP IP / Port | 127.0.0.1 / 5005 |
| Verify Port | 5005 |
| Cert File | .certs/quest-controller.crt |
| Key File | .certs/quest-controller.key |

#### 启动与访问

选择 **Start Server**。WiFi 模式使用 **HTTPS / WSS**；证书和私钥不存在时，程序通过 OpenSSL 自动生成自签名证书。

在头显浏览器打开界面显示的 WiFi URL，并确认其中的 IP 是电脑的实际局域网 IP。例如电脑 IP 为 `192.168.1.100` 时：

```text
https://192.168.1.100:8080/index.html?ws=wss://192.168.1.100:8765
```

将示例 IP 替换为电脑实际 IP。首次访问时，按浏览器提示处理自签名证书并重新加载页面。网页的 WebSocket 输入框应为 `wss://电脑实际IP:8765`，不要使用 `localhost` 或 `ws://`。

`HTTP Host` 和 `WS Host` 中的 `0.0.0.0` 表示监听地址，不是头显的访问地址。串流和双臂控制在同一台电脑运行时，UDP 目标仍为 `127.0.0.1:5005`。

#### 命令行启动（可选）

不使用串流界面时，可从 SDK 根目录执行以下命令，不要与界面服务同时运行。`--adb never` 关闭 ADB 转发并自动启用 HTTPS / WSS。

```bash
python Quest_controller_stream/start_stream_server.py --http-host 0.0.0.0 --http-port 8080 --ws-host 0.0.0.0 --ws-port 8765 --udp-ip 127.0.0.1 --udp-port 5005 --adb never
```

</TabItem>
</Tabs>

按所选方式连接后，在头显网页点击 **Start XR Stream**。正常连接时：

| 页面状态 | 预期值 |
| --- | --- |
| WebSocket | Connected |
| XR | Running |
| 左右手柄 | Tracking |

网页会恢复已保存的 WebSocket 地址。切换连接方式后，检查输入框的协议、IP 和端口与所选标签一致，再保存设置。

</section>

<section className="section-card">

## 检查手柄数据

在电脑串流界面选择 **Start Verify**，移动左右手柄，确认包数持续增加、位姿和按键数据随操作变化。

确认后选择 **Stop Verify**，保持串流服务、所选的 USB 或 WiFi 连接和头显 XR 串流运行。Verify 与双臂控制程序使用同一个 UDP 5005 端口，不能同时接收。

| 终端按键 | 功能 |
| --- | --- |
| `1` / `2` / `3` / `4` | 打开 Controls、Left Hand、Right Hand、Logs 页面。 |
| `Tab` | 切换页面。 |
| `Q` | 停止串流服务并退出界面。 |

</section>

<section className="section-card">

## 启动双臂控制

:::warning[启动前清空运动范围]

先停止 Verify 和其他占用 UDP 5005 的接收程序。**程序收到首个可解析的手柄数据包就可能开始初始化，不等待两侧追踪都有效，也无需按下 Squeeze。** 正常启动时先移动左臂，再移动右臂。VR 初始姿态的 J7 电机目标为左侧 `+π/2`、右侧 `−π/2` rad。

启动前固定机械臂、取下负载，清空运动范围和回零路径。即使初始化中途失败，退出时也可能对已初始化的手臂下发回零指令。全程看护，避开关节和夹爪夹点。

:::

另开终端，从 SDK 根目录执行：

```bash
conda activate t701-ht
cd scripts
python t701_ht_vr_dual_cartesian_qp_control.py
```

等待双臂完成初始定位，终端显示“开始控制”后再操作手柄。

| 操作 | 机械臂行为 |
| --- | --- |
| 按住左 / 右手柄的 **Squeeze 握持键** | 对应侧机械臂跟随手柄位姿。 |
| 松开 **Squeeze** | 保持当前位置。 |
| 按住 Squeeze 时操作 **Trigger 扳机** | 控制对应侧夹爪开合。 |
| 按主按键（Quest 左 X、右 A，终端均提示 A） | 对应侧机械臂平滑复位到本次初始关节角。 |
| 在控制终端按 `Ctrl+C` | 尝试以 MIT 模式将关节和已连接的夹爪回零，再请求制动。回零期间再次按 `Ctrl+C` 可中断回零并请求制动。 |

当反馈持续刷新但关节或夹爪无法到位时，VR 回零没有固定超时。请核对各臂的回零结果和实际状态。控制程序退出后，在串流界面按 `Q` 停止服务并退出。

</section>

<section className="section-card">

## 常见问题

| 现象 | 检查与处理 |
| --- | --- |
| USB 网页打不开 | 确认 USB 调试已授权、`adb devices` 显示 `device`，串流服务已启动，并使用 `http://localhost:8080`。 |
| WiFi 网页打不开 | 确认头显与电脑处于同一局域网，使用 `https://电脑实际IP:8080`，按提示处理证书，并检查电脑允许 8080、8765 端口的连接。 |
| WebSocket 在 Connecting / Reconnecting 间切换 | USB 使用 `ws://localhost:8765`，Force HTTPS 为 False；WiFi 使用 `wss://电脑实际IP:8765`。检查网页是否恢复了另一种连接方式的旧设置。 |
| 无法监听 UDP 5005 | 停止 Verify、`udp_receiver_test.py` 或其他占用该端口的接收程序。 |
| 启动后 10 秒内未收到可解析的手柄数据包 | 程序在初始化机械臂前退出。检查 Start XR Stream、WebSocket 连接和 UDP 目标 `127.0.0.1:5005`。启动前另行确认双手柄均为 Tracking。 |
| 某一侧停止跟随 | 跟随期间，程序发现数据包已超过 250 ms 或该侧位姿无效时，会请求保持当前位置。立即松开 Squeeze。若持续按住，追踪恢复后可能自动继续跟随。 |
| 重置设置后连接方式变化 | Reset Defaults 或删除保存配置会恢复 WiFi / 8080。按所选标签重新设置模式和端口；切换模式不会自动恢复另一种方式的端口。 |

</section>

<section className="section-card">

## 桌面界面（可选）

桌面界面 `Quest_controller_stream/quest_stream_ui.py` 使用 `requirements.txt` 已列出的 `PyQt5`，配置保存在独立的 `.quest_stream_ui.json` 中。USB 和 WiFi 的协议与地址要求同上，请在桌面界面中单独设置。

</section>

</div>
