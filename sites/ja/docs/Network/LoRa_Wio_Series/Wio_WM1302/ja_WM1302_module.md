---
description: LoRaWAN® ゲートウェイモジュール WM1302 の入門ガイド。
title: LoRaWAN® ゲートウェイモジュール WM1302
keywords:
  - wio
  - docusaurus
image: https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.webp
slug: /WM1302_module
sku: 114992549, 114992550, 114992629, 114992628, 113100022, 114992967, 114992969, 114992991, 100021717, 114993268
last_update:
  date: 12/15/2025
  author: David Du
createdAt: '2023-01-30'
updatedAt: '2026-03-03'
url: https://wiki.seeedstudio.com/ja/WM1302_module/
---

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.jpeg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_3.jpeg" alt="pir" width={600} height="auto" /></p>

<!-- <p style="text-align:center"><a href="https://www.seeedstudio.com/WM1302-LoRaWAN-Gateway-Module-SPI-EU868-p-4889.html" target="_blank"><img src="https://files.seeedstudio.com/wiki/Seeed-WiKi/docs/images/get_one_now.png" border=0 /></a></p>  -->
[<p><img src="https://files.seeedstudio.com/wiki/common/Get_One_Now_Banner.png" alt="pir" width={600} height="auto" /></p>](https://www.seeedstudio.com/WM1302-LoRaWAN-Gateway-Module-SPI-EU868-p-4889.html)
> LoRaWAN® は、LoRa Alliance® のライセンスに基づいて使用される商標です。
LoRa® マークは、Semtech Corporation またはその子会社の商標です。

:::note
Wio-E5 モジュールをベースとした Wio-E5 シリーズを最近リリースしました。

[こちら](https://www.seeedstudio.com/lora-c-755.html?product_list_stock=3)をクリックして、[Wio-E5 モジュール](https://wiki.seeedstudio.com/ja/LoRa-E5_STM32WLE5JC_Module/)、[Grove モジュール](https://wiki.seeedstudio.com/ja/Grove_LoRa_E5_New_Version/)、[ミニ開発ボード](https://wiki.seeedstudio.com/ja/LoRa_E5_mini/)から[開発キット](https://wiki.seeedstudio.com/ja/LoRa_E5_Dev_Board/)まで、LoRa-E5 ファミリーの新製品をご覧ください。

STM32WL シリーズ向け STM32Cube MCU パッケージ（SDK）を使用した LoRaWAN® エンドノードの作成、LoRaWAN® ネットワークへの参加とデータ送信については、[ミニ開発ボード](https://wiki.seeedstudio.com/ja/LoRa_E5_mini/)および[開発キット](https://wiki.seeedstudio.com/ja/LoRa_E5_Dev_Board/)の Wiki ページをご覧ください。
:::

:::note
WM1302 モジュールには、インターフェースが異なる2つのバージョンがあります。現在は `SPI` バージョンが主流です。`USB` バージョンを使用する場合、ハードウェアの変更に伴い、モジュールを正常に動作させるには元の公式ファームウェアを調整する必要があります。詳しくは**よくある質問**のセクションをご覧ください。
:::

WM1302 モジュールは、Mini PCIe フォームファクターを採用した新世代の LoRaWAN® ゲートウェイモジュールです。Semtech® SX1302 ベースバンド LoRaWAN® チップを搭載し、ゲートウェイ製品における長距離無線伝送の可能性をさらに広げます。従来の SX1301 および SX1308 LoRa® チップと比べて、感度が高く、消費電力と動作温度が低いことが特長です。

WM1302 LoRaWAN® ゲートウェイモジュールには、US915 と EU868 の両周波数帯に SPI バージョンと USB バージョンがあり、EU868、US915、AS923、AS920、AU915、KR920、IN865 など、幅広い LoRaWAN® 周波数プランから選択できます。

WM1302 モジュールは CE、FCC、TELEC 認証を取得しており、LoRaWAN® ゲートウェイデバイスの開発および認証プロセスの簡素化に役立ちます。

WM1302 は M2M および IoT アプリケーション向けに設計されており、LPWAN ゲートウェイが対応するさまざまな用途に幅広く利用できます。LoRaWAN® ゲートウェイやホットスポットなどの LoRa® ゲートウェイデバイスを開発する際に、技術的な難しさと所要時間を大幅に削減するための最適な選択肢です。

## 特長

- **Semtech® SX1302 ベースバンド LoRa® チップを搭載**し、極めて低い消費電力と高い性能を実現。
- **標準の52ピンエッジコネクタを備えた Mini PCIe フォームファクター**により、さまざまなゲートウェイデバイスに容易に組み込み可能。
- **極めて低い動作温度**により、追加の放熱対策が不要で、LoRaWAN® ゲートウェイを小型化。
- SX1250 送受信フロントエンドにより、SF12 で -139 dBm までの**高感度**を実現。3.3V で最大 26 dBm の送信電力。
- **CE、FCC、TELEC 認証を取得**。最終製品の認証プロセスを簡素化。

## ハードウェア概要

### 構成図

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/diagram.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/diagram.jpg" alt="pir" width={600} height="auto" /></p>

### ピン配置

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_1.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_1.png" alt="pir" width={600} height="auto" /></p>

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_2.jpeg" alt="pir" width={600} height="auto" /></p>

<br />

#### Raspberry Pi ピン配置の対応表

<table class="tg">
<thead>
<tr>
<th class="tg-4onr">40ピン番号（BOARD#）</th><th class="tg-ev79">Raspberry Pi GPIO（BCM#）</th><th class="tg-ev79">WM1302 Pi HAT ピン配置</th>
</tr>
</thead>
<tbody>
<tr>
  <td class="tg-4onr">1</td>
  <td class="tg-f42p">3.3V</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">2</td>
  <td class="tg-f42p">5V</td>
  <td class="tg-f42p">5V</td>
</tr>

<tr>
  <td class="tg-4onr">3</td>
  <td class="tg-f42p">GPIO 2</td>
  <td class="tg-f42p">I2C_SDA</td>
</tr>

<tr>
  <td class="tg-4onr">4</td>
  <td class="tg-f42p">5V</td>
  <td class="tg-f42p">5V</td>
</tr>

<tr>
  <td class="tg-4onr">5</td>
  <td class="tg-f42p">GPIO 3</td>
  <td class="tg-f42p">I2C_SCL</td>
</tr>

<tr>
  <td class="tg-4onr">6</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">7</td>
  <td class="tg-f42p">GPIO 4</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">8</td>
  <td class="tg-f42p">GPIO 14</td>
  <td class="tg-f42p">GPS_RXD</td>
</tr>

<tr>
  <td class="tg-4onr">9</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">10</td>
  <td class="tg-f42p">GPIO 15</td>
  <td class="tg-f42p">GPS_TXD</td>
</tr>

<tr>
  <td class="tg-4onr">11</td>
  <td class="tg-f42p">GPIO 17</td>
  <td class="tg-f42p">SX1302_RESET<br />SPI バージョン：アクティブハイ<br />USB バージョン：アクティブロー</td>
</tr>

<tr>
  <td class="tg-4onr">12</td>
  <td class="tg-f42p">GPIO 18</td>
  <td class="tg-f42p">SX1262_BUSY</td>
</tr>

<tr>
  <td class="tg-4onr">13</td>
  <td class="tg-f42p">GPIO 27</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">14</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">15</td>
  <td class="tg-f42p">GPIO 22</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">16</td>
  <td class="tg-f42p">GPIO 23</td>
  <td class="tg-f42p">SX1262_DIO1</td>
</tr>

<tr>
  <td class="tg-4onr">17</td>
  <td class="tg-f42p">3.3V</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">18</td>
  <td class="tg-f42p">GPIO 24</td>
  <td class="tg-f42p">SX1262_DIO2</td>
</tr>

<tr>
  <td class="tg-4onr">19</td>
  <td class="tg-f42p">GPIO 10</td>
  <td class="tg-f42p">SPI_MOSI</td>
</tr>

<tr>
  <td class="tg-4onr">20</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">21</td>
  <td class="tg-f42p">GPIO 9</td>
  <td class="tg-f42p">SPI_MISO</td>
</tr>

<tr>
  <td class="tg-4onr">22</td>
  <td class="tg-f42p">GPIO 25</td>
  <td class="tg-f42p">GPS_RST</td>
</tr>

<tr>
  <td class="tg-4onr">23</td>
  <td class="tg-f42p">GPIO 11</td>
  <td class="tg-f42p">SPI_SCK</td>
</tr>

<tr>
  <td class="tg-4onr">24</td>
  <td class="tg-f42p">GPIO 8</td>
  <td class="tg-f42p">SX1302_CS</td>
</tr>

<tr>
  <td class="tg-4onr">25</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">26</td>
  <td class="tg-f42p">GPIO 7</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">27</td>
  <td class="tg-f42p">GPIO 0</td>
  <td class="tg-f42p">I2C_SDA(EEPROM)</td>
</tr>

<tr>
  <td class="tg-4onr">28</td>
  <td class="tg-f42p">GPIO 1</td>
  <td class="tg-f42p">I2C_SCL(EEPROM)</td>
</tr>

<tr>
  <td class="tg-4onr">29</td>
  <td class="tg-f42p">GPIO 5</td>
  <td class="tg-f42p">SX1262_RST</td>
</tr>

<tr>
  <td class="tg-4onr">30</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">31</td>
  <td class="tg-f42p">GPIO 6</td>
  <td class="tg-f42p">SX1262_CS</td>
</tr>

<tr>
  <td class="tg-4onr">32</td>
  <td class="tg-f42p">GPIO 12</td>
  <td class="tg-f42p">GPS_WAKE_UP</td>
</tr>

<tr>
  <td class="tg-4onr">33</td>
  <td class="tg-f42p">GPIO 13</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">34</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">35</td>
  <td class="tg-f42p">GPIO 19</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">36</td>
  <td class="tg-f42p">GPIO 16</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">37</td>
  <td class="tg-f42p">GPIO 26</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">38</td>
  <td class="tg-f42p">GPIO 20</td>
  <td class="tg-f42p">NC</td>
</tr>

<tr>
  <td class="tg-4onr">39</td>
  <td class="tg-f42p">GND</td>
  <td class="tg-f42p">GND</td>
</tr>

<tr>
  <td class="tg-4onr">40</td>
  <td class="tg-f42p">GPIO 21</td>
  <td class="tg-f42p">NC</td>
</tr>

</tbody>
</table>


## 仕様

<table class="tg">
<thead>
<tr><th class="tg-4onr">地域</th><th class="tg-ev79">EU868</th><th class="tg-ev79">US915</th></tr>
</thead>
<tbody>
  <tr>
    <td class="tg-4onr">周波数</td>
    <td class="tg-f42p">863-870MHz</td>
    <td class="tg-f42p">902-928MHz</td>
  </tr>
  <tr>
    <td class="tg-4onr">感度</td>
    <td class="tg-f42p">-125dBm @125K/SF7<br />-139dBm @125K/SF12</td>
    <td class="tg-f42p">-125dBm @125K/SF7<br />-139dBm @125K/SF12</td>
  </tr>
  <tr>
    <td class="tg-4onr">送信電力</td>
    <td class="tg-f42p">26 dBm（3.3V 電源使用時）</td>
    <td class="tg-f42p">25 dBm（3.3V 電源使用時）</td>
  </tr>
  <tr>
    <td class="tg-4onr">LED</td>
    <td class="tg-f42p" colspan="2">電源：緑 設定：赤 送信：緑 受信：青</td>
  </tr>
  <tr>
    <td class="tg-4onr">フォームファクター</td>
    <td class="tg-f42p" colspan="2">Mini PCIe、52ピンエッジコネクタ</td>
  </tr>
  <tr>
    <td class="tg-4onr">消費電力（SPI バージョン）</td>
    <td class="tg-f42p" colspan="2">待機時：7.5 mA<br />送信時の最大電力：415 mA<br />受信時：40 mA</td>
  </tr>
  <tr>
    <td class="tg-4onr">消費電力（USB版）</td>
    <td class="tg-f42p" colspan="2">待機時：20 mA<br />送信時の最大電力：425 mA<br />受信時：53 mA</td>
  </tr>
  <tr>
    <td class="tg-4onr">LBT（送信前の受信確認）</td>
    <td class="tg-f42p" colspan="2">対応</td>
  </tr>
  <tr>
    <td class="tg-4onr">アンテナコネクタ</td>
    <td class="tg-f42p" colspan="2">U.FL</td>
  </tr>
  <tr>
    <td class="tg-4onr">動作温度</td>
    <td class="tg-f42p" colspan="2">-40°C～85°C</td>
  </tr>
  <tr>
    <td class="tg-4onr">寸法</td>
    <td class="tg-f42p" colspan="2">30 mm（幅）× 50.95 mm（長さ）</td>
  </tr>
  <tr>
    <td class="tg-4onr">認証</td>
    <td class="tg-f42p" colspan="2">CE</td>
  </tr>
</tbody>
</table>

## 用途

- LPWAN ゲートウェイデバイスの開発

- あらゆる長距離無線通信アプリケーションの開発

- LoRa® および LoRaWAN® アプリケーションの学習と研究

## 寸法

<!-- ![](https://files.seeedstudio.com/wiki/WM1302_module/WM1302_4.jpeg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/WM1302_module/WM1302_4.jpeg" alt="pir" width={600} height="auto" /></p>

## はじめに

### SPI版とUSB版の違い

WM1302 LoRaWAN® ゲートウェイモジュールのSPI版では、Semtech SX1302およびSX126xチップは、異なるチップセレクト（CS）ピンを使用して同じSPIバス経由でRaspberry Piに接続されます。

WM1302 LoRaWAN® ゲートウェイモジュールのUSB版では、Semtech SX1302およびSX126xチップはSTM32L4 MCUに接続されます。工場出荷時にプログラムされたこのMCUはUSBデバイスとして動作し、Raspberry PiとSX1302/SX126xの間のブリッジとなります。

### WM1302のクイックスタート

#### 必要なハードウェア

- WM1302 LoRaWAN® ゲートウェイモジュール

- 40ピンGPIOヘッダーを備えたRaspberry Piボード（例：Raspberry Pi 4BまたはRaspberry 3B+）

- Raspberry Pi用WM1302 Pi Hat

- Raspberry Pi用電源アダプター

- LoRa® アンテナ

- 8 GB以上のSDカードとカードリーダー

- WM1302 LoRaWAN® ゲートウェイモジュールのUSB版を使用する場合はUSB Type-Cケーブル

#### 必要なソフトウェア

- [最新のRaspberry Pi OSイメージ](https://www.raspberrypi.org/software/operating-systems/)：Raspberry Pi OS Liteを推奨

- [Balena Etcher](https://www.balena.io/etcher/)：Raspberry Pi OSイメージをSDカードに書き込むために使用

- [putty](https://www.putty.org/)：Windows上でSSH経由でRaspberry Piに接続するために使用

<br />

<!-- Code -->

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
<TabItem value="WM1302 SPI Version" label="WM1302 SPI版">

#### ステップ1. WM1302 Raspberry Pi Hatの取り付けとWM1302モジュールの設置

まずRaspberry Piの電源を切り、次の図のようにWM1302モジュールをPi Hatに挿入してネジで固定します。

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki1.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki1.jpg" alt="pir" width={600} height="auto" /></p>


#### ステップ2. RaspbianのI2CおよびSPIインターフェースを有効にする

WM1302モジュールはSPIおよびI2Cインターフェースを介してRaspberry Piと通信します。ただし、Raspbianではこれらのインターフェースはデフォルトで有効になっていないため、WM1302を使用する前に有効にする必要があります。ここでは、コマンドラインでSPIおよびI2Cインターフェースを有効にする方法を紹介します。

まず、SSH経由またはモニターを使用してRaspberry Piにログインします（Pi Hat上のGPSモジュールがPiのハードウェアUARTピンを使用するため、シリアルコンソールは使用しないでください）。次に、コマンドラインで `sudo raspi-config` と入力してRaspberry Piソフトウェア設定ツールを開きます：

```shell
sudo raspi-config
```

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png" alt="pir" width={600} height="auto" /></p>

1. `Interface Options` を選択します

2. `SPI` を選択し、`Yes` を選択して有効にします

3. `I2C` を選択し、`Yes` を選択して有効にします

4. `Serial Port` を選択し、"Would you like a login shell..." には `No` を、"Would you like the serial port hardware..." には `Yes` を選択します

5. 設定を確実に反映するため、Raspberry Piを再起動してください。

#### ステップ3. SX1302のソースコードを取得してコンパイルする

次に、`git` をインストールし、GitHubから `sx1302_hal`（SX1302 LoRaゲートウェイ用のライブラリとプログラム）をダウンロードします：

```shell
sudo apt update
sudo apt install -y git
cd ~
git clone https://github.com/Lora-net/sx1302_hal
```

`sx1302_hal` フォルダーに移動し、すべてをコンパイルします：

```shell
cd ~/sx1302_hal
make
```

#### ステップ4. Semtech SX1302パケットフォワーダーを実行する

`reset_lgw.sh` を `packet_forwarder` フォルダーにコピーし、テキストエディター `nano` を使用して `reset_lgw.sh` スクリプト内のSX1302およびSX1261の `reset pin` を変更します：

```shell
cp tools/reset_lgw.sh packet_forwarder/
cd packet_forwarder
nano tools/reset_lgw.sh
```

デフォルトの `reset pin` は次のように表示されます：

```shell
# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=23     # SX1302 reset
SX1302_POWER_EN_PIN=18  # SX1302 power enable
SX1261_RESET_PIN=22     # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)
```

ここでは、カーネルの `debugfs` ファイルシステムが提供するデバッグインターフェースである `cat /sys/kernel/debug/gpio` コマンドを使用します。これは主に、Raspberry Pi上のすべてのGPIOピンの状態をリアルタイムで監視するために使用されます。

ここで注目するのは `gpiochip0` です。WM1302モジュールはPi HATの40ピンヘッダーを介してRaspberry Piに接続され、そのすべてがこのコントローラーによって管理されます。

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ cat /sys/kernel/debug/gpio
gpiochip0: GPIOs 571-624, parent: platform/1f000d0000.gpio, pinctrl-rp1:
 gpio-571 (ID_SDA              )
 gpio-572 (ID_SCL              )
 gpio-573 (GPIO2               )
 gpio-574 (GPIO3               )
 gpio-575 (GPIO4               )
 gpio-576 (GPIO5               )
 gpio-577 (GPIO6               )
 gpio-578 (GPIO7               |spi0 CS1            ) out hi ACTIVE LOW
 gpio-579 (GPIO8               |spi0 CS0            ) out hi ACTIVE LOW
 gpio-580 (GPIO9               )
 gpio-581 (GPIO10              )
 gpio-582 (GPIO11              )
 gpio-583 (GPIO12              )
 gpio-584 (GPIO13              )
 gpio-585 (GPIO14              )
 gpio-586 (GPIO15              )
 gpio-587 (GPIO16              )
 gpio-588 (GPIO17              )
 gpio-589 (GPIO18              )
 gpio-590 (GPIO19              )
 gpio-591 (GPIO20              )
 gpio-592 (GPIO21              )
 gpio-593 (GPIO22              )
 gpio-594 (GPIO23              )
 gpio-595 (GPIO24              )
 gpio-596 (GPIO25              )
 gpio-597 (GPIO26              )
 gpio-598 (GPIO27              )
 gpio-599 (PCIE_RP1_WAKE       )
 gpio-600 (FAN_TACH            )
 gpio-601 (HOST_SDA            )
 gpio-602 (HOST_SCL            )
 gpio-603 (ETH_RST_N           |phy-reset           ) out hi ACTIVE LOW
 gpio-604 (-                   )
 gpio-605 (CD0_IO0_MICCLK      |cam0_reg            ) out lo 
 gpio-606 (CD0_IO0_MICDAT0     )
 gpio-607 (RP1_PCIE_CLKREQ_N   )
 gpio-608 (-                   )
 gpio-609 (CD0_SDA             )
 gpio-610 (CD0_SCL             )
 gpio-611 (CD1_SDA             )
 gpio-612 (CD1_SCL             )
 gpio-613 (USB_VBUS_EN         )
 gpio-614 (USB_OC_N            )
 gpio-615 (RP1_STAT_LED        |PWR                 ) out hi ACTIVE LOW
 gpio-616 (FAN_PWM             )
 gpio-617 (CD1_IO0_MICCLK      |cam1_reg            ) out lo 
 gpio-618 (2712_WAKE           )
 gpio-619 (CD1_IO1_MICDAT1     )
 gpio-620 (EN_MAX_USB_CUR      )
 gpio-621 (-                   )
 gpio-622 (-                   )
 gpio-623 (-                   )
 gpio-624 (-                   )
```

システムがdebugfsを自動的にマウントしない場合は、まず手動でマウントする必要があります：

```shell
sudo mount -t debugfs none /sys/kernel/debug
```

この情報から、GPIOピン `gpio-588, gpio-589, gpio-576` と、それぞれに対応する物理ピンの番号 `(GPIO17), (GPIO18), (GPIO5)` の関係を確認できます。

:::note
GPIOピンの対応関係の詳細については、**Raspberry Piピン配置対応表**を参照してください。
:::

取得したGPIO情報に基づいて、`SX1302_RESET_PIN`、`SX1302_POWER_EN_PIN`、`SX1261_RESET_PIN` を次のように変更します：

```shell
# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=588     # SX1302 reset
SX1302_POWER_EN_PIN=589  # SX1302 power enable
SX1261_RESET_PIN=576      # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)
```

`CTRL + x`、`y`、`Enter` の順に押して変更を保存し、テキストエディターを閉じます。

<br />

以下の完全なスクリプトも参照できます：

<details>
<summary>reset_lgw.sh</summary>

```shell
#!/bin/sh

# This script is intended to be used on SX1302 CoreCell platform, it performs
# the following actions:
#       - export/unpexort GPIO23 and GPIO18 used to reset the SX1302 chip and to enable the LDOs
#       - export/unexport GPIO22 used to reset the optional SX1261 radio used for LBT/Spectral Scan
#
# Usage examples:
#       ./reset_lgw.sh stop
#       ./reset_lgw.sh start

# GPIO mapping has to be adapted with HW
#

SX1302_RESET_PIN=588     # SX1302 reset
SX1302_POWER_EN_PIN=589  # SX1302 power enable
SX1261_RESET_PIN=576     # SX1261 reset (LBT / Spectral Scan)
AD5338R_RESET_PIN=13    # AD5338R reset (full-duplex CN490 reference design)

WAIT_GPIO() {
    sleep 0.1
}

init() {
    # setup GPIOs
    echo "$SX1302_RESET_PIN" > /sys/class/gpio/export; WAIT_GPIO
    echo "$SX1261_RESET_PIN" > /sys/class/gpio/export; WAIT_GPIO
    echo "$SX1302_POWER_EN_PIN" > /sys/class/gpio/export; WAIT_GPIO
    echo "$AD5338R_RESET_PIN" > /sys/class/gpio/export; WAIT_GPIO

    # set GPIOs as output
    echo "out" > /sys/class/gpio/gpio$SX1302_RESET_PIN/direction; WAIT_GPIO
    echo "out" > /sys/class/gpio/gpio$SX1261_RESET_PIN/direction; WAIT_GPIO
    echo "out" > /sys/class/gpio/gpio$SX1302_POWER_EN_PIN/direction; WAIT_GPIO
    echo "out" > /sys/class/gpio/gpio$AD5338R_RESET_PIN/direction; WAIT_GPIO
}

reset() {
    echo "CoreCell reset through GPIO$SX1302_RESET_PIN..."
    echo "SX1261 reset through GPIO$SX1302_RESET_PIN..."
    echo "CoreCell power enable through GPIO$SX1302_POWER_EN_PIN..."
    echo "CoreCell ADC reset through GPIO$AD5338R_RESET_PIN..."

    # write output for SX1302 CoreCell power_enable and reset
    echo "1" > /sys/class/gpio/gpio$SX1302_POWER_EN_PIN/value; WAIT_GPIO

    echo "1" > /sys/class/gpio/gpio$SX1302_RESET_PIN/value; WAIT_GPIO
    echo "0" > /sys/class/gpio/gpio$SX1302_RESET_PIN/value; WAIT_GPIO

    echo "0" > /sys/class/gpio/gpio$SX1261_RESET_PIN/value; WAIT_GPIO
    echo "1" > /sys/class/gpio/gpio$SX1261_RESET_PIN/value; WAIT_GPIO

    echo "0" > /sys/class/gpio/gpio$AD5338R_RESET_PIN/value; WAIT_GPIO
    echo "1" > /sys/class/gpio/gpio$AD5338R_RESET_PIN/value; WAIT_GPIO
}

term() {
    # cleanup all GPIOs
    if [ -d /sys/class/gpio/gpio$SX1302_RESET_PIN ]
    then
        echo "$SX1302_RESET_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
    if [ -d /sys/class/gpio/gpio$SX1261_RESET_PIN ]
    then
        echo "$SX1261_RESET_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
    if [ -d /sys/class/gpio/gpio$SX1302_POWER_EN_PIN ]
    then
        echo "$SX1302_POWER_EN_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
    if [ -d /sys/class/gpio/gpio$AD5338R_RESET_PIN ]
    then
        echo "$AD5338R_RESET_PIN" > /sys/class/gpio/unexport; WAIT_GPIO
    fi
}

case "$1" in
    start)
    term # just in case
    init
    reset
    ;;
    stop)
    reset
    term
    ;;
    *)
    echo "Usage: $0 {start|stop}"
    exit 1
    ;;
esac

exit 0

```
</details>

<br />

使用するモジュールに対応する `global_conf.json.sx1250.xxxxx` で、使用する LoRaWAN ネットワークサーバーの `server_address` とゲートウェイ EUI の `gateway_ID` を設定し、`up/down port` を `1700` に変更します。次に、以下のコードを実行してコンセントレーターを起動します：


```shell
cd ~/sx1302_hal/packet_forwarder

# Please select one of the following comands based on your module
# for WM1302 LoRaWAN Gateway Module (SPI) - EU868
./lora_pkt_fwd -c global_conf.json.sx1250.EU868

# for WM1302 LoRaWAN Gateway Module (SPI) - US915
./lora_pkt_fwd -c global_conf.json.sx1250.US915
```

</TabItem>
<TabItem value="WM1302 USB Version" label="WM1302 USB 版">

#### ステップ1. WM1302 Raspberry Pi Hat の取り付けと WM1302 モジュールの設置

まず Raspberry Pi の電源を切り、下図のように WM1302 モジュールを Pi Hat に挿入してネジで固定します。Type C USB ケーブルを使用して、Type C ポートを Raspberry Pi の USB ポートのいずれかに接続します。

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki2.jpg) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki2.jpg" alt="pir" width={600} height="auto" /></p>

#### ステップ2. Raspbian の I2C および SPI インターフェースを有効化

WM1302 モジュールは SPI と I2C を使用して Raspberry Pi と通信します。ただし、Raspbian ではこれらのインターフェースはデフォルトで有効になっていないため、WM1302 を使用する前に有効にする必要があります。ここでは、コマンドラインで SPI と I2C インターフェースを有効にする方法を紹介します。

まず、SSH またはモニターを使用して Raspberry Pi にログインします（Pi Hat の GPS モジュールが Pi のハードウェア UART ピンを使用するため、シリアルコンソールは使用しないでください）。次に、コマンドラインで `sudo raspi-config` と入力し、Raspberry Pi ソフトウェア設定ツールを開きます：


```shell
sudo raspi-config
```

<!-- ![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki3.png" alt="pir" width={600} height="auto" /></p>

1. `Interface Options` を選択します

2. `SPI` を選択し、`Yes` を選択して有効にします

3. `I2C` を選択し、`Yes` を選択して有効にします

4. `Serial Port` を選択し、"Would you like a login shell..." には `No` を、"Would you like the serial port hardware..." には `Yes` を選択します

5. 設定を確実に反映するため、Raspberry Pi を再起動してください。

#### ステップ3. SX1302 のソースコードの取得とコンパイル

次に、`git` をインストールし、GitHub から `sx1302_hal`（SX1302 LoRa ゲートウェイ用のライブラリとプログラム）をダウンロードします：

```shell
sudo apt update
sudo apt install -y git
cd ~
git clone https://github.com/Lora-net/sx1302_hal
```

`sx1302_hal` フォルダーに移動し、すべてをコンパイルします：

```shell
cd ~/sx1302_hal
make
```

#### ステップ4. Semtech SX1302 パケットフォワーダーの実行

該当する USB ポートを特定するには、以下の手順に従ってください：

```shell
lsusb
```

この例では、WM1302 モジュールの `Product` ID は `8047` です

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ lsusb
Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
Bus 001 Device 002: ID 2109:3431 VIA Labs, Inc. Hub
Bus 001 Device 003: ID 2886:8047 Seeed Technology Co., Ltd. WM1302 USB Port  
Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
```

次に、`Product ID` が `8047` の USB デバイスを特定します。 

```shell
sudo dmesg | grep 8047
sudo modprobe cdc_acm
```

この例では、USB ポート番号は `1-1.3` です。

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ sudo dmesg | grep 8047
[  215.459617] usb 1-1.3: New USB device found, idVendor=2886, idProduct=8047, bcdDevice= 2.00
```

次のコマンドでデバイスポートを確認できます：

```shell
sudo dmesg | grep 1-1.3
```

```shell
pi@raspberrypi:~/sx1302_hal/packet_forwarder $ sudo dmesg | grep 1-1.3
[  215.364299] usb 1-1.3: new full-speed USB device number 3 using xhci_hcd
[  215.459617] usb 1-1.3: New USB device found, idVendor=2886, idProduct=8047, bcdDevice= 2.00
[  215.459643] usb 1-1.3: New USB device strings: Mfr=1, Product=2, SerialNumber=3
[  215.459657] usb 1-1.3: Product: WM1302 USB Port  
[  215.459669] usb 1-1.3: Manufacturer: SEEED
[  215.459680] usb 1-1.3: SerialNumber: 4E100336FF7F
[  215.543301] cdc_acm 1-1.3:1.0: ttyACM0: USB ACM device
```

この例では、USB デバイスは `ttyACM0` です。`global_conf.json.sx1250.xxxxx.USB` のデフォルトの USB デバイス設定は `ttyACM0` なので、ここでは何も変更する必要はありません。

デバイスが別の USB ポートを使用している場合は、`sed` コマンド `sed -i 's/search_string/replacement_string/g' filename` を使用して、該当する地域の `global_conf.json.sx1250.xxxxx.USB` 設定ファイルを変更できます。

<br />

使用するモジュールに対応する `global_conf.json.sx1250.xxxxx` で、使用する LoRaWAN ネットワークサーバーの `server_address` とゲートウェイ EUI の `gateway_ID` を設定し、`up/down port` を `1700` に変更します。次に、以下のコードを実行してコンセントレーターを起動します：

```shell
cd ~/sx1302_hal/packet_forwarder

# Please select one of the following comands based on your module

# for WM1302 LoRaWAN Gateway Module (USB) - EU868
./lora_pkt_fwd -c global_conf.json.sx1250.EU868.USB

# for WM1302 LoRaWAN Gateway Module (USB) - US915
./lora_pkt_fwd -c global_conf.json.sx1250.US915.USB
```

</TabItem>
</Tabs>

<!-- Code END -->

---

これで、パケットフォワーダーが正常に動作するようになりました。LoRaWAN ネットワークサーバー（TTN や ChripStack など）にデータを転送するには、サーバー側でもいくつかの設定が必要です。

そのために、まず作成した Raspberry Pi ゲートウェイを LoRa ネットワークサーバーに登録する必要があります。[TTN](https://www.thethingsindustries.com/docs/getting-started/) を例にすると、[TTN コンソール](https://eu1.cloud.thethings.network/console)にログインし、左側のパネルにある `Gateways` ボタンをクリックしてから `Register gateway` をクリックします。`Gateway EUI`、`Gateway Server address`、`Frequency plan` を入力し、その他のオプションはデフォルト設定のままにします。

- **ゲートウェイ EUI：** ゲートウェイの 64 ビットの一意な識別子です。

- **ゲートウェイサーバーアドレス：**  ネットワークサーバーがデプロイされているクラスターの URL です（例：`eu1.cloud.thethings.network`）。 

- **周波数プラン：**  地域に対応する周波数プランを設定します。ヨーロッパでは `Europe 863-870 MHz (SF9 for RX2-recommended)`、米国では `United States 902-928 MHz, FSB 2` を選択します。

<!-- 
![](https://files.seeedstudio.com/products/114992549/WM1302_Wiki4.png) -->
<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/products/114992549/WM1302_Wiki4.png" alt="pir" width={600} height="auto" /></p>

<br />

ゲートウェイの登録が完了したら、`CTRL + c` を押して `lora_pkt_fwd` を停止し、`global_conf.json.sx1250.xxxx` 設定ファイルを編集・確認して、`"gateway_ID"` と `"server_address"` の項目が LNS の設定と完全に一致していることを確認します。

```json
    ...
"gateway_conf": {
    "gateway_ID": "AA555A0000000000",
    /* change with default server address/ports */
    "server_address": "eu1.cloud.thethings.network",
    "serv_port_up": 1700,
    "serv_port_down": 1700,
    ...
```

コマンド `./lora_pkt_fwd -c global_conf.json.sx1250.xxxxx` を使用して `lora_pkt_fwd` を再起動すると、Raspberry Pi ゲートウェイが TTN に接続されていることを確認できます。

## よくある質問

<details>
<summary>すべての設定が正しいにもかかわらず、デバイスがネットワークサーバーに接続できないのはなぜですか？</summary>

<br />

一部のモジュール（WM1302-US915 USB 版）では、ハードウェアの違いによりダウンリンクデータパケットを正常に送信できない場合があることが確認されています。この問題を解決するには、マクロ `TX_JIT_DELAY`（`/sx1302_hal/packet_forwarder/src/jitqueue.c` にあります）の値を 40000 から 120000 に変更し、sx1302_hal を再ビルドしてください。 


</details>

<details>
<summary>WM1302 モジュール上の温度センサーの I2C アドレスは何ですか？</summary>

<br />

WM1302 モジュール上の温度センサーは `STTS751-0DP3F` です。センサーの **Addr/Therm** ピンが接地されているため、特定のスレーブアドレスを使用するように設定されています（STTS751 には 2 つのモデルがあり、それぞれデフォルトのスレーブアドレスが異なります）。STTS751-0DP3F の 7 ビットスレーブアドレスは `0x39` で、対応する完全な読み取りアドレスと書き込みアドレスはそれぞれ `0x73` と `0x72` です。


</details>

## 参考資料

- [Semtech SX1302 データシート](https://semtech.my.salesforce.com/sfc/p/#E0000000JelG/a/2R000000Hkyg/U8CIV3e9yI9T_aILFMxuzLNs_6_0Io1WIaksrNYyCMQ)

## 認証

- [WM1302(USB) CE 認証書](https://files.seeedstudio.com/products/114992549/SHEA587_EU_Cert.pdf)
- [WM1302(SPI) CE 認証書](https://files.seeedstudio.com/products/114992549/SHEA588_EU_Cert.pdf)

## 技術サポートと製品に関するディスカッション

技術的な問題は[フォーラム](http://forum.seeedstudio.com/)に投稿してください。

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
