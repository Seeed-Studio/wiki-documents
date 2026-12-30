---
description: このWikiでは、Jetson Mini J501キャリアボードのハードウェア機能とインターフェースの使用方法を包括的に紹介します。エッジAIやロボティクス向けに設計された本製品の詳細仕様、対応モジュール、セットアップ手順に加え、M.2、Ethernet、USB、CAN、UART、DI/DO、I2S、GMSL2カメラ拡張などのインターフェースの実用的な使用ガイドを掲載しています。
title: Jetson Mini J501 のハードウェア、JetPack 書き込み、インターフェース
tags:
  - Mini J501 キャリアボード
  - JetPack のフラッシュ
  - ロボティクス
  - インターフェースの使用
  - インターフェース
  - ハードウェア
image: https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg
slug: /recomputer_j501_mini_getting_started
sku: 100020039
last_update:
  date: 07/09/2026
  author: Dayu
createdAt: '2025-11-25'
updatedAt: '2026-09-27'
url: https://wiki.seeedstudio.com/ja/recomputer_j501_mini_getting_started/
---
# Mini J501キャリアボードのハードウェアと入門ガイド

Mini J501は、NVIDIA Jetson AGX Orinモジュール（32GB/64GB）向けのコンパクトで高性能なエッジAIキャリアボードです。MAXNモードで最大275 TOPSのAI性能を発揮し、2つのギガビットEthernetポート、5GおよびWi-Fi/Bluetoothモジュール用のM.2スロット、2つのUSB 3.2ポート、CAN、オプションの拡張によるGMSL2、I2C、UARTなど、豊富な接続オプションを備えています。JetPack 6.2.1とLinux BSPがプリインストールされており、エッジAIアプリケーションを迅速に導入できます。

Mini J501はロボティクス用途にも使用できます。NVIDIA Isaac ROS、Hugging Face、PyTorch、ROS 2/1などのフレームワークに対応し、モデルに基づく意思決定と、動作計画、センサーフュージョン、マルチカメラ認識を含む実際のロボット制御をつなぐことができます。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-100020039-reComputer-Mini-J501---Carrier-Board-for-Jetson-AGX-Orin.jpg" alt="Jetson AGX Orin 向け reComputer Mini J501 キャリアボードの概要"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Mini-J501-Carrier-Board-with-GMSL-Bundle-for-Jetson-AGX-Orintm.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱</font></span></strong>
    </a>
</div>

## reComputer Jetson Mini J501キャリアボードの概要

| **上面図** |
|:---------:|
| ![fig1](https://files.seeedstudio.com/wiki/recomputer-j501-mini/top.png) |
| **側面図** |
| ![fig2](https://files.seeedstudio.com/wiki/recomputer-j501-mini/side.png) |
| **底面図** |
| ![fig3](https://files.seeedstudio.com/wiki/recomputer-j501-mini/bottom.png) |

## 📝 部品リスト

- Mini J501キャリアボード x 1
- 電源・JST拡張ボード x 1
- XT30 - DCケーブル x 1
- USB Type-A - Type-Cケーブル x 1
- 拡張ボード用ヒートシンク x 1
- スタッド（M3*30） x 5
- M3六角ナット x 5
- JetsonモジュールおよびM.2 Key M用ネジ（CM2.5*L.4） x3
- M.2 Key E用ネジ（CM2*3.0） x1
- M.2 Key B用スタッド（M2*2.0） x1
- M.2 Key B用ネジ（CM3*4.0） x1
- ユーザーマニュアル x 1

:::note
1.高電圧電源および高い動作温度で使用する場合は、熱設計ガイドに従って十分な放熱対策を設計してください。
2.性能を向上させるため、モジュールにヒートシンクを取り付けてください。
3.高電圧入力かつ高負荷での動作中は、やけどを防ぐためヒートシンクに触れないでください。
4.検証用電源アダプターの推奨事項：Seeed公式サイトで推奨されている電源アダプターを使用してください。

- 19V/4.74A 5525バレルジャック電源アダプター
- 最大消費電力の要件を満たしていることを確認してください。
2.AC電源コードの互換性
- お住まいの地域に適したクローバー型AC電源コードを購入してください。
3.アクセサリーの互換性
- 最適な性能と互換性を得るため、公式に推奨されているアクセサリー（無線モジュール、カメラ、周辺機器など）のみを使用してください。

:::

## 🔍 仕様

### キャリアボードの仕様

<table border="1" cellPadding="8" cellSpacing="0">
  <thead>
    <tr>
      <th>カテゴリ</th>
      <th>項目</th>
      <th>詳細</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowSpan="1">ストレージ</th>
      <td>M.2 KEY M PCIe</td>
      <td>M.2 KEY M PCIe x 1（M.2 NVMe 2280 SSD）</td>
    </tr>
    <tr>
      <th rowSpan="2">ネットワーク</th>
      <td>M.2 KEY E</td>
      <td>WiFi/Bluetoothモジュール用M.2 Key E x 1</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>RJ45 10GbE x 1 && RJ45 1GbE x 1</td>
    </tr>
    <tr>
      <th rowSpan="13">I/O</th>
      <td>USB</td>
      <td>USB 3.2 Type-A（10Gbps）x 2;<br />USB 2.0 Type C（デバッグ用）x 1;<br />USB 3.0 Type C（リカバリー/デバッグ用）x 1</td>
    </tr>
    <tr>
      <td>カメラ</td>
      <td>4 in 1 GMSL2 Mini-Fakraコネクター x 2（オプション）;</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>CAN JST 4ピンコネクター（GH 1.25）x 2;</td>
    </tr>
    <tr>
      <td>DI/DO</td>
      <td>DI JST 6ピンコネクター（GH 1.25）x 1;<br />DO JST 5ピンコネクター（GH 1.25）x 1;</td>
    </tr>
      <tr>
      <td>I2S</td>
      <td>I2S JST 6ピンコネクター（GH 1.25）x 1</td>
    </tr>
    <tr>
      <td>RS485</td>
      <td>RS-485 JST 4ピンコネクター（GH 1.25）x 1</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>UART JST 6ピンコネクター x 1（DOと多重化）</td>
    </tr>
    <tr>
      <td>ディスプレイ</td>
      <td>HDMI 2.1 x 1</td>
    </tr>
    <tr>
      <td>ファン</td>
      <td>4ピンファンコネクター（12V PWM）x 1</td>
    </tr>
    <tr>
      <td>拡張ポート</td>
      <td>カメラ拡張ヘッダー x 2（GMSL2ボード用）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>RTC 2ピン x 1;</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>PWR LED x 1、緑;<br />SSD LED x 1、緑;<br />USR LED x 1、RGB</td>
    </tr>
    <tr>
      <td>ボタン</td>
      <td>リカバリーボタン x 1;<br />リセットボタン x 1</td>
    </tr>
    <tr>
      <th rowSpan="1">電源</th>
      <td colSpan="2">19-48V XT30（XT30 - 5525 DCジャックケーブル付属）</td>
    </tr>
    <tr>
      <th rowSpan="1">Jetpackバージョン</th>
      <td colSpan="2">Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th rowSpan="3">機械仕様</th>
      <td>寸法（幅 x 奥行き x 高さ）</td>
      <td>110mm x 110mm x 38mm</td>
    </tr>
    <tr>
      <td>重量</td>
      <td>200g</td>
    </tr>
    <tr>
      <td>設置方法</td>
      <td>卓上、壁面取り付け</td>
    </tr>
    <tr>
      <th rowSpan="1">動作温度</th>
      <td colSpan="2">-20℃~60℃（25Wモード）;<br />-20℃~55℃（MAXNモード）;<br />（対応するファン付きヒートシンク使用時）</td>
    </tr>
    <tr>
      <th rowSpan="1">保証</th>
      <td colSpan="2">2年間</td>
    </tr>
    <tr>
      <th rowSpan="1">認証</th>
      <td colSpan="2">RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>

## 📦 JetPack OSの書き込み

### 対応モジュール

- [NVIDIA® Jetson AGX Orin™ モジュール 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ モジュール 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### 前提条件

- UbuntuホストPC
- Mini J501キャリアボード
- NVIDIA® Jetson AGX Orinモジュール
- Nano/NXモジュール用アクティブファン
- NVMe M.2 2280内蔵SSD
- USB Type-Cデータ転送ケーブル

:::info

仮想マシンではなく、物理的なUbuntuホストデバイスの使用を推奨します。
以下の表を参照してホストマシンを準備してください。

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> JetPackバージョン </td>
        <td class="dbon" colspan="4"> Ubuntuバージョン（ホストコンピューター） </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
        <td > 24.04 </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 7.2</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

<p><strong>注：</strong> JetPack 7.2では、Ubuntu 24.04は書き込みとターゲット側コンポーネントのインストールにのみ対応しています。ホスト開発用コンポーネントが必要な場合は、Ubuntu 20.04または22.04を使用してください。</p>

:::

### Jetpackイメージの準備

使用するJetsonモジュールに対応するシステムイメージをUbuntu PCにダウンロードします：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Jetpackバージョン</th>
      <th>Jetsonモジュール</th>
      <th> GMSL </th>
      <th>ダウンロードリンク1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBTfK_OM_cXTprx9CJvpzjLATc_KYF8KOz3UWaS6NDewaM">ダウンロード</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>6ff6f6150382c0989bb5b3d0d0eb04e991baf01a840588f537795a13ad5bb99b</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBEAer-QKz0RL-69rOS52hEAXG8A8WVmcr-1AQI8zcVu3o">ダウンロード</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>519766313e0d4bd17c885427063b74ea8ff0858720eedad4ceb972ecdf6a8e0b</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAUQ4ithrVMQLSE274ftNcLAdScXb2OFE8LXfabvKzaGS8">ダウンロード</a></td>
      <td>53859b314aba332c417c7295d9f6b6711bc7d8c4352dad55aa917af80757330c</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBvVrfoK43HRL2Y3PDLtz8wAUzka-auuvvWTx0J4QCrtwc">ダウンロード</a></td>
      <td>16408ec8d3b8b0e01eb7edd81b0367357f7dddfdee09388da4c74591d31f917a</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
JetPackイメージファイルはサイズが大きく、ダウンロードに約60分かかる場合があります。ダウンロードが完了するまでお待ちください。
:::

:::info
ダウンロードしたファームウェアの整合性を確認するには、SHA256ハッシュ値を比較します。

Ubuntuホストマシンでターミナルを開き、コマンド `sha256sum <File>` を実行して、ダウンロードしたファイルのSHA256ハッシュ値を取得します。得られたハッシュ値がWikiに記載されているSHA256ハッシュ値と一致すれば、ダウンロードしたファームウェアが完全で破損していないことを確認できます。
:::

⚙️ **SEEEDのJetsonキャリアボード用のすべての `.dts` ファイルとその他のソースコードは、こちらからダウンロードできます：** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)


### 強制リカバリーモードに入る

:::info
インストール手順に進む前に、ボードが強制リカバリーモードになっていることを確認する必要があります。
:::

<details>

<summary> 手順 </summary>

**ステップ 1.** **REC** ボタンを長押しします。

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/reset.png" alt="強制リカバリーモード用の Mini J501 上のリセットボタン位置" />
</div>

**ステップ 2.** 電源ケーブルを接続してキャリアボードの電源を入れ、**REC** ボタンを放します。

**ステップ 3.** USB Type-C データ転送ケーブルでボードを Ubuntu ホスト PC に接続します。

<div align="center">
  <img width="{600}" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/flash-port.png" alt="Mini J501 の USB-C フラッシュ/リカバリーポート" />
</div>

**ステップ 4.** Linux ホスト PC でターミナルウィンドウを開き、コマンド `lsusb` を入力します。使用している Jetson SoM に応じて、以下のいずれかが出力されれば、ボードは強制リカバリーモードになっています。

- AGX Orin 32GB の場合：**0955:7223 NVidia Corp**
- AGX Orin 64GB の場合：**0955:7023 NVidia Corp**

以下の画像は AGX Orin 32GB の場合です：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="NVIDIA リカバリーデバイスを示す lsusb の出力"/>
</div>

</details>

### Jetson への書き込み

**ステップ 1:** ダウンロードしたイメージファイルを展開します：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-mini-agx-orin-j501x-32g-7.2.0-39.2.0-2026-06-25.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**ステップ 2:** 以下のコマンドを実行して、JetPack システムを NVMe SSD に書き込みます：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-mini-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

書き込みが成功すると、以下の出力が表示されます。

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="J501 書き込みディレクトリ向け cd コマンドを示すターミナルスクリーンショット"/></div>

:::note
書き込みコマンドの実行には 2～10 分かかる場合があります。
:::

**ステップ 3:** PD-HDMI アダプターを使用して Mini J501 をディスプレイに接続するか、PD ケーブルを使用して PD 入力に対応したディスプレイに直接接続し、初期設定を完了します：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Mini J501 用の JetPack 6 設定画面"/>
</div>

:::info
必要に応じて**システム設定**を完了してください。
:::

## 🔌 インターフェースの使用方法

以下のセクションでは、Mini J501 ボードの各種インターフェースとその使用方法を紹介します。

## M.2 Key M

M.2 Key M は高速 NVMe SSD 向けに設計されており、ロボット用途で超高速のデータ転送を実現します。

### 対応 SSD は以下のとおりです

- [128GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)

### ハードウェア接続

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-real.png" alt="SSD を装着した Mini J501 M.2 NVMe コネクタ"/>
</div>

### 使用方法

SSD の読み書き速度をテストする前に、Jetson のターミナルで以下を入力する必要があります：

```bash
sudo apt update
sudo apt install smartmontools
sudo smartctl -i /dev/nvme0n1
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t.png" alt="Mini J501 の NVMe デバイスを一覧表示するターミナル出力"/>
</div>


SSD の読み書き速度をテストするスクリプトファイルを作成します：


```bash
#You need to create a blank test file first
cat <<'EOF' | sudo tee test_nvme.sh >/dev/null
#!/usr/bin/env bash
set -e

sudo dd if=/dev/zero of=test bs=1000M count=1 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=test of=/dev/null bs=1000M count=1
sudo rm -rf test
EOF
```

スクリプトを実行して SSD の読み書き速度をテストします：
```bash
sudo chmod +x test_nvme.sh
./test_nvme
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Mini J501 での NVMe ストレージ使用向けターミナルコマンド"/>
</div>



## M.2 Key E

M.2 Key E インターフェースは、主に Wi-Fi や Bluetooth などの無線モジュールを接続し、無線通信機能を拡張するために使用される標準の M.2 コネクターです。

### ハードウェア接続

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/KEY-E.png" alt="Mini J501 キャリアボード上の M.2 Key E コネクタ"/>
</div>

### 使用方法

Wi-Fi の性能をテストするには、以下のコマンドを使用します（IP アドレスはテストサーバーのものに置き換えてください）：

```bash
iperf3 -c 192.168.6.191
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/wifi_speed.png" alt="Mini J501 での WiFi 速度テスト結果"/>
</div>

M.2 Key E スロットを介して Bluetooth 機能を利用できます。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/bluetooth.png" alt="Mini J501 での Bluetooth スキャンまたはペアリング出力"/>
</div>

## イーサネット

Mini J501 キャリアボードには、高速な有線ネットワーク接続用に、1Gbps と 10Gbps の RJ45 イーサネットポートがそれぞれ 1 つ搭載されています。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-real.png" alt="ネットワークに接続された Mini J501 Ethernet ポート"/>
</div>

イーサネットポートの速度をテストするには、以下のように `iperf3` を使用します：

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` は iperf3 サーバーの IP アドレスです。クライアントはこのサーバーに接続して帯域幅テストを実行します。
`<bind_ip>` は、指定したローカル IP アドレスをテストトラフィックの送信元としてバインドします。
:::

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/ethernet-speed.png" alt="Mini J501 での Ethernet 速度テスト結果"/>
</div>

## LED

Mini J501 には制御可能な LED が 2 つあります。以下では、LED を**緑**、**赤**、**青**に制御する方法を示します。

<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/led.jpg" alt="Mini J501 キャリアボード上の LED インジケーター"/>
</div> -->

### 使用方法

LED を制御するための参考コマンドは以下のとおりです：

```bash
#change to red
echo 1 | sudo tee /sys/class/leds/on-board:red/brightness
echo 0 | sudo tee /sys/class/leds/on-board:red/brightness
#change to green
echo 1 | sudo tee /sys/class/leds/on-board:green/brightness
echo 0 | sudo tee /sys/class/leds/on-board:green/brightness

#change to blue
echo 1 | sudo tee /sys/class/leds/on-board:blue/brightness
echo 0 | sudo tee /sys/class/leds/on-board:blue/brightness

```

LED の制御結果を以下の図に示します：

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-rg.jpg" alt="Mini J501 上の赤と緑の LED 状態"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-gg.jpg" alt="Mini J501 の緑 LED の状態"/>
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/led-bg.jpg" alt="Mini J501 の青と緑の LED インジケーター"/>
</div>

## USB

Mini J501 キャリアボードには、2 つの USB 3.2 Type-A ポート（10Gbps）、USB 3.0 Type-C ポート、デバイスモード／デバッグ用の USB 2.0 Type-C ポートなど、さまざまな USB ポートが搭載されており、多様な接続に対応します。

### USB-A 速度テスト

USB デバイスの速度をテストするスクリプトを作成します：

```bash
sudo vim test_usb
```

以下の内容を貼り付けます：

```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
sudo dd if=/dev/zero of=/dev/$1 bs=1000M count=2 conv=fdatasync
sleep 1
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
sleep 1
sudo dd if=/dev/$1 of=/dev/null bs=1000M count=2
EOF
```

スクリプトに実行権限を付与してテストします：

```bash
sudo chmod +x test_usb
./test_usb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/usba-test.png" alt="Mini J501 での USB-A 速度テスト出力"/>
</div>



### USB 2.0 Type-C ポート

このシリアルポートを使用すると、USB-C データケーブルを介して、PC 側で入出力のデバッグ情報を監視できます。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/debug-port-real.png" alt="Mini J501 USB 2.0 Type-C デバッグポート"/>
</div>


PC（Jetson ではありません）にシリアルポートログインツールをインストールし、`/dev/ttyUSB0` にログインします（`ttyUSB1` や 2 の場合もあります）：

```bash
sudo apt update
sudo apt install screen
screen /dev/ttyUSB0 115200
```

これで、以下のように別の Linux ホストのシリアルポートを介して Jetson のターミナルを操作できます：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/login-usb.png" alt="Mini J501 の USB シリアルコンソールのログインプロンプト"/>
</div>


## ファン

reComputer Jetson Mini J501 には以下が搭載されています：

- 4 ピンファンコネクター（12V PWM）× 1：標準の 12V PWM ファンに対応し、正確な速度制御もサポートするため、高性能な冷却が必要な用途に最適です。

### ハードウェア接続

Mini J501 には、ファン用の標準 4 ピンヘッダーが搭載されています。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan0.png" alt="Mini J501 キャリアボード上の FAN0 コネクタ"/>
</div>

**ファン**のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan1.png" alt="Mini J501 キャリアボード上の FAN1 コネクタ"/>
</div>

**J1** のピン定義は以下のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/fan2.png" alt="Mini J501 キャリアボード上の FAN2 コネクタ"/>
</div>

:::note
詳細については、[こちら](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)をご確認ください。
:::

### 使用方法

**ファン速度を設定するスクリプトを作成します：**

```bash
cat test_fanSpeedSet
```

以下の内容を貼り付けます：

```bash
#!/bin/bash
sudo systemctl stop nvfancontrol
sleep 2
echo "000000" | sudo -S chmod 777 /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
echo $1 > /sys/devices/platform/pwm-fan/hwmon/hwmon1/pwm1
```


また、`jtop` ツールを使用してファン速度を手動で設定することもできます。


## CAN

CAN（Controller Area Network）は、ホストコンピュータを介さずにマイクロコントローラやデバイス同士が通信できる、堅牢な車載バス規格です。  

Mini J501 は、JST 4ピン（GH1.25）に統合された2つの CAN インターフェースを備えています。また、両方の CAN インターフェースは **CAN-FD に対応**しています。CAN0 と CAN1 を以下に示します：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-real.png" alt="Mini J501 CAN コネクタと配線ピン"/>
</div>

**CAN0** と **CAN1** のピン配置は同様です。インターフェース図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-jst.png" alt="Mini J501 上の CAN JST コネクタ"/>
</div>

**CAN0** は **J6** に対応し、ピン定義は以下のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can0-ds.png" alt="CAN0 インターフェイスの設定または状態出力"/>
</div>

**CAN1** は **J7** に対応し、ピン定義は以下のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can1-ds.png" alt="CAN1 インターフェイスの設定または状態出力"/>
</div>

### CAN 通信
このセクションでは、Jetson の CAN0 と CAN1 を接続し、`Classic CAN mode` と `CAN-FD mode` で CAN0 と CAN1 の間でデータを送受信する方法を説明します。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/CAN-connect.png" alt="Mini J501 の 2台のデバイス間の CAN 配線接続"/>
</div>

CAN0 と CAN1 の終端抵抗は、gpiochip1 の line4 にある PAA.04 と、gpiochip1 の line7 にある PAA.07 の2つのピンで制御できます。  

終端抵抗の制御は以下の規則に従います：  
```
When `PAA.04 = 1`, the 120 Ω termination resistor of CAN0 is **disconnected**;  
when `PAA.04 = 0`, the 120 Ω termination resistor of CAN0 is **connected**.

When `PAA.07 = 1`, the 120 Ω termination resistor of CAN1 is **disconnected**;  
when `PAA.07 = 0`, the 120 Ω termination resistor of CAN1 is **connected**.
```

以下のコマンドを入力して、gpiochip 1 のピンを確認します：
```bash
gpioinfo gpiochip1
```

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gpiochip1-can.png" alt="Mini J501 での gpiochip1 CAN セットアップコマンド出力"/>
</div>


以下のコマンドを参照して、`PAA.04` と `PAA.07` を 0 に設定します：
```bash
sudo gpioset --mode=wait gpiochip1 4=0
sudo gpioset --mode=wait gpiochip1 7=0
```

以下のコマンドを参照して、`PAA.04` と `PAA.07` を 1 に設定します：
```bash
sudo gpioset --mode=wait gpiochip1 4=1
sudo gpioset --mode=wait gpiochip1 7=1
```



#### クラシック CAN モード

標準モードで **CAN0** と **CAN1** の間のデータ送受信をテストするために、`test_can.sh` を作成します：

```bash
touch test_can.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
`test_can.sh` のスクリプトコードは以下のとおりです：

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash

echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S ip link set can1 down

# set buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288

 #set to 2M bps
echo "000000" | sudo -S ip link set can0 type can bitrate 2000000
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 type can bitrate 2000000
echo "000000" | sudo -S ip link set can1 up

sleep 2

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

cangen can1 &
candump can0
```

</details>

**CAN0** と **CAN1** の間でデータの送受信が行われます：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can_normal.jpg" alt="Mini J501 CAN 通常モードのバッファサイズ設定"/>
</div>


#### CAN-FD モード

[データシート](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_robotics_J401_datasheet.pdf)には、以下に示す **CAN0/CAN1** インターフェースの配線図が記載されています：


<!-- <div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/can1_datasheet.png" alt="Mini J501 CAN1 データシートの CAN-FD モード用ピン配置"/>
</div> -->

<!-- ここでは、[USB to CAN Analyzer Adapter](https://www.seeedstudio.com/USB-CAN-Analyzer-p-2888.html) を使用して、CAN1 インターフェースでデータ通信を行う方法を説明します。 -->

CAN-FD モードで CAN0 と CAN1 の間のデータ送受信をテストするために、`test_canfd.sh` を作成します：

```bash
touch test_canfd.sh
chmod +x test_can.sh
sudo ./tets_can.sh
```
`test_canfdfd.sh` のスクリプトコードは以下のとおりです：

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash

# configure CAN FD mode
#CAN bus rate set to 500 kbps, data rate set to 5 Mbps.
echo "000000" | sudo -S ip link set can0 down
echo "000000" | sudo -S sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can0 up

echo "000000" | sudo -S ip link set can1 down
echo "000000" | sudo -S sudo ip link set can1 type can bitrate 500000 dbitrate 5000000 berr-reporting on fd on restart-ms 100
echo "000000" | sudo -S ip link set can1 up


# config buffer size
echo "000000" | sudo -S sysctl -w net.core.rmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_max=524288
echo "000000" | sudo -S sysctl -w net.core.rmem_default=524288
echo "000000" | sudo -S sysctl -w net.core.wmem_default=524288


# check CAN FD status
echo "CAN0 status:"
ip -details link show can0

echo "CAN1 status:"
ip -details link show can1

#Enable 5s to test
sudo pkill -f gpioset
gpioset --mode=time --sec=200000 gpiochip1 7=0 &
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip1 4=0 &
GPIO2_PID=$!

candump can0 &
cangen can1 -f

```

</details>

CAN0 と CAN1 の間でデータの送受信が行われます：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/can-fd.jpg" alt="Mini J501 CAN FD ステータス確認の出力"/>
</div>


## GPI && GPO

### GPI

Mini J501 は、GPI 用の標準6ピン JST ヘッダーを備えています。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-real.png" alt="Mini J501 GPI 実機ハードウェア接続"/>
</div>

**GPI** のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-jst.png" alt="Mini J501 GPI JST コネクタ配線"/>
</div>

**J12** のピン定義は以下のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPI-ds.png" alt="Mini J501 GPI データシートのピン割り当て"/>
</div>


入力状態を読み取るために、**GPI 1** から **GPI 4** を有効にします：
```bash
sudo gpioset --mode=wait 0 131=0
```


**GPI 1** から **GPI 4** の入力を読み取るには、以下のコマンドを参照してください：
```bash
sudo gpioget 0 96  #read the input of GPI 1
sudo gpioget 0 104 #read the input of GPI 2
sudo gpioget 0 86  #read the input of GPI 3
sudo gpioget 0 83  #read the input of GPI 4
```

ハイレベルを読み取ると 1 が返され、ローレベルを読み取ると 0 が返されます。

### GPO

Mini J501 は、GPO 用の標準6ピン JST ヘッダーを備えています。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-real.png" alt="Mini J501 GPO 実機ハードウェア接続"/>
</div>


**GPO** のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Mini J501 GPO JST コネクタ配線"/>
</div>

**J14** のピン定義は以下のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Mini J501 GPO データシートのピン割り当て"/>
</div>

出力状態にするために、**GPO 1** から **GPO 4** を有効にします：
```bash
sudo gpioset --mode=wait 0 79=1
```


**GPO 1** から **GPO 4** の出力を設定するには、以下のコマンドを参照してください：

```bash
sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to high voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to high voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to high voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to high voltag


sudo gpioset --mode=wait 0 110=1  #set output of GPO 1 to low voltag
sudo gpioset --mode=wait 0 112=1  #set output of GPO 2 to low voltag
sudo gpioset --mode=wait 0 111=1  #set output of GPO 3 to low voltag
sudo gpioset --mode=wait 0 113=1  #set output of GPO 4 to low voltag
```


## UART

Mini J501 は、UART シリアル通信用の標準6ピン JST ヘッダーを備えています。
UART と GPO は同じ JST インターフェースを使用します。このインターフェースはデフォルトで GPO として機能します。**UART 機能に切り替えるには、新しいデバイスツリーを指定し、デバイスを再起動して変更を反映する必要があります。**


**UART** 通信には、以下の配線に従ってください。ここでは、USB-TTL 変換ツールを例として使用します。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-real.png" alt="Mini J501 UART 実機ハードウェア接続"/>
</div>

**UART** のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-jst.png" alt="Mini J501 UART JST コネクタ配線"/>
</div>

**J14** のピン定義は以下のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/GPO-ds.png" alt="Mini J501 UART データシートのピン割り当て"/>
</div>



:::warning
UART と GPO は同じ物理インターフェースを共有します。デフォルトでは、このインターフェースは GPO として機能します。UART に切り替える場合は、このセクションの内容を参照してください。
:::

モジュールに応じて、対応するデバイスツリーファイルをダウンロードする必要があります。

AGX Orin 32G 用の `.dtb` ダウンロードリンク：  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb)  

AGX Orin 64G 用の `.dtb` ダウンロードリンク：  
[https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb](https://files.seeedstudio.com/wiki/recomputer-j501-mini/tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb)  

デバイスツリーを指定されたパスにコピーします：
```bash
# AGX Orin 32G
sudo cp tegra234-j501x-0000%2Bp3701-0004-recomputer-mini.dtb /boot/

# AGX Orin 64G
sudo cp tegra234-j501x-0000%2Bp3701-0005-recomputer-mini.dtb /boot/
```

`/boot/extlinux/extlinux.conf` をバックアップして編集し、新しい `.dtb` ファイルを指す行を追加します：

```bash
sudo cp /boot/extlinux/extlinux.conf /boot/extlinux/extlinux.conf.bak
sudo vim /boot/extlinux/extlinux.conf
```

使用するデバイスツリーファイル名に基づき、`extlinux.conf` に `FDT=/your_path` の行を追加します。AGX Orin 32G を例に説明します：

```python
LABEL primary
      MENU LABEL primary kernel
      LINUX /boot/Image
      INITRD /boot/initrd
      FDT=/boot/tegra234-j501x-0000+p3701-0004-recomputer-mini.dtb
```
<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/uart-edit.png" alt="AGX Orin 64G の UART 設定編集"/>
</div>


6ピン JST ヘッダーの **UART** は、Jetson 上の `/dev/ttyTHS1` に割り当てられています。`minicom` を使用してシリアルポートのデータ送受信を確認できます：

```bash
sudo apt install minicom
sudo minicom -D /dev/ttyTHS1
```


## RS485

RS485 インターフェースは、産業環境で広く使用される、堅牢でノイズに強い差動通信チャネルを提供します。長距離のマルチドロップシリアル通信に対応し、センサー、モーターコントローラー、PLC、その他の産業機器の接続に最適です。 

### ハードウェア接続

Mini J501 には、RS485 用の JST 4ピン（GH 1.25）ヘッダーが搭載されています。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-real.png" alt="Mini J501 RS-485 実機ハードウェア接続"/>
</div>

**RS485** のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-jst.png" alt="Mini J501 RS-485 JST コネクタ配線"/>
</div>

**J8** のピン定義は次のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485-ds.png" alt="Mini J501 RS-485 データシートのピン割り当て"/>
</div>



### 使用方法
以下のコマンドを参考に、**RS485** インターフェースを有効にします：

```bash
sudo gpioset --mode=wait 1 9=0  # Enable 120R resistance

sudo gpioset --mode=wait 0 126=0 # Enable RS485
```


**RS485** インターフェースは、Jetson 上の `/dev/ttyTHS4` に割り当てられています。`cutecom` を使用して、PC とのシリアルデータの送受信をテストできます：

```bash
sudo apt install cutecom
sudo cutecom
```

`/dev/ttyTHS4` を選択し、Jetson と PC の両方のボーレートを 9600 に設定して、RS485-USB 変換モジュールを介して Jetson と PC を接続します。
シリアルデータの送受信結果を以下の図に示します：

<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_jetson.png" alt="Jetson side" height={200} />
  <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/485_PC.png" alt="PC side" height={200} />
</div>

## I2S

I2S インターフェースは、デバイス間でステレオ音声データを伝送するために設計されたデジタル音声通信バスです。Mini J501 は標準の I2S 信号に対応しており、音声対話、音源定位、リアルタイム音声処理などの用途で、高品質かつ低遅延の音声入出力を実現します。

### ハードウェア接続
Mini J501 には、**I2S** 用の JST 5ピンコネクター（GH 1.25）が1つ搭載されています。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/I2S-real.png" alt="Mini J501 I2S 実機ハードウェア接続"/>
</div>


**I2S** のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-jst.png" alt="Mini J501 I2S JST コネクタ配線"/>
</div>


**J9** のピン定義は次のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-ds.png" alt="Mini J501 I2S データシートのピン割り当て"/>
</div>


### 使用方法

**I2S** を有効にするには、`jetson-io.py` で設定する必要があります。ターミナルで以下を実行します：

```bash
sudo python /opt/nvidia/jetson-io/jetson-io.py
```

次に、以下の4つの手順に従って I2S インターフェースを有効にします：

- 手順1：**Jetson 40-pin header** オプションを選択します  
- 手順2：**Configure header pins manually** を選択します  
- 手順3：`i2s2` を選択します。選択後、`[*]` が表示されます  
- 手順4：設定を保存し、Jetson を再起動します  

<div style={{ 
  display: 'grid', 
  gridTemplateColumns: '1fr 1fr', 
  gap: '10px', 
  justifyContent: 'center', 
  alignItems: 'center' 
}}>

  <!-- Step 1 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>手順 1</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/1-i2s.png" 
         alt="Step 1" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 3 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>手順 3</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/3-i2s.png" 
         alt="Step 3" 
         height={300} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 2 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>手順 2</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/2-i2s.png" 
         alt="Step 2" 
         height={500} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

  <!-- Step 4 -->
  <div style={{ position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '5px',
      left: '5px',
      padding: '2px 6px',
      background: 'rgba(0,0,0,0.6)',
      color: 'white',
      borderRadius: '4px',
      fontSize: '12px'
    }}>手順 4</div>
    <img src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/4-i2s.png" 
         alt="Step 4" 
         height={460} 
         style={{ width: '100%', objectFit: 'contain' }}
    />
  </div>

</div>


**I2S** を有効にした後、このセクションでは I2S を使用して2チャンネルスピーカーを駆動する方法を説明します。まず、ターミナルに以下を入力します：

```bash
amixer -c APE cset name="I2S2 Mux" "ADMAIF1" # Speaker
```

マイクを使用する場合：
```bash
amixer -c APE cset name="ADMAIF2 Mux" "I2S2" # Microphone
```

以下のコマンドを参考にスピーカーを駆動します。`-c` は使用するスピーカーのチャンネル数に変更してください：

```bash
speaker-test -t sine -f 440 -c 2
```

スピーカーが正常に駆動されると、以下の図のようにターミナルに出力が表示されます。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/i2s-speaker.png" alt="Mini J501 I2S スピーカー接続の使用方法"/>
</div>

## RTC


Mini J501 には、**RTC**（3V）用の標準2ピンヘッダーが搭載されています。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc0.png" alt="Mini J501 RTC0 コマンド出力のスクリーンショット"/>
</div>

**RTC** のデータシートの回路図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc1.png" alt="Mini J501 RTC1 コマンド出力のスクリーンショット"/>
</div>

**J15** のピン定義は次のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/rtc2.png" alt="Mini J501 RTC2 コマンド出力のスクリーンショット"/>
</div>



外部バッテリーを接続した後、ターミナルで `rtc0`（オンボードバッテリーに対応するメイン RTC）の動作状態を確認できます：

```bash
cat /sys/class/rtc/rtc0/power/runtime_status
```


## 拡張ポート - GMSL

Mini J501 キャリアボードには、GMSL 拡張ボード用のカメラ拡張ヘッダーが搭載されています。4台の GMSL カメラを同時に接続して動作させることができます。

### ハードウェア接続

以下は Mini J501 キャリアボードの GMSL カメラ拡張ボード接続スロットです（拡張ボードを事前に用意する必要があります）：

<div align="center">
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real1.png" alt="Mini J501 GMSL 実機ハードウェア接続 1"/>
  <img width="450" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-real2.png" alt="Mini J501 GMSL 実機ハードウェア接続 2"/>
</div>

現在対応している GMSL カメラのモデルは以下のとおりです：

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A

### 使用方法

:::note
GMSL 機能を有効にする前に、GMSL 拡張ボードのドライバーを含むバージョンの JetPack がインストールされていることを確認してください。
:::

### Jetson IO ファイルの設定

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p1.png" alt="Mini J501 Jetson IO 設定ファイル 1 ページ目"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/io_p2.png" alt="Mini J501 Jetson IO 設定ファイル 2 ページ目"/>
</div>

:::note
オーバーレイファイルは全部で3つあり、Seeed GMSL 1X4 3G、Seeed GMSL 1X4 6G、Seeed GMSL 1X4、Orbbec Gemini 335Lg です。これらはそれぞれ SG3S の 3G カメラ、SG2 と SG8S の 6G カメラ、Orbbec のカメラに対応しています。図3に示すように、お使いのカメラのモデルに応じて IO ファイルを設定してください。
:::

**手順 2.** ビデオインターフェース設定ツールをインストールします。

```bash
sudo apt update
sudo apt install v4l-utils
```

<!-- ### Gemini 335Lg のカメラを使用する

```bash
#Download the Orbbec Gemini 335Lg visualization tool
wget https://github.com/orbbec/OrbbecSDK_v2/releases/download/v2.4.8/OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
#unzip and run the UI tool
unzip OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64.zip
cd OrbbecViewer_v2.4.8_202507031357_a1355db_linux_aarch64
./OrbbecViewer
```

初めて電源を入れる際は、ファームウェアの更新が必要になる場合があります。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Mini J501 Jetson IO ファイル更新のスクリーンショット"/>
</div>

データストリームを開くと、カメラの映像を確認できます。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="Mini J501 GMSL カメラの Jetson IO 設定"/>
</div> -->

### SGxxx シリーズのカメラを使用する

**ステップ 1.** シリアライザーとデシリアライザーのチャンネル形式を設定します。図中のインターフェース番号は、シリアライザー／デシリアライザーの番号に対応しています。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/gmsl-Interface.png" alt="SGxxx カメラ用 Mini J501 GMSL インターフェース"/>
</div>

```bash
  media-ctl -d /dev/media0 --set-v4l2 '"ser_0_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_1_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_2_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_3_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_0_ch_3":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_4_ch_0":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_0":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_5_ch_1":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_1":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_6_ch_2":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_2":0[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"ser_7_ch_3":1[fmt:YUYV8_1X16/1920x1536]'
  media-ctl -d /dev/media0 --set-v4l2 '"des_1_ch_3":0[fmt:YUYV8_1X16/1920x1536]'

```

:::note
`ser_0_ch_0` はデコーダーの最初のチャンネル、`des_ch_0` は最初のカメラのシリアライザーを表し、他も同様です。接続するカメラの解像度が異なる場合は、カメラの実際の形式に基づいて設定します。
デバイスを再起動するたびに、シリアライザーとデシリアライザーのチャンネル形式を設定する必要があります。
:::

**ステップ 2.** カメラの解像度を設定します。

:::info
ここでは、異なるモデルや解像度のカメラを設定する方法を説明します。
:::

```bash
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video0
v4l2-ctl -V --set-fmt-video=width=1920,height=1080 -c sensor_mode=1  -d /dev/video1
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0  -d /dev/video2
v4l2-ctl -V --set-fmt-video=width=3840,height=2160 -c sensor_mode=2  -d /dev/video3 
```

:::note
`--set-fmt-video` には、接続するカメラに応じて選択した解像度を指定します。sensor_mode もそれに応じて選択します。現在、sensor_mode には3つの選択肢があり、それぞれ異なる解像度に対応しています。

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**ステップ 3.** カメラを起動します。

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video1 ! \
'video/x-raw,width=1920,height=1080,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video2 ! \
'video/x-raw,width=1920,height=1536,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev

gst-launch-1.0 v4l2src device=/dev/video3 ! \
'video/x-raw,width=3840,height=2160,framerate=30/1,format=UYVY' ! \
videoconvert ! autovideosink -ev
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/camera1.png" alt="camera1 の接続と設定を示す SGxxx シリーズカメラインターフェースの使用"/>
</div>

## ディスプレイ

Mini J501 は、高解像度の映像出力用に HDMI を搭載しています。

## リソース

- [reComputer Mini J501 キャリアボード回路図](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_mini_J501_datasheet.pdf)

<!-- - [reComputer Mini J501 キャリアボードデータシート]() -->

- [Seeed の L4T ソースコード](https://github.com/Seeed-Studio/Linux_for_Tegra)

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
