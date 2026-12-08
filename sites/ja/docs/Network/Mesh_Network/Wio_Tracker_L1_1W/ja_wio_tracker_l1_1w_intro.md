---
description: Wio Tracker L1 Pro (1W) と Wio Tracker L1 1W Dev Kit の紹介。モデルの違い、仕様、充電、コネクタ、ピン割り当てについて説明します。
title: Wio Tracker L1 1W の紹介
keywords:
  - Wio Tracker L1 1W
  - Wio Tracker L1 Pro (1W)
  - Wio Tracker L1 1W Dev Kit
  - Meshtastic
  - nRF52840
image: https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg
slug: /wio_tracker_l1_1w_intro
sidebar_position: 1.1
last_update:
  date: 11/04/2026
  author: Seeed Studio
createdAt: '2026-10-09'
updatedAt: '2026-11-04'
url: https://wiki.seeedstudio.com/ja/wio_tracker_l1_1w_intro/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-hero.jpg" alt="Wio Tracker L1 Pro (1W) with its enclosure, display, controls, and LoRa antenna" width={600} style={{maxWidth: '100%', height: 'auto'}} /></p>

Wio Tracker L1 1W は、Nordic nRF52840、Wio-SX1262-1W LoRa モジュール、L76KB GNSS 受信機を中心に構成された [Meshtastic](https://meshtastic.org/) ノードです。オフグリッドでのメッセージ送信と位置情報の共有に加え、最大 1 W の送信能力、本体の操作部、対応する周辺機器向けの Grove インターフェースを備えています。

ファームウェアのインストール、Bluetooth ペアリング、LoRa の設定については、[Wio Tracker L1 1W の使用開始](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)を参照してください。

## L1 1W のモデル

:::tip
このシリーズには、筐体と**2300 mAh バッテリー**を内蔵した完成品の **Wio Tracker L1 Pro (1W)** と、バッテリーが付属しない開発キットの **Wio Tracker L1 1W Dev Kit** があります。このガイドでは、2 つのモデルを区別するために **Pro** と **Dev Kit** を使用します。
:::

<Tabs groupId="l1-1w-model-overview">
<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-overview.jpg" alt="Wio Tracker L1 Pro 1W product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dev-kit" label="1W 開発キット">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-overview.jpg" alt="Wio Tracker L1 1W Dev Kit product overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

### バージョンの比較 {#model-comparison}

| 項目 | Wio Tracker L1 Pro (1W) | Wio Tracker L1 1W Dev Kit |
| --- | --- | --- |
| SKU | 100069265 | 100098816 |
| 形態 | 筐体付きの完成品 | 開発ボードキット |
| LoRa ハードウェア | Wio-SX1262-1W | Wio-SX1262-1W |
| 送信能力 | 最大 1 W（30 dBm） | 最大 1 W（30 dBm） |
| プロセッサ | nRF52840 | nRF52840 |
| GNSS | L76KB | L76KB |
| 付属バッテリー | 2300 mAh バッテリー内蔵 | バッテリーは付属しません |
| USB 電源 | 安定化された 5 V 電源 | バッテリーなしで 1 W 動作させるには、少なくとも 2 A を供給できる安定化された 5 V 電源が必要 |
| バッテリー動作 | 付属のバッテリーを使用 | デバイスへの給電には、2.5～5 A を供給できる互換バッテリーが必要 |
| 主な用途 | 携帯してのメッセージ送信と位置情報の共有 | カスタム設置や外部電源を使用するノード |

1 W の定格は RF 出力能力を示します。実際の出力はファームウェアの設定、電源、地域の要件によって異なり、通信距離を保証するものではありません。

## 概要

### 特長

- **1 W LoRa 無線：** 専用の Wio-SX1262-1W モジュールは最大 30 dBm の RF 出力を提供します。使用場所とアンテナの設置状況に合わせて、動作地域と送信電力を設定してください。

- **測位機能内蔵：** L76KB GNSS 受信機は位置情報の共有に使用する測位情報を提供し、独立した GNSS アンテナ接続を備えています。

- **バッテリーまたは外部電源による動作：** 2300 mAh バッテリーを内蔵した Pro、または外部電源や互換バッテリーで使用する Dev Kit を選択できます。

- **USB-C およびソーラー充電入力：** BQ25616 充電回路は USB またはソーラー入力から電力を受け取ります。独立したハードウェアスイッチでバッテリー充電の有効・無効を切り替えます。

- **本体の操作部とサウンド：** 押し込み操作に対応した 4 方向ジョイスティック、メニューボタン、リセットボタン、PWM 制御ブザーにより、本体上で操作できます。

- **周辺機器の拡張：** Grove コネクタは、対応アクセサリ向けに 2 本の信号線と公称 5 V の電源を提供します。I2C OLED インターフェースと SWD 信号により、ディスプレイの組み込みや開発に対応します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-banner.jpg" alt="Wio-SX1262-1W LoRa module overview" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

### 仕様 {#specifications}

以下の回路の詳細は v1.2 ハードウェアについて説明しています。コネクタとピンの情報を参照する際は、ボードに記載されたリビジョンを確認してください。

<table>
  <thead>
    <tr>
      <th scope="col">項目</th>
      <th scope="col">仕様</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>プロセッサ</td>
      <td>Nordic nRF52840<br />FPU 搭載 Arm Cortex-M4、最大 64 MHz</td>
    </tr>
    <tr>
      <td>オンチップメモリ</td>
      <td>1 MB 内蔵フラッシュおよび 256 KB RAM</td>
    </tr>
    <tr>
      <td>外部フラッシュ</td>
      <td>P25Q16SH-UXH-IR、16 Mbit（2 MB）、QSPI</td>
    </tr>
    <tr>
      <td rowSpan={2}>無線</td>
      <td>LoRa：Wio-SX1262-1W モジュール、SPI インターフェース、最大 1 W（30 dBm）の送信能力</td>
    </tr>
    <tr>
      <td>nRF52840 による Bluetooth LE</td>
    </tr>
    <tr>
      <td>GNSS</td>
      <td>Quectel L76KB、UART インターフェース</td>
    </tr>
    <tr>
      <td rowSpan={3}>インターフェース</td>
      <td>OLED：I2C 信号を備えた 30 接点 FPC インターフェース</td>
    </tr>
    <tr>
      <td>Grove：4 ピン、2.0 mm ピッチのコネクタ、2 本の信号線と公称 5 V 電源<br />昇圧回路の最大出力：200 mA</td>
    </tr>
    <tr>
      <td>SWD：SWDIO、SWCLK、リセット、3.3 V リファレンス、グランド信号</td>
    </tr>
    <tr>
      <td>ブザー</td>
      <td>PWM 制御ブザー</td>
    </tr>
    <tr>
      <td>ユーザー操作部</td>
      <td>電源スイッチ、充電有効化スイッチ、メニューボタン、リセットボタン、押し込み操作に対応した 4 方向ジョイスティック</td>
    </tr>
    <tr>
      <td>バッテリー</td>
      <td>Pro：2300 mAh バッテリー内蔵<br />Dev Kit：バッテリーは付属しません。バッテリー動作には 2.5～5 A を供給できる互換バッテリーが必要です</td>
    </tr>
    <tr>
      <td rowSpan={3}>電源入力</td>
      <td>USB Type-C：5 V<br />Dev Kit をバッテリーなしで 1 W 動作させるには、少なくとも 2 A を供給できる電源を使用してください</td>
    </tr>
    <tr>
      <td>ソーラーコネクタ：J1、A2001WF-02A、2 ピン</td>
    </tr>
    <tr>
      <td>バッテリーコネクタ：J2、XH-2A-WT、2 ピン、2.5 mm ピッチ</td>
    </tr>
    <tr>
      <td rowSpan={4}>充電</td>
      <td>バッテリー充電器：BQ25616</td>
    </tr>
    <tr>
      <td>充電制御電圧：4.2 V</td>
    </tr>
    <tr>
      <td>設定充電電流：約 1.2 A、560 Ω の ICHG 抵抗で設定</td>
    </tr>
    <tr>
      <td>充電器の設定入力電流制限：約 2 A、240 Ω の ILIM 抵抗で設定</td>
    </tr>
    <tr>
      <td rowSpan={2}>電源スイッチ</td>
      <td>充電有効化スイッチ：SW3 が充電器の CE ピンを制御</td>
    </tr>
    <tr>
      <td>主電源スイッチ：SW1 がデバイス回路への電源を制御</td>
    </tr>
  </tbody>
</table>

#### 電源と充電

充電電流は回路の設定値であり、バッテリー容量や充電サイクル全体を通じた一定の電流を示すものではありません。動作時間は、送信頻度、GNSS の使用状況、ディスプレイ設定、周辺機器、インストールされたファームウェアによって異なります。

#### Dev Kit をバッテリーで使用する

1. バッテリーを接続する前に、外部電源を取り外し、デバイスの電源を切ってください。
2. 4.2 V 充電に対応し、設定された充電電流に適した互換性のある単セル充電式リチウムイオンバッテリーを使用してください。バッテリー動作には、2.5～5 A を供給できるバッテリーが必要です。2.5 mm コネクタと極性を確認してください。J2 のピン 1 はバッテリーのプラス、ピン 2 はグランドです。
3. `CHARGE` スイッチを `ON` に設定します。
4. 安定化された 5 V USB 電源を接続してバッテリーを充電します。

`CHARGE` スイッチは主電源スイッチとは独立しています。充電が無効の場合、USB 入力とソーラー入力のどちらからもバッテリーは充電されません。ソーラーを使用する場合は、電圧と極性が 1W ハードウェアの入力要件を満たすパネルを選択してください。

スイッチの図については、[Dev Kit のバッテリー充電を有効にする](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#activate-battery-charging-on-wio-tracker-l1-1w-dev-kit)を参照してください。

### ハードウェアの概要

**開発ボード — 表面と裏面**

<Tabs groupId="l1-1w-board-photos">
<TabItem value="front" label="表面" default>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front.jpg" alt="Dev Kit front view with OLED display and controls" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="back" label="裏面">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back.jpg" alt="Dev Kit back view with LoRa and GNSS modules" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
<TabItem value="dimensions" label="寸法">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-dimensions.jpg" alt="Dev Kit board dimensions" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</TabItem>
</Tabs>

<details>
<summary>ボードのその他の画像</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-front-angle.jpg" alt="Dev Kit front at an angle, showing the display and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-1w-dev-kit-back-angle.jpg" alt="Dev Kit back at an angle, showing modules and connectors" width={600} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

**コネクタと操作部のラベル**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/download.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/download.png" alt="Wio Tracker L1 1W development board front and back, showing the OLED display, reset and menu buttons, joystick, power and charging switches, status LEDs, USB-C, Grove, solar, battery, LoRa antenna, and GNSS antenna connectors" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### 操作部とコネクタ

| コンポーネント | 機能 |
| --- | --- |
| 主電源スイッチ、SW1 | デバイス回路の電源をオンまたはオフにします |
| 充電有効化スイッチ、SW3 | バッテリー充電を有効または無効にします |
| ジョイスティック、SW2 | ナビゲーション用の上下左右および押下入力 |
| メニューボタン、K1 | メニュー入力。動作はファームウェアによって定義されます |
| リセットボタン、K2 | MCU をリセットします。DFU モードへの移行操作はインストール済みのブートローダーによって決まります |
| USB-C、USB1 | ファームウェア更新用の USB 電源およびデータ接続 |
| バッテリーコネクタ、J2 | バッテリー接続 |
| ソーラーコネクタ、J1 | ソーラー入力接続 |
| Grove コネクタ、J3 | 周辺機器信号、5 V、グラウンド |
| OLED コネクタ、J7 | ディスプレイの FPC 接続 |

**システムおよび電源の構成図**

モデルを選択してシステムブロック図を表示します。図をクリックすると、原寸大の画像が開きます。

<Tabs groupId="l1-1w-hardware-model">

<TabItem value="pro" label="Pro (1W)" default>

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-system-block-diagram.png" alt="Wio Tracker L1 Pro 1W system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the Pro assembly without SW3" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>

<TabItem value="dev-kit" label="1W 開発キット">

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/1280X1280%20%281%29.PNG" alt="Wio Tracker L1 1W development board system block diagram showing power management, nRF52840, LoRa, GNSS, OLED, Grove, controls, and the SW3 charging switch" width={1000} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

</TabItem>
</Tabs>

:::note 配線の参照情報
これらのシステム図に記載された一部の GPIO ラベルは、以下に示す v1.2 回路図のピン割り当てと異なります。GPIO の配線には[ピン一覧](#ピン一覧)を、電気的定格には[仕様](#仕様)表を参照してください。Pro の図は SW3 のない構成を示し、開発キットの図には充電スイッチが含まれています。
:::

**開発キットの電源ブロック図**

<p style={{textAlign: 'center'}}>
  <a href="https://files.seeedstudio.com/wiki/1W/power-block.svg" target="_blank" rel="noopener noreferrer">
    <img src="https://files.seeedstudio.com/wiki/1W/power-block.svg" alt="Wio Tracker L1 1W v1.2 power diagram: USB-C and solar inputs feed the BQ25616 charger, with 4.2 V battery charging at approximately 1.2 A, a main power switch, 3.3 V supplies, and a switched 5 V Grove boost rated at 200 mA maximum" width={900} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" />
  </a>
</p>

#### アンテナ

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-whip-antenna.jpg" alt="Wio Tracker L1 Pro 1W whip antenna" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

送信する前に、使用する周波数帯に適合した LoRa アンテナを接続してください。1 W で動作させるには、アンテナが少なくとも 1 W の RF 入力電力に対応している必要があります。GNSS と LoRa のアンテナ接続を間違えないようにしてください。

GNSS は、空が開けた屋外で最も良好に受信できます。LoRa の通信距離は、アンテナの配置、地形、障害物、干渉、モデムの設定によって異なります。

<details>
<summary>屋外通信距離テストの参考情報</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-tracker-l1-pro-1w-range-test.jpg" alt="Wio Tracker L1 Pro 1W outdoor range test map" width={800} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

図に示した結果はテストの参考値です。通信距離は設置環境や動作条件によって異なります。

</details>

#### ディスプレイと Grove 拡張

このデバイスには I2C OLED インターフェースが搭載されています。正しい FPC ピン配置を持ち、インストール済みのファームウェアが対応するコントローラーを備えたディスプレイを使用してください。コネクタの形状だけでは互換性を判断できません。ディスプレイを接続または取り外す前に電源を切ってください。

Grove コネクタは、スイッチ制御式の昇圧回路を通じて約 5 V を供給します。周辺機器の電圧、電流、信号の要件を確認し、負荷を供給可能な定格内に収めてください。ファームウェアで対応する周辺機器またはテレメトリーのサポートを有効にしてください。設定方法については、[センサーの接続](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#sensor-connection)を参照してください。

## ピン一覧

これらの割り当ては Wio Tracker L1 Pro (1W) v1.2 PCB に適用されます。`P0.30` などの名前は nRF52840 の GPIO 識別子であり、コネクタのピン番号ではありません。

### 無線、GNSS、周辺機器

| 機能 | 回路図の信号 | nRF52840 GPIO |
| --- | --- | --- |
| LoRa SPI クロック | `LoRa_SCK` | P0.30 |
| LoRa SPI データ出力 | `LoRa_MOSI` | P0.29 |
| LoRa SPI データ入力 | `LoRa_MISO` | P0.02 |
| LoRa チップセレクト | `LoRa_CS` | P1.15 |
| LoRa 割り込み | `LoRa_DIO1` | P0.07 |
| LoRa ビジー | `LoRa_BUSY` | P1.10 |
| LoRa リセット | `LoRa_RST` | P1.07 |
| LoRa 電源有効化 | `Lora_PWR_EN` | P0.14 |
| LoRa 検出器入力 | `LoRa_VDET` | P0.31 |
| GNSS UART 受信 | `nRF_GNSS_RX` | P0.26 |
| GNSS UART 送信 | `nRF_GNSS_TX` | P0.27 |
| GNSS ウェイクアップ | `nRF_GNSS_WAKEUP` | P1.09 |
| GNSS リセット制御 | `nRF_GNSS_RESET` | P1.06 |
| OLED I2C クロック | `OLED_I2C_SCL` | P0.05 |
| OLED I2C データ | `OLED_I2C_SDA` | P0.06 |
| Grove 信号 0 | `Grove_D0` | P1.11 |
| Grove 信号 1 | `Grove_D1` | P1.14 |
| Grove 昇圧有効化 | `Boost EN` | P0.13 |
| ブザー | `BUZ_PWM` | P1.00 |
| バッテリー電圧 | `BAT_ADC` | P0.03 |
| バッテリー測定有効化 | `BAT_ADC_CTR` | P0.04 |
| 充電状態入力 | `nRF_Sig_Charge_State` | P1.13 |
| メッシュ LED | `Mesh_LED` | P1.01 |

### ボタンと外部フラッシュ

| 機能 | nRF52840 GPIO |
| --- | --- |
| メニューボタン | P0.08 |
| リセット | P0.18 |
| ジョイスティック左 / 下 | P0.11 / P0.12 |
| ジョイスティック上 / 右 / 押下 | P1.04 / P1.03 / P1.05 |
| QSPI クロック / チップセレクト | P0.20 / P0.25 |
| QSPI IO0 / IO1 | P0.19 / P0.23 |
| QSPI IO2 / IO3 | P0.21 / P0.22 |

## ファームウェアの互換性

Wio Tracker L1 1W ハードウェア向けに明示的に提供されたファームウェアを使用してください。1W 設計では専用の無線モジュールとソフトウェア制御の LoRa 電源ラインを使用しているため、L1 製品ファミリーの名前だけでなく、ボードに適合するファームウェアを選択する必要があります。

[入門ガイド](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)では、ファームウェアのインストールと Bluetooth の設定について説明しています。[ブートローダーの復旧手順](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md#device-bricked--bootloader-installation)は公式の L1 ワークフローに従っており、ツールのインストール、シリアルポートの検出、書き込みについて Windows、macOS、Linux のタブが用意されています。1W デバイスに書き込む前に、パッケージの互換性に関する注意事項をお読みください。

## ドキュメント

- [Wio Tracker L1 1W 消費電力・バッテリー寿命計算ツール（.xlsx）](https://files.seeedstudio.com/wiki/1W/Wio_Tracker_L1_1W_Battery_Life_Hours.xlsx)

スプレッドシートをダウンロードし、青いセルを編集すると、推定バッテリー寿命を時間単位で計算できます。

## リソース

<details>
<summary>Wio-SX1262-1W モジュールの参考情報</summary>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/1W/wio-sx1262-1w-module-poster.jpg" alt="Wio-SX1262-1W module product poster" width={450} style={{maxWidth: '100%', height: 'auto'}} loading="lazy" /></p>

</details>

- [Wio Tracker L1 1W 入門](./Meshtastic_Network/get_started_with_wio_tracker_l1_1w.md)
- [Meshtastic の LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)
- [国別の LoRa 地域設定](https://meshtastic.org/docs/configuration/region-by-country/)
- [Seeed Studio 技術フォーラム](https://forum.seeedstudio.com/)

## 技術サポートと製品に関するディスカッション

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank" rel="noopener noreferrer">
    <img
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg"
      alt="Join the Seeed Studio Meshtastic community on Facebook"
      style={{width: '90%', maxWidth: '800px', height: 'auto'}}
    />
  </a>
</p>

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed Studio forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed Studio support"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Join the Seeed Studio Discord community"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Seeed Studio Wiki GitHub discussion"></a>
</div>
