---
description: Meshtastic 向け SenseCAP MeshTracker X1 の紹介。この Wiki では、機能、仕様、ハードウェアの概要、ボタン、LED、ピン一覧を紹介します。
title: SenseCAP MeshTracker X1 の紹介
keywords:
  - トラッカー
  - Meshtastic
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png
sku: 100087698
slug: /meshtracker_x1_intro
sidebar_position: 0
last_update:
  date: 8/20/2026
  author: Advent Jiang
url: https://wiki.seeedstudio.com/ja/meshtracker_x1_intro/
createdAt: '2026-07-13'
updatedAt: '2026-09-18'
---

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/0/100093876._._.png" alt="pir" width={900} height="auto" /></p>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/sensecap-meshtracker-x1-meshtastic-gps-tracker-p-6935.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 </font></span></strong>
    </a>
</div>

デュアルバンド GPS を搭載した世界初のカードサイズの Meshtastic デバイスです。信頼性の高いオフグリッド通信向けに設計された MeshTracker X1 は、863～928 MHz の周波数に対応する IP66 等級の [Meshtastic®](https://meshtastic.org/) GPS トラッカーです。最新の Semtech LR2021 LoRa チップを搭載し、USB-C 接続、最大5日間のバッテリー駆動、屋外での使用に適したコンパクトな設計を特長としています。

### 特長
<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/LoRaWio/20260723-194348.jpg" alt="pir" width={900} height="auto" /></p>


- **いつでも持ち歩ける Meshtastic デバイス** 

SenseCAP MeshTracker X1 は、アウトドア、大規模イベント、緊急時など、携帯電話網の圏外で信頼性の高い通信と位置情報の共有を必要とする人々のために設計されています。携帯しやすい形状と堅牢な IP66 保護性能により、Meshtastic 接続を日常の携帯や実際の現場で活用できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/CompactTracker.jpg" alt="pir" width={900} height="auto" /></p>

- **超高精度のデュアルバンド GPS トラッキング** 

デュアルバンド L1+L5 GNSS と内蔵気圧計により、MeshTracker X1 はシングルバンド GPS よりも信頼性の高い測位と高度の把握を実現します。また、デュアルバンド GPS を搭載した世界初のカードサイズの Meshtastic デバイスです。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/GNSSBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **次世代 LoRa 接続（LR2021）** 

Semtech LR2021 を搭載した MeshTracker X1 は、最大 -141 dBm の感度と 2.6 Mbps の FLRC データレートによる優れた RF 性能を発揮し、より高速で信頼性の高いメッシュ通信を実現します。また、音声や画像の伝送といった将来の機能の基盤となります。

- **信頼性の高い長距離通信** 

915 MHz での試験において、MeshTracker X1 は見通しの良い開けた環境で最大 8 km の信頼性の高い通信を実現し、アウトドアでの冒険、イベント、緊急時にもチームのつながりを維持します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Dazzaristance.jpg" alt="pir" width={900} height="auto" /></p>

- **持ち運びやすいカードサイズの設計** 

薄型軽量の MeshTracker X1 は、アウトドアでの冒険に日常的に携帯できるよう設計されています。ストラップで首から下げたり、バックパックに取り付けたり、自転車用バッグに固定したり、ポケットに入れたりするだけで、手軽にオフグリッド接続を利用できます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/EasyTakingBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **柔軟な振動・音声通知** 

MeshTracker X1 は、内蔵の振動機能とブザーによる柔軟な通知方法を提供します。騒がしいイベント会場、屋外での走行中、静かな小道を気を散らさずに探索したいときでも、受信メッセージに気づくことができます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/VibraBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **屋外での使用に耐える堅牢な IP66 保護性能** 

IP66 等級の防塵・防水性能を備え、雨や泥、ほこりの多い小道など、過酷な屋外環境でも信頼性の高い動作を実現します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/IP66Bazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **USB-C 接続** 
充電、ファームウェアの更新、デバッグに使用できる標準 USB-C インターフェースを備え、過酷な屋外での使用と日常の利便性を両立しています。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Type-CBazzar.jpg" alt="pir" width={900} height="auto" /></p>

- **長時間のバッテリー駆動** 

大容量の 1100mAh バッテリーを中心に最適化された高集積のカードサイズ設計により、最大5日間の駆動時間を実現しながら、屋外への携帯やオフグリッド通信に適したコンパクトさと携帯性を維持しています。


### 仕様

**一般**

|項目|パラメータ|
| :- | :- |
|**メインコントローラー**|Nordic nRF52840|
|**無線**|Bluetooth (v5.0)|
|**LoRa**|Semtech LR2021<br/>863–928 MHz<br/>最大送信電力：22dBm|
|**LED**|1\* RGB|
|**ブザー**|状態表示用ブザー 1\*|
|**ボタン**|操作用ボタン 1\*|
|**モーター**|1\* DRV2605L|
| **気圧**|範囲：300–1100 hPa|
| **温度**<br/>（温度は気圧計から読み取ります）| 範囲：-40～85°C|
|**アンテナ**|内蔵（GNSS/LoRa/Bluetooth）|
|**通信距離**|最大 8 km|
|**IP 等級**|IP66|
|**寸法**|90\*57\*8 mm|
|**デバイス重量**|45g|
|**動作温度**|-20～60℃|
|**認証**|CE/FCC/RoHS/TELEC|

**バッテリー**

|項目|パラメータ|
| :- | :- |
|**バッテリー容量**|充電式高電圧バッテリー、1100mAh|
|**バッテリー残量監視**|バッテリー残量を定期的にアップリンク|
|**充電プロトコル**|USB Type-C|
|**デバイス電源入力**|5V, 0.55A|
|**バッテリー電源入力**|4.4V, 0.22A|
|**満充電時のカットオフ電圧**|4.37V|
|**充電温度範囲**|5～+45℃|

X1 は製品シリーズとして展開される可能性があり、将来発売される新しい製品モデルには追加のセンサー（IMU など）が搭載される予定です。

### ピン一覧

<table>
  <tr>
    <th>コンポーネント</th>
    <th>ピン</th>
    <th>ピン番号</th>
    <th>プロトコル</th>
  </tr>
  <tr>
    <td rowspan="3">LED</td>
    <td>R</td>
    <td>P0.03</td>
    <td rowspan="3">GPIO</td>
  </tr>
  <tr>
    <td>G</td>
    <td>P0.24</td>
  </tr>
  <tr>
    <td>B</td>
    <td>P0.28</td>
  </tr>
  <tr>
    <td>センサー PWR EN</td>
    <td>-</td>
    <td>P1.07</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>ブザー</td>
    <td>-</td>
    <td>P0.25</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td rowspan="3">モータードライバー</td>
    <td>EN</td>
    <td>P1.05</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="2">気圧センサー</td>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="3">6軸センサー（将来のバージョン）</td>
    <td>INT</td>
    <td>P1.02</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td rowspan="3">3軸センサー（将来のバージョン）</td>
    <td>INT</td>
    <td>P1.12</td>
    <td>GPIO</td>
  </tr>
    <tr>
    <td>SCL</td>
    <td>P1.14</td>
    <td rowspan="2">IIC</td>
  </tr>
  <tr>
    <td>SDA</td>
    <td>P1.15</td>
  </tr>
  <tr>
    <td>ボタン</td>
    <td>-</td>
    <td>P0.06</td>
    <td>GPIO</td>
  </tr>
  <tr>
    <td rowspan="7">LR2021</td>
    <td>SPIMISO</td>
    <td>P1.08</td>
    <td rowspan="4">SPI</td>
  </tr>
  <tr>
    <td>SPIMOSI</td>
    <td>P1.09</td>
  </tr>
  <tr>
    <td>SPISCK</td>
    <td>P0.11</td>
  </tr>
  <tr>
    <td>SPInCS</td>
    <td>P0.12</td>
  </tr>
  <tr>
    <td>LR_RST</td>
    <td>P1.10</td>
    <td rowspan="3">GPIO</td>
  </tr>
  <tr>
    <td>LR_BUSY</td>
    <td>P0.07</td>
  </tr>
  <tr>
    <td>LR_DIO8</td>
    <td>P1.01</td>
  </tr>
  <tr>
    <td rowspan="7">GNSS</td>
    <td>TX</td>
    <td>P0.13</td>
    <td rowspan="2">UART</td>
  </tr>
  <tr>
    <td>RX</td>
    <td>P0.14</td>
  </tr>
  <tr>
    <td>Sleep_INT</td>
    <td>P0.30</td>
    <td rowspan="5">GPIO</td>
  </tr>
  <tr>
    <td>PPS0</td>
    <td>P0.04</td>
  </tr>
  <tr>
    <td>RTC_INT</td>
    <td>P0.29</td>
  </tr>
  <tr>
    <td>PWR_EN</td>
    <td>P1.11</td>
  </tr>
  <tr>
    <td>RTC_PWR_EN</td>
    <td>P1.13</td>
  </tr>
   <tr>
    <td rowspan="6">8MB フラッシュ</td>
    <td>SPISCK</td>
    <td>P0.19</td>
    <td rowspan="6">SPI</td>
  </tr>
  <tr>
    <td>SPInCS</td>
    <td>P0.20</td>
  </tr>
  <tr>
    <td>SPIO0</td>
    <td>P0.21</td>
  </tr>
  <tr>
    <td>SPIO1</td>
    <td>P0.22</td>
  </tr>
  <tr>
    <td>SPIO2</td>
    <td>P0.23</td>
  </tr>
  <tr>
    <td>SPIO3</td>
    <td>P1.00</td>
  </tr>
</table>

### ボタン

|ボタン操作|説明|ブザー|
|- |- |- |
|1回押す|電源オン|上昇音|
|2回押す|ノード・位置情報を更新|-|
|3回押す|GPS のオン・オフを切り替え|-|
|4回押す|一時的にミュート・ミュート解除|-|
|5秒間長押し|電源オフ|下降音|

### LED

<table>
  <tr>
    <th colspan="2">点灯状態</th>
    <th colspan="1">デバイスの状態</th>
  </tr>
  <tr>
    <td rowspan="4">🟢緑</td>
    <td>点灯</td>
    <td>デバイスの起動中</td>
  </tr>
  <tr>
    <td>速い点滅 </td>
    <td>正常動作中</td>
  </tr>
  <tr>
    <td>遅い点滅 </td>
    <td>充電中</td>
  </tr>
 <tr>
    <td>点灯</td>
    <td>充電完了</td>
  </tr>
  <tr>
    <td>🔴赤</td>
    <td>点滅</td>
    <td>バッテリー残量低下</td>
  </tr>
    <tr>
    <td>⚪️白</td>
    <td>点灯</td>
    <td>DFU モード／ブートローダーモード</td>
  </tr>
</table>

### ハードウェア図

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/HardwareDiagramBu.png" alt="pir" width={900} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/HardwareDiagram729.png" alt="pir" width={900} height="auto" /></p>

### リソース

[バッテリー試験報告書](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/Battry_Certification.zip)

[バッテリー寿命の計算.xlsx](https://files.seeedstudio.com/wiki/SenseCAP/MeshTrackerX1/X1_for_Meshtastic_Consumption_Test_and_Battery_Life_Calculation.xlsx)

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