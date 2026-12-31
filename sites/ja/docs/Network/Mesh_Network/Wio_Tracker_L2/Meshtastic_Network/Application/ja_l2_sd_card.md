---
description: Wio Tracker L2 シリーズ向けの SD カードチュートリアル。フォーマット、地図の生成、地図のインストールを含みます
title: 地図用に SD カードを使用する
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

オフライン地図を使用すると、**Wio Tracker L2** でインターネット接続なしに地図タイルをローカル表示できます。遠隔地やネットワークの電波が届きにくい場所での使用に便利です。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/OfflineMapL2.png" alt="pir" width={600} height="auto" /></p>

## 前提条件

始める前に、以下のものを準備してください。

### ハードウェア

- Wio Tracker L2
- microSD カード（容量：**8 GB～32 GB**、ファイルシステム：**FAT32**）
- コンピューター
- microSD カードリーダー

### ソフトウェア

- Meshtastic ファームウェア
- オフライン地図パッケージ

:::tip

デバイスに MUI がインストールされていない場合は、先にファームウェアのインストールを完了してください。

:::

## microSD カードを準備する

### ステップ 1. microSD カードをフォーマットする

[こちらをクリック](https://www.sdcard.org/downloads/formatter/)してフォーマッターをダウンロードします：

ソフトウェアをインストールした後：

1. microSD カードをカードリーダーに挿入します。
2. **SD Memory Card Formatter** を起動します。
3. microSD カードを選択します。
4. `Quick format` を選択します。
5. **Format** をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/SDCardFormat.png" alt="pir" width={400} height="auto" /></p>

これで、カードにオフライン地図を保存する準備ができました。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/FormatSucceed.png" alt="pir" width={400} height="auto" /></p>

:::warning

フォーマットすると、microSD カード上のすべてのデータが完全に削除されます。続行する前に、重要なファイルをバックアップしてください。

:::

### ステップ 2. オフライン地図をダウンロードする

地図をダウンロードする前に、Wio Tracker L2 の Meshtastic ファームウェアのバージョンを確認してください。

| ファームウェア | フォルダー内の PNG タイル | PNG タイルを含む PMTiles アーカイブ |
| --- | --- | --- |
| 2.8.1 | 対応 | PNG フォルダーを使用してください。L2 ユーザーから、PMTiles の読み込みに失敗したとの報告があります。 |
| 2.8.3 | 対応 | 対応 |

2.8.3 で **PMTiles** を使用する場合は、PNG ラスタータイルを含むアーカイブを使用してください。MUI は JPEG タイルやベクタータイルを表示できません。フォルダー名をアーカイブ名と一致させてください。例：`maps/OSM/OSM.pmtiles`。アーカイブをそのフォルダーに直接コピーし、ステップ 4 に進んでください。

**PNG フォルダー**を使用する場合は、[Meshtastic 地図パッケージ](https://github.com/meshtastic/device-ui/tree/master/maps)から 1 つ以上の地図スタイルを選び、対応する ZIP ファイルをダウンロードしてください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Wio_Tracker_L2/Downloadmap.png" alt="pir" width={400} height="auto" /></p>

### ステップ 3. ZIP ファイルを展開する

各 ZIP ファイルを **microSD カードのルート**に直接展開してください。フォルダー構造はそのまま維持してください。各 ZIP には、小文字の `maps` フォルダーと、そのスタイル用のサブフォルダーがすでに含まれています。

カードにすでに `maps` フォルダーがある場合は、すべてのスタイルが同じ階層に並ぶように内容を統合してください。`maps` 内で ZIP を展開すると、余分な階層（`maps/maps/`）が作成され、MUI がスタイルを検出できなくなります。

### ステップ 4. 地図フォルダーを確認する

ダウンロードした各スタイルが `maps` の直下にあることを確認してください。例えば、`osm.zip` は `maps/openstreetmap/` に展開されます。フォルダー名は提供されたままにしてください。

4 つのスタイルをすべてインストールした場合、カードのフォルダー構造は次のようになります。

```text
microSD/
└── maps/
    ├── atlas/
    ├── dark-matter-brown/
    ├── openstreetmap/
    └── positron/
```

microSD カードを安全に取り出し、Wio Tracker L2 に挿入します。MUI で **Map** ボタンを長押しすると、利用可能なスタイルが表示されます。
