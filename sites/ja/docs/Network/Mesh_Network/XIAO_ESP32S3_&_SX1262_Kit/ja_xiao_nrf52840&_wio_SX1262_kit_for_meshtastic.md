---
description: XIAO nRF52840 & Wio-SX1262 Kit を使用した Meshtastic
title: XIAO nRF52840 & Wio-SX1262 Kit を使い始める
image: https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-kit.webp
slug: /xiao_nrf52840&_wio_SX1262_kit_for_meshtastic
sidebar_position: 2
sku: 102010710
last_update:
  date: 12/01/2026
  author: Advent Jiang
createdAt: '2025-03-13'
updatedAt: '2026-09-18'
url: https://wiki.seeedstudio.com/ja/xiao_nrf52840&_wio_SX1262_kit_for_meshtastic/
---


<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/3/-/3-102010710-nrf52840_wio-sx1262-kit_1.jpg" alt="pir" width={800} height="auto" /></p>

このキットは XIAO nRF52840 と Wio-SX1262 を組み合わせたもので、BLE 5.0、Thread、Zigbee、LoRa（862～930 MHz）に対応し、低消費電力で動作します。[Meshtastic®](https://meshtastic.org/)、センサーネットワーク、環境モニタリング、資産追跡、教育、イノベーションなど、さまざまな分野に活用できます。

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF52840-Wio-SX1262-Kit-for-Meshtastic-p-6400.html" target="_blank">
            <strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong>
    </a>
</div>

<br></br>

## 概要

### 特長

- **多用途マイクロコントローラー**：FPU を搭載し、最大 64 MHz で動作する Nordic nRF52840 チップを採用。複数の開発用ポートを備え、Arduino / CircuitPython / Micropython に対応
- **高性能な LoRa**：Semtech SX1262 による長距離 LoRa 通信に対応し、868/915 MHz 帯をサポート
- **デュアルモード無線（BLE + LoRa）**：Bluetooth と LoRa の両モードに対応し、異なる領域間の相互接続を実現
- 組み立て時の寸法はわずか **21 mm × 17 mm × 22 mm** で、オンボード BLE アンテナと外付け IPEX LoRa アンテナを組み合わせています（FPC アンテナはキットに付属）。

### 仕様

| **製品** | **仕様** |  
| :- | :- |  
| [XIAO nRF52840](https://www.seeedstudio.com/Seeed-XIAO-BLE-nRF52840-p-5201.html) | **MCU:** Nordic nRF52840  <br /> **コア:** FPU 搭載 ARM® Cortex®-M4、最大 64 MHz |  
| [Wio-SX1262](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html) | **LoRa モジュール:** Semtech SX1262  <br /> **周波数:** 862&#126;930MHz |  
| **無線** | Bluetooth 5.0 / NFC |  
| **インターフェース** | **XIAO nRF52840:**  <br /> - UART × 1、I²C × 1、SPI × 1（SX1262 に接続）  <br /> - NFC × 1、SWD × 1、GPIO（PWM）× 11  <br /> - ADC × 6  <br /> **Wio-SX1262:**  <br />  - SPI × 1（XIAO nRF52840 に接続） |  
| **電源** | **入力電圧:**  <br /> - Type-C: 5V  <br /> - バッテリー（BAT）: 公称 3.7V リチウムイオン（満充電時 4.2V）  <br /> **バッテリー充電電流:** 50mA / 100mA  <br /> **待機時消費電力:** &lt;5µA |  
| **動作温度** | -40°C &#126; 65°C |  
| **寸法** | 21 x 17.8 mm（XIAO PCB フットプリント）、組み立て時：21 x 17 x 22 mm |  

### ピン配置

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf52" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/imageXIAO_nRF52840-2.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_Wio-SX1262_-1.png" alt="pir" width={800} height="auto" /></p>

## はじめに

XIAO nRF52840 & Wio-SX1262 Kit には Meshtastic ファームウェアが書き込み済みのため、すぐに使い始めることができます。

### ファームウェアの書き込み

:::caution note
このキットは OTA（無線経由）アップデートに対応していません。UF2 ファイルのドラッグ＆ドロップまたは Meshtastic Web Flasher を使用してファームウェアを更新してください。
:::

**動画による説明:**

<div class="video-container">
<iframe width="100%" height="500" src="https://www.youtube.com/embed/li6DTOeXK3M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

参考動画：nRF52 の DFU 書き込み手順（SenseCAP T1000-E を使用した実演）。このキットでも同じ DFU モードへの移行と UF2 ファイルのドラッグ操作を行います。

[Meshtastic Web Flasher](https://flasher.meshtastic.org/) にアクセスします。

キットを PC に接続し、デバイスとして `Seeed` → `Seeed XIAO nRF52840 Kit` を選択して、最新のファームウェアを選び、`Flash` をクリックします。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/select-device.png" alt="pir" width={800} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/filw-flash.png" alt="pir" width={800} height="auto" /></p>

`Enter DFU Mode` をクリックすると、`XIAO-xxx` という名前のシリアルポートが表示されます。それをクリックして接続すると、`XIAO-xxx` という名前のドライブが表示されます。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/52840-connect.png" alt="pir" width={800} height="auto" /></p>

UF2 ファイルを DFU ドライブにドラッグします。ファイルの転送後にデバイスが再起動し、ファームウェアが書き込まれます。

### ノード名の確認

[Meshtastic Flasher](https://flasher.meshtastic.org/) にアクセスして `Serial Monitor` を開き、`nodenum` を検索して対応するノード ID を確認します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/device-name3.png" alt="pir" width={800} height="auto" /></p>

### アプリ経由で接続

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>

<TabItem value="ios" label="iOS アプリ">

- Bluetooth パネルで対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/connect-radio.png" alt="pir" width={300} height="auto" /></p>

- コード（デフォルトは `123456`）を入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/pair1.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">

- `+` をクリックし、対象のデバイスを選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-choose.png" alt="pir" width={600} height="auto" /></p>

- コード（デフォルトは `123456`）を入力し、`OK` をクリックしてデバイスに接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/click-ok.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

### パラメーターの設定

メッシュネットワークでの通信を開始するには、地域を設定する必要があります。この設定はデバイスが使用する周波数範囲を制御するため、使用する地域に合わせて設定してください。

<Tabs>
<TabItem value="ios" label="iOS アプリ">

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/set-region.png" alt="pir" width={600} height="auto" /></p>

</TabItem>

<TabItem value="android" label="Android アプリ">
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/SenseCAP/Meshtastic/an-region.png" alt="pir" width={300} height="auto" /></p>

</TabItem>
</Tabs>

**地域一覧**

|**地域コード**|**説明**|**周波数範囲（MHz）**|**デューティサイクル（%）**|**出力制限（dBm）**|
| :-: | :-: | :-: | :-: | :-: |
|UNSET|未設定|該当なし|該当なし|該当なし|
|US|米国|902.0 - 928.0|100|30|
|EU_868|欧州連合 868MHz|869.4 - 869.65|10|27|

より包括的な一覧については、[国別の LoRa 地域](https://meshtastic.org/docs/configuration/region-by-country/)を参照してください。

:::info
**EU_868** では、直近 1 時間を対象に毎分計算される、1 時間あたり 10% のデューティサイクル制限を遵守する必要があります。制限に達すると、再び送信が許可されるまでデバイスは送信を停止します。
:::

デバイスの LoRa 地域を設定したら、必要に応じて[LoRa 設定](https://meshtastic.org/docs/configuration/radio/lora/)を続けることができます。

#### GNSS センサーの設定

[L76K GNSS モジュール](https://www.seeedstudio.com/L76K-GNSS-Module-for-Seeed-Studio-XIAO-p-5864.html)を接続して、トラッカーを作成します。

<p style={{textAlign: 'center'}}><img src="https://media-cdn.seeedstudio.com/media/wysiwyg/upload/image_102010710.gif" alt="pir" width={600} height="auto" /></p>


### 互換性のある SX-1262
別売りの SX1262 は[こちら](https://www.seeedstudio.com/Wio-SX1262-for-XIAO-p-6379.html)から入手できます。

注：XIAO ESP32-S3 キットに付属する Wio-SX1262 はピン配置が異なるため、このキットとの互換性はありません。

## リソース
### ファイルリソース

- **[PDF]** [Xiao リファレンスデザイン](https://files.seeedstudio.com/wiki/XIAO/XIAO-Reference-Design.pdf)
- **[PDF]** [Seeed Studio XlAO nRF52840 BLE 通信距離試験報告書](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed_XIAO_BLE_nRF52840_BLE_Communication_Distance_Test_Report.pdf)
- **[ZIP]** [Seeed Studio XlAO nRF52840 CE |FCC|MIC](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-CE-FCC-MIC.zip)
- **[PDF]** [nRF52840 データシート](https://files.seeedstudio.com/wiki/XIAO-BLE/nRF52840_PS_v1.5.pdf)
- **[PDF]** [Seeed Studio XIAO nRF52840 回路図](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-Sense-v1.1.pdf)
- **[ZIP]** [Seeed Studio XIAO nRF52840 KiCAD ファイル](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_SCH&PCB.zip)
- **[ZIP]** [Seeed Studio XIAO nRF52840 Eagle ファイル](https://files.seeedstudio.com/wiki/XIAO-BLE/SeeedStudio_XIAO_nRF52840_v1.1_KiCAD.zip)
- **[DXF]** [Seeed Studio XIAO nRF52840 寸法図（DXF）](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-DXF.zip)
- **[LBR]** [Seeed Studio XIAO nRF52840 Eagle フットプリント](https://files.seeedstudio.com/wiki/XIAO-BLE/Seeed-Studio-XIAO-nRF52840-footprint-eagle.lbr)
- **[XLSX]** [Seeed Studio XIAO nRF52840 ピン配置シート](https://files.seeedstudio.com/wiki/XIAO-BLE/XIAO-nRF52840-pinout_sheet.xlsx)
- 🔗 **[Kicad]** [Seeed Studio XIAO nRF52840 フットプリント](https://github.com/Seeed-Studio/OPL_Kicad_Library/tree/master/Seeed%20Studio%20XIAO%20Series%20Library)
- **[PDF]** [Xiao nRF52840 対応 SX1262 の回路図](https://files.seeedstudio.com/products/113010003/Wio-SX1262%20for%20XIAO%20V1.0.pdf)
- **[PDF]** [Wio SX-1262 モジュールのデータシート](https://files.seeedstudio.com/products/SenseCAP/Wio_SX1262/Wio-SX1262_Module_Datasheet.pdf
)

### コース資料

<div align="middle"><img width="400" src="https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/cover.jpg" /></div>

- **[電子書籍]** [XIAO：小さなボードの大きな力、Arduino と TinyML をマスターする](https://mjrovai.github.io/XIAO_Big_Power_Small_Board-ebook/)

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