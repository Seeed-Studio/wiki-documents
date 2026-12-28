---
description: "reTerminal E1001は、ESP32-S3（8 MB OPI PSRAM）を搭載した7.5インチ800x480モノクロ電子ペーパー端末です。2000 mAhバッテリー、SHT4xセンサー、ブザー、マイク、microSDを備え、Seeedash/ESPHome/Arduinoに対応しています。"
title: reTerminal E1001 入門ガイド
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.webp
slug: /getting_started_with_reterminal_e1001
sidebar_position: 2
sku: 100073581
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2025-07-25'
updatedAt: '2026-12-11'
url: https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1001/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal E1001 入門ガイド

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/132.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1001-p-6534.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div><br />

:::tip 開発環境を構築せずにデモを試す
開発環境を構築する前にプロジェクトの成果をすばやく確認したり、基本的なデモファームウェアを試したりするには、**[reTerminal E シリーズ ファームウェアハブ](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**を開いてください。対応する reTerminal E シリーズのデバイスを選択し、ブラウザから直接デモファームウェアを書き込むことができます。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> ファームウェア書き込みツール 🖱️</font></span></strong>
    </a>
</div><br />
:::

:::caution ファームウェア更新のヒント
快適にご利用いただくため、製品を受け取ったらできるだけ早く**[ファームウェアの更新を完了する](#事前準備)**ことをお勧めします。
:::

## はじめに

reTerminal E1001 は、最大3か月の優れたバッテリー駆動時間を備えた、7.5インチのオープンソースモノクロ電子ペーパーディスプレイです。ESP32-S3 を搭載し、ノーコード UI プラットフォームの SenseCraft Seeedash に標準対応しているため、ダッシュボードを簡単に作成できます。また、Home Assistant、TRMNL 電子ペーパーダッシュボード、Arduino、ESP-IDF にも対応し、さらなる開発が可能です。スマートホームのダッシュボード表示、オフィスのディスプレイ、教育プロジェクトなど、すぐに使えるこの Seeedash デバイスは、美しい表示と柔軟なカスタマイズ性を洗練された一台にまとめています。

### 特長

- **美しく、すぐに使える電子ペーパーディスプレイ**
- **超低消費電力で3か月のバッテリー駆動**
- **SenseCraft Seeedash によるノーコード UI 設計とデプロイ**
- **主要なソフトウェアプラットフォームに対応**
- **ハードウェアとソフトウェアを柔軟にカスタマイズ**

## 仕様

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">項目</th>
			<th align="center">説明</th>
		</tr>
		<tr>
			<td align="center"><strong>製品名</strong></td>
			<td align="center">reTerminal E1001</td>
		</tr>
		<tr>
			<td align="center"><strong>プロセッサ</strong></td>
			<td align="center">ESP32-S3、8MB PSRAM 搭載</td>
		</tr>
		<tr>
			<td align="center"><strong>ストレージ</strong></td>
			<td align="center">32MB フラッシュ、Micro SD カード対応</td>
		</tr>
		<tr>
			<td align="center"><strong>ディスプレイ</strong></td>
			<td align="center">7.5インチ モノクロ</td>
		</tr>
		<tr>
			<td align="center"><strong>解像度</strong></td>
			<td align="center">800 x 480 ピクセル</td>
		</tr>
		<tr>
			<td align="center"><strong>Micro SD カード</strong></td>
			<td align="center">最大32GBの SD カードに対応、FAT32 形式</td>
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
			<td align="center"><strong>マイク</strong></td>
			<td align="center">音声対話アプリケーション用に確保</td>
		</tr>
		<tr>
			<td align="center"><strong>ブザー</strong></td>
			<td align="center">音声アラート用ブザー</td>
		</tr>
		<tr>
			<td align="center"><strong>バッテリー</strong></td>
			<td align="center">2000mAh</td>
		</tr>
		<tr>
			<td align="center"><strong>電源入力</strong></td>
			<td align="center">USB-C 5V/1A</td>
		</tr>
		<tr>
			<td align="center"><strong>動作温度</strong></td>
			<td align="center">0-40°C</td>
		</tr>
		<tr>
			<td align="center"><strong>寸法</strong></td>
			<td align="center">176mm x 120mm x 53mm（スタンドあり）/ 17mm（スタンドなし）</td>
		</tr>
	</table>
</div>

## ハードウェア概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/150.png" style={{width:1000, height:'auto'}}/></div><br />

reTerminal E1001 のハードウェアには以下が含まれます：

1. **7.5インチ電子ペーパーディスプレイ**：解像度800×480のモノクロディスプレイ
2. **ボタン**：画面を手動で操作するための、デバイス上部にあるボタン
3. **マイク**
4. **MicroSD カードスロット**：ストレージを拡張するためのスロット
5. **電源スイッチ**：デバイスの電源をオン・オフするための、背面にあるスイッチ
6. **ステータス LED**：ユーザーインジケーター（緑）
7. **電源 LED**：充電インジケーター（赤）
8. **USB-C ポート**：充電およびファームウェア更新用
9. **拡張ポート**：VDD、GND、UART、I2C、GPIO 接続を提供する8ピン拡張ヘッダー
10. **スタンド取り付け用インサート**：3D プリント製サポートスタンドを取り付けるための、デバイス背面下部にある埋め込みナット（ネジ穴）

## 入門ガイド

### 事前準備

**ステップ 1.** reTerminal E1001 を開封し、すべての付属品が揃っていることを確認します：

- reTerminal E1001 本体
- 充電・データ通信用ケーブル
- クイックスタートガイド
- 長いドライバー
- ネジ
- 3D プリント製サポートスタンド

**ステップ 2.** （任意）デバイスを立てて設置するために、3D プリント製サポートスタンドを取り付けます：

パッケージに同梱されている3D プリント製サポートスタンドを用意します。reTerminal E1001 の背面下部にある、埋め込みナットが配置された所定の取り付け位置にサポートスタンドを合わせます。長いドライバーを使い、reTerminal E1001 の背面にある埋め込みナットにネジを締めて、スタンドをデバイスに固定します。しっかりと取り付けたら、スタンドで直立状態を保てるように、reTerminal E1001 を平らな場所に置きます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

::::note
スタンドの視野角は固定されており、調整できません。この固定位置は、ほとんどの使用場面で最適な視認性が得られるように設計されています。
::::

**ステップ 3.** （任意）デバイスをデジタルフォトフレームとして使用する場合や、追加のストレージが必要な場合は、microSD カードを挿入します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/133.jpg" style={{width:700, height:'auto'}}/></div>

:::note
reTerminal E シリーズの電子ペーパーディスプレイは、FAT32 形式で最大32GBの MicroSD カードにのみ対応しています。  
32GBの SD カードは、初期状態では exFAT 形式でフォーマットされています。FAT32 にフォーマットし直すと、正常にマウントして画像の保存に使用できます。
:::

**ステップ 4.** （任意）必要に応じて USB ドライバーをインストールします：

お使いのオペレーティングシステムによっては、reTerminal E1001 と正常に通信するために USB ドライバーのインストールが必要になる場合があります：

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

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/135.gif" style={{width:700, height:'auto'}}/></div>

**ステップ 2.** 初回起動時には、製品情報とネットワーク設定の手順が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/1.png" style={{width:600, height:'auto'}}/></div><br />

**ステップ 3.** 緑色のユーザー LED が約30秒間点灯し、デバイスの電源が入り、初期化中であることを示します。デバイスを30秒間操作しないと、電力を節約するために自動的にスリープモードに入り、LED が消灯します。

:::tip
そのため、この間に次のネットワーク設定手順を完了する必要があります。デバイスがスリープ状態になると、デバイスのホットスポットを検出できなくなります。その場合は、デバイスの緑色のウェイクボタンを1回押すと、デバイスを復帰させることができます。
:::

### ネットワーク設定

<Tabs>
<TabItem value="Network Setup via PC" label="PC からのネットワーク設定" default>

**ステップ 1.** スマートフォンまたはコンピューターから、デバイスの Wi-Fi アクセスポイントに接続します。AP 名が画面に表示されます（パスワードは不要です）。ネットワークの接続情報は `reTerminal E1001-{MAC Adress}` です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/5.png" style={{width:400, height:'auto'}}/></div><br />

**ステップ 2.** 接続すると、スマートフォンは自動的に Wi-Fi 設定ページにリダイレクトされます。リダイレクトされない場合は、ブラウザを開いて `192.168.4.1` にアクセスします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/6.png" style={{width:700, height:'auto'}}/></div><br />

**ステップ 3.** ローカルの Wi-Fi ネットワークを選択してパスワードを入力し、"Connect" をクリックします。

:::note
reTerminal E シリーズの電子ペーパーディスプレイは、2.4GHz の Wi-Fi ネットワークにのみ対応しており、5GHz やその他の周波数帯には対応していません。
:::

**ステップ 4.** 接続に成功すると、デバイスから確認音が鳴り、ペアリングコードの画面が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/136.png" style={{width:600, height:'auto'}}/></div>

### SenseCraft プラットフォームへの接続

**ステップ 1.** ウェブブラウザで [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) にアクセスし、アカウントを作成するかサインインします。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://sensecraft.seeed.cc/hmi" target="_blank" rel="noopener noreferrer">
            <strong><span><font color={'FFFFFF'} size={"4"}> SenseCraft Seeedash 🖱️</font></span></strong>
    </a>
</div><br />

**ステップ 2.** 左側のサイドバーで **Device** をクリックしてデバイスページを開き、左上の **+ New Device** ボタンをクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/200.png" style={{width:600, height:'auto'}}/></div>

**ステップ 3.** デバイスに名前を付け、デバイスの画面に表示されたペアリングコードを入力して、**Create** をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**ステップ 4.** ペアリングが完了すると、最初のダッシュボードの作成を促すメッセージがデバイスに表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/3.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Seeedash アプリによるネットワーク設定">

SenseCraft Seeedash アプリでは、Bluetooth 経由で reTerminal E1001 を追加し、同じ手順の中で Wi-Fi を設定できます。

**ステップ 1.** [SenseCraft アプリのページ](https://sensecraft.seeed.cc/hmi/tools/app)からアプリをダウンロードするか、App Store または Google Play で **Seeedash** を検索し、SenseCraft アカウントでサインインします。

**ステップ 2.** **Devices** ページで **Connect Device** → **Scan device** をタップし、一覧から reTerminal E1001 を選択します。

**ステップ 3.** **Connected Successfully** が表示されたら、**Connect Wi-Fi Network** をタップし、2.4 GHz の Wi-Fi ネットワークを選択してパスワードを入力します。

バインド、Wi-Fi、日常的な使用方法の詳細については、[アプリのバインドと使用方法](#アプリのバインドと使用方法)を参照してください。

</TabItem>
</Tabs>

### ファームウェアの更新

デバイスが SenseCraft アカウントに正常に追加されると、プラットフォームがファームウェアのバージョンを自動的に確認します。新しいファームウェアがある場合は、更新を促すメッセージが表示されます。

ファームウェアのバージョンは、いつでも手動で確認できます：

**ステップ 1.** **Device** ページで reTerminal E1001 を見つけて詳細を表示し、**現在のファームウェアバージョン**を確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/201.png" style={{width:350, height:'auto'}}/></div>

**ステップ 2.** 左側のサイドバーで **Tools** をクリックし、**Firmware Flasher** タブを開いて、このデバイスで利用可能な**最新のファームウェアバージョン**を確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**ステップ 3.** 現在のバージョンが最新バージョンより古い場合は、Firmware Flasher ページの 3 つの手順に従って更新します：

1. **デバイスを選択** — USB-C ケーブルで reTerminal E1001 をコンピューターに接続し、電源スイッチが**オン**になっていることを確認してから、**Select** をクリックして一覧からデバイスを選択します。

2. **ファームウェアを選択** — リリースオプションのドロップダウンから最新のファームウェアを選択します。

3. **書き込み** — **Flash** をクリックし、更新が完了するまで待ちます。**Full Flash** は、デバイスを工場出荷時の状態にリセットする場合にのみ有効にしてください（すべてのデータ、設定、デザインが消去されます）。

:::note

1. ファームウェアを更新することで、最適なパフォーマンスが得られ、最新の機能を利用できます。

2. デバイスがシャットダウンまたはスリープ状態の場合、ファームウェアを正常に書き込むことはできません。デバイスの正しいポートを選択してもファームウェアの書き込みが進まない場合は、本体上部の緑色のボタンを押してデバイスを復帰させ、再度お試しください。

3. **設定を維持するには通常の書き込みを実行してください**：Wi-Fi、デプロイ済みのデザイン、画像が保持されます。**初期状態からやり直すには Full Flash を実行してください**：すべてのデータ、設定、デザインが消去されます（工場出荷時の状態）。

:::

### アプリのバインドと使用方法

**SenseCraft Seeedash アプリ**（v1.4.0）を使用すると、Bluetooth 経由で reTerminal E1001 を追加し、Wi-Fi に接続して、スマートフォンからコンテンツを管理できます。このアプリは reTerminal E1001～E1004 および reTerminal Sticky に対応しています。デバイスにはファームウェア **v2.0.0 以降**が必要です。

:::note
アプリと SenseCraft Seeedash ウェブプラットフォームでは、同じ SenseCraft アカウントを使用します。ウェブワークスペースで作成したデザインは、アプリにも表示されます。
:::

:::note
アプリのスクリーンショットでは、reTerminal Sticky と reTerminal E1001 を例として使用しています。バインドの手順と設定画面の構成は、reTerminal E1001～E1004 で共通です。
:::

#### 始める前に

- [SenseCraft アプリのページ](https://sensecraft.seeed.cc/hmi/tools/app)からアプリをダウンロードしてインストールするか、App Store（iOS）または Google Play（Android）で **Seeedash** を検索します。
- Google、Apple、GitHub、またはメールアカウントでサインインします。利用規約とプライバシーポリシーに同意します。
- スマートフォンの Bluetooth を有効にし、アプリに Bluetooth の使用を許可します。
- reTerminal E1001 の電源を入れ、近くに置きます。デバイスにはファームウェア v2.0.0 以降が必要です。
- バインド中に Wi-Fi に接続する場合は、2.4 GHz の Wi-Fi ネットワーク名とパスワードを用意します。

#### reTerminal E1001 をバインドする

**ステップ 1.** **Devices** ページで **Connect Device** をタップし、**Scan device** を選択します。デバイスがまだ追加されていない場合は、ページに **No Devices Connected** と表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 2.** **Searching for devices...** と表示されている間待ち、一覧から reTerminal E1001 を選択します。各項目にはデバイス名とシリアル番号が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_02_search_devices.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 3.** アプリに **Connecting to device...** と表示され、デバイスの画面を確認するよう求められます。

**ステップ 4.** **Connected Successfully** が表示されたら、今すぐ Wi-Fi を設定するには **Connect Wi-Fi Network** を、後で設定するには **Skip Wi-Fi setup** を選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_03_connected_successfully.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 5.** 一覧から 2.4 GHz の Wi-Fi ネットワークを選択し、パスワードを入力して **Connect** をタップします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_04_wifi_password.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 6.** デバイスが接続されると、**Devices** ページに表示され、ダッシュボードが開きます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_05_device_home_e1001.png" style={{width:300, height:'auto'}}/></div><br />

:::tip
**Skip Wi-Fi setup** を選択した場合、デバイスは Bluetooth で接続されたままになります。リモートコンテンツやファームウェア更新などの一部のクラウド機能は、デバイスを Wi-Fi に接続した後にのみ利用できます。
:::

:::note
Bluetooth の設定画面を再び開くには、デバイスを復帰させ、**上下両方のページキーを同時に長押し**します。その後、アプリで **Device Settings > Wi-Fi Settings** を開きます。
:::

#### アプリでできること

- **デバイスホームとプレイリスト** — デバイスの表示内容を確認し、写真やデザインを追加して、**Apply** をタップするとプレイリストがデバイスに送信されます。コンテンツを追加しただけでは、適用するまでデバイスの表示は変わりません。
- **デバイス設定** — デバイス名の変更、Wi-Fi の切り替え、更新間隔の設定、ブザーの消音、省電力モードの有効化、ファームウェアの更新、デバイスの共有、アカウントからの削除ができます。
- **デバイスの共有** — 6 桁の共有コードを使って、別の SenseCraft アカウントを招待できます。
- **ファームウェアの更新** — 新しいファームウェアバージョンが利用可能になったら、アプリ内の案内に従います。更新中はデバイスを近くに置き、Bluetooth 接続を維持してください。
- **ウェブとアプリ** — ウェブワークスペースで作成したデザインは、アプリにも表示されます。ウェブ専用のコンポーネントを使用するデザインには **Web Only** と表示されます。

**Device Settings** ページには、デバイス情報、共有、省電力、Wi-Fi、ファームウェア更新の設定がまとめられています：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### 詳しく見る

詳しい手順については、SenseCraft Seeedash アプリの公式ドキュメントを参照してください：

- [アプリのクイックスタート](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [デバイス一覧と互換性](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [デバイスホームとプレイリスト](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [写真とデザイン](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [デバイス設定と Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [デバイスの共有](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## reTerminal E1001 にコンテンツを表示する

デバイスのペアリングが完了したら、好きなコンテンツを表示できます。数回のクリックだけで reTerminal E1001 に表示するコンテンツをデザインしてデプロイできる、ノーコードのクラウドプラットフォーム **SenseCraft Seeedash** をおすすめします。

SenseCraft Seeedash には、チュートリアルや機能のドキュメントを網羅した専用の Wiki があります。詳しいガイド（アカウント設定、ファームウェアの書き込み、エディターの高度な使い方、デプロイなど）については、以下を参照してください：

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

この記事は製品の**入門ガイド**であるため、同じ内容は繰り返しません。以下では、reTerminal E1001 にコンテンツをすばやく表示する方法のみを紹介します。

### ホーム — コミュニティのテンプレートから始める

画面にコンテンツを表示する最も簡単な方法は、既製のテンプレートを使うことです。SenseCraft Seeedash の **Home** ページには、コミュニティが提供する豊富なテンプレートがあり、その数は増え続けています。ダッシュボード、時計、天気パネル、名言集、カレンダー、フォトフレームなどから選べます。ギャラリーを閲覧して好きなデザインを選び、ワンクリックで reTerminal E1001 にデプロイできます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### ワークスペース — 独自のコンテンツを管理・デザインする

**Workspace** ページでは、現在バインドされているデバイスに表示するすべてのページとコンテンツを管理できます。ここでは次の操作が可能です：

- 独自のデザインページを一から作成して配置する
- 画像をアップロードしてスライドショーにまとめる
- ドラッグ＆ドロップ式のエディターで、テキスト、ウィジェット、図形、データ、RSS フィード、ウェブコンテンツなどを組み合わせる
- 完成したデザインを reTerminal E1001 にワイヤレスでデプロイする

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/205.png" style={{width:1000, height:'auto'}}/></div>

デザインを保存したら、**Deploy to Device** をクリックしてペアリング済みの reTerminal E1001 を選択すると、コンテンツがデバイスにワイヤレスで送信されます。電子ペーパーディスプレイが更新されてデザインが表示されます。複数のページを作成した場合は、デバイスの左右のナビゲーションボタンでページを切り替えられます。

エディターの詳しい操作方法、ヒント、リリースノートなどについては、[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/) を参照してください。

## デバイスの操作

### 更新ボタン

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/137.jpg" style={{width:700, height:'auto'}}/></div>

デバイス上部の更新ボタンには、いくつかの機能があります：

- **1回押す**：ディスプレイを手動で更新し、SenseCraft プラットフォームに新しいコンテンツがあるか確認します。操作を確認するためにブザーが1回鳴ります。このボタンはデバイスのスリープ解除にもよく使われます。デバイスがスリープ状態になり、ダッシュボードからの更新コマンドをすぐに受信できない場合に、このボタンでスリープを解除できます。

- **長押し**（今後追加予定の機能）：音声入力モードを有効にします。

### ナビゲーションボタン

ダッシュボードに複数のページがある場合は、左右のボタンでページを切り替えられます：

- **左ボタン**：前のページに移動

- **右ボタン**：次のページに移動

### ネットワークのリセット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/138.jpg" style={{width:700, height:'auto'}}/></div>

別の Wi-Fi ネットワークに接続する場合：

**ステップ 1.** 左右のナビゲーションボタンを同時に2秒間長押しします。

**ステップ 2.** デバイスが Wi-Fi 設定モードに入ります。[ネットワーク設定](#ネットワーク設定)の手順を再度実行して、新しいネットワークに接続します。

### LED インジケーター

- **赤色 LED**：
  - 消灯：充電完了または充電していない状態
  - 常時点灯：充電中

- **緑色 LED**：
  - 起動時に30秒間点灯：デバイスの電源投入中

### バッテリー動作

バッテリーで動作している場合：

- デバイスは更新の合間に自動的に低消費電力モードに入ります

- バッテリー駆動時間は更新頻度によって異なります（デフォルト設定では満充電で通常3か月）

- バッテリー残量が20%未満になると、画面の右上隅にバッテリー残量低下アイコンが表示されます

:::tip
バッテリー電圧を読み取るコードを自分で作成する場合は、analogRead() 関数の前に10msの遅延を追加すると、より正確に測定できます。
:::

### 拡張ピン

reTerminal E1001 には8ピンの拡張ヘッダー（J2）が搭載されており、外部センサー、モジュール、その他のハードウェアを接続してデバイスの機能を拡張できます。この拡張ヘッダーには複数の ESP32-S3 GPIO ピンと通信インターフェースが引き出されており、DIY プロジェクト向けの多用途な接続端子として利用できます。

#### 拡張ヘッダーのピン配置

8ピンの拡張ヘッダー（J2）のピン配置は次のとおりです：

:::note
上部のボタンを上にしてデバイスを背面から見た場合、拡張ヘッダーのピン番号は下から上に向かって付けられており、最下部がピン1、最上部がピン8です。
:::

<div class="table-center">
 <table align="center">
  <tr>
   <th>ピン（下から上）</th>
   <th>ラベル</th>
   <th>ESP32-S3 ピン</th>
   <th>機能</th>
   <th>説明</th>
  </tr>
  <tr>
   <td>1</td>
   <td>HEADER_3V3</td>
   <td>-</td>
   <td>電源</td>
   <td>外部デバイス用の3.3V電源</td>
  </tr>
  <tr>
   <td>2</td>
   <td>GND</td>
   <td>-</td>
   <td>グランド</td>
   <td>共通グランド基準</td>
  </tr>
  <tr>
   <td>3</td>
   <td>ESP_IO46</td>
   <td>GPIO46</td>
   <td>GPIO</td>
   <td>アナログ入力に対応した汎用入出力</td>
  </tr>
  <tr>
   <td>4</td>
   <td>ESP_IO2/ADC1_CH4</td>
   <td>GPIO2</td>
   <td>GPIO/ADC</td>
   <td>アナログ入力に対応した汎用入出力（ADC1 チャンネル4）</td>
  </tr>
  <tr>
   <td>5</td>
   <td>ESP_IO17/TX1</td>
   <td>GPIO17</td>
   <td>GPIO/UART TX</td>
   <td>GPIO または UART 送信（TX）信号</td>
  </tr>
  <tr>
   <td>6</td>
   <td>ESP_IO18/RX1</td>
   <td>GPIO18</td>
   <td>GPIO/UART RX</td>
   <td>GPIO または UART 受信（RX）信号</td>
  </tr>
  <tr>
   <td>7</td>
   <td>ESP_IO20/I2C0_SCL</td>
   <td>GPIO20</td>
   <td>GPIO/I2C SCL</td>
   <td>GPIO または I2C クロック信号</td>
  </tr>
  <tr>
   <td>8</td>
   <td>ESP_IO19/I2C0_SDA</td>
   <td>GPIO19</td>
   <td>GPIO/I2C SDA</td>
   <td>GPIO または I2C データ信号</td>
  </tr>
 </table>
</div>

<!-- ## デバイスの設置 -->
<!--

reTerminal E1001 には、見やすいようにデバイスを立てて設置できる3Dプリント製のサポートスタンドが付属しています：

**ステップ 1.** パッケージに同梱されている3Dプリント製のサポートスタンドを用意します。

**ステップ 2.** reTerminal E1001 の背面下部にある、埋め込みナットが配置された所定の取り付け位置にサポートスタンドを合わせます。

**ステップ 3.** 長いドライバーを使い、reTerminal E1001 の背面にある埋め込みナットにネジを締めて、スタンドをデバイスに固定します。

**ステップ 4.** しっかりと取り付けたら、reTerminal E1001 を平らな場所に置き、スタンドで直立させます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/139.jpg" style={{width:600, height:'auto'}}/></div>

:::note
スタンドの表示角度は固定されており、調整できません。この固定角度は、ほとんどの使用場面で見やすくなるように設計されています。

スタンドを使うとデバイスを机、カウンター、棚に設置できるため、さまざまな環境で情報ディスプレイ、コントロールパネル、デジタルフォトフレームとして使用するのに適しています。
:::

-->

## トラブルシューティング

### Q1：デバイスの電源が入らない

- 電源スイッチがオンの位置にあることを確認します
- USB-C ケーブルを接続してデバイスを充電します
- 赤色 LED が常時点灯しているか確認します（充電中を示します）
- バッテリーを使用している場合は、バッテリーが正しく接続され、充電されていることを確認します

### Q2：Wi-Fi に接続できない

- 正しい Wi-Fi パスワードを入力していることを確認します
- Wi-Fi ネットワークが正常に動作していることを確認します
- Wi-Fi ルーターが2.4GHz ネットワークに対応しているか確認します（5GHz は非対応です）
- デバイスを Wi-Fi ルーターに近づけてみます

### Q3：ディスプレイが更新されない

- 更新ボタンを押して手動で更新します
- デバイスが Wi-Fi に接続されていることを確認します（画面の隅に切断アイコンが表示されていないこと）
- SenseCraft アカウントで、ダッシュボードが正しくデプロイされていることを確認します
- 問題が解決しない場合は、デバイスを再起動してみます
- 再起動後もデバイスが応答しない場合は、SenseCraft Seeedash プラットフォームで対応するファームウェアを再書き込みし、デバイスが正常に更新できるか確認します

### Q4：ネットワーク接続が切れた

- デバイスは接続済みのネットワークへの再接続を自動的に試みます
- 再接続されると、Wi-Fi 切断アイコンが消えます
- 再接続できない場合は、上記のネットワークリセット手順に従ってください

### Q5：macOS でシリアルポート（COM）が見つからない

Mac が USB 経由で reTerminal を認識しない場合は、以下の簡単な手順に従って CH340/CH340K ドライバーをインストールしてください：

**ステップ 1. ドライバーのダウンロードとインストール**
[WCH の公式ページ](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)からドライバーをダウンロードし、`CH34xVCPDriver.pkg` を実行します。 
:::tip
macOS がインストールをブロックした場合は、**System Settings → Privacy & Security** に移動し、スクロールしてブロックされた WCH ソフトウェアを探して、**Allow** をクリックします。
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ 2. ドライバー拡張機能の有効化（重要）**
Launchpad から **CH34xVCPDriver** アプリを開き、**Install** をクリックしてから、**System Settings → General → Login Items & Extensions → Driver Extensions** に移動します。**CH34xVCPDriver Extensions** をオン（青色）に切り替えます。
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ 3. 接続と確認**
デバイスの**電源スイッチがオン**になっていることを確認し、**データ通信用 USB-C ケーブル**（充電専用ではないもの）を使用します。ターミナルを開き、次のコマンドを実行します：
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

出力にデバイスパスが表示されれば、ドライバーは正しくインストールされており、reTerminal を使用する準備ができています！

### Q6: デバイスが充電されない

デバイスが充電されない場合は、充電用アダプターを Apple 製以外の電源アダプターに交換してお試しください。

## リソース

- [reTerminal E1001 回路図（PDF）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/202004307_reTerminal_E1001_V1_2_SCH_251120.pdf)
- [ESP32-S3 データシート](https://files.seeedstudio.com/wiki/SeeedStudio-XIAO-ESP32S3/res/esp32-s3_datasheet.pdf)
- [SenseCraft Seeedash プラットフォームのドキュメント](https://wiki.seeedstudio.com/ja/sensecraft_hmi_overview)
- [reTerminal E1001 筐体の3Dモデル（STP）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1001_E1002_3D.stp)
<!-- - [GitHub リポジトリ](/ja/getting_started_with_reterminal_e1001) -->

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
