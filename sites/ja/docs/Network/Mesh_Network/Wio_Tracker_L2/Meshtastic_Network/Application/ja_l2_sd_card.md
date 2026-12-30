---
description: Wio Tracker L2 シリーズ向けのSDカードチュートリアル。フォーマット、地図の生成、地図のインストールを含みます
title: 地図にSDカードを使用する
keywords:
  - Meshtastic
  - Wio Tracker L2
  - MUI
image: https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/L2First.png
slug: /l2_sd_card
sku: 100029766
sidebar_position: 1
last_update:
  date: 3/13/2026
  author: Michelle Huang
createdAt: '2025-06-17'
updatedAt: '2026-11-12'
url: https://wiki.seeedstudio.com/ja/l2_sd_card/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

オフライン地図を使用すると、**Wio Tracker L2** はインターネット接続なしで地図タイルをローカルに表示できます。遠隔地やネットワークの電波が届きにくい場所での使用に便利です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={600} height="auto" /></p>

## 前提条件

始める前に、以下のものを用意してください。

### ハードウェア

- Wio Tracker L2
- microSDカード（容量：**8 GB～32 GB**、ファイルシステム：**FAT32**）
- コンピューター
- microSDカードリーダー

### ソフトウェア

- Meshtasticファームウェア
- オフライン地図パッケージ

:::tip

デバイスにMUIがインストールされていない場合は、先にファームウェアのインストールを完了してください。

:::

## microSDカードの準備

### ステップ1. microSDカードをフォーマットする

[こちらをクリック](https://www.sdcard.org/downloads/formatter/)してフォーマッターをダウンロードします：

ソフトウェアをインストールした後：

1. microSDカードをカードリーダーに挿入します。
2. **SD Memory Card Formatter** を起動します。
3. microSDカードを選択します。
4. `Quick format` を選択します。
5. **Format** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardFormat.png" alt="pir" width={400} height="auto" /></p>

これで、カードにオフライン地図を保存する準備ができました。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FormatSucceed.png" alt="pir" width={400} height="auto" /></p>

:::warning

フォーマットすると、microSDカード上のすべてのデータが完全に削除されます。続行する前に、重要なファイルをバックアップしてください。

:::

### ステップ2. オフライン地図をダウンロードする

[Meshtastic地図パッケージ](https://github.com/meshtastic/device-ui/tree/master/maps)から1つ以上の地図スタイルを選び、対応するZIPファイルをダウンロードします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Downloadmap.png" alt="pir" width={400} height="auto" /></p>

### ステップ3. ZIPファイルを展開する

各ZIPファイルを**microSDカードのルート**に直接展開します。フォルダー構造はそのまま維持してください。各ZIPファイルには、小文字の `maps` フォルダーと、そのスタイル用のサブフォルダーが含まれています。

カードにすでに `maps` フォルダーがある場合は、すべてのスタイルが同じ階層に並ぶように内容を統合します。`maps` 内にZIPファイルを展開すると、余分な階層（`maps/maps/`）が作成され、MUIがスタイルを検出できなくなります。

### ステップ4. 地図フォルダーを確認する

ダウンロードした各スタイルが `maps` の直下にあることを確認します。例えば、`osm.zip` は `maps/openstreetmap/` に展開されます。フォルダー名は提供されたままにしてください。

4つのスタイルをすべてインストールした場合、カードのフォルダー構造は次のようになります。

```text
microSD/
└── maps/
    ├── atlas/
    ├── dark-matter-brown/
    ├── openstreetmap/
    └── positron/
```

microSDカードを安全に取り出し、Wio Tracker L2に挿入します。MUIで **Map** ボタンを長押しすると、利用可能なスタイルが表示されます。
