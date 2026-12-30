---
description: "ESP32-P4（32 MB PSRAM/Flash）とESP32-C6 SDIO Wi-Fi 6/BLEを搭載したreTerminal D1001マルチメディア端末。8インチ800x1280 MIPI-DSIタッチスクリーン、SC2356カメラ、ES8311/ES7210オーディオを搭載。"
title: reTerminal D1001の入門ガイド
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.webp
slug: /getting_started_with_reterminal_d1001
sku: 100058144
sidebar_position: 2
last_update:
  date: 12/29/2026
  author: Nemo
createdAt: '2026-03-06'
updatedAt: '2026-12-29'
url: https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal D1001の入門ガイド

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1-reTeriminal-D1001.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div><br />

:::note ハードウェアリビジョンV2.0
新たに出荷されるreTerminal D1001には、ESP32-P4の実装を**ESP32-P4NRW32X（チップリビジョンv3.2）**に更新し、**BQ27220バッテリー残量計**を追加したハードウェアリビジョンV2.0が採用されています。ESP32-C6ワイヤレスプラットフォーム、8インチタッチディスプレイ、カメラ、オーディオ構成に変更はありません。V1.0とV2.0のファームウェアには**互換性がありません**。ビルドまたは書き込みの前にハードウェアリビジョンを確認してください。詳しくは、[ハードウェアリビジョンの確認](#ハードウェアリビジョンの確認-v10-と-v20)、[ハードウェアリビジョンV2.0](#ハードウェアリビジョン-v20)、[バッテリー残量計（V2.0）](#バッテリー残量計-v20)を参照してください。
:::

## 製品紹介

### 概要
reTerminal D1001は、Espressifの最新高性能チップ**ESP32-P4**を搭載したインテリジェントな大画面インタラクション端末です。高性能なグラフィック表示、動画処理、音声対話を必要とするAIoTアプリケーション向けに設計されており、ESP32-P4の強力な400MHzデュアルコアRISC-Vプロセッサと豊富なマルチメディア周辺機器インターフェースを活用して、複雑なエッジコンピューティングやマルチメディアのタスクを容易に処理します。

### 主な特長
*   **豊かなインターフェースを実現する強力な処理性能**：32 MB PSRAMを備えた32ビットRISC-VデュアルコアプロセッサESP32-P4を搭載し、グラフィックを多用するインターフェース、滑らかなリアルタイム操作、さまざまなエッジアプリケーションに必要な性能を提供します。
*   **統合されたワイヤレス接続**：オンボードのESP32-C6により、Wi-Fi 6、Bluetooth 5（LE）、802.15.4（Zigbee/Thread/Matter）に対応したワイヤレス通信が可能です。メインプロセッサはSDIOインターフェースを介して接続サブシステムと通信し、接続デバイスやIoTアプリケーションに信頼性の高いワイヤレスネットワークを提供します。
*   **現場で使えるセルラー通信拡張**：USB 2.0信号に対応したmPCIeスロットを内蔵し、4G LTEにシームレスに接続できるため、遠隔地でも信頼性の高いネットワークを利用できます。安定したワイヤレス通信が不可欠な現場への導入、遠隔監視、常時接続のエッジアプリケーションに最適です。
*   **豊富なHMIに対応する8インチタッチディスプレイ**：MIPI-DSIで駆動し、縦向きと横向きの両方に対応する8インチ800 × 1280静電容量式LCDディスプレイにより、洗練されたダッシュボード、スマートコントロールパネル、その他のUI重視の組み込みデバイスを構築できます。
*   **ビジョン開発向けカメラインターフェース**：SC2356センサーを搭載したMIPI-CSIカメラを備え、最大1600 × 1200、30 fpsに対応しているため、開封後すぐに画像撮影、ライブプレビュー、組み込みビジョン開発を始められます。
*   **音声・オーディオ機能**：デュアルマイクと内蔵スピーカーにより、音声入力、集音、再生が可能です。ES7210オーディオADCによるエコーキャンセルに対応し、AIアシスタントや音声対応アプリケーションでより明瞭な音声を収録できます。

### ハードウェア仕様

| カテゴリ | 項目 | 説明 |
| :--- | :--- | :--- |
| **基本** | プロセッサ | ESP32-P4NRW32X（V2.0、チップリビジョンv3.2）/ ESP32-P4NRW32（V1.0）、いずれも32 MB PSRAM搭載 |
| | ワイヤレスSoC | ESP32-C6 |
| | ストレージ | 32MB QSPIフラッシュ、Micro SDカード対応 |
| **ディスプレイ** | サイズ | 8インチ |
| | 解像度 | 800×1280 |
| | 輝度（cd/㎡） | 250 |
| | 最適視野角（時計方向） | 全方向 |
| | インターフェース | MIPI-DSI |
| | ドライバーIC | 9365DA-H3 |
| | タッチ方式 | 静電容量式タッチ |
| | タッチIC | GSL3670 |
| | 画面の向き | 縦向き・横向きの回転に対応 |
| **カメラ** | センサー | SC2356 |
| | 有効画素アレイサイズ | 1608×1208 |
| | 最大フレームレート | (1600*1200)30fps 10bit |
| | インターフェース | MIPI-CSI |
| **オーディオ** | マイク | デュアルマイク |
| | スピーカー | 2W@8Ω NS4150B |
| | オーディオIC | コーデック：ES8311 <br /> オーディオADC：ES7210 |
| **ワイヤレス通信** | Wi-Fi | Wi-Fi 6 (2.4GHz) |
| | BLE | Bluetooth 5 (LE) |
| | セルラー通信 | 4G用Mini-PCIe（オプション） |
| | アンテナ | オンボードアンテナおよび外部アンテナ |
| **電源** | バッテリー | 2500mAh |
| | バッテリー監視 | スイッチ式ADCのVBAT分圧回路（V1.0）/ 10 mΩシャント抵抗とNTCを備えたBQ27220残量計（V2.0） |
| | 電源入力 | USB Type-C 5V |
| **その他** | RTC | PCF8563T（タイマー割り込みによるウェイクアップに対応） |
| | モーションセンサー | LSM6DS3TR 6軸 |

### ハードウェアリビジョンの確認（V1.0とV2.0）

ハードウェアリビジョンV1.0とV2.0の**ファームウェアには互換性がありません**。ESP32-P4のチップリビジョン（v3.2）とバッテリー監視ハードウェアの両方が異なるため、リビジョンごとに個別のファームウェアビルド、設定、対応するESP-IDF/esptoolのバージョンが必要です。

**方法1 — デバイスのSNラベル**

デバイス背面のSNラベルを確認します。SNの形式は`100058144YYWWxxxxx`（SKU `100058144` + 年の下2桁 + 週の2桁）です。

- 例：`100058144264800003` → 年`26`（2026年）、第`48`週。
- **2026年第48週以降**（`YYWW >= 2648`、例：`2648`～`2653`、または`27xx`以降）= **V2.0**。
- **2026年第48週より前**（`YYWW < 2648`）= **V1.0**。

**方法2 — esptoolでESP32-P4のチップリビジョンを読み取る**

`esptool chip_id`（または`esptool.py --port <PORT> chip_id`）を実行し、表示されたESP32-P4のチップリビジョンを確認します：

- **チップリビジョンv3.2** = **V2.0**。
- それ以前のチップリビジョン = **V1.0**。

### ハードウェアリビジョンV2.0

ハードウェアリビジョンV2.0では、ESP32-P4の実装を**ESP32-P4NRW32X（チップリビジョンv3.2）**に更新し、バッテリー残量計への対応を追加しています。ESP32-C6FH4ワイヤレスプラットフォーム、ディスプレイ、カメラ、オーディオ構成は維持されています。

| 項目 | V2.0での変更 |
| :--- | :--- |
| メインプロセッサ | ESP32-P4NRW32X、チップリビジョンv3.2に更新。 |
| プロセッサ電源 | ローカルデカップリングを含め、Pin54（VDD_HP_1）とPin77（VDD_DCDCC）を変更。 |
| DC-DCフィードバック | フィードバック回路に部品を実装：R11/R12 = 499 kΩ、1%；C15 = 22 pF。 |
| バッテリー監視 | スイッチ式ADCのVBAT分圧回路をBQ27220残量計に置き換え。 |
| 電流検出 | 10 mΩシャント抵抗（R142）を追加。 |
| バッテリー温度 | 残量計のBIN入力に接続されたNCP15XH103F03RC NTCを追加。 |
| 残量計インターフェース | BQ27220のSDA/SCLを共有I²CバスのGPIO20/GPIO21に接続。 |
| カメラクロック | X5のフットプリントを更新。機能上の変更なし。 |
| 設計資料 | ブロック図、I²Cツリー、電源ツリーを更新。 |
| ファームウェアの互換性 | V1.0とV2.0のファームウェアには互換性がありません。個別にビルドし、対応するESP-IDF/esptoolのバージョンを使用してください。 |

**統合に関する注意：** 残量計は、オーディオコーデック、RTC、IMU、I/OエキスパンダーとメインI²Cバスを共有します。GPOUT信号はテストポイントTP28に配線されており、V2.0ではESP32-P4のGPIOに直接接続されていません。

### バッテリー残量計（V2.0）

- **残量計**：BQ27220（U4、BQ27220YZFR）。
- **電流検出**：10 mΩシャント抵抗R142。
- **バッテリー温度**：残量計のBIN入力に接続されたNCP15XH103F03RC NTC（R143）。
- **バスとピン**：残量計は**GPIO20（SDA）**と**GPIO21（SCL）**でメインI²Cバスに接続されます。同じバスにはES8311、ES7210、PCF8563、LSM6DS3TR-C、I/Oエキスパンダーも接続されているため、残量計専用のバスではありません。
- **割り込み**：GPOUTはテストポイントTP28にのみ配線されており、V2.0ではESP32-P4のGPIOに接続されていません。

:::note
残量計ドライバーの初期化、バッテリーパラメーターの設定、バッテリー残量低下時の警告やシャットダウン動作など、ファームウェア側の詳細はソフトウェアのリリースによって異なります。対応する動作については、ファームウェアリポジトリを参照してください。
:::

### ハードウェア概要
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/hardware.webp" style={{width:800, height:'auto'}}/></div>

### 用途
*   **スマートホームの中央ハブ**：照明、セキュリティ、ホームオートメーションシステムを管理するオールインワンHMIデバイス。
*   **ビデオインターホンシステム**：スマートエントリー、ドアベル、セキュリティアクセス向けのリアルタイム映像通信。
*   **対話型AIアシスタント**：直感的な視覚フィードバックと応答性の高い操作を提供する音声対応スマートディスプレイ。
*   **産業用データダッシュボード**：設備のリアルタイム追跡や商用データの可視化に対応する業務用監視端末。
*   **エッジビジョン端末**：画像撮影、スキャン、対話型小売キオスク向けのコンパクトなソリューション。


## ESP-IDFの入門ガイド

このセクションでは、開発環境のセットアップと工場出荷時のデモファームウェアの実行方法を説明します。ハードウェアリビジョンV1.0とV2.0の**ファームウェアには互換性がありません**。それぞれ異なるESP-IDFバージョン、ファームウェアブランチ、個別のビルドを使用します。まずハードウェアリビジョンを確認し（[ハードウェアリビジョンの確認](#ハードウェアリビジョンの確認-v10-と-v20)を参照）、該当するリビジョンのセクションに従ってください。

<div class="table-center">

| ハードウェアリビジョン | ESP32-P4チップリビジョン | ESP-IDFバージョン | ファームウェアブランチ | ビルド済みESP32-P4ファームウェア |
| :--- | :--- | :--- | :--- | :--- |
| V1.0 | v3.2より前 | v5.4.2+ | `main` | `firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin`（イメージの対象はv0.1～v1.99） |
| V2.0 | v3.2 | v6.1 | `feat/idf-v6.1` | 使用不可（イメージの対象はv0.1～v1.99のみ）— ソースからビルド |

</div>

### ESP-IDF Installation ManagerとVS Code拡張機能のインストール

この手順はV1.0とV2.0で共通です。上の表から、お使いのハードウェアリビジョンに対応するESP-IDFバージョンを選択してください。

**ステップ1. ESP-IDFのインストール**

Espressifの最新のクロスプラットフォームインストールツール、**ESP-IDF Installation Manager**を使用します。

1.  **ESP-IDF をダウンロード**：[ESP-IDF インストールマネージャーのダウンロードページ](https://dl.espressif.cn/dl/eim/)にアクセスし、**Offline Installer** タブを選択して **Windows** 版を選び、**Download** をクリックして `.zst` ファイルと `.exe` ファイルの両方を入手します。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/1.png" alt="ESP-IDF Installation Manager download page" style={{width:600, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/2.png" alt="ESP-IDF Installation Manager offline installer download" style={{width:600, height:'auto'}}/></div>

2.  **アーカイブからインストール**：インストーラー（`eim-gui-windows-x64.exe`）を実行し、**Install from Archive** を選択します（オフラインパッケージは自動的に検出されます）。インストール先のパスを選択し（デフォルトを推奨。中国語の文字やスペースは避けてください）、**Start Installation** をクリックします。

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/3.png" alt="Select Install from Archive in the installer" style={{width:800, height:'auto'}}/></div>
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/4.png" alt="Choose the installation path and start installation" style={{width:800, height:'auto'}}/></div>
3.  **インストールを完了**：終了したら、**Install Driver** をクリックしてセットアップを完了します。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/0_5.png" alt="Install the driver after ESP-IDF installation" style={{width:800, height:'auto'}}/></div>

**ステップ 2. Visual Studio Code と ESP-IDF 拡張機能をインストール**

1.  [Visual Studio Code](https://code.visualstudio.com/) をダウンロードしてインストールします。
    *   インストール中に **"Add 'Open with Code' action to Windows Explorer file context menu"** にチェックを入れると、プロジェクトフォルダーをすばやく開けるため、おすすめです。
2.  VS Code を開き、サイドバーの **Extensions** アイコンをクリックするか、`Ctrl + Shift + X` を押して拡張機能ビューを開きます。
3.  検索ボックスに `ESP-IDF` と入力し、**ESP-IDF** 拡張機能を見つけて **Install** をクリックします。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/5.png" alt="Install the ESP-IDF extension in VS Code" style={{width:600, height:'auto'}}/></div>

### V1.0 ハードウェア（ESP-IDF v5.4.2）

#### V1.0：ファームウェアリポジトリを取得

GitHub から公式の reTerminal D1001 リポジトリをダウンロードします。V1.0 ハードウェアでは、ESP-IDF **v5.4.2 以降**と **`main`** ブランチを使用します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6.png" alt="Download the reTerminal-D1001 repository" style={{width:800, height:'auto'}}/></div>

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>こちらをクリックしてダウンロード</button></p>
</a>
</div>

:::note
`main` ブランチには、ビルド済みの ESP32-P4 工場出荷時ファームウェアバイナリ [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/main/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) も含まれています（イメージヘッダー：ESP32-P4 チップリビジョン v0.1～v1.99、パーティションテーブル：`0x8000`）。以下の手順では、ファームウェアをソースからビルドします。
:::

#### V1.0：デモファームウェアのビルドと書き込み

1.  **プロジェクトを開く**：VS Code でクローンした `reTerminal-D1001` フォルダーを開きます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    必ずプロジェクト内の `examples/factory_firmware` ディレクトリを開いてください。ルートディレクトリを開くと、コンパイルに失敗する場合があります。
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **ターゲットチップを設定**：
    *   VS Code の画面下部にあるステータスバーで、ターゲットチップとして `esp32p4` を選択します。
    *   または、ターミナルで `idf.py set-target esp32p4` を実行します。
3.  **書き込みモードを選択**：
    *   書き込む前に、正しい書き込みモードを選択します。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **ビルド、書き込み、モニター**：
    *   USB Type-C でデバイスをコンピューターに接続します。
    *   VS Code のステータスバーにある **"Flash"（炎のアイコン）** ボタンをクリックすると、ビルド、書き込み、モニターの起動を一度に実行できます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

### V2.0 ハードウェア（ESP-IDF v6.1）

:::warning
V2.0 ハードウェア（ESP32-P4 チップリビジョン v3.2）では、ESP-IDF **v6.1** と **`feat/idf-v6.1`** ブランチを使用してください。V2.0 ハードウェアに V1.0 ファームウェアを書き込まないでください。
:::

#### V2.0：ファームウェアリポジトリを取得

[main ブランチ](https://github.com/Seeed-Studio/reTerminal-D1001/tree/main)（README：ESP-IDF `v5.4.2`）には、ESP32-P4 リビジョン 3.x のサポートが含まれていません。V2.0 ハードウェアでは、**[feat/idf-v6.1 ブランチ](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1)** をチェックアウトし（`main` より 38 コミット進んでおり、ESP32-P4 リビジョン 3.x のサポートが含まれ、より大きなリビジョン 3.x のブートローダーに対応するためパーティションテーブルが `0x9000` に移動されています）、[examples/factory_firmware](https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1/examples/factory_firmware) をソースからビルドします。

:::note
両方のブランチに存在するビルド済みの [firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin](https://github.com/Seeed-Studio/reTerminal-D1001/blob/feat/idf-v6.1/firmware/reTerminal_D1001_esp32p4_factory_firmware_2025_12_17_01.bin) は同じファイルであり、そのイメージヘッダーは ESP32-P4 チップリビジョン **v0.1～v1.99** のみを対象としています（パーティションテーブル：`0x8000`）。このファイルは **V2.0（チップリビジョン v3.2）** ハードウェアでは使用できません。
:::

<div align="center">
<a href="https://github.com/Seeed-Studio/reTerminal-D1001/tree/feat/idf-v6.1" target="_blank">
<p style={{textAlign: 'center'}}><button type="button" className="download" style={{backgroundColor: '#00A418', borderRadius: '8px', border: 'none', color: '#fff', padding: '12px 24px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', margin: '4px 2px', cursor: 'pointer'}}>こちらをクリックしてダウンロード</button></p>
</a>
</div>

#### V2.0：デモファームウェアのビルドと書き込み

<Tabs>
<TabItem value="gui" label="VS Code / ESP-IDF 拡張機能" default>

1.  **プロジェクトを開く**：VS Code でクローンした `reTerminal-D1001` フォルダー（`feat/idf-v6.1` ブランチ）を開きます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/7.png" alt="Open the reTerminal-D1001 folder in VS Code" style={{width:600, height:'auto'}}/></div>

    :::tip
    必ずプロジェクト内の `examples/factory_firmware` ディレクトリを開いてください。ルートディレクトリを開くと、コンパイルに失敗する場合があります。
    :::

    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/8.png" alt="Select the examples/factory_firmware folder" style={{width:800, height:'auto'}}/></div>
2.  **ターゲットチップを設定**：
    *   VS Code の画面下部にあるステータスバーで、ターゲットチップとして `esp32p4` を選択します。
    *   または、ターミナルで `idf.py set-target esp32p4` を実行します。
3.  **書き込みモードを選択**：
    *   書き込む前に、正しい書き込みモードを選択します。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/uart.jpg" alt="ESP-IDF flashing mode selection in VS Code" style={{width:800, height:'auto'}}/></div>
4.  **ビルド、書き込み、モニター**：
    *   USB Type-C でデバイスをコンピューターに接続します。
    *   VS Code のステータスバーにある **"Flash"（炎のアイコン）** ボタンをクリックすると、ビルド、書き込み、モニターの起動を一度に実行できます。
    <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/9.jpg" alt="ESP-IDF Flash button in the VS Code status bar" style={{width:800, height:'auto'}}/></div>

</TabItem>
<TabItem value="cli" label="CLI">

**ステップ 1.** `esp32p4` 用の ESP-IDF v6.1 ツールチェーンをインストールし、新しいターミナルを開くたびに環境をエクスポートします：

```powershell
<IDF_PATH>\install.ps1 esp32p4
<IDF_PATH>\export.ps1
```

:::tip
GitHub からのツールチェーンのダウンロードが中断された場合は、代わりに Espressif のミラー（`https://dl.espressif.cn`）から `riscv32-esp-elf` アーカイブをダウンロードしてください。
:::

**ステップ 2.** `feat/idf-v6.1` ブランチをクローンし、工場出荷時ファームウェアのサンプルに移動します：

```powershell
git clone -b feat/idf-v6.1 https://github.com/Seeed-Studio/reTerminal-D1001.git
cd reTerminal-D1001\examples\factory_firmware
```

**ステップ 3.** ターゲットを設定してビルドします：

```powershell
idf.py set-target esp32p4
idf.py build
```

ビルドが `ninja: fatal: CreateProcess: The parameter is incorrect. (is the command line too long?)` というエラーで失敗した場合は、レスポンスファイルを使用するように再設定して、もう一度ビルドします：

```powershell
idf.py -DCMAKE_NINJA_FORCE_RESPONSE_FILE=ON reconfigure
idf.py build
```

ビルドが `Unable to parse section info file` または `Expected 'In archive'` というエラーで断続的に失敗する場合は、`idf.py build` をもう一度実行します。

**ステップ 4.** 接続されたボードが検出され、想定されるチップリビジョンが表示されることを確認します：

```powershell
python -m esptool --port <PORT> flash-id
```

V2.0 ハードウェアでは `ESP32-P4 (revision v3.2)` と表示されます。

**ステップ 5.** `build` フォルダー内のビルド出力を書き込みます：

```powershell
cd build
python -m esptool --chip esp32p4 --port <PORT> -b 460800 --before default_reset --after hard_reset write-flash --flash-mode dio --flash-size 16MB --flash-freq 80m "@flash_args"
```

:::note
Windows PowerShell 5.1 では、`@flash_args` を引用符で囲んだままにしてください。引用符がないと、PowerShell はこれをスプラット変数として扱います。
:::

`build` フォルダー内の `flash_args` ファイルには、イメージとオフセットが記載されています：

<div class="table-center">

| ファイル | フラッシュオフセット | 説明 |
| :--- | :--- | :--- |
| `bootloader/bootloader.bin` | `0x2000` | 第2段階ブートローダー |
| `partition_table/partition-table.bin` | `0x9000` | パーティションテーブル |
| `esp_brookesia_demo.bin` | `0x10000` | 工場出荷時のデモアプリケーション |
| `storage.bin` | `0x910000` | 4 MB の SPIFFS ストレージパーティション |

</div>

- USB-Serial/JTAG 経由では、`--before default_reset` によって自動的にダウンロードモードに入るため、BOOT ボタンの操作や電源の入れ直しは不要です。
- このコマンドは、上記の4つの領域のみを消去して書き換えます。フラッシュ全体は消去せず（`--erase-all` は使用しません）、ESP32-C6 コプロセッサーのファームウェアも更新しません。
- 460800 ボーでの書き込みには約1～2分かかります。

**ステップ 6.** ボードがリセットされたら、115200 ボーでシリアルターミナルを開き、起動ログを確認します。

</TabItem>
</Tabs>

#### V2.0：期待される出力

```text title="Expected serial output"
I (3703) ESP32_P4_EV: Install JD9365 LCD control panel
I (3725) ESP32_P4_EV: LCD panel hw reset
I (3860) jd9365_8: LCD ID: 93 65 04
I (4410) ESP32_P4_EV: Display initialized
I (5452) gsl3670: load fw success
I (5563) main: Touch input poll and display refresh set to 10 ms
I (5563) ESP32_P4_EV: Setting RGB led: r, 0%
```

V2.0 ハードウェアでは、以下の起動時の警告が確認されていますが、起動には影響しません：

- `ledc: GPIO 14/22/36/23 is not usable, maybe conflict with others`
- `jd9365_8: swap_xy is not supported` / `jd9365_8: mirror is not supported`
- `gsl3670: startup_chip failed read 0xb0 = 5a,5a,5a,5a`（その後に `gsl3670: load fw success` が表示されます）

### デモ機能を体験する
ファームウェアの書き込みが正常に完了すると、デバイスは自動的に再起動します。以下のようにデバイスを操作できます：

*   **電源と画面の操作**：緑色のボタンを3秒以上長押しすると電源が入ります。ボタンを短く押すと画面が消灯し、もう一度短く押すと画面が復帰します。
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
    *   [外観全体の3Dモデル STP ファイル](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/D1001_asm.stp)
*   **データシート**：
    *   [ESP32-P4NRW32 データシート](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/Espressif_ESP32-P4NRW32_Datasheet.pdf)
    *   [ESP32-C6 データシート](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/esp32-c6_datasheet_en.pdf)
    *   [ディスプレイのデータシート（GJX080C13-31BY）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/GangJingXin_GJX080C13-31BY_Datasheet.pdf.pdf)
    *   [IMU センサーのデータシート（LSM6DS3TR）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ST_LSM6DS3TR_Datasheet.pdf)
    *   [カメラモジュールのデータシート（SC2356）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
