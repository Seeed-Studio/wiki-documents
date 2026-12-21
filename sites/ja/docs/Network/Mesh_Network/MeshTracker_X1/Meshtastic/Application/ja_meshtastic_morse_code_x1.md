---
description: SenseCAP MeshTracker X1 に Meshtastic のモールス信号デモを書き込み、受信したテキストを短点と長点の音で聞く方法を学びます。
title: SenseCAP MeshTracker X1 で Meshtastic を使ってモールス信号を再生する
sidebar_label: モールス信号
keywords:
  - Meshtastic
  - MeshTracker X1
  - モールス信号
  - CW
  - LoRa メッシュ
  - ブザー
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/timing.png
slug: /meshtastic_morse_code_x1
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/18/2026
  author: Michelle Huang
createdAt: 2026-12-18T00:00:00.000Z
updatedAt: '2026-12-18'
url: https://wiki.seeedstudio.com/ja/meshtastic_morse_code_x1/
---

## 仕組み

通常の Meshtastic ノードから **OK** を送信します。CW RX デモを実行している SenseCAP MeshTracker X1 は、**O**（3回の長い音）を再生し、間を置いてから **K**（長音、短音、長音）を再生します。送信者は通常のテキストを入力します。カスタムファームウェアが必要なのは受信側の X1 だけです。

1. **テキストを送信します。** Meshtastic アプリは Bluetooth 経由で送信側にメッセージを渡します。ノードは LoRa 経由で Meshtastic パケットとして送信します。
2. **メッセージを読み取ります。** 受信側の X1 は宛先、ミュート設定、通知設定を確認します。対象となるテキストパケットについては、メッセージ本文のみを読み取ります。送信者名は追加しません。
3. **モールス信号を再生します。** nRF52840 は内蔵ブザーで 1,100 Hz の音を鳴らすようスケジュールします。ファームウェアは各音と無音を順番に処理するため、再生中もメッシュ通信の処理を続けられます。

ここでの CW は、X1 で生成される音を指します。無線ではデジタルパケットが送信されます。従来の連続波受信機では、無線から直接文字を聞き取ることはできません。

## 活用例

| 場面 | デモの使い方 |
| --- | --- |
| 登山道での安否確認 | `OK` や `WAIT` などの短いメッセージを決めておきます。スマートフォンをしまう前に、それぞれのリズムを覚えましょう。 |
| モールス信号の聞き取り練習 | パートナーに `E`、`T`、`S`、`EEE` を交互に送ってもらいます。文字内の短い間隔と文字間の長い間隔の違いを聞き取ります。 |
| 2台のノードを使ったデモ | 送信側のスマートフォンにテキストを表示し、観客に X1 の音を聞いてもらいます。受信側のスマートフォンを切断して繰り返し、端末上で再生されることを示します。 |

長い指示、座標、個人情報にはアプリを使用してください。ブザーの音は周囲の人にも聞こえます。メッセージが多い場合や長い場合は音声再生が省略されることがあるため、このデモを緊急警報に使用しないでください。

## 必要なもの

| 項目 | 役割 |
| --- | --- |
| **ノード A** · [SenseCAP MeshTracker X1](https://wiki.seeedstudio.com/ja/meshtracker_x1_intro/) | 内蔵ブザーと互換性のある nRF52840 S140 v7 UF2 ブートローダーを備えた受信機 |
| **ノード B** · 別の Meshtastic ノード | 標準の Meshtastic ファームウェアを実行する送信機 |
| コンピューターと USB-C データケーブル | A にデモをインストール |
| [Meshtastic アプリ](https://meshtastic.org/docs/software/) | 両方のノードを設定し、テストメッセージを送信します。スマートフォンが2台あると、送受信の両方を確認しやすくなります。 |

両方のノードで Meshtastic を実行する必要があります。MeshCore または TapTap のノードからこのデモに直接送信することはできません。

## 1. USB 経由で受信機に書き込む

このコミュニティデモは [Meshtastic 2.8.4、コミット 4a85983](https://github.com/meshtastic/firmware/tree/4a8598314d4abc541f21f5481d331ce0dbeedd4f) をベースにしています。受信から再生までの動作は X1 でテスト済みです。このビルドは **MeshTracker X1 専用**です。T1000-E やその他のボードには書き込まないでください。

:::caution
消去する前に、ノードの識別情報、チャネルキー、設定をバックアップしてください。消去すると保存済みの設定が削除されます。復旧用に標準の X1 ファームウェアのコピーを保管してください。[X1 入門ガイド](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/)に従い、USB DFU を使用してください。Seeed は X1 での OTA 更新を行わないよう警告しています。
:::

### DFU モードに入る

デバイスのボタンを押し続けながら、USB ケーブルで X1 をコンピューターに**素早く**接続します。白色 LED が点灯するまでボタンを押し続けます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshcore/MeshTrackerX1/lv_0_20260817162729.gif" alt="pir" width={300} height="auto" /></p>

DFU モードでは白色 LED が点灯したままになり、コンピューターに `X1` という名前のドライブが表示されます。
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1DriveMAC.png" alt="pir" width={300} height="auto" /></p>

ドライブが表示されない場合は、データ通信対応ケーブルを使って手順をやり直してください。または、[Meshtastic Web Flasher](https://flasher.meshtastic.org/) で X1 を選択し、**Enter DFU Mode** を使用してください。

### CW デモをインストールする

1. [X1-Meshtastic-CW-RX-v1.uf2](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-Meshtastic-CW-RX-v1.uf2) をダウンロードします。
2. そのファイルを **X1** ドライブにコピーします。
3. 転送が完了し、X1 が再起動するまで待ちます。ドライブが表示されなくなります。Meshtastic アプリで再接続します。以前の Bluetooth ペアリングで接続できない場合は、そのペアリングを削除して再度ペアリングしてください。

## 2. Meshtastic を設定する

### 無線とチャネルの設定を一致させる

両方のノードの電源を入れます。Meshtastic アプリで、使用場所で許可されている地域を選択します。モデムプリセット、周波数スロット、チャネル名、チャネルキーを一致させます。設定を保存し、再起動後は再接続します。可能であればプライベートなテストチャネルを使用してください。

### A でメッセージの音声通知を有効にする

**Settings → Module configuration → External Notification** を開き、外部通知とブザーを有効にします。以下のスクリーンショットは Android の画面です。項目名はアプリのバージョンによって異なる場合があります。

![External Notification が強調表示された Android の Settings と Module configuration](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/settings.png)

## 3. メッセージを送信して聞く

両方のスマートフォンで同じチャネルを開きます。**B** から各テスト文字列を別々のメッセージとして送信します。テキストが **A** に届いたことを確認し、ブザーの音を聞きます。各信号の再生が終わってから次のメッセージを送信してください。

| B から送信 | モールス信号 | A で聞こえる音 |
| --- | --- | --- |
| `E` | `.` | 1回の短音 |
| `T` | `-` | 1回の長音 |
| `S` | `...` | 短い間隔で続く3回の短音 |
| `EEE` | `. . .` | 長めの間隔を置いた3回の短音 |
| `OK` | `--- -.-` | 3回の長音に続き、長音、短音、長音 |
| `X1` | `-..- .----` | 文字に続いて数字 |

E、T、S、EEE、OK の合成された参考音声を聞く
<audio controls preload="none" src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/reference.wav"></audio>

## ファームウェアをカスタマイズする

Meshtastic にモールス信号の再生機能を追加するには、**受信側の通知ハンドラー**から始めます。Meshtastic はすでにデコード済みのテキストをこのハンドラーに渡しています。送信側、パケット形式、LoRa ドライバーを変更せずに、テキストを音に変換できます。

[X1 デモのソース](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/meshtastic/cw/X1-CW-Demo.zip)には `demo/X1-CW.patch` が含まれており、以下の4つのファイルすべてに対する変更が示されています。パスは `demo/mesh/` からの相対パスです。デモでは `MESH_TRACKER_X1` ガードを使用して、変更を X1 固有のものに限定しています。

### 1. 再生するメッセージを決める

`src/modules/ExternalNotificationModule.cpp` で `ExternalNotificationModule::handleReceived()` を探します。Meshtastic が通常メッセージの着信音を再生するかどうかを判断する箇所に分岐を追加します。

- ローカルから送信されたメッセージ、消音された通知、ミュートされた送信者やチャネル、およびユーザーのブザー設定に関する既存のチェックを維持します。
- 通常の `TEXT_MESSAGE_APP` パケットについては、このノード宛てのダイレクトメッセージと、現在のブザーモードで許可されているチャネルブロードキャストを受け付けます。ベル文字を含むメッセージは標準の通知処理に任せます。
- 対象となるテキストについては、ペイロードとそのバイト数をモールス信号エンコーダーに渡します。2つの音がブザーを取り合わないよう、そのメッセージの通常の着信音はスキップします。

```cpp
cwPlayer.start(p.payload.bytes, p.payload.size, isDmToUs, millis());
```

本文のみを渡すことで、送信者名が音声に含まれなくなります。エンコーダーはバイト列を直ちに読み取り、生成された信号列を保存するため、パケットハンドラーの処理が終了した後も再生を続けられます。

### 2. 音と無音の両方をエンコードする

`src/modules/X1Morse.h` を追加します。エンコーダーに2つの役割を持たせます。`lookup()` では小文字を正規化し、対応する各文字を短点と長点に対応付けます。`start()` では、文字や単語の区切りが聞き手に分かるように間隔を挿入します。

デモでは短点と長点を `.` と `-` として保存します。**内部信号列**の数字 `1`、`3`、`7` は、時間単位で測定した無音を表します。これらが送信されることはありません。

| 受信テキスト | 内部信号列 | 聞こえる音 |
| --- | --- | --- |
| `S` | `.1.1.` | 1単位の間隔を置いた3つの短点 |
| `EEE` | `.3.3.` | 3単位の間隔を置いた3つの独立した文字 |
| `E T` | `.7-` | 単語間の間隔で区切られた短点と長点 |

各区切りには1つの間隔を使用します。例えば、7単位の単語間隔は3単位の文字間隔に置き換わります。両方を加えると間隔が長くなりすぎます。

### 3. イベントを一度に1つずつ再生する

`src/modules/TextMessageModule.cpp` で共有の `X1Morse cwPlayer` を定義し、`x1MorseTick()` を実装します。プレーヤーは次のイベントとその開始時刻を追跡します。その時刻になると、1つのイベントを読み取り、継続時間を計算して、指定時間の音を鳴らすか無音で待機します。

```cpp
// e is the next event. left is the duration in milliseconds.
bool sound = e == '.' || e == '-';
left = cw.unit * (sound ? (e == '.' ? 1 : 3) : e - '0');
if (sound) tone(PIN_BUZZER, 1100, left);
cw.due = now + left;
```

`src/main.cpp` では、スケジューラーがスリープ可能な時間を計算した直後に、`loop()` からプレーヤーを呼び出します。

```cpp
long delayMsec = mainController.runOrDelay();
#ifdef MESH_TRACKER_X1
    extern long x1MorseTick(long);
    delayMsec = x1MorseTick(delayMsec);
#endif
```

プレーヤーは、スケジューラーの待機時間と次のモールス信号イベントまでの時間のうち、短い方を返します。これにより、音と音の間に無線やその他のタスクを実行できます。短点と長点のたびに `delay()` を呼び出すループでは、メッセージ全体の再生中にそれらのタスクが待たされます。

<details>
<summary>速度、音の高さ、文字セットを調整する</summary>

- **速度：** `X1Morse.h` の `unit` を `1200 / WPM` ミリ秒に設定します。10 WPM では短点は 120 ミリ秒、長点は 360 ミリ秒です。20 WPM にするには、`unit` を 60 に設定します。
- **音の高さ：** 800 Hz の音にするには、`x1MorseTick()` 内の `tone()` の第2引数を `1100` から `800` に変更します。継続時間と X1 のブザーピンは変更しないでください。
- **文字：** 疑問符に対応するには、`lookup()` の先頭に `if (c == '?') return "..--..";` を追加します。エンコーダーは間隔を自動的に挿入します。この対応付けがない場合、デモは疑問符を単語の区切りとして扱います。

</details>

## リファレンスとトラブルシューティング

<details>
<summary>国際モールス信号の早見表</summary>

| 文字 | 符号 | 文字 | 符号 | 数字 | 符号 |
| --- | --- | --- | --- | --- | --- |
| A | `.-` | N | `-.` | 0 | `-----` |
| B | `-...` | O | `---` | 1 | `.----` |
| C | `-.-.` | P | `.--.` | 2 | `..---` |
| D | `-..` | Q | `--.-` | 3 | `...--` |
| E | `.` | R | `.-.` | 4 | `....-` |
| F | `..-.` | S | `...` | 5 | `.....` |
| G | `--.` | T | `-` | 6 | `-....` |
| H | `....` | U | `..-` | 7 | `--...` |
| I | `..` | V | `...-` | 8 | `---..` |
| J | `.---` | W | `.--` | 9 | `----.` |
| K | `-.-` | X | `-..-` |  |  |
| L | `.-..` | Y | `-.--` |  |  |
| M | `--` | Z | `--..` |  |  |

</details>
