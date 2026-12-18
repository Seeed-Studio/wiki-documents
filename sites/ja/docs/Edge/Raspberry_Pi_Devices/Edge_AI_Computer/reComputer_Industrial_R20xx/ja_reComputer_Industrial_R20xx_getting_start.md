---
description: reComputer Industrial R20xx は、Raspberry Pi CM5 を搭載した AI 対応の IoT ゲートウェイ兼コントローラーです。2GB RAM、8GB eMMC、デュアル Ethernet、USB、RS485、RS232、DI/DO、無線接続（4G、5G、LoRa®、Wi-Fi/BLE）を備え、産業オートメーションやエッジコンピューティングに最適です。
title: reComputer Industrial R20xx 入門
keywords:
  - エッジコントローラー
  - Raspberry pi
  - エッジコントローラー
  - reComputer Industrial R20xx
image: https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/recomputer-industrail-r2000.webp
slug: /recomputer_industrial_r20xx_getting_start
sku: 100020831,100045506,100080766,100026042,E2025091901
last_update:
  date: 09/28/2025
  author: Nolan Chen
createdAt: '2025-09-28'
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/ja/recomputer_industrial_r20xx_getting_start/
---

<div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-recomputer-industrail-r2000_1.jpg" style={{width:800, height:'auto'}}/></div>

Raspberry Pi CM5 を搭載した reComputer Industrial R20xx は、AI 機能を備えた柔軟なエッジ AI/IoT コントローラーです。充実した産業用インターフェース **（Ethernet × 2、USB × 4、RS485 × 3、RS232 × 1、DI × 8、DO × 8）** と柔軟な無線接続オプション **（4G/5G、LoRa®、Wi-Fi/BLE）** を備え、さまざまな産業用途に最適です。
reComputer Industrial R20xx シリーズは、産業用 AI アプリケーションに最適です。データ収集やプロセス監視、オートメーションやロボット制御、インテリジェント製造、産業用通信やネットワークなどに使用できます。小型で柔軟性が高く、低コストでプログラム可能なため、オートメーションや IoT システムなどを強力にサポートします。

:::note
カスタマイズ可能なオプション：ロゴブランディング、パッケージング、ファームウェア書き込み。
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Industrial-R2045-12-p-6544.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>今すぐカスタマイズ ➜</font></span></strong></a>
</div>

## 特長

**産業グレードの信頼性**

- -20°C～60°C の広い温度範囲に対応するファンレス小型 PC
- ハードウェアウォッチドッグ
- UPS スーパーキャパシタ（オプション）
- 高品質な金属ケース、DIN レールおよび壁面への取り付けに対応
- 生産期間：reComputer Industrial R2000 は少なくとも 2030 年 12 月まで生産を継続

**高効率な AI コンピューティング**

- Raspberry Pi CM5 を搭載
- Broadcom BCM2711 クアッドコア Cortex-A72（ARM v8）64 ビット SoC、1.5GHz
- 最大 16GB RAM および 64GB eMMC
- 最大 26 TOPS の Hailo-8 AI アクセラレーターを搭載（オプション）

**充実した無線機能**

- オンチップ Wi-Fi
- オンチップ BLE
- Mini-PCIe：LTE、USB LoRa®
- M.2 KEY-B：4G/5G

**豊富なインターフェース**

- RS485 × 3（絶縁）、RS232 × 1（絶縁）、絶縁 DI ポート × 8、絶縁 DO ポート × 8
- 10M/100M/1000M Ethernet × 1（PoE PD 対応）
- 10M/100M Ethernet × 1
- HDMI 2.0 × 2
- Type-A USB3.0 × 3
- Type-A USB2.0 × 1
- Type-C USB2.0 × 1（OS 更新用 USB コンソール）
- Nano SIM カードスロット × 1

## 仕様
<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>項目 </th>
        <th colspan="2">説明</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="3">ハードウェア仕様</td>
      </tr>
      <tr>
        <td>**製品シリーズ**</td>
        <td>R20xx-12</td>
        <td>R20xx-10</td>
      </tr>
      <tr>
        <td> **CPU** </td>
        <td colspan="2">Raspberry Pi Compute Module 5、2.4GHz クアッドコア 64 ビット Arm Cortex-A76</td>
      </tr>
      <tr>
        <td> **AI プロセッサー** </td>
        <td>Hailo-8 M.2 AI アクセラレーター 26TOPS × 1 を搭載済み</td>
        <td>*</td>
      </tr>
      <tr>
        <td> **オペレーティングシステム** </td>
        <td colspan="2">Raspbian、Debian </td>
      </tr>
      <tr>
        <td> **RAM** </td>
        <td colspan="2">2GB/4GB/8GB/16GB</td>
      </tr>
      <tr>
        <td> **eMMC** </td>
        <td colspan="2">16GB/32GB/64GB</td>
      </tr>
      <tr>
        <td colspan="3"> **システム仕様** </td>
      </tr>
      <tr>
        <td> 電源入力 </td>
        <td colspan="2">DC 9V～36V、2 ピン端子台</td>
      </tr>
      <tr>
        <td>PoE（受電デバイスとして）</td>
        <td colspan="2">IEEE 802.3at 規格 25.5W PoE</td>
      </tr>
      <tr>
        <td>電源スイッチ</td>
        <td colspan="2">なし</td>
      </tr>
      <tr>
        <td>再起動スイッチ</td>
        <td colspan="2">あり</td>
      </tr>
      <tr>
        <td colspan="3"> **インターフェース** </td>
      </tr>
      <tr>
        <td rowspan="2"> Ethernet </td>
        <td colspan="3"> 10/100/1000 Mbps × 1（PoE PD 対応） </td>
      </tr>
      <tr>
        <td colspan="3"> 10/100 Mbps × 1、IEEE 802.3/802.3u </td>
      </tr>
      <tr>
        <td rowspan="2"> USB </td>
        <td colspan="3"> USB-A 3.0 ホスト × 3、USB-A 2.0 ホスト × 1 </td>
      </tr>
      <tr>
        <td colspan="3"> USB-C 2.0 × 1（OS 書き込みおよびデバッグ用） </td>
      </tr>
      <tr>
        <td> RS485 </td>
        <td colspan="3"> RS485 × 3（絶縁） </td>
      </tr>
      <tr>
        <td> RS232 </td>
        <td colspan="3"> RS232 × 1（絶縁） </td>
      </tr>
      <tr>
        <td rowspan="2"> DI </td>
        <td colspan="3"> 絶縁 DI ポート × 8 </td>
      </tr>
      <tr>
        <td colspan="3"> 入力電圧：5～24V DC </td>
      </tr>
      <tr>
        <td rowspan="2"> DO </td>
        <td colspan="3"> 絶縁 DO ポート × 8 </td>
      </tr>
      <tr>
        <td colspan="3"> 出力電圧：60V DC 未満 </td>
      </tr>
      <tr>
        <td>SIM カード</td>
        <td colspan="3">Nano SIM カードスロット × 1</td>
      </tr>
      <tr>
        <td>M.2 スロット</td>
        <td>NVMe SSD 用 M.2 M-KEY 2280 スロット × 1；
AI アクセラレーター用 M.2 M-KEY 2280 スロット × 1
M.2 NVMe スロット × 1、t、M.2 M-KEY 2280
（Hailo-8 M.2 AI アクセラレーター 26TOPS × 1 を搭載済み）；
5G/4G LTE 用 M.2 B-KEY 3042/3052 スロット × 1；</td>
        <td>NVMe SSD 用 M.2 M-KEY 2280 スロット × 1；
AI アクセラレーター用 M.2 M-KEY 2280 スロット × 1；
5G/4G LTE 用 M.2 B-KEY 3042/3052 スロット × 1
M.2 NVMe スロット × 2、t、M.2 M-KEY 2280；
M.2 NVMe スロット × 1、t、M.2 B-KEY </td>
      </tr>
      <tr>
        <td>Mini-PCIe</td>
        <td colspan="2">LoRa モジュール用 Mini-PCIe × 1</td>
      </tr>
      <tr>
        <td>LED</td>
        <td colspan="2">LED インジケーター × 4</td>
      </tr>
      <tr>
        <td>ブザー</td>
        <td colspan="2">1</td>
      </tr>
      <tr>
        <td>リセットボタン</td>
        <td colspan="2">1</td>
      </tr>
      <tr>
        <td>HDMI</td>
        <td colspan="2">HDMI 2.0 × 2</td>
      </tr>
      <tr>
        <td colspan="3">無線通信</td>
      </tr>
      <tr>
        <td>Wi-Fi 2.4/5.0 GHz</td>
        <td colspan="2">オンチップ Wi-Fi</td>
      </tr>
      <tr>
        <td>BLE 5.0</td>
        <td colspan="2">オンチップ BLE</td>
      </tr>
      <tr>
        <td>LoRa®</td>
        <td colspan="2">USB LoRa®*/SPI LoRa®*</td>
      </tr>
      <tr>
        <td>4G/5G セルラー</td>
        <td colspan="2">4G LTE/5G*</td>
      </tr>
      <tr>
        <td colspan="3">**規格**</td>
      </tr>
      <tr>
        <td rowspan="3">EMC</td>
        <td colspan="2">ESD：EN61000-4-2、レベル 3</td>
      </tr>
      <tr>
        <td colspan="2">EFT：EN61000-4-4、レベル 2</td>
      </tr>
      <tr>
        <td colspan="2">サージ：EN61000-4-5、レベル 2</td>
      </tr>
      <tr>
        <td rowspan="3">認証</td>
        <td colspan="2">CE、FCC</td>
      </tr>
      <tr>
        <td colspan="2">TELEC</td>
      </tr>
      <tr>
        <td colspan="2">RoHS</td>
      </tr>
      <tr>
        <td colspan="3">REACH</td>
      </tr>
      <tr>
        <td colspan="3">**環境条件**</td>
      </tr>
      <tr>
        <td>保護等級</td>
        <td colspan="2">IP40</td>
      </tr>
      <tr>
        <td>動作温度</td>
        <td colspan="2">-20～65 °C</td>
      </tr>
      <tr>
        <td>動作湿度</td>
        <td colspan="2">10～95% RH</td>
      </tr>
      <tr>
        <td>保管温度</td>
        <td colspan="2">-40～85 °C</td>
      </tr>
      <tr>
        <td colspan="3">その他</td>
      </tr>
      <tr>
        <td>スーパーキャパシタ UPS</td>
        <td colspan="2">SuperCAP UPS LTC3350 モジュール*</td>
      </tr>
      <tr>
        <td>ハードウェアウォッチドッグ</td>
        <td colspan="2">1～255 秒</td>
      </tr>
      <tr>
        <td>RTC</td>
        <td colspan="2">高精度 RTC</td>
      </tr>
      <tr>
        <td rowspan="2">セキュリティ</td>
        <td colspan="2">暗号化チップ TPM 2.0*</td>
      </tr>
      <tr>
        <td colspan="2">ATECC608A</td>
      </tr>
      <tr>
        <td>放熱</td>
        <td colspan="2">ファンレス</td>
      </tr>
      <tr>
        <td>保証</td>
        <td colspan="2">2 年</td>
      </tr>
      <tr>
        <td>生産期間</td>
        <td colspan="2">2036 年 12 月まで</td>
      </tr>
      <tr>
        <td>**注記**</td>
        <td colspan="2">* が付いたオプションは、アクセサリーリストに従って別途購入する必要があります。</td>
      </tr>
    </tbody>
  </table>
</div>


<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th colspan="2">コンポーネントとインターフェースの状態に関する説明</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>予約済み</td>
        <td>将来の使用または拡張のために確保されています。</td>
      </tr>
      <tr>
        <td> オプション </td>
        <td colspan="2">将来の使用または拡張のために確保されています。</td>
      </tr>
      <tr>
        <td> **AI プロセッサー** </td>
        <td>必須ではないコンポーネントで、ユーザーが搭載の有無を選択できます。</td>
      </tr>
      <tr>
        <td> 使用中 </td>
        <td>現在使用されており、製品の機能に不可欠です。</td>
      </tr>
      <tr>
        <td>付属</td>
        <td colspan="2">標準パッケージに付属する必須コンポーネントです。</td>
      </tr>
    </tbody>
  </table>
</div>


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/1.4_dimension_1.png" style={{width:800, height:'auto'}}/></div>

## Hailo の紹介

### ハードウェアの紹介

[Hailo](https://hailo.ai/) は、エッジデバイス上での高性能なディープラーニングアプリケーションに特化した最先端の AI プロセッサーを提供しています。同社のソリューションは、高度な AI アクセラレーターとビジョンプロセッサーを活用し、認識や映像の高画質化に加え、エッジにおける次世代の生成 AI の実現に重点を置いています。また、26 TOPS の AI 性能を提供する Hailo-8 NPU アクセラレーターを搭載した reComputer_R2000 は、YOLOv8s で 200 FPS 以上を達成できます。

### ソフトウェアの紹介

![](https://seeed-projects.github.io/Tutorial-of-AI-Kit-with-Raspberry-Pi-From-Zero-to-Hero/assets/images/architecture-2bfc6ed440e1add56388738e87558050.png)

Hailo AI Software Suite は、ハードウェアアクセラレータ上で AI モデルを効率的に実行するための強力なツールを提供します。既存の深層学習フレームワークとシームレスに統合できるように設計されており、開発者に円滑なワークフローを提供します。このプロセスでは、モデル構築環境で ONNX ファイルから HEF（Hailo 実行可能バイナリファイル）を生成します。生成された HEF ファイルは推論マシン（ランタイム環境）に転送され、HailoRT API を使用した推論の実行に使用されます。提供されているスクリプトを使用すると、モデル構築環境で ONNX ファイルを HEF ファイルに変換できます。

> **注：**
> **Hailo NPU の使用例について詳しくは、こちらの[リンク](https://github.com/Seeed-Projects/Tutorial-of-AI-Kit-with-Raspberry-Pi-From-Zero-to-Hero)をクリックしてください。**

## ハードウェアの概要

### システムの概要

#### インターフェースの概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-Industrial/2.1.1-1.png" style={{width:800, height:'auto'}}/></div>

<!-- #### メインボードの概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.2_mainboard_overview_1.png" style={{width:800, height:'auto'}}/></div> -->

#### 電源図

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.3_power_diagram_1.png" style={{width:800, height:'auto'}}/></div>

reComputer Industrial R20xx は、DC 端子と PoE ポートの2種類の給電方法に対応しています。電源を柔軟に選択でき、さまざまな電源との接続が容易です。

**2ピン電源端子**

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:100, height:'auto'}}/></div>

reComputer Industrial R2000 には、9～36V の DC 電圧を供給します。電源は2ピン電源端子台コネクタを介して接続します。
<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2-pin_power_terminal_2.png" style={{width:100, height:'auto'}}/></div>

reComputer Industrial R2000 を接地するには、電源端子の右側にあるネジに接地線を固定します。

**PoE**

reComputer Industrial R2000 の ETH0（PoE PD）ポートは PoE 給電に対応しており、イーサネット経由でデバイスに便利かつ効率的に電力を供給できます。この方法は設置作業を簡素化し、必要な配線を減らせるため、電源が限られている場合や電源コンセントを容易に利用できない場所での用途に最適です。

- PoE PD：IEEE 802.3at、最大 25.5W

> 注：
> reComputer Industrial R2000 に付属する PoE モジュールは IEEE 802.3at 規格に準拠しており、最大 25W の電力を供給できます。そのため、5G や 4G モジュールなどの消費電力が大きい周辺機器を接続する場合、PoE 給電では電力が不足する可能性があります。この場合、デバイスの安定した確実な動作を確保するため、代わりに DC 端子から給電することを推奨します。

**電源のオンとオフ**

reComputer Industrial R2000 には標準で電源ボタンが搭載されておらず、電源を接続するとシステムが自動的に起動します。シャットダウンする際は、オペレーティングシステムでシャットダウンを選択し、システムが完全に終了してから電源を切ってください。システムを再起動するには、電源を再接続するだけです。

#### ブロック図

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.4_block_diagram_1.png" style={{width:800, height:'auto'}}/></div>
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.4_block_diagram_2.png" style={{width:800, height:'auto'}}/></div>

#### IIC 図

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.1.5_iic_diagram_1.png" style={{width:800, height:'auto'}}/></div>

## インターフェースの説明

| 種類            | 説明                                                                           |
|-----------------|---------------------------------------------------------------------------------------|
| **イーサネット**    | 10/100/1000 Mbps × 1（PoE PD 対応）；10/100 Mbps IEEE802.3/802.3u × 1             |
| **USB**         | USB-A 3.0 ホスト × 3；USB-C 2.0 × 1（OS の書き込みとデバッグ用）                        |
| **RS485**       | RS485 × 3（絶縁）                                                                   |
| **RS232**       | RS232 × 1（絶縁）                                                                   |
| **DI**          | 絶縁 DI ポート × 8（入力電圧：5～24V DC）                                      |
| **DO**          | 絶縁 DO ポート × 8（出力電圧：60V DC）                                       |
| **HDMI**        | HDMI 2.0 × 2                                                                          |
| **LED**        | LED インジケータ × 4                                                                     |
| **SIM カードスロット** | Nano SIM カードに対応                                                              |
| **M.2 M-KEY スロット**  | M.2 NVMe SSD 用 2280 × 1；AI アクセラレータ用 2280 × 1                             |
| **M.2 B-KEY スロット**  | 5G/4G LTE 用 × 1                                                                  |
| **ブザー**          | 1                                                                                 |
| **リセットボタン**    | 1                                                                                 |

### LED インジケータの状態

reComputer Industrial R2000 には、機器の動作状態を示す4つの LED インジケータがあります。各 LED の具体的な機能と状態については、以下の表を参照してください。
<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>名称 </th>
        <th>色</th>
        <th>状態</th>
        <th>説明</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="2"> **PWR** </td>
        <td rowspan="2">緑 </td>
        <td>点灯</td>
        <td>デバイスに電源が接続されています。</td>
      </tr>
      <tr>
        <td>消灯</td>
        <td>デバイスに電源が接続されていません。</td>
      </tr>
      <tr>
        <td> **ACT** </td>
        <td>緑</td>
        <td>点灯</td>
        <td>Linux では、このピンが点滅して eMMC へのアクセスを示します。起動中にエラーが発生した場合、この LED はエラーパターンで点滅します。パターンは Raspberry Pi のウェブサイトにある対応表（[Raspberry Pi ドキュメント - 設定](https://www.raspberrypi.com/documentation/computers/configuration.html)）を使用して解読できます。</td>
      </tr>
      <tr>
        <td> **USER** </td>
        <td>緑/赤/青</td>
        <td></td>
        <td>ユーザーによる定義が必要です。</td>
      </tr>
      <tr>
        <td rowspan="2"> **4G/5G** </td>
        <td rowspan="2">緑 </td>
        <td>点灯</td>
        <td>ダイヤルアップに成功し、接続は正常です。</td>
      </tr>
      <tr>
        <td>消灯</td>
        <td>4G/5G 信号に接続されていないか、デバイスの電源が入っていません。</td>
      </tr>
    </tbody>
  </table>
</div>

#### ACT 状態表

| 長い点滅 | 短い点滅 | 状態                               |
|--------------|---------------|-------------------------------------|
| 0            | 3             | 一般的な起動エラー              |
| 0            | 4             | start*.elf が見つからない                 |
| 0            | 7             | カーネルイメージが見つからない               |
| 0            | 8             | SDRAM エラー                        |
| 0            | 9             | SDRAM 不足                   |
| 0            | 10            | HALT 状態                        |
| 2            | 1             | パーティションが FAT ではない                    |
| 2            | 2             | パーティションからの読み取りに失敗        |
| 2            | 3             | 拡張パーティションが FAT ではない           |
| 2            | 4             | ファイルの署名/ハッシュの不一致 - Pi 4  |
| 4            | 4             | サポートされていないボードの種類               |
| 4            | 5             | 致命的なファームウェアエラー                 |
| 4            | 6             | 電源障害タイプ A                 |
| 4            | 7             | 電源障害タイプ B                 |

ACT LED が規則的に4回点滅する場合、ブートコード（start.elf）が見つかっていません。
ACT LED が不規則なパターンで点滅する場合、起動が開始されています。
ACT LED が点滅しない場合、EEPROM コードが破損している可能性があります。確認のため、何も接続せずに再試行してください。詳しくは Raspberry Pi フォーラムを参照してください：
固定：Pi が起動しませんか？（起動時の問題に関する固定投稿）- Raspberry Pi フォーラム。
詳しくは [Raspberry Pi フォーラム](https://forums.raspberrypi.com//viewtopic.php?f=28&t=58151)を参照してください。

#### USER インジケータ

reComputer Industrial R2000 には USER インジケータが搭載されており、ユーザーは実際のニーズに応じて状態をカスタマイズできます。

### ブザー

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.2_buzzer_1.png" style={{width:800, height:'auto'}}/></div>

reComputer Industrial R2000 にはアクティブブザーが搭載されており、アラームやイベント通知など、さまざまな用途に使用できます。reComputer Industrial R2000 のターミナルで次のように入力します：

```bash
cat /sys/kernel/debug/gpio
```

このコマンドは、Buzzer_EN に対応する GPIO が gpio627 であることを出力します。

### RS485

reComputer Industrial R20xx シリーズの機器には、3つの RS485 ポートがあり、ピン間隔 3.5mm の6ピンフェニックス端子を使用します。
各 RS485 のシルク印刷は「A/B/GND」です。

**ピン定義**  
端子のピン割り当ては次のとおりです。  

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>回路図</th>
        <th>ピン ID</th>
        <th>ピン名</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="9"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/discord_2.png" style={{width:500, height:'auto'}}/></td>
        <td>1</td>
        <td>RS485-2_A </td>
      </tr>
      <tr>
        <td>3</td>
        <td>RS485-2_B</td>
      </tr>
      <tr>
        <td>5</td>
        <td>RS485-2_GND </td>
      </tr>
      <tr>
        <td>7</td>
        <td>RS485-3_A </td>
      </tr>
      <tr>
        <td>9</td>
        <td>RS485-3_B</td>
      </tr>
      <tr>
        <td>11</td>
        <td>RS485-3_GND </td>
      </tr>
      <tr>
        <td>8</td>
        <td>RS485-4_A </td>
      </tr>
      <tr>
        <td>10</td>
        <td>RS485-4_B</td>
      </tr>
      <tr>
        <td>12</td>
        <td>RS485-4_GND </td>
      </tr>
    </tbody>
  </table>
</div>

**ケーブルの接続**
RS485 の配線図は次のとおりです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.3_rs485_1.png" style={{width:800, height:'auto'}}/></div>

注：製品パッケージには 120 Ω の終端抵抗がいくつか含まれています。RS485 通信時に必要に応じて使用できます。

### RS232

reComputer Industrial R2000 シリーズには、3.5 mm ピッチの 6 ピン Phoenix 端子を使用した RS232 ポートが 1 つ搭載されています。
RS232 のシルク印刷は「TX/RX/GND」です。

**ピン定義**

端子のピン定義は次のとおりです。

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>回路図</th>
        <th>ピン ID</th>
        <th>ピン名</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="3"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/232_introduction_1.png" style={{width:300, height:'auto'}}/></td>
        <td>2</td>
        <td>RS232-1_TX </td>
      </tr>
      <tr>
        <td>4</td>
        <td>RS232-1_RX</td>
      </tr>
      <tr>
        <td>6</td>
        <td>RS232-1_GND </td>
      </tr>
    </tbody>
  </table>
</div>

**ケーブルの接続**
RS232 の配線図は次のとおりです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.4_rs232_1.png" style={{width:800, height:'auto'}}/></div>

### DI（デジタル入力）

reComputer Industrial R2000 シリーズには、3.5 mm ピッチの 3 ピン Phoenix 端子を使用した DI ポートが 8 つ搭載されています。
 各 DI のシルク印刷は「DI/G_DI」です。

**ピン定義**

端子のピン定義は次のとおりです。

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>回路図</th>
        <th>ピン ID</th>
        <th>ピン名</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="9"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/DI_DO_1.png" style={{width:300, height:'auto'}}/></td>
        <td>13</td>
        <td>DI1</td>
      </tr>
      <tr>
        <td>15</td>
        <td>DI2</td>
      </tr>
      <tr>
        <td>17</td>
        <td>DI3</td>
      </tr>
      <tr>
        <td>19</td>
        <td>DI4</td>
      </tr>
      <tr>
        <td>21</td>
        <td>DI5</td>
      </tr>
      <tr>
        <td>23</td>
        <td>DI6</td>
      </tr>
      <tr>
        <td>25</td>
        <td>DI7</td>
      </tr>
      <tr>
        <td>27</td>
        <td>DI8</td>
      </tr>
      <tr>
        <td>29</td>
        <td>G_DI</td>
      </tr>
    </tbody>
  </table>
</div>

**ケーブルの接続**
単一の DI の配線図は次のとおりです。

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>**回路図**</th>
        <th>**パラメータ**</th>
        <th>**説明**</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="3"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.5_di_1.png" style={{width:900, height:'auto'}}/></td>
        <td>入力タイプ</td>
        <td>PNP</td>
      </tr>
      <tr>
        <td>絶縁保護</td>
        <td>5kV</td>
      </tr>
      <tr>
        <td>DI と G_DI 間</td>
        <td>オン状態：5~30 VDC</td>
      </tr>
    </tbody>
  </table>
</div>

> 注
> DI テストの詳細については、[リンク](https://wiki.seeedstudio.com/ja/recomputer_industrial_r20xx_configure_system/di-(digital-input)-testing)のセクションを参照してください。

### DO（デジタル出力）

reComputer Industrial R2000 シリーズには、3.5 mm ピッチの 3 ピン Phoenix 端子を使用した DO ポートが 8 つ搭載されています。
各 DO のシルク印刷は「DO/G_DO」です。
**ピン定義**
端子のピン定義は次のとおりです。
<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>**回路図**</th>
        <th>**ピン ID**</th>
        <th>**ピン名**</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="9"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/DO_INTRODUCION_20.png" style={{width:500, height:'auto'}}/></td>
        <td>14</td>
        <td>DO1</td>
      </tr>
      <tr>
        <td>16</td>
        <td>DO2</td>
      </tr>
      <tr>
        <td>18</td>
        <td>DO3</td>
      </tr>
      <tr>
        <td>20</td>
        <td>DO4</td>
      </tr>
      <tr>
        <td>22</td>
        <td>DO5</td>
      </tr>
      <tr>
        <td>24</td>
        <td>DO6</td>
      </tr>
      <tr>
        <td>26</td>
        <td>DO7</td>
      </tr>
      <tr>
        <td>28</td>
        <td>DO8</td>
      </tr>
      <tr>
        <td>30</td>
        <td>G_DO</td>
      </tr>
    </tbody>
  </table>
</div>

**ケーブルの接続**

単一の DO の配線図は次のとおりです。

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>**回路図**</th>
        <th>**パラメータ**</th>
        <th>**説明**</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="3"><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.6_do_1.png" style={{width:900, height:'auto'}}/></td>
        <td>出力タイプ</td>
        <td>トランジスタ</td>
      </tr>
      <tr>
        <td>絶縁保護</td>
        <td>5kV</td>
      </tr>
      <tr>
        <td>出力</td>
        <td> < 60V DC </td>
      </tr>
    </tbody>
  </table>
</div>

### ブートスイッチ

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.7_boot_switch_1.png" style={{width:100, height:'auto'}}/></div>

reComputer Industrial R20xx のブートスイッチは、CM5 の nRPI_BOOT ピンに接続されています。このスイッチにより、起動元を eMMC と USB の間で選択できます。通常モードでは、スイッチを「BOOT」ラベルと反対側に設定すると、システムは eMMC から起動します。一方、システムイメージを書き込む場合は、スイッチを「BOOT」ラベル側に設定すると、システムは Type-C USB インターフェースから起動します。

| スイッチ位置 | モード         | 説明      | nRPI-BOOT |
|----------------|--------------|-----------------|-----------|
|      <img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/HIGH.png" alt="image" width="80"/>            | 通常モード  | eMMC から起動   | 低       |
|     <img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/LOW.png" alt="image" width="80"/>             | 書き込みモード   | USB から起動    | 高      |

### USB

<div align="left">
  <img width={205} src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.8_usb_1.png" />
  <img width={250} src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.8_usb_2.png" />
  </div>

reComputer Industrial R20xx には、USB Type-C ポートが 1 つ、USB Type-A ポートが 4 つ搭載されています。それぞれの機能と説明については、以下の表を参照してください。

| **タイプの区分**   | **数量** | **プロトコル** | **機能**   | **説明** |
|-----------|------------|------------|--------------|---------------|
| Type-C   | *1       | USB 2.0    | USB デバイス   | シリアルポートのデバッグやイメージの書き込みなどに使用します。 |
| Type-A   | *1       | USB 2.0    | USB ホスト     | フラッシュドライブ、USB キーボード、マウスなどの USB デバイスを接続します。 |
| Type-A   | *3       | USB 3.0    | USB ホスト     | フラッシュドライブ、USB キーボード、マウスなどの USB デバイスを接続します。 |

### SIM スロット（内部）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.9_sim_slot(internal)_1.png" style={{width:900, height:'auto'}}/></div>

reComputer Industrial R2000 シリーズには内部 Nano SIM カードスロットが搭載されており、5G/4G 信号を受信するための Nano SIM カードを取り付けることができます。
標準 SIM、Micro SIM、Nano SIM カードのサイズの違いは次のとおりです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.9_sim_slot(internal)_2.png" style={{width:900, height:'auto'}}/></div>

> **注**  
> reComputer Industrial R2000 の標準版には 5G/4G モジュールが付属していないことにご注意ください。
> 5G/4G 機能が必要な場合は、5G/4G モジュールを別途購入する必要があります。

### M.2 M-KEY スロット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/M.2_1.png" style={{width:400, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/M.2_2.png" style={{width:400, height:'auto'}}/></div>

| **スロット**       | **対応プロトコル**   |  
|---------------|--------------------------|  
| **M.2 M-KEY 2280** | M.2 NVMe SSD        |  
| **M.2 M-KEY 2280** | M.2 AI アクセラレータ |  

reComputer Industrial R2000 の M.2 M-KEY 2280 スロットには、容量が 128GB、256GB、512GB、1TB、2TB の NVMe M.2 2280 SSD を取り付けられます。このスロットにより高速なストレージ拡張が可能になり、システムの性能と容量を向上できます。

> **注記**  
> SSD カードには主に次の2つの用途があります：
>
> 1. **大容量ストレージ：** SSD カードを大容量ストレージとして使用できます。
> 2. **イメージを保存した起動ドライブ：** SSD を大容量ストレージとして使用するとともにシステムイメージを保存し、SSD カードから直接起動することもできます。
>  
> 市販されているすべての SSD カードが2つ目の用途に対応しているわけではありません。そのため、起動ドライブとして使用する予定で、どのモデルを購入すべきか分からない場合は、推奨の 2TB SSD（SKU 114993467）をお勧めします。このモデルは起動機能のテストと検証が済んでおり、互換性の問題が発生するリスクや試行錯誤にかかるコストを抑えられます。

reComputer Industrial R2000 の M.2 M-KEY 2280 スロットには、PCIE M.2 AI アクセラレータを取り付けられます。また、R20xx-12 シリーズには、最大 26TOPS の Hailo-8 M.2 AI アクセラレータがあらかじめ搭載されています。

### Mini-PCIe スロット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.11_mini-pcie__slot_1.png" style={{width:800, height:'auto'}}/></div>
reComputer Industrial R2000 の MiniPCIe スロットには、4G LTE や USB LoRaWAN® などのデバイスを取り付けられます。


### M.2 B-KEY スロット

reComputer Industrial R2000 の M.2 B-KEY スロットには、5G/4G LTE を取り付けられます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.12_m.2_b-key__slot_1.png" style={{width:800, height:'auto'}}/></div>

### リセット穴

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.13_reset_hole_1.png" style={{width:200, height:'auto'}}/></div>
reComputer Industrial R2000 のリセット穴には、小型の押しボタンスイッチがあります。細いものでこのボタンを押すと、CM5 をリセットできます。このピンがハイになると、CM5 が起動したことを示します。このピンをローにすると、モジュールがリセットされます。

### Ethernet RJ45  

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.14_ethernet_rj45_1.png" style={{width:200, height:'auto'}}/></div>

**reComputer R1100** には、2つの Ethernet ポートが搭載されています：  

| **名前**  | **種類**                     | **速度**          | **PoE PD**
|-------|------------------------------|---------------------|----------------------------|
| ETH0  | CM5 ネイティブのギガビット Ethernet  | 10/100/1000 Mbit/s  | 対応       |
| ETH1  | USB から変換           | 10/100 Mbit/s       | 非対応   |

reComputer Industrial R2000 には、2つの Ethernet RJ45 ポートが搭載されています。ETH0 は CM5 ネイティブのギガビット Ethernet インターフェースで、10/100/1000 Mbit/s の3種類の速度に対応しています。このインターフェースを介した Ethernet 給電（PoE）を有効にすることで、reComputer Industrial R2000 に電力を供給できます。もう一方の ETH1 は USB から変換されたインターフェースで、10/100 Mbit/s に対応しています。

### HDMI

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.15_hdmi_1.png" style={{width:200, height:'auto'}}/></div>

reComputer Industrial R2000 は CM5 のネイティブ HDMI インターフェースを2基備え、最大 4K・60 fps の映像出力に対応しています。複数のディスプレイを必要とする用途に最適で、コンテンツを外部の大画面に出力できます。

### RTC

<div style={{textAlign:'left'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2000/2.2.16_rtc_1.png" style={{width:200, height:'auto'}}/></div>
reComputer Industrial R2000 はコンデンサから給電される RTC 回路を備えており、電源が失われた場合でも時刻を保持できます。

### ウォッチドッグ

reComputer Industrial R2000 には独立したハードウェアウォッチドッグ回路が搭載されており、システムが異常終了した場合に自動的に再起動します。ウォッチドッグ回路は RTC を介して実装され、フィード間隔を1～255秒の範囲で柔軟に設定できます。

## オプションのインターフェースとモジュール  

reComputer Industrial R2000 は豊富な拡張モジュールとアクセサリに対応しており、幅広い用途や要件に適しています。reComputer Industrial R2000 のカスタマイズにご興味がある場合は、詳細について contactodm@seeed.cc までお問い合わせください。
アクセサリとオプションモジュールの一覧は次のとおりです：

<div class="table-center">
  <table border="1" cellspacing="0" cellpadding="6">
    <thead>
      <tr>
        <th>備考</th>
        <th>項目</th>
        <th>製品名</th>
        <th>SKU</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="7">LoRa®WAN 機能には併用が必要</td>
        <td rowspan="6">LoRa® モジュール</td>
        <td>地域を選択可能な LoRaWAN ゲートウェイモジュール（USB）- US915</td>
        <td>114992969</td>
      </tr>
      <tr>
        <td>地域を選択可能な LoRaWAN ゲートウェイモジュール（USB）-US915</td>
        <td>114992629</td>
      </tr>
      <tr>
        <td>地域を選択可能な LoRaWAN ゲートウェイモジュール（USB）-US915</td>
        <td>114992991</td>
      </tr>
      <tr>
        <td>地域を選択可能な LoRaWAN ゲートウェイモジュール（SPI）-EU868</td>
        <td>114993268</td>
      </tr>
      <tr>
        <td>地域を選択可能な LoRaWAN ゲートウェイモジュール（SPI）-EU868</td>
        <td>114992549</td>
      </tr>
      <tr>
        <td>地域を選択可能な LoRaWAN ゲートウェイモジュール（USB）-EU868</td>
        <td>114992628</td>
      </tr>
      <tr>
        <td>LoRa® アンテナ</td>
        <td>LoRa アンテナキット - 868-915 MHz</td>
        <td>110061501</td>
      </tr>
      <tr>
        <td rowspan="8">4G 機能には 4G アンテナと 4G モジュール、GPS 機能には GPS アンテナと 4G モジュールを使用</td>
        <td rowspan="6">4G モジュール</td>
        <td>LTE Cat 4 EC25-AFXGA-Mini-PCIe モジュール - 北米向け</td>
        <td>113991134</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-EUXGR-Mini-PCIe モジュール - EMEA およびタイ向け</td>
        <td>113991135</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-AUXGR-Mini-PCIe モジュール - オーストラリア向け</td>
        <td>113991174</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-EFA-Mini-PCIe モジュール - タイ向け</td>
        <td>113991214</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-EMGA-Mini-PCIe モジュール - マレーシア向け</td>
        <td>113991234</td>
      </tr>
      <tr>
        <td>LTE Cat 4 EC25-JFA-mini-PCIe</td>
        <td>113991296</td>
      </tr>
      <tr>
        <td>4G アンテナ</td>
        <td>4G モジュール用 4G アンテナキット</td>
        <td>110061502</td>
      </tr>
      <tr>
        <td>GPS アンテナ</td>
        <td>EC25 4G モジュール用 GPS アンテナキット</td>
        <td>110061521</td>
      </tr>
      <tr>
        <td></td>
        <td>暗号化チップ TPM 2.0</td>
        <td>infineon SLB9670 搭載 TPM 2.0 モジュール</td>
        <td>114993114</td>
      </tr>
      <tr>
        <td rowspan="5"></td>
        <td rowspan="5">SSD カード</td>
        <td>NVMe M.2 2280 SSD 2TB</td>
        <td>114993467</td>
      </tr>
      <tr>
        <td>NVMe M.2 2280 SSD 1TB</td>
        <td>114993467</td>
      </tr>
      <tr>
        <td>512GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD</td>
        <td>112990247</td>
      </tr>
      <tr>
        <td>256GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD</td>
        <td>112990246</td>
      </tr>
      <tr>
        <td>128GB NVMe M.2 PCle Gen3x4 2280 内蔵 SSD</td>
        <td>112990226</td>
      </tr>
      <tr>
        <td>このモジュールは reComputer Industrial R20xx のキャリアボードにはんだ付けする必要があります</td>
        <td>PoE</td>
        <td>reTerminal DM 用 MQ7813T120 PoE モジュールキット</td>
        <td>110991925</td>
      </tr>
      <tr>
        <td></td>
        <td>UPS</td>
        <td>SuperCAP UPS LTC3350 モジュール</td>
        <td>110992004</td>
      </tr>
    </tbody>
  </table>
</div>

reComputer Industrial R20xx のメインボードには、2つの Mini-PCIe スロットがあります。Mini-PCIe スロット1は USB プロトコルを使用する 4G モジュールと LoRa® モジュールに対応し、Mini-PCIe スロット2は USB および SPI プロトコルを使用する LoRa® モジュールに対応しています。また、4G モジュールと LoRa® モジュールを同時に使用することはできず、ボードに2つの LoRa® モジュールを取り付けることもできません。

> 注記
> ボードに2つの LoRa® モジュールを取り付けることはできません。

### Wi-Fi/BLE  

reComputer Industrial R20xx は Wi-Fi/BLE を内蔵した CM5 を搭載しており、Wi-Fi/BLE の仕様は CM5 と同じです。詳細な仕様については、Raspberry Pi の公式ウェブサイトを参照してください。  

### 4G モジュール

reComputer Industrial R20xx のメインボードには、M.2 B-KEY スロットと Mini-PCIe スロットがそれぞれ1つあり、どちらも 4G モジュールに対応しています。Quectel の EC25 4G モジュールは、reComputer Industrial R20xx との互換性が十分にテストされています。

### 5G モジュール

reComputer Industrial R20xx のメインボードには M.2 B-KEY スロットが1つあり、USB プロトコルを使用する 4G/5G モジュールに対応しています。Quectel の EC25 4G モジュールは、reComputer Industrial R20xx との互換性が十分にテストされています。

> 注記
> 4G/5G 機能が必要な場合は、対応する 4G モジュールと外部アンテナを購入し、セクション4.5「4G/LoRa® モジュールとアンテナの組み立て」の手順に従ってください。

### LoRa® モジュール  

Mini-PCIe スロットは、USB および SPI プロトコルを使用する LoRa® モジュールに対応しています。Seeed Studio の WM1302 モジュールは、reComputer Industrial R2000 との互換性が十分にテストされています。

> 注記
> LoRa® 機能が必要な場合は、対応する LoRa® モジュールと外部アンテナを購入し、セクション4.5「4G/LoRa® モジュールとアンテナの組み立て」の手順に従ってください。

### SSD

reComputer Industrial R2000 は、PCIe スロット（J7）を介して 2280 NVMe SSD に対応しています。CM5 の PCIe は Gen2.0 で、理論上の最大速度は 5Gbps であることに注意してください。Gen3.0 以上の SSD を使用する場合、SSD の最大速度を発揮できない可能性があります。テストの結果、SSD を搭載した reTerminal DM は、最大書き込み速度 230MB/s、最大読み取り速度 370MB/s を達成できます。対応する SSD が不明な場合は、以下のアクセサリ一覧を参考に購入できます。

> 注記
> 以下にご注意ください：
> 速度テストの結果は、SSD のモデル、テスト方法、テスト環境によって異なる場合があります。ここに記載された値は参考値であり、Seeed の研究室で測定されたものです。

> 注記
> SSD カードには主に 2 つの用途があります：
>
> 1. **大容量ストレージ：** SSD カードは、大容量のデータ保存に使用できます。
> 2. **イメージを格納した起動ドライブ：** SSD を大容量ストレージとして使用すると同時にシステムイメージを保存し、SSD カードから直接起動することもできます。
> 市販されているすべての SSD カードが 2 つ目の用途に対応しているわけではありません。そのため、起動ドライブとして使用する予定で、どのモデルを購入すべきか不明な場合は、推奨の 1TB SSD（SKU 112990267）をお勧めします。このモデルは起動機能のテストと検証が済んでおり、互換性の問題のリスクを低減し、試行錯誤にかかるコストを最小限に抑えられます。

### 暗号化チップ TPM 2.0

reComputer Industrial R2000 の暗号化チップとして、Trusted Computing Group（TCG）の TPM 2.0 仕様に準拠した Infineon の OPTIGA™ TPM SLB9670 を搭載する TPM を推奨します。このチップは基板上のポート J26 に接続する SPI インターフェースを備え、プラットフォームの完全性、リモート認証、暗号化サービスのための信頼の基点を提供します。

### UPS（無停電電源装置）モジュール

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reComputer-AI-Industrial/R2100/UPS_2.png" style={{width:900, height:'auto'}}/></div>

UPS の容量は 7F で、直列に動作します。UPS モジュールは DC5V と CM5 の間に配置され、5V 電源が失われた場合に GPIO 信号で CPU に通知します。この信号を受信すると、CPU はスーパーキャパシタのエネルギーが尽きる前に緊急スクリプトを実行し、「$ shutdown」コマンドを発行します。
UPS によるバックアップ時間は、システムの負荷に大きく依存します。以下は、4GB RAM、32GB eMMC ストレージ、Wi-Fi モジュールを搭載した CM5 モジュールでテストした代表的な例です。

UPS 機能の詳細についてはお問い合わせください。アラーム信号はアクティブローです。

| **動作モード** | **時間（秒）**  | **備考**          |
|-----------------------|------------------------------|---------------------|
| アイドル                  | 15           | 公式ドライバープログラムを読み込んだアイドル状態でのテスト  |
| CPU の全負荷      | 6            | stress -c 4 -t 10m -v &       |

:::note
UPS を使用中にデバイスの電源が突然失われた場合は、UPS が完全に放電するまで待つか、UPS がシャットダウンコマンドを送信する前に電源を再接続する必要があります。そうしないと、デバイスが再起動できなくなる可能性があります。おおよその理由は次のとおりです： 

UPS がシャットダウン信号を送信し、デバイスがシャットダウン処理中の場合、UPS が完全に放電する前に電源を再接続すると、デバイスが完全にシャットダウンしていないため（電圧が十分なレベルまで低下していないため）、電源投入コマンドをリセットできず、電源を入れられなくなることがあります。この場合は、再度電源を切り、デバイスが完全にシャットダウンするまで待ってから再起動してください。

これはデバイス自体の安全な使用のためのロジック設定であり、デバイスの損傷や欠陥による問題ではありません。UPS モジュールを取り付けている場合は、正しい操作手順に従ってデバイスを使用してください。
:::

## その他のリソース

- [reComputer Industrial R20xx の製品案内](https://files.seeedstudio.com/wiki/raspberry-pi/Seeed_Raspberry_Pi_Flyer.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
