---
description: XIAO 1.47'' IPS Touch Display（ESP32-S3）を Muse に接続します。Muse ファームウェアを書き込み、デバイスを連携し、内蔵マイクで Muse と会話し、AI コーディングエージェントを使って独自のファームウェア機能を追加します。
title: Muse 向け 1.47'' IPS タッチディスプレイ
keywords:
  - XIAO
  - ESP32-S3
  - 1.47 IPS ディスプレイ
  - Muse
  - muse.ai
  - AI アシスタント
  - Muse Gadget SDK
image: https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.webp
slug: /147_inch_touch_display_for_muse
sidebar_position: 3
last_update:
  date: 12/07/2026
  author: Clair
createdAt: '2026-12-07'
url: https://wiki.seeedstudio.com/ja/147_inch_touch_display_for_muse/
---

# Muse 向け 1.47'' IPS タッチディスプレイ

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_scene.jpg" alt="The display on a desk showing a week of weather drawn by Muse" width="800"/></p></a>
</div>

[**Muse**](https://gadgets.muse.ai) は、Muse アプリの AI アシスタントです。オープンソースの [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) を使うと、XIAO 1.47'' IPS Touch Display が **Muse ガジェット**になります。組み合わせることで、次のことができます：

- **ボードを操作して Muse と会話** — ボードには PDM マイクが内蔵されています。**USR1** を押したまま話し、離すと、音声がボイスメモとして Muse に送信されます。スピーカーはないため、**Muse の返答はテキストとして 172×320 の画面にスクロール表示されます**。
- **タッチ操作とボタン** — スワイプして Settings（マイクゲイン、Wi-Fi、ペアリング）を開き、スワイプでスクロールし、**USR2** を押して画面をスリープまたは復帰させます。
- **標準デモではできなかったことを実現** — SDK を使って独自のファームウェアコマンドを追加でき、Muse はそれらを組み込みコマンドと同じように使用します。ボードの IMU、MicroSD スロット、バッテリー入力は Muse ファームウェアではまだ使用されていないため、自由に組み込めます。

このページでは、全体の手順を説明します：

- **すべてのユーザー向け** — ウェブ書き込みツールで Muse ファームウェアを書き込み、Muse アプリでデバイスを連携して、Muse との会話を始めます。
- **開発者向け** — Muse Gadget エコシステムの 3 つのリポジトリ、SDK の AGENTS.md を使って AI コーディングエージェント（Claude Code、Codex、GLM Coding など）に指示する方法、そして一文でファームウェアにポモドーロタイマーを追加する実践例を紹介します。

## 必要なもの

- XIAO 1.47'' IPS Touch Display（ESP32-S3）
- USB Type-C データケーブル
- muse.ai アカウントでログインした Muse アプリ
- 2.4 GHz Wi-Fi ネットワーク（二次認証が必要な企業ネットワークには対応していません）

## ステップ 1：トークンを取得してファームウェアを書き込む

すべての Muse ガジェットのペアリングには、**SDK トークン**が必要です。トークンは以下の書き込み手順でウェブ書き込みツールから USB 経由でデバイスに送信され、アップデート後もデバイスに保持されます。まずトークンを取得します：

1. [gadgets.muse.ai](https://gadgets.muse.ai) に muse.ai アカウントでログインし、**SDK tokens**（[gadgets.muse.ai/settings/sdk-tokens](https://gadgets.muse.ai/settings/sdk-tokens)）を開きます。利用規約のチェックボックスを選択し、**Generate token** をクリックします。無料で取得できます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" alt="gadgets.muse.ai SDK tokens page: Generate token button" width="600"/></p></a>
</div>

2. 生成された `mgst_…` トークンを**コピー**して保管します（後で **Your tokens** から再度コピーすることもできます）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" alt="Copy your new token dialog" width="600"/></p></a>
</div>

次に、[ウェブ書き込みツール](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)で Muse ファームウェアを書き込みます：

3. USB-C ケーブルでボードをコンピューターに接続し、Chrome または Edge でウェブ書き込みツールを開いて、**SDK token** 欄に **SDK トークンを貼り付けます**。次に、ボード一覧から **Seeed Studio XIAO ESP32-S3 1.47" Touch Display** を選び、**Connect & install** をクリックします。ボードは**ネイティブ USB ポート**経由で表示されます。別途 USB-UART ブリッジを見分ける必要はないため、ブラウザーに表示されるポートを選択してください：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_01_connect.png" alt="Web flasher: pick the XIAO 1.47-inch touch display and Connect & install" width="500"/></p></a>
</div>

4. ブラウザーから書き込みツールのシリアルドライバーのインストールを求められたら、**Install** をクリックし、表示される確認画面で承認します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_02_install.png" alt="The browser asks to install the flasher's serial driver — click Install" width="450"/></p></a>
</div>

5. インストーラーから**デバイスの消去**を求められたら、チェックを入れて続行します。このボードには Muse ファームウェアによって上書きされる工場出荷時のペアリングデータがないため、安全に消去できます（ファームウェアは初期化された NVS から起動できます）：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_03_erase.png" alt="Erase device: safe on this board" width="450"/></p></a>
</div>

6. インストール内容を確認します。ブラウザーには、ボードに書き込まれる内容が正確に表示されます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_04_confirm_install.png" alt="Confirm Installation dialog listing the files to be flashed" width="450"/></p></a>
</div>

7. 書き込みには**約 1 分**かかります。タブを前面に表示したまま、進行状況を確認します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_05_installing.png" alt="Installing: the flash progress bar" width="450"/></p></a>
</div>

8. **Done** と表示されると、ボードは再起動して Muse が起動し、`MuseGadget-XXXXXX` という名前が表示されます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_06_installed.png" alt="Installer showing Done — the board reboots into Muse" width="450"/></p></a>
</div>

## ステップ 2：Muse アプリでデバイスを連携する

1. Muse アプリで **Settings > Devices > +** を開き、**Add Device** を選択します：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" alt="Muse app: Settings > Devices, Developer mode on, tap the + to add a device" width="600"/></p></a>
</div>

2. 一覧から `MuseGadget-XXXXXX` を選択し（画面にも同じ名前が表示されます）、確認を求められたらボード上で承認します。**タッチスクリーンの Confirm をタップ**してください：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_07_confirm.jpg" alt="Phone asking to connect to MuseGadget-XXXXXX, with Confirm on the board's touchscreen" width="400"/></p></a>
</div>

3. アプリで Wi-Fi ネットワークを選択し、パスワードを入力します。ボードは認証情報を待っている間、**Set up Wi-Fi** と表示します。アプリのデバイス一覧に **Active** と表示されたら完了です：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_08_wifi.jpg" alt="The board waiting for Wi-Fi credentials, showing Set up Wi-Fi and its MuseGadget name" width="400"/></p></a>
</div>

## ステップ 3：Muse と会話する

**USR1 を押したまま話します**。静かな部屋で、約 20 cm 以内の距離から話すと最も効果的です。押している間、画面の周囲に赤い枠が表示されます：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_09_recording.jpg" alt="Holding USR1: the screen is framed in red while recording" width="400"/></p></a>
</div>

ボタンを離すと、音声がボイスメモとして Muse に送信されます。天気について尋ねてみましょう：

> 今日の天気はどうですか？

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_10_chat.jpg" alt="Muse's reply scrolls on the 1.47-inch screen" width="400"/></p></a>
</div>

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_11_chat_app.jpg" alt="The Muse app showing the voice note, the question and Muse's reply" width="400"/></p></a>
</div>


## 開発者向け：独自の Muse アプリケーションを構築する

上記の手順では、ビルド済みのファームウェアを書き込み、Muse アプリで会話してデバイスを操作しました。このセクションでは、さらに一歩進んで、**ファームウェアに独自の機能を追加し、Muse で使用する**方法を紹介します。作業の大部分は AI コーディングエージェントが行います。

### 3つのリポジトリ

Muse Gadget のエコシステムは3つのリポジトリにまたがっています。まず、自分がどのリポジトリで作業しているかを把握しましょう：

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — アップストリーム。Meta の公式オープンソース SDK です。ボードを Muse ガジェットに変えるコアファームウェア（Wi-Fi、BLE ペアリング、Muse との暗号化セッション、コマンドフレームワーク、画面 UI）が含まれます。Meta がサポートするボードのみを扱い、直接触れることはほとんどありません。ボードに依存しない汎用的な修正はここに取り込まれます。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed のコピーであり、**クローンしてビルドするリポジトリ**です。アップストリームの SDK に Seeed のデバイスサポートを追加したもので、SenseCAP Watcher、reTerminal E1001/E1002/Sticky、SenseCAP Indicator、このディスプレイやその他の XIAO ボードの設定、ウェブフラッシャー、このプロジェクトの日常的なドキュメントが含まれます。 

**自分のフォーク** — Seeed リポジトリを GitHub 上に公開コピーしたもので、プロジェクトのコードを置く場所です。そこからブランチを作成して開発し、デバイスサポート、ボードに依存しない機能、修正など、広く役立つものを作ったら、プルリクエストとして Seeed リポジトリに還元します。[Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) に参加する場合（SDK の[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)を参照）、同じフォークを CodeCraft Hub に公開します。

### コーディングエージェントに作業を任せる

SDK はこの用途のために作られています。ルートにある [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) は、リポジトリ全体を機械可読な形で示す案内図です。ビルドコマンド、ボードの識別、コードの配置先、非同期コマンドのパターン、テストの規約、トークンの安全な取り扱いが記載されています。すべてを自分で読む代わりに、コーディングエージェントに渡して、その作業をレビューします。

ここでは2つの AI が異なる役割を担うため、区別しておきましょう：

- **Muse** — Muse アプリ内の AI アシスタントです。クラウドで動作し、接続時にデバイスが公開するコマンドを読み取り、エンドユーザーのために呼び出します。Muse をプログラムすることも、ファームウェアに「ユーザーが X と言ったら」と書くこともありません。
- **コーディングエージェント** — Claude Code、Codex、GLM Coding など、ターミナルで実行するエージェントです。AGENTS.md を読み、SDK 内を調べ、機能を実装し、ビルドして書き込みます。操作するのはこちらです。

あなたの仕事は「すべてのファイルを把握する」ことから、**指示とレビュー**へと変わります。手順は4つです：

**1. SDK をクローンし、その中でエージェントを起動します。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. デバイスを伝えます。** 一文で十分です。エージェントは AGENTS.md を読み、セットアップ全体を自分で実行します。**ESP-IDF v6.0.1**（動作する唯一のバージョン）をインストールし、接続されたボードを識別し（このボードはネイティブ USB 経由で自身を識別します）、SDK トークンを尋ね、ファームウェアを書き込みます。

> AGENTS.md を読んでください。Seeed XIAO ESP32-S3 1.47 Touch Display を持っています。ビルド環境をセットアップし、デバイスにファームウェアを書き込んでください。大容量のダウンロードや書き込みの前には確認してください。

**3. 接続が機能することを確認します。** SDK のシリアルツールは同じネイティブ USB ケーブルを介してボードと通信します。エージェントに実行を依頼するか、`esp32/` から自分で実行します：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

**4. 手順ではなく、プロジェクトを説明します。** [アプリケーション開発ガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)を参考に、やりたいことを平易な言葉で伝えます：

> ファームウェアにポモドーロタイマーを追加してください。分数を受け取り、ディスプレイにカウントダウンを表示し、終了時に Muse に通知する `pomodoro.start` コマンドと、`pomodoro.stop` を追加してください。AGENTS.md の規約に従い、非同期タスクとホストテストを使用してください。

エージェントは関連ドキュメントを読み、適切な場所にコードを書き、ビルドして、書き込み前に確認を求めます。承認し、作業を見守り、差分をレビューします。その後、実機でテストし、問題があればシリアルログをエージェントに貼り付けて伝えます。

### 例：ポモドーロアプリ

ここからが重要です。**デバイスに、これまでできなかったことをさせます**。エージェントに一文の指示を与えたところ、完全なポモドーロアプリケーションが完成しました。Muse が呼び出せる2つの新しいコマンド（`pomodoro.start` / `pomodoro.stop`）を備え、ディスプレイにカウントダウンを表示します。その全体像を見てみましょう。

**実行時の動作：**

```
Muse app: "Start a 1-minute pomodoro on my display."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
Display: countdown … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**変更の全工程。** 上記のステップ4の一文をエージェントに指示すると、残りはすべてエージェントが行いました。2つのファイル（`main/pomodoro.h`、`main/pomodoro.c`）を作成し、3か所に小さな変更を加え（コマンドを公開するための `noise_control.cpp`、コマンドを振り分けるための `app.c`、新しいファイルをコンパイルするための `CMakeLists.txt`）、ファームウェアをビルドしました。以下がエージェントの回答全文です：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/Display_Gadgets/imgs/147esp32_for_muse/muse_147_12_agent_reply.png" alt="The coding agent's reply to the pomodoro brief: build passed, binary size, flash instructions" width="700"/></p></a>
</div>

**ビルド、書き込み、再ペアリング、動作確認** — エージェントが最後に示したコマンドと同じです（引数の順序に注意してください。このボードでは SDK の `tools/muse/board.sh` を使用し、最初に `build|flash` を指定します）：

```sh
tools/muse/board.sh build xiao147
tools/muse/board.sh flash xiao147
```

:::note
書き込み後に再ペアリングしてください。ファームウェアが変更されたため、Muse が `pomodoro.start` を認識するにはコマンドレジストリを再読み込みする必要があります。アプリでデバイスを削除し、再度追加してください。その後、次のように話しかけます：

> ディスプレイで1分間のポモドーロを開始して。
:::

期待される動作：Muse が開始を確認し、ディスプレイに `Pomodoro 00:59` のようにカウントダウンが表示され、終了時に `Time is up!` と表示されます。また、Muse アプリが完了通知を受け取ります。この通知は SDK に組み込まれた機能ではなく、*あなたの*コードによって送信されます。

### 標準ファームウェアと自分のファームウェア：体験を設計するのは誰？

ポモドーロアプリは、Muse と自分のコードの境界も示しています。**標準のウェブフラッシャー用ファームウェア**を実行するボードにポモドーロの開始を頼むと、まったく異なる結果になります。そのデバイスのツールには `pomodoro.start` がないため、Muse は即興で対応します。標準ファームウェアが公開する汎用コマンドから適当なものを選び、画面に表示する内容を自分で設計します（「タイマーが内蔵されていないので、画面を切り替えています」）。これが標準の体験です。**Muse が設計を行う**ため、毎回異なります。

SDK を変更すると、役割が変わります。あなたの `pomodoro.start` によって、Muse は専用のツールを使えるようになります。カウントダウン UI は固定され、決定的で再現可能です。その部分を設計したのは*あなた*です。一方、Muse は引き続き得意な部分、つまりコマンドを**いつ**呼び出すかの判断と、ユーザーへの回答の言い回しを担当します。デバイスは*できること*を公開し、AI は*いつ*実行するかを決めます。Muse 自体をプログラムするのではなく、より優れたツールを与えるのです。

### 次にコードを配置する場所

これが一連の流れです。思いつくあらゆる機能について、この流れを繰り返せます。やりたいことをエージェントに伝えましょう。この表（[AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) より）は、変更の種類ごとの配置先をエージェントとあなたに示します：

| やりたいこと | 実装方法 |
|---|---|
| Muse にセンサーを読み取らせる | `sensors.read` に読み取り項目を追加 |
| Muse に何かを切り替えたり起動させたりする | 新しいコマンド（例：`relay.set`） |
| Muse に画面上で何かを表示させる | `display.draw_url` / 新しい画面コマンド |
| 画面 UI を変更する | `components/muse/` を変更 |
| Muse にネットワーク上のデバイスを制御させる | スキル：Markdown ファイル1つ、ファームウェアの変更は不要 |
| Raspberry Pi で同じことをする | Linux SDK |

このボードには、次に取り組むべき明確な課題があります。**LSM6DS3 IMU と MicroSD スロットは、Muse ファームウェアではまだ使用されていません**。「Muse、今誰かがディスプレイを持ち上げた？」という問いへの対応は、`sensors.read` に項目を1つ追加するだけです。エージェントに指示し、差分をレビューして、書き込みましょう。

必要に応じて参照できる詳細資料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（コマンドの追加、テスト）、[esp32/devices/README.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/README.md) とこのボードの[セットアップガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/seeed-xiao-s3-147.md)（パネルのシーケンス、PDM マイク、ピン）、[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（CodeCraft Hub への公開）。Seeed リポジトリでは、デバイスサポートやボードに依存しない機能のプルリクエストを歓迎しています。先ほど使用したエージェントは、その準備にも最適なツールです。

## リソース

- **[Muse Gadget SDK リポジトリ](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — ソースコード、対応ボード、自分でビルドするための手順
- **[Muse Gadget ウェブフラッシャー](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — ステップ1で使用したブラウザベースの書き込みツール
- **[SDK トークン](https://gadgets.muse.ai/settings/sdk-tokens)** — Muse SDK トークンの作成と管理
- **[Gadget SDK 利用規約](https://gadgets.muse.ai/sdk-terms)** — SDK の利用規約
- **[XIAO 1.47'' IPS ディスプレイ入門](https://wiki.seeedstudio.com/ja/getting_started_1.47_inch_touch_display_esp32s3/)** — ボードのメイン Wiki ページ（Arduino デモ、ハードウェア概要）


## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
