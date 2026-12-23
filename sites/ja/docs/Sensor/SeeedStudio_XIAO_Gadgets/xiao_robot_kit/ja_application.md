---
description: XIAO Robot Kit のアプリケーション例 — Web リモートプロジェクトを書き込んでブラウザページから車を操作するか、BLE ファームウェアを書き込んで任意の BLE ツールから操作します。
title: アプリケーション
keywords:
  - xiao robot kit
  - esp32s3
  - wi-fi remote control
  - web remote
  - battery monitoring
  - ble gatt
  - esp-idf
  - arduino sketch
  - robot application
image: https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.webp
slug: /xiao_robot_kit_application
sku: 100058302
sidebar_position: 3
last_update:
  date: 11/13/2026
  author: Atul
createdAt: '2026-11-13'
updatedAt: '2026-11-13'
url: https://wiki.seeedstudio.com/ja/xiao_robot_kit_application/
---

# アプリケーション

<div class="table-center">
<table align="center">
  <tr>
    <th>XIAO Robot Kit</th>
    <th>XIAO Robot Board</th>
  </tr>
  <tr>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/xiao_robot_kit.jpg" style={{width:320, height:'auto'}}/></div></td>
    <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Getting_Started/Image/bazaar_xiao_robot_board1.jpg" style={{width:320, height:'auto'}}/></div></td>
  </tr>
  <tr>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7054" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> 今すぐ入手 🖱️</font></span></strong></a></div></td>
    <td><div class="get_one_now_container" style={{textAlign:'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/catalog/product/view/id/7055" target="_blank"><strong><span><font color={'FFFFFF'} size={'4'}> 今すぐ入手 🖱️</font></span></strong></a></div></td>
  </tr>
</table>
</div>

## 概要

2 つのサンプルがあります。簡単な方から始めましょう — まずブラウザページから車を操作し、その次に BLE ツールから操作します。どちらも手順は同じ 3 ステップです：書き込む、接続する、走らせる。

- **[アプリケーション 1: ブラウザから操作](#app-1-browser)** — ボードが Wi-Fi 経由で自分自身のページを配信します。インストールするものはありません。
- **[アプリケーション 2: BLE コマンド送信](#app-2-ble)** — ボードが BLE ペリフェラルになり、任意の BLE クライアントからコマンドを書き込めます。

どちらのプロジェクトも [example repository](https://github.com/Seeed-Projects/XIAO-Robot-Kit) にあり、それぞれ 1 つのフォルダに入っています。車の動きを変えたいときはここを開きます。ピン配置、配線、電源については [Getting Started](https://wiki.seeedstudio.com/ja/xiao_robot_kit_getting_started/) と [Hardware Experiments](https://wiki.seeedstudio.com/ja/xiao_robot_kit_hardware_experiments/) で説明しています。

## アプリケーション 1: Wi-Fi 経由でブラウザから操作する {#app-1-browser}

このプロジェクトを書き込むと、キットは Web サーバーになります。配信されるページがそのままリモコンなので、インストールするアプリも追加するライブラリもありません。

### 必要な部品

- **XIAO Robot Kit** 一式と、充電済みバッテリーを接続した **バッテリーコネクタ** — モーターは USB ポートが供給できる以上の電流を引きます
- ボードと同じ Wi-Fi ネットワークに接続されたスマートフォンまたはノート PC
- [Getting Started](https://wiki.seeedstudio.com/ja/xiao_robot_kit_getting_started/) で説明しているように、**esp32 core 3.x** をインストール済みの Arduino IDE
- このソフトが動く車体 — 3D データを印刷したい場合は、[Getting Started](https://wiki.seeedstudio.com/ja/xiao_robot_kit_getting_started/#resources) の **Resources** セクション内、**Mechanical Design** にあります

### Wi-Fi を設定する

Wi-Fi の設定は 1 か所だけです。`WIFI_SSID` と `WIFI_PASS`、`examples/xiao_robot_kit_web_remote/src/app/car_config.h` の先頭にある 2 行で、どちらも `HelloWorld` に設定されています。これらを自分のネットワーク名とパスワードに置き換えてください — ルーターの設定と両方が一致して初めてボードは参加し、別のネットワーク向けに再書き込みすると、起動時にボードが表示するアドレスも変わります。

:::tip
ボードが参加できるのは **2.4 GHz** のネットワークだけです。ルーターが 2.4 GHz と 5 GHz を同じ名前で公開している場合は、2.4 GHz 側に専用の SSID を与え、その SSID を使ってください。
:::

### プロジェクトを書き込む

- Arduino IDE で `examples/xiao_robot_kit_web_remote/xiao_robot_kit_web_remote.ino` を開きます。
- **ツール > ボード** を `XIAO_ESP32S3_PLUS` に設定します。
- **ツール > シリアルポート** を、ボードを接続したときに現れたポートに設定します。
- **アップロード**（→）をクリックします。

### ページを開く

シリアルモニタを 115200 ボーで開きます。ボードがネットワークに参加すると、割り当てられた IP とページのアドレスの 2 行を出力します。アドレスはルーターが配布するものなので、下のスクリーンショットにあるものと同じにはなりません。

自分のログに出ているアドレスをコピーしてブラウザに貼り付けてください。そのアドレスなら必ず動作します。

まずは `http://xiaorobot.local` を試してみてください。入力が短くて済みますし、ファームウェア自身が mDNS で名前をアナウンスするため、IP が変わっても有効です。一部のネットワークでは mDNS がブロックされて名前解決できないことがあります — その場合はログに出ている IP が唯一の入り口です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_serial_log.jpg" style={{width:700, height:'auto'}}/></div>

### 操作してみる

1. 車の電源を入れ、3〜5 秒間そのまま静止させます。ジャイロがゼロレートを連続して読み取るためで、測定が乱れた場合は 1 回だけ再試行されます。
2. 進行方向キーを押し続けて走らせ、離すと停止します。
3. 車を持ち上げたりぶつけたりしたときは、ページ上の **CALIBRATE** を押し、*Calibrating* の表示が消えるまで静止させてください — これがジャイロのゼロ点を取り直す操作です。
4. 中央のキーを押すと即座に停止します — スペースキーと Esc キーも同じ動作です。
5. **SET FORWARD** は現在の向きを新しい前進方向として記憶し、**HOLD** はキーを押していない間も直前の方向を維持します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_phone_driving.gif" style={{width:320, height:'auto'}}/></div>

### 見えるはずの動作

- テレメトリは 1 秒間に 5 回届き、ログウィンドウにはファームウェアが出力する内容がすべてミラー表示されるので、USB ケーブルをつながなくても車の様子を監視できます。
- バッテリー行には電圧の横に生の ADC カウントが表示されます。例：`ADC 2312 · 8.47 V`。
- Wi-Fi リンクが切れると、車は自動的に 1.5 秒以内に停止します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app1_page_on_phone.jpg" style={{width:320, height:'auto'}}/></div>

:::tip
バッテリー電圧の検出は **バッテリーコネクタ** 側にあり、5 V 入力側にはありません。BQ25886 PMIC がパックを充電しつつ昇圧するため、USB-C だけを接続した状態でもそのコネクタではすでに 8.3〜8.4 V を示します — 8.5 V は正常であり、キャリブレーションエラーではありません。ファームウェアでは 8.40 V を満充電、6.00 V を空とみなします。
:::

## アプリケーション 2: ツールから BLE コマンドを送る {#app-2-ble}

こちらは Arduino スケッチではなく ESP-IDF プロジェクトです。キットを 1 つだけ書き込み可能なキャラクタリスティックを持つ BLE ペリフェラルにし、そこへ書き込んだ内容を `robot>` シェルが受け付けるのと同じコマンドとして実行します — つまり、手元のスマートフォンが既存ファームウェアのリモコンになります。

### 必要な部品

- **XIAO Robot Kit** 一式と USB-C ケーブル
- **ESP-IDF 拡張機能** と ESP-IDF **v6.1** をインストールした **VS Code**
- nRF Connect など、スマートフォン用の BLE スキャナアプリ
- このソフトが動く車体 — 3D データを印刷したい場合は、[Getting Started](https://wiki.seeedstudio.com/ja/xiao_robot_kit_getting_started/#resources) の **Resources** セクション内、**Mechanical Design** にあります

### ファームウェアを書き込む

- フォルダ `examples/xiao_robot_kit_ble_control` を右クリックし、**Open with Code** を選びます — ここから先は拡張機能がプロジェクトを引き継ぎます。
- ターゲットを尋ねられたら `esp32s3` を選び、ポートを尋ねられたらボードを接続したときに現れたものを選びます。
- ESP-IDF ステータスバーの **Build** を押し、その後 **Flash** を押します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_idf_build_bar.jpg" style={{width:700, height:'auto'}}/></div>

他に設定する必要はありません。16 MB フラッシュ、8 MB PSRAM、USB Serial/JTAG コンソールはすでに `sdkconfig.defaults` に固定されています。

書き込みが終わったらモニタを開きます — `robot>` プロンプトが表示されます。`drive 20 20` と入力し、続けて `stop` と入力します。車がケーブルをまたいで走るようならファームウェアは正常で、残りの問題は無線側にあります。

### 接続して書き込む

1. **XIAO Robot Kit** をスキャンして接続します — 下のスクリーンショットでは **nRF Connect** を使用しており、このアプリについては [Hardware Experiments の実験 2](https://wiki.seeedstudio.com/ja/xiao_robot_kit_hardware_experiments/#exp-2-ble) で詳しく説明しています。
2. サービス `a2f39c10-7e4b-4d21-8a61-0f3bc9d15001` を開き、その下にある 1 つのキャラクタリスティック `a2f39c11-7e4b-4d21-8a61-0f3bc9d15001` を選んで、通知をサブスクライブします。
3. 書き込み形式を **UTF-8** のままにして、`drive 20 20` と書き込みます。

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_scan.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write_format.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

両方の車輪が回転し、キャラクタリスティックから `OK|drive 20 20|$` という通知が返ってきます。`stop` と書き込むと走行が終了します。

<table align="center" style={{display:'table', tableLayout:'fixed', width:'100%'}}>
<tr>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_write.jpg" style={{width:'100%', height:'auto'}}/></div></td>
  <td style={{padding:'4px'}}><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/xiao_gadgets_xiao_robot_kit/Application/Image/app2_ble_reply.jpg" style={{width:'100%', height:'auto'}}/></div></td>
</tr>
</table>

シェルが知らないコマンドには `ERR|UNKNOWN|$`、実行中に失敗したコマンドには `ERR|EXEC|$`、63 バイトを超える書き込みには `ERR|LENGTH|$` が返ります — 1 回の書き込みで運べるのは 63 バイトだけなので、フル長のコマンドには ATT MTU 66 が必要です。

ボードは工場出荷時の名前が **XIAO Robot Kit** です。`btname set XIAO-Robot-Kit-01` と書き込むことで名前を変更できます。`A-Z`、`a-z`、`0-9`、`.`, `_`, `-` からなる 1〜26 文字で、NVS に保存されるため、電源のオン・オフや再書き込みを行っても保持されます。

### 試してみる価値のあるコマンド

<table align="center" style={{display:'table', width:'100%'}}>
  <thead>
    <tr><th>Command</th><th>動作内容</th></tr>
  </thead>
  <tbody>
    <tr><td>`drive <left> <right>`</td><td>オープンループ PWM、範囲は `-100`〜`100`、`stop` するまで連続動作</td></tr>
    <tr><td>`speed <left> <right>`</td><td>エンコーダ PID に対して同じ範囲を指定：`100` は 5766 カウント/秒を要求</td></tr>
    <tr><td>`stop`</td><td>実行中の動作をすべてキャンセルし、両輪の電源を切る</td></tr>
    <tr><td>`move_forward`, `spin_clockwise`</td><td>IMU 計測：1 秒間の直進、または 360° のその場回転</td></tr>
    <tr><td>`rgb <r> <g> <b>`</td><td>10 ピクセルのライトストリップ</td></tr>
  </tbody>
</table>

ファームウェアは合計 45 個のコマンドを受け付けます。リポジトリ内の `examples/xiao_robot_kit_ble_control/README.md` にそれぞれすべてのコマンドが記載されています。各コマンドは `robot>` シェルでも動作し、ここが最速でデバッグできる場所です。

### 安全上の注意

- 最初のテストでは車輪を机から持ち上げ、電源スイッチにすぐ手が届くようにしてください。
- アイドルタイムアウトはありません：`drive`、`speed` およびプリセットは、`stop` もしくは別の drive コマンドが届くまで動作し続けます。
- BLE の切断または NimBLE のリセットが発生すると、すべてのモーターが停止し、実行中のプリセットはキャンセルされます。

## FAQ

### Q1: ブラウザでページが開かない

A: まずシリアルログを確認してください。IP 行がない場合、ボードはネットワークに参加できていません — SSID、パスワード、および 2.4 GHz 帯を確認してください。ログに IP が表示されているにもかかわらずページが読み込めない場合は、リクエストがボードに届いていません。アドレスの誤り、別のネットワークに接続されているスマートフォン、あるいは AP アイソレーションが有効になっているルーターなどが原因として考えられます。

## 技術サポート & 製品ディスカッション

弊社製品をお選びいただきありがとうございます。お客様が弊社製品をできるだけスムーズにご利用いただけるよう、さまざまなサポートをご用意しています。お好みやニーズに合わせてお選びいただける複数のコミュニケーションチャネルを提供しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>