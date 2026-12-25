---
description: "LoRa/LoRaWAN、BLE、Wi-Fi、NFC/RFID、GPS/GNSS、Sub-GHz RF、RS485、CAN に対応する Seeed Studio Grove の無線通信およびバス通信モジュールの概要。"
title: Grove ネットワークモジュールガイド
keywords:
  - Grove
image: https://files.seeedstudio.com/wiki/wiki-platform/S-tempor.png
slug: /Grove_network_module_intro
last_update:
  date: 07/19/2023
  author: Matthew
createdAt: '2023-07-20'
updatedAt: '2025-09-02'
url: https://wiki.seeedstudio.com/ja/Grove_network_module_intro/
---


# Groveネットワークモジュールガイド

Groveネットワークモジュールは、Seeed Studioによって導入されたモジュール型電子部品であり、Groveシリーズの一部を構成しています。Groveシリーズのモジュールはプロトタイピングプロセスを簡素化するよう設計されており、電子プロジェクトの構築をより直感的かつ迅速にします。ネットワークモジュールは主にネットワーク機能を提供し、有線または無線手段を通じてデバイスをネットワークに接続することを可能にします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove_Intro/Grove_Network_Module.png" style={{width:1000, height:'auto'}}/></div>

全体として、Groveネットワークモジュールは接続と設定プロセスを簡素化することで電子プロジェクト開発の障壁を大幅に低下させ、機能の実装とアプリケーションの革新に集中できるようにします。

## 特徴

- モジュール設計: Groveモジュールは標準化されたインターフェース（通常は4ピンコネクタ）を介して接続され、ArduinoやRaspberry Piなどのさまざまなメインコントロールボードとの統合が便利です。

- プラグアンドプレイ: ほとんどのGroveモジュールには詳細なドキュメントとサンプルコードが付属しており、ユーザーが迅速に開発を開始できるようになっています。

- 多様性: Groveシリーズにはさまざまなセンサー、アクチュエータ、通信モジュールが含まれており、複数のアプリケーションシナリオに適しています。

## Groveネットワークモジュールの種類

Groveネットワークモジュールには、IoTプロジェクト、ワイヤレスセンサーネットワーク、スマートホームなどのさまざまなシナリオに適用できるさまざまな種類があります。

### LoRa®

#### Grove Wio-E5

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-Wio-E5/1.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove Wio-E5は、EU868およびUS915周波数でLoRa®およびLoRaWAN®プロトコルをサポートするワイヤレスRFモジュールです。簡単なプラグアンドプレイ統合を可能にするオンボードGroveコネクタを備えており、開発ボードに超長距離伝送の強力な機能を提供します。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-LoRa-E5-STM32WLE5JC-p-4867.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove_LoRa_E5_New_Version/"  target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

### Bluetooth

#### Grove - BLE (デュアルモデル) v1.0

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-BLE-dual_model-v1.0/img/Grove-BLE-dual_model-v1.0.jpg" style={{width:900, height:'auto'}}/>
    </div>   
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - BLE (デュアルモデル) v1.0はCSRデュアルモードBluetoothチップを使用しています。このチップはARMアーキテクチャに基づいており、ATコマンドをサポートしています。ユーザーはシリアルボーレート、機器名、ペアリングパスワードに基づいて柔軟に開発できます。</font>
    </div>   
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Blueseeed-Dual-model-HM13.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-BLE-dual_model-v1.0/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - シリアルBluetooth v3.0

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-Serial_Bluetooth_v3.0/img/Grove-Serial_Bluetooth_v3.0.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - シリアルBluetoothは、既存のGrove Base Shieldと互換性があり、透明なワイヤレスシリアル接続のセットアップを設計した使いやすいモジュールです。このシリアルポートBluetoothモジュールは完全なBluetooth V2.0+EDR（Enhanced Data Rate）2Mbps変調を備えた2.4GHz無線トランシーバーとベースバンドを搭載しています。これにより、全体的な設計/開発サイクルが簡素化されることを期待しています。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Serial-Blueseeed-CSR-BC417.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-Serial_Bluetooth_v3.0/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - BLE v1

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgrove20ble.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - BLE v1（Grove - Bluetooth Low Energy v1）は、TI CC2540チップに基づいた低エネルギーBluetoothモジュール--HM-11を使用しています。このモジュールはATコマンドをサポートしています。Grove製品として、Base Shieldを介してArduinoボードと簡単に使用できます。</font>
    </div> 
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Blueseeed-HM11.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-BLE_v1/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

### Wi-Fi

#### Grove - UART Wifi V2

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-Uart_Wifi/img/V2/Main.JPG" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - UART Wifi V2は、広く普及しているESP8266 IoT SoCを搭載したシリアルトランシーバーモジュールです。統合されたTCP/IPプロトコルスタックにより、このモジュールはマイクロコントローラーがわずかなコードでWiFiネットワークとやり取りできるようにします。ホームオートメーション、ネットワークカメラ、ウェアラブル電子機器などの用途に使用できます。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-UART-WiFi-V2-ESP8285.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-UART_Wifi_V2/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

### NFC

#### Grove - NFC (ST25DV64)

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/1/-/1-101021093---grove---nfc_st25dv64kc_-45font_1.jpg" style={{width:900, height:'auto'}}/>
    </div>    
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - NFC (ST25DV64)は、STMicroelectronicsの高度なST25DV64Kチップを基にした革新的で多用途なNFC/RFIDタグボードです。メーカー、DIY愛好家、NFC技術の実験に興味がある方々向けに設計されており、プロジェクトにNFC機能を追加するためのシンプルでコスト効率の高いソリューションを提供します。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-NFC-ST25DV64KC-p-5688.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/grove-nfc-st25dv64/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - NFC(PN532)

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/g/r/grove---nfc-preview.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>近距離無線通信（NFC）は、短距離無線技術のセットです。アクセス制御システムやモバイル決済システムなどの日常的なアプリケーションの背後にある技術です。Grove NFCはI2CまたはUART通信プロトコルを使用するよう設計されており、デフォルトモードはUARTです。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-NFC.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove_NFC/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - NFCタグ

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgrove20nfc20tag.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - NFC Tagは、高度に統合された近距離無線通信タグモジュールです。このモジュールはI2Cインターフェースを備えています。Grove - NFC Tagは独立したPCBアンテナを備えており、使用するエンクロージャから簡単に伸ばすことができるため、プロジェクトの外観デザインにより多くの余地を残します。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-NFC-Tag-p-1866.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove_NFC_Tag/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

### GPS

#### Grove - GPS (SIM28)

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-08bazaar894664_113020003.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>このGrove - GPSモジュールは、SIM28（旧バージョンはu-blox 6）とシリアル通信構成を備えたコスト効率の高いフィールドプログラム可能なガジェットです。個人用ナビゲーションプロジェクトや位置情報サービスに最適な選択肢と考えられます。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-GPS-Module.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-GPS/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - GPS (Air530)

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-GPS_Air_530/IMG/03.png" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - GPS (Air530)は、高性能で高度に統合されたマルチモード衛星測位およびナビゲーションモジュールです。GPS / Beidou / Glonass / Galileo / QZSS / SBASをサポートしており、車載ナビゲーション、スマートウェア、ドローンなどのGNSS測位アプリケーションに適しています。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-GPS-Air530/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>




### RF

#### Grove - 125KHz RFID リーダー

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductgr125k.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>このGrove-125KHz RFID Readerは、uem4100 RFIDカード情報を読み取るためのモジュールで、UartとWiegandの2つの出力形式を備えています。最大7cmの感知距離で高感度を持っています。このモジュールには電子ブリックバージョンもあります。IoTプロジェクトやアクセス制御システムのようなプロジェクトに役立ちます。</font>
    </div>
</div>

<br /><br /><br /><br />


<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-125KHz-RFID-Reader.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-125KHz_RFID_Reader/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - 315MHz RF キット

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-315MHz_RF_Kit/img/315MHz-Simple-RF-Link-Kit.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>このキットは、315MHzの周波数で一方向の無線通信を行うために使用され、送信モジュールと受信モジュールが含まれています。このキットのTwig構成により、屋内で約40メートル、屋外で約100メートルの送信距離が可能です。315MHzの周波数は、米国でライセンスなしで使用するのに適しています。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-315MHz-Simple-RF-Link-Kit.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-315MHz_RF_Kit/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - 433MHz シンプル RF リンクキット

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://files.seeedstudio.com/wiki/Grove-433MHz_Simple_RF_Link_Kit/img/433MHz_Simple_RF.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>このキットは、433MHzの周波数で一方向の無線通信を行うために使用され、送信モジュールと受信モジュールが含まれています。このキットのTwig構成により、屋内で約40メートル、屋外で約100メートルの送信距離が可能です。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-433MHz-Simple-RF-link-kit-p-1062.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-433MHz_Simple_RF_Link_Kit/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - 長距離

Groveは、Seeed Studioによって開発された非常に強力なプラットフォームで、IoTプロジェクトを簡素化することを目的としています。Seeedが製造したほとんどのボードにGroveコネクタを統合し、それらをシステム化しました。今回は、GroveとLoRaを組み合わせて、超長距離の無線モジュールを提供します。


<div class="table-center">
	<table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove - Long Range 433MHz</th>
      <th class="table-trnobg">Grove - Long Range 868MHz</th>
		</tr>
    <tr class="table-trnobg"></tr>
		<tr class="table-trnobg">
			<td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedimg2016-12fpmeipvyrqyuj01mq9hmgyvz.jpg" style={{width:900, height:'auto'}}/></div></td>
			<td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove_LoRa_Radio/img/cover.jpg" style={{width:900, height:'auto'}}/></div></td>
		</tr>
    <tr class="table-trnobg"></tr>
		<tr class="table-trnobg">
			<td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-LoRa-Radio-433MHz-p-2777.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a></div></td>
			<td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-LoRa-Radio-868MHz.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/ja/Grove_LoRa_Radio/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>


#### Grove - シリアル RF Pro

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimages113030000201.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove-Serial RF Proは、低コストで高性能な透明FSKトランシーバーです。ユーザーがUARTボーレート、周波数、出力電力、データレート、周波数偏移、受信帯域幅などのパラメータを柔軟に設定することができます。これは、無線データ伝送製品を設計するための理想的な選択肢であり、無線データ伝送分野で広く使用することができます。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Serial-RF-Pro.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-Serial_RF_Pro/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>


### その他の標準プロトコル

#### Grove - DMX512

<div class="all_container">
     <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductdmx512.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove – DMX512は、GroveインターフェースからDMX512インターフェース（業界標準EIA-485インターフェース）へのアダプターです。Arduinoでステージ照明やDMX512コンソールを簡単に制御することができます。</font>
    </div>  
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-DMX512.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-DMX512/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>



#### Grove- I2C ADC

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-08bazaar890598_3.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove - I2C ADCは、ADC121C021を基にした12ビット精度のADCモジュールです。一定の基準電圧を提供することで、アナログセンサーから収集した値の精度を向上させることができます。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-I2C-ADC.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-I2C_ADC/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - I2C FM レシーバー

Grove - I2C FM Receiverは広帯域FM受信モジュールで、このモジュールはRDA5807Mを基にしています。ヘッドセットジャックがあり、イヤホンやオーディオに接続することができます。

<div class="table-center">
	<table class="table-nobg">
    <tr class="table-trnobg">
      <th class="table-trnobg">Grove - I2C FM Receiver v1.0</th>
      <th class="table-trnobg">Grove - I2C FM Receiver v1.1</th>
		</tr>
    <tr class="table-trnobg"></tr>
		<tr class="table-trnobg">
			<td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-I2C_FM_Receiver/img/Grove-I2C_FM_Receiver_Photo.jpg" style={{width:900, height:'auto'}}/></div></td>
			<td class="table-trnobg"><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/Grove-I2C_FM_Receiver_v1.1/img/IMG_0027a.JPG" style={{width:900, height:'auto'}}/></div></td>
		</tr>
    <tr class="table-trnobg"></tr>
		<tr class="table-trnobg">
			<td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-I2C-FM-Receiver.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a></div></td>
			<td class="table-trnobg"><div class="get_one_now_container" style={{textAlign: 'center'}}><a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-I2C-FM-Receiver-v1-1.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a></div></td>
        </tr>
    </table>
</div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="/ja/Grove-I2C_FM_Receiver/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>


#### Grove - プロトシールド

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comseeedfile2018-08bazaar887092_4.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>このGroveは、Groveシステムのプロトタイプに独自の回路やコンポーネントを追加することを可能にします。Groveコネクターケーブルの4本のライン（S0、S1、VCC、GND）すべてにアクセスできます。また、通常開ボタン用の予約スペースもあります。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-Protoshield.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-Protoshield/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>

#### Grove - RJ45 アダプター

<div class="all_container">
    <div class="xiao_topic_page_pic">
        <img src="https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/h/t/httpsstatics3.seeedstudio.comimagesproductrj4520adapter.jpg" style={{width:900, height:'auto'}}/>
    </div>
    <div class="xiao_topic_page_font1">
        <font size={"2.1"}>Grove-RJ45 Adapterは、標準的なGroveコネクターをRJ45コネクターに変換するモジュールです。2つのRJ45アダプターとケーブルを使用することで、ArduinoとGroveモジュール間の通信を実現できます。これにより、距離の問題でArduinoとGroveが接続しにくいという問題を解決します。</font>
    </div>
</div>

<br /><br /><br /><br />

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/Grove-RJ45-Adapter.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ購入</font></span></strong></a>
    <a class="get_one_now_item" href="/ja/Grove-RJ45_Adapter/" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細を見る</font></span></strong></a>
</div>




## Seeed Studio Fusionと共にGroveセンサーを共同開発

Seeed Studio Fusionは、エンジニアが自身のGroveデザインを実際の製品に変えることを支援するGroveセンサー共同ブランドキャンペーンを開始しました。参加者は、自身のデザインを製造し、Seeed Studio Bazaar（製品購入ページ）で販売することができます。

<div style={{textAlign:'center'}}><img src="https://www.seeedstudio.com/blog/wp-content/uploads/2023/03/project_2.png" style={{width:500, height:'auto'}}/></div>

<div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://docs.google.com/forms/d/e/1FAIpQLSe3A7_rIbn2OLO4JyJd_poGZodItCaRy6M6-3FtdqL3xG1Usg/viewform" target="_blank" rel="noopener noreferrer"><strong><span><font color={'FFFFFF'} size={"4"}> 🖱️ 今すぐ申し込む</font></span></strong></a>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/co-create.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 📚 詳細情報</font></span></strong></a>
</div>


## ✨ コントリビュータープロジェクト

- このページを更新するためのタスクリストがあり、それは私たちの[コントリビュータープロジェクト](https://github.com/orgs/Seeed-Studio/projects/6/views/1?pane=issue&itemId=30957479)に分類されています。私たちはユーザー体験を向上させ、Wikiプラットフォームの開発を通じてより良いサポートを提供することに専念しています。
- [このページへの貢献](https://github.com/orgs/Seeed-Studio/projects/6/views/1?pane=issue&itemId=33960756)は私たちにとって非常に重要です！皆様のご意見を大切にしており、アイデアの生成におけるご協力を心より感謝いたします。

## 技術サポートと製品ディスカッション

私たちの製品を選んでいただきありがとうございます！製品体験がスムーズになるよう、さまざまなサポートを提供しています。異なる好みやニーズに対応するため、いくつかのコミュニケーションチャネルを用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a> 
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a> 
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>