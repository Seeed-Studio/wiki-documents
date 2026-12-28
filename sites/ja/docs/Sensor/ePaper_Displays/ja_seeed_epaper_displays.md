---
description: 統合型の reTerminal E シリーズ端末からドライバーボード、DIY キット、それらを動かすアプリケーションフレームワークまで、Seeed Studio の電子ペーパーディスプレイ製品構成を網羅的に紹介します。
title: Seeed 電子ペーパーディスプレイ
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png
slug: /seeed_epaper_displays
sidebar_position: 1
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-04-28'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/ja/seeed_epaper_displays/
---

# Seeed 電子ペーパーディスプレイ — 製品構成の概要

## はじめに

電子ペーパーは表示内容が変わるときにのみ電力を消費するため、デジタルサイネージ、スマートホームダッシュボード、電子棚札、会議室の案内板、フォトフレームなどの**常時表示型情報パネル**に最適なディスプレイ技術です。

Seeed Studio は、3 つの製品ラインを中心とした包括的な電子ペーパー製品群を提供しています：

1. **reTerminal E シリーズ** — 電源を入れるだけですぐに使える、完全統合型の電子ペーパー端末。
2. **ドライバー / 拡張ボード** — MCU と汎用または大画面の電子ペーパースクリーンを組み合わせて、独自の製品を構築できます。
3. **DIY キットとパネル単体** — メイカーコミュニティ向けに設計され、TRMNL や XIAO などの特定のプラットフォームに最適化されています。

3 つの製品ラインはすべて、SenseCraft Seeedash（ノーコード）、Home Assistant / ESPHome、TRMNL、Arduino / ESP-IDF / PlatformIO、Zephyr に加え、SquareLine Vision、EEZ Studio、Lopaka などのビジュアル UI ツールを含む**同じソフトウェアエコシステム**を共有しています。ハードウェアファミリーを選んでも、残りのツールチェーンは共通です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

## フォームファクターで選ぶ

どこから始めればよいかわからない場合は、次の選択表をご利用ください：

<div class="table-center">
  <table align="center">
    <tr>
      <th>やりたいこと</th>
      <th>おすすめの製品ライン</th>
      <th>理由</th>
    </tr>
    <tr>
      <td>はんだ付けや追加配線なしで、電子ペーパーダッシュボードを開封後すぐに起動したい</td>
      <td><a href="https://wiki.seeedstudio.com/ja/reterminal_e10xx_main_page" target="_blank" rel="noopener noreferrer"><strong>reTerminal E シリーズ →</strong></a></td>
      <td>バッテリー、筐体、温湿度センサー、ブザー、ボタン、Wi-Fi をすべて内蔵。SenseCraft Seeedash ファームウェアを搭載して出荷されます。</td>
    </tr>
    <tr>
      <td>既存の電子ペーパースクリーン（24 ピン、50 ピン、13.3 インチ、10.3 インチなど）を MCU とバッテリーに接続したい</td>
      <td><a href="https://wiki.seeedstudio.com/ja/xiao_epaper_display_board_overview" target="_blank" rel="noopener noreferrer"><strong>ドライバー / 拡張ボードシリーズ →</strong></a></td>
      <td>ドライバーボード（ESP32-S3 用の EE0x、nRF52840 用の EN0x）には、JST バッテリーコネクタ、充電 IC、リセットボタン、ユーザーボタンが搭載されています。</td>
    </tr>
    <tr>
      <td>メイカー向けの DIY キットで TRMNL 互換ダッシュボードを構築したい</td>
      <td><a href="https://wiki.seeedstudio.com/ja/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer"><strong>TRMNL 7.5" (OG) DIY Kit →</strong></a></td>
      <td>TRMNL プラットフォーム向けに事前調整済み。ESPHome と Arduino にも対応しています。</td>
    </tr>
    <tr>
      <td>7.5 インチの電子ペーパーパネルを Seeed Studio XIAO モジュールに直接接続したい</td>
      <td><a href="https://wiki.seeedstudio.com/ja/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer"><strong>XIAO 7.5" ePaper Panel →</strong></a></td>
      <td>パネル単体と、あらゆる XIAO ボードに接続できるブレークアウトボードの組み合わせ。設置面積を最小限に抑えられます。</td>
    </tr>
  </table>
</div>

## reTerminal E シリーズ — 統合型電子ペーパー端末

ESP32-S3 を搭載した 4 種類の端末は、同じ筐体ファミリー、ソフトウェアスタック、バッテリー設計を共有しています。画面サイズ、カラーかモノクロか、タッチ機能、バッテリー駆動時間が異なります。

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
      <th>reTerminal E1003</th>
      <th>reTerminal E1004</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/24.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/25.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/2-reTerminal-E1003-Epaper-Display.jpg" style={{width:240, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/2-reterminal-e1004-epaper-display.jpg" style={{width:240, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center"><strong>7.5 インチ モノクロ</strong><br/>4 階調グレースケール<br/>バッテリー駆動約 3 か月</td>
      <td align="center"><strong>7.3 インチ フルカラー</strong><br/>E Ink Spectra 6<br/>バッテリー駆動約 3 か月</td>
      <td align="center"><strong>10.3 インチ モノクロ</strong><br/>16 階調グレースケール + タッチ<br/>バッテリー駆動約 6 か月</td>
      <td align="center"><strong>13.3 インチ フルカラー</strong><br/>E Ink Spectra 6<br/>バッテリー駆動約 6 か月</td>
    </tr>
    <tr>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1001" target="_blank" rel="noopener noreferrer"><strong>E1001 Wiki →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1002" target="_blank" rel="noopener noreferrer"><strong>E1002 Wiki →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1003" target="_blank" rel="noopener noreferrer"><strong>E1003 Wiki →</strong></a></td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1004" target="_blank" rel="noopener noreferrer"><strong>E1004 Wiki →</strong></a></td>
    </tr>
  </table>
</div>

:::tip
仕様（解像度、更新時間、部分更新の対応状況、認証、メーカー希望小売価格など）の一覧比較と詳細なソフトウェア対応表については、専用の **[reTerminal E シリーズ概要](https://wiki.seeedstudio.com/ja/reterminal_e10xx_main_page)** をご覧ください。
:::

## ドライバー / 拡張ボードシリーズ — スクリーンを別途用意

24 ピン、50 ピン、10.3 インチ、または 13.3 インチの電子ペーパーパネルをすでにお持ちの場合や別途調達したい場合は、ドライバーボード製品群がバッテリー管理、ボタン、充電 IC、MCU を備えたキャリア回路を提供します。

### ESP32-S3 ドライバーボード（Wi-Fi / BLE、SenseCraft Seeedash）

<div class="table-center">
  <table align="center">
    <tr>
      <th>ボード</th>
      <th>対象スクリーン</th>
      <th>主な特長</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EE02</strong></td>
      <td align="center">13.3 インチ Spectra 6</td>
      <td>大画面カラー専用ドライバー。Wi-Fi + BLE 対応。デジタルサイネージに最適です。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_ee02" target="_blank" rel="noopener noreferrer">EE02 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE03</strong></td>
      <td align="center">10.3 インチ モノクロ（高速更新）</td>
      <td>T-CON タイミング機能を内蔵。波形補正用の SHT40 を搭載。XIAO ESP32-S3 Plus を採用。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_ee03" target="_blank" rel="noopener noreferrer">EE03 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE04</strong></td>
      <td align="center">24 ピン / 50 ピン汎用</td>
      <td>ジャンパーでピン配置を選択可能。市販の小型電子ペーパースクリーンの大半に対応します。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/epaper_ee04" target="_blank" rel="noopener noreferrer">EE04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EE05</strong></td>
      <td align="center">24 ピン汎用（最新）</td>
      <td>EE04 のレイアウトを刷新。同じ XIAO ESP32-S3 をベースに、最新のファームウェアに対応します。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/epaper_ee05" target="_blank" rel="noopener noreferrer">EE05 →</a></td>
    </tr>
  </table>
</div>

### nRF52840 ドライバーボード（BLE / NFC、超低消費電力）

<div class="table-center">
  <table align="center">
    <tr>
      <th>ボード</th>
      <th>対象スクリーン</th>
      <th>主な特長</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>EN04</strong></td>
      <td align="center">24 ピン / 50 ピン汎用</td>
      <td>Bluetooth LE + NFC 対応。XIAO nRF52840 Plus を採用。電子棚札やオフラインタグに最適です。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/epaper_EN04" target="_blank" rel="noopener noreferrer">EN04 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>EN05</strong></td>
      <td align="center">24 ピン汎用（最新）</td>
      <td>EN04 のレイアウトを刷新。同じ nRF52840 をベースに、最新のファームウェアに対応します。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/epaper_en05" target="_blank" rel="noopener noreferrer">EN05 →</a></td>
    </tr>
  </table>
</div>

### XIAO モジュール向けに設計されたボード

<div class="table-center">
  <table align="center">
    <tr>
      <th>ボード</th>
      <th>説明</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td align="center"><strong>XIAO eInk Expansion Board v2</strong></td>
      <td>あらゆる XIAO モジュールに接続するだけで使える拡張ボード。一般的な小型電子ペーパースクリーンに対応します。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/xiao_eink_expansion_board_v2" target="_blank" rel="noopener noreferrer">v2 →</a></td>
    </tr>
    <tr>
      <td align="center"><strong>XIAO ePaper Breakout Board</strong></td>
      <td>XIAO と電子ペーパーを接続する初代ブレークアウトボード。ドキュメントが充実しており、OpenEpaperLink（OEPL）に対応しています。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/XIAO-eInk-Expansion-Board" target="_blank" rel="noopener noreferrer">ブレークアウトボード →</a></td>
    </tr>
  </table>
</div>

:::tip
各ボードの機能を一覧で比較できる **[電子ペーパードライバーボードの概要](https://wiki.seeedstudio.com/ja/xiao_epaper_display_board_overview)** もご覧いただけます。
:::

## DIY キットとパネル単体

すべてを自分で組み立てたいメイカー向けに、3 つの柔軟な選択肢があります：

<div class="table-center">
  <table align="center">
    <tr>
      <th>製品</th>
      <th>同梱物 / 製品の内容</th>
      <th>最適な用途</th>
      <th>Wiki</th>
    </tr>
    <tr>
      <td><strong>TRMNL 7.5" (OG) DIY キット</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_Gadget/TRMNL_Kit_Pic/head.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>7.5インチのモノクロ電子ペーパー + ESP32 ドライバーボード + アクリルスタンド。TRMNL クラウドプラットフォーム向けに調整済みで、ESPHome と Arduino も動作します。</td>
      <td>最小限の部品表コストで TRMNL スタイルのダッシュボードを最も手早く構築できます。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/trmnl_7inch5_diy_kit_main_page" target="_blank" rel="noopener noreferrer">TRMNL キット →</a></td>
    </tr>
    <tr>
      <td><strong>7.09インチ高解像度カラー電子ペーパー DIY キット</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/7_09_epaper_DIY_Kit/img/1.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>7.09インチ Spectra™ 6 の6色電子ペーパー（1200×1600、282 PPI）+ XIAO ePaper Display Board EE02（ESP32-S3）。筐体、3000mAh バッテリー、アンテナを組み立て済みで、SenseCraft Seeedash ファームウェアを書き込み済みの状態で出荷されます。</td>
      <td>コーディング不要で、すぐに使える高解像度カラーのダッシュボードやフォトフレーム。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/getting_started_with_7inch09_high_resolution_color_epaper_diy_kit" target="_blank" rel="noopener noreferrer">7.09インチキット →</a></td>
    </tr>
    <tr>
      <td><strong>XIAO 7.5インチ電子ペーパーパネル</strong><br/><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_075inch_epaper_panel/100.webp" style={{width:200, height:'auto'}}/></div></td>
      <td>XIAO モジュールのフットプリントに直接接続できる FPC コネクタを備えた、7.5インチの電子ペーパーパネル単体。</td>
      <td>すでに XIAO を持っていて画面を追加したい、コンパクトで低コストなプロジェクト向け。</td>
      <td align="center"><a href="https://wiki.seeedstudio.com/ja/xiao_075inch_epaper_panel" target="_blank" rel="noopener noreferrer">XIAO パネル →</a></td>
    </tr>
  </table>
</div>

## ソフトウェアエコシステムの概要

Seeed の電子ペーパー製品はすべて、同じソフトウェアエコシステムに対応しています。スキルレベルに合ったワークフローを選び、組み合わせて使用できます。

<div class="table-center">
  <table align="center">
    <tr>
      <th>ツール / プラットフォーム</th>
      <th>種類</th>
      <th>機能</th>
      <th>対応製品</th>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/sensecraft_hmi_overview" target="_blank" rel="noopener noreferrer"><strong>SenseCraft Seeedash</strong></a></td>
      <td align="center">ノーコード（クラウド）</td>
      <td>AI 生成、ギャラリー、キャンバス、RSS / ウェブコンテンツ、OTA デプロイ。reTerminal E シリーズの標準ファームウェア。</td>
      <td>reTerminal E1001 / E1002 / E1003 / E1004 · EE02 · EE03 · EE04 · EE05</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/epaper_work_with_esphome" target="_blank" rel="noopener noreferrer"><strong>ESPHome / Home Assistant</strong></a></td>
      <td align="center">YAML ベース</td>
      <td>Home Assistant とのネイティブ連携。YAML でダッシュボードを宣言的に構築できます。</td>
      <td>reTerminal E1001 / E1002 / E1004 · EE04 · TRMNL DIY キット · XIAO 7.5インチパネル</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/reterminal_e10xx_trmnl" target="_blank" rel="noopener noreferrer"><strong>TRMNL</strong></a></td>
      <td align="center">クラウドダッシュボード</td>
      <td>プラグインを利用したダッシュボード（カレンダー、ニュース、天気、金融、カスタムデータ）。</td>
      <td>reTerminal E1001 · E1002（モノクロモード）· TRMNL 7.5インチ DIY キット · XIAO 7.5インチパネル</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_arduino" target="_blank" rel="noopener noreferrer"><strong>Arduino / PlatformIO / ESP-IDF</strong></a></td>
      <td align="center">コード（C/C++）</td>
      <td>プログラムによる完全な制御：GPIO、センサー、ネットワーク、カスタム描画。</td>
      <td>すべての ESP32-S3 製品（E1001–E1004、EE02–EE05、TRMNL キット、XIAO パネル）</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/epaper_work_with_zephyr" target="_blank" rel="noopener noreferrer"><strong>Zephyr RTOS</strong></a></td>
      <td align="center">RTOS</td>
      <td>west、デバイスツリー、カーネルサービス、ドライバー、書き込み、デバッグを使用する、公式 Zephyr のボードワークフロー。</td>
      <td>reTerminal E1001 / E1002 / E1003</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_squareline_vision" target="_blank" rel="noopener noreferrer"><strong>SquareLine Vision</strong></a></td>
      <td align="center">ビジュアル UI デザイン</td>
      <td>ブラウザで LVGL UI をドラッグ＆ドロップで作成し、コンパイル可能なコードをエクスポートします。</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_eezstudio" target="_blank" rel="noopener noreferrer"><strong>EEZ Studio</strong></a></td>
      <td align="center">ビジュアル UI デザイン</td>
      <td>HMI 画面を視覚的に設計し、Arduino IDE からデプロイします。</td>
      <td>reTerminal E1001 / E1002 · EE04</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_lopaka" target="_blank" rel="noopener noreferrer"><strong>Lopaka</strong></a></td>
      <td align="center">ビジュアル UI デザイン</td>
      <td>モノクロおよびカラー電子ペーパーのレイアウト用コードをエクスポートできるウェブベースの描画ツール。</td>
      <td>reTerminal E1001 / E1002</td>
    </tr>
    <tr>
      <td><a href="https://wiki.seeedstudio.com/ja/EN04_opendisplay" target="_blank" rel="noopener noreferrer"><strong>OpenEPaperLink / OpenDisplay</strong></a></td>
      <td align="center">オープンソースファームウェア（BLE）</td>
      <td>BLE で動作するオープンソースの電子ペーパーファームウェア。OpenDisplay は EN04 に標準対応し、OEPL Config Builder は Breakout Board + XIAO nRF52840 を使った DIY 構成に対応します。</td>
      <td>EN04 · XIAO ePaper Breakout Board</td>
    </tr>
  </table>
</div>

## アプリケーションチュートリアル一覧

以下の各チュートリアルでは、それぞれのプラットフォームの使い方を最初から最後まで説明します。

### スマートホームとダッシュボードのフレームワーク

- [ESPHome を使う](https://wiki.seeedstudio.com/ja/epaper_work_with_esphome) — メインリファレンス：書き込み方法、汎用 YAML のひな形、Home Assistant との連携。製品別 cookbooks：[reTerminal E（基本）](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_esphome)、[reTerminal E（応用）](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_esphome_advanced)、[EE04](https://wiki.seeedstudio.com/ja/EE04_with_esphome_advanced)、[XIAO 7.5インチパネル](https://wiki.seeedstudio.com/ja/xiao_075inch_epaper_panel_esphome)、[TRMNL DIY キット](https://wiki.seeedstudio.com/ja/ogdiy_kit_works_with_esphome)。
- [TRMNL を使う](https://wiki.seeedstudio.com/ja/reterminal_e10xx_trmnl) — TRMNL クラウドプラットフォームを通じて E-Ink ダッシュボードをデプロイします。reTerminal E1001/E1002、TRMNL DIY キット、XIAO 7.5インチ電子ペーパーパネルを1つの記事で扱っています。タブでハードウェアを選択してください。

### ノーコード / ビジュアル UI デザインツール

- [SenseCraft Seeedash を使う](https://wiki.seeedstudio.com/ja/EE04_with_hmi) — Seeed のノーコードビジュアルインターフェースプラットフォーム。reTerminal E シリーズと EE0x ドライバーボードに対応しています。
- [SquareLine Vision を使う](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_squareline_vision)
- [EEZ Studio を使う](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_eezstudio) — reTerminal E シリーズと EE04 をまとめた LVGL ワークフロー。
- [Lopaka を使う](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_lopaka)

### コードベースの開発

- [Arduino を使う](https://wiki.seeedstudio.com/ja/epaper_work_with_arduino) — メインリファレンス：IDE のセットアップ、`Seeed_GFX` ライブラリ、`driver.h` の生成。製品別 cookbooks：reTerminal E シリーズ — [電子ペーパーディスプレイ](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_arduino)と[オンボード周辺機器](https://wiki.seeedstudio.com/ja/reterminal_e10xx_with_arduino_peripherals)、[TRMNL DIY キット](https://wiki.seeedstudio.com/ja/ogdiy_kit_works_with_arduino)、[XIAO 7.5インチパネル](https://wiki.seeedstudio.com/ja/xiao_075inch_epaper_panel_arduino)。
- [PlatformIO を使う](https://wiki.seeedstudio.com/ja/epaper_work_with_platformio) — メインリファレンス：VS Code のセットアップ、`platformio.ini` の設定、`Seeed_GFX` のセットアップ、製品別の PlatformIO 環境の選択。製品別 cookbook：[EE04 / EE0x PlatformIO](https://wiki.seeedstudio.com/ja/ee04_with_platformio)。
- [Zephyr を使う](https://wiki.seeedstudio.com/ja/epaper_work_with_zephyr) — reTerminal E1001、E1002、E1003 の Zephyr RTOS サポートに関する案内ページ。Zephyr の公式ボードドキュメントへのリンクとボードターゲットを掲載しています。

### オープンソース ESL / OEPL

- [OpenEPaperLink / OpenDisplay を使う](https://wiki.seeedstudio.com/ja/EN04_opendisplay) — EN04 BLE キットと ePaper Breakout Board + XIAO nRF52840 を使った DIY 構成を1つの記事で扱います。

## リソース

- [SenseCraft Seeedash ドキュメント](https://wiki.seeedstudio.com/ja/sensecraft_hmi_overview/)
- [ESP32-S3 データシート](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [XIAO シリーズの概要](https://wiki.seeedstudio.com/ja/xiao_topic_page/)
- [Seeed Studio 電子ペーパーカテゴリストア](https://www.seeedstudio.com/catalogsearch/result/?q=epaper)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。ご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
