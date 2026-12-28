---
description: 移動ロボットのフルスタックコース：1.1 reComputer ハードウェアプラットフォームとインターフェース
title: 1.1 reComputer ハードウェアプラットフォームとインターフェース
keywords:
  - reComputer
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /jetson_mobile_robot_hardware_platform_overview
last_update:
  date: 12/10/2026
  author: Youjiang
---

> 実験用コードと設定：[GitHub リポジトリ](https://github.com/Seeed-Projects/mobile-robot-full-stack-course/tree/main)。

# 1.1 J501 ハードウェアプラットフォームの概要とインターフェース

**学習目標**：ロボットのメインコントローラーとしての J501 のハードウェアアーキテクチャを理解し、主要なインターフェースの選択と配線を習得します。

**ハードウェア一覧**：reComputer Robotics J501（AGX Orin 32GB/64GB）、XT30 電源ケーブル、冷却ファンキット、デバッグ用シリアルケーブル、Ethernet ケーブル。

## 1.1.1 製品概要

reComputer Robotics J501X は、高度なロボット工学および産業用途向けに設計された高性能エッジ AI キャリアボードです。NVIDIA Jetson AGX Orin モジュール（32GB/64GB）に対応し、それぞれ [reComputer Robotics J5011](https://www.seeedstudio.com/reComputer-Robotics-J5011-with-GMSL-extension-board-p-6681.html) と [reComputer Robotics J5012](https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html) に相当します。MAXN モードでは最大 **275 TOPS** の AI 性能を発揮します。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.1_product_overview.png" alt="J501 product overview" /></div>

このキャリアボードは、1 基の 10GbE と 4 基の 1GbE Ethernet ポート、NVMe SSD 用の 2 基の M.2 Key M スロット、5G および Wi-Fi/BT モジュール用の M.2 スロット、複数の USB 3.0 ポート、4 基の CAN インターフェース（ネイティブ 2 基 + SPI-CAN 変換 2 基）、GMSL2 カメラ拡張、DI/DO、I2S、UART、RS485 を含む一式の I/O など、豊富な接続機能を備えています。これにより、複雑なマルチセンサーフュージョンやリアルタイム AI 処理に対応する強力なロボットの「頭脳」となります。

**JetPack 6.2.1** と Linux BSP がプリインストールされており、シームレスに導入できます。NVIDIA Isaac ROS、Hugging Face、PyTorch、ROS 2/1 などのフレームワークに対応しています。J501 は、大規模言語モデルによる意思決定と実際のロボット制御を組み合わせ、すぐに使えるインターフェースと最適化された AI フレームワークによって自律ロボットの開発を加速します。

## 1.1.2 主な特長

| 特長 | 説明 |
| ------- | ----------- |
| **高性能 AI** | Jetson AGX Orin 32/64GB モジュール、Ampere GPU、DLA エンジンを搭載し、最大 275 TOPS |
| **豊富な接続機能** | M.2 Key M × 2（NVMe）、Key E（WiFi/BT）+ Key B（5G）、10GbE × 1 + 1GbE × 4、USB 3.0 × 3、USB-C × 2 |
| **4 基の CAN-FD** | 電気的に絶縁されたネイティブ 2 基 + SPI-CAN 変換 2 基のインターフェース |
| **GMSL2 ビジョン** | 高速カメラ接続用の GMSL2 インターフェース 1 基（1 ポート） |
| **産業グレードの設計** | 19～48V DC 入力、動作温度 -10\~60°C、絶縁インターフェース、JetPack 6.2.1 プリインストール |
| **ロボット向け** | ROS 2/1 と Isaac ROS に対応、DI/DO、I2S、UART、RS485 を搭載し、AMR や自動化用途に最適化 |


## 1.1.3 仕様

### (1) Jetson AGX Orin システムオンモジュール

| 仕様 | J5011（32GB） | J5012（64GB） |
| ------------- | ------------ | ------------ |
| モジュール | NVIDIA Jetson AGX Orin 32GB | NVIDIA Jetson AGX Orin 64GB |
| AI 性能 | 200 TOPS | 275 TOPS |
| GPU | 1792 コア Ampere @ 930 MHz | 2048 コア Ampere @ 1.3 GHz |
| CPU | 8 コア Cortex-A78AE @ 2.0 GHz | 12 コア Cortex-A78AE @ 2.2 GHz |
| メモリ | 32GB 256 ビット LPDDR5 @ 204.8 GB/s | 64GB 256 ビット LPDDR5 @ 204.8 GB/s |
| 動画エンコード | 1× 4K60 / 3× 4K30 / 6× 1080p60 / 12× 1080p30（H.265） | 2× 4K60 / 6× 4K30 / 8× 1080p60 / 16× 1080p30（H.265） |
| 動画デコード | 1× 8K30 / 2× 4K60 / 4× 4K30 / 9× 1080p60 / 18× 1080p30（H.265） | 1× 8K30 / 3× 4K60 / 7× 4K30 / 11× 1080p60 / 22× 1080p30（H.265） |
| CSI カメラ | 最大 6 台のカメラ（16 仮想チャネル）、16 レーンの MIPI CSI-2、D-PHY 2.1（40Gbps）/ C-PHY 2.0（164Gbps）（注：モジュール自体の性能です。Robotics J501 キャリアボードには CSI コネクタが引き出されていないため、カメラは GMSL2 経由で接続します。M2.1 を参照） | 左に同じ |
| 寸法 | 100mm × 87mm、699 ピン Molex Mirror Mezz、サーマルプレート一体型 | 左に同じ |

### (2) J501 キャリアボードのインターフェース

| インターフェースの種類 | 仕様 |
| -------------- | ------------- |
| ストレージ | M.2 Key-M × 2（NVMe 2280）+ M.2 Key-B × 1（4G/5G） |
| ネットワーク | M.2 Key-E × 1（WiFi/BT）+ RJ45 10GbE × 1 + RJ45 1GbE × 4 |
| USB | USB 3.0 Type-A × 3 + USB-C 3.0 × 1（リカバリー）+ USB-C 2.0 × 1（デバッグ） |
| DI/DO/CAN | DI × 4 @12V + DO × 4 @40V + CAN-FD × 4（電気的に絶縁） |
| GMSL | Mini-Fakra × 2（最大 8 GMSL2 チャネル、オプション） |
| シリアルポート | DB9 × 2（RS232/422/485） |
| ディスプレイ | HDMI 2.1 × 1 |
| ファン | 12V × 1（2.54mm）+ 5V × 1（1.25mm JST） |
| ボタン | リカバリー × 1 + リセット × 1 |
| LED | LED × 3（電源、SSD、ユーザー LED） |
| RTC | CR1220 バッテリーホルダー × 1 + RTC 2 ピンヘッダー × 1 |
| 電源 | 19～48V DC（5.08mm 端子台、電源アダプターは付属しません） |
| 消費電力 | モジュールは最大 60W（MAXN）、システム全体のピークは最大 75W（周辺機器を含む） |
| 機械仕様 | 寸法 210×180×87mm（スタンドを含む）、重量 200g、卓上・壁面・レール取り付け（レールブラケットは付属品に含まれます） |
| 動作温度 | -10\~60°C（25W）/ -10\~55°C（MAXN） |
| ソフトウェア | JetPack 6.2.1 |
| 保証 / 認証 | 2 年 / RoHS、REACH、CE、FCC、UKCA、KC |

### (3) GMSL 拡張ボードの仕様（オプション）

| 項目 | 仕様 |
| ---- | ------------- |
| デシリアライザー | MAX96712 |
| GMSL インターフェース | Robotics-Fakra オスコネクタ × 2 |
| GMSL 入力 | 最大 8 台の GMSL2 カメラ |
| POC | 電力とデータの同時伝送に対応 |

## 1.1.4 ハードウェアの概要

以下の画像は J501 の実機の概要を示しています（このセクションでは reComputer Robotics J5011 を例に使用します。J5012 も同様です）。実機と見比べて、各部を確認してください。

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_top.png" alt="J501 hardware front" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_front.png" alt="J501 hardware back" /></div>

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.4_hardware_side.png" alt="J501 hardware side" /></div>

> **学習のヒント**：上の画像を実機と見比べ、次の主要なインターフェースの位置を確認してください：電源端子、USB-C デバッグポート、USB-C リカバリーポート、HDMI、Ethernet ポート（10G + 4×1G）、CAN 端子台、DB9 シリアルポート、M.2 スロット。

## 1.1.5 インターフェースの実践的な確認

このセクションでは、実際のコマンドを使って J501 の各種インターフェースを確認します。各コマンドの**実際の出力**は実機の J501 から取得したもので、参考として使用できます。

### (1) 接続方法

確認を始める前に、J501 との通信接続を確立する必要があります。ほとんどのコマンドは、接続方法が異なっても同じように動作します。この章では各例をどのホストで実行するかを示しているため、ご自身の環境に合わせて進めることができます。以下に一般的な 3 つの方法を紹介します。

**方法 1：HDMI + USB キーボード・マウス（最も直接的）**

HDMI ケーブルでモニターを J501 の HDMI ポートに接続し、USB キーボード・マウスを USB ポートに接続します。電源投入後、J501 のデスクトップ環境でターミナルを開き、直接操作します。初回起動時の設定や、グラフィカルインターフェースが必要な場合に適しています。

**方法 2：SSH リモート接続（この章で主に使用）**

Ethernet ケーブルで J501 をホスト PC に接続します（ネットワークアダプターを使って LAN に接続することもできます）。ホスト PC でネットワーク共有を設定し、J501 が IP アドレスを取得できるようにしてから（アドレスは各デバイスのサブネット設定によって異なります）、SSH でリモートログインします。参考として、配線と設定の手順を以下に示します。

1. **ネットワーク共有**：ホスト PC で NetworkManager を使用し、J501 に接続された Ethernet ポートを "shared" モードに設定します。J501 は DHCP 経由で IP アドレス `192.168.55.25` を取得します

```bash
# [Host PC terminal] List network connection names
nmcli connection show
# Find the name of the wired connection to the J501, e.g. "有线连接 1"

# [Host PC terminal] Set to shared mode
nmcli connection modify "有线连接 1" connection.autoconnect yes ipv4.method shared
nmcli connection up "有线连接 1"

# Verify: the J501 should obtain an IP in the 192.168.x.x subnet
ping 192.168.55.25
```

1. **鍵ペアの生成**：ホスト PC で `ssh-keygen -t ed25519` を実行し、ED25519 鍵ペアを生成します

```bash
# [Host PC terminal] Generate a key pair (just press Enter through the prompts)
ssh-keygen -t ed25519 -C "seeed@hostpc"
```

1. **公開鍵のコピー**：`ssh-copy-id seeed@192.168.55.25` を実行し、公開鍵を J501 に転送します

```bash
# [Host PC terminal] The first time, you need to enter the password of the seeed user on the J501 (default: seeed)
ssh-copy-id seeed@192.168.55.25
```

1. **SSH 設定の構成**：`~/.ssh/config` を編集し、以下の内容を追加します：

```bash
# [Host PC terminal] Write the SSH configuration
cat >> ~/.ssh/config << 'EOF'
Host J501
    HostName 192.168.55.25
    User seeed
    IdentityFile ~/.ssh/id_ed25519
    StrictHostKeyChecking no
EOF
```

1. **パスワードなしログインの確認**：

```bash
# [Host PC terminal] Simply run ssh J501 for passwordless login
ssh J501
# After success, the terminal prompt changes to seeed@seeed-desktop:~$
```

> **ヒント**：J501 に書き込みを行ったばかりの場合（セクション 1.2 を参照）、まず HDMI またはデバッグ用シリアルポート経由で接続し、ネットワーク設定の完了後に SSH に切り替えることができます。

**方法 3：デバッグ用シリアルポート**

J501 の USB-C 2.0 デバッグポートを USB-C デバッグケーブルで接続し、ホスト PC のシリアルポートツールを使用して接続します：

```bash
# [Host PC terminal] Connect to the debug serial port with picocom
picocom -b 115200 /dev/ttyUSB0
```

> このコースの以降のすべてのコマンドには実行場所が示されています。`[Host PC → J501 SSH]` はホスト PC から SSH 経由でリモート実行することを意味し、`[J501 local terminal]` は J501 のディスプレイまたはシリアル端末で直接実行することを意味します。

### (2) USB デバイスの確認

```bash
# [Host PC → J501 SSH]
ssh J501 'lsusb'
```

**実際の出力：**

```
Bus 002 Device 002: ID 0424:5744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
Bus 001 Device 004: ID 0424:2740 Microchip Technology, Inc. (formerly SMSC) Hub Controller
Bus 001 Device 014: ID 320f:5088 VXE VXE V87 2.4G Dongle
Bus 001 Device 013: ID 093a:2510 Pixart Imaging, Inc. Optical Mouse
Bus 001 Device 002: ID 0424:2744 Microchip Technology, Inc. (formerly SMSC) Hub
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
```

**解説：**

- **バス 001/002**：USB 2.0（480Mbps）と USB 3.0（5Gbps）の 2 つのバス
- **0424:5744/2744**：Microchip/SMSC USB ハブコントローラー（キャリアボードに内蔵）
- **320f:5088**：VXE V87 キーボードの 2.4G ドングル
- **093a:2510**：Pixart 光学マウス

### (3) ネットワークインターフェースの確認

```bash
# [Host PC → J501 SSH]
ssh J501 'ip link show'
```

**実際の出力：**

```
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
2: enp3s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:93 brd ff:ff:ff:ff:ff:ff
3: enp4s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:92 brd ff:ff:ff:ff:ff:ff
4: enp5s0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast state DOWN mode DEFAULT group default qlen 1000
    link/ether 2c:f7:f1:23:1d:91 brd ff:ff:ff:ff:ff:ff
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
6: can1: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
7: eno1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc mq state DOWN mode DEFAULT group default qlen 1000
    link/ether 4c:bb:47:4b:72:7c brd ff:ff:ff:ff:ff:ff
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP mode DEFAULT group default qlen 1000
    link/ether 4c:bb:47:4b:72:7d brd ff:ff:ff:ff:ff:ff
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
10: can3: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can
13: l4tbr0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc noqueue state DOWN mode DEFAULT group default qlen 1000
    link/ether 3e:c7:e7:79:f3:87 brd ff:ff:ff:ff:ff:ff
14: usb0: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast master l4tbr0 state DOWN mode DEFAULT group default qlen 1000
15: usb1: <NO-CARRIER,BROADCAST,MULTICAST,UP> mtu 1500 qdisc pfifo_fast master l4tbr0 state DOWN mode DEFAULT group default qlen 1000
```

**IP アドレス：**

```bash
# [Host PC → J501 SSH]
ssh J501 'ip addr show | grep -E "^[0-9]|inet "'
```

**実際の出力：**

```
1: lo: <LOOPBACK,UP,LOWER_UP> ...    inet 127.0.0.1/8 scope host lo
8: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> ...    inet 192.168.55.25/24 brd 192.168.55.255 scope global dynamic noprefixroute eth1
```

**インターフェース対応表：**

| インターフェース | 種類 | 状態 | IP | 説明 |
| --------- | ---- | ----- | -- | ----------- |
| enp3s0 | ギガビットイーサネット | 停止 | - | SMSC 7430、ケーブル未接続 |
| enp4s0 | ギガビットイーサネット | 停止 | - | SMSC 7430、ケーブル未接続 |
| enp5s0 | ギガビットイーサネット | 停止 | - | SMSC 7430、ケーブル未接続 |
| eno1 | ギガビットイーサネット | 停止 | - | オンボードイーサネットポート |
| eth1 | イーサネット | **稼働** | 192.168.55.25 | ホスト PC のネットワーク共有 |
| can0\~can3 | CAN-FD | 停止 | - | 4 つの CAN チャンネル（詳細は以下を参照） |
| l4tbr0 | ブリッジ | 停止 | - | USB ブリッジ（無効） |

### (4) PCI デバイスの確認

```bash
# [Host PC → J501 SSH]
ssh J501 'lspci'
```

**実際の出力：**

```
0000:00:00.0 PCI bridge: NVIDIA Corporation Device 229c (rev a1)
0000:01:00.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:01.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:02.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:02:03.0 PCI bridge: Pericom Semiconductor PI7C9X2G404 EL/SL PCIe2 4-Port/4-Lane Packet Switch (rev 05)
0000:03:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0000:04:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0000:05:00.0 Ethernet controller: Microchip Technology / SMSC Device 7430 (rev 11)
0004:00:00.0 PCI bridge: NVIDIA Corporation Device 229c (rev a1)
0004:01:00.0 Non-Volatile memory controller: Phison Electronics Corporation PS5013 E13 NVMe Controller (rev 01)
```

**解説：**

- **NVIDIA 229c**：Tegra234 SoC PCIe コントローラー
- **Pericom PI7C9X2G404**：複数のイーサネットポートを拡張する PCIe スイッチチップ
- **SMSC 7430**：3 つのギガビットイーサネットコントローラー
- **Phison PS5013 E13**：NVMe SSD コントローラー

### (5) CAN バスの確認

```bash
# [Host PC → J501 SSH]
ssh J501 'ip -details link show can0; ip -details link show can2'
```

**実際の出力（can0 — ネイティブ CAN）：**

```
5: can0: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mttcan: tseg1 2..255 tseg2 0..127 sjw 1..127 brp 1..511 brp-inc 1
          mttcan: dtseg1 1..31 dtseg2 0..15 dsjw 1..15 dbrp 1..15 dbrp-inc 1
          clock 50000000 numtxqueues 1 numrxqueues 1 ... parentbus platform parentdev c310000.mttcan
```

**実際の出力（can2 — SPI 拡張 CAN）：**

```
9: can2: <NOARP,ECHO> mtu 16 qdisc noop state DOWN mode DEFAULT group default qlen 10
    link/can  promiscuity 0 minmtu 0 maxmtu 0
    can state STOPPED (berr-counter tx 0 rx 0) restart-ms 0
          mcp251xfd: tseg1 2..256 tseg2 1..128 sjw 1..128 brp 1..256 brp-inc 1
          mcp251xfd: dtseg1 1..32 dtseg2 1..16 dsjw 1..16 dbrp 1..256 dbrp-inc 1
          clock 40000000 numtxqueues 1 numrxqueues 1 ... parentbus spi parentdev spi0.0
```

| インターフェース | コントローラー | バス | クロック | 特徴 |
| --------- | ---------- | --- | ----- | --------------- |
| can0 | mttcan | プラットフォーム | 50MHz | SoC に内蔵、ネイティブ CAN-FD |
| can1 | mttcan | プラットフォーム | 50MHz | SoC に内蔵、ネイティブ CAN-FD |
| can2 | mcp251xfd | SPI (spi0.0) | 40MHz | 外部チップ、電気的に絶縁 |
| can3 | mcp251xfd | SPI (spi0.1) | 40MHz | 外部チップ、電気的に絶縁 |

> **知識のポイント**：`mttcan` は Tegra SoC に内蔵された CAN コントローラーで、最高の性能を発揮します。`mcp251xfd` は Microchip 製の独立した CAN-FD コントローラーで、SPI 経由で接続され、より多くのチャンネルや電気的絶縁が必要な用途に適しています。レッスン M3.2 では CAN-FD の設定を詳しく説明します。

### (6) I2C / SPI / UART の確認

```bash
# [Host PC → J501 SSH]
ssh J501 'echo "I2C:"; ls /dev/i2c-*; echo "SPI:"; ls /dev/spidev*; echo "UART:"; ls /dev/ttyTHS*'
```

**実際の出力：**

```
I2C:
/dev/i2c-0
/dev/i2c-1
/dev/i2c-2
/dev/i2c-3
/dev/i2c-4
/dev/i2c-5
/dev/i2c-6
/dev/i2c-7
/dev/i2c-8
SPI:
/dev/spidev1.0
/dev/spidev1.1
/dev/spidev2.0
/dev/spidev2.1
UART:
/dev/ttyTHS1
/dev/ttyTHS2
/dev/ttyTHS4
```

| バス | 数 | デバイスパス | 主な用途 |
| --- | ----- | ------------ | ------------ |
| I2C | 9 | /dev/i2c-0 \~ /dev/i2c-8 | センサー、IMU、ドライバー |
| SPI | 4 | /dev/spidev1.0\~1.1, 2.0\~2.1 | CAN 拡張、ディスプレイ |
| UART | 3 | /dev/ttyTHS1, 2, 4 | デバッグ用シリアルポート、IMU、GPS |

### (7) NVMe ストレージの確認

```bash
# [Host PC → J501 SSH]
ssh J501 'lsblk'
```

**実際の出力：**

```
NAME         MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
nvme0n1      259:0    0 119.2G  0 disk
|-nvme0n1p1  259:1    0 117.8G  0 part /
|-nvme0n1p10 259:10   0    64M  0 part /boot/efi
...
mmcblk0      179:0    0  59.2G  0 disk
zram0-7      252:0-7  0   1.9G  0 disk [SWAP]
```

**解説：** NVMe SSD は 119.2GB（Phison PS5013 E13）で、117.8GB のシステムパーティションが `/` にマウントされています。また、59.2GB の eMMC（mmcblk0）と 8×1.9GB の zram スワップもあります。

### (8) SSD の読み書き速度テスト

```bash
# [Host PC → J501 SSH]
ssh J501 'dd if=/dev/zero of=/home/seeed/ssd_test bs=100M count=1 conv=fdatasync; rm -f /home/seeed/ssd_test'
```

**実際の出力：**

```
1+0 records in
1+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.312549 s, 335 MB/s
```

**結果：NVMe SSD の書き込み速度は 335 MB/s** で、リアルタイムデータ収集と AI モデルの読み込みに必要な速度を満たしています。

### (9) 温度と冷却

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /sys/class/thermal/thermal_zone*/temp; echo "---"; cat /sys/class/thermal/cooling_device*/cur_state'
```

**実際の出力：**

```
39375
35781
37062
38093
37000
39375
---
0
0
0
0
0
0
0
0
0
0
0
0
0
```

**解説：** 6 つの温度センサーの測定値は 35.8°C \~ 39.4°C（40W モードのアイドル時）で、13 個の冷却デバイスはすべて 0 です（ファンは全速で動作していません）。

### (10) デバイスモデルとシリアル番号

```bash
# [Host PC → J501 SSH]
ssh J501 'cat /proc/device-tree/model; echo; cat /proc/device-tree/compatible; echo; cat /proc/device-tree/serial-number; echo'
```

**実際の出力：**

```
NVIDIA Jetson AGX Orin Developer Kit
nvidia,p3737-0000+p3701-0004nvidia,p3701-0004nvidia,tegra234
1424225004690
```

## 1.1.6 M.2 インターフェース拡張

### (1) M.2 Key M（NVMe SSD）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_m2_key_m.png" alt="M.2 Key M installation" /></div>

M.2 Key M スロットを2基搭載し、PCIe Gen4x4 NVMe SSD に対応しています。対応容量：128GB / 256GB / 512GB / 1TB / 2TB。

**SSD 書き込みテスト：**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_ssd_write_test.png" alt="SSD write test" /></div>

**SSD 情報の表示（sudo が必要）：**

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.1_nvme_list.png" alt="NVMe device list" /></div>

### (2) M.2 Key E（WiFi/BT）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_m2_key_e.png" alt="M.2 Key E installation" /></div>

Wi-Fi 6 および Bluetooth 5.x モジュールに対応しています。対応するモジュールとアンテナについては、[ワイヤレスモジュール一覧](https://wiki.seeedstudio.com/ja/Wireless_Module_List)を参照してください。取り付ける前に、筐体のネジを取り外してください：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.2_module_install.png" alt="Module installation illustration" /></div>

**WiFi 性能テスト：**

```bash
# [J501 local terminal] iperf3 must be installed first
# Server side (Host PC) runs: iperf3 -s
# On the J501 run:
iperf3 -c <服务器IP>
```

### (3) M.2 Key B（4G/5G モジュール）

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.6.3_m2_key_b.png" alt="M.2 Key B installation" /></div>

Nano SIM カードスロットを備え、4G/5G セルラーモジュールに対応しています。対応する4Gモジュールについては、[4Gモジュール一覧](https://wiki.seeedstudio.com/ja/4G_Module_List)を参照してください。確認手順（参考用）：

```bash
# [J501 local terminal] The following commands must be run directly on the J501 (some require sudo)
# 1. Check hardware detection
lsusb
# 2. Verify the driver
lsmod | grep option
# 3. Install ModemManager
sudo apt install modemmanager && sudo systemctl restart ModemManager
# 4. Verify detection
mmcli -L
# 5. Set the APN (China Mobile example)
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method auto
# 6. Activate the connection
sudo nmcli con up "gsm"
# 7. Check the status
mmcli -m 0
```

## 1.1.7 インターフェース機能対応表

| インターフェース | デバイス名 | 種類 | 用途 | 状態 | 関連レッスン |
| --------- | ----------- | ---- | ------- | ----- | ---------------- |
| ギガビットイーサネット 1 | enp3s0 | RJ45 | LiDAR 接続 | 停止 | M3.1 |
| ギガビットイーサネット 2 | enp4s0 | RJ45 | 予備 | 停止 | - |
| ギガビットイーサネット 3 | enp5s0 | RJ45 | 予備 | 停止 | - |
| オンボードイーサネット | eno1 | RJ45 | 予備 | 停止 | - |
| 共有イーサネット | eth1 | - | ホスト PC 接続 | 稼働中（192.168.55.25） | 1.3 |
| CAN-FD 1 | can0 | 端子台 | シャーシ通信 | 停止中 | M3.2 |
| CAN-FD 2 | can1 | 端子台 | ジンバル/拡張 | 停止中 | M3.2 |
| CAN-FD 3 | can2 | 端子台（SPI） | 拡張バス | 停止中 | M3.2 |
| CAN-FD 4 | can3 | 端子台（SPI） | 拡張バス | 停止中 | M3.2 |
| I2C 0-8 | /dev/i2c-\[0-8] | 4ピン | センサー/ドライバー | 利用可能 | M3.2 |
| SPI 1-2 | /dev/spidev\[1-2].\[0-1] | 6ピン | CAN 拡張/センサー | 利用可能 | M3.2 |
| UART 1 | /dev/ttyTHS1 | 4ピン | デバッグ用シリアルポート | 利用可能 | 1.2 |
| UART 2 | /dev/ttyTHS2 | 4ピン | IMU/GPS | 利用可能 | M3.2 |
| UART 3 | /dev/ttyTHS4 | 4ピン | 拡張シリアルポート | 利用可能 | M3.2 |
| USB 3.0 | バス 001/002 | Type-A | カメラ/周辺機器 | 利用可能 | M2.2 |
| USB-C デバッグ | - | Type-C | デバッグ用 UART | 利用可能 | 1.2 |
| USB-C リカバリー | - | Type-C | 書き込み | 利用可能 | 1.2 |
| NVMe SSD | /dev/nvme0n1 | M.2 M | システムストレージ（119GB） | 39%使用済み | - |
| HDMI | - | HDMI 2.1 | ディスプレイ出力 | 利用可能 | - |
| M.2 Key E | - | M.2 | WiFi/BT | 未搭載 | - |
| M.2 Key B | - | M.2 | 4G/5G | 未搭載 | - |
| GMSL2 | - | Mini-Fakra | カメラ拡張 | 未搭載 | M2.1 |


## 1.1.8 配線トポロジー

ホスト PC と J501 は、どちらも同じルーターを介してインターネットに接続できます（便宜上、このコースではホスト PC への直接接続を使用します。詳細はセクション 1.3.2 を参照してください）。以下のトポロジー図は、ロボットシステムにおける J501 の一般的な配線構成を示しており、認識、通信、駆動の3つの主要な側面を網羅しています：

<div align="center"><img width="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Mobile_Robot_Full_Stack_Course/images/docs/M01-Platform-and-Dev-Environment/1.1_Hardware_Platform_Overview/images/1.1.8_wiring_topology.png" alt="J501 wiring topology" /></div>

> 各インターフェースに対応するデバイス名と関連レッスンについては、1.1.7 のインターフェース機能対応表を参照してください。


## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
