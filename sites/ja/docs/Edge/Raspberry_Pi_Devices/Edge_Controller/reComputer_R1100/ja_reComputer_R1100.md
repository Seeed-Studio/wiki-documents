---
description: reComputer R1100 は、Raspberry Pi CM4 を搭載した AI 機能付き IoT ゲートウェイ兼コントローラーです。2GB RAM、8GB eMMC、デュアル Ethernet、USB、RS485、RS232、DI/DO、無線接続（4G、LoRa®、Wi-Fi/BLE）を備え、産業オートメーションやエッジコンピューティングに最適です。
title: reComputer R1100 入門ガイド
keywords:
  - Raspberry pi
  - エッジコントローラー
  - reComputer R1100
image: https://files.seeedstudio.com/wiki/R1100/recomputer2.jpg
slug: /recomputer_r1100_intro
sku: 113991334,113991374,113991375
last_update:
  date: 2/25/2024
  author: Kasun Thushara
createdAt: '2025-02-27'
updatedAt: '2026-05-21'
url: https://wiki.seeedstudio.com/ja/recomputer_r1100_intro/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

## 概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reComputer-R1125-1.jpg" style={{width:800, height:'auto'}}/></div>

Raspberry Pi CM4 を搭載した reComputer R1100 は、AI 機能を備えた多用途のエッジ IoT ゲートウェイです。**Ethernet × 2、USB × 2、RS485 × 2、RS232 × 2、DI × 2、DO × 2** を含む豊富な産業用インターフェースに加え、**4G、LoRa®、Wi-Fi/BLE** などの柔軟な無線接続オプションを備えています。これらの機能により、さまざまな産業用途に最適です。
reComputer R1100 シリーズは、**データ収集とプロセス監視、オートメーションとロボット制御、インテリジェント製造、産業用通信とネットワーク**などの IoT アプリケーションで広く使用されています。コンパクトなサイズ、柔軟性、低コスト、プログラマビリティにより、**オートメーションや IoT システムなど**を強力にサポートします。

:::note
カスタマイズ可能なオプション：ロゴブランディング、パッケージング、ファームウェア書き込み。
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-R1124-10-p-6257.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>今すぐカスタマイズ ➜</font></span></strong></a>
</div>

## 特長

**オートメーションと IoT システム向けに設計**  

- **BACnet、Modbus RTU、Modbus TCP/IP、KNX** プロトコルに対応  
- **Node-RED、CODESYS、Balena など**に対応  
- 状態をすばやく確認できる**両面 LED インジケーター**  
- **耐久性の高い金属製筐体**で、**DIN レールおよび壁面への取り付け**に対応  
- カスタマイズされた OS 向けに **Yocto と Buildroot** をサポート  

**高い性能**  

- **Raspberry Pi CM4** を搭載  
- **Broadcom BCM2711** クアッドコア **Cortex-A72（ARM v8）64 ビット SoC、1.5GHz**  
- 最大 **8GB RAM** および **32GB eMMC ストレージ**  

**豊富な無線機能**  

- **オンチップ Wi-Fi および BLE**  
- **Mini-PCIe 1**：**LTE、USB LoRa® に対応 
- **Mini-PCIe 2**：**SPI LoRa®、USB LoRa® に対応

**充実したインターフェース**  

- **RS485 × 2（絶縁）、RS232 × 2（絶縁）、絶縁 DI ポート × 2、絶縁 DO ポート × 2**  
- **10M/100M/1000M Ethernet × 1**（**PoE** 対応）  
- **10M/100M Ethernet × 1**  
- **HDMI 2.0 × 1**  
- **Type-A USB 2.0 × 2**  
- **Type-C USB 2.0 × 1**（OS 更新用 USB コンソール）  
- **MicroSD カードスロット × 1**  
- **Nano SIM カードスロット × 1（内部）**  

**安全性と信頼性**  

- **ハードウェアウォッチドッグ**  
- **オプションの UPS スーパーキャパシタ**  
- **PC 製サイドパネル付き金属製筐体**  
- **電磁両立性（EMC）規格**：  
  - **ESD**：EN61000-4-2、レベル 3  
  - **EFT**：EN61000-4-4、レベル 2  
  - **サージ保護**：EN61000-4-5、レベル 2  
- **製造期間**：**reComputer R1100** は**少なくとも 2030 年 12 月まで**製造を継続します  

## 仕様

| **項目**          | **説明** |
|------------------------|----------------|
| **ハードウェア仕様** | |
| **製品シリーズ** | R11xx-10, R11xx-00 |
| **CPU** | Raspberry Pi CM4、クアッドコア Cortex-A72、1.5GHz |
| **オペレーティングシステム** | Raspbian, Debian, Yocto, Buildroot |
| **RAM** | 1GB / 2GB / 4GB / 8GB |
| **eMMC ストレージ** | 8GB / 16GB / 32GB |
| **システム仕様** | |
| **電源入力** | DC 9V~36V、2 ピン端子台 |
| **PoE（受電デバイスとして）** | IEEE 802.3af 規格 12.95W PoE* |
| **過電圧保護** | 40V |
| **消費電力** | アイドル時：2.88W、全負荷時：5.52W |
| **電源スイッチ** | なし |
| **再起動スイッチ** | あり |
| **インターフェース** | |
| **Ethernet** | 10/100/1000Mbps × 1（PoE* 対応）、10/100Mbps IEEE 802.3/802.3u × 1 |
| **USB** | USB-A 2.0 ホスト × 2、USB-C 2.0 × 1（OS 書き込み用） |
| **RS485** | RS485 × 2（絶縁） |
| **RS232** | RS232 × 2（絶縁） |
| **DI（デジタル入力）** | 絶縁 DI ポート × 2、入力電圧：5~24V DC |
| **DO（デジタル出力）** | 絶縁 DO ポート × 2、出力電圧：&lt;60V DC |
| **SIM カード** | Nano SIM カードスロット × 1（内部） |
| **SD カード** | MicroSD カードスロット × 1 |
| **SSD** | M.2 NVMe SSD スロット × 1（2280-M Key） |
| **LED インジケーター** | LED インジケーター × 12 |
| **ブザー** | 1 |
| **リセットボタン** | 1 |
| **HDMI** | HDMI 2.0 × 1 |
| **無線通信** | |
| **Wi-Fi 2.4/5.0GHz** | オンチップ Wi-Fi* |
| **BLE 5.0** | オンチップ BLE* |
| **LoRa®** | USB LoRa®*/ SPI LoRa®* |
| **4G セルラー通信** | 4G LTE* |
| **規格** | |
| **EMC 準拠** | ESD：EN61000-4-2、レベル 3；EFT：EN61000-4-4、レベル 2；サージ：EN61000-4-5、レベル 2 |
| **認証** | CE, FCC, TELEC, RoHS, REACH |
| **環境条件** | |
| **保護等級** | IP40 |
| **動作温度** | -30 ~ 70°C |
| **動作湿度** | 10 ~ 95% RH |
| **保管温度** | -40 ~ 80°C |
| **その他の機能** | |
| **スーパーキャパシタ UPS** | SuperCAP UPS LTC3350 モジュール* |
| **ハードウェアウォッチドッグ** | 1 ~ 255s |
| **RTC** | 高精度 RTC |
| **セキュリティ** | |
| **暗号化チップ** | TPM 2.0*, ATECC608A |
| **冷却システム** | ファンレス |
| **保証** | 2 年 |
| **製造期間** | 2030 年 12 月まで |
| **注記** | * が付いたオプションは、アクセサリーリストに従って別途購入する必要があります。 |
| **コンポーネントとインターフェースの状態** | |
| **予約済み** | 将来の使用または拡張のために確保されています。 |
| **オプション** | 必須ではないコンポーネントで、ユーザーが追加するかどうかを選択できます。 |
| **使用中** | 現在使用されており、製品の機能に不可欠です。 |
| **付属** | 標準パッケージに含まれる必須コンポーネントです。 |

**注記**：`*` が付いたオプションは、アクセサリーリストに従って別途購入する必要があります。

## 外形寸法  

| **項目** | **説明** |
|--------------|----------------|
| **寸法（幅 × 高さ × 奥行き）** | 130 mm x 93 mm x 49.6 mm |
| **筐体** | 透明な PC 製サイドパネル付き 6061 アルミニウム合金製筐体 |
| **取り付け方法** | DIN レール / 壁面 |
| **重量（正味）** | 560g |

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/dimensions.PNG" style={{width:800, height:'auto'}}/></div>

## ハードウェア概要

### システム概要

#### インターフェース概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/interface.PNG" style={{width:800, height:'auto'}}/></div>

#### メインボード概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/mainboard.PNG" style={{width:800, height:'auto'}}/></div>

#### 電源図

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power.PNG" style={{width:800, height:'auto'}}/></div>

reComputer R1100 には、DC 端子と PoE ポートの 2 つの給電方法があります。標準では、各地域向けの公式電源アダプター（SKU：110061505/110061506）を使用して DC 端子から給電します。また、オプションの PoE 電源（PoE モジュール、SKU：110991925）も利用できます。この柔軟性により、さまざまな電源に容易に接続でき、多様な用途のニーズに対応します。

**2 ピン電源端子**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

reComputer R1100 は、2 ピン電源端子台を介して接続される 9～36V の DC 電源で動作します。接地するには、電源端子の左上にあるネジにアース線をしっかりと取り付けます。

**PoE**

PoE モジュールを取り付けると、reComputer R1100 の ETH0 ポートが PoE 給電に対応し、Ethernet 経由でデバイスに便利かつ効率的に給電できます。この方法は設置を簡素化し、配線を最小限に抑えるため、電源が限られている場所や電源コンセントを容易に利用できない場所での用途に最適です。

- **PoE 入力**：44~57V（標準：48V）
- **PoE 出力**：12V、最大 1.1A

:::note
付属の PoE モジュールは IEEE 802.3af 規格に準拠し、最大 12.95W の電力を供給します。ただし、SSD や 4G モジュールなどの消費電力が大きい周辺機器では、PoE の電力が不足する場合があります。その場合は、デバイスの安定した信頼性の高い動作を確保するため、DC 端子からの給電を推奨します。
:::

**消費電力**

以下の表は、Seeed Studio の研究室で測定した reComputer R1100 の消費電力の試験値を示しています。試験方法や環境条件の違いによって結果が変わる可能性があるため、これらの値は参考値としてご利用ください。  

| **状態**   | **電圧** | **電流** | **消費電力** | **説明** |
|-------------|------------|------------|----------------------|----------------|
| **シャットダウン** | 24V | 51mA | 1.224W | シャットダウンおよび電源オフ状態での静的消費電力試験。 |
| **アイドル** | 24V | 120mA | 2.88W | テストプログラムを実行せずに 24V の電源を供給したときの入力電流を測定。 |
| **全負荷** | 24V | 230mA | 5.52W | 外部デバイスを接続せず、`"stress -c 4"` コマンドを使用して CPU を全負荷で動作。 |

 **電源のオンとオフ**  
reComputer R1100 には標準で電源ボタンが搭載されていません。電源に接続すると、システムは自動的に起動します。  

- シャットダウンするには、オペレーティングシステムのシャットダウンオプションを使用し、処理が完了してから電源を切り離してください。  
- システムを再起動するには、電源を再接続してください。  

これにより、安全な動作が確保され、データの損失やシステムの問題を防ぐことができます。

#### ブロック図

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/power_terminal.PNG" style={{width:400, height:'auto'}}/></div>

#### IIC 図

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/IIC.PNG" style={{width:600, height:'auto'}}/></div>

## インターフェースの説明

| **インターフェース** | **説明** |
|--------------|----------------|
| **Ethernet** | 1 × 10/100/1000 Mbps（PoE* 対応）、1 × 10/100 Mbps（IEEE 802.3/802.3u） |
| **USB** | 2 × USB-A 2.0（ホスト）、1 × USB-C 2.0（OS 書き込み用） |
| **RS485** | 2 × RS485（絶縁） |
| **RS232** | 2 × RS232（絶縁） |
| **DI（デジタル入力）** | 2 × 絶縁 DI ポート、入力電圧：5~24V DC |
| **DO（デジタル出力）** | 2 × 絶縁 DO ポート、出力電圧：< 60V DC |
| **HDMI** | 1 × HDMI 2.0 |
| **SD カードスロット** | MicroSD カード対応 |
| **SIM カードスロット** | Nano SIM カード対応 |
| **M.2 スロット** | M.2 NVMe SSD 対応 |
| **LED インジケーター** | 12 × LED インジケーター |
| **ブザー** | 1 |
| **リセットボタン** | 1 |  

### LED インジケーターの状態

R1100 コンピューターには、システムの状態を示す 12 個の LED が搭載されています。それぞれの機能を以下の表に示します。

以下に**LED インジケーターの状態**を表形式で示します。  

| **LED インジケーター** | **色** | **状態** | **説明** |
|------------------|---------|-----------|----------------|
| **PWR** | 緑 | 点灯 | デバイスに電源が接続されています。 |
| | | 消灯 | デバイスに電源が接続されていません。 |
| **ACT** | 緑 | 点滅 | Linux での eMMC アクセスを示します。起動中にエラーが発生すると、エラーパターンで点滅します（Raspberry Pi のドキュメントを参照）。 |
| **USER** | 緑/赤/青 | ユーザー定義 | ユーザーがプログラムできます。 |
| **4G** | 緑 | 点灯 | ダイヤルアップに成功し、接続は正常です。 |
| | | 消灯 | 4G 信号に接続されていないか、デバイスの電源が入っていません。 |
| **DI1** | 緑 | 点灯/点滅 | 入力信号を検出しました。 |
| | | 消灯 | 電源が入っていないか、データ送信がありません。 |
| **DI2** | 緑 | 点灯/点滅 | 入力信号を検出しました。 |
| | | 消灯 | 電源が入っていないか、データ送信がありません。 |
| **DO1** | 緑 | 点灯/点滅 | 出力信号を検出しました。 |
| | | 消灯 | 電源が入っていないか、データ送信がありません。 |
| **DO2** | 緑 | 点灯/点滅 | 出力信号を検出しました。 |
| | | 消灯 | 電源が入っていないか、データ送信がありません。 |
| **COM1（RS485 チャンネル 1）** | 緑 | 点灯/点滅 | データを受信または送信しています。 |
| | | 消灯 | RS485 チャンネル 1 でデータ転送がありません。 |
| **COM2（RS485 チャンネル 2）** | 緑 | 点灯/点滅 | データを受信または送信しています。 |
| | | 消灯 | RS485 チャンネル 2 でデータ転送がありません。 |
| **COM3（RS232 チャンネル 1）** | 緑 | 点灯/点滅 | データを受信または送信しています。 |
| | | 消灯 | RS232 チャンネル 1 でデータ転送がありません。 |
| **COM4（RS232 チャンネル 2）** | 緑 | 点灯/点滅 | データを受信または送信しています。 |
| | | 消灯 | RS232 チャンネル 2 でデータ転送がありません。 |

### ACT ステータスコード

以下に**ACT ステータスコード**を表形式で示します。  

| 長い点滅 | 短い点滅 | 状態の説明 |
|-------------|--------------|--------------------|
| 0 | 3 | 一般的な起動失敗 |
| 0 | 4 | `start*.elf` が見つかりません |
| 0 | 7 | カーネルイメージが見つかりません |
| 0 | 8 | SDRAM の障害 |
| 0 | 9 | SDRAM の容量不足 |
| 0 | 10 | HALT 状態 |
| 2 | 1 | パーティションが FAT ではありません |
| 2 | 2 | パーティションからの読み取りに失敗しました |
| 2 | 3 | 拡張パーティションが FAT ではありません |
| 2 | 4 | ファイルの署名/ハッシュが一致しません（Pi 4） |
| 4 | 4 | サポートされていないボードの種類 |
| 4 | 5 | ファームウェアの致命的なエラー |
| 4 | 6 | 電源障害タイプ A |
| 4 | 7 | 電源障害タイプ B |

**補足事項：**  

- **ACT LED が規則的に 4 回点滅する場合**、ブートコード（`start.elf`）が見つからないことを示します。  
- **ACT LED が不規則に点滅する場合**、起動プロセスが開始されています。  
- **ACT LED がまったく点滅しない場合**、EEPROM コードが破損している可能性があります。周辺機器をすべて取り外して起動してみてください。  
- 詳細については、**Raspberry Pi フォーラム**の[お使いの Pi が起動しませんか？（起動問題の固定スレッド）](https://forums.raspberrypi.com//viewtopic.php?f=28&t=58151)を参照してください。

**USER インジケーター**

reComputer R1100 には、ユーザーの要件に応じてカスタマイズできる **USER** インジケーターが搭載されています。  

**注：**  
**USER LED** のテストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_configure_system/#LEDインジケーターの制御)を参照してください。

### ブザー

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/buzzer.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 にはアクティブブザーが搭載されており、アラームやイベント通知に使用できます。  

**Buzzer_EN** に対応する GPIO を確認するには、ターミナルで次のコマンドを入力します。  

```
cat /sys/kernel/debug/gpio
```

ブザーに割り当てられた GPIO として **gpio587** が出力されます。  

**注：**  
**ブザーのテスト**の詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_configure_system/#GPIOによるブザーの制御)を参照してください。

### RS485

reComputer R1100 シリーズには、**6 ピン、ピッチ 3.5mm の Phoenix 端子**を備えた **2 つの RS485 ポート**があります。各 RS485 ポートには、識別しやすいように **"A/B/GND"** とシルク印刷されています。  

**ピン定義**  
端子のピン割り当ては次のとおりです。  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485.PNG" style={{width:600, height:'auto'}}/></div>

| **ピン ID** | **ピン名**  |  
|-----------|-------------|  
| 1         | RS485-1_A   |  
| 2         | RS485-2_A   |  
| 3         | RS485-1_B   |  
| 4         | RS485-2_B   |  
| 5         | GND         |  
| 6         | GND         |  

ケーブルの接続
RS485 配線の概略図は次のとおりです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs485_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
製品パッケージには 120 Ω の終端抵抗が含まれており、RS485 通信で必要に応じて使用できます。
:::

RS485 テストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_configure_system/#RS485テスト)を参照してください。

### RS232

reComputer R1100 シリーズには、6 ピン、ピッチ 3.5mm の Phoenix 端子を備えた RS232 ポートが 2 つあります。
各 RS232 ポートには **TX/RX/GND** とシルク印刷されています。

**ピン定義**

端子のピン定義は次のとおりです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285.PNG" style={{width:600, height:'auto'}}/></div>

以下に RS232 のピン定義を示します。

| **ピン ID** | **ピン名**  |
|-----------|--------------|
| 13        | R232-3_RX    |
| 14        | R232-4_RX    |
| 15        | R232-3_TX    |
| 16        | R232-4_TX    |
| 17        | GND          |
| 18        | GND          |

**ケーブルの接続**

RS232 配線の概略図を以下に示します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/rs285_connection.PNG" style={{width:600, height:'auto'}}/></div>

:::note
RS232 テストの詳しい手順については、RS485 テストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_configure_system/#RS232テスト)を参照してください。

:::

### DI（デジタル入力）

reComputer R1100 シリーズには、3 ピン、ピッチ 3.5mm の Phoenix 端子を備えた DI ポートが 2 つあります。  
各 DI ポートには **"DI/G_DI"** とシルク印刷されています。  

**ピン定義**

端子のピン定義は次のとおりです。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI.PNG" style={{width:600, height:'auto'}}/></div>

以下に **DI（デジタル入力）のピン定義**を示します。  

| **ピン ID** | **ピン名** |
|-----------|------------|
| 7         | DI1        |
| 9         | DI2        |
| 11        | G_DI       |

**ケーブルの接続**

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DI_connect.PNG" style={{width:600, height:'auto'}}/></div>

以下に **DI（デジタル入力）のパラメーター**を示します。  

| **パラメーター**           | **説明**    |
|------------------------|-------------------|
| 入力タイプ            | PNP               |
| 絶縁保護  | 5 kV              |
| DI と G_DI 間（オン状態） | 5~30 VDC          |

:::note
DI テストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_configure_system/#DIデジタル入力テスト)を参照してください。
:::

### DO（デジタル出力）

reComputer R1100 シリーズの機器には、3 ピン、ピッチ 3.5mm の Phoenix 端子を備えた DO ポートが 2 つあります。各 DO ポートには **"DO/G_DO"** とシルク印刷されています。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO.PNG" style={{width:600, height:'auto'}}/></div>

**ピン定義表**

| ピン ID | ピン名 |  
|--------|------------|  
| 8      | DO1       |  
| 10     | DO2       |  
| 12     | G_DO      |

 **ケーブルの接続**

 単一の DO 配線の概略図は次のとおりです。

 <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/DO_connect.PNG" style={{width:600, height:'auto'}}/></div>

**DO ポートのパラメーター**

| パラメーター            | 説明     |  
|----------------------|----------------|  
| 出力タイプ         | トランジスター      |  
| 絶縁保護 | 5 kV           |  
| 出力に関する注記        | &lt; 60VDC         |

:::note
DO テストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_configure_system/#DOデジタル出力)を参照してください。
:::

### ブートスイッチ

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/Boot.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 のブートスイッチは、CM4 モジュールの nRPI_BOOT ピンに接続されています。このスイッチにより、起動元を eMMC と USB の間で選択できます。  

- **通常モード：** eMMC から起動するには、スイッチを "BOOT" の表示から**離れる方向**に設定します。  
- **書き込みモード：** システムイメージを書き込むために Type-C USB インターフェースから起動するには、スイッチを "BOOT" の表示に**近づく方向**に設定します。

以下にブートスイッチの位置と対応するモードを示します。  

| **スイッチの位置** | **モード**       | **説明**      | **nRPI-BOOT** |
|---------------------|---------------|----------------------|---------------|
| "BOOT" から離れる方向   | 通常モード    | eMMC から起動       | 低           |
| "BOOT" に近づく方向     | 書き込みモード     | USB から起動        | 高          |

### USB

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/usb.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 には、USB Type-C ポートが1つと USB Type-A ポートが2つ搭載されています。以下の表に、それぞれの機能と説明を示します。

USB ポートとその機能を以下の表に示します。  

| **種類**   | **数量** | **プロトコル** | **機能**   | **説明** |
|-----------|------------|------------|--------------|---------------|
| Type-C   | 1          | USB 2.0    | USB デバイス   | シリアルポートのデバッグやイメージの書き込みなどに使用します。 |
| Type-A   | 2          | USB 2.0    | USB ホスト     | フラッシュドライブ、USB キーボード、マウスなどのさまざまな USB デバイスを接続します。 |

### SD スロット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SD.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 シリーズには、ユーザーデータを保存するための micro SD カードを取り付けるスロットが搭載されています。

### SIM スロット（内部）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/simslot.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 シリーズには、4G 接続を有効にするための Nano SIM カードを取り付ける内部スロットが搭載されています。以下の表は、標準 SIM、Micro SIM、Nano SIM カードのサイズの違いを示しています。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SIMsizes.PNG" style={{width:400, height:'auto'}}/></div>

:::note
reComputer R1100 の標準版には、4G モジュールが内蔵されていません。4G 機能が必要な場合は、別途 4G モジュールを購入する必要があります。詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_intro/#オプションのインターフェースとモジュール)を参照してください。
:::

### SSD スロット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/SSD.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 には **NVMe M.2 2280 SSD スロット**が搭載されており、**128GB、256GB、512GB、1TB** のストレージ容量に対応しています。このスロットにより高速ストレージを拡張でき、システムの**性能**と**容量**の両方を向上させることができます。  

**注：**  
SSD カードには主に2つの用途があります。  

1. **大容量ストレージ** – SSD は大容量のデータ保存に使用できます。  
2. **システムイメージを格納した起動ドライブ** – 一部の SSD は、大容量ストレージとシステムの起動ドライブの両方として使用できます。  

ただし、すべての SSD が起動機能に対応しているわけではありません。SSD を起動ドライブとして使用する予定で、どのモデルを購入すべきか分からない場合は、起動機能のテストと検証が済んでいる **1TB SSD（SKU112990267）**をお勧めします。これにより、互換性の問題を減らし、試行錯誤にかかるコストを最小限に抑えられます。

### reComputer R1100 の Mini-PCIe スロット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/pci.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 には、さまざまな通信プロトコルに対応する **2つの Mini-PCIe スロット**が搭載されています。以下の表に、各スロットが対応するプロトコルを示します。  

| **スロット**       | **対応プロトコル**   |  
|---------------|--------------------------|  
| **Mini-PCIe 1** | 4G LTE、USB LoRa® |  
| **Mini-PCIe 2** | SPI LoRa®、USB LoRa® |  

これらのスロットにより接続オプションを拡張でき、必要に応じて **4G LTE および LoRa® モジュールを組み込むことができます。

このデバイスには、**スロット 1** と **スロット 2** の2つの **Mini-PCIe インターフェース**が搭載されています。  

- **Mini-PCIe スロット 1** は **SIM カードスロット**に接続され、**USB プロトコル**に対応しているため、**4G LTE および USB LoRa® モジュールの接続に適しています。  
- **Mini-PCIe スロット 2** は **USB と SPI の両方のプロトコル**に対応していますが、SIM カードスロットには**接続されていません**。**SPI LoRa® および USB LoRa® デバイスを取り付けることができます。  

これらのスロットは、さまざまな無線通信モジュールに対応する柔軟な拡張オプションを提供します。

### リセット穴  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/reset.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 のリセット穴の内部には、**小型プッシュボタンスイッチ**があります。細いものでこのボタンを押すと、**CM4 をリセット**できます。  

- このピンが**ハイ**の場合、**CM4 が起動した**ことを示します。  
- このピンを**ローにすると**、**モジュールがリセットされます**。

### Ethernet RJ45  

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/eth.PNG" style={{width:200, height:'auto'}}/></div>

**reComputer R1100** には、2つの Ethernet ポートが搭載されています。  

| 名前  | 種類                         | 速度              | PoE 対応                |
|-------|------------------------------|---------------------|----------------------------|
| ETH0  | CM4 ネイティブギガビット Ethernet  | 10/100/1000 Mbit/s  | 対応（追加モジュールが必要） |
| ETH1  | USB から変換           | 10/100 Mbit/s       | 非対応             |

**reComputer R1100** には、2つの Ethernet RJ45 ポートが搭載されています。  

- **ETH0**：**10/100/1000 Mbit/s** の速度に対応する **CM4 ネイティブギガビット Ethernet** インターフェースです。**PoE モジュール**を追加することで、**Power over Ethernet（PoE）**によるデバイスへの給電が可能になります。  
- **ETH1**：**10/100 Mbit/s** の速度に対応する **USB 変換 Ethernet** インターフェースですが、**PoE には対応していません**。

**注**  
PoE の詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_intro/#PoE-Power-over-Ethernet)を参照してください。

### HDMI

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/display.PNG" style={{width:200, height:'auto'}}/></div>

reComputer R1100 には CM4 のネイティブ HDMI インターフェースが搭載されており、最大 **4K@60fps** の映像出力に対応しています。複数のディスプレイを必要とする用途に最適で、外部の大画面にコンテンツを出力できます。

### RTC  

reComputer R1100 には **RTC（リアルタイムクロック）回路**と、あらかじめ取り付けられた **CR2032 電池**が搭載されており、電源が失われた場合でも正確な時刻を維持します。  

:::note
RTC のテストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r1100_intro/#RTC-リアルタイムクロックのテスト)を参照してください。
:::  

### ウォッチドッグ  

reComputer R1100 には、クラッシュ時にシステムを自動的に再起動する**独立したハードウェアウォッチドッグ回路**が搭載されています。このウォッチドッグは **RTC** を通じて実装されており、**1～255秒の範囲でフィード間隔を柔軟に設定できます**。  

:::note
ウォッチドッグのテストの詳細については、[こちらのセクション](https://wiki.seeedstudio.com/ja/recomputer_r/#ウォッチドッグ)を参照してください。
:::

## オプションのインターフェースとモジュール  

reComputer R1100 は**幅広い拡張モジュールとアクセサリ**に対応しており、さまざまな用途に適応できます。reComputer R1100 のカスタマイズにご興味がある場合は、詳細について **odm@seeed.cc** までお問い合わせください。  

#### アクセサリとオプションモジュールの一覧

見やすく整形した表を以下に示します。  

| **備考**                                     | **項目**               | **製品名**                                      | **SKU**         |
|------------------------------------------------|------------------------|------------------------------------------------------|----------------|
| **LoRa® WAN 機能には併用が必要** | LoRa® モジュール           | 地域選択可能な LoRaWAN ゲートウェイモジュール（SPI）- US915 | 114992969      |
|                                                |                        | 地域選択可能な LoRaWAN ゲートウェイモジュール（SPI）- EU868 | 114993268      |
|                                                |                        | 地域選択可能な LoRaWAN ゲートウェイモジュール（USB）- US915 | 114992991      |
|                                                |                        | 地域選択可能な LoRaWAN ゲートウェイモジュール（USB）- EU868 | 114992628      |
| **LoRa® アンテナ**                              | LoRa® アンテナ          | LoRa アンテナキット - 868-915MHz                        | 110061501      |
| **Wi-Fi 機能にはこのアクセサリが必要** | Wi-Fi/BLE アンテナ     | Raspberry Pi Compute Module 4 アンテナキット           | 114992364      |
| **4G 機能には 4G アンテナと 4G モジュール、GPS 機能には GPS アンテナと 4G モジュールが必要** | 4G モジュール | LTE Cat 4 EC25-AFXGA Mini-PCIe モジュール - 北米 | 113991134      |
|                                                |                        | LTE Cat 4 EC25-EUXGR Mini-PCIe モジュール - EMEA・タイ  | 113991135      |
|                                                |                        | LTE Cat 4 EC25-AUXGR Mini-PCIe モジュール - オーストラリア    | 113991174      |
|                                                |                        | LTE Cat 4 EC25-EFA Mini-PCIe モジュール - タイ       | 113991214      |
|                                                |                        | LTE Cat 4 EC25-EMGA Mini-PCIe モジュール - マレーシア      | 113991234      |
|                                                |                        | LTE Cat 4 EC25-JFA Mini-PCIe モジュール - 日本          | 113991296      |
| **4G アンテナ**                                 | 4G アンテナ            | 4G モジュール用 4G アンテナキット                        | 110061502      |
| **GPS アンテナ**                                | GPS アンテナ           | EC25 4G モジュール用 GPS アンテナキット                  | 110061521      |
| **暗号化チップ**                            | TPM 2.0               | Infineon SLB9670 搭載 TPM 2.0 モジュール                | 114993114      |
| **SSD ストレージ**                                | SSD カード              | NVMe M.2 2280 SSD 1TB                               | 112990267      |
|                                                |                        | 512GB NVMe M.2 PCIe Gen3x4 2280 内蔵 SSD        | 112990247      |
|                                                |                        | 256GB NVMe M.2 PCIe Gen3x4 2280 内蔵 SSD        | 112990246      |
|                                                |                        | 128GB NVMe M.2 PCIe Gen3x4 2280 内蔵 SSD        | 112990226      |
| **このモジュールは reComputer R1100 のキャリアボードにはんだ付けする必要があります** | PoE | reTerminal DM 用 MQ7813T120 PoE モジュールキット | 110991925 |
| **UPS**                                        | UPS                   | SuperCAP UPS LTC3350 モジュール                         | 110992004      |

**reComputer R1100** のメインボードには、以下の互換性を持つ **2 つの Mini-PCIe スロット**があります。  

- **Mini-PCIe スロット 1** は以下に対応しています。  
  - **4G モジュール**（USB プロトコル）  
  - **LoRa® モジュール**（USB プロトコル）  

- **Mini-PCIe スロット 2** は以下に対応しています。  
  - **LoRa® モジュール**（USB および SPI プロトコル）  

:::note

**両方の Mini-PCIe スロットは、USB プロトコルを使用する LoRa® モジュールに対応しています。さらに、Mini-PCIe スロット 2 は SPI プロトコルを使用する LoRa® モジュールにも対応しています。Seeed Studio の WM1302 モジュールは十分にテストされており、reComputer R1000 と完全に互換性があります。ただし、USB 版は 4G モジュール用の Mini PCIe を使用する必要があります。そのため、4G モジュールと LoraWAN® モジュールを同時に使用する場合は、WM1302 LoraWAN® モジュールの SPI 版を選択してください。**

:::

### Wi-Fi/BLE  

**reComputer R1100-10** は **Wi-Fi/BLE を搭載した CM4** を採用しており、CM4 と同じ Wi-Fi/BLE 仕様を備えています。詳細な仕様については、**Raspberry Pi の公式ウェブサイト**を参照してください。  

### 4G モジュール

**reComputer R1100** のメインボードには **2 つの Mini-PCIe スロット**があり、**Mini-PCIe スロット 1** は **USB プロトコル経由の 4G モジュール**に対応しています。**Quectel EC25 4G モジュール**は、reComputer R1100 との互換性が十分にテストされています。  

:::note
**4G 機能**が必要な場合は、**対応する 4G モジュールと外部アンテナを購入**し、[4G/LoRa® とアンテナの組み立て](https://wiki.seeedstudio.com/ja/recomputer_r1100_assembly_guide/)の手順に従ってください。
:::

### LoRa® モジュール  

両方の **Mini-PCIe スロット**は、**USB プロトコル経由の LoRa® モジュール**に対応しています。さらに、**Mini-PCIe スロット 2** は **SPI プロトコルを使用する LoRa® モジュール**にも対応しています。**Seeed Studio の WM1302 モジュール**は、reComputer R1100 との互換性が十分にテストされています。

:::note
**LoRa® 機能**が必要な場合は、**対応する LoRa® モジュールと外部アンテナを購入**し、[4G/LoRa® とアンテナの組み立て](https://wiki.seeedstudio.com/ja/recomputer_r1100_assembly_guide/)の手順に従ってください。
:::

### PoE（イーサネット給電）

**reComputer R1100 は、PoE 電源モジュール**を追加することで、**IEEE 802.3af PD（受電機器）規格に対応します**。**PoE ソケットは基板上にはんだ付け済み**ですが、イーサネット経由の PoE 給電を利用するには、**デバイスを分解して PoE モジュールを取り付ける**必要があります。  

分解方法については、[分解ガイド](https://wiki.seeedstudio.com/ja/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#UPS-と-PoE-モジュールの組み立て)を参照してください。  

:::note  

- **reComputer R1100 は PoE 給電に対応していますが、標準製品には PoE モジュールが付属していません。**  
- **Seeed は、カスタマイズの一括注文向けに PoE のはんだ付けおよび組み立てサービスを提供しています。**  
- サンプルテストでは、お客様自身で **PoE モジュールのはんだ付けと組み立て**を行う必要があります。手順は **「PoE モジュールの組み立て」**を参照してください。  

:::

### SSD（ストレージ拡張）

**reComputer R1100 は、基板上の 2 つの Mini-PCIe スロットの下にある PCIe スロット（J62）**を介して、**2280 NVMe SSD に対応しています**。  

:::note

- **CM4 の PCIe インターフェースは Gen 2.0** で、**理論上の最大速度は 5Gbps** です。  
- **Gen 3.0 以上の SSD** を使用する場合、その最大速度に達しないことがあります。  
- **reTerminal DM でのテスト結果：**  
  - **最大書き込み速度：** 230MB/s  
  - **最大読み取り速度：** 370MB/s  
- SSD の互換性は製品によって異なるため、**承認済みアクセサリ一覧から SSD を購入することを推奨します**。  

:::

**SSD の使用例：**  

- **大容量ストレージ** – SSD を使用してストレージ容量を拡張できます。  
- **システムイメージを保存した起動ドライブ** – 一部の SSD はシステムイメージを保存し、**SSD から直接起動**できます。  

:::note
**すべての SSD が起動機能に対応しているわけではありません！**  
起動用の SSD が必要で、どれを購入すべきか分からない場合、Seeed は **1TB SSD（SKU: 112990267）を推奨します**。この SSD は**起動機能のテストと検証が済んでおり**、互換性のリスクとトラブルシューティングのコストを最小限に抑えられます。  
:::

### 暗号化チップ - TPM 2.0  

reComputer R1100 は、**Trusted Computing Group（TCG）TPM 2.0** 仕様に準拠した **Infineon の OPTIGA™ TPM SLB9670** に対応しています。  

**主な機能：**  

- **セキュリティ用の暗号化チップ**  
- **SPI インターフェース**（基板上の **J13 ポート**に接続）  
- 以下のための**信頼の基点を提供**：
  - **プラットフォームの完全性**
  - **リモート認証**
  - **暗号化サービス**  

:::note  
取り付け手順については、[TPM 2.0 モジュールの組み立て](https://wiki.seeedstudio.com/ja/recomputer_r1100_intro/recomputer_r1100_assembly_guide/#TPM-20-モジュールの組み立て)を参照してください。  

:::

### UPS（無停電電源装置）モジュール

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/R1100/UPS.PNG" style={{width:600, height:'auto'}}/></div>

reComputer R1100 の **UPS モジュール**は、**7F のスーパーキャパシタを使用した**電源バックアップシステムで、**直列に接続して**動作します。  

**動作の仕組み：**  

1. **DC 5V 電源**と **CM4** の間に配置されます。  
2. **5V 電源に障害が発生**すると、**GPIO 信号**を使用して **CPU** に通知します。  
3. CPU は電力が尽きる前に**緊急スクリプト**を実行します。  
4. スクリプトは **"$ shutdown"** コマンドを実行し、システムを安全にシャットダウンします。  

**バックアップ時間：**  
**UPS の稼働時間**は**システム負荷**によって異なります。以下は次の構成でのテスト結果です。  

- **CM4（4GB RAM、32GB eMMC、Wi-Fi モジュール）。**  

## その他の資料

- [reComputer R1100 3D ファイル](https://files.seeedstudio.com/R11/reComputer%20R1100_3D.stp)
- [reComputer R1100 回路図設計、PCB 設計](https://files.seeedstudio.com/R11/reComputer%20R1100_schematic_design_files.zip)
- [reComputer R1100 チラシ](https://files.seeedstudio.com/wiki/reComputer-R1000/reComputer-R1100/reComputer-R1100-flyer.pdf)
- [ユーザーマニュアル](https://files.seeedstudio.com/R11/reComputer%20R1100%20User%20Manual-V1.0.pdf)



## 資料

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
