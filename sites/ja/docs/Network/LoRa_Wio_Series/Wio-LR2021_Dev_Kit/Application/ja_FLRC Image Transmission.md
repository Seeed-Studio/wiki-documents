---
description: 2台のWio-LR2021 Dev Kit間で913.76 MHzのFLRCを使用してカメラ画像を送信し、送信機で顔、ジェスチャー、水道メーターのモデルを実行して、ブラウザで結果を表示します。
title: Wio-LR2021 Dev Kit FLRC画像伝送デモ
keywords:
  - Wio-LR2021
  - LR2021
  - FLRC
  - 画像伝送
  - カメラ
  - 顔検出器
  - ジェスチャー認識
  - 水道メーター
  - ESP32-S3
image: https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp
slug: /wio_lr2021_dev_kit_flrc_image_transmission_demo
sku: 100038329
type: project
sidebar_position: 1
last_update:
  date: 11/19/2026
  author: David Du
createdAt: '2026-11-19'
updatedAt: '2026-11-20'
url: https://wiki.seeedstudio.com/ja/wio_lr2021_dev_kit_flrc_image_transmission_demo/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Wio-LR2021 Dev Kit FLRC画像伝送デモ

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/1-100038329-Wio-LR2021-Dev-Kit.webp" style={{width:600, height:'auto'}}/>
</div>

<div className="table-center">
  <table align="center">
        <div className="get_one_now_container" style={{textAlign: 'center'}}>
          <a
            className="get_one_now_item"
            href="https://www.seeedstudio.com/Wio-LR2021-Dev-Kit-p-7040.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <span>
                <font color="#FFFFFF" size="4">
                  今すぐ入手 🖱️
                </font>
              </span>
            </strong>
          </a>
        </div>
  </table>
</div>

## はじめに

2台のWio-LR2021 Dev Kitがあれば、完全なワイヤレスカメラリンクを構築できます。1台が`320 × 240`のフレームを撮影し、**ESP32-S3**で小型の検出モデルを実行して結果を描画し、フレームをJPEGに圧縮します。JPEGは**FLRC**を介して2.6 Mbpsで送信されます。もう1台はPSRAM内で画像を再構成し、ウェブページから配信します。スマートフォンやノートパソコンを受信機のアクセスポイントに接続すれば、アプリをインストールせずにブラウザで画像を確認できます。表示されるのは静止画像の連続であり、動画ストリームではありません。

このデモには4種類の送信機用ビルドがあります。そのうち3種類は、**顔検出**、**ハンドジェスチャー認識**、**水道メーターの読み取り**のモデルを実行します。4種類目は推論を行わずにカメラ画像を送信し、リンクの基準性能を示します。一度に1つのビルドを書き込むため、同じ送信機ハードウェアで4つのモードのいずれも実行できます。

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/flrc_demo_summary.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::note
顔用ビルドは**顔検出器**であり、顔認識システムではありません。顔を見つけてその周囲に枠を描画します。人物が誰であるかは識別せず、認証には適していません。
:::

### 構築するもの

- 画像を撮影し、Swift-YOLOモデルを実行して枠とラベルを描画し、注釈付きJPEGをFLRCで送信する**送信機**。
- 画像を再構成して検証し、最新の完全なフレームをWi-Fi経由で配信する**受信機**。
- 画像、完成した画像の数、現在のフレームレートを表示する、`192.168.4.1`の**ブラウザ画面**。

## 仕組み

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/flrc_demo_architecture.png" style={{width:1000, height:'auto'}} alt="Block diagram of the FLRC camera link: camera, ESP32-S3 inference and JPEG, LR2021 transmitter, FLRC burst, LR2021 receiver, PSRAM reassembly, SoftAP and browser"/>
</div>

### 送信機の処理

送信機は1枚のボードで処理全体を実行します：

1. Media HAT上の**GC2145**カメラが`320 × 240 RGB565`のフレームを撮影します。
2. **ESP32-S3**がフレームをモデルの入力サイズに変更し、推論を実行します。
3. ファームウェアがクラスラベルと信頼度のパーセンテージを含む各検出結果をフレームに描画します。水道メーター用ビルドでは、各桁のスコアと`READING:`の行も描画します。
4. 注釈付きフレームをJPEGに圧縮します。
5. LR2021がJPEGを断片に分割し、画像IDとCRC32を追加して、FLRCのバースト送信で画像を送ります。

このファームウェアビルドでは、カメラとJPEGエンコーダーは固定されています。 

### 受信機の処理

受信機はモデルを実行しません。同じFLRC周波数で受信を待ち、受信したパケットをSPI DMAでPSRAMに転送します。ESP32-S3が断片を再構成し、サイズとCRC32を検証して、最新の完全な画像を配信します。不完全な画像は部分的に表示されず、破棄されます。

ESP32-S3は`SoftAP`と小型のHTTPサーバーも実行します。ページは約200 msごとに最新のJPEGとカウンターを要求するため、ブラウザには常に最新の完全なフレームが表示されます。推論と描画はすべて送信前に行われ、ブラウザは完成したJPEGを受信します。

### FLRCを選ぶ理由

LoRaはデータレートを犠牲にして通信距離を伸ばします。FLRCはその逆で、通信距離が短くなる代わりに、高速で短いバーストを送信します。2.6 Mbpsでは、320 × 240のJPEG 1枚の無線送信時間は1秒未満です。これにより、LoRaクラスの無線機でカメラデモを実現できます。

2.6 MbpsはFLRCの無線伝送速度であり、フレームレートではありません。撮影、推論、JPEGエンコード、送信、再構成にはそれぞれ時間がかかります。[性能](#性能)のセクションでは、動画内で測定された受信機側の速度を示します。

## ハードウェアの準備

### 必要なもの

| 品目 | 数量 | 備考 |
| --- | --- | --- |
| Wio-LR2021 Dev Kit | 2 | 送信機用と受信機用に各1台 |
| GC2145カメラ付きMedia HAT | 1 | 送信機にのみ取り付け |
| サブGHzアンテナ | 2 | 各ボードの`SUB-1G`と記された端子に1本ずつ |
| 2.4 GHzアンテナ | 1 | 受信機のみ。`LR-2.4G` SMAではなく、ESP32-S3の2.4 GHz U.FLパッドに取り付け |
| USB-Cケーブル | 2 | 充電専用ではなく、データ通信対応のもの |
| USB電源 | 2 | 5 V。コンピューターのポートで十分 |
| スマートフォンまたはノートパソコン | 1 | 2.4 GHz Wi-Fi対応 |

### ステップ1 — アンテナを取り付ける

各ボードの`SUB-1G`コネクターにサブGHzアンテナをねじ込みます。手でのみ締めてください。受信機では、`2.4G`と記されたESP32-S3のU.FLパッドに2.4 GHzアンテナを取り付けます。`LR-2.4G` SMAには何も接続しません。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/install_antenna.jpg" style={{width:200, height:'auto'}}/>
</div>

:::caution
アンテナポートが開放された状態で送信すると、パワーアンプに負荷がかかるおそれがあります。どちらのボードも、電源を入れる前にアンテナを取り付けてください。
:::

### ステップ2 — 送信機にカメラHATを取り付ける

Media HATの2つの16ピンソケットを送信機のヘッダーに合わせ、ピン1同士を揃えます。両端を均等に押し込みます。カメラはHATに組み込まれているため、別途FPCケーブルは必要ありません。

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/connect_media_hat.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

:::caution
ボードに電源が入っている間は、カメラHATを接続したり取り外したりしないでください。先にボードの電源を切り、USB-Cを抜いてください。
:::

受信機にはカメラHATを取り付けません。サブGHzアンテナ、2.4 GHzアンテナ、電源を使用しますが、カメラは不要です。

### ステップ3 — 役割を明記する

書き込む前にボードにラベルを付けます：

- **送信機：** カメラHAT、サブGHzアンテナ、給電と書き込み用のUSB-C。
- **受信機：** サブGHzアンテナ、ESP32-S3のU.FLパッドに接続した2.4 GHzアンテナ、コンピューターまたは充電器に接続するUSB-C。

両方のボードは外見が同じですが、ファームウェアは異なります。裏面にラベルを付けておくと、後で書き直す手間を省けます。

### ステップ4 — 両方のボードに電源を供給する

両方のボードにUSB-Cを接続します。受信機はアクセスポイントとウェブサーバーに、送信機はカメラと無線機に電源が必要です。録画されたデモではUSB電源を使用しています。

<div style={{textAlign:'center'}}>
  <img src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/img/power_dev_kit.jpg" style={{width:600, height:'auto'}}/>
</div>

## ソフトウェアの準備

**受信機**用のファームウェアをダウンロードします： 
 - [受信機用ファームウェア](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-rx-260914-1522.bin)

**送信機**用のファームウェアをダウンロードします：
  - [顔検出ファームウェア](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-face-detection-260914-1520.bin)
  - [ジェスチャー検出ファームウェア](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-gesture-detection-260914-1525.bin)
  - [メーター読み取りファームウェア](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/flrc-tx-digital-meter-water-260914-1523.bin)

### 受信機に書き込む

<Tabs groupId="flash-tool">
<TabItem value="esptool" label="esptool">

ポートを使用しているシリアルターミナルをすべて閉じ、次を実行します：

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-rx-260914-1522.bin
```

`<PORT>`をボードのポートに置き換えます：

| システム | ポート |
| --- | --- |
| Windows | `COM5`またはデバイスマネージャーに表示される番号 |
| macOS | `/dev/cu.usbmodem*` |
| Linux | `/dev/ttyACM0` |

</TabItem>
<TabItem value="gui" label="ESP Flash Download Tool">

1. **ESP Flash Download Tool**を開き、**ESP32-S3**を選択します。
2. `flrc-rx-260914-1522.bin`を追加します。
3. ダウンロードアドレスを`0x0`に設定します。
4. ポートを選択し、ダウンロードを開始します。
5. ツールの処理が完了したら、ボードの**RESET**を押します。

</TabItem>
</Tabs>

### 送信機に書き込む

送信機用ビルドのいずれかを使って同じ手順を繰り返します。まず顔用ビルドを使用します：

```bash
python -m esptool -p <PORT> -b 115200 --before default-reset --after hard-reset write-flash 0x0 flrc-tx-face-detection-260914-1520.bin
```

モードを変更するには、別の送信機用ビルドを書き込みます。受信機はそのまま使用します。

:::caution
結合済みイメージを`0x0`に書き込んでください。分割ビルドのブートローダーやアプリケーションのオフセットは使用しないでください。書き込み中はボードを取り外さないでください。書き込みにより工場出荷時のファームウェアは置き換えられます。
:::

### シリアルログを開く

両方のビルドは、ボーレート`115200`、`8 data bits`、`no parity`、`1 stop bit`で起動メッセージとステータスメッセージを出力します。ポートはUSB CDCなので、ボーレートは名目上の値です。

- AI送信機はモデル名、カメラモード、FLRC設定を出力します。
- 受信機はアクセスポイント、画像カウンター、破棄された画像を出力します。

## デモを実行する

### ステップ1 — 受信機を起動する

受信機にUSB-Cを接続し、**RESET**を1回押します。アクセスポイントが表示されるまで待ちます。SSIDは`Wio-LR2021-FLRC-RX-`で始まり、受信機のWi-Fi MACアドレスから生成された4桁の16進文字で終わります。パスワードは`12345678`です。

ネットワークが表示されない場合は、シリアルログを開いてアクセスポイントのメッセージを確認します。受信機用ビルドが書き込まれていることと、2.4 GHzアンテナがESP32-S3のU.FLパッドに取り付けられていることを確認してください。ボードに安定した5 Vの電源が供給されていることも確認してください。

### ステップ 2 — ブラウザを使用するデバイスを接続する

スマートフォンまたはノートパソコンから `Wio-LR2021-FLRC-RX-xxxx` ネットワークに接続します。デバイスはこのネットワークに接続したままにしてください。インターネット接続は必要ありません。

一部のスマートフォンでは、アクセスポイントにインターネット接続がない場合、モバイルデータ通信に切り替わります。テスト中はモバイルデータ通信をオフにするか、Wi-Fi 接続を維持するオプションを選択してください。

### ステップ 3 — ページを開く

ブラウザを開き、次のアドレスにアクセスします：

```
http://192.168.4.1
```

ページには黒い背景、2 行の白いテキスト、最新の画像が表示されます。ログインやコントロールパネルはありません。

### ステップ 4 — 送信機の向きを調整する

送信機の電源を入れ、カメラを被写体に向けます。最初の画像が表示されるまで数秒かかる場合があります。最良の結果を得るには：

- 被写体をフレーム内に収め、適切な距離を保ちます。
- 均一な照明を使用します。強い逆光や反射光があると被写体が見えにくくなります。

## 表示内容

### ページヘッダー

ページの画像の上には、2 つのカウンターとレートが表示されます：

```
Received frames: 174 (image 23)
FPS: 2.22
```

- **Received frames** は、受信機が受信を完了した JPEG 画像の数です。
- **image** は、送信機が割り当てた画像 ID です。
- **FPS** は、受信機が測定したエンドツーエンドのレートです。

フレーム数と画像 ID は別のものであり、一致する必要はありません。リセット後は異なる場合があります。

### 顔検出

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/face_detect.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

顔検出ビルドは、検出された顔の周囲にマゼンタ色の枠を描き、`face` と信頼度のパーセンテージを示すラベルバーを表示します。バーは枠の左上隅に配置されます。ページはフレームを回転しないため、表示したい向きにカメラを取り付けてください。

検出器は人物を識別しません。異なる 2 人に対しても同じ `face` ラベルが表示されます。

### ジェスチャー認識

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/gesture_meter_recognition.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

ジェスチャー認識ビルドは、手の周囲に枠を描き、`paper`、`rock`、または `scissors` のラベルを付けます。このフレームでは、モデルが同じ握りこぶしに対して重複する 2 つの候補を返したため、送信機は 2 つの枠と 2 つのラベルを描画しました。ファームウェアは重複する候補を統合しません。スコアが高い方がより適切な候補です。

一度に片手だけを見せ、指をフレーム内に収めてください。背景が複雑にならないようにしてください。モデルは 3 種類のジェスチャーで学習されており、任意の手の形には対応していません。

### 水道メーターの読み取り

水道メーター読み取りビルドは、各数字の周囲に枠を描き、枠の上にスコアを表示します。また、画像の下部に黄色の `READING:` 行を追加します。読み取り値は検出された数字から組み立てられます。メーターが傾いていたり、数字が一部隠れていたりすると、読み取り値がフレームごとに変わる場合があります。

これは読み取りを補助するものであり、認定されたメーター読み取り装置ではありません。請求や報告の業務で使用する前に、読み取り値をメーターと照合してください。

### カメラ画像のベースライン

<div class="table-center">
<iframe width="600" height="350" src="https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/video/raw_camera.mp4?autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>
</div>

カメラ画像ビルドは、推論を行わずにカメラ画像を送信します。デモで最も高速なモードであり、モデルを追加する前に通信を確認するのに最適です。動画では画像が上下逆に表示されています。受信機は JPEG を受信したまま表示し、回転しません。正しい向きで表示するには、カメラを正立させて取り付けてください。

## パフォーマンス

これらのレートは、デモ動画の受信機ページから読み取ったものです。撮影、推論、描画、JPEG エンコード、FLRC 送信、再組み立てをすべて含むエンドツーエンドのレートです。

| 送信機ビルド | デバイス上の処理 | 観測されたレート |
| --- | --- | --- |
| カメラ画像 | 撮影、JPEG、FLRC | 7.6～9.9 fps、最大 `11.27` fps |
| 顔検出 | 96 × 96 モデル、描画、JPEG、FLRC | 約 `2.2` fps |
| ジェスチャー認識 | 192 × 192 モデル、描画、JPEG、FLRC | 約 `0.9` fps |
| 水道メーターの読み取り | 192 × 192 モデル、描画、JPEG、FLRC | 約 `0.8` fps |

このデモでは、カメラ画像ビルドがパイプラインの上限を示しますが、レートを保証するものではありません。AI ビルドはフレームごとにモデルを実行するため、速度が低下します。また、192 × 192 モデルは 96 × 96 の顔検出モデルよりも処理に時間がかかります。2.6 Mbps の FLRC レートはフレームレートではありません。画像サイズとフレームごとの処理が主な制約となります。

## リソース

### ファームウェア

- 🗃️ [**Wio-LR2021 Dev Kit FLRC 画像デモファームウェアセット**](https://files.seeedstudio.com/wiki/Wio-LR2021_Dev_Kit/res/demo_firmware/FLRC_Image_Demo_Firmware_Set.zip)

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数の連絡窓口をご用意しています。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>
