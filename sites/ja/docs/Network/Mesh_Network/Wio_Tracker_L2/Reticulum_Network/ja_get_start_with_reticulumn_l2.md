---
description: このガイドでは、Seeed Studio L2 Pro を使用して Reticulum メッシュネットワークに接続するための Reticulous のインストール方法を説明します。
title: Reticulous を使い始める
keywords:
  - reticulum
  - L2 Pro
  - reticulous
  - メッシュネットワーク
  - ネットワークスタック
  - LoRa メッシュ
  - トランスポート非依存
image: https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png
slug: /reticulum_l2_pro_reticulous
sku: 100029766
sidebar_position: 1
last_update:
  date: 11/27/2026
  author: Michelle Huang
createdAt: '2026-11-27'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/reticulum_l2_pro_reticulous/
---

# Reticulous を使用した L2 Pro 上の Reticulum

## Reticulum とは？

[Reticulum](https://reticulum.network/) は、トランスポートに依存しないメッシュ型の_ネットワークスタック_です。Reticulum では、ノード同士が LoRa、Wi-Fi、Bluetooth BLE、その他の利用可能な無線方式（FM、AM、UHF など）を介して相互接続します。

L2 Pro と Reticulum を実行しているノートパソコンは、互いに直接メッセージを送信できます。各デバイスは Reticulum ノードです。トランスポートノードは必須ではありません。これは、他のノードの通信も転送する Reticulum ノードです。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/reticulum-nodes.png" alt="An L2 Pro and a laptop communicate directly. An optional transport node forwards traffic to another Reticulum node." style={{width:900, height:'auto'}}/>
</div>

Reticulum は単なるメッセージングプロトコルではなく、完全な_ネットワークスタック_であるため、従来の LoRa 専用メッシュネットワークの試みとも異なります。Reticulum 自体の_上に_、プロトコルやアプリケーションを制限なく構築して使用できます。Reticulum は、メッシュネットワークと通信、そして_ポストインターネット_のネットワーク構築に向けた、まったく新しい[哲学](https://reticulum.network/manual/zen.html)です。

Reticulum Network Stack（RNS）には膨大な可能性があり、その探求はまだ始まったばかりです。[ドキュメント](https://reticulum.network/manual/index.html)は充実しており、Reticulum を深く理解し、その上に構築したい人にとっての出発点です。 

Reticulum を試したい人は、どの OS を実行しているコンピューターでも利用できます。パッケージマネージャー（apt、pip、pipx）を使って、基本の _reticulum_ パッケージと、端末ベースの関連アプリ _nomadnet_ またはグラフィカルプログラム _sideband_ を簡単にインストールすることから始めるとよいでしょう。[ratspeak](https://ratspeak.org/) や [meshchatX](https://meshchatx.com/) のような、より現代的で統合された Reticulum への接続方法を好む人もいるでしょう。このようなアプリケーションは数多く存在し、例えばローカル Wi-Fi やインターネットを介して、スマートフォンやコンピューターを Reticulum ネットワークに接続できます。

## Reticulous

事前の技術知識がほとんど、またはまったく必要ない、シンプルで統合された Reticulum への接続方法の一つが [Reticulous](https://reticulous.net/) です。

Reticulous は ESP32 シリーズのマイクロコントローラー向けの完全に統合されたスイートで、完全な Reticulum スタック、グラフィカル OS（ウェブ UI を含む）、および LoRa、Bluetooth、Wi-Fi を使用してメッセージの送信、nomadnet ページの閲覧、音声通話、音声会議への参加などを行うための使いやすい多数のアプリを実行します。

Reticulous は主に、オランダのインターネットの先駆者である Rop Gonggrijp によって開発されています。慎重に設計され、プログラミングには LLM のみが使用されています。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/1_reticulous-website.png" style={{width:900, height:'auto'}}/>
</div>

### L2 Pro への Reticulous のインストール


1. Chrome ベースのブラウザーやバージョン 151 より新しい Firefox など、_WebSerial_ に対応したブラウザーを使用します。それ以前のバージョンの Firefox では、[WebSerial アドオン](https://addons.mozilla.org/en-US/firefox/addon/webserial-for-firefox/)が必要です。

2. ブラウザーで [Reticulous のウェブサイト](https://reticulous.net)にアクセスし、_"flashing"_ と [open flashmon](https://reticulous.net/flashmon/) リンクをクリックするか、Reticulous の書き込みアプリケーションである [flashmon](https://reticulous.net/flashmon/) に直接アクセスします。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_reticulous-flashing.png" style={{width:600, height:'auto'}}/>
</div>

Flashmon で _"Settings"_（歯車アイコン）を開き、_"Build"_ を _"dev"_ に設定します。L2 Pro 用の安定版ビルドはまだ利用できない場合があります。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/flashmon-settings-dev.png" alt="Flashmon Settings with Build set to dev" style={{width:300, height:'auto'}}/>
</div>

Reticulous の最新の _dev_ ビルドを常に使用してください。このビルドは、互換性を損なう変更が導入された Reticulum 1.6.2 に対応しています。古い Reticulous のビルドでは、より広範な Reticulum ネットワークに一時的に接続できない場合があります。

3. デバイスが USB で接続されていることを確認します。ブラウザーと OS によっては、ブラウザーに_シリアルポートへのアクセス_を許可する必要があります。 

Linux ベースの OS を使用している場合は、次のコマンドを実行してユーザーを _dialout_ グループに追加する必要があります：

```
sudo adduser [name-of-your-user] dialout
``` 

ヒント：書き込みに失敗した場合は、L2 Pro が DFU モードになっていることを確認し（画面は黒くなっているはずです）、比較のために Firefox を試してください。より充実したシリアルドライバーのサポートを備えたコンピューターに切り替えた後、Edge で L2 Pro への書き込みに成功しました。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/2_L2-usb-connect.jpg" style={{width:600, height:'auto'}}/>
</div>

4. 書き込みを行うには、デバイスを DFU モードにする必要があります。デバイス右側の中央にある_ユーザー_（"U/B"）ボタンを押し続けながら電源を入れるか、すでに電源が入っている場合は_リセット_ボタンを押します。画面が黒くなり、デバイスは DFU モードになって書き込みの準備が整います。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/3_reticulous-flashing-detecting.png" style={{width:600, height:'auto'}}/>
</div>

5. Reticulous Flashmon が正しいデバイスモデルを検出し、ダイアログボックスを表示します。_"Flash Reticulous to seeed-l2pro"_ を押します。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/4_reticulous-flashing-in-progress.png" style={{width:600, height:'auto'}}/>
</div>

6. 書き込みが完了するまで待つと、デバイスが再起動します。


### Reticulous の設定

書き込みが正常に完了したら、Reticulous を設定する方法がいくつかあります：

#### 画面上の初期設定アプリを使用する

デバイスの画面に、Wi-Fi ネットワークへの接続、デバイスのマスターパスワードの選択、LoRa パラメーターの入力など、基本的な設定を行うよう案内が表示されます。

#### ウェブ UI を使用する

Reticulous の便利な機能の一つがウェブ UI です。ウェブブラウザーから Reticulous のすべての機能を、デバイス自体の画面よりも広いスペースで簡単に操作できます。また、遠隔操作にも使用でき（屋上やバルコニーの筐体内に設置された Xiao のような組み込みデバイスの場合）、画面やインターフェースを持たないデバイス（Xiao など）にも使用できます。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-webui-LXMF.png" style={{width:900, height:'auto'}}/>
</div>

起動後の最初の 10 分間、Reticulous は _"reticulous"_ で始まる名前の Wi-Fi ネットワークを作成します。このネットワークに接続し、ウェブブラウザーで https://reticulous.local を開きます（証明書に関する警告が表示される場合がありますが、正常な動作なので、そのまま接続してください）。

ここでは、マスターパスワード、Wi-Fi 設定、LoRa パラメーターなど、デバイス自体と同じ初期設定項目が表示されます。 


#### インターフェース

Reticulum の重要な概念の一つが_インターフェース_です。Reticulum はトランスポートに依存しないため、あらゆる手段で接続できます。各_インターフェース_は一つの接続手段です。適切に設定すると、Reticulum は宛先の場所に応じて、すべてのインターフェースを通じてシームレスに情報をルーティングします。一つのインターフェースが停止しても、残りのインターフェースを通じて通信が継続されます。

インターフェースは "settings" / "reticulum mesh" / "interfaces" メニューで設定でき、さまざまな種類があります：

- _TCP_：インターネットを介して Reticulum に接続するインターフェースの一種です。Reticulum ネットワークのより広い範囲に接続したい場合のよい出発点です。TCP インターフェースに使用するアドレスは [RNS レシピディレクトリ](https://directory.rns.recipes/)で探せます。

- _auto_："auto" インターフェースは、利用可能な接続手段（Wi-Fi、Bluetooth BLE）を使用して、接続済みの "auto" インターフェースを持つ通信範囲内の他のデバイスに自動的に接続します。ローカルネットワーク内で 2 台のデバイスを接続する最も簡単な方法です。

- _LoRa_：基本周波数、帯域幅、拡散率（SF）などの LoRa の共通設定を行うことで、複数のデバイスを長距離で相互接続できます。これらの設定は、地域の規制、周波数の使用状況、具体的なニーズに応じて、地域内で合意する必要があります。

- _Bluetooth_：有効にすると、Bluetooth インターフェースが有効な他のデバイスに接続できます。Wi-Fi や LoRa と比べるとかなり制限がありますが、場合によっては役立ちます（例えば、nRF52 ベースのデバイスには Bluetooth 接続がありません）。

- _rnode_：LoRa 対応デバイスを LoRa に対応していない別のデバイスに接続し、LoRa 機能を提供する特殊なインターフェースです（いわば「LoRa モデム」のようなものです）。Reticulous はこの機能に対応しているため、L2 Pro を使用してノートパソコンやスマートフォンに _rnode_ インターフェースを提供し、USB ケーブルまたは Bluetooth 接続を介して LoRa 経由で Reticulum に接続できるようにします。rnode インターフェースを使用してデバイス（ノートパソコン、スマートフォン）に接続機能を提供しながら、Reticulous の他のすべての機能を同時に使用できます。 


### Reticulous の使用

#### ウェブ UI を使用する

Wi-Fi ネットワークを設定したら、Wi-Fi 設定画面に戻り（_"settings"_ メニューから _"wifi"_ サブメニューに移動）、L2 Pro の IP アドレスを確認します。同じネットワークに接続されたコンピューターのウェブブラウザーにその IP アドレスを入力すると、ウェブ UI にアクセスできます。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-wifi-settings.png" style={{width:300, height:'auto'}}/>
</div>

_マスターパスワード_を入力すると、ブラウザー内のウィンドウ環境で Reticulous のすべての機能にアクセスできます。

#### デバイスのタッチスクリーンを使用する

Reticulous は「スマートフォンのような」インターフェースを備えており、Reticulum ネットワーク上でさまざまなプロトコルを使用するための専用アプリが多数用意されています。各アプリをクリックして使用し、_user_ ボタン（デバイス右側の中央）を押すと、いつでも_アプリ一覧_に戻れます。以下にアプリの例をいくつか紹介します。


<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-main-menu.png" style={{width:300, height:'auto'}}/>
</div>


##### LXMF

LXMF（Lightweight Extensible Message Format）は、Reticulum を介して暗号化されたメッセージを送信するためのプロトコルです。相手の LXMF アドレスを入力するか、相手の宛先がアナウンスされて LXMF アプリの _"on the mesh"_ セクションに表示されるのを待って、チャットを始めましょう。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/5_reticulous-touchscreenUI-LXMF.png" style={{width:300, height:'auto'}}/>
</div>


##### Nomadnet

Reticulum 上の一部のノードは Nomadnet ノードで、_Micron_ マークアップを使用した非常にシンプルなテキストベースのページを提供しています。Nomadnet アプリでそのようなページの_宛先_を手動で入力するか、Nomadnet アプリの _on the mesh_ セクションに宛先が_アナウンス_として表示されるのを待ちます。例えば、Aleph Rngit ページでは、Reticulum の主要なソースコードが作者の Mark Qvist によって次の宛先で配布されています："a8d24177d946de4f1f0a0fe1af9a1338"。

<div style={{textAlign:'center'}}>
<img src="https://files.seeedstudio.com/wiki/SenseCAP/Reticulumn/6_reticulous-webui-Nomadnet.png" alt="Nomad Browser displaying a chat room in the Reticulous web UI" style={{width:900, height:'auto'}} />
</div>

##### RRC

RRC は Reticulum Relay Chat の略で、インターネットで使われていた古い IRC プロトコルのように、ルーム内でグループチャットを行えるプロトコルです。 

既知の_ハブ_の宛先を追加するか（例えば、人気のある _rnscommunity_ ハブの宛先は "28c7c1a68c735693aa8e6b8193ed44b2" です）、アプリの _on the mesh_ セクションにアナウンスが表示されるのを待ちます。その後、ハブに接続して参加するルームを選択するか、独自のルームを作成します。


##### 可能性は無限大！

Reticulous スイート内のさまざまなアプリを探索し、Reticulum とその無限の可能性について学び、何千人ものユーザーが集まるコミュニティに参加し、友人と地域の公開ミートアップを呼びかけ、ポストインターネット時代のネットワークの誕生を見届けましょう。Reticulum 向けに独自のプロトコルやアプリを開発することもできますが、それはこのチュートリアルの範囲外です。


### 他のデバイスに接続する

他のデバイスにローカルで接続する場合や、メッシュネットワークを構築する場合は（Reticulum ネットワークの他の部分に接続されているかどうかにかかわらず）、以下を確認する必要があります。

1. オリジナルの Reticulum ソフトウェアは非常に軽量で省リソースなため、製造から20年未満のコンピューターであれば動作します。古いノートパソコンや Raspberry Pi、その他の SBC をノードとして使用できます。スマートフォンでも構いません。別の L2 Pro や Xiao など、マイクロコントローラーを搭載したデバイスも Reticulum ノードに最適です。

2. もう一方のデバイスに Reticulum をインストールします（ESP32 ベースのデバイスの場合は Reticulous）。

3. より広い Reticulum ネットワークに参加する前に、2台のデバイスをローカルで接続してみます。両方のデバイスで Wi-Fi または Bluetooth をオンにして _"auto"_ インターフェースを有効にするか、両方で同じ LoRa パラメーターを使用します。また、相互接続された Wi-Fi ネットワークを介してデバイスを接続したり、各デバイスで TCP インターフェースを使用してインターネットに接続したりすることもできます。

4. 両方のデバイスが互いに_宛先_を_アナウンス_するまで待ちます。一方のデバイスの LXMF アプリで、もう一方のデバイスの宛先が "on the mesh" リストに表示されたら、それをクリックしてチャットを開始します。

ヒント：Reticulum Network Stack のルーティングは、ノードによる_宛先_の_アナウンス_と、特定の宛先への_経路_を見つけるためにノードが隣接ノードへ送信する_経路要求_に基づいています。Reticulum を実行している別のデバイスに接続するには、両方のデバイスが隣接ノードに宛先を_アナウンス_していることを確認してください。通常、これは Reticulous の起動時に自動的に行われ、その後は30分ごとに行われます。

## 技術サポートと製品に関するディスカッション

<p style={{textAlign: 'center'}}>
  <a href="https://www.facebook.com/groups/1755190828846458" target="_blank">
    <img 
      src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/BannerQRCode_FBNew.jpg" 
      border="0" 
      style={{width: '90%', maxWidth: '800px', height: 'auto'}} 
    />
  </a>
</p>

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>