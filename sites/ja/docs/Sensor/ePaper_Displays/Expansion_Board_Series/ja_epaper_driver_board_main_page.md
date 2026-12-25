---
description: "Seeed Studio XIAO ePaper ドライバーボードの概要。ESP32-S3（EE02、EE03、EE04、EE05）、nRF52840 BLE（EN04、EN05）、24ピン/50ピン FPC ePaper ブレークアウトボードを比較します。"
title: ePaper ドライバーボードの概要
image: https://files.seeedstudio.com/wiki/Epaper/EE02/ee02head.webp
slug: /xiao_epaper_display_board_overview
sidebar_position: 1
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-12-19'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/ja/xiao_epaper_display_board_overview/
---

# ePaper Driver Board 概要

## はじめに

ePaper Driver Board シリーズは、多用途かつ低消費電力の ePaper アプリケーション向けに設計されています。これらのボードは、汎用の 24 ピンおよび 50 ピンディスプレイから、10.3 インチ（高速リフレッシュ）や 13.3 インチ（Spectra™ 6）といった大型の特殊ディスプレイまで、幅広い ePaper ディスプレイをサポートします。各ボードは、電源スイッチ付き JST 2.0mm バッテリーコネクタ、内蔵充電 IC、リセットボタン、3 つのユーザー設定可能ボタンなどの共通機能を備えています。多様なマイコン（例：XIAO ESP32-S3 Plus、XIAO nRF52840 Plus）を搭載し、一部のモデルは NFC 機能も備えているため、デジタルサイネージ、電子棚札、ポータブルダッシュボードなど、その他の省電力ディスプレイプロジェクトに最適です。

## XIAO ePaper Display Board EE02

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE02/1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/getting_started_with_ee02/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE02 Driver Board Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-ESP32-S3-EE02-p-6639.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

**EE02** は、**13.3 インチ**電子ペーパーディスプレイ専用に設計された高性能 E-ink スクリーンドライバーボードです。ESP32-S3 チップを搭載し、Wi-Fi と Bluetooth 接続をサポートすることで、ワイヤレスディスプレイアプリケーションに最適なソリューションとなります。

### 特長

- **高性能コントローラ**：ESP32-S3 を中心に構成されており、強力な処理能力とワイヤレス機能を提供します。
- **大型スクリーン専用**：13.3 インチ E-ink ディスプレイの駆動に特化して最適化されており、高い安定性と視認性を実現します。
- **ワイヤレス接続**：Wi-Fi および Bluetooth 5.0（LE）をサポートし、リモートでのデータ更新やクラウド連携を可能にします。
- **低消費電力**：省エネルギー設計により、バッテリー駆動のアプリケーションに適しています。
- **容易な統合**：SenseCraft Seeedash と互換性があり、ドラッグ＆ドロップによるインターフェース設計とリモート管理が可能です。
- **多彩なインターフェース**：電源／書き込み用の Type-C と、E-ink スクリーン用の標準コネクタを備えています。

## XIAO ePaper Display Board EE03

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE03/1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/getting_started_with_ee03/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE03 Driver Board Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=EE03" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

**XIAO ESP32-S3 Plus** を搭載した ePaper ドライバーボード EE03 は、**10.3 モノクロ ePaper ディスプレイ**をサポートします。JST 2.0 mm バッテリーコネクタ（電源スイッチ付き）、内蔵充電 IC を備え、1 つのリセットボタンと 3 つのユーザーボタンを搭載しています。デジタルフォトフレームやインフォメーションボードなど、低消費電力の ePaper プロジェクトに適しています。

### 特長

- **XIAO ESP32-S3 Plus 内蔵：** 対応する ePaper ディスプレイに接続するだけで、すぐに動作します。
- **10.3 インチモノクロ ePaper ディスプレイ専用サポート：** 10.3 インチ高速リフレッシュ ePaper ディスプレイ向けに特別設計されており、迅速なセットアップと安定した動作を実現します。
- **高速リフレッシュ対応：** 内蔵 T-CON タイミングコントロールにより、高速駆動を高精度に実現し、オンボードの SHT40 が波形補償のためのリアルタイム温度センシングを提供します。
- **スイッチ付き BAT コネクタ：** シンプルなバッテリー接続を提供し、スイッチを統合することで、効率的な電源管理と省エネを実現します。
- **ユーザーフレンドリーなボタン：** 1 つのリセットボタンと 3 つのユーザープログラマブルボタンを備え、プロジェクトの迅速な展開とカスタマイズ可能な機能に柔軟性を提供します。

## XIAO ePaper Display Board EE04

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE04/EE04_1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/epaper_ee04/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE04 Driver Board Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE04-p-6560.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

**XIAO ESP32-S3** Plus を搭載したディスプレイボード EE04 は、**24 ピン**および **50 ピン**の両方の ePaper ディスプレイをサポートします。JST 2.0 mm バッテリーコネクタ（電源スイッチ付き）、内蔵充電 IC を備え、1 つのリセットボタンと 3 つのユーザーボタンを搭載しています。デジタルサイネージ、電子ラベル、ポータブルインフォメーションボードなど、低消費電力の ePaper プロジェクトに適しています。

### 特長

- **XIAO ESP32-S3 Plus 搭載：** 対応する ePaper ディスプレイに接続するだけで、すぐに動作します。
- **多用途なディスプレイサポート：** 幅広い ePaper スクリーンと互換性があり、24 ピンおよび 50 ピンインターフェースの両方をサポートし、ジャンパキャップによる簡単な切り替えが可能です。
- **スイッチ付き BAT コネクタ：** シンプルなバッテリー接続を提供し、スイッチを統合することで、効率的な電源管理と省エネを実現します。
- **ユーザーフレンドリーなボタン：** 1 つのリセットボタンと 3 つのユーザープログラマブルボタンを備え、プロジェクトの迅速な展開とカスタマイズ可能な機能に柔軟性を提供します。

## XIAO ePaper Display Board EE05

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EE05/4.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/epaper_ee05/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EE05 Driver Board Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-EE05-p-6755.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

**XIAO ESP32-S3 Plus** を搭載したディスプレイボード EE05 は、幅広い **24 ピン** ePaper ディスプレイをサポートします。追加センサー接続用の拡張 IO ポート、ハードウェア電源スライドスイッチ付き JST 2.0 mm バッテリーコネクタ、内蔵充電 IC を備え、側面実装の 1 つのリセットボタンと 3 つのユーザーボタンを搭載しています。SenseCraft Seeedash によるノーコード UI 設計とデプロイに対応しており、デジタルサイネージ、電子ラベル、ポータブルインフォメーションボードなどの低消費電力スマートディスプレイアプリケーションに最適です。

### 特長

- **XIAO ESP32-S3 Plus 搭載：** 対応する ePaper ディスプレイに接続するだけで、すぐに動作します。
- **多用途なディスプレイサポート：** さまざまなプロジェクト要件に対応する、幅広い 24 ピン ePaper ディスプレイと互換性があります。
- **拡張 IO ポート：** 温湿度センサーなどの追加センサーを接続でき、機能拡張が可能です。
- **スイッチ付き BAT コネクタ：** シンプルなバッテリー接続を提供し、ハードウェアスライドスイッチを統合することで、効率的な電源管理と省エネを実現します。
- **SenseCraft Seeedash によるノーコード UI 設計とデプロイ：** AI 搭載ノーコードプラットフォームである SenseCraft Seeedash を使って、パーソナライズされたダッシュボードを簡単に設計・デプロイできます。シンプルなドラッグ＆ドロップ要素で UI を作成し、豊富なテンプレートから選択するか、AI に手伝ってもらうことも可能です。Web API からリアルタイムデータを接続し、数クリックで ePaper ディスプレイにデプロイできます。

## XIAO ePaper Display Board EN04

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EN04/EN04_1.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/epaper_EN04/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EN04 Driver Board Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-nRF52840-EN04-p-6589.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

**XIAO nRF52840** Plus を搭載したディスプレイボード EN04 は、**24 ピン**および **50 ピン**の両方の ePaper ディスプレイをサポートします。JST 2.0 mm バッテリーコネクタ（電源スイッチ付き）、内蔵充電 IC、NFC 機能を備え、1 つのリセットボタンと 3 つのユーザーボタンを搭載しています。デジタルサイネージ、電子ラベル、ポータブルインフォメーションボードなど、低消費電力の ePaper プロジェクトに適しています。

### 特長

- **XIAO nRF52840 Plus 搭載：** 対応する ePaper ディスプレイに接続するだけで、すぐに動作します。
- **多用途なディスプレイサポート：** 幅広い ePaper スクリーンと互換性があり、24 ピンおよび 50 ピンインターフェースの両方をサポートし、ジャンパキャップによる簡単な切り替えが可能です。
- **スイッチ付き BAT コネクタ：** シンプルなバッテリー接続を提供し、スイッチを統合することで、効率的な電源管理と省エネを実現します。
- **ユーザーフレンドリーなボタン：** 1 つのリセットボタンと 3 つのユーザープログラマブルボタンを備え、プロジェクトの迅速な展開とカスタマイズ可能な機能に柔軟性を提供します。

## XIAO ePaper Display Board EN05

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Epaper/EN05/3.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/epaper_en05/" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>EN05 Driver Board Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-ePaper-Display-Board-nRF52840-EN05-p-6756.html" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

**XIAO nRF52840 Plus** を搭載したディスプレイボード EN05 は、幅広い種類の **24ピン ePaper** ディスプレイをサポートします。拡張 IO ポートを備え、追加のセンサーを接続できるほか、ハードウェア電源スライドスイッチ付き JST 2.0 mm バッテリーコネクタ、内蔵充電 IC、NFC インターフェースを搭載し、リセットボタン 1 個とユーザーボタン 3 個（側面実装）が付属します。スマートネームバッジ、電子価格タグ、会議室サイネージ、携帯型情報ボードなど、超低消費電力の ePaper プロジェクトに最適です。

### 特長

- **XIAO nRF52840 Plus 搭載：** 対応する ePaper ディスプレイに接続するだけですぐに動作し、オンボードの NFC インターフェースにより、タップして設定、ペアリング、コンテンツ更新のトリガーが可能です。
- **多用途なディスプレイ対応：** さまざまなプロジェクト要件に対応する、幅広い 24ピン ePaper ディスプレイと互換性があります。
- **拡張 IO ポート：** 温湿度センサーなどの追加センサーを接続でき、機能を拡張できます。
- **スイッチ付き BAT コネクタ：** シンプルなバッテリー接続を提供し、ハードウェアスライドスイッチを統合することで、効率的な電源管理と省エネルギーを実現します。
- **さまざまなソフトウェアプラットフォームに対応：** Arduino、PlatformIO、ESPHome など、お好みの開発環境でコーディングでき、このドライバボードは両方のアプローチをサポートし、プロジェクトに最大限の柔軟性を提供します。

## アプリケーション

reTerminal E シリーズ ePaper ディスプレイは、複数の開発プラットフォームおよびフレームワークをサポートします：

- [EE04 Driver Board works with platformio](https://wiki.seeedstudio.com/ja/ee04_with_platformio/)

  EN04 を接続して PlatformIO で使い始める方法を説明します。

- [EE04 Driver Board works with ESPHome in Home Assistant](https://wiki.seeedstudio.com/ja/EE04_with_esphome_advanced/)

  EN04 を Home Assistant に接続し、ESPHome で YAML を用いて簡単なグラフを描画するシンプルなプログラムを書く方法を説明します。

- [EE04 Driver Board works with TRMNL](https://wiki.seeedstudio.com/ja/reterminal_e10xx_trmnl/)

  専用の TRMNL フレームワークを活用して、開発の簡素化と迅速なデプロイを実現します。（TRMNL は主に reTerminal E シリーズおよび XIAO 7.5" パネルを対象としており、EE04 を直接対象としているわけではありません — 互換ハードウェアについては統合ガイドを参照してください。）
