---
description: SenseCAP Indicator を Muse アプリの AI アシスタントである Muse に接続します。Muse ファームウェアを書き込み、デバイスを紐付け、テキストでチャットし、Muse に 4 インチ画面への描画や内蔵センサーの読み取りをさせます。
title: Muse 向け SenseCAP Indicator
keywords:
  - SenseCAP Indicator
  - Muse
  - muse.ai
  - AI アシスタント
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.webp
slug: /sensecap_indicator_for_muse
sidebar_position: 10
last_update:
  date: 12/04/2026
  author: Clair
createdAt: '2026-12-04'
url: https://wiki.seeedstudio.com/ja/sensecap_indicator_for_muse/
---

# Muse 向け SenseCAP Indicator

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_muse_scene.jpg" alt="The SenseCAP Indicator running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) は、Muse アプリの AI アシスタントです。オープンソースの [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) を使うと、SenseCAP Indicator が **Muse ガジェット**になります。Wi-Fi に接続して Muse と通信し、アプリで**普段の言葉でチャットする**だけですべてを操作できます。この組み合わせでできることを紹介します：

- **4 インチ、480×480 のカラー画面に表示** — これが主な機能です。Muse は天気カード、卓上フォトフレーム用の写真、メモやチェックリスト、カウントダウンなど、リクエストに合った画面をデザインして送信します。画面の更新には数秒かかるため、**ライブ動画ではなく、ゆっくりとしたスライドショー**をイメージしてください。各画面は Muse が送信した静止画像です。
- **テキストでチャット** — Indicator にはマイクもスピーカーもないため、アプリで入力します。回答はアプリとデバイスの画面の両方に表示されます。
- **室内の空気を測定（D1S / D1Pro）** — Muse は内蔵の CO₂ および tVOC センサーと Grove AHT20 の温湿度を読み取り、現在の数値を回答します。D1 と D1L にはセンサーがありません。
- **ホームネットワークを監視** — ファームウェアが LAN をスキャンし、Muse がオンラインの機器を知らせます。
- **標準のデバイスではできなかったことを実行** — SDK を使って独自のファームウェアコマンドを追加でき、Muse はそれらを内蔵コマンドと同じように使用します。

このページでは、全体の手順を説明します：

- **すべてのユーザー向け** — ウェブ書き込みツールで Muse ファームウェアを書き込み、Muse アプリでデバイスを紐付けて、チャットを始めます。
- **開発者向け** — Muse Gadget エコシステムの 3 つのリポジトリ、SDK の AGENTS.md を使って AI コーディングエージェントに指示する方法、そして一文でファームウェアにポモドーロタイマーを追加する実践例を紹介します。

## 前提条件

- SenseCAP Indicator（D1、D1S、D1Pro、D1L）— 空気センサー機能には D1S または D1Pro が必要です
- USB Type-C データケーブル
- muse.ai アカウントでログインした Muse アプリ
- 2.4 GHz Wi-Fi ネットワーク（二次認証が必要な企業ネットワークには対応していません）

## ステップ 1：トークンを取得してファームウェアを書き込む

すべての Muse ガジェットは、ペアリングに**SDK トークン**が必要です。トークンは以下の書き込み手順でウェブ書き込みツールから USB 経由でデバイスに送信され、アップデート後もデバイスに保持されます。まずトークンを取得します：

1. [gadgets.muse.ai](https://gadgets.muse.ai) に muse.ai アカウントでログインし、**SDK tokens**（[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)）を開きます。利用規約のチェックボックスをオンにして、**Generate token** をクリックします。無料で取得できます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. 生成された `mgst_…` トークンを**コピー**して保管します（後で **Your tokens** から再度コピーすることもできます）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

次に、[ウェブ書き込みツール](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)で Muse ファームウェアを書き込みます：

3. Chrome または Edge でウェブ書き込みツールを開き、**SDK token** 欄に **SDK トークンを貼り付け**ます。ボード一覧から **Seeed Studio SenseCAP Indicator** を選び、**Connect & install** をクリックします。名前に **USB-SERIAL CH340** を含むポートを選択してください（Windows では `COMx`、Linux/WSL では `/dev/ttyUSB*`。Indicator が表示するもう一方の USB デバイスは RP2040 センサーコアであり、書き込みポートではありません）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_01_connect.png" alt="Web flasher: pick the SenseCAP Indicator and Connect & install" width="500"/></p></a>
</div>

4. ポップアップで **Install Muse Gadget (Seeed Studio SenseCAP Indicator)** をクリックします：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_02_install.png" alt="Install Muse Gadget (Seeed Studio SenseCAP Indicator)" width="500"/></p></a>
</div>

5. インストーラーから**デバイスの消去**を求められます。**Erase device** にチェックを入れて **Next** をクリックし、**Install** で確定します。Watcher とは異なり、Indicator には Muse ファームウェアによって上書きされる工場出荷時のペアリングデータがないため、安全に消去できます。（後で Seeed の標準ファームウェアに戻すには、[Flash Download Tool](https://wiki.seeedstudio.com/ja/SenseCAP_Indicator_How_To_Flash_The_Default_Firmware) で書き戻してください。）

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_03_erase.png" alt="Erase device: tick and Next" width="450"/></p>
</div>

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_04_confirm.png" alt="Confirm Installation: click Install" width="450"/></p>
</div>

6. 書き込みには**約 2 分**かかります。タブを前面に表示したままにしてください。**Done** と表示されると、トークンが送信された状態で Indicator が再起動し、Muse が起動します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.png" alt="Done: the web flasher finishes" width="400"/></p></a>
</div>

デバイス側の動作：Indicator が再起動し、そのまま Muse が起動します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_06_installed.gif" alt="The Indicator reboots into Muse" width="400"/></p></a>
</div>

## ステップ 2：Muse アプリでデバイスを紐付ける

1. Muse アプリで **Settings > Devices > Developer mode** を開き、**Add Device**（**+** アイコン）を選択します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. 一覧から `MuseGadget-Disp-XXXXXX` を選択し（Indicator の画面にも同じ名前が表示されます）、指示が表示されたら Indicator で確認します。**ケース上部のボタンを押してください**。ペアリング中は画面が点滅します：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_08_pair_button.gif" alt="Pairing on the Indicator: the screen flashes while waiting for the button" width="400"/></p>
</div>

3. アプリで Wi-Fi ネットワークを選択し、パスワードを入力します。Indicator に Muse のマスコットが表示され、アプリの一覧で **Active** と表示されれば完了です：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_07_pair_ready.jpg" alt="Paired: the Indicator shows the Muse mascot" width="500"/></p>
</div>

## ステップ 3：Muse とチャットする

Muse アプリで入力すると、回答がアプリと Indicator の画面の両方に表示されます。天気について尋ね、Muse に画面へ表示させてみましょう：

> 最近のロサンゼルスの天気はどうですか？SenseCAP Indicator に表示してください。

Muse はアプリに回答を書き込み、自ら 480×480 ディスプレイ用の天気カードをデザインします。直近数日と今後 1 週間の天気が、情報源と時刻付きで表示されます：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_09_chat_app.jpg" alt="Muse answers in the app and says the card is on the Indicator" width="300"/></p>
</div>
<div class="get_one_now_container" align="center">

    <p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_10_weather_card.jpg" alt="The weather card Muse designed, shown on the Indicator" width="500"/></p>
</div>

覚えておきたいのは、**普段の言葉で尋ねると、Muse がデバイスの使い方を判断する**という仕組みです。テキストでの回答、画面への描画、センサーの読み取りなど、リクエストに合った方法を選びます。

**D1S と D1Pro** の Indicator には空気センサーも内蔵されています（CO₂ と tVOC。温湿度は同梱の Grove AHT20 で測定するため、接続してください）。Muse は `sensors.read` ですべてを一度に読み取り、現在の数値を回答します。「今、この部屋の CO₂ 濃度はどのくらい？」と尋ねてみましょう。

## 開発者向け：独自の Muse アプリケーションを構築する

上記の手順では、ビルド済みのファームウェアを書き込み、Muse アプリでチャットしてデバイスを操作しました。このセクションでは、さらに一歩進んで、**ファームウェアに独自の機能を追加し、Muse に使わせる**方法を紹介します。作業の大部分は AI コーディングエージェントが行います。

### 3 つのリポジトリ

Muse Gadget エコシステムは 3 つのリポジトリで構成されています。まず、自分がどのリポジトリで作業しているかを把握することが重要です：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — アップストリーム。Meta の公式オープンソース SDK です。ボードを Muse ガジェットに変えるコアファームウェア（Wi-Fi、BLE ペアリング、Muse との暗号化セッション、コマンドフレームワーク、画面 UI）を提供します。Meta がサポートするボードのみを収録しており、直接扱うことはほとんどありません。汎用的なボード非依存の修正はここに取り込まれます。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed のコピーであり、**クローンしてビルドするリポジトリ**です。アップストリーム SDK に Seeed のデバイスサポートを追加したもので、SenseCAP Watcher、reTerminal E1001/E1002/Sticky、SenseCAP Indicator、XIAO ディスプレイのボード設定、ウェブ書き込みツール、このプロジェクトの日常的なドキュメントが含まれます。このセクションの作業はすべて、このリポジトリのチェックアウト内で行います。

**自分のフォーク** — Seeed リポジトリを GitHub 上に公開コピーしたもので、プロジェクトのコードを置く場所です。そこから作成したブランチで開発し、デバイスサポート、ボード非依存の機能、修正など、広く役立つものを作ったら、プルリクエストとして Seeed リポジトリに還元します。[Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) に参加する場合（SDK の[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)を参照）も、同じフォークを CodeCraft Hub に公開します。

### コーディングエージェントに作業を任せる

この SDK はそのために作られています。ルートの [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) は、リポジトリ全体を機械可読な形で案内する文書です。ビルドコマンド、ボードの識別、コードの配置先、非同期コマンドのパターン、テストの規約、トークンの安全な取り扱いが記載されています。すべてを自分で読む代わりに、コーディングエージェントに渡して、その作業をレビューします。

ここでは 2 種類の AI が異なる役割を担うため、区別しておくことが重要です。

- **Muse** — Muse アプリ内の AI アシスタントです。クラウドで動作し、接続時にデバイスが公開するコマンドを読み取り、エンドユーザーのために呼び出します。Muse をプログラミングしたり、ファームウェアに「ユーザーが X と言ったら」と記述したりする必要はありません。
- **コーディングエージェント** — Claude Code、Codex、GLM Coding など、ターミナルで実行するエージェントです。AGENTS.md を読み、SDK 内を調べ、機能を実装し、ビルドして書き込みます。あなたが指示を出すのはこちらです。

あなたの役割は「すべてのファイルを把握する」ことから、**指示を出してレビューする**ことに変わります。手順は 4 つです。

**1. SDK をクローンし、その中でエージェントを起動します。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. デバイスを伝えます。** 一文で十分です。エージェントは AGENTS.md を読み、セットアップ全体を自分で実行します。**ESP-IDF v6.0.1**（動作する唯一のバージョン）をインストールし、接続されたボードを識別し、SDK トークンを尋ねて、ファームウェアを書き込みます。

> AGENTS.md を読んでください。SenseCAP Indicator を持っています。ビルド環境をセットアップし、デバイスにファームウェアを書き込んでください。大容量のダウンロードや書き込みの前には確認してください。

**3. 接続が機能することを確認します。** Indicator は SDK のシリアルツールに対応しています。エージェントに実行を依頼するか、`esp32/` から自分で実行します。

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. 手順ではなく、プロジェクトを説明します。** [アプリケーション開発ガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)を参考に、やりたいことを平易な言葉で伝えます。

> SenseCAP Indicator のファームウェアにポモドーロタイマーを追加してください。分数を受け取り、ディスプレイにカウントダウンを表示し、終了時に Muse に通知する `pomodoro.start` コマンドと、`pomodoro.stop` を追加します。AGENTS.md の規約に従い、非同期タスク、Kconfig による有効化制御、ホストテストを使用してください。

エージェントは関連ドキュメントを読み、適切な場所にコードを書き、ビルドして、書き込み前に確認を求めます。あなたは承認し、作業を見守り、差分をレビューします。その後、実機でテストし、問題があればシリアルログをエージェントに貼り付けます。

### 例：ポモドーロアプリ

ここからが重要な部分です。**デバイスに、これまでできなかったことをさせます**。エージェントに一文の指示を与えたところ、Indicator 用の完全なポモドーロアプリケーションが完成しました。Muse が呼び出せる 2 つの新しいコマンド（`pomodoro.start` / `pomodoro.stop`）を備え、Indicator のディスプレイにカウントダウンを表示します。その全体像を見てみましょう。

**実行時の動作：**

```
Muse app: "Start a 1-minute pomodoro on my Indicator."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Indicator display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**変更の全工程。** 上記のステップ 4 の一文をエージェントに指示すると、残りはすべてエージェントが行いました。2 つのファイル（`main/pomodoro.h`、`main/pomodoro.c`）を作成し、3 か所に小さな変更を加え（コマンドを公開するための `noise_control.cpp`、コマンドを振り分けるための `app.c`、新しいファイルをコンパイルするための `CMakeLists.txt`）、ファームウェアをビルドしました。以下がエージェントの回答全文です。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_11_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**ビルド、書き込み、再ペアリング、動作確認** — エージェントが最後に示したコマンドと同じです。

```sh
tools/board.sh sensecap-indicator build
tools/board.sh sensecap-indicator flash
```

:::note
書き込み後に再ペアリングしてください。ファームウェアが変更されたため、Muse が `pomodoro.start` を認識するにはコマンドレジストリを再読み込みする必要があります。アプリでデバイスを削除し、再度追加してください。その後、次のように話しかけます。

> Indicator で 1 分間のポモドーロを開始して。
:::

期待される動作：Muse が開始を確認し、Indicator のディスプレイにカウントダウンが表示され、終了時に `Time is up!` と表示されます。また、Muse アプリに完了通知が届きます。この通知は SDK に組み込まれた機能ではなく、*あなたの*コードによって送信されます。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/muse/indicator_12_pomodoro.jpg" alt="The Indicator counting down a 1-minute pomodoro started from the app" width="450"/></p></a>
</div>

### 標準ファームウェアと自作ファームウェア：体験を設計するのは誰か？

ポモドーロアプリは、Muse とあなたのコードの役割の境界も示しています。**ウェブ書き込みツールの標準ファームウェア**を実行している Indicator にポモドーロの開始を頼むと、まったく異なる結果になります。そのデバイスのツールには `pomodoro.start` がないため、Muse は即興で対応します。標準ファームウェアが公開する汎用コマンドから適当なものを選び、画面に表示する内容を自分で設計します。これが標準の体験です。**Muse が設計を担当する**ため、結果は毎回異なります。

SDK を変更すると、役割が変わります。あなたの `pomodoro.start` は、専用に作られたツールを Muse に提供します。カウントダウン UI は固定され、決定的で再現可能です。この部分は*あなた*が設計しました。一方、Muse は得意な部分、つまりコマンドを**いつ**呼び出すかの判断と、ユーザーへの回答の言い回しを引き続き担当します。デバイスは*できること*を公開し、AI は*いつ*実行するかを決めます。Muse 自体をプログラミングするのではなく、より優れたツールを提供するのです。

これが SDK を変更する価値です。画面レイアウト、センサーループ、リレーのロジックなど、確実に動作させたい創造的な要素はすべてファームウェアに組み込み、知能を活用できる部分は Muse が担当します。ポモドーロのロジックをリレー、センサーの定期読み取り、ロボットアームに置き換えても、それ以外は変わりません。

### 次にコードを配置する場所

これが一連の流れです。思いつくあらゆる機能について、同じ流れを繰り返せます。やりたいことをエージェントに伝えてください。次の表（[AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) より）は、変更の種類ごとの配置先をエージェントとあなたに示します。

| やりたいこと | 実装方法 |
|---|---|
| Muse にセンサーを読み取らせる | `sensors.read` の読み取り値 |
| Muse に何かを切り替えたり起動させたりする | 新しいコマンド（例：`relay.set`） |
| Muse に画面上で何かを表示させる | `display.draw_url` / 新しい画面コマンド |
| 画面 UI を変更する | `components/muse/` の変更 |
| Muse にネットワーク上のデバイスを制御させる | スキル：Markdown ファイル 1 つ、ファームウェアの変更は不要 |
| Raspberry Pi で同じことを行う | Linux SDK |

必要に応じて参照できる詳細資料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（コマンドの追加、テスト）、[esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md)（Indicator のセンサーチェーン、ディスプレイドライバーの詳細）、[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（CodeCraft Hub への公開）。Seeed リポジトリでは、デバイスサポートやボード非依存の機能に関するプルリクエストを歓迎しています。先ほど使用したエージェントは、その準備にも最適なツールです。

## リソース

- **[Muse Gadget SDK リポジトリ](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — ソースコード、対応ボード、自分でビルドするための手順
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — ステップ 1 で使用したブラウザベースの書き込みツール
- **[SDK トークン](https://gadgets.muse.ai/settings/sdk-tokens)** — Muse SDK トークンの作成と管理
- **[Gadget SDK 利用規約](https://gadgets.muse.ai/sdk-terms)** — SDK の利用規約
- **[SenseCAP Indicator wiki](https://wiki.seeedstudio.com/ja/Sensor/SenseCAP/SenseCAP_Indicator/Get_started_with_SenseCAP_Indicator/)** — Indicator のメイン製品ページ

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
