---
description: reTerminal E1004 は、ESP32-S3 を搭載した13.3インチのオープンソースフルカラー電子ペーパーディスプレイで、E Ink® Spectra™ 6 技術と SenseCraft Seeedash に対応しています。
title: reTerminal E1004 入門ガイド
sidebar_position: 5
keywords:
  - reTerminal E1004
  - 電子ペーパーディスプレイ
  - ESP32-S3
  - SenseCraft Seeedash
  - E Ink Spectra 6
  - スマートホームダッシュボード
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/mainpic2.jpeg
slug: /getting_started_with_reterminal_e1004
sku: 100064156
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-01-29'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1004/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal E1004 入門ガイド

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/mainpic2.jpeg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1004-p-6692.html" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

:::tip 開発環境を構築せずにデモを試す
開発環境を構築する前に、プロジェクトの完成イメージをすばやく確認したり、基本的なデモファームウェアを試したりするには、**[reTerminal E シリーズ ファームウェアハブ](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)** を開いてください。対応する reTerminal E シリーズのデバイスを選択し、ブラウザから直接デモファームウェアを書き込めます。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> ファームウェア書き込みツール 🖱️</font></span></strong>
    </a>
</div><br />
:::

## はじめに

reTerminal E1004 は、最大6か月のバッテリー駆動が可能な13.3インチのオープンソースフルカラー電子ペーパーディスプレイです。ESP32-S3 を搭載し、ノーコード UI プラットフォームの SenseCraft Seeedash に標準対応しているため、ダッシュボードを簡単に作成できます。また、[ESPHome](/ja/reterminal_e10xx_with_esphome) を介した Home Assistant、Arduino、ESP-IDF にも対応し、さらなる開発が可能です。E Ink® Spectra™ 6 フルカラー電子ペーパーディスプレイを搭載し、デジタルフォトフレームやカラフルなダッシュボード表示に最適です。E1004 のディスプレイドライバーには ESPHome **2026.7.0 以降**が必要です。

### 特長

- 高解像度で美しく、すぐに使える E Ink® Spectra™ 6 カラー電子ペーパーディスプレイ
- SenseCraft Seeedash によるノーコード UI 設計とデプロイ
- ライブデータ同期に対応した画像スライドショーと数か月持続するバッテリー
- さまざまな場面の装飾や表示のニーズに対応

## 仕様

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">項目</th>
			<th align="center">説明</th>
		</tr>
		<tr>
			<td align="center"><strong>製品名</strong></td>
			<td align="center">reTerminal E1004</td>
		</tr>
		<tr>
			<td align="center"><strong>プロセッサ</strong></td>
			<td align="center">ESP32-S3、8MB PSRAM 搭載</td>
		</tr>
		<tr>
			<td align="center"><strong>ストレージ</strong></td>
			<td align="center">32MB フラッシュ、Micro SD カード対応（最大32GB、16GB 付属）</td>
		</tr>
		<tr>
			<td align="center"><strong>ディスプレイ</strong></td>
			<td align="center">13.3インチ Spectra™ 6 フルカラー電子ペーパー</td>
		</tr>
		<tr>
			<td align="center"><strong>解像度</strong></td>
			<td align="center">1200 x 1600 ピクセル</td>
		</tr>
		<tr>
			<td align="center"><strong>無線接続</strong></td>
			<td align="center">2.4GHz 802.11 b/g/n Wi-Fi、Bluetooth 5.0</td>
		</tr>
		<tr>
			<td align="center"><strong>センサー</strong></td>
			<td align="center">温度・湿度センサー</td>
		</tr>
		<tr>
			<td align="center"><strong>音声</strong></td>
			<td align="center">ブザー（音声アラート）</td>
		</tr>
		<tr>
			<td align="center"><strong>バッテリー</strong></td>
			<td align="center">5000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>電源入力</strong></td>
			<td align="center">USB-C 5V / 1A</td>
		</tr>
		<tr>
			<td align="center"><strong>動作温度</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>寸法</strong></td>
			<td align="center">376mm x 311mm x 40mm</td>
		</tr>
	</table>
</div>

## 用途

- **低消費電力の電子フォトフレーム：** 毎日の充電を気にすることなく、高解像度の家族写真やアートを紙のような質感で表示できます。
- **家族向け情報ボード：** カレンダー、通知、天気、ニュースをスタイリッシュな常時表示で確認できます。
- **ホームオートメーションダッシュボード：** Home Assistant を介してスマートホームのリアルタイムデータ（温度、湿度、空気質）を可視化できます。
- **スマートオフィスディスプレイ：** 会議室の予定、空き状況、道案内を表示できます。
- **小売店・公共施設向けサイネージ：** 省エネルギーでメニュー、スケジュール、使用状況を表示できます。
- **教育・プロトタイピング：** IoT、組み込みシステム、UI 設計の学習に最適なプラットフォームです。

## ハードウェア概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/209.png" style={{width:1000, height:'auto'}}/></div>

1. **電子ペーパーディスプレイ：** 13.3インチ E Ink® Spectra™ 6 フルカラー電子ペーパーの表示領域です。
2. **タッチボタン：** 前面ベゼルにある静電容量式タッチボタンで、画面の更新やページ移動（前へ / 次へ）に使用します。
3. **ページ送り / 戻し / 更新ボタン：** 背面にある物理ボタンで、ページの切り替えや電子ペーパーディスプレイの手動更新に使用します。
4. **赤色充電 LED：** バッテリーの充電状態を示します。
5. **USB-C データ・充電ポート：** デバイスの充電とデータ転送に使用します。
6. **電源スイッチ：** デバイスの電源をオンまたはオフにします。
7. **緑色ステータス LED：** 現在の動作状態またはシステム状態を示します。
8. **リセットボタン：** デバイスのリセットに使用します。
9. **ブートボタン：** ブート / ファームウェアダウンロードモードへの移行に使用します。
10. **拡張ポート：** 外部センサー、モジュール、周辺機器向けに VDD、GND、UART、I2C、GPIO、ADC 接続を提供する 2 × 4 ピンヘッダーです。
11. **スタンド取り付け用インサート：** デバイスをスタンドに固定するための背面のねじ穴です。

## はじめに

reTerminal E1004 には、パーソナライズされたダッシュボードを簡単に設計・デプロイできるノーコードプラットフォーム、**SenseCraft Seeedash** に対応したファームウェアがプリインストールされています。

### 事前準備

**ステップ 1.** reTerminal E1004 を開封し、すべての付属品が揃っていることを確認します：

- reTerminal E1004 本体
- USB-C ケーブル
- クイックスタートガイド
- ドライバー
- ねじ
- 金属製スタンド（縦置きと横置きの両方に対応）

**ステップ 2.** （任意）金属製スタンドを取り付け、デバイスを縦置きまたは横置きにします：

パッケージに付属する金属製スタンドを用意します。スタンドは reTerminal E1004 背面のねじ穴を使用して取り付けます。縦置きの場合は縦向きに取り付け、横置きの場合は90°回転させて別のねじ穴に取り付けます。付属のドライバーとねじでスタンドを固定します。取り付け後、reTerminal E1004 を平らな場所に置くと、選択した向きでスタンドが本体を支えます。

<div class="table-center">
<iframe width="600" height="380" src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/213.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

**ステップ 3.** （任意）microSD カードを交換または取り外します。

reTerminal E1004 には16GB の microSD カードが取り付け済みのため、ほとんどの場合、ご自身でカードを挿入する必要はありません。別のカードに交換したり、カードを取り出したりする場合は、以下の動画を参照してください。

<div class="table-center">
<iframe width="600" height="380" src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/214.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
reTerminal E シリーズの電子ペーパーディスプレイは、FAT32 形式でフォーマットされた最大32GB の MicroSD カードにのみ対応しています。  
32GB の SD カードは、初期状態では exFAT でフォーマットされています。FAT32 にフォーマットすると、正常にマウントして画像の保存に使用できます。
:::

**ステップ 4.** （任意）必要に応じて USB ドライバーをインストールします：

お使いのオペレーティングシステムによっては、reTerminal E1004 と正常に通信するために USB ドライバーのインストールが必要になる場合があります：

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Windows 11 には通常、ドライバーが標準で含まれています
- Windows 10 以前のバージョンでは、[WCH 公式サイト](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)から CH341 ドライバーをダウンロードしてインストールする必要がある場合があります

</TabItem>

<TabItem value="MacOS" label="MacOS">

[WCH 公式サイト](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)から CH34X ドライバーをダウンロードしてインストールします

</TabItem>

<TabItem value="Linux" label="Linux">

最近の Linux ディストリビューションのほとんどには、必要なドライバーが標準で含まれています

</TabItem>
</Tabs>

### 電源を入れる

**ステップ 1.** 電源スイッチを**オン**の位置にスライドして、デバイスの電源を入れます。電源スイッチは本体の背面にあります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/215.gif" style={{width:600, height:'auto'}}/></div>

**ステップ 2.** 初回起動時に、デバイスに製品情報とネットワーク設定の手順が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/212.png" style={{width:400, height:'auto'}}/></div><br />

**ステップ 3.** 緑色のユーザー LED が約3秒間点灯し、デバイスの電源が入り、初期化中であることを示します。デバイスを30秒間操作しないと、電力を節約するために自動的にスリープモードに入り、LED が消灯します。

:::tip
そのため、この間に次のネットワーク設定手順を完了する必要があります。デバイスがスリープ状態になると、デバイスのホットスポットを検出できなくなります。その場合は、前面ベゼルの**更新**タッチボタン、または本体背面の**更新**物理ボタンを押すと、デバイスをスリープ状態から復帰できます。
:::

### ネットワーク設定

<Tabs>
<TabItem value="Network Setup via PC" label="PC からのネットワーク設定" default>

**ステップ 1.** スマートフォンまたはコンピューターからデバイスの Wi-Fi アクセスポイントに接続します。アクセスポイント名は画面に表示されます（パスワードは不要です）。ネットワーク名は `reTerminal E1004-{MAC Address}` です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**ステップ 2.** 接続すると、スマートフォンは自動的に Wi-Fi 設定ページにリダイレクトされます。リダイレクトされない場合は、ブラウザを開いて `192.168.4.1` にアクセスしてください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**ステップ 3.** ローカルの Wi-Fi ネットワークを選択してパスワードを入力し、"Connect" をクリックします。

:::note
reTerminal E シリーズの電子ペーパーディスプレイは、2.4GHz の Wi-Fi ネットワークのみをサポートし、5GHz やその他の帯域には対応していません。
:::

**ステップ 4.** 接続に成功すると、デバイスから確認音が鳴り、ペアリングコードの画面が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/213.png" style={{width:400, height:'auto'}}/></div>

### SenseCraft プラットフォームへの接続

**ステップ 1.** ウェブブラウザで [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) にアクセスし、アカウントを作成するかサインインします。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />


**ステップ 2.** 左側のサイドバーで **Device** をクリックしてデバイスページを開き、左上の **+ New Device** ボタンをクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**ステップ 3.** デバイスに名前を付け、デバイスの画面に表示されているペアリングコードを入力して、**Create** をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1004/12.jpg" style={{width:1000, height:'auto'}}/></div>

**ステップ 4.** ペアリングが完了すると、最初のダッシュボードを作成するよう促すメッセージがデバイスに表示されます。

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Seeedash アプリによるネットワーク設定">

SenseCraft Seeedash アプリでは、reTerminal E1004 を Bluetooth 経由で追加し、同じ手順で Wi-Fi を設定できます。

**ステップ 1.** [SenseCraft アプリのページ](https://sensecraft.seeed.cc/hmi/tools/app)からアプリをダウンロードするか、App Store または Google Play で **Seeedash** を検索し、SenseCraft アカウントでサインインします。

**ステップ 2.** **Devices** ページで **Connect Device** → **Scan device** をタップし、一覧から reTerminal E1004 を選択します。

**ステップ 3.** **Connected Successfully** が表示されたら、**Connect Wi-Fi Network** をタップし、2.4 GHz の Wi-Fi ネットワークを選択してパスワードを入力します。

バインド、Wi-Fi、日常的な使用方法の詳細については、[アプリのバインドと使用方法](#アプリのバインドと使用方法)を参照してください。

</TabItem>
</Tabs>

### ファームウェアの更新

デバイスが SenseCraft アカウントに正常に追加されると、プラットフォームがファームウェアのバージョンを自動的に確認します。新しいファームウェアが利用可能な場合は、更新を促すメッセージが表示されます。

ファームウェアのバージョンは、いつでも手動で確認できます：

**ステップ 1.** **Device** ページで reTerminal E1004 を見つけて詳細を表示し、**現在のファームウェアバージョン**を確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**ステップ 2.** 左側のサイドバーで **Tools** をクリックし、**Firmware Flasher** タブを開いて、このデバイスで利用可能な**最新のファームウェアバージョン**を確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**ステップ 3.** 現在のバージョンが最新バージョンより古い場合は、Firmware Flasher ページの 3 つの手順に従って更新します：

1. **デバイスを選択** — USB-C ケーブルで reTerminal E1004 をコンピューターに接続し、電源スイッチが**オン**になっていることを確認してから、**Select** をクリックして一覧からデバイスを選択します。

2. **ファームウェアを選択** — リリースオプションのドロップダウンから最新のファームウェアを選択します。

3. **書き込み** — **Flash** をクリックし、更新が完了するまで待ちます。**Full Flash** は、デバイスを工場出荷時の状態にリセットする場合にのみ有効にしてください（すべてのデータ、設定、デザインが消去されます）。

:::note

1. ファームウェアを更新することで、最適なパフォーマンスと最新機能を利用できます。

2. デバイスがシャットダウンまたはスリープ状態の場合、ファームウェアを正常に書き込むことはできません。デバイスの正しいポートを選択してもファームウェアの書き込みが進まない場合は、本体の **Refresh** ボタンを押してデバイスをスリープから復帰させ、再度お試しください。

3. 設定を維持するには、**通常の Flash を実行**してください。Wi-Fi、デプロイ済みのデザイン、画像が保持されます。**初期状態からやり直すには Full Flash を実行**してください。すべてのデータ、設定、デザインが消去され、工場出荷時の状態になります。

:::

### アプリのバインドと使用方法

**SenseCraft Seeedash アプリ**（v1.4.0）を使用すると、reTerminal E1004 を Bluetooth 経由で追加し、Wi-Fi に接続して、スマートフォンからコンテンツを管理できます。このアプリは reTerminal E1001～E1004 および reTerminal Sticky に対応しています。デバイスにはファームウェア **v2.0.0 以降**が必要です。

:::note
アプリと SenseCraft Seeedash ウェブプラットフォームでは、同じ SenseCraft アカウントを使用します。ウェブのワークスペースで作成したデザインは、アプリにも表示されます。
:::

:::note
アプリのスクリーンショットでは、reTerminal Sticky と reTerminal E1001 を例として使用しています。バインドの手順と設定画面の構成は、reTerminal E1001～E1004 で共通です。
:::

#### 始める前に

- [SenseCraft アプリのページ](https://sensecraft.seeed.cc/hmi/tools/app)からアプリをダウンロードしてインストールするか、App Store（iOS）または Google Play（Android）で **Seeedash** を検索します。
- Google、Apple、GitHub、またはメールアカウントでサインインします。利用規約とプライバシーポリシーに同意します。
- スマートフォンの Bluetooth を有効にし、アプリに Bluetooth の使用を許可します。
- reTerminal E1004 の電源を入れ、近くに置きます。デバイスにはファームウェア v2.0.0 以降が必要です。
- バインド中に Wi-Fi に接続する場合は、2.4 GHz の Wi-Fi 名とパスワードを用意します。

#### reTerminal E1004 のバインド

**ステップ 1.** **Devices** ページで **Connect Device** をタップし、**Scan device** を選択します。デバイスがまだ追加されていない場合、ページには **No Devices Connected** と表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 2.** **Searching for devices...** と表示されている間待ち、一覧から reTerminal E1004 を選択します。各項目にはデバイス名とシリアル番号が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 3.** アプリに **Connecting to device...** と表示され、デバイスの画面を確認するよう求められます。

**ステップ 4.** **Connected Successfully** が表示されたら、すぐに Wi-Fi を設定するには **Connect Wi-Fi Network** を、後で設定するには **Skip Wi-Fi setup** を選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 5.** 一覧から 2.4 GHz の Wi-Fi ネットワークを選択し、パスワードを入力して **Connect** をタップします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 6.** デバイスが接続されると、**Devices** ページに表示され、ダッシュボードが開きます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
**Skip Wi-Fi setup** を選択した場合、デバイスは Bluetooth 経由で接続されたままになります。リモートコンテンツやファームウェア更新などの一部のクラウド機能は、デバイスを Wi-Fi に接続した後にのみ利用できます。
:::

:::note
Bluetooth の設定画面を再度開くには、デバイスをスリープから復帰させ、**上下両方のページキーを同時に長押し**します。その後、アプリで **Device Settings > Wi-Fi Settings** を開きます。
:::

#### アプリでできること

- **デバイスホームとプレイリスト** — デバイスの表示内容を確認し、写真やデザインを追加して、**Apply** をタップするとプレイリストがデバイスに送信されます。コンテンツを追加しただけでは、適用するまでデバイスの表示は変わりません。
- **デバイス設定** — デバイス名の変更、Wi-Fi の切り替え、更新間隔の設定、ブザーの消音、省電力モードの有効化、ファームウェアの更新、デバイスの共有、アカウントからの削除ができます。
- **デバイスの共有** — 6 桁の共有コードを使って、別の SenseCraft アカウントを招待できます。
- **ファームウェアの更新** — 新しいファームウェアバージョンが利用可能になったら、アプリ内の案内に従います。更新中はデバイスを近くに置き、Bluetooth 接続を維持してください。
- **ウェブとアプリ** — ウェブのワークスペースで作成したデザインは、アプリにも表示されます。ウェブ専用のコンポーネントを使用するデザインには **Web Only** と表示されます。

**Device Settings** ページでは、デバイス情報、共有、省電力、Wi-Fi、ファームウェア更新をまとめて管理できます：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### 詳しく見る

詳しい手順については、SenseCraft Seeedash アプリの公式ドキュメントを参照してください：

- [アプリのクイックスタート](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [デバイス一覧と互換性](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [デバイスホームとプレイリスト](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [写真とデザイン](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [デバイス設定と Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [デバイスの共有](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## reTerminal E1004 にコンテンツを表示する

デバイスをペアリングしたら、好きなコンテンツを表示できます。数回クリックするだけで reTerminal E1004 に表示するコンテンツをデザインして配信できる、ノーコードのクラウドプラットフォーム **SenseCraft Seeedash** をおすすめします。

SenseCraft Seeedash には、詳しいチュートリアルや機能のドキュメントを掲載した専用の Wiki があります。アカウントの設定、ファームウェアの書き込み、エディターの高度な使い方、配信などの詳しいガイドについては、以下を参照してください：

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

この記事は製品の**入門ガイド**であるため、同じ内容は繰り返しません。以下では、reTerminal E1004 にコンテンツをすばやく表示する方法のみを紹介します。

### ホーム — コミュニティのテンプレートから始める

画面にコンテンツを表示する最も簡単な方法は、用意されたテンプレートを使うことです。SenseCraft Seeedash の **Home** ページには、コミュニティが提供する豊富なテンプレートがあり、その数は増え続けています。ダッシュボード、時計、天気パネル、名言集、カレンダー、フォトフレームなどから選べます。ギャラリーを閲覧して好きなデザインを選び、ワンクリックで reTerminal E1004 に配信できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### ワークスペース — 独自のコンテンツを管理・デザインする

**Workspace** ページでは、現在紐付けられているデバイスに表示するすべてのページとコンテンツを管理します。ここでは次の操作ができます：

- 独自のデザインページを一から作成して配置する
- 画像をアップロードしてスライドショーにまとめる
- ドラッグ＆ドロップ式のエディターで、テキスト、ウィジェット、図形、データ、RSS フィード、ウェブコンテンツなどを組み合わせる
- 完成したデザインを reTerminal E1004 にワイヤレスで配信する

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

デザインを保存したら、**Deploy to Device** をクリックしてペアリング済みの reTerminal E1004 を選択すると、コンテンツがデバイスにワイヤレスで送信されます。電子ペーパーディスプレイが更新され、デザインが表示されます。

:::note
E Ink 技術の特性上、画像の完全な更新と残像の除去には数秒かかる場合があります。
:::

エディターの詳しい操作方法、ヒント、リリースノートなどについては、[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/) を参照してください。

## デバイスの操作

### 更新ボタン

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/216.jpg" style={{width:700, height:'auto'}}/></div>

更新ボタンは、デバイス前面下部の一番左、または上の画像に示すデバイス背面の位置にあります。このボタンにはいくつかの機能があります：

- **1 回押す**：ディスプレイを手動で更新し、SenseCraft プラットフォームに新しいコンテンツがあるか確認します。操作を確認するためにブザーが 1 回鳴ります。このボタンはデバイスのスリープ解除にもよく使用されます。デバイスがスリープ状態になり、ダッシュボードの更新コマンドをすぐに受信できない場合に、このボタンでスリープを解除できます。


### ナビゲーションボタン

ダッシュボードに複数のページがある場合、左右のボタンでページを切り替えられます：

- **左ボタン**：前のページに移動

- **右ボタン**：次のページに移動

### ネットワークのリセット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/217.jpg" style={{width:700, height:'auto'}}/></div>

別の Wi-Fi ネットワークに接続する場合：

**ステップ 1.** 左右両方のナビゲーションボタンを同時に 2 秒間長押しします。

**ステップ 2.** デバイスが Wi-Fi 設定モードに入ります。[ネットワーク設定](#ネットワーク設定)の手順を再度実行して、新しいネットワークに接続できます。

### LED インジケーター

- **赤色 LED**：
  - 消灯：充電完了または充電していない状態
  - 常時点灯：充電中

- **緑色 LED**：
  - 起動時に 3 秒間点灯：デバイスの電源投入中

### バッテリー駆動

バッテリーで駆動する場合：

- デバイスは更新の合間に自動的に低消費電力モードに入ります

- バッテリーの駆動時間は更新頻度によって異なります（低消費電力モードで更新間隔が 6 時間の場合、最大 6 か月）

- バッテリー残量が 20% 未満になると、画面の右上隅にバッテリー残量低下アイコンが表示されます

:::tip
バッテリー電圧を読み取るコードを自分で作成する場合は、analogRead() 関数の前に 10ms の遅延を追加すると、より正確に測定できます。
:::

### 拡張ピン

reTerminal E1004 には 8 ピンの拡張ヘッダー（J2）が搭載されており、外部センサー、モジュール、その他のハードウェアを接続してデバイスの機能を拡張できます。この拡張ヘッダーには複数の ESP32-S3 GPIO ピンと通信インターフェースが引き出されており、DIY プロジェクトの多用途な接続ポイントとして利用できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/217.png" style={{width:700, height:'auto'}}/></div>

#### 拡張ヘッダーのピン配置

拡張コネクター（J2）は 2×4 のヘッダー（部品番号 **ST-FH-254-0148-2×4P**）で、8 本のピンが 2 列に配置されています。以下のピン位置の表記では、左列を `Lx`、右列を `Rx` で示します（上の画像のように上から下へ番号が付いています）：

<div class="table-center">
	<table align="center">
		<tr>
			<th>ピン</th>
			<th>ラベル</th>
			<th>ESP32-S3 ピン</th>
			<th>種類</th>
			<th>説明</th>
		</tr>
		<tr>
			<td>L1</td>
			<td>I2C2_SCL</td>
			<td>GPIO40</td>
			<td>GPIO / I2C SCL</td>
			<td>GPIO または I2C クロック信号</td>
		</tr>
		<tr>
			<td>L2</td>
			<td>I2C1_SDA</td>
			<td>GPIO39</td>
			<td>GPIO / I2C SDA</td>
			<td>GPIO または I2C データ信号</td>
		</tr>
		<tr>
			<td>L3</td>
			<td>GND</td>
			<td>-</td>
			<td>グラウンド</td>
			<td>共通グラウンド基準</td>
		</tr>
		<tr>
			<td>L4</td>
			<td>3V3</td>
			<td>-</td>
			<td>電源</td>
			<td>外部デバイス用 3.3V 電源</td>
		</tr>
		<tr>
			<td>R1</td>
			<td>RX1</td>
			<td>GPIO42</td>
			<td>GPIO / UART RX</td>
			<td>GPIO または UART 受信（RX）信号</td>
		</tr>
		<tr>
			<td>R2</td>
			<td>TX1</td>
			<td>GPIO41</td>
			<td>GPIO / UART TX</td>
			<td>GPIO または UART 送信（TX）信号</td>
		</tr>
		<tr>
			<td>R3</td>
			<td>ADC</td>
			<td>GPIO6</td>
			<td>GPIO / ADC</td>
			<td>アナログ入力機能を備えた汎用入出力</td>
		</tr>
		<tr>
			<td>R4</td>
			<td>GND</td>
			<td>-</td>
			<td>グラウンド</td>
			<td>共通グラウンド基準</td>
		</tr>
	</table>
</div>

## トラブルシューティング

### Q1：デバイスの電源が入らない

- 電源スイッチがオンの位置にあることを確認します
- USB-C ケーブルを接続してデバイスを充電します
- 赤色 LED が常時点灯しているか確認します（充電中を示します）
- バッテリーを使用している場合は、バッテリーが正しく接続され、充電されていることを確認します

### Q2：Wi-Fi に接続できない

- 正しい Wi-Fi パスワードを入力していることを確認します
- Wi-Fi ネットワークが正常に動作していることを確認します
- Wi-Fi ルーターが 2.4GHz ネットワークに対応しているか確認します（5GHz は非対応です）
- デバイスを Wi-Fi ルーターに近づけてみます

### Q3：ディスプレイが更新されない

- 更新ボタンを押して手動で更新します
- デバイスが Wi-Fi に接続されていることを確認します（画面の隅に切断アイコンが表示されていないこと）
- SenseCraft アカウントで、ダッシュボードが正しく配信されていることを確認します
- 問題が解決しない場合は、デバイスを再起動してみます
- 再起動後もデバイスが応答しない場合は、SenseCraft Seeedash プラットフォームで対応するファームウェアを再書き込みし、デバイスが正常に更新されるか確認します

### Q4：ネットワーク接続が切断された

- デバイスは既知のネットワークへの再接続を自動的に試みます
- 再接続されると、Wi-Fi 切断アイコンが消えます
- 再接続できない場合は、上記のネットワークリセット手順に従ってください

### Q5：macOS でシリアルポート（COM）が見つからない

Mac が USB 経由で reTerminal を認識しない場合は、この簡単なガイドに従って CH340/CH340K ドライバーをインストールしてください：

**ステップ 1. ドライバーのダウンロードとインストール**
[WCH の公式ページ](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)からドライバーをダウンロードし、`CH34xVCPDriver.pkg` を実行します。 
:::tip
macOS がインストールをブロックした場合は、**System Settings → Privacy & Security** に移動し、スクロールしてブロックされた WCH ソフトウェアを見つけ、**Allow** をクリックします。
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ 2. ドライバー拡張機能の有効化（重要）**
Launchpad から **CH34xVCPDriver** アプリを開き、**Install** をクリックしてから、**System Settings → General → Login Items & Extensions → Driver Extensions** に移動します。**CH34xVCPDriver Extensions** を**オン**（青色）に切り替えます。
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ 3. 接続と確認**
デバイスの**電源スイッチがオン**になっていることを確認し、**データ通信用 USB-C ケーブル**（充電専用ではないもの）を使用します。ターミナルを開き、次を実行します：
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

出力にデバイスパスが表示されれば、ドライバーは正しくインストールされており、reTerminal を使用する準備ができています！

## リソース

- [reTerminal E1004 回路図（PDF）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004523_reTerminal%20E1004_V1.0_SCH_260105.pdf)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます！製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
