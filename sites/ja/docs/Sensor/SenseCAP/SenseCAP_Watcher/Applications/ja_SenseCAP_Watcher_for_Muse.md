---
description: SenseCAP Watcher を Muse アプリの AI アシスタントである Muse に接続します。工場出荷時のデータをバックアップし、Muse ファームウェアを書き込み、デバイスを紐付けて、Watcher で Muse と音声で会話します。
title: Muse 向け SenseCAP Watcher
keywords:
  - SenseCAP
  - Watcher
  - Muse
  - muse.ai
  - AI 音声アシスタント
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.webp
slug: /sensecap_watcher_for_muse
sidebar_position: 9
last_update:
  date: 12/03/2026
  author: Clair
createdAt: '2026-12-03'
url: https://wiki.seeedstudio.com/ja/sensecap_watcher_for_muse/
updatedAt: '2026-12-03'
---

# Muse 向け SenseCAP Watcher

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_scene_ready.jpg" alt="The SenseCAP Watcher running Muse, Ready on screen" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) は、Muse アプリの AI アシスタントです。オープンソースの [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) を使うと、SenseCAP Watcher が **Muse ガジェット**になります。Wi-Fi に接続して Muse と通信するため、**音声で**会話できます。ホイールボタンを押したまま話すと、Muse の返答が丸いディスプレイに表示されます。SDK では独自のファームウェアコマンドも追加できるため、Muse は標準のデバイスではできなかったことも実行できます。詳しい手順は以下をご覧ください。

このページでは、全体の手順を説明します：

- **すべてのユーザー向け** — 工場出荷時のデータをバックアップし、ウェブ書き込みツールで Muse ファームウェアを書き込み、Muse アプリでデバイスを紐付けて、Muse との会話を始めます。
- **開発者向け** — Muse Gadget エコシステムの3つのリポジトリ、SDK の AGENTS.md を使って AI コーディングエージェント（Claude Code、Codex、GLM Coding など）に指示する方法、そして1文の指示でファームウェアにポモドーロタイマーを追加する実践例を紹介します。

:::caution
Muse ファームウェアを書き込むと、**Watcher の工場出荷時のデータ**（SenseCraft APP が使用する識別情報）が上書きされます。まずバックアップし（ステップ1で示す1つのコマンドで実行できます）、ファイルを保管してください。このファイルがあれば、いつでも標準ファームウェアに戻せます。
:::

## 前提条件

- SenseCAP Watcher
- USB Type-C データケーブル
- muse.ai アカウントでログイン済みの Muse アプリ
- 2.4 GHz Wi-Fi ネットワーク（二次認証が必要な企業ネットワークには対応していません）

## ステップ1：トークンの取得、工場出荷時データのバックアップ、ファームウェアの書き込み

すべての Muse ガジェットは、ペアリングに**SDK トークン**を必要とします。トークンは、以下の書き込み手順でウェブ書き込みツールから USB 経由でデバイスに送信され、更新後もデバイスに保持されます。まずトークンを取得します：

1. [gadgets.muse.ai](https://gadgets.muse.ai) に muse.ai アカウントでログインし、**SDK tokens**（[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)）を開きます。利用規約のチェックボックスをオンにして、**Generate token** をクリックします。無料で取得できます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. 生成された `mgst_…` トークンを**コピー**して保管します（後から **Your tokens** でもコピーできます）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

Watcher は工場出荷時の識別情報をフラッシュパーティションに保持していますが、Muse ファームウェアはこのパーティションを置き換えます。**初回の書き込み前にバックアップしてください**。「フラッシュを消去」するオプションは使用しないでください。データが失われます。

3. USB-C ケーブルで Watcher をコンピューターに接続します。
4. ターミナルで、[SDK リポジトリ](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)の SDK の速度調整付き書き込みツールを実行します（Watcher の USB ブリッジに対応できる速度でデータを送信します）：

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk/esp32
python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT read-flash 0x9000 0x32000 nvsfactory.bin
```

`PORT` を Watcher のシリアルポートに置き換えます（Linux/WSL では `/dev/ttyUSB*`、Windows では `COMx`）。これにより `nvsfactory.bin` が書き出されます。安全な場所に保管してください。

次に、[ウェブ書き込みツール](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)で Muse ファームウェアを書き込みます：

5. Chrome/Edge でウェブ書き込みツールを開き、**SDK token** 欄に **SDK トークンを貼り付け**、ボード一覧から **Seeed Studio SenseCAP Watcher** を選択します。ツールには Watcher 固有の2つの注意点が表示されます。USB Dual_Serial ポートの**2番目**を選択し（1番目はカメラチップ用です）、書き込みには**約4分**かかるため、タブを前面に表示したままにしてください：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" alt="Web flasher: paste the SDK token before installing" width="500"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_01_flasher_connect.png" alt="Web flasher: choose the SenseCAP Watcher and connect to the second USB serial port" width="500"/></p></a>
</div>

6. **Install Muse Gadget (Seeed Studio SenseCAP Watcher)** をクリックし、**Done** と表示されるまで待ちます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_02_flasher_install.png" alt="Install Muse Gadget on the Watcher" width="500"/></p></a>
</div>

7. 書き込みが完了すると、Watcher は再起動して Muse が起動し、**Set up Wi-Fi** と `MuseGadget-XXXXXX` という名前が表示されます。

後で Seeed の標準ファームウェアに戻すには、Watcher の[入門ガイド](https://wiki.seeedstudio.com/ja/getting_started_with_watcher/)に従って標準のエージェントファームウェアを再書き込みし、`python3 tools/muse/paced_esptool.py --chip esp32s3 -p PORT write-flash 0x9000 nvsfactory.bin` でバックアップを復元します。

## ステップ2：Muse アプリでデバイスを紐付ける

1. Muse アプリで **Settings > Devices > Developer mode** を開き、**Add Device**（**+** アイコン）を選択します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. 一覧から `MuseGadget-XXXXXX` を選択し（Watcher の画面では **Set up Wi-Fi** の下に同じ名前が表示されます）、確認を求められたら Watcher で操作します。画面に**ホイールボタンを押す**よう表示されます：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_07_pair_press.jpg" alt="Pair with Muse app: press the wheel button" width="400"/></p>
</div>

3. アプリで Wi-Fi ネットワークを選択し、パスワードを入力します。Watcher に **Connected** と表示され、アプリの一覧で **Active** と表示されれば完了です。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_08_wifi_ghost.jpg" alt="Set up Wi-Fi: MuseGadget waiting for the app" width="400"/></p></a>
</div>

## ステップ3：Muse と会話する

**ホイールボタンを押したまま話します**。録音中はリングが赤くなり、画面に **Listening** と表示されます：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_press_wheel_listening.jpg" alt="Hold the wheel button and speak: the Watcher is listening" width="400"/></p>
</div>

ボタンを離すと、Watcher が音声を Muse に送信し、画面に **Note sent, waiting for Muse** と表示されます：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_11_note_sent.jpg" alt="Note sent, waiting for Muse" width="400"/></p>
</div>

しばらくすると Muse の返答が届き、**Watcher の画面にスクロール表示されます**。天気について尋ねてみましょう：

> 今日の天気はどうですか？

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_12_dialog_sunny.jpg" alt="Muse answers the weather on the Watcher" width="400"/></p>
</div>

同じやり取りが音声メモとともに Muse アプリにも表示されます：

<div class="get_one_now_container" align="center">
    <p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_watcher_app_weather.jpg" alt="The same weather exchange in the Muse app, with the voice note and Muse's reply" width="300"/></p>
</div>

## 開発者向け：独自の Muse アプリケーションを構築する

上記の手順では、ビルド済みのファームウェアを書き込み、Muse アプリで会話してデバイスを操作しました。このセクションでは、さらに一歩進んで、**ファームウェアに独自の機能を追加し、Muse から使えるようにする**方法を紹介します。作業の大部分は AI コーディングエージェントが行います。

### 3つのリポジトリ

Muse Gadget エコシステムは3つのリポジトリで構成されています。まず、どのリポジトリで作業しているかを把握することが重要です：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — アップストリームです。Meta の公式オープンソース SDK で、ボードを Muse ガジェットに変える中核ファームウェア（Wi-Fi、BLE ペアリング、Muse との暗号化セッション、コマンドフレームワーク、画面 UI）を提供します。Meta がサポートするボードのみが含まれており、直接操作することはほとんどありません。ボードに依存しない一般的な修正はここに反映されます。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed のコピーであり、**クローンしてビルドするリポジトリ**です。アップストリーム SDK に Seeed のデバイスサポートを追加したもので、SenseCAP Watcher、reTerminal E1001/E1002/Sticky、SenseCAP Indicator、XIAO ディスプレイのボード設定、ウェブ書き込みツール、このプロジェクトの日々のドキュメントが含まれます。このセクションの作業はすべて、このリポジトリのチェックアウト内で行います。

**自分のフォーク** — プロジェクトのコードを置く、Seeed リポジトリの公開 GitHub コピーです。そこからブランチを作成して開発し、デバイスのサポート、ボードに依存しない機能、修正など、広く役立つものを作ったら、プルリクエストとして Seeed リポジトリに提出します。[Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) に参加する場合（SDK の[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)を参照）も、同じフォークを CodeCraft Hub に公開します。

### コーディングエージェントに作業を任せる

この SDK はそのために作られています。ルートにある [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) は、リポジトリ全体を機械が読み取れる形で示した案内図です。ビルドコマンド、ボードの識別方法、コードの配置先、非同期コマンドのパターン、テストの規約、トークンの安全な取り扱いが記載されています。すべてを自分で読む代わりに、コーディングエージェントに渡して、その作業を確認します。

ここでは 2 つの AI が異なる役割を担うため、区別しておくことが重要です：

- **Muse** — Muse アプリ内の AI アシスタントです。クラウド上で動作し、接続時にデバイスが公開するコマンドを読み取り、エンドユーザーのために呼び出します。Muse をプログラミングしたり、ファームウェアに「ユーザーが X と言ったら」と記述したりする必要はありません。
- **コーディングエージェント** — Claude Code、Codex、GLM Coding など、ターミナルで実行するエージェントです。AGENTS.md を読み、SDK を調べ、機能を実装し、ビルドして書き込みます。操作するのはこちらです。

あなたの役割は「すべてのファイルを把握する」ことから、**指示とレビュー**へと変わります。手順は 4 つです：

**1. SDK をクローンし、その中でエージェントを起動します。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. 使用するデバイスを伝えます。** 一文で十分です。エージェントは AGENTS.md を読み、セットアップ全体を自分で実行します。**ESP-IDF v6.0.1**（動作する唯一のバージョン）をインストールし、接続されているボードを識別し、SDK トークンを尋ねて、ファームウェアを書き込みます。

> AGENTS.md を読んでください。SenseCAP Watcher を持っています。ビルド環境をセットアップし、デバイスにファームウェアを書き込んでください。大容量のダウンロードや書き込みの前には確認してください。

:::note
Watcher には SDK のペース制御付き書き込みツール（`tools/muse/paced_esptool.py`）が必要です。USB ブリッジが高いボーレートでデータを破損するためです。また、ステップ 1 で取得した工場出荷時データのバックアップも必要です。AGENTS.md には両方が記載されています。書き込み前にエージェントがそれらに言及することを確認してください。
:::

**3. 接続が機能することを確認します。** Watcher は SDK のシリアルツールに対応しています。エージェントに実行を依頼するか、`esp32/` から自分で実行してください：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. 手順ではなく、プロジェクトを説明します。** [アプリケーション開発ガイダンス](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)を参考に、やりたいことを平易な言葉で伝えます：

> SenseCAP Watcher のファームウェアにポモドーロタイマーを追加してください。分数を受け取り、ディスプレイのタイトル行にカウントダウンを表示し、終了時に Muse に通知する `pomodoro.start` コマンドと、`pomodoro.stop` を追加してください。AGENTS.md の規約に従い、非同期タスク、Kconfig による有効化制御、ホストテストを使用してください。

エージェントは関連ドキュメントを読み、適切な場所にコードを書き、ビルドして、書き込み前に確認を求めます。あなたは承認し、作業を見守り、差分をレビューします。その後、実機でテストし、問題があればシリアルログをエージェントに貼り付けて伝えます。

### 例：ポモドーロアプリ

ここからが重要な部分です。**デバイスに、これまでできなかったことをさせます**。エージェントに一文の指示を与えたところ、Watcher 用の完全なポモドーロアプリケーションが作成されました。Muse が呼び出せる 2 つの新しいコマンド（`pomodoro.start` / `pomodoro.stop`）が追加され、Watcher のディスプレイにカウントダウンが表示されます。以下にその全体を紹介します。

**実行時の動作：**

```
Muse app: "Start a 1-minute pomodoro on my Watcher."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Watcher display title line: "Pomodoro 01:00" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**変更の全体像。** 上記のステップ 4 の一文の指示をエージェントに与えると、残りの作業をすべて実行しました。2 つのファイル（`main/pomodoro.h`、`main/pomodoro.c`）を作成し、3 か所に小さな変更を加え（コマンドを公開するための `noise_control.cpp`、コマンドを振り分けるための `app.c`、新しいファイルをコンパイルするための `CMakeLists.txt`）、ファームウェアをビルドしました。以下はエージェントの回答全文です：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_chatfotpomorodo.png" alt="The coding agent's reply to the pomodoro brief: files changed, Watcher build passed, flash instructions" width="700"/></p></a>
</div>

**ビルド、書き込み、再ペアリング、動作確認** — エージェントが最後に示したコマンドと同じです：

```sh
tools/board.sh watcher build
tools/board.sh watcher flash
```

:::note
ステップ 1 の工場出荷時データに関する注意は、再書き込みのたびに適用されます。`nvsfactory.bin` を安全に保管してください。書き込み後は再ペアリングしてください。ファームウェアが変更されたため、Muse が `pomodoro.start` を認識するにはコマンドレジストリを再読み込みする必要があります。アプリでデバイスを削除し、再度追加してください。その後、次のように話しかけます：

> Watcher で 1 分間のポモドーロを開始して。
:::

期待される動作：Muse が開始を確認し、Watcher のディスプレイにカウントダウンが表示され、終了時に `Time is up!` と表示されます。また、Muse アプリが完了通知を受信します。この通知は SDK に組み込まれた機能ではなく、*あなたの*コードによって送信されます。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Watcher_Muse/muse_pomodoro_black.jpg" alt="The Watcher counting down a 1-minute pomodoro started by voice" width="300"/></p></a>
</div>

### 標準ファームウェアと自作ファームウェア：体験を設計するのは誰か？

ポモドーロアプリは、Muse と自分のコードの役割の境界も示しています。**標準のウェブ書き込みツール用ファームウェア**を実行している Watcher に「1 分間のポモドーロを開始して」と言うと、まったく異なる結果になります。そのデバイスのツールには `pomodoro.start` がないため、Muse は即興で対応します。標準ファームウェアが公開する汎用コマンドから適当なものを選び、画面に表示する内容を自分で設計します。これが標準の体験です。**Muse が設計を行う**ため、毎回異なる結果になります。

SDK を変更すると、役割が変わります。自作の `pomodoro.start` によって、Muse は専用のツールを使えるようになります。カウントダウンの UI は固定され、決定的で再現可能です。この部分を設計したのは*あなた*です。一方、Muse は引き続き得意な部分を担当し、**いつ**コマンドを呼び出すかを判断して、ユーザーへの回答を組み立てます。デバイスは*何ができるか*を公開し、AI は*いつ実行するか*を判断します。Muse 自体をプログラミングするのではなく、より優れたツールを与えるのです。

これが SDK を変更する価値です。画面レイアウト、センサーのループ処理、リレーのロジックなど、確実に動作させたい創造的な要素はすべてファームウェアに組み込み、知能を活用できる部分は Muse に任せます。ポモドーロのロジックをリレー、センサーの定期読み取り処理、ロボットアームに置き換えても、それ以外は変わりません。

### 次にコードを配置する場所

これが一連の流れです。思いつくどんな機能でも、この流れを繰り返せます。やりたいことをエージェントに伝えてください。次の表（[AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) より）は、変更の種類ごとにどこに実装するかを、エージェントとあなたに示します：

| やりたいこと | 実装方法 |
|---|---|
| Muse にセンサーを読み取らせる | `sensors.read` に読み取り値を追加 |
| Muse に何かを切り替えたり起動させたりする | 新しいコマンド（例：`relay.set`） |
| Muse に画面上で何かを表示させる | `display.draw_url` / 新しい画面コマンド |
| Muse に Watcher のカメラを使わせる | `camera.capture`（まず menuconfig で有効化） |
| 異なる画面 UI を作る | `components/muse/` を変更 |
| Muse にネットワーク上のデバイスを制御させる | スキル：Markdown ファイル 1 つ、ファームウェアの変更は不要 |
| Raspberry Pi で同じことをする | Linux SDK |

必要に応じて参照できる詳細資料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（コマンドの追加、テスト）、[esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md)（Watcher の電源動作、カメラ、パーティション構成）、[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（CodeCraft Hub への公開）。Seeed リポジトリでは、デバイスのサポートやボードに依存しない機能に関するプルリクエストを歓迎しています。先ほど使用したエージェントは、その準備にも最適なツールです。

## リソース

- **[Muse Gadget SDK リポジトリ](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — ソースコード、対応ボード、自分でビルドするための手順
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — ステップ 1 で使用したブラウザベースの書き込みツール
- **[SDK トークン](https://gadgets.muse.ai/settings/sdk-tokens)** — Muse SDK トークンの作成と管理
- **[Gadget SDK 利用規約](https://gadgets.muse.ai/sdk-terms)** — SDK の利用規約
- **[SenseCAP Watcher wiki](https://wiki.seeedstudio.com/ja/watcher/)** — Watcher のメイン製品ページ

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のさまざまなご希望やニーズに対応するため、複数のコミュニケーション窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
