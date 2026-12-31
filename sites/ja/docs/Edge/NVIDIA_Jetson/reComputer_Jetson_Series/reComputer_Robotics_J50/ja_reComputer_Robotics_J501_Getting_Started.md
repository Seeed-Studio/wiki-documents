---
description: このWikiでは、reComputer Jetson Robotics J501キャリアボードのハードウェア機能とインターフェースの使用方法を詳しく紹介します。詳細な仕様、対応モジュール、セットアップ手順に加え、2基のM.2 Key Mスロット、10GbE + 4基の1GbEイーサネット、USB 3.0、4基のCANインターフェース（ネイティブ2基 + SPI-CAN変換2基）、UART、DI/DO、I2S、GMSL2カメラ拡張など、各種インターフェースの実践的な使用ガイドを掲載し、J501プラットフォームでのロボット開発をすぐに始められるよう支援します。
title: reComputer Robotics J501 Jetson のハードウェアと入門
tags:
  - reComputer Robotics J501
  - JetPack のフラッシュ
  - ロボティクス
  - インターフェースの使用
  - インターフェース
  - ハードウェア
image: https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg
slug: /ai_robotics_recomputer_j501_robotics_getting_started
sku: 100090853,100076722,100060802,100032662
last_update:
  date: 12/09/2025
  author: Lorraine
createdAt: '2026-01-12'
updatedAt: '2026-09-22'
url: https://wiki.seeedstudio.com/ja/ai_robotics_recomputer_j501_robotics_getting_started/
---

# Robotics J501のハードウェアと入門ガイド

reComputer Robotics J501は、高度なロボット工学および産業用途向けに設計された高性能エッジAIキャリアボードです。MAXNモードのNVIDIA Jetson AGX Orinモジュール（32GB/64GB）に対応し、最大275 TOPSのAI性能を発揮します。

1基の10GbEと4基の1GbEイーサネットポート、NVMe SSD用の2基のM.2 Key Mスロット、5GおよびWi-Fi/BTモジュール用のM.2スロット、複数のUSB 3.0ポート、4基のCANインターフェース（ネイティブ2基 + SPI-CAN変換2基）、GMSL2カメラ拡張、DI/DO、I2S、UART、RS485を含む豊富なI/Oなど、多彩な接続機能を備え、複雑なマルチセンサーフュージョンとリアルタイムAI処理を実現する強力なロボットの頭脳として機能します。

JetPack 6.2.1とLinux BSPがプリインストールされており、スムーズに導入できます。NVIDIA Isaac ROS、Hugging Face、PyTorch、ROS 2/1などのフレームワークに対応するJ501は、大規模言語モデルによる意思決定と実際のロボット制御をつなぎ、すぐに使えるインターフェースと最適化されたAIフレームワークによって自律ロボットの開発を加速します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hardware_overview.png.jpg" alt="メインボードとインターフェースを含む Robotics J501 ハードウェア概要"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Robotics-J5012-with-GMSL-extension-board-p-6682.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱</font></span></strong>
    </a>
</div>

## 主な特長  

- **高性能AI**：Jetson AGX Orin 32/64GBモジュール、Ampere GPU、DLAエンジンにより最大275 TOPSを実現
- **豊富な接続機能**：2基のM.2 Key M（NVMe）、Key E（WiFi/BT）+ Key B（5G）、1基の10GbE + 4基の1GbE、3基のUSB 3.0、2基のUSB-C
- **4基のCAN-FD**：電気的に絶縁されたネイティブ2基 + SPI-CAN変換2基のインターフェース
- **GMSL2ビジョン**：高速カメラ接続用のGMSL2インターフェース1基
- **産業向け設計**：19～48V DC入力、-10～60°Cでの動作、絶縁インターフェース、JetPack 6.2.1プリインストール
- **ロボット対応**：ROS 2/1、Isaac ROSに対応、DI/DO、I2S、UART、RS485を搭載、AMRと自動化に最適化

## 仕様

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>Jetson AGX Orinシステムオンモジュール</th>
    </tr>
    <tr>
      <th style={{width: '25%'}}>仕様</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5011</th>
      <th style={{width: '37.5%'}}>reComputer Robotics J5012</th>
    </tr>
    <tr>
      <td>モジュール</td>
      <td>NVIDIA Jetson AGX Orin 32GB</td>
      <td>NVIDIA Jetson AGX Orin 64GB</td>
    </tr>
    <tr>
      <td>AI性能</td>
      <td>200 TOPS</td>
      <td>275 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1792コア NVIDIA Ampere @ 930 MHz</td>
      <td>2048コア NVIDIA Ampere @ 1.3 GHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>8コア Arm Cortex-A78AE @ 2.0 GHz</td>
      <td>12コア Arm Cortex-A78AE @ 2.2 GHz</td>
    </tr>
    <tr>
      <td>メモリ</td>
      <td>32GB 256ビット LPDDR5 @ 204.8 GB/s</td>
      <td>64GB 256ビット LPDDR5 @ 204.8 GB/s</td>
    </tr>
    <tr>
      <td>ビデオエンコーダー</td>
      <td>1x 4K60 / 3x 4K30 / 6x 1080p60 / 12x 1080p30 (H.265)</td>
      <td>2x 4K60 / 6x 4K30 / 8x 1080p60 / 16x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>ビデオデコーダー</td>
      <td>1x 8K30 / 2x 4K60 / 4x 4K30 / 9x 1080p60 / 18x 1080p30 (H.265)</td>
      <td>1x 8K30 / 3x 4K60 / 7x 4K30 / 11x 1080p60 / 22x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>CSIカメラ</td>
      <td colSpan={2}>最大6台のカメラ（仮想チャネル経由で16台）<br/>16レーン MIPI CSI-2<br/>D-PHY 2.1（最大40Gbps） / C-PHY 2.0（最大164Gbps）</td>
    </tr>
    <tr>
      <td>機械仕様</td>
      <td colSpan={2}>100mm x 87mm<br/>699ピン Molex Mirror Mezzコネクター<br/>一体型熱伝達プレート</td>
    </tr>
    <tr>
      <th colSpan={3} style={{ fontSize: '24px', fontWeight: 'bold' }}>キャリアボード</th>
    </tr>
    <tr>
      <th>ストレージ</th>
      <td colSpan={2}>2基のM.2 Key-M（NVMe 2280 SSD）<br/>1基のM.2 Key-B（4G/5Gモジュール用）</td>
    </tr>
    <tr>
      <th>ネットワーク</th>
      <td colSpan={2}>1基のM.2 Key-E（WiFi/BT）<br/>1基のRJ45 10GbE + 4基のRJ45 1GbE</td>
    </tr>
    <tr>
      <th>USB</th>
      <td colSpan={2}>3基のUSB 3.0 Type-A<br/>1基のUSB 3.0 Type-C（リカバリー）<br/>1基のUSB 2.0 Type-C（デバッグUART）</td>
    </tr>
    <tr>
      <th>DI/DO/CAN</th>
      <td colSpan={2}>1基の2x10P 3.81mm端子台 - 4基のDI @12V + 4基のDO @40V + 4基のCAN（CAN-FD対応、電気的に絶縁）</td>
    </tr>
    <tr>
      <th>GMSL</th>
      <td colSpan={2}>2基のMini-Fakraコネクター（GMSL2カメラ8台用）（オプション）</td>
    </tr>
    <tr>
      <th>シリアル</th>
      <td colSpan={2}>2基のDB9（RS232/422/485）</td>
    </tr>
    <tr>
      <th>ディスプレイ</th>
      <td colSpan={2}>1基のHDMI 2.1</td>
    </tr>
    <tr>
      <th>ファン</th>
      <td colSpan={2}>1×12 V (2.54 mm), 1×5 V (1.25 mm JST)</td>
    </tr>
    <tr>
      <th>ボタン</th>
      <td colSpan={2}>リカバリー1基 + リセット1基</td>
    </tr>
    <tr>
      <th>LED</th>
      <td colSpan={2}>3基のLED（電源、SSD、ユーザーLED）</td>
    </tr>
    <tr>
      <th>RTC</th>
      <td colSpan={2}>1基のCR1220電池ホルダー、1基のRTC 2ピンヘッダー</td>
    </tr>
    <tr>
      <th>電源入力</th>
      <td colSpan={2}>5.08mm端子台経由で19～48V DC（電源アダプターは付属しません）</td>
    </tr>
    <tr>
      <th>消費電力</th>
      <td colSpan={2}>Jetson AGX Orinモジュール：最大60W（MAXNモード）<br/>システム全体のピーク：75W（周辺機器を含む）</td>
    </tr>
    <tr>
      <th>ソフトウェア</th>
      <td colSpan={2}>Jetpack 6.2.1</td>
    </tr>
    <tr>
      <th>機械仕様</th>
      <td colSpan={2}>
        寸法：210mm x 180mm x 87mm（スタンドを含む）<br/>
        重量：200g<br/>
        取り付け：デスク / 壁 / DINレール（DINブラケットは付属品に同梱）<br/>
        動作温度：-10℃～60℃（25W） / -10℃～55℃（MAXN）
      </td>
    </tr>
    <tr>
      <th>保証</th>
      <td colSpan={2}>2年間</td>
    </tr>
    <tr>
      <th>認証</th>
      <td colSpan={2}>RoHS, REACH, CE, FCC, UKCA, KC</td>
    </tr>
  </tbody>
</table>
</div>

**GMSL拡張ボードの仕様（オプション）**

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th>デシリアライザー</th>
      <td>MAX96712</td>
    </tr>
    <tr>
      <th>GMSLインターフェース</th>
      <td>2基のRobotics-Fakraオスコネクター</td>
    </tr>
    <tr>
      <th>GMSL入力</th>
      <td>最大8台のGMSL2カメラ</td>
    </tr>
    <tr>
      <th>接続方法</th>
      <td>GMSL2 Fakra 1対4オス-オスケーブル</td>
    </tr>
    <tr>
      <th>POCインターフェースの機能</th>
      <td>電力とデータの同時伝送に対応</td>
    </tr>
  </tbody>
</table>
</div>

## ハードウェア概要

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_1.png" alt="コネクタ付き Robotics J501 ハードウェア概要の正面図"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_2.png" alt="ポート付き Robotics J501 ハードウェア概要の背面図"/>
</div>

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/hw_overview_3.png" alt="冷却機構付き Robotics J501 ハードウェア概要の側面図"/>
</div>

## 📦 JetPack OSの書き込み

### 対応モジュール

- [NVIDIA® Jetson AGX Orin™ モジュール 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ モジュール 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### 前提条件

- UbuntuホストPC
- reComputer Robotics J501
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

### JetPackイメージの準備

ここでは、使用するJetsonモジュールに対応するシステムイメージをUbuntu PCにダウンロードします：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>JetPackバージョン</th>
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
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQA9N1xTmC0GQa150Xb3g_sHAf_jKB4BNG8zIqqLkaQzO9g">ダウンロード</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCmyse95YrNRY2xFlcE8oNvAeuU6bg7_zZrmk8IRrHw-6M">ダウンロード</a></td>
      <td><code style={{overflowWrap: 'anywhere'}}>70d986c9d8a553c03a9179c75d3c1e7a4123f63dd2c4170088afc4036b8cae94</code></td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.1</td>
      <td> AGX Orin 64GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCiNRM83_Q1Qq2lodZbxxz7AQb046lJeZh4aTUo20T6ks4">ダウンロード</a></td>
      <td>46167c63566fa07d9882be338becd44<br />7021c8fc0a73da18d0291c414cf5c6f4a</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td>✅</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAWnjh2iWzeRI1rKN5Bb_HxAX3P3GxPMHSb-60VmCPCgx4?e=a5yyXH">ダウンロード</a></td>
      <td>e868fd8c7ad05d3acc8c9808f42e1835<br/>28f11df14f48cb6ae16464adb4f23d1f </td>
    </tr>
  </tbody>
</table>
</div>

:::danger
JetPack イメージファイルはサイズが大きく、ダウンロードに約60分かかる場合があります。ダウンロードが完了するまでお待ちください。
:::

:::info
ダウンロードしたファームウェアの整合性を確認するには、SHA256 ハッシュ値を比較できます。

Ubuntu ホストマシンでターミナルを開き、コマンド `sha256sum <File>` を実行して、ダウンロードしたファイルの SHA256 ハッシュ値を取得します。得られたハッシュ値が Wiki に記載されている SHA256 ハッシュ値と一致すれば、ダウンロードしたファームウェアが完全で破損していないことを確認できます。
:::

⚙️ **SEEED の Jetson キャリアボード用のすべての `.dts` ファイルとその他のソースコードは、以下からダウンロードできます：** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### 強制リカバリーモードに入る

:::info
インストール手順に進む前に、ボードが強制リカバリーモードになっていることを確認する必要があります。
:::

<details>

<summary> 手順 </summary>

**ステップ 1.** USB Type-C データ転送ケーブルを USB2.0 DEVICE ポートと Ubuntu ホスト PC の間に接続します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/flash_1.png" alt="フラッシュのため USB-C 経由で強制リカバリーモード接続されたデバイス" />
</div>

**ステップ 2.** ピンを RECOVERY ホールに差し込み、リカバリーボタンを押したままにします。

**ステップ 3.** 電源を接続します。

**ステップ 4.** リカバリーボタンを離します。

**ステップ 5.** Linux ホスト PC でターミナルウィンドウを開き、コマンド `lsusb` を入力します。使用している Jetson SoM に応じて、以下のいずれかが出力されれば、ボードは強制リカバリーモードになっています。

- AGX Orin 32GB の場合：**0955:7223 NVidia Corp**
- AGX Orin 64GB の場合：**0955:7023 NVidia Corp**

以下の画像は AGX Orin 32GB の例です：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/lsusb.png" alt="force mode の NVIDIA リカバリーデバイスを一覧表示する lsusb の出力"/>
</div>

</details>

### Jetson への書き込み

**ステップ 1：** ダウンロードしたイメージファイルを展開します：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-7.2.0-39.2.0-2026-06-26.tar.gz
# For JetPack 6.2.1 example: sudo tar xpf mfi_recomputer-robo-agx-orin-32g-j501-6.2.1-36.4.4-2026-02-11.tar.gz
```

**ステップ 2：** 以下のコマンドを実行して、JetPack システムを NVMe SSD に書き込みます：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-robo-agx-orin-j501x
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

書き込みが成功すると、以下の出力が表示されます。

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="mfi_recomputer-robo-agx-orin-j501x に移動した後のターミナルプロンプト"/></div>

:::note
書き込みコマンドの実行には2〜10分かかる場合があります。
:::

**ステップ 3：** PD-HDMI アダプターを使用して Robotics J501 を HDMI 入力対応ディスプレイに接続するか、PD ケーブルを使用して PD 入力対応ディスプレイに直接接続し、初期設定を完了します：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Robotics J501 書き込み用の JetPack 6 設定画面"/>
</div>

:::info
必要に応じて **System Configuration** を完了してください。
:::

## 🔌 インターフェースの使用方法

以下では、Robotics J501 ボードの各種インターフェースとその使用方法を紹介します。

## M.2 Key M

J501 には、高速ストレージ拡張用に PCIe Gen4x4 NVMe SSD をサポートする M.2 Key M スロットが2つ搭載されています。

### 対応 SSD は以下のとおりです

- [128GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### ハードウェア接続

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m_1.png" alt="Robotics J501 ボード上の M.2 Key M コネクタ"/>
</div>

### 使用方法

Jetson デバイスでターミナルを開き、以下のコマンドを入力して SSD の読み書き速度をテストします。

**ステップ 1.** テスト用ディレクトリとファイルを作成します：

```bash
mkdir ssd
touch ~/ssd/test
```

**ステップ 2.** 書き込み性能をテストします：

```bash
dd if=/dev/zero of=/home/$USER/ssd/test bs=1024M count=5 conv=fdatasync
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_m2.png" alt="Robotics J501 スロットに取り付けられた M.2 Key M モジュール"/>
</div>

**ステップ 3.** SSD の情報を確認します：

```bash
nvme list
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer-j501-mini/nvme-t2.png" alt="Robotics J501 の M.2 スロットに装着した NVMe ドライブ"/>
</div>

:::danger
テスト完了後、sudo rm /home/$USER/ssd/test コマンドを実行してキャッシュファイルを削除してください。
:::

## M.2 Key E（WiFi/BT）

M.2 Key E スロットは、無線接続用の Wi-Fi 6 および Bluetooth 5.x モジュールをサポートします。


### ハードウェア接続

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_1.png" alt="Robotics J501 上の無線モジュール用 M.2 Key E コネクタ"/>
</div>

:::tip

**注：インターフェースを使用する前に、筐体のネジを取り外し、下図のように対応するモジュールを取り付ける必要があります。**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="Robotics J501 内部の M.2 Key E スロットを示す開いたシャーシ"/>
</div>
:::

### 使用方法

**性能テスト：**
Wi-Fi の性能をテストするには、以下のコマンドを使用します（IP アドレスをテストサーバーのものに置き換えてください）：

```bash
# On server: iperf3 -s
# On client:
iperf3 -c 192.168.7.157
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_2.png" alt="Robotics J501 に取り付けられた M.2 Key E 無線モジュール"/>
</div>

M.2 Key E スロットを介して Bluetooth 機能を利用できます。
**Bluetooth テスト：**
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_e_3.png" alt="Robotics J501 上の M.2 Key E アンテナ接続"/>
</div>

## M.2 Key B（4G/5G モジュール）

M.2 Key B スロットは、Nano SIM カードホルダーを備えた 4G/5G セルラーモジュールをサポートします。

### ハードウェア接続

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/keyb-keye.png" alt="M.2 Key B および Key E スロットを強調したボードレイアウト"/>
</div>

:::tip

**注：インターフェースを使用する前に、筐体のネジを取り外し、下図のように対応するモジュールを取り付ける必要があります。**
<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/open-board.png" alt="M.2 スロットと冷却を示す開いた Robotics J501 シャーシ"/>
</div>
:::

### 使用方法

**ステップ 1.** ハードウェアの認識を確認する

```bash
lsusb 
```

このコマンドは、システムに接続されているすべての USB デバイスの一覧を、メーカー（ID）、種類、その他の情報とともに表示します。例えば、Quectel Wireless Solutions Co., Ltd. EM12-G のデバイスが出力に表示されれば、5G モジュールが存在することを示します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_1.png" alt="Robotics J501 スロットに位置合わせされた M.2 Key B モジュール"/>
</div>

**ステップ 2.** ドライバーの読み込みを確認する
5G モジュールに必要な option ドライバーが読み込まれていることを確認する必要があります。lsmod コマンドで確認できます。

```bash
lsmod | grep option 
```

option ドライバーが正常に読み込まれていれば、ドライバーに関する情報が出力に表示されます。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_2.png" alt="Robotics J501 スロットに装着された M.2 Key B モジュール"/>
</div>

**ステップ 3.** ModemManager を設定する
ModemManager はモデムデバイスを管理するためのツールで、インストールして再起動する必要があります。

```bash
sudo apt install modemmanager 
sudo systemctl restart ModemManager 
```

apt install コマンドで ModemManager パッケージをインストールし、systemctl restart で ModemManager サービスを再起動して、新しい設定を反映させます。

**ステップ 4.** モジュールの識別を確認する
mmcli -L コマンドを使用して、ModemManager が 5G モジュールを正しく識別できるか確認します。

```bash
mmcli -L 
```

5G モジュールが認識されると、/org/freedesktop/ModemManager1/Modem/0 のような出力が表示され、検出されたモデムデバイスへのパスが示されます。
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_3.png" alt="Robotics J501 上でネジで固定された M.2 Key B モジュール"/>
</div>

**ステップ 5.** APN を設定する
APN（アクセスポイント名）は、モバイルデバイスをネットワークに接続するために重要です。nmcli コマンドを使用してベアラープロファイルを作成します。China Mobile を例に、以下のコマンドで設定ファイルを作成できます：

```bash
sudo nmcli con add type gsm ifname "*" apn "CMNET" ipv4.method  auto 
```

このコマンドは、新しい GSM（移動体通信用グローバルシステム）タイプの接続を追加し、APN に "CMNET" を指定して、IPv4 の自動設定を使用します。

**ステップ 6.** 接続を有効にする
ベアラープロファイルを作成したら、接続を有効にする必要があります。

```bash
sudo nmcli con up "gsm" 
```

このコマンドは GSM 接続を有効にします。成功すると確認メッセージが表示されます。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_4.png" alt="アンテナに接続された M.2 Key B 無線モジュール"/>
</div>

**ステップ 7.** モジュールの識別を再確認する
mmcli -L コマンドを再度実行し、APN の設定後もモジュールが認識されていることを確認します。

```bash
mmcli -L 
```

**ステップ 8.** モジュールの状態を確認する
最後に、mmcli -m 0 コマンドを使用して、IP アドレスの割り当て、通信事業者、ネットワーク接続状態など、モジュールの詳細情報を確認できます。

```bash
mmcli -m 0 
```

このコマンドは、メーカー、モデル、サポートされているネットワーク技術と現在のネットワーク技術、デバイスの状態、接続先のネットワーク事業者など、5G モジュールの包括的な情報を表示します。
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/key_b_5.png" alt="Robotics J501 ヒートシンクの下に取り付けられた M.2 Key B モジュール"/>
</div>

## イーサネット

Robotics J501 は、10GbE（ネイティブ）RJ45 ポートを 1 基、1GbE（PCIe スイッチ経由）RJ45 ポートを 4 基備えています。10GbE ポートには TI TQSPH-10G PHY が搭載され、10/5/2.5/1/0.1 GbE の 5 つの速度に対応しています。1GbE ポートは 10/100/1000M の速度に対応しています。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_1.png" alt="RJ45 ケーブルで接続された Robotics J501 の Ethernet ポート"/>
</div>

**各ポートの LED インジケーター：**

- **緑色 LED：** 10G/5G/2.5G/1000M リンク時に点灯
- **黄色 LED：** ネットワーク通信時に点滅

イーサネットポートの速度をテストするには、次のように `iperf3` を使用します：

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` は iperf3 サーバーの IP アドレスです。クライアントはこのサーバーに接続して帯域幅テストを実行します。
`<bind_ip>` は、指定したローカル IP アドレスをテストトラフィックの送信元としてバインドします。
:::

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/eth_speed.png" alt="Robotics J501 の Ethernet リンク速度を表示するターミナル出力"/>
</div>

## LED

J501 には複数のステータス LED が搭載されています：

- **PWR LED：** 電源状態（緑色）
- **ACT LED：** システムの動作状態（黄色）
- **USR LED：** GPIO による制御

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_1.png" alt="ボード上で点灯している Robotics J501 ステータス LED インジケーター"/>
</div>

### 使用方法

以下では、USER LED を緑色、赤色、または青色に制御する方法を示します。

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
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/led_test.png" alt="Robotics J501 の LED インジケーターをテストするターミナルコマンド"/>
</div>

## USB

Robotics J501 は、USB 3.2 Type-A ポートを 4 基（内部 USB 3.1 Gen1 ハブ経由で、高速周辺機器、ストレージデバイス、カメラの接続に最大 5Gbps のデータ転送速度をサポート）と、USB 2.0 Type-C デバッグポートを 1 基（システムログへのアクセス、起動時の問題のデバッグ、ファームウェア更新を行うためのシリアルコンソールとして機能）備えています。

### USB-A 速度テスト

USB デバイスの速度をテストするスクリプトを作成します：

```bash
vim test_usb.sh
```

以下の内容を貼り付けます：
<details>
<summary> test_usb.sh </summary>
```bash
cat <<'EOF' | sudo tee test_usb.sh >/dev/null
#!/bin/bash
set -e

MOUNT_POINT="$1"
TEST_FILE="$MOUNT_POINT/test_usb_speed.bin"

if [ -z "$MOUNT_POINT" ]; then
  echo "Usage: $0 <mount_point>"
  echo "Example: $0 /media/seeed/USB"
  exit 1
fi

if [ ! -d "$MOUNT_POINT" ]; then
  echo "Error: $MOUNT_POINT is not a directory"
  exit 1
fi

echo "Write test..."
dd if=/dev/zero of="$TEST_FILE" bs=1M count=2048 conv=fdatasync status=progress

echo
echo "Drop caches..."
sync
echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null

echo "Read test..."
dd if="$TEST_FILE" of=/dev/null bs=1M count=2048 status=progress

echo
echo "Cleaning up..."
rm -f "$TEST_FILE"
EOF

```

</details>

スクリプトに実行権限を付与してテストします：

```bash
sudo chmod +x test_usb.sh
./test_usb.sh /mnt          # If your USB drive is mounted at /mnt
# Or
./test_usb.sh /media/usb    # If your USB drive is mounted at /media/usb
# Or
./test_usb.sh /path/to/your/usb/mount_point
```

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/USB-A_Speed_Test.png" alt="Robotics J501 の USB-A ポート速度テスト結果"/>
</div>

:::note
まず `df -h` または `lsblk` コマンドを使用して、USB デバイスの実際のマウントポイントを確認してください！
:::

### USB 2.0 Type-C ポート

このシリアルポートを USB-C データケーブルで接続すると、PC 側で入出力のデバッグ情報を監視できます。

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug.png" alt="Robotics J501 に接続された USB-C デバッグコンソールケーブル"/>
</div>

**ステップ 1.** シリアルポートツールを開き（ここでは MobaXterm を例として使用します）、新しいセッションを作成します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/1.png" alt="Robotics J501 エッジコネクタ上の USB 2.0 Type-C ポート"/>
</div>

**ステップ 2.** Serial ツールを選択します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/2.png" alt="Robotics J501 の Type-C ポートに接続された USB-C ケーブル"/>
</div>

**ステップ 3.** 対応するシリアルポートを選択し、ボーレートを 115200 に設定して "OK" をクリックします。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_1.png" alt="USB 2.0 Type-C ポートのデバッグ接続図"/>
</div>

**ステップ 4.** ユーザー名とパスワードを使用して reComputer Super にログインします。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/usb_debug_2.png" alt="ターミナル出力付きの USB 2.0 Type-C ポートデバッグセットアップ"/>
</div>

## ファン

Robotics J501 は、Jetson モジュールとキャリアボードのコンポーネントを冷却するための 4 ピン PWM ファンコネクタを 2 つ備えています：

- **12V ファン**：2.54 mm コネクタ、最大 1.5A、高性能な冷却に適しています
- **5V ファン**：1.25 mm JST コネクタ、最大 1.5A、低消費電力で静音性の高い冷却に最適です

PWM 制御により、システム温度に応じてファン速度を動的かつ正確に調整でき、騒音と消費電力を抑えながら効率的に冷却できます。

**12V ファンのピン配置：**

12V ファンコネクタ（2.54 mm）のピン配置は次のとおりです：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan_12v_pinout.png" alt="12V ファンコネクタのピン配置図"/>
</div>

### 使用方法

**手動 PWM 制御：**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/fan.png" alt="ファン速度制御コマンドの出力"/>
</div>

:::note
デフォルトの温度管理ポリシーは `/etc/nvpmodel.conf` にあらかじめ設定されています。カスタムプロファイルについては、[NVIDIA Jetson Linux 開発者ガイド](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)を参照してください。
:::

また、`jtop` ツールを使用してファン速度を手動で設定することもできます。

ターミナルで次のコマンドを入力して **jtop** をインストールできます。

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

次に、reComputer Mini を再起動します：

```bash
sudo reboot
```

**jtop** をインストールした後、ターミナルで起動できます：

```bash
jtop
```

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J501/jtop.png" alt="ファン速度を示す jtop システムモニター"/>
</div>

## CAN

reComputer Robotics J501 は、4 つの独立した CAN インターフェース（CAN 0、CAN 1、CAN 2、CAN 3）を備えており、DI/DO インターフェースと J25 2x10P コネクタを共有します。これらのインターフェースは Classic CAN と CAN FD の両方の通信プロトコルに対応し、高い耐干渉性能とリアルタイムのデータ伝送を備えているため、車載電子機器、産業オートメーション、ロボット工学などの産業制御用途に適しています。

### 使用方法

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_1.png" alt="CAN ハードウェア接続の配線図"/>
</div>
これは CAN インターフェースの回路図です。

### CAN 通信

このセクションでは、Jetson 上で CAN0↔CAN1 と CAN2↔CAN3 を接続し、Classic CAN モードと CAN‑FD モードの両方で各ペア間のデータを送受信する方法を示します。

| チャンネル名 | インターフェースの種類 | ピン名 | GPIO チップ | GPIO 番号 | 終端抵抗の制御 |
|--------------|----------------|----------|-----------|-------------|------------------------------|
| CAN0         | ネイティブ         | CAN0_120R_EN | gpiochip2 | 9        | gpiochip2 line9              |
| CAN1         | ネイティブ         | CAN1_120R_EN | gpiochip2 | 8        | gpiochip2 line8              |
| CAN2         | SPI-CAN 変換     | CAN2_120R_EN | gpiochip2 | 10       | gpiochip2 line10             |
| CAN3         | SPI-CAN 変換     | CAN3_120R_EN | gpiochip2 | 12       | gpiochip2 line12             |

4 つの CAN チャンネルの 120 Ω 終端抵抗は、`gpiochip2` の対応する GPIO ラインによって制御されます。制御信号はアクティブローです。ラインを `0` に設定すると終端抵抗が接続され、`1` に設定すると切断されます。

GPIO ラインを表示するには、次のコマンドを入力します：

```bash
gpioinfo gpiochip2
```

終端抵抗を接続するには、次のコマンドを使用します：

```bash
sudo gpioset --mode=wait gpiochip2 9=0  # CAN0
sudo gpioset --mode=wait gpiochip2 8=0  # CAN1
sudo gpioset --mode=wait gpiochip2 10=0 # CAN2
sudo gpioset --mode=wait gpiochip2 12=0 # CAN3
```

終端抵抗を切断するには、次のコマンドを使用します：

```bash
sudo gpioset --mode=wait gpiochip2 9=1  # CAN0
sudo gpioset --mode=wait gpiochip2 8=1  # CAN1
sudo gpioset --mode=wait gpiochip2 10=1 # CAN2
sudo gpioset --mode=wait gpiochip2 12=1 # CAN3
```

#### Classic CAN モード

次のスクリプトは、終端抵抗の有効化、ビットレートの設定、双方向のデータ送信を含む、CAN0/CAN1 間および CAN2/CAN3 間のループバック通信テストを実行します。

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_hw_2.png" alt="終端付きのクラシック CAN ハードウェア構成"/>
</div>

配線図を以下に示します：

| 接続元 | 接続先 |
| --- | --- |
| CAN0_H | CAN1_H |
| CAN0_L | CAN1_L |
| CAN2_H | CAN3_H |
| CAN2_L | CAN3_L |

配線図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/CAN-connect.png" alt="2台のデバイス間の CAN バス接続"/>
</div>

`test_can.sh` を作成し、標準モードで CAN0↔CAN1 および CAN2↔CAN3 間のデータ送受信をテストします：

```bash
touch test_can.sh
sudo chmod +x test_can.sh
sudo ./test_can.sh
```

`test_can.sh` のスクリプトコードは次のとおりです：

<details>
<summary> test_can.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffer sizes
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# Set bitrate, 1 Mbps
BITRATE=1000000
echo "$PW" | sudo -S ip link set can0 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can1 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up

echo "$PW" | sudo -S ip link set can2 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can3 type can bitrate ${BITRATE}
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 & # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 & # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 & # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 & # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 & 
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump runs until you Ctrl+C)
wait
```

</details>

:::note
CAN テストスクリプト内の PW を、ご自身の Jetson のパスワードに置き換えてください。
:::

**CAN0** と **CAN1** 間のデータ送受信が完了します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test.png" alt="CAN フレームを受信する candump のターミナル出力"/>
</div>

#### CAN-FD モード

CAN FD は、より高速なデータ転送速度と、より長いデータフレームに対応しています。以下のスクリプトは CAN FD のループバックテストを実行します。

`test_canfd.sh` を作成し、CAN-FD モードで **CAN0↔CAN1** および **CAN2↔CAN3** 間のデータ送受信をテストします：

```bash
touch test_canfd.sh
sudo chmod +x test_canfd.sh
sudo ./test_canfd.sh
```

`test_canfd.sh` のスクリプトコードは次のとおりです：

<details>
<summary> test_canfd.sh </summary>

```sh
#!/bin/bash
set -e

PW="000000"

echo "$PW" | sudo -S ip link set can0 down || true
echo "$PW" | sudo -S ip link set can1 down || true
echo "$PW" | sudo -S ip link set can2 down || true
echo "$PW" | sudo -S ip link set can3 down || true

# Set socket buffers
echo "$PW" | sudo -S sysctl -w net.core.rmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_max=524288
echo "$PW" | sudo -S sysctl -w net.core.rmem_default=524288
echo "$PW" | sudo -S sysctl -w net.core.wmem_default=524288

# ---- CAN-FD parameters ----
BITRATE=500000        # Arbitration (nominal) bitrate
DBITRATE=5000000      # Data phase bitrate (FD fast mode)

# Configure CAN-FD: arbitration bitrate + data bitrate + FD on + error reporting + auto restart
echo "$PW" | sudo -S ip link set can0 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can1 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can2 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100
echo "$PW" | sudo -S ip link set can3 type can bitrate $BITRATE dbitrate $DBITRATE fd on berr-reporting on restart-ms 100

echo "$PW" | sudo -S ip link set can0 up
echo "$PW" | sudo -S ip link set can1 up
echo "$PW" | sudo -S ip link set can2 up
echo "$PW" | sudo -S ip link set can3 up

sleep 1

# Enable termination resistors
sudo pkill -f gpioset || true
gpioset --mode=time --sec=200000 gpiochip2 8=0 &   # enable CAN1 120R
GPIO1_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 9=0 &   # enable CAN0 120R
GPIO2_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 12=0 &  # enable CAN3 120R
GPIO3_PID=$!
gpioset --mode=time --sec=200000 gpiochip2 10=0 &  # enable CAN2 120R
GPIO4_PID=$!

echo "Start candump on can0 & can1..."
candump can0 &
DUMP0_PID=$!
candump can1 &
DUMP1_PID=$!

echo "Start candump on can2 & can3..."
candump can2 &
DUMP2_PID=$!
candump can3 &
DUMP3_PID=$!

echo "Start cangen on can0 & can1 and can2 & can3 (bi-directional test)..."
# -g 10 sends one frame every 10 ms; adjust as needed
cangen can0 -g 10 &
GEN0_PID=$!
cangen can1 -g 10 &
GEN1_PID=$!
cangen can2 -g 10 &
GEN2_PID=$!
cangen can3 -g 10 &
GEN3_PID=$!

# Cleanup background processes on Ctrl+C
cleanup() {
  echo
  echo "Stopping CAN-FD test..."
  kill $GEN0_PID $GEN1_PID $DUMP0_PID $DUMP1_PID $GPIO1_PID $GPIO2_PID 2>/dev/null || true
  kill $GEN2_PID $GEN3_PID $DUMP2_PID $DUMP3_PID $GPIO3_PID $GPIO4_PID 2>/dev/null || true
  echo "$PW" | sudo -S ip link set can0 down || true
  echo "$PW" | sudo -S ip link set can1 down || true
  echo "$PW" | sudo -S ip link set can2 down || true
  echo "$PW" | sudo -S ip link set can3 down || true
  echo "Done."
}
trap cleanup INT TERM

# Wait for child processes (candump will run until you Ctrl+C)
wait
```

</details>

:::note
CAN テストスクリプト内の PW を、ご自身の Jetson のパスワードに置き換えてください。
:::

**CAN0↔CAN1** および **CAN2↔CAN3** 間のデータ送受信が完了します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/can_test_2.png" alt="cansend コマンドと candump の CAN テスト結果"/>
</div>

## DI/DO

reComputer Robotics J501 の DI/DO インターフェースは J25 2x10P コネクタに統合されており、CAN インターフェースとコネクタを共有しています。4 チャンネルのデジタル入力と 4 チャンネルのデジタル出力に対応し、安定した信号伝送と産業用電圧への対応を特長としており、デジタルセンサー、リレー、その他の周辺機器の接続に適しています。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_test.png" alt="DI/DO インターフェースのテスト配線とターミナル出力"/>
</div>

### ハードウェア接続

#### デジタル入力（DI）チャンネル

| チャンネル名 | 電圧特性 | GPIO ラベル | ピン名 | GPIO チップ | GPIO 番号 |
|--------------|-------------------------|------------|----------|-----------|-------------|
| DI_12V_1     | 12V 入力対応      | DI_1_GPIO17 | PP.04    | gpiochip0 | 96          |
| DI_12V_2     | 12V 入力対応      | DI_1_GPIO18 | PQ.04    | gpiochip0 | 104         |
| DI_12V_3     | 12V 入力対応      | DI_1_GPIO19 | PN.02    | gpiochip0 | 86          |
| DI_12V_4     | 12V 入力対応      | DI_1_GPIO33 | PM.07    | gpiochip0 | 83          |

#### デジタル出力（DO）チャンネル

| チャンネル名 | 電圧特性 | GPIO ラベル | ピン名 | GPIO チップ | GPIO 番号 | 補足情報 |
|--------------|-------------------------|------------|----------|-----------|-------------|-----------------|
| DO_40V_1     | オープンドレイン出力：プルアップなしで約 0V（低）、プルアップ時に 12V（高） | DO_1_GPIO | PAA.04 | gpiochip1 | 4 | 対応番号：320 |
| DO_40V_2     | オープンドレイン出力：プルアップなしで約 0V（低）、プルアップ時に 12V（高） | DO_2_GPIO | PAA.07 | gpiochip1 | 7 | 対応番号：323 |
| DO_40V_3     | オープンドレイン出力：プルアップなしで約 0V（低）、プルアップ時に 12V（高） | DO_3_GPIO | PBB.01 | gpiochip1 | 9 | 対応番号：325 |
| DO_40V_4     | オープンドレイン出力：プルアップなしで約 0V（低）、プルアップ時に 12V（高） | DO_4_GPIO | PBB.00 | gpiochip1 | 8 | 対応番号：324 |

J25 コネクタの DI/DO インターフェースにおける主なピン定義は次のとおりです（ピン番号は実際のコネクタに対応しています）：

| ピン番号 | 機能ラベル | 説明 |
|------------|----------------|-------------|
| 1          | DI_12V_1       | 12V デジタル入力チャンネル 1 |
| 3          | DI_12V_2       | 12V デジタル入力チャンネル 2 |
| 5          | DI_12V_3       | 12V デジタル入力チャンネル 3 |
| 7          | DI_12V_4       | 12V デジタル入力チャンネル 4 |
| 9          | GND_DI         | デジタル入力チャンネル用グラウンド |
| 2          | DO_40V_1       | 40V デジタル出力チャンネル 1 |
| 4          | DO_40V_2       | 40V デジタル出力チャンネル 2 |
| 6          | DO_40V_3       | 40V デジタル出力チャンネル 3 |
| 8          | DO_40V_4       | 40V デジタル出力チャンネル 4 |
| 10         | GND_DO         | デジタル出力チャンネル用グラウンド |

:::note
誤接続を避けるため、CAN インターフェースを含む完全なピン配置については、reComputer Robotics J501 のハードウェアドキュメントを参照してください。
:::

### 使用方法

**デジタル出力（DO）の操作**

DO インターフェースはオープンドレイン出力を採用しています。コマンドで出力レベル（高／低）を設定し、リレーや LED などの周辺機器を制御できます。

次のコマンドを実行して、DO チャネルを有効にします（12V を出力。外部プルアップ抵抗と 12V 電源から給電）：

```
# Enable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=1

# Enable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=1

# Enable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=1

# Enable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=1
```

DO をハイにプルアップする前：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_before.png" alt="DO_40V_4 を有効にする前の GPIO ステータス"/>
</div>

DO をハイにプルアップした後：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/do_after.png" alt="DO_40V_4 出力を有効にした後の GPIO ステータス"/>
</div>

次のコマンドを実行して、DO チャネルを無効にします（出力は約 0V）：

```
# Disable DO_40V_1 (gpiochip1 4)
sudo gpioset --mode=wait 1 4=0

# Disable DO_40V_2 (gpiochip1 7)
sudo gpioset --mode=wait 1 7=0

# Disable DO_40V_3 (gpiochip1 9)
sudo gpioset --mode=wait 1 9=0

# Disable DO_40V_4 (gpiochip1 8)
sudo gpioset --mode=wait 1 8=0
```

**デジタル入力（DI）の操作**

`gpioget` コマンドを使用して DI チャネルの入力レベルを読み取り（戻り値 `1` = ハイレベル、`0` = ローレベル）、周辺機器の状態を取得します。

DI チャネルのレベルを読み取るコマンドは次のとおりです：

```
# Read DI_12V_1 (gpiochip0 96) status
gpioget gpiochip0 96

# Read DI_12V_2 (gpiochip0 104) status
gpioget gpiochip0 104

# Read DI_12V_3 (gpiochip0 86) status
gpioget gpiochip0 86

# Read DI_12V_4 (gpiochip0 83) status
gpioget gpiochip0 83
```

<div align="center">
  <img width="400" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/di_do_set.png" alt="DI_12V_4 GPIO 入力ステータスの読み取り"/>
</div>

## SPI

### ハードウェア接続

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi.png" alt="SPI ハードウェア接続のピン配置図"/>
</div>

### 使用方法

デュポンワイヤを使用して、対象の SPI チャネルの主要ピンを接続します（/dev/spidev2.0 を例にします）：
SPI2.0 の MOSI ピンを MISO ピンに接続します（データのループバック送受信を実現します）。

配線図は次のとおりです：
<div align="center">
  <img width ="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_conn_2.png" alt="SPI デバイス接続の配線例"/>
</div>

:::note
SPI を使用するには、上図のようにドライバーでデバイスの側面カバーを取り外します。
:::

**ステップ 1：SPI カーネルモジュールの読み込み（前提条件）**
SPI インターフェースを操作する前に、`spidev` カーネルモジュールが読み込まれていることを確認します（システムの初期設定で読み込まれている場合もありますが、手動での確認を推奨します）：

```bash
sudo modprobe spidev
```

:::note
コマンドがエラー表示なしで実行された場合、モジュールは正常に読み込まれています。モジュールがすでに読み込まれている場合、コマンドは何も出力しませんが、これは正常な動作です。
:::

**ステップ 2：SPI デバイスノードの確認**
ターミナルで次のコマンドを入力し、reComputer Robotics J501 の SPI インターフェースに割り当てられたデバイス名を確認します：

```bash
ls /dev/spidev*
```

デバイスノードが表示されない場合、`spidev` モジュールが正常に読み込まれていません。`sudo modprobe spidev` を再実行し、システムログを確認して問題を解決してください。

**ステップ 3：SPI テストコードの取得とコンパイル**
GitHub から `spidev-test` テストコードを取得し、コンパイルします：

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**ステップ 4：SPI テストプログラムの実行**
ターミナルで次のコマンドを入力し、SPI テストプログラムを実行します（`/dev/spidev2.0` を例にします）：

```bash
sudo ./spidev_test -v -D /dev/spidev2.0 -s 100000
```

**ステップ 5：テスト結果の確認**
テストコマンドを実行すると、ターミナルで SPI2.0 インターフェースのデータ送受信状態を確認できます。主な出力は次のとおりです：
<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/spi_out.png" alt="SPI 転送のターミナル出力"/>
</div>

> 主な判定基準：TX（送信）データと RX（受信）データが一致していれば、SPI ループバックテストは成功し、SPI インターフェースは正常に動作しています。

## UART

reComputer Robotics J501 は、RS232、RS422、RS485 通信モードに対応する 2 つの独立した UART インターフェース（UART1 と UART2）を搭載し、安定した信号伝送と周辺機器との幅広い互換性を備えています。

### ハードウェア接続

#### UART インターフェースチャネル

| チャネル名 | デバイスノード | 対応モード | デフォルトのボーレート | GPIO 有効化コマンド | モード切り替え方法 |
|--------------|-------------|-----------------|-------------------|--------------------|-------------------|
| UART1 (DB9-1) | /dev/ttyTHS1 | RS232、RS422、RS485 | RS232: 115200 bps; RS422/RS485: 9600 bps | `gpioset --mode=wait gpiochip0 2=0` | SW3 DIP スイッチ（8 ピン DIP） |
| UART2 (DB9-2) | /dev/ttyTHS4 | RS232（デフォルト） | 115200 bps | `gpioset --mode=wait gpiochip2 15=0` | RS232 固定（スイッチなし） |

**ピン配置の定義（DB9 コネクタ）**

各 DB9 ピンの機能は通信モードによって異なります。正しく配線するために、以下の表を参照してください（ピン番号は標準の DB9 オスコネクタの仕様に従います）：

| DB9 ピン番号 | RS232 モードの機能 | RS422 モードの機能 | RS485 モードの機能 |
|----------------|---------------------|---------------------|---------------------|
| 1              | -                   | TXD-（送信データ-） | Data-（差動データ-） |
| 2              | RXD（受信データ）  | TXD+（送信データ+） | Data+（差動データ+） |
| 3              | TXD（送信データ） | RXD+（受信データ+） | -                   |
| 4              | -                   | RXD-（受信データ-） | -                   |
| 5              | GND（グランド）        | GND（グランド）        | GND（グランド）        |
| 6              | -                   | -                   | -                   |
| 7              | RTS（送信要求） | -                   | -                   |
| 8              | CTS（送信許可） | -                   | -                   |
| 9              | -                   | -                   | -                   |

**モード設定（SW3 DIP スイッチ）**

SW3 DIP スイッチによるモード切り替えに対応しているのは UART1（DB9-1）のみです（UART2 は RS232 に固定されています）。スイッチは 8 ピン DIP タイプで、主要な設定ピンは回路図上で MODE_0、MODE_1、MODE_2 と表記されています。

インターフェースを以下の図に示します：
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/Switch.png" alt="UART チャネル切り替え設定図"/>
</div>

**設定ルール**

| 動作モード | DIP スイッチの組み合わせ（MODE_2、MODE_1、MODE_0） | スイッチの操作 |
|--------------|------------------------------------------------|------------------------|
| RS232        | 0（オフ）、0（オフ）、1（オン）                       | MODE_0：オンに切り替え、MODE_1/MODE_2：オフのまま |
| RS422        | 0（オフ）、0（オフ）、0（オフ）または 1（オン）、0（オフ）、0（オフ） | MODE_0/MODE_1：オフのまま、MODE_2：任意（オン/オフ） |
| RS485        | 0（オフ）、1（オン）、0（オフ）または 1（オン）、1（オン）、0（オフ） | MODE_1：オンに切り替え、MODE_0/MODE_2：任意（オン/オフ） |

:::note
ハードウェアの接続が完了したら、ターミナルソフトウェア（CuteCom など）を使用して UART 通信機能をテストします。CuteCom がインストールされていない場合は、`sudo apt-get install cutecom` を実行してインストールしてください。GPIO コマンドで UART チャネルが有効になっていることを確認してください。
:::

### 使用方法

**GPIO 有効化コマンド**

接続する前に、ターミナルで GPIO 有効化コマンドを実行し、対応する UART チャネルを有効にします：

```bash
# Enable UART1 (ttyTHS1)
sudo gpioset --mode=wait gpiochip0 2=0

# Enable UART2 (ttyTHS4)
sudo gpioset --mode=wait gpiochip2 15=0
```

#### RS232 モードのテスト

USB-RS232 アダプターを使用してインターフェースをテストできます。このテストでは [UGREEN USB-RS232 アダプター](https://www.amazon.com/UGREEN-Converter-Adapter-Chipset-Windows/dp/B00QUZY4UG?th=1)を使用しました。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_1.png" alt="モードテスト用の RS232 シリアルポート配線"/>
</div>

配線図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/232-PC.png" alt="PC シリアル端末への RS232 接続"/>
</div>

**ステップ 1：CuteCom の起動**
`sudo cutecom` を実行して、CuteCom ターミナルソフトウェアを起動します。

**ステップ 2：シリアルポートのパラメーター設定**
シリアルポートに次のパラメーターを設定します：

- デバイス：`/dev/ttyTHS1`（UART1）または `/dev/ttyTHS4`（UART2）
- ボーレート：115200 bps
- データビット：8、パリティ：なし、ストップビット：1、フロー制御：なし

**ステップ 3：シリアルポートを開く**
"Open Device" をクリックしてシリアルポートを開きます。

**ステップ 4：テストデータの送信**
テストデータ（例：「Jetson からの 232 テスト」）を送信し、周辺機器でデータを受信したことを確認します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_2.png" alt="RS232 ループバックテストの端末出力"/>
</div>
<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs232_3.png" alt="RS232 モードテストのコマンド結果"/>
</div>

#### RS485 モードのテスト

USB-RS485 アダプターを使用してインターフェースをテストできます。このテストでは [DTech USB-RS485 アダプター](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K)を使用しました。

配線図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="RS485 差動配線図"/>
</div>

**ステップ 1：CuteCom の起動**
`sudo cutecom` を実行して、CuteCom ターミナルソフトウェアを起動します。

**ステップ 2：シリアルポートのパラメーター設定**
シリアルポートに次のパラメーターを設定します：

- デバイス：`/dev/ttyTHS1`
- ボーレート：9600 bps
- データビット：8、パリティ：なし、ストップビット：1、フロー制御：なし

**ステップ 3：シリアルポートを開く**
"Open Device" をクリックしてシリアルポートを開きます。

**ステップ 4：テストデータの送信**
テストデータ（例：「Jetson からの 485 テスト」）を送信し、周辺機器でデータを受信したことを確認します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs485_1.png" alt="RS485 デバイス接続と端末出力"/>
</div>

#### RS422 モードのテスト

USB-RS422 アダプターを使用してインターフェースをテストできます。このテストでは [DTech USB-RS485 アダプター](https://www.amazon.com/Adapter-Serial-Terminal-Ferrite-Windows/dp/B08SM5MX8K)を使用しました。

配線図を以下に示します：

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/422-485.png" alt="RS422 差動配線図"/>
</div>

**ステップ 1：CuteCom を起動する**
`sudo cutecom` を実行して、ターミナルソフトウェアの CuteCom を起動します。

**ステップ 2：シリアルポートのパラメータを設定する**
シリアルポートを以下のパラメータで設定します：

- デバイス：`/dev/ttyTHS1`
- ボーレート：9600 bps
- データビット：8、パリティ：なし、ストップビット：1、フロー制御：なし

**ステップ 3：シリアルポートを開く**
"Open Device" をクリックしてシリアルポートを開きます。

**ステップ 4：テストデータを送信する**
テストデータ（例：「Jetson からの 422 テスト」）を送信し、周辺機器からのデータ受信を確認します。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rs422.png" alt="RS422 モードテストのシリアル端末出力"/>
</div>

## RTC

reComputer Robotics J501 には、正確な時刻を維持するためのバッテリーバックアップ付きハードウェア RTC が搭載されています。RTC にバックアップ電源を供給する方法は 2 つあります：

1. CR1220 コイン電池ホルダー（J14）を使用する
2. RTC 2 ピンヘッダー（J4）を使用して外部電源を接続する

### ハードウェア接続

**方法 1：CR1220 コイン電池ホルダーを使用する**

以下に示すように、3V CR1220 コイン電池をボード上の RTC ソケットに接続します。電池のプラス（+）側が上を向いていることを確認してください。

<div align="center">
  <img width="300" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_0.png" alt="RTC モジュールのハードウェア接続図"/>
</div>

**方法 2：RTC 2 ピンヘッダーを使用する**

RTC 2 ピンヘッダーを使用して、RTC に外部電源を接続することもできます。

<div align="center">
  <img width="600" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2pin_pinout.png" alt="RTC 2 ピンバッテリーコネクタのピン配置"/>
</div>

### 使用方法

**ステップ 1.** 上記の方法で RTC バッテリーを接続します。

**ステップ 2.** reComputer Robotics J501 の電源を入れます。

**ステップ 3.** Ubuntu デスクトップの右上にあるドロップダウンメニューをクリックし、`Settings > Date & Time` に移動します。Ethernet ケーブルでネットワークに接続し、**Automatic Date & Time** を選択して日付と時刻を自動的に取得します。

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_1.png" alt="RTC の日付と時刻コマンドの出力"/>
</div>

:::note
Ethernet 経由でインターネットに接続していない場合は、ここで日付と時刻を手動で設定できます。
:::

**ステップ 4.** ターミナルウィンドウを開き、以下のコマンドを実行してハードウェアクロックの時刻を確認します：

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**ステップ 5.** ネットワーク接続を切断し、デバイスを再起動します。電源が切れてもシステム時刻が正常に維持されていることを確認できます。
<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/rtc_2.png" alt="RTC ハードウェアクロックの同期結果"/>
</div>

## ディスプレイ

Robotics J501 には、高解像度の映像出力用に HDMI が搭載されています。

## 拡張ポート

Robotics J501 キャリアボードには、GMSL 拡張ボード用のカメラ拡張ヘッダーが搭載されています。4 台の GMSL カメラを同時に接続して動作させることができます。

### ハードウェア接続

以下は Robotics J501 キャリアボードの GMSL カメラ拡張ボード接続スロットです（拡張ボードを事前に用意する必要があります）：

<div style={{display: 'flex', justifyContent: 'center', gap: '20px'}}>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_1.png" alt="Jetson ハードウェア接続用 GMSL コネクタ 1 のケーブル配置"/>
  </div>
  <div>
    <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_conn_2.png" alt="Jetson ハードウェア接続用 GMSL コネクタ 2 のケーブル配置"/>
  </div>
</div>

現在サポートされている GMSL カメラのモデルは以下のとおりです：

- [SG3S-ISX031C-GMSL2F](https://www.seeedstudio.com/SG3S-ISX031C-GMSL2F-p-6245.html)
- SG2-AR0233C-5200-G2A
- SG2-IMX390C-5200-G2A
- SG8S-AR0820C-5300-G2A
- [Orbbec Gemini 335Lg](https://www.seeedstudio.com/Orbbec-Gemini-335LG-3D-Camera-p-6541.html)

### 使用方法

:::note
GMSL 機能を有効にする前に、GMSL 拡張ボードのドライバーを含むバージョンの JetPack がインストールされていることを確認してください。
:::

### Jetson IO ファイルを設定する

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_1.png" alt="GMSL カメラ 1 用の Jetson IO ファイル設定スニペット"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_2.png" alt="GMSL カメラ 2 用の Jetson IO ファイル設定スニペット"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_3.png" alt="GMSL カメラ 3 用の Jetson IO ファイル設定スニペット"/>
</div>

<div align="center">
  <img width="500" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_4.png" alt="GMSL カメラ 4 用の Jetson IO ファイル設定スニペット"/>
</div>

:::note
オーバーレイファイルは全部で 3 つあり、Seeed GMSL 1X4 3G、Seeed GMSL 1X4 6G、Seeed GMSL 1X4、Orbbec Gemini 335Lg です。これらはそれぞれ SG3S の 3G カメラ、SG2 および SG8S の 6G カメラ、Orbbec のカメラに対応しています。図 3 に示すように、お使いのカメラのモデルに応じて IO ファイルを設定してください。
:::

**ステップ 2.** 映像インターフェース設定ツールをインストールします。

```bash
sudo apt update
sudo apt install v4l-utils wmctrl
```
<!-- 
### Gemini 335Lg のカメラを使用する

初めて電源を入れる際は、ファームウェアの更新が必要になる場合があります。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/update.png" alt="Gemini 335Lg カメラのファームウェアを更新しているターミナル出力"/>
</div>

データストリームを開くと、カメラの映像を確認できます。
<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/g_camera.png" alt="ROS での Gemini 335Lg カメラのトピックまたはデバイス一覧"/>
</div> -->

### SGxxx シリーズのカメラを使用する

**ステップ 1.** フレーム同期モードを設定します（デフォルトでは有効になっていません！）。

:::info
ここでは、異なるモデルと解像度のカメラを設定する方法を説明します。
:::

```bash
#enables frame synchronization
v4l2-ctl -d /dev/video0 --set-ctrl=trig_mode=1
#Set the frame rate of the camera
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 --stream-mmap -d /dev/video0
#Set the camera format
v4l2-ctl -V --set-fmt-video=width=1920,height=1536 -c sensor_mode=0 -d /dev/video0
```

:::note
`trig_mode = 1` はフレーム同期を有効にし、`trig_mode = 0` はフレーム同期を無効にします。デフォルトではフレーム同期は無効です。

`--set-fmt-video` には、接続するカメラに応じて選択した解像度を指定します。現在、sensor_mode には 3 つの選択肢があり、それぞれ異なる解像度に対応しています。

- sensor_mode=0 -------> YUYV8_1X16/1920x1536
- sensor_mode=1 -------> YUYV8_1X16/1920x1080
- sensor_mode=2 -------> YUYV8_1X16/3840x2160

:::

**ステップ 2.** カメラを起動します。

```bash
gst-launch-1.0 \
    v4l2src device=/dev/video0 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video1 ! \
    video/x-raw,format=YUY2,width=1920,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video2 ! \
    video/x-raw,format=YUY2,width=1536,height=1080,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink

gst-launch-1.0 \
    v4l2src device=/dev/video3 ! \
    video/x-raw,format=YUY2,width=3840,height=2160,framerate=30/1 ! \
    videoconvert ! \
    videoscale ! \
    xvimagesink
```

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/recomputer_robotic_j501/gmsl_preview.png" alt="SGxxx シリーズ GMSL カメラのライブプレビューウィンドウ"/>
</div>

## リソース

- [reComputer Robotics J501 キャリアボード回路図](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer%20Robotics%20J501%20Main%20Board%20for%20Jetson%20AGX%20Orin_V1.0_SCH_2512161.pdf)
- [reComputer Robotics J501 キャリアボードデータシート](https://files.seeedstudio.com/wiki/recomputer_robotic_j501/reComputer_robotics_J501_datasheet.pdf)
- [Seeed NVIDIA Jetson 製品カタログ](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed_NVIDIA_Jetson_Catalog_in_Robotics_and_Edge_AI.pdf)
- [Nvidia Jetson の比較](https://www.seeedstudio.com/blog/nvidia-jetson-comparison-nano-tx2-nx-xavier-nx-agx-orin/)
- [Seeed Nvidia Jetson の導入事例](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson 製品概要](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)
- [Seeed の L4T ソースコード](https://github.com/Seeed-Studio/Linux_for_Tegra)

<!-- - [reComputer Robotics 3D ファイル](https://files.seeedstudio.com/products/NVIDIA-Jetson/recomputer_robotics_j401.stp) -->
<!-- - [機構図面-reComputer Robotics PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Robotics_PCBA.dxf) -->
## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
