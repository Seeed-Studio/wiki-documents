---
description: SenseCAP MeshTracker X1 で 1090 MHz の ADS-B 放送を受信し、Bluetooth または USB シリアル経由でブラウザ上に近くの航空機を追跡します。
title: ADS-B 航空機追跡
keywords:
  - SenseCAP
  - MeshTracker X1
  - Meshtastic
  - LR2021
  - ADS-B
  - 航空機追跡
  - 1090 MHz
  - Web Bluetooth
image: https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png
slug: /meshtastic_x1_adsb
sku: 100093876,100019795
sidebar_position: 2
last_update:
  date: 12/23/2026
  author: Michelle Huang
createdAt: 2026-12-24T00:00:00.000Z
updatedAt: '2026-12-24'
url: https://wiki.seeedstudio.com/ja/meshtastic_x1_adsb/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SenseCAP MeshTracker X1 で航空機を追跡する

SenseCAP MeshTracker X1 を使用して、近くの航空機から自動従属監視放送（ADS-B）信号を受信し、コールサイン、高度、速度、位置をブラウザで確認します。

## 仕組み

X1 の LR2021 無線機は、1090 MHz でダウンリンクフォーマット 17（DF17）の ADS-B メッセージを受信します。受信したメッセージは BLE または USB 経由で転送されます。ブラウザがレポートをデコードし、航空機の位置を表示します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/adsb-flow.svg" alt="Aircraft broadcast ADS-B signals at 1090 MHz to the X1, which sends reports to the dashboard over BLE or USB." width={900} height="auto" /></p>

X1 は両方のモードで同じ無線機を使用します。ADS-B の受信中は Meshtastic のメッセージ通信が一時停止します。

:::caution
この表示は観察目的にのみ使用してください。レポートが遅延したり、不完全だったりする場合があります。航行や衝突回避には絶対に使用しないでください。
:::

## ファームウェアを書き込む

[X1 のファームウェアとダッシュボードをダウンロード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.zip)し、アーカイブを展開します。すでに v2 ファームウェアを使用している場合は、[ADS-B モードに切り替える](#ADS-B-モードに切り替える)に進んでください。

### 1. DFU モードに切り替える

USB を取り外します。前面ボタンを押したまま USB データケーブルを素早くコンピュータに接続し、LED が**白色に点灯**するまで押し続けます。ボタンを離します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/dfu.webp" alt="Hold the X1 front button while connecting the USB cable" width={340} height="auto" /></p>

### 2. UF2 をコピーする

**X1** という名前のリムーバブルドライブを探します。表示されない場合は、別のデータケーブルを試し、ボタン操作を繰り返してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/drive.png" alt="X1 removable drive in the computer's file manager" width={250} height="auto" /></p>

**X1-Meshtastic-ADSB-RX-v2.uf2** をドライブのルートにコピーします。コピーが完了するまでケーブルを接続したままにしてください。X1 が再起動するとドライブは表示されなくなります。

## ADS-B モードに切り替える

前面ボタンを使用してモードを切り替えます。書き込み後に起動時の青色点灯を見逃した場合は、Meshtastic の起動を待ってからボタンを 5 回押します。

| X1 の状態 | ボタン操作 | 結果 |
| --- | --- | --- |
| 起動時、青色点灯（3 秒） | 2 回押す | ADS-B を起動 |
| 起動時、青色点灯（3 秒） | 3 秒待つ | Meshtastic を起動 |
| Meshtastic | 素早く 5 回押す | ADS-B で再起動 |
| ADS-B | 2.2 秒間押し続けて離し、待つ | Meshtastic に戻る |

ADS-B モードでは、青色 LED の明滅は X1 が受信待機中であることを示します。緑色は有効なレポートを受信したことを示します。

## 最初の航空機を受信する

### 空がよく見える場所を探す

X1 を屋外に持ち出し、屋根、金属構造物、高層ビルから離れた場所に置きます。リアルタイムで確認するには BLE の通信範囲内にとどまるか、ノートパソコンと USB ケーブルで接続します。X1 の電源を入れたまま受信させ、後で再接続することもできます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/Scanning.gif" alt="X1 scanning for ADS-B broadcasts" width={300} height="auto" /></p>

### ダッシュボードに接続する

デスクトップ版 Chrome または Edge で、[v2 ダッシュボード](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2.html)を独立したブラウザタブで開くか、展開したダッシュボードファイルを開きます。ブラウザがローカルデバイスへのアクセスをブロックする場合は、オンラインのダッシュボードを使用してください。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/connect.png" alt="Disconnected dashboard with Bluetooth and USB Serial buttons" width={900} height="auto" /></p>

以下から接続方法を選択します。接続後、無線機が受信モード（RX）になっていることを確認します。

<Tabs defaultValue="ble">
<TabItem value="ble" label="Bluetooth">

1. コンピュータで Bluetooth を有効にし、ダッシュボードの **Bluetooth** をクリックします。
2. ブラウザのデバイス選択画面で **X1-ADSB** を選択し、確定します。
3. **BLE A· Receiver online** と **RX** が表示されていることを確認します。通常のメッシュデバイスしか表示されない場合は、ADS-B モードへの切り替え操作を繰り返してください。

</TabItem>
<TabItem value="usb" label="USB シリアル">

1. USB データケーブルで X1 を接続します。そのポートを使用しているシリアルモニターや書き込みツールをすべて閉じます。
2. **USB Serial** をクリックし、X1 のシリアルポートを選択して確定します。
3. **USB A· Receiver online** と **RX** が表示されていることを確認します。X1 がリムーバブルドライブとして表示される場合は、まだ DFU モードです。

</TabItem>
</Tabs>

### X1 で受信状態を確認する

コンピュータの前に戻らなくても LED を確認できます。ADS-B の動作状態は視覚的に通知され、ブザーは鳴りません。

| LED | 意味 |
| --- | --- |
| 1.5 秒ごとに青色で短く明滅 | このセッションで最初の有効な DF17 レポートを待機しています。 |
| 緑色に点灯 | 過去 10 秒以内に有効なレポートを受信しました。 |
| 2 秒ごとに緑色で 2 回点滅 | このセッションですでに有効なレポートを受信しています。過去 10 秒間に新しい有効なレポートは受信していません。 |
| 赤色に点灯 | 無線機の初期化に失敗しました。ダッシュボードでエラーコードと発生段階を確認してください。 |

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/received.gif" alt="X1 after receiving a valid ADS-B report" width={800} height="auto" /></p>

### 最初のレポートを確認する

まず **Receiver online** と **RX** を確認します。これらはデータリンクと受信機の状態を示します。**valid** の値が増加することを確認します。各航空機の国際民間航空機関（ICAO）アドレスは、**Flight / ICAO** の下に 6 桁の 16 進数で表示されます。円形の表示が空でも、これで航空機の受信を確認できます。

行を選択すると、最新の詳細情報を確認できます。位置情報が得られたら、レーダー上の航空機を選択して対応する行を強調表示できます。

:::tip
BLE の通信範囲外に出た場合は、X1 の電源を入れたまま、同じブラウザタブから再接続してください。X1 は過去 5 分間のレポートを最大 256 件再送できます。通信量が多い場合は、古いレポートがより早く上書きされることがあります。再起動するとこのメモリは消去されます。
:::

## ダッシュボードの見方

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/reports.png" alt="The radar plots one aircraft while the list shows three aircraft with different fields available." width={900} height="auto" /></p>

### 件数が異なる理由

各航空機は複数のレポートを送信します。1 件のレポートで航空機がリストに追加されますが、レーダーにシンボルを表示するには位置情報が必要です。

| 表示 | 見方 |
| --- | --- |
| Valid / rejected | 受信機が受け付けた DF17 フレームと、読み取りに失敗したものやその他の形式の合計数です。1 機の航空機から多数のレポートが届くことがあります。 |
| ICAO since boot | この受信セッション中に記録された重複のないアドレスの数です。最大 256 件です。 |
| Decoded frames | このページで処理されたレポートの数です。  |
| Plotted | デコードされた位置情報が 5 分未満の航空機の数です。位置情報は最新のメッセージより古い場合があります。 |

### レーダーの中心を設定する

- **Auto center** は、最初に取得できた航空機の位置を初期基準として使用します。表示の中心にある航空機が、実際には遠くにいる場合があります。受信機を中心に表示するには、次を選択します。

- コンピュータが X1 のそばにある場合は **Use my location** を選択するか、**Set receiver location** を展開し、X1 の緯度と経度を十進度で入力して **Apply** をクリックします。

緑色のシンボルは最近の位置を示します。灰色のシンボルは、45 秒より古い位置、またはストリームの切断や停止を示します。

## Meshtastic に戻る

**Disconnect** をクリックします。X1 のボタンを再起動するまで約 **2.2 秒間**押し続けてから離します。起動時の青色点灯が続く 3 秒間はボタンを押さずに待ちます。Meshtastic アプリで再接続します。ブラウザを閉じるだけでは、受信機は ADS-B モードのままです。

標準ファームウェアに戻すには、[公式の X1 書き込みガイド](https://wiki.seeedstudio.com/ja/x1_get_started_for_meshtastic/)に従ってください。

## 独自の ADS-B 受信機をカスタマイズする

[v2 ソースパッケージ](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/lr2021/adsb/meshtastic/X1-ADSB-v2-source.zip)をダウンロードします。以下のファームウェアのパスは、同梱の `mesh/` ディレクトリからの相対パスです。ブラウザのコードは `X1-ADSB-v2/X1-ADSB-v2.html` にあります。

<details>
<summary>X1 の受信モードへの切り替え方法を変更する</summary>

`src/input/ButtonThread.cpp` では、複数回押しのハンドラーが `case 5` を使用して一度限りの起動マーカーを設定し、再起動します。`src/main.cpp` では、起動コードが `src/X1Air.cpp` の `x1AirBoot()` を呼び出します。この関数はマーカーを消費するか、起動中に 2 回押されたかを確認します。ショートカットを変更するには、switch 文で未使用の押下回数を選び、マーカーとリセットのロジックを維持してください。メッシュモードに戻るための明確な手段を確保してください。

</details>

<details>
<summary>無線検出とフレーム処理を調整する</summary>

`src/X1Air.cpp` の `configureAir()` は、1090 MHz で LR2021 のオンオフキーイング（OOK）検出器と反転マンチェスターデコードを使用し、2 つの半ビットのパルス位置を復元します。

```cpp
float noise = r.getRSSI(false);
float threshold = (noise < -20 && noise > -150) ? noise + 10 : -85;
STEP(setOokDetectionThreshold(threshold));
```

しきい値を比較するには、オフセットを少しずつ変更し、同程度の時間間隔で有効なレポートと棄却された候補を記録します。巡回冗長検査（CRC）と DF17 フィルターは有効のままにしてください。割り込みハンドラー `airIRQ()` はフラグを設定するだけです。メインループはパケットを読み取り、`(data[0] >> 3) == 17` を検査して、循環バッファーに保存します。時間のかかる処理は割り込みハンドラー内で行わないでください。

</details>

<details>
<summary>独自のアプリケーションで v2 ストリームを読み取る</summary>

`StreamState::service()` は改行区切りのテキストを送信します。USB シリアルを 115200 ボーで開きます。BLE では、X1 は汎用非同期送受信機（UART）をエミュレートします。Nordic UART Service の送信（TX）キャラクタリスティックを購読してください。

| BLE 項目 | 汎用一意識別子（UUID） |
| --- | --- |
| サービス | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| TX 通知 | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` |

改行が届くまで断片を再結合してください。BLE のチャンクは、1 つのレコードの一部だけの場合もあります。以下の例は、ステータス行に続いて航空機レポートが送られる様子を示しています。

```text
#V2,AE123456,98000,4,0,0,4,0,3,RX
!2,6000,8D40621D58C386435CC412
```

ステータスのフィールドは、起動識別子（ID）、稼働時間（ミリ秒）、リセットフラグ、最後の BLE 切断理由、無線の結果、有効件数、棄却件数、一意のアドレス数、無線ステージです。レポートのフィールドは、シーケンス番号、経過時間（ミリ秒）、22 桁の 16 進数です。元の 3 バイトのパリティはすでに削除されています。

ダッシュボードスクリプトの `ingest()` に従い、同じ起動セッション内の重複するシーケンスを破棄し、到着時刻から報告された経過時間を差し引いてください。起動 ID が変わったら、シーケンスの追跡情報を消去してください。

</details>

## トラブルシューティング

<details>
<summary>受信機はオンラインですが、航空機が表示されません。</summary>

無線ステージが **RX** で、稼働時間が進んでいることを確認してください。LED が青く点滅し続ける場合は、見通しの良い場所に移動し、数分間観察してください。受信状況は、周辺の航空交通、障害物、1090 MHz におけるアンテナの応答に左右されます。棄却件数が増えているだけでは、有効な航空機レポートを受信したとは確認できません。

</details>

<details>
<summary>ブラウザで X1-ADSB が見つかりません。</summary>

LED を確認し、ADS-B モードになっていることを確かめてください。他のクライアントを閉じ、Bluetooth を有効にして、対応ブラウザでダッシュボードを直接開いてください。Bluetooth の選択画面を利用できない場合は、USB シリアルを試してください。LED が白く点灯し、X1 ドライブが表示されている場合、ボードは DFU モードです。

</details>

<details>
<summary>LED が赤く点灯したままです。</summary>

ダッシュボードで無線エラーとステージを確認してください。正常に動作することが確認済みの USB データケーブルで再接続し、もう一度 ADS-B モードに入ることを試してください。これにより、接続の切断と受信機の再起動を区別できます。

</details>

## リソース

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
