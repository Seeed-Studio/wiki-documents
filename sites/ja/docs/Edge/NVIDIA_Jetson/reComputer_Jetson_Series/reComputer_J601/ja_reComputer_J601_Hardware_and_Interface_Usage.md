---
description: reComputer J601 完成システムで USB、Ethernet、GMSL カメラ、CAN、シリアルデバイス、拡張モジュールを接続して確認します。
title: reComputer J601 ハードウェアと I/O
keywords:
  - reComputer J601
  - Jetson AGX Thor
  - ハードウェア
  - インターフェース
  - ロボティクス
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/hardware_and_interface_usage
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/ja/jetson/recomputer_j601/hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer J601 ハードウェアと I/O

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

reComputer J601 完成システムには J601 キャリアボードが使用されています。このページでは、組み立て済みのコンピュータへの周辺機器の接続とインターフェースの確認について説明します。構成の選択肢、仕様、電源要件、および書き込み手順の全体については、[クイックスタート](/ja/jetson/recomputer_j601/getting_started/)を参照してください。

利用可能な接続は搭載モジュールによって異なります。**J6015 / T5000 は 4 つの 10GbE ポートと 4 つの絶縁 CAN インターフェースをサポートし、J6014 / T4000 は 3 つの 10GbE ポートと 2 つの絶縁 CAN インターフェースをサポートします**。

## ハードウェア概要

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>正面図</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>背面図</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>側面図</figcaption>
  </figure>
</div>

### インターフェースガイド

| 作業 | セクション |
| --- | --- |
| 電源とディスプレイを接続する | [電源とディスプレイ](#電源とディスプレイ) |
| USB 周辺機器またはデバッグコンソールを接続する | [USB](#USB) |
| 有線ネットワークに接続する | [Ethernet](#Ethernet) |
| GMSL カメラを接続する | [GMSL カメラ](#GMSL-カメラ) |
| ロボットコントローラを接続する | [CAN](#CAN) と[シリアルインターフェース](#シリアルインターフェース) |
| センサーとオーディオを接続する | [センサー I/O とオーディオ](#センサー-I/O-とオーディオ) |
| ストレージを確認するか、無線接続を追加する | [ストレージと拡張](#ストレージと拡張) |
| ステータスインジケーターを確認するか、再書き込みする | [インジケーターとリカバリー](#インジケーターとリカバリー) |

ヘッダーの配線や拡張モジュールの取り付けを行う前に、システムの電源を切り、電源を取り外してください。以下の **J4** や **J31** などのコネクタ名は、内部のキャリアボードコネクタを示します。外部接続には筐体のラベルを、内部配線にはリンク先のキャリアボードのピン配置を参照してください。

## 電源とディスプレイ

対応する **19～48 V DC** 電源を **XT30** 電源入力に接続します。ローカルでセットアップするには、ディスプレイを **HDMI 2.1** 出力に、キーボードとマウスを USB Type-A ポートに接続します。

動作中は、筐体のファン吸気口と通気口を塞がないでください。

## USB

| ポート | 用途 |
| --- | --- |
| 4× USB 3.2 Type-A | 周辺機器用ホストポート、最大 10Gbps |
| **Debug** と表示された USB Type-C | USB 2.0 デバッグコンソール、キャリアボードコネクタ J3 |
| **Device** と表示された USB Type-C | USB 3.0 リカバリー／書き込み接続、キャリアボードコネクタ J4 |

デバッグまたは書き込みには USB **データ**ケーブルを使用してください。Debug ポートと Device ポートは用途が異なります。

### USB 周辺機器の確認

周辺機器を Type-A ポートに接続し、J601 でデバイスの認識状態とネゴシエートされた速度を確認します。

```bash
lsusb
lsusb -t
lsblk -f
```

`lsblk -f` を使用すると、USB ストレージデバイスを識別できます。一時ファイルを使用したスループットテストについては、[J601 USB 速度テスト](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#USB-32-速度テスト)を参照してください。

### デバッグコンソール

ホスト PC を **Debug** USB Type-C ポートに接続します。Linux ホストで USB シリアルデバイスを特定し、**115200 ボー**でコンソールを開きます。

```bash
sudo dmesg | tail -n 30
ls /dev/ttyUSB*
sudo apt install minicom
sudo minicom -D /dev/ttyUSB0 -b 115200
```

`/dev/ttyUSB0` をホストで認識されたデバイスに置き換えます。システムのユーザー名とパスワードでログインします。Windows でのドライバーのインストールとターミナルの設定については、[J601 デバッグコンソールの手順](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#USB-20-Type-C-デバッグポート)を参照してください。

## Ethernet

J6015 / T5000 は **4 つの 10GbE RJ45 接続**を、J6014 / T4000 は **3 つ**を備えています。テスト対象のポートを適切な接続先システムに接続し、その Linux インターフェースを特定します。

```bash
ip -br link
ip -br address
```

両方のシステムに `iperf3` をインストールします。接続先システムでサーバーを起動します。

```bash
sudo apt install iperf3
iperf3 -s
```

J601 に `iperf3` をインストールし、アドレスを接続先とテスト対象の J601 ポートのアドレスに置き換えて、両方向をテストします。

```bash
sudo apt install iperf3
iperf3 -c <server_ip> -B <bind_ip>
iperf3 -c <server_ip> -B <bind_ip> -R
```

スループットは、ネゴシエートされたリンク速度、ケーブル、接続先システム、テストの負荷によって異なります。参考結果については、[キャリアボードの Ethernet ガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#Ethernet)を参照してください。

## GMSL カメラ

J601 プラットフォームは、2 枚の GMSL 拡張ボードと Mini-Fakra 接続を介して、最大 **8 台の GMSL2 カメラ**をサポートします。取り付けられた拡張ハードウェアと BSP に対応するカメラ、ブレークアウトケーブル、ドライバーを使用してください。

電源を取り外した状態で、カメラを GMSL 拡張コネクタに接続します。起動後、ビデオデバイスを確認します。

```bash
ls /dev/video*
```

カメラの初期化とストリーム設定はセンサーモデルによって異なります。対応カメラ、ドライバーのセットアップ、Orbbec Gemini 335Lg の例を含むキャプチャコマンドについては、[J601 GMSL ガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GMSL)を参照してください。

## CAN

J6015 / T5000 は **4 つの絶縁 CAN FD インターフェース**をサポートします。J6014 / T4000 は **2 つ**をサポートします。ペアを選択する前に、BSP が提供するインターフェースを確認してください。

```bash
ip -details link show type can
```

### コネクタリファレンス

| インターフェース | キャリアボードコネクタ | ピン 1 | ピン 2 | ピン 3 | ピン 4 |
| --- | --- | --- | --- | --- | --- |
| CAN0 | J31 | GND | CAN_L | CAN_H | 5V |
| CAN1 | J30 | GND | CAN_L | CAN_H | 5V |
| CAN2 | J28 | GND | CAN_L | CAN_H | 5V |
| CAN3 | J25 | GND | CAN_L | CAN_H | 5V |

テスト用のペアを配線する際は、CAN_H、CAN_L、グランドをそれぞれ対応させ、バスの両端を 120Ω で終端してください。各コネクタのピン 4 は **5V 電源出力**です。終端制御用 GPIO、CAN FD の設定、包括的なテストスクリプトについては、[J601 CAN ガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#CAN)を参照してください。

### クラシック CAN テスト

上記の説明に従って CAN0 と CAN1 を接続し、ユーティリティをインストールして、両方のインターフェースを 500 kbit/s に設定します。

```bash
sudo apt update
sudo apt install can-utils
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 500000
sudo ip link set can1 type can bitrate 500000
sudo ip link set can0 up
sudo ip link set can1 up
```

一方のターミナルで CAN1 の受信を待ち受けます。

```bash
candump can1
```

別のターミナルで CAN0 からフレームを送信します。

```bash
cansend can0 123#DEADBEEF
```

受信側のターミナルに、フレーム ID `123` とペイロード `DE AD BE EF` が表示されます。

## シリアルインターフェース

| インターフェース | キャリアボードの参照先 | Linux デバイス／設定 |
| --- | --- | --- |
| DB9 RS-232/422/485 | J2 | `/dev/ttyAMA9`、通信前に対応するハードウェアモードを選択 |
| 専用絶縁 RS-485 | J24 | 専用 RS-485 ガイドのポート設定とテストに従う |
| UART | JST ヘッダー | 参照例では `/dev/ttyTHS1`、115200 ボー |

### DB9 RS-232 / RS-422 / RS-485

DB9 のピン割り当ては、選択した通信モードによって変わります。電源を取り外した状態で、キャリアボードのモードスイッチを設定し、[DB9 のピン配置とモードの手順](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#DB9)に従って外部デバイスを配線します。このガイドには、トランシーバーを有効にするコマンドと各モードのターミナルテストも記載されています。

### 専用 RS-485

専用 RS-485 接続は DB9 ポートとは別です。ピン配置、トランシーバーの設定、送受信テストについては、[J24 RS-485 配線・設定ガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#RS485)を参照してください。

### UART

対応する USB-TTL アダプターを使用する場合は、**TX を RX に**、**RX を TX に**交差接続し、**GND を GND に**接続します。配線前に信号電圧とピン配置を確認してください。[J601 UART ガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#UART)には、`/dev/ttyTHS1` を使用した Python シリアルテストが含まれています。

## センサー I/O とオーディオ

| インターフェース | キャリアボードコネクタ | 用途と詳細な手順 |
| --- | --- | --- |
| I2C | J12 | 3.3V センサー接続、[ピン配置と I2C バスの確認](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2C) |
| I2S | J14 | 3.3V オーディオ信号、[ピン配置とオーディオ設定](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#I2S) |
| 4× GPI | J20 | 3.3V デジタル入力、[GPIO の配線とコマンド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPIGPO) |
| 4× GPO | J17 | 3.3V デジタル出力、[GPIO の配線とコマンド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#GPIO-GPIGPO) |
| アナログオーディオ | Audio In / Out | 筐体のマイク入力とオーディオ出力 |

J601 V1.0 の回路図では、**GPO は J17**、**I2S は J14** と示されています。配線前に、お使いのボードのリビジョンに照らしてコネクタのラベルを確認してください。

対象デバイスで I2C バスを列挙し、GPIO のマッピングを確認します。

```bash
sudo apt install i2c-tools gpiod
i2cdetect -l
gpioinfo
```

接続されたデバイスにアクセスする前に、リンク先のピン配置を参照して、正しいバス、GPIO チップ、ラインを特定してください。

## ストレージと拡張

### NVMe SSD

内部の **M.2 Key M** スロットは **NVMe 2280 SSD** をサポートします。稼働中のシステムでストレージとルートファイルシステムを確認します。

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
findmnt /
```

OS のインストールについては、[JetPack の書き込み](/ja/jetson/recomputer_j601/getting_started/#JetPack-の書き込み)を参照してください。

### Wi-Fi と Bluetooth

内部の **M.2 Key E** スロットは、対応する **M.2 2230 Wi-Fi/Bluetooth モジュール**をサポートします。電源を取り外した状態でモジュールを取り付け、アンテナを接続してください。ドライバーとファームウェアはモジュールによって異なります。

[J601 Wi-Fi/Bluetooth ガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#m2-キー-e)には、RTL8822CE の例が含まれています。これらのファームウェアコマンドは、そのモジュールが取り付けられている場合にのみ実行してください。

### セルラー接続

内部の **M.2 Key B** スロットは、対応する **4G/5G モジュール**をサポートしています。セルラー通信には、適切なアンテナ、必要に応じた SIM と通信プラン、およびモジュール固有のドライバーと設定も必要です。取り付け例と AT コマンドの手順については、[J601 セルラーモジュールガイド](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#5g-モジュール-m2-キー-b)を参照してください。

## インジケーターとリカバリー

| インジケーター | 機能 |
| --- | --- |
| PWR | 電源状態 |
| ACT / SSD | ストレージの動作状態 |
| USR | ユーザーが制御可能な RGB ステータスインジケーター |

RGB LED の制御例については、[J601 RGB LED](/ja/jetson/recomputer_robotics_j601/hardware_and_interface_usage/#rgb)を参照してください。

強制リカバリーモードに入るには、**Device** USB Type-C 接続を使用し、細いピンで **REC** と表示されたピンホールから奥にある **RECOVERY** ボタンを長押しします。電源投入の手順とモジュール固有の USB ID については、図解付きの[リカバリーと書き込みの手順](/ja/jetson/recomputer_j601/getting_started/#jetpack-を書き込む)に従ってください。

## リソース

キャリアボードのデータシート、回路図、機械モデル、BSP ソースについては、[クイックスタートのリソース集](/ja/jetson/recomputer_j601/getting_started/#リソース)を参照してください。

## 技術サポートと製品に関するディスカッション

サポートが必要な場合は、[Seeed コミュニティフォーラム](https://forum.seeedstudio.com/)をご利用いただくか、[Seeed サポートにお問い合わせください](https://www.seeedstudio.com/contacts)。

</div>
