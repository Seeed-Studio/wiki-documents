---
description: "reTerminal D1001（ESP32-P4 + ESP32-C6、8インチ800x1280 MIPI-DSIタッチディスプレイ、カメラ、デュアルマイク音声機能）を中心とするreTerminal D シリーズのマルチメディアHMI端末の概要。"
title: reTerminal D シリーズ
image: https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.webp
slug: /reterminal_d10xx_main_page
sidebar_position: 1
last_update:
  date: 03/06/2026
  author: Jackson.Li
createdAt: '2026-03-06'
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/reterminal_d10xx_main_page/
---

# reTerminal D シリーズの概要

## はじめに

reTerminal D シリーズは、Seeed Studioの最新のインテリジェント端末シリーズです。E シリーズの成功を基盤に、D シリーズは業務用および産業用アプリケーション向けに、性能の向上と新しいディスプレイ技術を提供します。高性能なESP32-P4チップを搭載し、豊かなグラフィックス、動画処理、多面的なインタラクションを必要とするAIoTシナリオ向けに設計されています。

## reTerminal D1001

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reTerminal_d10xx/6-reTeriminal-D1001.jpg" style={{width:700, height:'auto'}}/></div><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
  <a class="get_one_now_item" href="https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"3"}>reTerminal D1001 Wiki</font></span></strong>
  </a>
  <a class="get_one_now_item" href="https://www.seeedstudio.com/catalogsearch/result/?q=D1001" target="_blank" rel="noopener noreferrer">
    <strong><span><font color={'FFFFFF'} size={"4"}>今すぐ入手</font></span></strong>
  </a>
</div><br />

reTerminal D1001は、ESP32-P4デュアルコアRISC-Vプロセッサーで駆動する8インチの高解像度静電容量式タッチディスプレイを搭載しています。2MPカメラ、デュアルマイク、Wi-Fi 6接続機能を統合し、スマートホーム制御、産業用HMI、エッジAIアプリケーション向けの高性能かつ省電力な端末です。

:::note ハードウェアリビジョンV2.0
新たに出荷されるreTerminal D1001には**ハードウェアリビジョンV2.0**が採用されており、メインプロセッサーが**ESP32-P4NRW32X（チップリビジョンv3.2）**に更新され、10 mΩシャントとバッテリーNTCを備えた**BQ27220バッテリー残量計**が追加されています。ESP32-C6ワイヤレスプラットフォーム、8インチタッチディスプレイ、カメラ、音声アーキテクチャに変更はありません。V1.0とV2.0のファームウェアには**互換性がありません**。入門ガイドの[ハードウェアリビジョンの確認](https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001/#ハードウェアリビジョンの確認-v10-対-v20)と[ハードウェアリビジョンV2.0](https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001/#ハードウェアリビジョン-v20)を参照してください。
:::

### 主な特長

- **高い処理性能**：ESP32-P4デュアルコアRISC-Vプロセッサー（400MHz）。ESP32-P4NRW32X（V2.0、チップリビジョンv3.2）/ ESP32-P4NRW32（V1.0）のいずれも32 MBのPSRAMを搭載。
- **8インチタッチディスプレイ**：800×1280の解像度、MIPI-DSIインターフェース、縦向き・横向き表示に対応。
- **統合された映像・音声機能**：2MP MIPI-CSIカメラ、デュアルマイク、内蔵スピーカー。
- **ワイヤレス接続**：ESP32-C6によるオンボードWi-Fi 6（2.4GHz）およびBluetooth 5（LE）。
- **産業向け設計**：柔軟な拡張インターフェース（GPIO、I2C、UART）を備えた堅牢な筐体。
- **ハードウェアリビジョンV2.0**：BQ27220バッテリー残量計を備えたESP32-P4NRW32X（チップリビジョンv3.2）。専用のV2.0ファームウェアビルドが必要です。

## アプリケーション

reTerminal D シリーズは複数の開発プラットフォームとフレームワークに対応し、プロジェクトに多用途な環境を提供します。

- [reTerminal D1001入門ガイド](https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001)

  ESP-IDF開発環境のセットアップと工場出荷時のデモファームウェアの実行に関する包括的なガイドです。

## リソース

- [reTerminal D1001メインボードV1.0回路図・PCB](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH_&_PCB_251128.zip)
- [ESP32-P4データシート](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ESP32P4-Datasheet-V0.4.pdf)
- [カメラモジュールデータシート（SC2356）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーションチャネルをご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
