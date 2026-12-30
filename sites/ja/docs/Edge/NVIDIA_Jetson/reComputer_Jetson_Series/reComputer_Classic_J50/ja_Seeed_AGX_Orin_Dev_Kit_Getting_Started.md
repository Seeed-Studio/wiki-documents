---
description: この Wiki では、Seeed AGX Orin Dev Kit（reComputer Classic J501）の製品機能、仕様、ハードウェアの概要、JetPack 7.2 または 6.2.2 のシステムイメージの書き込み方法、M.2 Key M/E、10GbE イーサネット、USB、40 ピン拡張ヘッダー（GPIO/I2C/SPI/UART/CAN/PWM）、カメラ、オーディオ、PCIe、RTC などのインターフェースの使用方法を紹介し、Jetson AGX Orin をベースとしたエッジ AI および身体性 AI の開発をすばやく始められるようにします。
title: reComputer Classic J501 入門ガイド
tags:
  - reComputer Classic J501
  - Seeed AGX Orin Dev Kit
  - JetPackの書き込み
  - インターフェースの使用
  - Jetson AGX Orin
  - 身体性AI
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg
slug: /ai_robotics_seeed_agx_orin_dev_kit_getting_started
sku: 100003716,100006184
last_update:
  date: 12/01/2026
  author: Zuhao
createdAt: '2026-05-26'
updatedAt: '2026-12-01'
url: https://wiki.seeedstudio.com/ja/ai_robotics_seeed_agx_orin_dev_kit_getting_started/
---

# JetPack の書き込みとインターフェースの使用方法 | reComputer Classic J501

reComputer Classic J501 は、NVIDIA® Jetson AGX Orin™ モジュール（32GB/64GB）を中心に構築された高性能でコンパクトなエッジ AI コンピューターです。J5011（32GB、JetPack 7.2 Super モード）では最大 241 TOPS、J5012（64GB）では最大 275 TOPS の性能を発揮し、NVIDIA Jetson AGX Orin Developer Kit の代替品としてそのまま使用できます。10GbE イーサネット × 1、USB 3.2 Type-A ポート × 4、M.2 Key M（NVMe Gen4）および Key E（WiFi/BT）スロット、PCIe 拡張スロット、40 ピン拡張ヘッダー、8 レーン MIPI CSI カメラ拡張を備え、大規模モデルのデプロイ、視覚言語ナビゲーション（VLN）、視覚言語行動（VLA）などのワークロードにエッジ側の推論機能を提供します。

本製品は JetPack 7.2（JetPack 6.2 と互換）に対応し、NVIDIA 公式 BSP の書き込みと `sudo apt upgrade` によるシステム更新をサポートします。また、CUDA、TensorRT、DeepStream、Isaac ROS、PyTorch、ROS 2/1 などのツールチェーンやフレームワークと互換性があり、自律ロボット、インテリジェントビジョン、マルチセンサーフュージョンなどのエッジ AI システムの開発を加速します。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/100006184-gallery_img_1.jpg" alt="JetPack フラッシュとインターフェース使用向け reComputer J501 概要"/>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> J5011（32GB）を今すぐ入手 🖱</font></span></strong>
    </a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> J5012（64GB）を今すぐ入手 🖱</font></span></strong>
    </a>
</div>

## 主な特長

- **高性能 AI**：Jetson AGX Orin 32/64GB モジュール、Ampere アーキテクチャの GPU と NVDLA v2.0 を搭載し、JetPack 7.2 Super モードの J5011 では最大 241 TOPS、J5012 では最大 275 TOPS（INT8）を実現。大規模言語モデルのデプロイや身体性 AI アプリケーションに対応
- **NVIDIA Jetson エコシステムとの完全な互換性**：NVIDIA 公式 BSP の書き込み、`sudo apt upgrade` によるシステム更新、SDK Manager による環境構築に対応。CUDA / TensorRT / DeepStream をすぐに使用可能
- **豊富な接続性**：M.2 Key M（NVMe Gen4）+ M.2 Key E（WiFi/BT）、10GbE × 1、USB 3.2 Type-A × 4、USB Type-C × 2（電源 / リカバリー）
- **充実した拡張機能**：PCIe スロット（電気的に x8）、40 ピンヘッダー（I2C、I2S、SPI、UART、GPIO、CAN、PWM）、CSI カメラ用 BTB コネクター × 8
- **ロボティクスに対応**：ROS 2/1 と Isaac ROS に対応。ネイティブ CAN0/CAN1 を搭載し、AMR や自動化の用途に最適化
- **使いやすい設計**：19V アダプター + DC 9～20V の広範囲入力、動作温度 0～40°C、自動電源オン（自動化ヘッダーの 5～6 ピンを短絡）

## 仕様

### Jetson AGX Orin システムオンモジュール

| 項目          | reComputer Classic J501 (32G / J5011)                 | reComputer Classic J501 (64G / J5012)                  |
| ------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| モジュール        | NVIDIA Jetson AGX Orin 32GB                           | NVIDIA Jetson AGX Orin 64GB                            |
| AI 性能 | 241 TOPS（INT8、Super モード）                                      | 275 TOPS (INT8)                                        |
| GPU           | 1792 コア NVIDIA Ampere、56 Tensor コア              | 2048 コア NVIDIA Ampere、64 Tensor コア               |
| CPU           | 8 コア Arm Cortex-A78AE、2MB L2 + 4MB L3              | 12 コア Arm Cortex-A78AE、3MB L2 + 6MB L3              |
| メモリー        | 32GB 256-bit LPDDR5 @ 204.8 GB/s                      | 64GB 256-bit LPDDR5 @ 204.8 GB/s                       |
| 動画エンコード（H.265） | 1×4K60 \| 3×4K30 \| 6×1080p60 \| 12×1080p30    | 2×4K60 \| 4×4K30 \| 8×1080p60 \| 16×1080p30            |
| 動画デコード（H.265） | 1×8K30 \| 2×4K60 \| 4×4K30 \| 9×1080p60 \| 18×1080p30 | 1×8K30 \| 3×4K60 \| 7×4K30 \| 11×1080p60 \| 22×1080p30 |
| DL / ビジョンアクセラレーター | 2× NVDLA v2.0 / PVA v2.0                      | 2× NVDLA v2.0 / PVA v2.0                               |
| オンボードストレージ | 64GB eMMC 5.1                                       | 64GB eMMC 5.1                                          |
| 電力         | 15W – 60W（Super モード）                                             | 15W – 60W                                              |

:::note
上記の J5011 の数値は、Super 対応 BSP と対応する電力プロファイルを使用した **JetPack 7.2 Super モード**に適用されます。241 TOPS はスパース INT8 のピーク性能です。15～60 W の範囲は**モジュールの電力枠**を示し、システム全体の消費電力にはキャリアボードと周辺機器の電力が加わります。[J5011 の製品仕様](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html)および [NVIDIA の電力モードとモジュール TDP に関するドキュメント](https://docs.nvidia.com/jetson/archives/r39.2/DeveloperGuide/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html)を参照してください。
:::

### キャリアボードの仕様

| 項目       | 仕様                                                                                       |
| ---------- | --------------------------------------------------------------------------------------------------- |
| 寸法 | 110mm × 110mm × 73mm                                                                                |
| ディスプレイ    | 1× DP（DP→HDMI ケーブル付属）                                                                      |
| ネットワーク | 1× RJ45 10GbE (J17)                                                                                 |
| M.2        | 1× M.2 Key M（J4、NVMe 2280、Gen4、128G SSD 付属）、1× M.2 Key E（J5、2230 WiFi/BT、モジュール付属） |
| USB        | 4× USB 3.2 Type-A（J24/J33）、1× USB 3.0 Type-C（電源）、1× USB 3.0 Type-C（リカバリー）、1× Micro USB（J26、デバッグ） |
| PCIe       | 1× PCIe スロット（J6、UPHY ブロック 1 ×8、コントローラー #5）                                                    |
| 拡張 IO | 40 ピンヘッダー（J30：I2C、I2S、SPI、UART、GPIO、CAN、PWM）                                          |
| カメラ     | BTB カメラコネクター（J509、CSI0–CSI7、8×2 レーン）                                                    |
| ファン        | 1× 4 ピン 5V PWM ファンコネクター（J9、PWM + TACH）                                                      |
| ボタン / LED | リカバリー × 1 + RST × 1 + 電源 × 1、PWR/ACT 緑色 LED × 1                                             |
| RTC        | 1× RTC 2 ピンヘッダー（J13）                                                                           |
| その他     | オーディオパネルヘッダー（J511）、自動化ヘッダー（J42）、JTAG ヘッダー（J502）                              |
| 電源入力 | DC ジャック、DC 9–20V（19V アダプター付属）                                                           |
| ソフトウェア   | JetPack 7.2（JetPack 6.2 と互換）                                                           |
| 動作温度 | 0~40°C                                                                                   |

## ハードウェアの概要

**側面図 1** — ボタン / 電源 / ネットワーク / ディスプレイ：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_1.png" alt="ポートとコネクタを含む reComputer J501 ハードウェア側面ビュー"/>
</div>

1. 電源ボタン  2. リカバリーボタン  3. リセットボタン  4. LED - 電源/ACT  5. USB Type-C - 電源  6. DC 5525 9~20V（DC 電源ジャック）  7. 10 GbE（10 ギガビットイーサネットポート）  8. USB Type-A × 2  9. ディスプレイポート

**側面図 2** — 拡張インターフェース：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_side_view_2.png" alt="ポートと取り付けポイントを示す reComputer J501 反対側ビュー"/>
</div>

1. PCIe x16 拡張  2. 書き込み用 USB Type-C  3. 40 ピンコネクター（40 ピン拡張ヘッダー）  4. USB 3.2 Type-A × 2

**底面図** — 内部キャリアボードのインターフェース：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_bottom_view.png" alt="ヒートシンクの通気口と取り付け穴を示す reComputer J501 底面ビュー"/>
</div>

1. 自動化ヘッダー（J42）  2. RTC バッテリーコネクター（J13）  3. JTAG ヘッダー（J502）  4. M.2 Key E（WiFi/BT モジュール付属）  5. オーディオヘッダー（J511）  6. カメラコネクター（J509）  7. M.2 Key M（128G SSD 付属）

## 📦 JetPack オペレーティングシステムの書き込み

### 対応モジュール

- [NVIDIA® Jetson AGX Orin™ モジュール 64GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-64GB-p-5957.html)
- [NVIDIA® Jetson AGX Orin™ モジュール 32GB](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Orin-Module-32GB-p-5956.html)

### 前提条件

- Ubuntu ホスト PC
- reComputer Classic J501
- USB Type-C データ転送ケーブル
- 19V 電源アダプター

:::info

仮想マシンではなく、物理的な Ubuntu ホストデバイスを使用することを推奨します。
以下の表を参照してホストマシンを準備してください。

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td rowspan="2"> JetPack のバージョン </td>
        <td class="dbon" colspan="3"> Ubuntu のバージョン（ホストコンピューター） </td>
    </tr>
    <tr>
        <td> 20.04 </td>
        <td> 22.04 </td>
        <td> 24.04 </td>
    </tr>
    <tr>
        <td> JetPack 7.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> ✅ </td>
    </tr>
    <tr>
        <td> JetPack 6.2.2 </td>
        <td> ✅ </td>
        <td> ✅ </td>
        <td> — </td>
    </tr>
  </tbody>
</table>

<p><strong>注：</strong> JetPack 7.2 では、Ubuntu 24.04 は書き込みとターゲット側コンポーネントのインストールにのみ対応しています。ホスト開発用コンポーネントが必要な場合は、Ubuntu 20.04 または 22.04 を使用してください。</p>

:::

### JetPack イメージの準備

ここでは、使用する Jetson モジュールに対応するシステムイメージを Ubuntu PC にダウンロードします：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>JetPack のバージョン</th>
      <th>Jetson モジュール</th>
      <th>ダウンロードリンク</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={2}>7.2</td>
      <td>AGX Orin 64GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBO6K-vbZtNQrhyL3ZfEJH2AUCoIRVNqDCcmA9QsbABiJA">ダウンロード</a></td>
      <td>07bb83b8b0fced67a71126ada26076a0<br />76bdefee394d0647429ef9c15bab0f6b</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCQ4t5XnL9sS7StIWTe2d08AQy2N6Su32eg5pZ3IrvfFBs">ダウンロード</a></td>
      <td>55e2acfbec97313dbacb04c80c668442<br />2e169c1e5299228d424f8807bd7be4bd</td>
    </tr>
    <tr>
      <td rowSpan={2}>6.2.2</td>
      <td>AGX Orin 64GB (J5012)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQBGLAbtol-5Tabv8UHZ115dAdM4GiHvKgHWH0_8wzV3DfY">ダウンロード</a></td>
      <td>未提供</td>
    </tr>
    <tr>
      <td>AGX Orin 32GB (J5011)</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQB38PmJccA9QIwcmEPXLMm-AZNBKqdpwBOXBTW44fJv9Ls">ダウンロード</a></td>
      <td>未提供</td>
    </tr>
  </tbody>
</table>
</div>

:::note
Classic J501 には **GMSL インターフェースがありません**。この記事の書き込み例は **64GB** 版に基づいています。イメージファイル名は `mfi_seeed-agx-orin-64g-<JetPack version>-<L4T version>-<date>.tar.gz` の形式で、展開すると同じ名前のディレクトリが作成されます（以下の例では `mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04` を使用しています。実際にダウンロードしたファイル名を確認してください）。
:::

:::danger
JetPack イメージファイルはサイズが大きく、ダウンロードに約60分かかる場合があります。ダウンロードが完了するまでお待ちください。
:::

:::info
ダウンロードしたファームウェアの整合性を確認するには、SHA256 ハッシュ値を比較できます。

JetPack 6.2.2 イメージの SHA256 値は提供されていません。

Ubuntu ホストマシンでターミナルを開き、コマンド `sha256sum <File>` を実行して、ダウンロードしたファイルの SHA256 ハッシュ値を取得します。得られたハッシュ値が Wiki に記載された SHA256 ハッシュ値と一致すれば、ダウンロードしたファームウェアが完全で破損していないことを確認できます。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_sha256sum.png" alt="sha256sum チェックサムで JetPack イメージを検証しているターミナル出力"/>
</div>
:::

⚙️ **SEEED Jetson キャリアボードのすべての `.dts` ファイルとその他のソースコードは、以下からダウンロードできます：** [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra)

### 強制リカバリーモードへの移行

<details>

<summary> 手順の詳細 </summary>

インストール手順に進む前に、ボードが強制リカバリーモードになっていることを確認する必要があります。

📌 主なハードウェアの位置（この記事の「ハードウェア概要」も参照）：

| コンポーネント           | 位置                                               | 説明                                                                  |
| ------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| リカバリーボタン     | 側面図1、番号 #2                                  | キャリアボード上のリカバリーボタン1個（電源ボタンとリセットボタンと同じ側）       |
| リカバリー用 USB-C ポート | 側面図2、番号 #2（書き込み用 USB Type-C）        | ファームウェア書き込み専用の USB Type-C ポート。データシートでは USB 3.0 Type-C（リカバリー）1個と記載され、書き込みに使用 |
| その他の USB ポート     | Type-C（電源） / Micro-B（デバッグ） / USB 3.2 Type-A 4個   | **リカバリー用ポートを間違えて接続しないでください**                                |

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_recovery_button.png" alt="強制リカバリモード用の reComputer J501 リカバリボタン位置"/>
</div>

**ステップ 1.** USB Type-C データケーブルを使用して、キャリアボードの**書き込み用 USB Type-C** ポート（側面図2、番号 #2）を Ubuntu ホスト PC に接続します。

**ステップ 2.** リカバリーボタン（側面図1、番号 #2）を押したままにします。

**ステップ 3.** 電源（DC 5525、9～20V / 19V アダプター）を接続します。

**ステップ 4.** リカバリーボタンを離します。

**ステップ 5.** Linux ホスト PC でターミナルウィンドウを開き、コマンド `lsusb` を入力します。使用している Jetson SoM に応じて、返された内容に以下のいずれかが表示されれば、ボードは強制リカバリーモードになっています。

- AGX Orin 64GB の場合：**0955:7023 NVidia Corp**
- AGX Orin 32GB の場合：**0955:7223 NVidia Corp**

以下の画像は AGX Orin 64GB の例です：

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_lsusb_recovery.png" alt="フラッシュ前の Jetson リカバリーデバイスを示す lsusb の出力"/>
</div>

</details>

### Jetson への書き込み

**ステップ 1：** ダウンロードしたイメージファイルを展開します（64GB 版を例にします）：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04.tar.gz
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_extract_image.png" alt="JetPack イメージの tar.gz アーカイブを展開するターミナルコマンド"/>
</div>

**ステップ 2：** 以下のコマンドを実行して、JetPack システムを NVMe SSD に書き込みます：

```bash
cd mfi_xxxx
# For example: cd mfi_seeed-agx-orin-64g-7.2.0-39.2.0-2026-08-04
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0 --showlogs
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_start.png" alt="JetPack フラッシュディレクトリに入るターミナルの cd コマンド"/>
</div>

書き込みが成功すると、以下の出力が表示されます（`Successfully flashed the QSPI` / `Successfully flashed the eMMC` / `Flashing success`）：

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_success.png" alt="JetPack の書き込みが正常に完了したことを示すターミナル出力"/>
</div>

:::note
書き込みコマンドの実行には2～10分かかる場合があります。
:::

**ステップ 3：** DP ケーブル（または付属の DP→HDMI ケーブル）を使用してディスプレイを接続し、デバイスの電源を入れて、システムの初期設定（言語、ユーザー名、ネットワークなど）を完了します。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/flash_boot_desktop.png" alt="JetPack 起動とログイン後の reComputer J501 デスクトップ"/>
</div>

## 🔌 インターフェースの使用方法

以下では、reComputer Classic J501 ボードの各種インターフェースとその使用方法を紹介します。

## M.2 Key M

J501 には M.2 Key M スロット（J4）が1つあり、**PCIe Gen4 x4 NVMe SSD**（2280 サイズ）に対応しています。128G SSD がパッケージに付属しています。

### 対応 SSD は以下のとおりです

- [128GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/M-2-2280-SSD-128GB-p-5332.html)
- [256GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-256GB-p-5333.html)
- [512GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-512GB-p-5334.html)
- [1TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-1TB-p-5767.html)
- [2TB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD](https://www.seeedstudio.com/NVMe-M-2-2280-SSD-2TB-p-5768.html)

### ハードウェア接続

M.2 Key M の位置は「ハードウェア概要」の底面図の番号7に示されています。筐体のネジを取り外した後、NVMe SSD をスロットに挿入し、ネジで固定します。

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_m_ssd.jpg" alt="ストレージ拡張用に NVMe SSD が取り付けられた M.2 Key M スロット"/>
</div>

### 使用手順

Jetson デバイスでターミナルを開き、以下のコマンドを入力して SSD の状態と読み書き速度をテストします。

**ステップ 1.** SSD の基本情報を確認します：

```bash
nvme list
```

**ステップ 2.** SSD の健全性（SMART 情報）を確認します：

```bash
sudo nvme smart-log /dev/nvme0n1
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_nvme_status.png" alt="M.2 Key M 上の NVMe SSD 状態を確認するターミナル出力"/>
</div>

**ステップ 3.** 書き込み性能をテストします：

```bash
mkdir -p ~/ssd
dd if=/dev/zero of=~/ssd/test bs=1024M count=5 conv=fdatasync
```

**ステップ 4.** 読み取り性能をテストします（メモリからの読み取りを避けるため、先にページキャッシュをクリアします）：

```bash
sudo sh -c "sync && echo 3 > /proc/sys/vm/drop_caches"
dd if=~/ssd/test of=/dev/null bs=1024M
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2m_ssd_speed.png" alt="NVMe SSD の速度テスト結果を表示するターミナル出力"/>
</div>

:::danger
テスト完了後、`sudo rm ~/ssd/test` コマンドを実行してテストファイルを削除してください。
:::

## M.2 Key E（WiFi/BT）

M.2 Key E スロット（J5）は、無線接続用の M.2 2230 Wi-Fi / Bluetooth モジュールに対応しており、WiFi/BT モジュールがパッケージに付属しています。

### ハードウェア接続

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/hardware_m2_key_e_wifi.jpeg" alt="無線接続用に Wi-Fi モジュールが取り付けられた M.2 Key E スロット"/>
</div>

:::tip

**注：このインターフェースを使用する前に、筐体のネジを取り外し、WiFi/BT モジュールを M.2 Key E スロットに取り付け（「ハードウェア概要」の底面図の番号4を参照）、アンテナを接続する必要があります。**
:::

### 使用手順

**ステップ 1.** WiFi モジュールが PCIe で認識されていることを確認します：

```bash
lspci | grep -i network
```

**ステップ 2.** 現在の接続状態を確認します：

```bash
iw dev <wlanX> link
```

**ステップ 3.** 近くの WiFi ネットワークをスキャンします：

```bash
nmcli -f active,ssid,signal,freq dev wifi list
```

**ステップ 4.** モジュールが対応する周波数帯を確認します（バンド1 = 2.4GHz、バンド2 = 5GHz）：

```bash
iw phy phy0 info | grep -E "Band [0-9]"
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_m2e_wifi_test.png" alt="M.2 Key E モジュールの Wi-Fi インターフェースをテストしているターミナル出力"/>
</div>

**性能テスト：**
Wi-Fi の性能をテストするには、以下のコマンドを使用します（IP アドレスをテストサーバーのものに置き換えてください）：

```bash
# On server: iperf3 -s
# On client:
iperf3 -c your_server_ip
```

Bluetooth 機能は M.2 Key E スロット経由で利用できます（`bluetoothctl` でスキャン・ペアリング）。

## イーサネット

Classic J501 は RJ45 10GbE ポート（J17）を1基備え、10ギガビットイーサネットに対応し、より低速な規格との下位互換性もあります。

**各ポートの LED インジケーター（正常動作時）：**

- **緑色 LED：** 点灯はリンクが確立されていることを示します
- **LED の点滅：** ネットワーク通信が行われていることを示します

`ethtool` を使用して PHY が正常に動作していることを確認し、対応する速度モードを表示します（ケーブルが接続されていない場合、"Link detected" に no と表示されるのは正常です）：

```bash
sudo ip link set end0 up
sudo ethtool end0
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_ethernet_ethtool.png" alt="Ethernet のリンク速度とデュプレックスを示す ethtool のターミナル出力"/>
</div>

イーサネットポートの速度をテストするには、次のように `iperf3` を使用します（接続先サーバーに接続されたイーサネットケーブルが必要です）：

```bash
iperf3 -c <server_ip> -B <bind_ip>
```

:::info
`<server_ip>` は iperf3 サーバーの IP アドレスです。クライアントはこのサーバーに接続して帯域幅テストを実行します。
`<bind_ip>` は、指定したローカル IP アドレスをテストトラフィックの送信元としてバインドします。
:::

## LED

J501 にはステータス表示 LED が搭載されています：

- **PWR/ACT LED：** 電源／システム動作状態（緑色）

## USB

Classic J501 は、USB 3.2 Type-A ポートを4基（J24/J33、10Gbps、ホストモードのみ、高速周辺機器、ストレージデバイス、カメラの接続用）、USB 3.0 Type-C 電源ポートを1基、USB 3.0 Type-C リカバリーポート（書き込み用ポート）を1基、Micro USB デバッグポート（J26）を1基備えています。

### USB バストポロジー

`lsusb -t` を使用してデバイスツリーを表示し、各 USB ポートと周辺機器の接続状態およびネゴシエーションされた速度を確認します：

```bash
lsusb -t
```

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_usb_topology.png" alt="USB デバイスのトポロジーを示す lsusb のターミナル出力"/>
</div>

### USB-A 速度テスト

USB デバイスの速度をテストするスクリプトを作成します：

```bash
vim test_usb.sh
```

次の内容を貼り付けます：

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

:::note
まず `df -h` または `lsblk` コマンドを使用して、USB デバイスの実際のマウントポイントを確認してください！
:::

### Micro USB デバッグシリアルポート

このシリアルポートと Micro-USB ケーブルを使用すると、PC 側で入出力のデバッグ情報を監視できます。

**ステップ 1.** シリアルポートツールを開き（ここでは MobaXterm ツールを例として使用します）、新しいセッションを作成します。

**ステップ 2.** Serial ツールを選択します。

**ステップ 3.** 対応するシリアルポートを選択し、ボーレートを **115200** に設定して "OK" をクリックします。

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_mobaxterm_serial_session.png" alt="reComputer デバッグポートに接続した MobaXterm シリアルセッション"/>
</div>

**ステップ 4.** ユーザー名とパスワードを使用して reComputer Classic J501 にログインします。

## ファン

Classic J501 は4ピン 5V PWM ファンコネクター（J9）を1基備え、ピン配置は GND / 電源 / FAN_TACH（回転速度検出）/ FAN_PWM（回転速度制御）と定義されています。PWM 制御により、システム温度に応じて回転速度を動的かつ正確に調整でき、騒音と消費電力を抑えながら効率的に冷却できます。

### 使用方法

**手動 PWM 制御：**

```bash
# Set fan speed (0-255)
sudo -i
echo 200 > /sys/bus/platform/devices/pwm-fan/hwmon/hwmon1/pwm1
```

:::note
デフォルトの温度管理ポリシーは `/etc/nvpmodel.conf` に事前設定されています。カスタムプロファイルについては、[NVIDIA Jetson Linux 開発者ガイド](https://docs.nvidia.com/jetson/archives/r35.4.1/DeveloperGuide/text/SD/PlatformPowerAndPerformance/JetsonOrinNanoSeriesJetsonOrinNxSeriesAndJetsonAgxOrinSeries.html?highlight=fan#fan-profile-control)を参照してください。
:::

また、`jtop` ツールを使用してファンの回転速度を手動で設定することもできます。

ターミナルで次のコマンドを入力して **jtop** をインストールできます：

```bash
sudo apt update
sudo apt install python3-pip -y
sudo pip3 install jetson-stats
```

次に、reComputer Classic J501 を再起動します：

```bash
sudo reboot
```

**jtop** をインストールした後、ターミナルで起動できます：

```bash
jtop
```

## 40ピン拡張ヘッダー（GPIO / I2C / SPI / UART / CAN / I2S / PWM）

Classic J501 の40ピンヘッダー（J30、「ハードウェア概要」の側面図2、番号3を参照）は Raspberry Pi ヘッダーのフォームファクターと互換性があり、I2C を2系統（I2C2/I2C4）、SPI1（デュアルチップセレクト）、UART1（TX/RX/RTS/CTS）、I2S2、**ネイティブ CAN0/CAN1**、PWM01、および複数の GPIO を提供します。

ヘッダーの物理的な位置を下図に示します（USB Type-A ポートの隣、緑色の矢印で表示）：

<div align="center">
  <img width="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_photo.png" alt="ボード上の reComputer J501 40 ピン拡張ヘッダー"/>
</div>

ピン配置を下図に示します：

<div align="center">
  <img width="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/interface_40pin_header_pinout.png" alt="GPIO、I2C、SPI、UART、CAN、I2S、PWM 用の 40 ピンヘッダーのピン配置図"/>
</div>

:::note
図中の GPIOxx ラベルは Raspberry Pi 互換の番号です。一部のラベルはデータシートの J30 ピン表と一致していません（例えば、ピン3/5のアイコンは I2C5 と表示されていますが、データシートでは I2C4 と記載されているほか、I2S の略称などにも相違があります）。正式な名称はデータシートのピン表に従います（ピン3/5はモジュールのボール位置 E60/D61 = I2C4_DAT/CLK に対応します）。
:::

### GPIO の操作

libgpiod ツールを使用して GPIO を操作します（まず `gpioinfo` でチップ番号とライン番号を確認します）：

```bash
gpioinfo
sudo gpioset --mode=wait <gpiochipX> <line>=1   # set output high
sudo gpioget <gpiochipX> <line>                 # read input
```

### SPI ループバックテスト

**ステップ 1.** spidev モジュールをロードします：`sudo modprobe spidev`

**ステップ 2.** デバイスノードを確認します：`ls /dev/spidev*`

**ステップ 3.** テストコードを取得してコンパイルします：

```bash
git clone https://github.com/rm-hull/spidev-test
cd spidev-test
gcc spidev_test.c -o spidev_test
```

**ステップ 4.** 選択した SPI の MOSI と MISO を短絡し（ループバック）、テストを実行します（40ピンの SPI1 は通常 `/dev/spidev0.0` です。`ls /dev/spidev*` で実際のノードを確認してください）：

```bash
sudo ./spidev_test -v -D /dev/spidev0.0 -s 100000
```

**ステップ 5.** TX と RX のデータが一致すれば、ループバックテストは成功です。

### UART テスト

40ピンヘッダーの UART1（ピン8/10/11/36）を USB-シリアル変換アダプターに接続し、CuteCom を使用してテストできます：

```bash
sudo apt-get install cutecom
sudo cutecom
```

シリアルポートのパラメーター：デバイス `/dev/ttyTHS1`（40ピン UART1、実際のノードを確認してください）、ボーレート 115200、8N1、フロー制御なし。

### CAN 通信

40ピンヘッダーは CAN0（ピン29/31）と CAN1（ピン33/37）を提供します。これら4本のピンは、AGX Orin モジュールに直接接続された **3.3V TTL レベル**の CAN コントローラー信号です（CANx_DOUT = コントローラー TX、CANx_DIN = コントローラー RX）。**キャリアボードには CAN トランシーバーが搭載されておらず**、ヘッダーには直接配線できる CAN_H/CAN_L もありません。ネットワークに接続する前に、外付けの 3.3V CAN トランシーバー（SN65HVD230 / TCAN332 など。NVIDIA は SN65HVD230 を公式に推奨）が必要です。

ループバックテストには2個のトランシーバーが必要です。TTL 側では、トランシーバーの TXD→CANx_DOUT、RXD←CANx_DIN、VCC→3.3V（ピン1/17）、GND→グラウンドを接続します。バス側を相互に配線し（CAN0_H↔CAN1_H、CAN0_L↔CAN1_L、バスの両端に120Ωの終端抵抗を接続）、ループバックテストを実行できます：

:::note
確認済み（データシートの40ピン表に基づく）：J30 の CAN ピンはモジュールのボール位置から直接接続された信号です（CAN0_DIN=F58、CAN0_DOUT=D59、CAN1_DOUT=H61、CAN1_DIN=B61）。データシートのどこにもオンボードトランシーバーの記載はなく、これは NVIDIA AGX Orin DevKit の40ピン定義と一致しています。NVIDIA の公式ドキュメントでは、外付けの3.3V以上の CAN トランシーバーが明示的に必要とされています。
:::

#### クラシック CAN モード

```bash
# Configure and bring up the interfaces (Classic CAN, 1 Mbps example)
sudo ip link set can0 down
sudo ip link set can1 down
sudo ip link set can0 type can bitrate 1000000
sudo ip link set can1 type can bitrate 1000000
sudo ip link set can0 up
sudo ip link set can1 up

# One terminal receives, the other sends
candump can1 &
cangen can0 -g 10
```

#### CAN-FD モード

```bash
sudo ip link set can0 type can bitrate 500000 dbitrate 5000000 fd on berr-reporting on restart-ms 100
sudo ip link set can0 up
```

## カメラコネクター

Classic J501 は、120ピン BTB コネクター（J509、「ハードウェア概要」の底面図、番号6を参照）を通じて CSI0～CSI7（2レーン MIPI CSI ポート8系統）を引き出し、カメラ用 I2C、マスタークロック（MCLK）、パワーダウン／リセット、フレーム同期（FRSYNC）、および2.8V/1.8V/3.3V のカメラ電源を提供するため、複数カメラの同期認識ソリューションに適しています。

### ハードウェア接続

このインターフェースは BTB（基板間接続）形式で、Seeed 製または自社開発のカメラアダプターボード／FPC ケーブルが必要です。

### 使用方法

**ステップ 1.** デバイスノードを確認します：`ls /dev/video*`

**ステップ 2.** GStreamer を使用してプレビューします（例）：

```bash
gst-launch-1.0 v4l2src device=/dev/video0 ! \
video/x-raw,width=1920,height=1080,framerate=30/1 ! \
videoconvert ! xvimagesink
```

## オーディオインターフェース

10ピンオーディオパネルヘッダー（J511、「ハードウェア概要」の底面図、番号5を参照）：デュアルマイク入力（IN1P/IN2P）、ステレオヘッドホン出力（HPO_L/HPO_R）、ジャック／接続検出。

オーディオパネルボードを接続した後、Ubuntu のサウンド設定で対応する入出力デバイスを選択し、録音と再生のテストを行えます：

```bash
arecord -l   # list capture devices
aplay -l     # list playback devices
arecord -d 5 test.wav && aplay test.wav
```

## ディスプレイ（DP）

Classic J501 には DisplayPort インターフェースが1基搭載されています。DP ケーブルでディスプレイを直接接続するか、付属の **DP→HDMI ケーブル**を使用して HDMI ディスプレイを接続できます。デスクトップ表示とマルチストリーム動画のレンダリング出力に対応しています。

## PCIe 拡張スロット

オンボードの PCIe スロット（J6、「ハードウェア概要」の側面図2の番号1を参照）は、物理的には x16 形状、電気的には **x8**（UPHY ブロック1のレーン0～7、PCIe コントローラー #5）です。12V/3.3V 電源とすべての制御信号（PERST#/CLKREQ#/WAKE#/存在検出）を備え、ネットワークカード、キャプチャーカード、NVMe アダプターカードなどの拡張に使用できます。

```bash
sudo lspci            # check whether the PCIe device is detected
sudo lspci -vvv -s <BDF>
```

## RTC

Classic J501 は、RTC 2ピンヘッダー（J13、PMIC_BBATT、「ハードウェア概要」の底面図の番号2を参照）に外部バックアップバッテリーを接続することで、電源が切れている間も時刻を保持します。

**ステップ1.** RTC バッテリーを接続します（極性に注意してください）。

**ステップ2.** デバイスの電源を入れ、`Settings > Date & Time` に移動し、ネットワークに接続して **Automatic Date & Time** を選択します（または手動で設定します）。

:::note
インターネットに接続していない場合は、ここで日付と時刻を手動で設定できます。
:::

**ステップ3.** ターミナルウィンドウを開き、次のコマンドを実行してハードウェアクロックの時刻を確認します：

```bash
cat /sys/devices/platform/bpmp/bpmp\:i2c/i2c-4/4-003c/nvvrs-pseq-rtc/rtc/rtc0/time
```

**ステップ4.** ネットワーク接続を切断してデバイスを再起動し、時刻が保持されていることを確認します。

## 自動化ヘッダー（自動電源オン / リモート電源制御）

自動化ヘッダー J42（「ハードウェア概要」の底面図の番号1を参照）は、FORCE_RECOVERY_N（ピン2）、SYS_RESET_N（ピン3）、電源ボタン信号（ピン4）、PD コントローラー出力/ACOK（ピン5/6）、MODULE_SLEEP_N（ピン7）、過電流表示 SYSTEM_OC_N（ピン8）、Wake on LAN（ピン9、GPIO38）などの信号を提供します。

:::note
**ピン5と6をショート**すると自動電源オンが有効になり、無人運用のデバイスに適しています。
:::

## リソース

- [reComputer Classic J5011（32GB）製品ページ](https://www.seeedstudio.com/reComputer-Classic-J5011-p-6880.html)
- [reComputer Classic J5012（64GB）製品ページ](https://www.seeedstudio.com/reComputer-Classic-J5012-p-6881.html)
- [reComputer Classic J501 データシート（PDF ダウンロード）](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_j501_datasheet.pdf)
- [NVIDIA Jetson AGX Orin モジュールデータシート（PDF ダウンロード）](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/AGX_P3737_A05_V1_20260605.pdf)
- [reComputer Classic J501 3D モデル（STP ダウンロード）](https://files.seeedstudio.com/wiki/reComputer-Jetson/Classic_J501/reComputer_classic_J501.stp)
- [Seeed NVIDIA Jetson 製品カタログ](https://www.seeedstudio.com/nvidia.html)
- [Seeed の L4T（Linux_for_Tegra）のソースコード](https://github.com/Seeed-Studio/Linux_for_Tegra)
- [NVIDIA Jetson AGX Orin ドキュメント](https://developer.nvidia.com/embedded/jetson-agx-orin)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
