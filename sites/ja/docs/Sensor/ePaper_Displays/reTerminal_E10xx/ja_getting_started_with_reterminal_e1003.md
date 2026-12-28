---
description: reTerminal E1003は、16階調のグレースケールと1404×1872ピクセルの高解像度を備えた10.3インチのオープンソースモノクロ電子ペーパーディスプレイで、Seeedashファームウェアv1.1.2でタッチ操作に対応しています。
title: reTerminal E1003の使い方
image: https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.webp
slug: /getting_started_with_reterminal_e1003
sidebar_position: 4
sku: 100090602
last_update:
  date: 09/10/2026
  author: Luki
createdAt: '2026-03-18'
updatedAt: '2026-09-10'
url: https://wiki.seeedstudio.com/ja/getting_started_with_reterminal_e1003/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# reTerminal E1003の使い方

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/1.jpg" style={{width:800, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/reTerminal-E1003-p-6731.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

:::tip 開発環境を構築せずにデモを試す
開発環境を構築する前に、プロジェクトの完成イメージをすばやく確認したり、基本的なデモファームウェアを試したりするには、**[reTerminal Eシリーズ ファームウェアハブ](https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/)**を開いてください。対応するreTerminal E シリーズのデバイスを選択し、ブラウザから直接デモファームウェアを書き込めます。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://seeed-projects.github.io/OSHW-reTerminal-Series-E-D/" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> ファームウェア書き込みツール 🖱️</font></span></strong>
    </a>
</div><br />
:::

## はじめに

reTerminal E1003は、16階調のグレースケールと1404×1872ピクセルの高解像度を備えた、タッチ操作対応の10.3インチオープンソースモノクロ電子ペーパーディスプレイです。バッテリーは最大6か月間持続します（1日1回の画面更新に基づく）。ESP32-S3を搭載し、ノーコードUIプラットフォームの[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)に標準対応しているため、ダッシュボードを簡単に作成できます。スマートホームのダッシュボードによる可視化と制御、オフィスの情報表示、教育プロジェクトなど、すぐに使えるこのタッチ対応デバイスは、美しい表示と柔軟なカスタマイズでさまざまなニーズに応えます。

:::tip
reTerminal E1003のタッチ操作は、[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)ファームウェアv1.1.2以降でサポートされています。SenseCraft Seeedashアプリにはファームウェアv2.0.0以降が必要です。快適にご利用いただくため、最新のファームウェアへの更新をお勧めします。
タッチ関連ライブラリのサポートは、パネルをより柔軟にカスタマイズできるよう、今後オープンソースとして公開する予定です。詳細は近日中にお知らせします。

reTerminal E1003は、Home Assistantと連携する[ESPHome](/ja/reterminal_e10xx_with_esphome)に対応しています。まず[ディスプレイのcookbook](/ja/reterminal_e10xx_with_esphome)を参照し、続いて[I/O、バッテリー、タッチ、低消費電力](/ja/reterminal_e10xx_with_esphome_advanced)および[RTC、SDカード、マイク](/ja/reterminal_e10xx_with_esphome_rtc_sd_microphone)を参照してください。E1003のディスプレイドライバーには、ESPHome **2026.7.0以降**が必要です。
:::

### 特長

- 画面全体を3秒で更新し、電子ペーパーダッシュボードの応答性を向上
- [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)とタッチ操作により、インタラクティブなインターフェースを簡単に構築
- 16階調のグレースケールと高解像度の電子ペーパーディスプレイによる鮮明な表示
- 最大6か月のバッテリー駆動時間（1日1回の画面更新に基づく）
- ハードウェアとソフトウェアを柔軟にカスタマイズ可能


## 仕様

<div class="table-center">
	<table align="center">
		<tr>
			<th align="center">項目</th>
			<th align="center">説明</th>
		</tr>
		<tr>
			<td align="center"><strong>製品名</strong></td>
			<td align="center">reTerminal E1003</td>
		</tr>
		<tr>
			<td align="center"><strong>プロセッサー</strong></td>
			<td align="center">ESP32-S3、8MB PSRAM搭載</td>
		</tr>
		<tr>
			<td align="center"><strong>ストレージ</strong></td>
			<td align="center">32 MBフラッシュメモリ、microSDカードに対応</td>
		</tr>
		<tr>
			<td align="center"><strong>ディスプレイ</strong></td>
			<td align="center">10.3インチ モノクロ / 16階調グレースケール</td>
		</tr>
		<tr>
			<td align="center"><strong>解像度</strong></td>
			<td align="center">1404 x 1872ピクセル</td>
		</tr>
		<tr>
			<td align="center"><strong>Micro SDカード</strong></td>
			<td align="center">最大64 GBのmicroSDカードに対応（FAT32）</td>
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
			<td align="center"><strong>オーディオ</strong></td>
			<td align="center">音声アラート用ブザー</td>
		</tr>
		<tr>
			<td align="center"><strong>バッテリー</strong></td>
			<td align="center">3000mAh</td>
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
			<td align="center">224mm x 187mm x 18.6mm</td>
		</tr>
	</table>
</div>


## 用途

- **ホームオートメーションダッシュボード：** Home Assistantを通じて、温度、湿度、空気質などのスマートホームデータをリアルタイムで表示します。
- **低消費電力のモノクロ電子フォトフレーム：** [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)またはアプリを使って、アルバムから複数の写真をリモートで簡単にアップロードできます。大型で高解像度のモノクロ電子ペーパー画面と組み合わせることで、超低消費電力で画像を表示でき、バッテリー残量を心配する必要がなくなります。
- **スマートオフィスディスプレイ：** 低消費電力で常時表示可能な電子ペーパーディスプレイに、会議室の空き状況、オフィスの予定、道案内を表示します。
- **小売店・公共施設向け情報ディスプレイ：** メニュー、スケジュール、利用状況の表示に適した、バッテリーが長持ちする低消費電力の電子ペーパーサインです。


## ハードウェア概要

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/208.png" style={{width:1000, height:'auto'}}/></div>

1. **10.3インチ電子ペーパーディスプレイ：** 16階調のグレースケールと1404×1872の解像度を備えたタッチ操作対応のモノクロパネル
2. **ボタン：** デバイス上部に配置されています。**緑色のボタン**は画面を手動で更新し、**2つの白いボタン**はページを前後に移動します
3. **マイク：** 音声対話アプリケーション用のオンボードPDMデジタルマイク
4. **MicroSDカード / TFカードスロット：** ストレージの拡張用（FAT32、最大64 GB）
5. **電源スイッチ：** デバイスの電源をオンまたはオフにします。
6. **赤色電源LED：** バッテリーの充電状態を示します。
7. **緑色ステータスLED：** 現在の動作状態またはシステム状態を示します。
8. **USB-Cデータ・充電ポート：** デバイスの充電とデータ転送に使用します。
9. **拡張ポート：** 外部センサー、モジュール、周辺機器向けにVDD、GND、I2C、GPIO接続を提供するピンヘッダーです。
10. **スタンド取り付け用ネジ穴：** サポートスタンドを固定するための、デバイス背面にあるネジ穴です。

## はじめに

reTerminal E1003には、パーソナライズされたダッシュボードを簡単に設計・展開できるノーコードプラットフォーム、**[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)**に対応したファームウェアがプリインストールされています。

### 事前準備

**ステップ1.** reTerminal E1003を開封し、すべての付属品が揃っていることを確認します：

- reTerminal E1003電子ペーパーディスプレイ
- USB Type-Cケーブル
- クイックスタートガイド
- ドライバー
- ネジ
- 3Dプリント製サポートスタンド

**ステップ2.** （任意）デバイスを立てて設置するために、3Dプリント製サポートスタンドを取り付けます：

パッケージに同梱されている3Dプリント製サポートスタンドを用意します。reTerminal E1003の背面にある埋め込みナットの位置に、サポートスタンドを合わせます。ドライバーを使って、reTerminal E1003の背面にある埋め込みナットにネジを締め込み、スタンドをデバイスに固定します。しっかりと取り付けたら、reTerminal E1003を平らな場所に置き、スタンドで立てて支えます。

:::note
スタンドの視野角は固定されており、調整できません。この固定角度は、ほとんどの使用場面で最適な視認性が得られるように設計されています。
:::

**ステップ3.** （任意）デバイスをデジタルフォトフレームとして使用する場合や、追加のストレージが必要な場合は、microSDカードを挿入します。

:::note
reTerminal E1003は、FAT32形式の最大**64 GB**のmicroSDカードに対応しています。  
32 GBを超えるカードは、初期状態でexFAT形式にフォーマットされていることがよくあります。FAT32にフォーマットすると、マウントして画像の保存に使用できます。
:::

**ステップ4.** （任意）必要に応じてUSBドライバーをインストールします：

お使いのオペレーティングシステムによっては、reTerminal E1003と正常に通信するためにUSBドライバーのインストールが必要になる場合があります：

<Tabs>
<TabItem value="Windows" label="Windows" default>

- Windows 11には通常、ドライバーが標準で含まれています
- Windows 10以前のバージョンでは、[WCH公式サイト](https://www.wch-ic.com/downloads/CH341SER_ZIP.html)からCH341ドライバーをダウンロードしてインストールする必要がある場合があります

</TabItem>

<TabItem value="MacOS" label="MacOS">

Macを使用していて、これまでにCH34Xドライバーを手動でインストールしたことがない場合は、以下の手順に従ってインストールを完了してください：

**ステップ1. ドライバーのダウンロードとインストール**
[WCH公式ページ](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)からドライバーをダウンロードし、`CH34xVCPDriver.pkg`を実行します。 
:::tip
macOSがインストールをブロックした場合は、**System Settings → Privacy & Security**に移動し、スクロールしてブロックされたWCHソフトウェアを探し、**Allow**をクリックします。
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ2. ドライバー拡張機能の有効化（重要）**
Launchpad から **CH34xVCPDriver** アプリを開き、**Install** をクリックして、**System Settings → General → Login Items & Extensions → Driver Extensions** に移動します。**CH34xVCPDriver Extensions** を**オン**（青色）に切り替えます。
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

出力にデバイスのパスが表示されれば、ドライバーは正しくインストールされており、reTerminal を使用できます。

</TabItem>

<TabItem value="Linux" label="Linux">

Ubuntu 22.04 以降には、必要なドライバーが標準で含まれています。
古いディストリビューションでデバイスが認識されない場合は、ドライバーを手動で読み込む必要がある場合があります。


</TabItem>
</Tabs>

### 電源を入れる

**ステップ 1.** 電源スイッチを**オン**の位置にスライドして、デバイスの電源を入れます。電源スイッチは本体の背面にあります。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/235.gif" style={{width:700, height:'auto'}}/></div>

**ステップ 2.** 初回起動時には、製品情報とネットワーク設定の手順が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/229.png" style={{width:600, height:'auto'}}/></div><br />

**ステップ 3.** 緑色のステータス LED が約 3 秒間点灯してから消灯し、デバイスの電源が入り、初期化中であることを示します。30 秒以内に操作しない場合、デバイスは節電のため自動的にスリープモードに入ります。

:::tip
そのため、この間に次のネットワーク設定手順を完了する必要があります。デバイスがスリープ状態になると、デバイスのホットスポットを検出できなくなります。その場合は、本体上部の **Refresh** ボタンを押してデバイスをスリープから復帰させることができます。
:::

### ネットワーク設定

<Tabs>
<TabItem value="Network Setup via PC" label="PC 経由のネットワーク設定" default>

**ステップ 1.** スマートフォンまたはコンピューターからデバイスの Wi-Fi アクセスポイントに接続します。AP 名が画面に表示されます（パスワードは不要です）。ネットワークの接続情報は `reTerminal E1003-{MAC Address}` です。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/228.png" style={{width:400, height:'auto'}}/></div><br />

**ステップ 2.** 接続すると、スマートフォンは自動的に Wi-Fi 設定ページに移動します。移動しない場合は、reTerminal E1003 の画面に表示された QR コードをスマートフォンでスキャンするか、ブラウザーを手動で開いて `192.168.4.1` にアクセスします。

パスワードを間違えた場合は、再入力してもう一度送信してください。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/222.png" style={{width:700, height:'auto'}}/></div><br />

**ステップ 3.** ローカルの Wi-Fi ネットワークを選択してパスワードを入力し、"Connect" をクリックします。

:::note
reTerminal E シリーズの電子ペーパーディスプレイは 2.4 GHz の Wi-Fi ネットワークのみに対応しており、5 GHz やその他の帯域には対応していません。
:::

**ステップ 4.** 接続に成功すると、デバイスから確認音が鳴り、ペアリングコードの画面が表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/230.png" style={{width:600, height:'auto'}}/></div>

### SenseCraft プラットフォームへの接続

**ステップ 1.** ウェブブラウザーで [SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) にアクセスし、アカウントを作成するかサインインします。



**ステップ 2.** 左側のサイドバーで **Device** をクリックしてデバイスページを開き、左上の **+ New Device** ボタンをクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/225.png" style={{width:600, height:'auto'}}/></div>

**ステップ 3.** デバイスに名前を付け、デバイスの画面に表示されたペアリングコードを入力して、**Create** をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/8.png" style={{width:600, height:'auto'}}/></div>

**ステップ 4.** ペアリングが完了すると、最初のダッシュボードの作成を促すメッセージがデバイスに表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/231.png" style={{width:600, height:'auto'}}/></div>

</TabItem>
<TabItem value="Network Setup via SenseCraft Seeedash App" label="Seeedash アプリ経由のネットワーク設定">

SenseCraft Seeedash アプリでは、Bluetooth 経由で reTerminal E1003 を追加し、同じ手順の中で Wi-Fi を設定できます。

**ステップ 1.** [SenseCraft アプリのページ](https://sensecraft.seeed.cc/hmi/tools/app)からアプリをダウンロードするか、App Store または Google Play で **Seeedash** を検索し、SenseCraft アカウントでサインインします。

**ステップ 2.** **Devices** ページで **Connect Device** → **Scan device** をタップし、一覧から reTerminal E1003 を選択します。

**ステップ 3.** **Connected Successfully** と表示されたら、**Connect Wi-Fi Network** をタップし、2.4 GHz の Wi-Fi ネットワークを選択してパスワードを入力します。

バインド、Wi-Fi、日常的な使用方法の詳しい手順については、[アプリのバインドと使用方法](#アプリのバインドと使用方法)を参照してください。

</TabItem>
</Tabs>

### ファームウェアの更新

デバイスが SenseCraft アカウントに正常に追加されると、プラットフォームがファームウェアのバージョンを自動的に確認します。新しいファームウェアがある場合は、更新を促すメッセージが表示されます。

ファームウェアのバージョンは、いつでも手動で確認できます：

**ステップ 1.** **Device** ページで reTerminal E1003 を見つけて詳細を表示し、**現在のファームウェアバージョン**を確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/227.png" style={{width:350, height:'auto'}}/></div>

**ステップ 2.** 左側のサイドバーで **Tools** をクリックし、**Firmware Flasher** タブを開いて、このデバイスで利用可能な**最新のファームウェアバージョン**を確認します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/202.png" style={{width:1000, height:'auto'}}/></div>

**ステップ 3.** 現在のバージョンが最新バージョンより古い場合は、Firmware Flasher ページの 3 つの手順に従って更新します：

1. **デバイスを選択** — reTerminal E1003 を USB-C ケーブルでコンピューターに接続し、電源スイッチが**オン**になっていることを確認してから、**Select** をクリックして一覧からデバイスを選択します。

2. **ファームウェアを選択** — リリースオプションのドロップダウンから最新のファームウェアを選択します。

3. **書き込み** — **Flash** をクリックし、更新が完了するまで待ちます。デバイスを工場出荷時の状態にリセットする場合にのみ **Full Flash** を有効にしてください（すべてのデータ、設定、デザインが消去されます）。

:::note

1. ファームウェアを更新すると、最適なパフォーマンスが得られ、最新の機能を利用できます。reTerminal E1003 のタッチ操作には、ファームウェア **v1.1.2 以降**が必要です。SenseCraft Seeedash アプリにはファームウェア **v2.0.0 以降**が必要です。快適にご利用いただくため、最新のファームウェアへの更新をお勧めします。

2. デバイスがシャットダウンまたはスリープ状態の場合、ファームウェアを正しく書き込むことはできません。デバイスの正しいポートを選択してもファームウェアの書き込みが進まない場合は、本体上部の **Refresh** ボタンを押してデバイスをスリープから復帰させ、再試行してください。

3. **設定を維持するには通常の Flash を実行します**：Wi-Fi、デプロイ済みのデザイン、画像が保持されます。**初期状態から始めるには Full Flash を実行します**：すべてのデータ、設定、デザインが消去されます（工場出荷時の状態）。

:::

### アプリのバインドと使用方法

**SenseCraft Seeedash アプリ**（v1.4.0）を使用すると、Bluetooth 経由で reTerminal E1003 を追加し、Wi-Fi に接続して、スマートフォンからコンテンツを管理できます。このアプリは reTerminal E1001～E1004 および reTerminal Sticky に対応しています。デバイスにはファームウェア **v2.0.0 以降**が必要です。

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
- reTerminal E1003 の電源を入れ、近くに置きます。デバイスにはファームウェア v2.0.0 以降が必要です。
- バインド中に Wi-Fi に接続する場合は、2.4 GHz の Wi-Fi 名とパスワードを用意します。

#### reTerminal E1003 のバインド

**ステップ 1.** **Devices** ページで **Connect Device** をタップし、**Scan device** を選択します。デバイスがまだ追加されていない場合、ページには **No Devices Connected** と表示されます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_01_connect_device.png" style={{width:300, height:'auto'}}/></div><br />

**ステップ 2.** **Searching for devices...** と表示されている間待ち、一覧から reTerminal E1003 を選択します。各項目にはデバイス名とシリアル番号が表示されます。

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
Bluetooth プロビジョニング画面を再び開くには、デバイスをスリープから復帰させ、**上下両方のページキーを同時に長押し**します。その後、アプリで **Device Settings > Wi-Fi Settings** を開きます。
:::

#### アプリでできること

- **デバイスホームとプレイリスト** — デバイスに表示されている内容を確認し、写真やデザインを追加して、**Apply** をタップするとプレイリストをデバイスに送信できます。コンテンツを追加しても、適用するまではデバイスの表示は変わりません。
- **デバイス設定** — デバイス名の変更、Wi-Fi の切り替え、更新間隔の設定、ブザーの消音、省電力機能の有効化、ファームウェアの更新、デバイスの共有、アカウントからの削除ができます。
- **デバイス共有** — 6 桁の共有コードを使って別の SenseCraft アカウントを招待できます。
- **ファームウェア更新** — 新しいファームウェアが利用可能になったら、アプリ内の案内に従ってください。更新中はデバイスを近くに置き、Bluetooth 接続を維持してください。
- **ウェブとアプリ** — ウェブのワークスペースで作成したデザインはアプリにも表示されます。ウェブ専用のコンポーネントを使用するデザインには **Web Only** と表示されます。

**Device Settings** ページでは、デバイス情報、共有、省電力、Wi-Fi、ファームウェア更新をまとめて管理できます：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/app/seeedash_app_bind_06_device_settings_e1001.png" style={{width:300, height:'auto'}}/></div><br />

#### 詳しく見る

詳しい手順については、SenseCraft Seeedash アプリの公式ドキュメントを参照してください：

- [アプリのクイックスタート](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/getting_started/)
- [デバイス一覧と互換性](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_list/)
- [デバイスホームとプレイリスト](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_home/)
- [写真とデザイン](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/photos_designs/)
- [デバイス設定と Wi-Fi](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_settings/)
- [デバイス共有](https://sensecraft-hmi-docs.seeed.cc/en/guides/app/device_share/)

## reTerminal E1003 にコンテンツを表示する

デバイスをペアリングしたら、好きなコンテンツを表示できます。数回クリックするだけで reTerminal E1003 に表示するコンテンツをデザインして配信できる、ノーコードのクラウドプラットフォーム **[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi)** をおすすめします。

[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) には、詳しいチュートリアルや機能ドキュメントを掲載した専用 Wiki があります。アカウント設定、ファームウェアの書き込み、エディターの高度な使い方、配信などの詳細なガイドについては、以下を参照してください：

- **[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/)**

この記事は製品の**入門ガイド**であるため、同じ内容は繰り返さず、以下では reTerminal E1003 にコンテンツをすばやく表示する方法のみを紹介します。

### ホーム — コミュニティのテンプレートから始める

画面にコンテンツを表示する最も簡単な方法は、既製のテンプレートを使うことです。[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) の **Home** ページには、コミュニティが提供する豊富なテンプレートがあり、ダッシュボード、時計、天気パネル、名言集、カレンダー、フォトフレームなどが随時追加されています。ギャラリーを閲覧して好きなデザインを選び、ワンクリックで reTerminal E1003 に配信できます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/206.png" style={{width:1000, height:'auto'}}/></div>

### ワークスペース — 独自のコンテンツを管理・デザインする

**Workspace** ページでは、現在紐付けられているデバイスに表示するすべてのページとコンテンツを管理できます。ここでは次のことができます：

- 独自のデザインページを一から作成して配置する
- 画像をアップロードしてスライドショーにまとめる
- ドラッグ＆ドロップ対応のエディターで、テキスト、ウィジェット、図形、データ、RSS フィード、ウェブコンテンツなどを組み合わせる
- 完成したデザインを reTerminal E1003 にワイヤレスで配信する

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/226.png" style={{width:1000, height:'auto'}}/></div>

デザインを保存したら、**Deploy to Device** をクリックしてペアリング済みの reTerminal E1003 を選択すると、コンテンツがデバイスにワイヤレスで送信されます。電子ペーパーディスプレイが更新され、デザインが表示されます。タッチ操作にはファームウェア **v1.1.2 以降**が必要です。SenseCraft Seeedash アプリにはファームウェア **v2.0.0 以降**が必要です。快適にご利用いただくため、最新のファームウェアに更新してください。

エディターの詳しい操作方法、ヒント、リリースノートなどについては、[SenseCraft Seeedash Wiki](https://sensecraft-hmi-docs.seeed.cc/en/) を参照してください。

## デバイスの手動操作

### 更新ボタン

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/233.png" style={{width:700, height:'auto'}}/></div>

デバイス上部の更新ボタン（緑色）には、いくつかの機能があります：

- **1 回押す**：ディスプレイを手動で更新し、SenseCraft プラットフォームに新しいコンテンツがあるか確認します。操作を確認するためにブザーが 1 回鳴ります。このボタンは、デバイスがスリープ状態になり、ダッシュボードをすぐに更新できない場合に、デバイスを復帰させるためにもよく使われます。

- **長押し**（今後追加予定の機能）：音声入力モードを有効にします。

### ナビゲーションボタン

ダッシュボードに複数のページがある場合、デバイス上部にある 2 つの白いページボタンでページを切り替えられます：

- **左ボタン**：前のページに移動

- **右ボタン**：次のページに移動

### ネットワークのリセット

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/234.png" style={{width:700, height:'auto'}}/></div>

別の Wi-Fi ネットワークに接続する場合：

**ステップ 1.** 左右両方のナビゲーションボタンを同時に 2 秒間長押しします。

**ステップ 2.** デバイスが Wi-Fi 設定モードに入ります。[ネットワーク設定](#ネットワーク設定)の手順に再度従って、新しいネットワークに接続できます。

### LED インジケーター

- **すべての LED が消灯：**
  - USB ケーブルが接続されていません

- **赤色 LED：**
  - USB ケーブルが接続され、充電中は点灯します

- **緑色 LED：**
  - 電源を入れるたびに約 3 秒間点灯し、その後消灯します
  - USB ケーブルが接続され、バッテリーが満充電になると点灯します


### バッテリー駆動

バッテリーで駆動する場合：

- デバイスは更新の合間に自動的に低消費電力モードに入ります

- バッテリーの駆動時間は更新頻度によって異なります（1 日 1 回の更新で、満充電から通常 6 か月）

- バッテリー残量が 20% 未満になると、画面の右上にバッテリー残量低下アイコンが表示されます

:::tip
バッテリー電圧を読み取るコードを自分で作成する場合は、analogRead() 関数の前に 10ms の遅延を追加すると、より正確に測定できます。
:::

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/232.png" style={{width:300, height:'auto'}}/></div>


### 拡張ピン

reTerminal E1003 には 6 ピンの拡張ヘッダー（J2）が搭載されており、外部センサー、モジュール、その他のハードウェアを接続してデバイスの機能を拡張できます。この拡張ヘッダーには複数の ESP32-S3 GPIO ピンと通信インターフェースが引き出されており、DIY プロジェクトで多用途に利用できます。

#### 拡張ヘッダーのピン配置

6 ピンの拡張ヘッダー（J2）のピン配置は次のとおりです：

<div class="table-center">
	<table align="center">
		<tr>
			<th>ピン（上から下）</th>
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
			<td>外部デバイス用 3.3V 電源</td>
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
			<td>ESP_IO47</td>
			<td>GPIO47</td>
			<td>GPIO/ADC</td>
			<td>アナログ入力機能付き汎用入出力</td>
		</tr>
		<tr>
			<td>4</td>
			<td>ESP_IO6/ADC1_CH</td>
			<td>GPIO6</td>
			<td>GPIO/ADC</td>
			<td>アナログ入力機能付き汎用入出力</td>
		</tr>
		<tr>
			<td>5</td>
			<td>ESP_IO20/I2C0_SCL</td>
			<td>GPIO20</td>
			<td>GPIO/I2C SCL</td>
			<td>GPIO または I2C クロック信号</td>
		</tr>
		<tr>
			<td>6</td>
			<td>ESP_IO19/I2C0_SDA</td>
			<td>GPIO19</td>
			<td>GPIO/I2C SDA</td>
			<td>GPIO または I2C データ信号</td>
		</tr>
	</table>
</div>

## トラブルシューティング

### Q1：デバイスの電源が入らない

- 電源スイッチがオンの位置にあることを確認する
- USB-C ケーブルを接続してデバイスを充電する
- 赤色 LED が点灯し続けているか確認する（充電中を示します）
- バッテリーで駆動している場合は、バッテリーが正しく接続され、充電されていることを確認する

### Q2：Wi-Fi に接続できない

- 正しい Wi-Fi パスワードを入力していることを確認する
- Wi-Fi ネットワークが正常に動作していることを確認する
- Wi-Fi ルーターが 2.4GHz ネットワークに対応しているか確認する（5GHz には対応していません）
- デバイスを Wi-Fi ルーターに近づけてみる

### Q3: ディスプレイが更新されない

- 更新ボタンを押して、手動で更新を実行します
- デバイスが Wi-Fi に接続されていることを確認します（画面の隅に切断アイコンが表示されていないこと）
- SenseCraft アカウントで、ダッシュボードが正しくデプロイされていることを確認します
- 問題が解決しない場合は、デバイスを再起動してください
- 再起動後もデバイスが応答しない場合は、[SenseCraft Seeedash](https://sensecraft.seeed.cc/hmi) プラットフォームで対応するファームウェアを再書き込みし、正常に更新されるか確認してください

### Q4: ネットワーク接続が切断された

- デバイスは接続済みのネットワークへの再接続を自動的に試みます
- 再接続されると、Wi-Fi 切断アイコンが消えます
- 再接続できない場合は、上記のネットワークリセット手順に従ってください

### Q5: macOS でシリアルポート（COM）が見つからない

Mac が USB 経由で reTerminal を認識しない場合は、以下の簡単な手順に従って CH340/CH340K ドライバーをインストールしてください：

**ステップ 1. ドライバーをダウンロードしてインストールする**
[WCH の公式ページ](https://www.wch-ic.com/downloads/CH34XSER_MAC_ZIP.html)からドライバーをダウンロードし、`CH34xVCPDriver.pkg` を実行します。 
:::tip
macOS によってインストールがブロックされた場合は、**System Settings → Privacy & Security** を開き、下にスクロールしてブロックされた WCH ソフトウェアを見つけ、**Allow** をクリックします。
:::
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/02_installer_welcome.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/03_install_success.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ 2. ドライバー拡張機能を有効にする（重要）**
Launchpad から **CH34xVCPDriver** アプリを開き、**Install** をクリックしてから、**System Settings → General → Login Items & Extensions → Driver Extensions** を開きます。**CH34xVCPDriver Extensions** を **ON**（青色）に切り替えます。
<div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle1.jpg" style={{ width: '48%', height: 'auto' }} />
  <img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/04_driver_extension_toggle2.jpg" style={{ width: '48%', height: 'auto' }} />
</div>

**ステップ 3. 接続して確認する**
デバイスの**電源スイッチがオン**になっていることを確認し、**データ通信用 USB-C ケーブル**（充電専用ではないもの）を使用します。ターミナルを開き、次のコマンドを実行します：
```bash
ls /dev/tty.wch*
# Expected output: /dev/tty.wchusbserialxxx
```
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/reterminal_e10xx/img/Serial_Driver_Wiki/06_check%20installation.jpg" style={{width:500, height:'auto'}}/></div>

出力にデバイスパスが表示されれば、ドライバーは正しくインストールされており、reTerminal を使用できます！

## リソース

- [reTerminal E1003 回路図（PDF）](https://files.seeedstudio.com/wiki/reterminal_e10xx/img/e1003/202004522_reTerminal_E1003_V1.0_SCH_251231.pdf)
- [reTerminal E1003 筐体の 3D モデル（STP）](https://files.seeedstudio.com/wiki/reterminal_e10xx/res/reTerminal_E1003_3D.stp)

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
