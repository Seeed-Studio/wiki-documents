---
description: reTerminal E1001/E1002 電子ペーパーディスプレイを Muse アプリの AI アシスタントである Muse に接続します。ファームウェアを書き込み、デバイスを紐付けて、画像や天気などを電子ペーパーに表示します。
title: Muse と連携する
keywords:
  - 電子ペーパーディスプレイ
  - Muse
  - muse.ai
  - AI 音声アシスタント
  - reTerminal
  - XIAO
  - TRMNL
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/44.webp
slug: /epaper_work_with_muse
sidebar_position: 13
last_update:
  date: 12/01/2026
  author: Clair
createdAt: '2026-12-01'
url: https://wiki.seeedstudio.com/ja/epaper_work_with_muse/
updatedAt: '2026-12-01'
---

# Muse と連携する

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_00_device_scene.jpg" style={{width:800, height:'auto'}}/></div>

[**Muse**](https://gadgets.muse.ai) は、Muse アプリの AI アシスタントです。オープンソースの [Muse Gadget SDK](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk) を使うと、Seeed の電子ペーパーディスプレイが **Muse ガジェット**になります。Wi-Fi に接続して Muse と通信するため、アプリで Muse と会話し、画像や時刻、天気などを電子ペーパー画面に直接表示できます。reTerminal E1001 と E1002 は室内の温度と湿度も Muse に報告するため、「部屋の温度は何度？」と尋ねるだけで確認できます。

このページでは、ウェブフラッシャーを使ったファームウェアのインストールから、アプリでのデバイスと Muse アカウントの紐付け、Muse にディスプレイへのコンテンツ表示を依頼するまでの手順を説明します。

## 対応ハードウェア

<div class="table-center">
  <table align="center">
    <tr>
      <th>reTerminal E1001</th>
      <th>reTerminal E1002</th>
    </tr>
    <tr>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/145.jpg" style={{width:200, height:'auto'}}/></div></td>
      <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/146.jpg" style={{width:200, height:'auto'}}/></div></td>
    </tr>
    <tr>
      <td align="center">7.5 インチ モノクロ<br/>一体型端末<br/>Muse のステータスと白黒画像、温度と湿度</td>
      <td align="center">7.3 インチ Spectra 6（カラー）<br/>一体型端末<br/>Muse のステータスと画像、温度と湿度、Muse のカラー画像に対応</td>
    </tr>
    <tr>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
      </div></td>
      <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
        <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1002-p-6533.html" target="_blank" rel="noopener noreferrer">
        <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
        </a>
      </div></td>
    </tr>
  </table>
</div>

## 前提条件

- 充電済み、または電源に接続された **reTerminal E1001 または E1002**。
- **データ通信に対応した USB-C ケーブル**。
- **Chrome** または **Edge** ブラウザを搭載した**コンピューター**（Windows、macOS、Linux）。
- iPhone または Android スマートフォンにインストールされ、Muse アカウントにサインイン済みの **Muse アプリ**。
- **2.4 GHz Wi-Fi のネットワーク名とパスワード**。ガジェットは 2.4 GHz ネットワークでのみ動作します。
- Muse の **SDK トークン**。以下のステップ 1 を参照してください。

:::caution
このファームウェアをインストールすると、デバイスに付属していたソフトウェアが置き換えられます。
:::

## ステップ 1：ファームウェアのインストール

すべての操作はブラウザで [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) を使って行います。プログラミングの経験は必要ありません。

### SDK トークンを取得する

すべての Muse ガジェットは、Muse に接続するために SDK トークンを必要とします。これは `mgst_` で始まる 48 文字のコードで、ガジェットをアカウントに紐付けます。

1. [gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) を開き、Muse アカウントでサインインします。
2. **Account > SDK tokens** に移動し、トークンの利用規約に同意して **Generate token** をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_01_gentoken.png" style={{width:600, height:'auto'}}/></div>

3. トークンをコピーして、すぐに使える場所に保存します。後でウェブフラッシャーに貼り付けます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_02_copy_token.jpg" style={{width:600, height:'auto'}}/></div>

### ウェブフラッシャーで書き込む

1. **デバイスを接続する** — USB ケーブルで reTerminal をコンピューターに接続します。
2. **ウェブフラッシャーを開く** — Chrome または Edge で [Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/) にアクセスします。
3. **SDK トークンを貼り付ける** — ページ上部の **SDK token** 欄に、先ほど生成したトークンを貼り付けます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_03_input_token.jpg" style={{width:500, height:'auto'}}/></div>

4. **ボードを選択して接続する** — **Install** の下にある **Board** ドロップダウンから **Seeed Studio reTerminal E1001 (7.5" e-paper)** または **E1002 (7.3" colour e-paper)** を選択し、**Connect & install** をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_04_choose_device.jpg" style={{width:500, height:'auto'}}/></div>

5. **シリアルポートを選択する** — ブラウザにシリアルポートの選択を求められます。デバイスに対応するポートを選択し、**Connect** をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_05_install.png" style={{width:500, height:'auto'}}/></div>

6. **インストールを開始する** — **Install** をクリックして確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_06_install2.png" style={{width:500, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_07_confirm_install.png" style={{width:500, height:'auto'}}/></div>

7. **完了するまで待つ** — ファームウェアの書き込み中は、タブを前面に表示したまま、ケーブルを接続しておきます。1〜2 分かかります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_08_waitforinstalling.png" style={{width:500, height:'auto'}}/></div>

8. **完了** — 完了と表示されたら、インストーラーのウィンドウを閉じます。その後、ページから SDK トークンがデバイスに送信され、デバイスが再起動します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_09_install_done.png" style={{width:500, height:'auto'}}/></div>

再起動後、電子ペーパー画面に **Ready to pair over Bluetooth** と表示されます。デバイスは Muse アプリでの設定を待っています。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_10_installed_device_show.jpg" style={{width:600, height:'auto'}}/></div>

## ステップ 2：紐付けと設定

### Muse アプリにデバイスを追加する

1. スマートフォンの Bluetooth をオンにして、デバイスの近くに置きます。
2. Muse アプリで **Settings** アイコン（左下）をタップし、**Devices** を開きます。
3. **Add Device**（右上の **+**）をタップします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_11_app_bind1.jpg" style={{width:800, height:'auto'}}/></div>

### 接続してデバイスで確認する

1. 名前が **MuseGadget** で始まり、お使いのデバイスと一致するもの（例：`MuseGadget-Disp-A6AE44`）を選択し、**Connect** をタップします。
2. アプリでデバイス上での確認を求められたら、reTerminal の**緑色のボタン**を押します。画面にも **Press the green button to confirm** と表示されます。
3. 2.4 GHz Wi-Fi ネットワークを選択し、パスワードを入力します。


<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_12_app_bind2.jpg" style={{width:800, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_13_bind_device_show.jpg" style={{width:600, height:'auto'}}/></div>

4. アプリでデバイスが **Active** と表示されるまで待ちます。電子ペーパー画面に Muse のステータスが表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_14_bind_success.jpg" style={{width:400, height:'auto'}}/></div>

## ステップ 3：画像のアップロード

各ガジェットは自身の機能を Muse に登録するため、Muse アプリでは普段の言葉で依頼するだけです。例えば、Muse に次のように伝えます。

> 先ほど追加した reTerminal E1001 デバイスに、今日のサンフランシスコの現在時刻と日付、天気、周囲の温度と湿度、そして以下のロゴを表示してください。

Muse はコンテンツを描画してデバイスに送信します。返信には描画された内容と所要時間が表示され、数秒後に電子ペーパーが更新されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_15_talkwithmuse.jpg" style={{width:300, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_16_uploadimage.jpg" style={{width:600, height:'auto'}}/></div>

画像を依頼することもできます。例えば、*「reTerminal に夕日の画像を表示して」*と伝えます。電子ペーパーの更新には数秒かかり、E1002 でフルカラー画像を表示する場合は最大約 30 秒かかります。reTerminal には温湿度センサーも搭載されているため、*「部屋の温度と湿度は？」*と尋ねることもできます。

---

## 開発者向け：独自の Muse アプリケーションを構築する

上記の手順では、ビルド済みのファームウェアを書き込み、Muse アプリで会話してデバイスを操作します。このセクションでは、さらに一歩進んで、**ファームウェアに独自の機能を追加し、Muse から使えるようにする**方法を紹介します。作業の大部分は AI コーディングエージェントに任せられます。

### 3 つのリポジトリ

Muse Gadget のエコシステムは 3 つのリポジトリにまたがっています。まず、どのリポジトリで作業しているかを把握することが重要です。

**[facebookincubator/muse-gadget-sdk](https://github.com/facebookincubator/muse-gadget-sdk)** — アップストリーム。Meta の公式オープンソース SDK で、ボードを Muse ガジェットにするためのコアファームウェアです（Wi-Fi、BLE ペアリング、Muse との暗号化セッション、コマンドフレームワーク、画面上の UI）。Meta がサポートするボードのみが含まれており、直接操作することはほとんどありません。ボードに依存しない一般的な修正はここに反映されます。

**[Seeed-Projects/seeedstudio-muse-gadget-sdk](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — Seeed のコピーであり、**クローンしてビルドするリポジトリ**です。上流の SDK に Seeed のデバイスサポートを追加したもので、reTerminal E1001/E1002/Sticky、SenseCAP Watcher/Indicator、XIAO ディスプレイのボード設定、ウェブフラッシャー、このプロジェクトの日常的なドキュメントが含まれます。このセクションの作業はすべて、このリポジトリのチェックアウト内で行います。

**自分のフォーク** — Seeed リポジトリを GitHub 上に公開コピーしたもので、プロジェクトのコードを置く場所です。そこから作成したブランチで開発し、デバイスサポート、ボードに依存しない機能、修正など、広く役立つものを作ったら、プルリクエストとして Seeed リポジトリに還元します。[Muse Gadget Challenge](https://codecraft.seeed.cc/hub/) に参加する場合（SDK の[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)を参照）、同じフォークを CodeCraft Hub に公開します。

### コーディングエージェントに作業を任せる

SDK はこの用途のために作られています。ルートにある [AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) は、リポジトリ全体の機械可読な案内図です。ビルドコマンド、ボードの識別方法、コードの配置先、非同期コマンドのパターン、テストの規約、トークンの安全な取り扱いが記載されています。すべてを自分で読む代わりに、コーディングエージェントに渡して、その作業をレビューします。

ここでは 2 種類の AI が異なる役割を担うため、区別しておきましょう：

- **Muse** — Muse アプリ内の AI アシスタントです。クラウドで動作し、接続時にデバイスが公開するコマンドを読み取り、エンドユーザーのために呼び出します。Muse をプログラミングすることも、ファームウェアに「ユーザーが X と言ったら」と書くこともありません。
- **コーディングエージェント** — Claude Code、Codex、GLM Coding など、ターミナルで実行するエージェントです。AGENTS.md を読み、SDK 内を調べ、機能を実装し、ビルドして書き込みます。あなたが指示を出すのはこちらです。

あなたの役割は「すべてのファイルを把握する」ことから、**指示を出してレビューする**ことに変わります。手順は 4 つです：

**1. SDK をクローンし、その中でエージェントを起動します。**

```sh
git clone https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk
cd seeedstudio-muse-gadget-sdk
# your coding agent starts here
```

**2. デバイスを伝えます。** 一文で十分です。エージェントは AGENTS.md を読み、セットアップ全体を自分で実行します。**ESP-IDF v6.0.1**（動作する唯一のバージョン）をインストールし、接続されたボードを識別し、SDK トークンを尋ねて、ファームウェアを書き込みます。

> AGENTS.md を読んでください。reTerminal E1001 を持っています。ビルド環境をセットアップし、デバイスにファームウェアを書き込んでください。大容量のダウンロードや書き込みの前には確認してください。

エージェントではなく、あなた自身が管理するものが 3 つあります。**SDK トークン**（[gadgets.muse.ai](https://gadgets.muse.ai/settings/sdk-tokens) から取得する `mgst_…`。あなたが貼り付け、エージェントがビルド設定に入れますが、コミットはしません）、**ハードウェア**（接続、緑色のボタンの押下、画面の確認）、そしてエージェントが提案する各ステップの**実行可否の判断**です。

:::note
**Windows + WSL ユーザー：** WSL はデフォルトでは USB シリアルポートを認識できません。[usbipd-win](https://learn.microsoft.com/windows/wsl/connect-usb) で共有してください。管理者権限の PowerShell で `usbipd list` を実行し、ボードの BUSID（reTerminal の CH340 では `1a86:7523`）を確認してから、`usbipd bind --busid <BUSID>` と `usbipd attach --wsl --busid <BUSID>` を実行します。再接続または WSL の再起動のたびに `attach` を再実行してください。
:::

書き込み後、デバイスに **Bluetooth でペアリングする準備ができました** と表示されます。上記の[ステップ 2](#ステップ-2-バインド--設定)と同じ手順で Muse アプリに登録してください。

**3. 接続が機能することを確認します。** エージェントに SDK のツールを実行するよう依頼するか、`esp32/` から自分で実行します：

```sh
python3 tools/muse/chat.py --status                                # board state as JSON
python3 tools/muse/chat.py "What can you do with this gadget?"     # Muse lists the device's abilities
```

Muse がデバイスの機能（ディスプレイへの描画、温度・湿度）を返答すれば、ボード → 暗号化セッション → Muse VM → コマンドレジストリという一連の経路が機能しています。reTerminal E1001 のようなステータス画面を備えたボードでは `chat.py` は動作しないため、代わりに Muse アプリでチャットして同じことを確認してください。

**4. 手順ではなく、プロジェクトを説明します。** [アプリケーション開発ガイダンス](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md#building-apps-and-demos)を参考に、やりたいことを平易な言葉で伝えます：

> reTerminal E1001 のファームウェアにポモドーロタイマーを追加してください。分数を受け取り、電子ペーパーにカウントダウンを表示し、終了時に Muse に報告する `pomodoro.start` コマンドと、`pomodoro.stop` を追加します。AGENTS.md の規約に従い、非同期タスク、Kconfig による有効化制御、ホストテストを使用してください。

エージェントは関連ドキュメントを読み、適切な場所にコードを書き、ビルドして、書き込み前に確認を求めます。あなたは承認し、作業を見守り、差分をレビューします。その後、実機でテストし、問題があればシリアルログをエージェントに貼り付けて返します。

### 例：ポモドーロアプリ

ここからが重要な部分です。**デバイスに、これまでできなかったことをさせます**。私たちはまさにこの方法で、reTerminal E1001 上に完全なポモドーロアプリケーションを作りました。新しいファームウェアコマンドは `pomodoro.start`（電子ペーパーのタイトル行にカウントダウンを表示）と `pomodoro.stop` の 2 つです。タイマーが終了すると、デバイス自体が Muse にイベントを送信し、ユーザーにはアプリ内の通知として表示されます。

**実行時の動作：**

```
Muse app: "Start a 1-minute pomodoro on my reTerminal."
   │
   ▼
Muse VM reads the command registry, calls pomodoro.start {minutes: 1}
   │
   ▼
Firmware (app.c → pomodoro.c): starts a FreeRTOS countdown task,
   replies immediately with ok/started/minutes/ends_at_epoch
   │
   ▼
E-paper title line: "Pomodoro 00:59" … "Time is up!"
   │
   ▼
Task finishes → noise_ctrl_send_command_result() → Muse → app notification
```

**変更の全体像。** 上記のステップ 4 の一文の指示をエージェントに渡すと、残りはすべてエージェントが行いました。2 つのファイル（`main/pomodoro.h`、`main/pomodoro.c`）を作成し、3 か所に小さな変更を加え（コマンドを公開する `noise_control.cpp`、コマンドを振り分ける `app.c`、新しいファイルをコンパイルする `CMakeLists.txt`）、ファームウェアをビルドしました。以下がエージェントの回答の全文です：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_code.jpg" alt="The coding agent's reply to the pomodoro brief: files changed, build passed, flash instructions" width="700"/></p></a>
</div>

**ビルド、書き込み、再ペアリング、動作確認** — エージェントが最後に示したコマンドと同じです：

```sh
tools/board.sh reterminal-e1001 build
tools/board.sh reterminal-e1001 flash
```

**書き込み後に再ペアリングします** — ファームウェアが変更されたため、Muse が `pomodoro.start` を認識するにはコマンドレジストリを再読み込みする必要があります。アプリでデバイスを削除し、再度追加してください（[ステップ 2](#ステップ-2-バインド--設定)）。その後、次のように伝えます：

> reTerminal で 1 分間のポモドーロを開始して。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_chat_for_pomodoro.jpg" alt="Muse confirms the pomodoro.start command" width="300"/></p></a>
</div>

期待される動作：Muse が開始を確認し、電子ペーパーのタイトルに `Pomodoro 00:59` と表示されてカウントダウンが始まり、終了時に `Time is up!` と表示されます。そして Muse アプリが完了通知を受け取ります。この通知を送信するのは SDK に組み込まれた機能ではなく、*あなたの*コードです。

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_pomodoro_black.jpg" alt="Pomodoro countdown on the reTerminal E1001" width="500"/></p></a>
</div>

1 分後、タスクが正常に終了し、完了イベントが Muse に送信されました：

<div class="get_one_now_container" align="center">
    <a href="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" target="_blank"><p><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/muse_timeup_black.jpg" alt="Time is up! when the pomodoro finishes" width="500"/></p></a>
</div>

デバイスのシリアルログには、Muse が*あなたの*コードを呼び出した正確な瞬間が表示されます：

```
I (55779) link.noise_ctrl: invoke request: command=pomodoro.start
I (55784) link.noise_ctrl: sent control message (137 bytes)
I (58574) link.led: e-paper fast refresh in 920 ms
I (60151) link.heartbeat: hb t=59s setup=done wifi=up ws=up raw=up ble=off ...
```

3 行を確認してください。Muse が `pomodoro.start` を要求し（1 行目）、ファームウェアが受け付けて応答し（2 行目）、電子ペーパーがカウントダウン表示に更新されました（3 行目）。その前後のハートビートは、SDK が定期的に送る「すべて正常」という通知です。`setup=done wifi=up ws=up` は、通常動作の最中にコマンドが実行されたことを示しています。

**誰が何を設計したのでしょうか？** Muse は描画を一切行っていません。Muse が行うのは、あなたの文章を理解し（「ユーザーは 1 分間のポモドーロを望んでいる」）、ツールを選ぶことだけです。ツールボックスは、ファームウェアが接続時に公開するコマンドレジストリです。これはエージェントが加えた `noise_control.cpp` の変更で、Muse が使用するタイミングを判断できるよう、各コマンドが平易な英語で説明されています。`pomodoro.start` が呼び出されると、カウントダウンタスク、タイトルの更新、完了イベントなど、画面に関わるすべての処理は、ファームウェアにコンパイルされた*あなたの* C コードによって実行されます。Muse がコードを書いたり、画面を見たりすることはありません。

:::tip
**同じ言葉でも、使えるツールは異なります。** 標準のウェブフラッシャーファームウェアを実行している E1001 に「1分間のポモドーロを開始して」と言うと、まったく異なる結果になります。`pomodoro.start` はそのツールボックスにないため、Muse はデバイスが公開している汎用コマンドを使って即興で対応します。この比較に、仕組みのすべてが表れています。デバイスは*何ができるか*を公開し、AI は*いつ*実行するかを判断します。ファームウェアのコマンドを書くことで、Muse に新しいツールを与えられます。Muse 自体をプログラムする必要はありません。ポモドーロのロジックをリレー、センサーのポーリング処理、ロボットアームに置き換えても、それ以外は何も変わりません。
:::


### 次にコードを追加する場所

これが一連の流れです。思いつくどんな機能でも、この流れを繰り返します。実現したいことをエージェントに伝えてください。次の表（[AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/AGENTS.md) より）は、変更の種類ごとにどこを変更するかを、エージェントとあなたに示します。

| 実現したいこと | 実装方法 |
|---|---|
| Muse にセンサーを読み取らせる | `sensors.read` の読み取り値 |
| Muse に何かを切り替えたり起動させたりする | 新しいコマンド（例：`relay.set`） |
| Muse に画面上で何かを表示させる | `display.draw_url` / 新しい画面コマンド |
| 画面の UI を変更する | `components/muse/` の変更 |
| Muse にネットワーク上のデバイスを制御させる | スキル：Markdown ファイル1つで、ファームウェアの変更は不要 |
| Raspberry Pi で同じことを行う | Linux SDK |

必要に応じて参照できる詳細資料：[esp32/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/AGENTS.md)（コマンドの追加、テスト）、[esp32/devices/AGENTS.md](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/esp32/devices/AGENTS.md)（新しいボードへの移植）、[チャレンジガイド](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk/blob/main/challenge/README.md)（CodeCraft Hub への公開）。Seeed のリポジトリでは、デバイスのサポートやボードに依存しない機能に関するプルリクエストを歓迎しています。先ほど使用したエージェントは、プルリクエストの準備にも最適なツールです。

## リソース

- **[Muse Gadget SDK リポジトリ](https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk)** — ソースコード、対応ボード、ビルド手順
- **[Muse Gadget Web Flasher](https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/)** — ステップ1で使用したブラウザベースの書き込みツール
- **[SDK トークン](https://gadgets.muse.ai/settings/sdk-tokens)** — Muse SDK トークンの作成と管理
- **[Gadget SDK 利用規約](https://gadgets.muse.ai/sdk-terms)** — SDK の利用規約

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
