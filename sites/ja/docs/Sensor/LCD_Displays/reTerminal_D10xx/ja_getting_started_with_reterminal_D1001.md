---
description: "ESP32-P4（32 MB PSRAM/Flash）と ESP32-C6 SDIO Wi-Fi 6/BLE、8インチ 800x1280 MIPI-DSI タッチスクリーン、SC2356 カメラ、ES8311/ES7210 オーディオを搭載した reTerminal D1001 マルチメディア端末。"
title: reTerminal D1001 入門ガイド
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 7/17/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal D1001 入門ガイド

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div><br />

:::note ハードウェアリビジョン V2.0
新たに出荷される reTerminal D1001 には、ESP32-P4 の実装を **ESP32-P4NRW32X（チップリビジョン v3.2）**に更新し、**BQ27220 バッテリー残量計**を追加したハードウェアリビジョン V2.0 が採用されています。ESP32-C6 ワイヤレスプラットフォーム、8インチタッチディスプレイ、カメラ、オーディオ構成に変更はありません。V1.0 と V2.0 のファームウェアには**互換性がありません**。ビルドまたは書き込みの前に、ハードウェアリビジョンを確認してください。詳細は[ハードウェアリビジョンの確認](#ハードウェアリビジョンの確認-v10-と-v20)、[ハードウェアリビジョン V2.0](#ハードウェアリビジョン-v20)、[バッテリー残量計（V2.0）](#バッテリー残量計-v20)を参照してください。
:::

## 製品紹介

### 概要
reTerminal D1001 は、Espressif の最新の高性能 **ESP32-P4** チップを搭載したインテリジェントな大画面対話型端末です。高性能なグラフィック表示、動画処理、音声対話を必要とする AIoT アプリケーション向けに設計されており、ESP32-P4 の強力な 400MHz デュアルコア RISC-V プロセッサと豊富なマルチメディア周辺機器インターフェースを活用して、複雑なエッジコンピューティングやマルチメディアのタスクを容易に処理します。

### 主な特長
*   **豊かなインターフェースを実現する強力な処理性能**：32 MB PSRAM を備えた 32 ビット RISC-V デュアルコアプロセッサ ESP32-P4 を搭載し、グラフィックを多用したインターフェース、滑らかなリアルタイム操作、さまざまなエッジアプリケーションに必要な性能を提供します。
*   **統合されたワイヤレス接続**：オンボードの ESP32-C6 により、Wi-Fi 6、Bluetooth 5（LE）、802.15.4（Zigbee/Thread/Matter）に対応したワイヤレス通信を実現します。メインプロセッサは SDIO インターフェースを介して接続サブシステムと通信し、接続デバイスや IoT アプリケーションに信頼性の高いワイヤレスネットワークを提供します。
*   **現場で使えるセルラー拡張**：USB 2.0 信号に対応した mPCIe スロットを内蔵し、4G LTE にシームレスに接続できるため、遠隔地でも信頼性の高いネットワークを利用できます。現場への導入、遠隔監視、安定したワイヤレス通信が不可欠な常時接続のエッジアプリケーションに最適です。
*   **豊富な HMI に対応する8インチタッチディスプレイ**：MIPI-DSI で駆動し、縦向きと横向きの両方に対応する 8インチ 800 × 1280 静電容量式 LCD ディスプレイにより、洗練されたダッシュボード、スマートコントロールパネル、その他の UI を重視した組み込みデバイスを構築できます。
*   **画像処理開発向けカメラインターフェース**：SC2356 センサーを搭載し、最大 1600 × 1200、30 fps に対応する MIPI-CSI カメラにより、開封後すぐに画像撮影、ライブプレビュー、組み込み画像処理の開発を始められます。
*   **音声・オーディオ機能**：デュアルマイクと内蔵スピーカーにより、音声入力、録音、再生が可能です。ES7210 オーディオ ADC がサポートするエコーキャンセルにより、AI アシスタントや音声対応アプリケーションでより明瞭な音声を収録できます。

### ハードウェア仕様

| カテゴリ | 項目 | 説明 |
| :--- | :--- | :--- |
| **基本** | プロセッサ | ESP32-P4NRW32X（V2.0、チップリビジョン v3.2）/ ESP32-P4NRW32（V1.0）、いずれも 32 MB PSRAM 搭載 |
| | ワイヤレス SoC | ESP32-C6 |
| | ストレージ | 32MB QSPI Flash、Micro SD カード対応 |
| **ディスプレイ** | サイズ | 8インチ |
| | 解像度 | 800×1280 |
| | 輝度（cd/㎡） | 250 |
| | 最適視野角（時計方向） | 全方向 |
| | インターフェース | MIPI-DSI |
| | ドライバー IC | 9365DA-H3 |
| | タッチ方式 | 静電容量式タッチ |
| | タッチ IC | GSL3670 |
| | 画面の向き | 縦向き・横向きの回転に対応 |
| **カメラ** | センサー | SC2356 |
| | 有効画素数 | 1608×1208 |
| | 最大フレームレート | (1600*1200)30fps 10bit |
| | インターフェース | MIPI-CSI |
| **オーディオ** | マイク | デュアルマイク |
| | スピーカー | 2W@8Ω NS4150B |
| | オーディオ IC | コーデック：ES8311 <br /> オーディオ ADC：ES7210 |
| **ワイヤレス通信** | Wi-Fi | Wi-Fi 6 (2.4GHz) |
| | BLE | Bluetooth 5 (LE) |
| | セルラー | 4G 用 Mini-PCIe（オプション） |
| | アンテナ | オンボードアンテナおよび外部アンテナ |
| **電源** | バッテリー | 2500mAh |
| | バッテリー監視 | スイッチ付き ADC の VBAT 分圧回路（V1.0）/ 10 mΩ シャント抵抗と NTC を備えた BQ27220 残量計（V2.0） |
| | 電源入力 | USB Type-C 5V |
| **その他** | RTC | PCF8563T（タイマー割り込みによるウェイクアップに対応） |
| | モーションセンサー | LSM6DS3TR 6軸 |

### ハードウェアリビジョンの確認（V1.0 と V2.0）

ハードウェアリビジョン V1.0 と V2.0 の間には**ファームウェアの互換性がありません**。ESP32-P4 のチップリビジョン（v3.2）とバッテリー監視ハードウェアの両方が異なるため、リビジョンごとに別々のファームウェアビルド、設定、および対応する ESP-IDF/esptool のバージョンが必要です。

**方法 1 — デバイスの SN ラベルを確認する**

デバイス背面の SN ラベルを確認します。SN の形式は `100058144YYWWxxxxx`（SKU `100058144` + 年の下2桁 + 週の2桁）です。

- 例：`100058144264800003` → 年 `26`（2026年）、週 `48`。
- **2026年の第48週以降**（`YYWW >= 2648`、例：`2648`～`2653`、または `27xx` 以降）= **V2.0**。
- **2026年の第48週より前**（`YYWW < 2648`）= **V1.0**。

**方法 2 — esptool で ESP32-P4 のチップリビジョンを読み取る**

`esptool chip_id`（または `esptool.py --port <PORT> chip_id`）を実行し、表示された ESP32-P4 のチップリビジョンを確認します。

- **チップリビジョン v3.2** = **V2.0**。
- それ以前のチップリビジョン = **V1.0**。

### ハードウェアリビジョン V2.0

ハードウェアリビジョン V2.0 では、ESP32-P4 の実装を **ESP32-P4NRW32X（チップリビジョン v3.2）**に更新し、バッテリー残量計への対応を追加しています。ESP32-C6FH4 ワイヤレスプラットフォーム、ディスプレイ、カメラ、オーディオ構成は維持されています。

| 項目 | V2.0 の変更点 |
| :--- | :--- |
| メインプロセッサ | ESP32-P4NRW32X、チップリビジョン v3.2 に更新。 |
| プロセッサ電源 | ローカルデカップリングを含め、Pin54（VDD_HP_1）と Pin77（VDD_DCDCC）を変更。 |
| DC-DC フィードバック | フィードバック回路の部品を実装：R11/R12 = 499 kΩ、1%、C15 = 22 pF。 |
| バッテリー監視 | スイッチ付き ADC の VBAT 分圧回路を BQ27220 残量計に置き換え。 |
| 電流検出 | 10 mΩ シャント抵抗（R142）を追加。 |
| バッテリー温度 | 残量計の BIN 入力に接続された NCP15XH103F03RC NTC を追加。 |
| 残量計インターフェース | BQ27220 の SDA/SCL を共有 I²C バスの GPIO20/GPIO21 に接続。 |
| カメラクロック | X5 のフットプリントを更新。機能上の変更なし。 |
| 設計文書 | ブロック図、I²C ツリー、電源ツリーを更新。 |
| ファームウェアの互換性 | V1.0 と V2.0 のファームウェアには互換性がないため、別々のビルドと対応する ESP-IDF/esptool のバージョンを使用。 |

**統合に関する注意：**残量計は、オーディオコーデック、RTC、IMU、I/O エキスパンダーとメイン I²C バスを共有します。GPOUT 信号はテストポイント TP28 に配線されており、V2.0 では ESP32-P4 の GPIO に直接接続されていません。

### バッテリー残量計（V2.0）

- **残量計**：BQ27220（U4、BQ27220YZFR）。
- **電流検出**：10 mΩ シャント抵抗 R142。
- **バッテリー温度**：残量計の BIN 入力に接続された NCP15XH103F03RC NTC（R143）。
- **バスとピン**：残量計は **GPIO20（SDA）** と **GPIO21（SCL）** のメイン I²C バスに接続されています。同じバスには ES8311、ES7210、PCF8563、LSM6DS3TR-C、I/O エキスパンダーも接続されているため、残量計専用のバスではありません。
- **割り込み**：GPOUT はテストポイント TP28 にのみ配線されており、V2.0 では ESP32-P4 の GPIO に接続されていません。

:::note
残量計ドライバーの初期化、バッテリーパラメーターの設定、バッテリー残量低下時の警告やシャットダウンの動作など、ファームウェア側の詳細はソフトウェアのリリースによって異なります。対応する動作については、ファームウェアリポジトリを参照してください。
:::

### ハードウェア概要
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/hardware.webp" style={{width:800, height:'auto'}}/></div>

### 用途
*   **スマートホームの中央ハブ**：照明、セキュリティ、ホームオートメーションシステムを管理するオールインワン HMI デバイス。
*   **ビデオインターホンシステム**：スマートエントリー、ドアベル、セキュリティアクセス向けのリアルタイム映像通信。
*   **対話型 AI アシスタント**：直感的な視覚フィードバックと応答性の高い操作を提供する音声対応スマートディスプレイ。
*   **産業用データダッシュボード**：設備のリアルタイム追跡や商用データの可視化に対応する業務用監視端末。
*   **エッジビジョン端末**：画像撮影、スキャン、対話型小売キオスク向けのコンパクトなソリューション。


## ESP-IDF 入門ガイド

このセクションでは、開発環境をセットアップし、工場出荷時のデモファームウェアを実行して、reTerminal D1001 の強力な機能を体験する方法を説明します。

### ESP-IDF 開発環境を設定する

**ステップ 1. ESP-IDF をインストールする**

Espressif の最新のクロスプラットフォームインストールツール、**ESP-IDF Installation Manager** を使用します。

1.  **ESP-IDF をダウンロードする**：[ESP-IDF Installation Manager のダウンロードページ](https://dl.espressif.cn/dl/eim/)にアクセスし、**Offline Installer** タブを選択して **Windows** 版を選び、**Download** をクリックして `.zst` ファイルと `.exe` ファイルの両方を取得します。

    :::warning 最初にハードウェアリビジョンを確認してください
    V1.0 と V2.0 では**異なる ESP-IDF バージョンと別々のファームウェアビルド**が必要であり、ファームウェアに互換性はありません。SDK を選択する前に、SN ラベルまたは `esptool chip_id` でリビジョンを確認してください。
    :::

    - **V1.0**：ESP-IDF **v5.4.2+**（V1.0 に推奨）。
    - **V2.0**：対応する **esptool** とともに、サポートされている ESP-IDF バージョン（**v5.5.3+** または **v6.0+**）を使用してください。V1.0 と V2.0 には、それぞれ検証済みの別々のファームウェアビルドを使用してください。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" style={{width:600, height:'auto'}}/></div>

2.  **アーカイブからインストール**：インストーラー（`eim-gui-windows-x64.exe`）を実行し、**Install from archive** を選択します（オフラインパッケージは自動的に検出されます）。インストール先を選択し（デフォルトを推奨。中国語の文字やスペースは避けてください）、**Start Installation** をクリックします。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" style={{width:800, height:'auto'}}/></div>
3.  **インストールの完了**：終了したら、**Install Driver** をクリックしてセットアップを完了します。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" style={{width:800, height:'auto'}}/></div>

**ステップ 2. Visual Studio Code と ESP-IDF 拡張機能をインストールする**

1.  [Visual Studio Code](https://code.visualstudio.com/) をダウンロードしてインストールします。
    *   インストール中に **"Add 'Open with Code' action to Windows Explorer file context menu"** にチェックを入れると、プロジェクトフォルダーをすばやく開けるため、おすすめです。
2.  VS Code を開き、サイドバーの **Extensions** アイコンをクリックするか、`Ctrl + Shift + X` を押して拡張機能ビューを開きます。
3.  検索ボックスに `ESP-IDF` と入力し、**ESP-IDF** 拡張機能を見つけて **Install** をクリックします。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" style={{width:600, height:'auto'}}/></div>

### ファームウェアリポジトリを取得する
GitHub から公式の reTerminal D1001 リポジトリをダウンロードします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>こちらをクリックしてダウンロード</button></p>
</a>
</div>

### デモファームウェアをビルドして書き込む

:::warning
ビルドする前に、ハードウェアのリビジョン（V1.0 または V2.0）を確認してください。リビジョンに対応するビルド設定と ESP-IDF のバージョンを使用してください。V2.0 のハードウェアに V1.0 のファームウェアを書き込んだり、その逆を行ったりしないでください。
:::

1.  **プロジェクトを開く**：VS Code でクローンした `reTerminal-D1001` フォルダーを開きます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" style={{width:600, height:'auto'}}/></div>

    :::tip
    必ずプロジェクト内の `examples/factory_firmware` ディレクトリを開いてください。ルートディレクトリを開くと、コンパイルに失敗する場合があります。
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" style={{width:800, height:'auto'}}/></div>
2.  **ターゲットチップを設定する**：
    *   VS Code の画面下部にあるステータスバーで、ターゲットチップとして `esp32p4` を選択します。
    *   または、ターミナルで `idf.py set-target esp32p4` を実行します。
3.  **書き込みモードを選択する**：
    *   書き込む前に、正しい書き込みモードを選択します。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" style={{width:800, height:'auto'}}/></div>
4.  **ビルド、書き込み、モニター**：
    *   USB Type-C でデバイスをコンピューターに接続します。
    *   VS Code のステータスバーにある **"Flash"（炎のアイコン）** ボタンをクリックすると、ビルド、書き込み、モニターの起動を一度に実行できます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" style={{width:800, height:'auto'}}/></div>

### デモ機能を体験する
ファームウェアの書き込みが正常に完了すると、デバイスは自動的に再起動します。デバイスは次のように操作できます：

*   **電源と画面の操作**：緑色のボタンを 3 秒以上長押しすると電源が入ります。ボタンを短く押すと画面が消灯し、もう一度短く押すと画面が点灯します。
*   **滑らかな UI 操作**：滑らかなスライド遷移やアプリケーションの起動アニメーションを体験できます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/UI.gif" style={{width:300, height:'auto'}}/></div>
*   **カメラプレビュー**：カメラアプリを開くと、リアルタイムの映像を確認できます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/10.jpg" style={{width:300, height:'auto'}}/></div>
*   **センサーデモ**：デバイスを回転させて画面の自動回転を確認したり、その他のセンサーデータを確認したりできます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/sensor.gif" style={{width:300, height:'auto'}}/></div>


## リソース

*   **ハードウェア資料**：
    *   [reTerminal D1001 メインボード V1.0 回路図・PCB ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH&PCB_260715.zip)
    *   [ reTerminal D1001 回路図（PDF） ](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_260715.pdf)
    *   [外観全体の 3D モデル STP ファイル](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/D1001_asm.stp)
*   **データシート**：
    *   [ESP32-P4NRW32 データシート](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/Espressif_ESP32-P4NRW32_Datasheet.pdf)
    *   [ESP32-C6 データシート](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/esp32-c6_datasheet_en.pdf)
    *   [ディスプレイのデータシート（GJX080C13-31BY）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/GangJingXin_GJX080C13-31BY_Datasheet.pdf.pdf)
    *   [IMU センサーのデータシート（LSM6DS3TR）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ST_LSM6DS3TR_Datasheet.pdf)
    *   [カメラモジュールのデータシート（SC2356）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
