---
description: "reTerminal D1001（ESP32-P4 + ESP32-C6、8インチ 800x1280 MIPI-DSI タッチディスプレイ、カメラ、デュアルマイク音声機能）を中心とする reTerminal D シリーズのマルチメディア HMI 端末の概要。"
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

reTerminal D シリーズは、Seeed Studio の最新のインテリジェント端末シリーズです。E シリーズの成功を基盤に、D シリーズは業務用および産業用アプリケーション向けに、性能の向上と新しいディスプレイ技術を提供します。高性能な ESP32-P4 チップを搭載したこれらのデバイスは、豊かなグラフィックス、動画処理、多面的な操作を必要とする AIoT シナリオ向けに設計されています。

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

reTerminal D1001 は、ESP32-P4 デュアルコア RISC-V プロセッサーで駆動する、8インチの高解像度静電容量式タッチディスプレイを搭載しています。2MP カメラ、デュアルマイク、Wi-Fi 6 接続機能を統合しており、スマートホーム制御、産業用 HMI、エッジ AI アプリケーション向けの高性能かつ省電力な端末です。

:::note ハードウェアリビジョン V2.0
新たに出荷される reTerminal D1001 には**ハードウェアリビジョン V2.0** が採用されており、メインプロセッサーが **ESP32-P4NRW32X（チップリビジョン v3.2）**に更新され、10 mΩ シャントとバッテリー NTC を備えた **BQ27220 バッテリー残量計**が追加されています。ESP32-C6 無線プラットフォーム、8インチタッチディスプレイ、カメラ、音声アーキテクチャに変更はありません。V1.0 と V2.0 のファームウェアには**互換性がありません**。入門ガイドの[ハードウェアリビジョンの確認](https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001/#ハードウェアリビジョンの確認-v10-対-v20)と[ハードウェアリビジョン V2.0](https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001/#ハードウェアリビジョン-v20)を参照してください。
:::

### 主な特長

- **高い処理能力**：ESP32-P4 デュアルコア RISC-V プロセッサー（400MHz）。ESP32-P4NRW32X（V2.0、チップリビジョン v3.2）/ ESP32-P4NRW32（V1.0）のいずれも 32 MB PSRAM を搭載。
- **8インチタッチディスプレイ**：800×1280 の解像度、MIPI-DSI インターフェース、縦向き・横向き表示に対応。
- **統合された映像・音声機能**：2MP MIPI-CSI カメラ、デュアルマイク、内蔵スピーカー。
- **無線接続**：ESP32-C6 によるオンボード Wi-Fi 6（2.4GHz）および Bluetooth 5（LE）。
- **産業向け設計**：柔軟な拡張インターフェース（GPIO、I2C、UART）を備えた堅牢な筐体。
- **ハードウェアリビジョン V2.0**：BQ27220 バッテリー残量計を備えた ESP32-P4NRW32X（チップリビジョン v3.2）。専用の V2.0 ファームウェアビルドが必要です。

## アプリケーション

reTerminal D シリーズは複数の開発プラットフォームとフレームワークに対応し、プロジェクトに多用途な環境を提供します。

- [reTerminal D1001 入門ガイド](https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_d1001)

  ESP-IDF 開発環境のセットアップと工場出荷時のデモファームウェアの実行に関する包括的なガイドです。

## リソース

- [reTerminal D1001 メインボード V1.0 回路図・PCB](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/reTerminal_D1001_main_board_V1.0_SCH_&_PCB_251128.zip)
- [ESP32-P4 データシート](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ESP32P4-Datasheet-V0.4.pdf)
- [カメラモジュールのデータシート（SC2356）](https://files.seeedstudio.com/wiki/reTerminal_d10xx/res/ZD2481-D1001-V2.0_Datasheet.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできる限り快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
