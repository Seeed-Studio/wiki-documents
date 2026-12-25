---
title: Seeed Studio XIAO nRF54L15(Sense)
description: "Nordic nRF54L15（128 MHz Arm Cortex-M33 + RISC-V コプロセッサ、1.5 MB NVM、256 KB RAM）を搭載し、BLE 6.0、Matter、Thread、Zigbee、NFC に対応するボード。Sense には6軸 IMU と PDM マイクを追加。"
image: https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.webp
slug: /xiao_nrf54l15_sense_getting_started
sku: 101991421, 101991422, 114993696, 114993697, 100039813
keywords:
  - XIAO
  - nRF54L15
last_update:
  date: 11/13/2026
  author: Jason
sidebar_position: 0
createdAt: '2025-07-28'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/xiao_nrf54l15_sense_getting_started/
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Steppers from '@site/src/components/utils/Stepper';
import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/1-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:600, height:'auto'}}/></div>

# Seeed Studio XIAO nRF54L15(Sense) 入門ガイド

<div class="table-center">
 <table align="center">
  <tr>
   <th>Seeed Studio XIAO nRF54L15</th>
   <th>Seeed Studio XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991421-XIAO-nRF54L14.jpg" style={{width:300, height:'auto'}}/></div></td>
   <td><div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/2-101991422-XIAO-nRF54L15-Sense.jpg" style={{width:300, height:'auto'}}/></div></td>
  </tr>
  <tr>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-p-6493.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></strong>
    </a>
   </div></td>
   <td><div class="get_one_now_container" style={{textAlign: 'center'}}>
    <a class="get_one_now_item" href="https://www.seeedstudio.com/XIAO-nRF54L15-Sense-p-6494.html" target="_blank">
    <strong><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></strong>
    </a>
   </div></td>
  </tr>
 </table>
</div>

## はじめに

**Seeed Studio XIAO nRF54L15** は、最先端の Nordic nRF54L15 チップを搭載した、コンパクトで高性能な開発ボードです。この次世代 SoC は、超低消費電力のマルチプロトコル対応 2.4 GHz 無線機能と、**128 MHz Arm® Cortex®-M33 プロセッサ**および **128 MHz RISC-V コプロセッサ**を備えた MCU を統合しています。最大 **1.5 MB の NVM と 256 KB の RAM** を搭載でき、内部の超低消費電力設計によりバッテリー寿命を大幅に延ばします。高性能な無線機能は、**Bluetooth® 6.0（チャネルサウンディングを含む）、Matter、Thread、Zigbee**、および最大 **4 Mbps** の高スループットな 2.4 GHz 独自モードに対応しています。このボードは、豊富な周辺機能、内蔵の **128 MHz RISC-V コプロセッサ**、**TrustZone®** による分離や暗号エンジンの保護などの高度なセキュリティ機能を備えています。**リチウムイオンバッテリー管理機能を内蔵**した XIAO nRF54L15 は、スマートウェアラブル、産業用センサー、高度な HMI など、コンパクトで安全かつ省電力な IoT ソリューションに最適です。


### 仕様

<table align="center">
  <tr>
      <th>項目</th>
      <th>XIAO nRF54L15</th>
      <th>XIAO nRF54L15 Sense</th>
  </tr>
  <tr>
      <th>MCU</th>
      <td align="center">Arm Cortex-M33 128 MHz<br/>RISC-V コプロセッサ 128 MHz FLPR</td>
      <td align="center">Arm Cortex-M33 128 MHz<br/>RISC-V コプロセッサ 128 MHz FLPR</td>
  </tr>
  <tr>
      <th>無線接続</th>
      <td align="center">
        Bluetooth LE 6.0（チャネルサウンディングを含む）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        独自の 2.4 GHz プロトコル<br/>
      </td>
      <td align="center">
        Bluetooth LE 6.0（チャネルサウンディングを含む）<br/>
        NFC<br/>
        Thread<br/>
        Zigbee<br/>
        Matter<br/>
        Amazon Sidewalk<br/>
        独自の 2.4 GHz プロトコル<br/>
      </td>
  </tr>
  <tr>
      <th>メモリ</th>
      <td align="center">NVM 1.5 MB + RAM256 KB</td>
      <td align="center">NVM 1.5 MB + RAM256 KB</td>
  </tr>
  <tr>
      <th>内蔵センサー</th>
      <td align="center">なし</td>
      <td align="center">6自由度 IMU（LSM6DS3TR-C）<br/>マイク（MSM261DGT006）</td>
  </tr>
  <tr>
      <th>送信電力</th>
      <td align="center">+8 dBm</td>
      <td align="center">+8 dBm</td>
  </tr>
  <tr>
      <th>受信感度</th>
      <td align="center">-96 dBm</td>
      <td align="center">-96 dBm</td>
  </tr>
  <tr>
      <th>主な周辺機能</th>
      <td align="center">14ビット ADC、グローバル RTC</td>
      <td align="center">14ビット ADC、グローバル RTC</td>
  </tr>
  <tr>
      <th>電源</th>
      <td align="center">
        USB Type-C インターフェースからの給電<br/>
        内蔵 PMIC がリチウムバッテリーからの給電に対応<br/>
        リチウムバッテリーの電力収集に対応
      </td>
      <td align="center">
        USB Type-C インターフェースからの給電<br/>
        内蔵 PMIC がリチウムバッテリーからの給電に対応<br/>
        リチウムバッテリーの電力収集に対応
      </td>
  </tr>
  <tr>
      <th>動作温度</th>
      <td align="center">-40～105°C</td>
      <td align="center">-40～105°C</td>
  </tr>
  <tr>
      <th>電源電圧範囲</th>
      <td align="center">3.7～5 V</td>
      <td align="center">3.7～5 V</td>
  </tr>
  <tr>
      <th>ESB および 2.4 GHz 独自プロトコル</th>
      <td align="center">最大 4 Mbps</td>
      <td align="center">最大 4 Mbps</td>
  </tr>
  <tr>
      <th>タンパー検出器</th>
      <td align="center">あり</td>
      <td align="center">あり</td>
  </tr>
  <tr>
      <th>Bluetooth チャネルサウンディング</th>
      <td align="center">あり</td>
      <td align="center">あり</td>
  </tr>
</table>

### 特長

- **高性能 CPU**：DSP 命令と FPU 浮動小数点演算に対応した 128 MHz Arm® Cortex®-M33 プロセッサ、32ビット RISC アーキテクチャ、内蔵の 128 MHz RISC-V コプロセッサを搭載。
- **超低消費電力**：優れた超低消費電力を実現する設計により、バッテリー寿命を大幅に延長し、高度な電力管理機能を搭載。
- **マルチモード無線通信**：内蔵の 2.4 GHz マルチプロトコル無線トランシーバーは、Bluetooth Low Energy（チャネルサウンディングを含む）、802.15.4-2020、Matter、Thread、Zigbee、および 2.4 GHz 独自モード（最大 4 Mbps）に対応。
- **堅牢なセキュリティ**：TrustZone® による分離、タンパー検出、暗号化エンジン側のチャネル漏えい保護など、高度なセキュリティ機能を搭載。
- **豊富なオンチップリソース**：最大 1.5 MB の NVM と 256 KB の RAM まで拡張可能なメモリ構成により、十分なストレージ容量を確保。
- **豊富なインターフェース**：新しいグローバル RTC（システムオフモードで使用可能）、14ビット ADC、高速シリアルインターフェースなど、豊富な周辺機能を搭載。リチウムバッテリー管理機能を内蔵。

## ハードウェア概要

<Tabs>
<TabItem  value="XIAO nRF54L15" label="XIAO nRF54L15" default>

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### XIAO nRF54L15 V1.2（現行版）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

V1.2 は PCB 裏面に印刷された <code>v1.2</code> のシルク印刷で識別してください。購入日を基準にしないでください。側面のヘッダーはリビジョン間で変更されていません。裏面では <strong>3V3</strong>、<strong>RST2</strong>、<strong>SWCLK2</strong>、<strong>SWDIO2</strong> のパッドが移動しているため、治具、ポゴピン、裏面パッドを使用する電源設計は、各バージョンに対応する画像で確認する必要があります。V1.2 専用の表面ピン配置画像は承認待ちです。以下の側面ヘッダーのラベルは両方のリビジョンに適用されます。

### XIAO nRF54L15 以前のハードウェアリビジョン

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_front_pinout.png" alt="XIAO nRF54L15 earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_back_pinout.png" alt="XIAO nRF54L15 earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
<TabItem value="XIAO nRF54L15 Sense" label="XIAO nRF54L15 Sense">

<div className="interactive_pinout_container">
  <a className="interactive_pinout_btn" href="https://www.seeedstudio.com/xiao-series-page/playground/pinout/?board=nrf54l15sense" target="_blank" rel="noopener noreferrer">インタラクティブなピン配置を見る</a>
</div>

### XIAO nRF54L15 Sense V1.2（現行版）

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Pinout_Back_20261112.png" alt="XIAO nRF54L15 Sense V1.2 back pinout" style={{width:1000, height:'auto'}}/></div>

V1.2 は PCB 裏面に印刷された <code>v1.2</code> のシルク印刷で識別してください。購入日を基準にしないでください。側面のヘッダーはリビジョン間で変更されていません。裏面では <strong>3V3</strong>、<strong>RST2</strong>、<strong>SWCLK2</strong>、<strong>SWDIO2</strong> のパッドが移動しているため、治具、ポゴピン、裏面パッドを使用する電源設計は、各バージョンに対応する画像で確認する必要があります。V1.2 専用の表面ピン配置画像は承認待ちです。以下の側面ヘッダーのラベルは両方のリビジョンに適用されます。

### XIAO nRF54L15 Sense 以前のハードウェアリビジョン

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_front_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision front pinout" style={{width:1000, height:'auto'}}/></div>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15_Sense_back_pinout.png" alt="XIAO nRF54L15 Sense earlier hardware revision back pinout" style={{width:1000, height:'auto'}}/></div>

</TabItem>
</Tabs>

## ピンマップ

| XIAO ピン                | 機能   | チップピン   | 説明                  |
| :--------------------: | :-------: | :-------:| :-------------------------- |
| 5V                     | VBUS       |                               | 電源入力／出力           |
| GND                    |            |                               |                              |
| 3V3                    | 3V3_OUT    |                              | 電源出力                 |
| D0                     | アナログ     | P1.04                        | GPIO、ADC                    |
| D1                     | アナログ     | P1.05                        | GPIO、ADC                    |
| D2                     | アナログ     | P1.06                         | GPIO、ADC                    |
| D3                     | アナログ     | P1.07                         | GPIO、ADC                    |
| D4                     | SDA-0      | P1.10                         | GPIO、I2C データ               |
| D5                     | SCL-0      | P1.11                         | GPIO、I2C クロック              |
| D6                     | TX         | P2.08                         | GPIO、UART 送信          |
| D7                     | RX         | P2.07                         | GPIO、UART 受信           |
| D8                     | SPI_SCK    | P2.01                         | GPIO、SPI クロック              |
| D9                     | SPI_MISO   | P2.04                         | GPIO、SPI データ               |
| D10                    | SPI_MOSI   | P2.02                         | GPIO、SPI データ               |
| D11                    | SCL-1      | P0.03                         | GPIO、I2C                    |
| D12                    | SDA-1      | P0.04                         | GPIO、I2C                     |
| D13                    | GPIO       | P2.10                         | GPIO                         |
| D14                    | GPIO       | P2.09                         | GPIO                         |
| D15                    | GPIO       | P2.06                         | GPIO                         |
| nRF54L15_SWCLK         |            | SWDCLK                        | JTAG                         |
| nRF54L15_SWD-IO        |            | SWDIO                         | JTAG                         |
| nRF54L15_RST           |            | RST                           | JTAG                         |
| SAMD11_SWCLK           |            | PA30                          | JTAG                         |
| SAMD11_SWDIO           |            | PA31                          | JTAG                         |
| SAMD11_RST             |            | RST2                          | JTAG                         |
| NFC1                   |            | P1.02                         | NRF                          |
| NFC2                   |            | P1.03                         | NRF                          |
| リセット                  |            | nRF54_RESET                    | EN                           |
| ユーザーキー               |            | P0.00                         | ユーザーキー                     |
| RF スイッチポート選択  |            | P2.05                         | オンボードアンテナの切り替え       |
| RF スイッチ電源        |            | P2.03                         | 電源                        |
| AIN7_VBAT              |            | P1.14                         | BAT 電圧値の読み取り   |
| CHARGE_LED             |            | charge_LED                    | CHG-LED（赤）                  |
| USER_LED               |            | P2.00                         | ユーザーライト                   |


## nRFConnect SDK の使い方

nRF Connect SDK（NCS）は、Nordic Semiconductor が提供する拡張可能な統合ソフトウェア開発キットで、Nordic nRF52、nRF53、nRF54、nRF70、nRF91 シリーズをベースとするワイヤレスデバイス向けの低消費電力ワイヤレスアプリケーションの構築に特化して設計されています。

NCS は、開発プロセスを簡素化し、市場投入までの時間を短縮するために設計された、すぐに使えるサンプルアプリケーション、プロトコルスタック、ライブラリ、ハードウェアドライバーの豊富なエコシステムを提供します。モジュール式で設定可能な構造により、開発者はメモリに制約のあるデバイス向けにサイズを最適化したソフトウェアや、より高度で複雑なアプリケーション向けの強力な機能を柔軟に構築できます。NCS は GitHub でホストされているオープンソースプロジェクトであり、Visual Studio Code などの統合開発環境を優れた形でサポートしています。

### VSCode で nRF Connect SDK を使用する

<details>

<summary>nRF Connect SDK の事前準備</summary>

このドキュメントでは、Windows 11 コンピューターに nRF Connect SDK 開発環境をインストールする方法を詳しく説明します。以下は、インストールが必要なツールの概要です。

- VS Studio Code をインストール

  [Visual Studio Code - 再定義されたコード編集](https://code.visualstudio.com/ )

- nRF Command Line Tools
- nRF Connect for Desktop
- Git

- Ninja

```cpp
ninja --version
```

- CMake

```cpp
cmake --version
```

- Zephyr SDK

```cpp
west --version
```

- nRF Connect SDK
- VSCode nRF Connect プラグイン

***コンピューターに事前にインストールされている場合は、以下のコマンドでツールのバージョン番号を確認できます***

</details>

<Steppers>

<!-- #### SEGGER J-Link v8.18 のインストール
お使いのプラットフォーム用のインストーラーを https://www.segger.com/downloads/jlink/#J-LinkSoftwareAndDocumentationPack からダウンロードします。インストーラーを実行し、インストール中に「Select Optional Components」ウィンドウが表示されたら、必ず「Install legacy USB driver for J-Link」にチェックを入れてください。これは一部の対応開発キットに必要なコンポーネントです。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/jlink2.png" style={{width:600, height:'auto'}}/></div>
#### nrfutil と nrfutil device コマンドをインストールする

- 2.1. お使いのオペレーティングシステムに対応するバイナリファイルを https://www.nordicsemi.com/Products/Development-tools/nRF-Util/Download?lang=en#infotabs からダウンロードし、ディスクドライブに保存します（例：Windows）。Windows の場合は、C:\nordic_tools\nrfutil.exe として保存します。 
macOS または Linux を使用している場合は、システムの PATH に追加されているディレクトリ（例：/usr/bin/）に保存してください。手順 2.2 はスキップできます。

- 2.2. （Windows）システムの PATH を更新し、nrfutil の保存先を含めます。「Edit account environment variables」を開き、nrfutil のバイナリが保存されているパス（C:\nordic_tools\）を追加します。 

- 2.3. ダウンロードしたばかりの nrfutil バイナリには、コマンドが事前にインストールされていません。この手順では、nrfutil のコアをアップグレードし、device コマンドをダウンロードします。

- 2.3.1 nrfutil が最新バージョンであることを確認するため、ターミナル（コマンドプロンプトまたは PowerShell）で以下のコマンドを実行します。nrfutil は手順 2.2 でグローバルに設定されているため、どのターミナルを使用してもかまいません。
```cpp
nrfutil self-upgrade
```

- 2.3.2 nrfutil device コマンドのインストール 
device コマンドを使用して、バイナリを開発キットに書き込む必要があります。
現在使用中のターミナルで、次のように入力します：nrfutil install device 
以下の出力が表示されます：
```cpp
[00:00:02] ###### 100% [Install packages] Install packages
```
-->

#### VSCode でボードを設定し、書き込み用ファイルをビルドする

VS Code を開き、プラグインセンターで nRF Connect for VS Code Extension Pack を検索します。このプラグインパックは、nRF Connect に必要な他の VS Code プラグインを自動的にインストールします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Learn8.png" style={{width:600, height:'auto'}}/></div>
<br />
nRF Connect for VS Code 拡張機能を使用すると、開発者は広く利用されている Visual Studio Code 統合開発環境（VS Code IDE）を使って、Nordic の nRF Connect SDK（ソフトウェア開発キット）に基づく組み込みアプリケーションの開発、ビルド、デバッグ、デプロイを行えます。この拡張機能には、コンパイラーインターフェース、リンカー、完全なビルドシステム、RTOS 対応デバッガー、nRF Connect SDK とのシームレスな連携、デバイスツリーのビジュアルエディター、統合シリアルターミナルなど、便利な開発ツールが含まれています。

VS Code 用の nRF Connect 拡張機能パッケージには、以下のコンポーネントが含まれています：

- nRF Connect for VS Code：メインの拡張機能には、ビルドシステムと nRF Connect SDK の間のインターフェース、および nRF Connect SDK のバージョンとツールチェーンを管理するためのインターフェースが含まれています。
- nRF DeviceTree：デバイスツリー言語のサポートとデバイスツリーのビジュアルエディターを提供します。
- nRF Kconfig：Kconfig 言語のサポートを提供します。
- nRF Terminal：シリアルターミナルと RTT ターミナルを提供します。
- Microsoft C/C++：IntelliSense の機能を含む C/C++ の言語サポートを追加します。
- CMake：CMake 言語のサポートを提供します。
- GNU Linker Mapping Files：リンカーマッピングファイルのサポートを提供します。
拡張機能を通じて、任意のバージョンの nRF Connect SDK とそのツールチェーンをダウンロードできます。nRF Connect for VS Code の完全なドキュメントは https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html で参照できます。

#### ツールチェーンのインストール

ツールチェーンは、アセンブラー、コンパイラー、リンカー、CMake コンポーネントなど、nRF Connect SDK アプリケーションのビルドに連携して使用されるツールの集合です。
nRF Connect for VS Code を初めて開くと、ツールチェーンのインストールを求められます。これは通常、拡張機能がコンピューター上にインストール済みのツールチェーンを検出できない場合に表示されます。
Install Toolchain をクリックすると、コンピューターにダウンロードしてインストールできるツールチェーンのバージョンが一覧表示されます。使用予定の nRF Connect SDK のバージョンに一致するツールチェーンのバージョンを選択してください。nRF Connect SDK の最新のタグ付きバージョンを使用することを常に推奨します。

デフォルトでは、nRF Connect for VS Code はツールチェーンの Released タブ（安定版）のみを表示します。新機能を評価するために Preview タブや別の種類のタブ（Customer Sampling -cs など）を使用したい場合は、以下に示すように「Show all toolchain versions」をクリックします：

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/toolchain2.png" style={{width:800, height:'auto'}}/></div>

:::note
**ここで使用するツールチェーンは 3.0.1 以上です**
:::

#### nRF Connect SDK のインストール

VS Code の nRF Connect 拡張機能で、Manage SDK をクリックします。Manage SDK メニューから、nRF Connect SDK のバージョンをインストールまたはアンインストールできます。拡張機能を初めて使用するため、画面には 2 つの選択肢のみが表示されます。

Install SDK をクリックすると、ローカルにダウンロードしてインストールできるすべての nRF Connect SDK バージョンが一覧表示されます。プロジェクトの開発に必要な nRF Connect SDK のバージョンを選択してください。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/install_sdk.png" style={{width:800, height:'auto'}}/></div>

VS Code で SDK フォルダーを開いている場合、Manage SDK メニューの代わりに Manage west workspace が表示されます。この問題を解決するには、VS Code で別のウィンドウまたはフォルダーを開いてください。

:::note
**ここで使用する nRF Connect SDK は 3.0.1 以上です**
:::

:::tip
これらの選択肢がどちらも表示されない場合は、最新バージョンの nRF Connect for VS Code 拡張機能パッケージがインストールされていることを確認してください。
nRF Connect SDK は IDE に依存しないため、任意の IDE を使用することも、IDE を使用しないこともできます。nRF Connect SDK は https://www.nordicsemi.com/Products/Development-tools/nRF-Util のコマンドライン（nrfutil）から利用できます。コマンドラインインターフェース（CLI）（nrfutil）は nRF Connect をダウンロードしてインストールします。ただし、nRF Connect for VS Code 拡張機能を VS Code と併用することを強く推奨します。便利なグラフィカルユーザーインターフェース（GUI）と効率的なコマンドラインインターフェース（CLI）を統合しているだけでなく、ファームウェア開発を大幅に簡素化する多くの機能が含まれているためです。他の IDE を nRF Connect SDK で動作するように設定するには、このコースの範囲を超える追加の手動手順が必要です。
:::

#### ユーザープログラムの作成

この演習では、blinky のサンプルを基に、開発ボード上の LED の点滅を制御するシンプルなアプリケーションを作成します。同じ手順は、対応するすべての Nordic Semiconductor 開発ボード（nRF54、nRF53、nRF52、nRF70、nRF91 シリーズ）に適用できます。目的は、サンプルのビルドと書き込みに必要なすべてのツールが正しく設定されていることを確認することです。「Copy Example」テンプレートを使用して、アプリケーションを作成、ビルドし、Nordic チップ搭載の開発ボードに書き込む方法を学びます！

- VS Code で nRF Connect 拡張機能のアイコンをクリックします。Welcome ビューで Create New Application をクリックします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project1.png" style={{width:800, height:'auto'}}/></div>

- 検索バーに blinky と入力し、以下に示すように 2 番目の Blinky サンプル（パス：zephyr/samples/basic/blinky）を選択します。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/create_project2.png" style={{width:800, height:'auto'}}/></div>

Blinky サンプルを実行すると、開発ボード上の LED1 が連続して点滅します。
最初のアプリケーションは Blinky サンプルを基にします。Blinky サンプルは nRF Connect SDK の Zephyr モジュールに由来するため、サンプルのパスに zephyr という名前が含まれています：zephyr\samples\basic\blinky。

#### XIAO nRF54L15 ボードを追加する

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/zephyr/nrf" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> ライブラリをダウンロード</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

まず、**GitHub リンクからリポジトリをクローンし**、`git clone https://github.com/Seeed-Studio/platform-seeedboards.git` を使用して任意のローカルフォルダーに保存します。クローン後、`platform-seeedboards/zephyr/` ディレクトリに移動します。**この `zephyr` フォルダーのパスを覚えておいてください**。

VS Code で nRF Connect 用にボードを設定するには、次の手順に従います。

- VS Code を開き、Settings に移動します。

- 検索ボックスに nRF Connect と入力します。

- Board Roots 設定項目を見つけ、Edit in settings.json をクリックします。

- ダウンロードした XIAO nRF54L15 ボードファイルの `zephyr` パスを boardRoots 配列に追加します。

<!-- <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/config1.jpg" style={{width:600, height:'auto'}}/></div> -->

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board1.png" style={{width:800, height:'auto'}}/></div>

- アプリケーションビューで、アプリケーション名の下にある Add Build Configuration をクリックします。

- Board target で XIAO nRF54L15 のモデルを選択し、Base configuration files でデフォルトの prj.config ファイルを選択します。最後に `Generate and Build` をクリックしてファイルをビルドします。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_board2.png" style={{width:800, height:'auto'}}/></div>

#### 書き込み用プラグインのダウンロード

<Tabs>
<TabItem  value="window" label="Windows" default>

**追加プラグイン：**

Windows では、Chocolatey パッケージマネージャーを使用して OpenOCD をインストールします。

**1.PowerShell を開く（管理者として実行）：**

- Windows の検索バーに「PowerShell」と入力します。
- 「Windows PowerShell」を右クリックし、「Run as administrator」を選択します。

**2.PowerShell の実行ポリシーを確認する：**

- `Get-ExecutionPolicy` と入力し、Enter キーを押します。
- `Get-ExecutionPolicy -List` と入力し、Enter キーを押します。

**3.Chocolatey をインストールする：**

- 次のコマンドを貼り付けて実行します。

```cpp
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

このコマンドは、現在の PowerShell セッションの実行ポリシーを一時的に回避し、Chocolatey をインストールします。インストール後、PowerShell ウィンドウを閉じ、再び管理者として開きます。

**4.OpenOCD をインストールする：**

- 新しい PowerShell ウィンドウで、管理者として次のコマンドを入力します。

```cpp
choco install openocd
```

**5.OpenOCD のインストールを確認する：**

- `Get-Command openocd` と入力し、Enter キーを押します。

- インストールが成功していれば、このコマンドによって openocd.exe のパスが表示されます。

</TabItem>

<TabItem value="mac" label="Mac OS" default>

**追加プラグイン：**

macOS では、Homebrew パッケージマネージャーを使用して必要なツールをインストールします。

**1.Homebrew をインストールする（未インストールの場合）：**

- Terminal.app を開きます。

- 次のコマンドを実行します。

```cpp
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

- 画面の指示に従います。macOS のユーザーパスワードの入力が必要になる場合があります。インストール後、ターミナルに表示されるコマンドを実行して、Homebrew を PATH 環境変数に追加します `(e.g., eval "$(/opt/homebrew/bin/brew shellenv)")`。その後、ターミナルを閉じて再度開きます。

**2.Ccache をインストールする：**

ターミナルで次のコマンドを入力します。

```cpp
brew install ccache
```

**3.OpenOCD をインストールする：**

ターミナルで次のコマンドを入力します。

```cpp
brew install openocd
```

**4.OpenOCD のインストールを確認する：：**

- `which openocd` と入力し、Enter キーを押します。

- インストールが成功していれば、このコマンドによって `openocd` 実行ファイルのパスが表示されます。

</TabItem>

</Tabs>

#### West Flash によるプログラムの書き込み

- nRF ターミナルを開きます。

- デバイスに書き込むには、`west flash` コマンドを入力するだけです。赤色で強調表示されたパスは、コンパイル済みの .elf ファイルの場所を示しています。同じパスから、J-Link デバッガーでの書き込みに適した対応する .hex ファイルも見つけることができます。

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/west_flash_1.png" style={{width:800, height:'auto'}}/></div>

:::tip
west flash エラーが発生した場合は、VS Code の CMake プラグインと競合しているため、CMake プラグインを削除する必要があります。
<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/error.jpg" style={{width:800, height:'auto'}}/></div>
:::

Seeed Studio XIAO nRF54L15 Sense にプログラムが正常に書き込まれると、ボード上のユーザーインジケーターが緑色に点滅し続けます。お手元のボードでも同じように点滅していれば、書き込みは成功です！🎊

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/light3.gif" style={{width:400, height:'auto'}}/></div>

#### 点滅プログラムの説明

```cpp
/*
 * Copyright (c) 2016 Intel Corporation
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <stdio.h>
#include <zephyr/kernel.h>
#include <zephyr/drivers/gpio.h>

/* 1000 msec = 1 sec */
#define SLEEP_TIME_MS   1000

/* The devicetree node identifier for the "led0" alias. */
#define LED0_NODE DT_ALIAS(led0)

/*
 * A build error on this line means your board is unsupported.
 * See the sample documentation for information on how to fix this.
 */
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

int main(void)
{
int ret;
bool led_state = true;

if (!gpio_is_ready_dt(&led)) {
  return 0;
}

ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
if (ret < 0) {
  return 0;
}

while (1) {
  ret = gpio_pin_toggle_dt(&led);
  if (ret < 0) {
    return 0;
  }

  led_state = !led_state;
  printf("LED state: %s\n", led_state ? "ON" : "OFF");
  k_msleep(SLEEP_TIME_MS);
}
return 0;
}
```

**LED デバイスの定義**：

- `#define LED0_NODE DT_ALIAS(led0)`：「led0」エイリアスのデバイスツリーノード識別子を取得し、ハードウェアに依存せずに LED を参照できるようにします。
- `static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios)`：デバイスツリーノードを使用して、LED のハードウェア情報（ピン、ポート）を含む GPIO 仕様構造体（`led`）を作成します。ここでビルドエラーが発生した場合は、ハードウェアがサポートされていません。

**main() 関数の初期化**：

- **変数の設定**：
  - `int ret`：関数の戻り値を格納し、処理が成功したかどうかを確認します。
  - `bool led_state = true`：LED の状態を追跡します（「オン」に初期化）。

- **GPIO の準備状態の確認**：
  - `if (!gpio_is_ready_dt(&led)) { return 0; }`：LED の GPIO ハードウェアの準備ができているかどうかを確認します（ドライバーが読み込まれているかなど）。準備ができていない場合は終了します。

- **GPIO の設定**：
  - `ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE)`：LED の GPIO ピンをアクティブハイ出力として設定します。
  - 無効な操作を防ぐため、失敗した場合（`ret < 0`）は終了します。

**メインループ**：
無限の `while (1)` ループで実行され、LED を定期的に切り替えます。

- **LED 状態の切り替え**：
  - `ret = gpio_pin_toggle_dt(&led)`：LED の GPIO 出力を切り替えます（オン ↔ オフ）。失敗した場合は終了します。

- **状態追跡の更新**：
  - `led_state = !led_state`：ソフトウェアの状態フラグをハードウェアの状態と同期します。

- **ログ出力と待機**：
  - `printf("LED state: %s\n", led_state ? "ON" : "OFF")`：現在の LED 状態をシリアル出力に表示します。
  - `k_msleep(SLEEP_TIME_MS)`：Zephyr の RTOS 遅延関数を使用して 1000 ミリ秒（1 秒）待機し、点滅頻度を制御します。

#### nRF Connect SDK の内部構造を詳しく学ぶ

nRF Connect SDK の内部原理をより深く理解したい場合は、次のコースを参照してください。

- [**nRF Connect SDK の基礎**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-fundamentals/)

- [**nRF Connect SDK の中級編**](https://academy.nordicsemi.com/courses/nrf-connect-sdk-intermediate/)

- [**nRF Connect Vscode**](https://docs.nordicsemi.com/bundle/nrf-connect-vscode/page/index.html)

</Steppers>

## 工場出荷時の設定に戻す

XIAO nRF54L15 ボードには、ボードが正常に動作しない状態（内部 NVM の書き込み保護によってアップロードできない場合など）から復旧するための工場出荷時リセットスクリプトが用意されています。このスクリプトはフラッシュを一括消去し、工場出荷時のファームウェアを書き込みます。
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/scripts/factory_reset" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> 工場出荷時リセット</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

**場所**
スクリプトは scripts/factory_reset/ ディレクトリにあります。
**使用方法**
スクリプトは、必要なツールをインストールするためのローカル Python 仮想環境を自動的に作成・管理するため、そのまま実行できます。

### Windows

- Windows の場合：scripts/factory_reset ディレクトリに移動し、次のコマンドを実行します。

```cpp
.\factory_reset.bat
```

### Linux-MacOS
- Linux および macOS の場合：scripts/factory_reset ディレクトリに移動し、次のコマンドを実行します。

```cpp
bash factory_reset.sh
```

## ワイヤレス切り替えモード

この例では、Seeed Studio XIAO nRF54L15 の RF スイッチを制御して、オンボードの

:::
以下の例は PlatformIO と nRF Connect SDK の両方で動作します。PlatformIO ではそのまま使用できますが、SDK ではファイルを手動で追加する必要があります。この[リンク](https://wiki.seeedstudio.com/ja/xiao_nrf54l15_sense_getting_started/#バッテリー駆動ボード)を参照してください。
:::

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/IN_antenna.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:400, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>外部アンテナ</em></p>
</div>

<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-rfsw" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> ライブラリをダウンロード</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div>

- セラミックアンテナと外部アンテナを切り替える方法を示します。

- ユーザーボタン（SW0）を押すと、セラミックアンテナと外部アンテナが切り替わります。

- ユーザー LED は現在選択されているアンテナを示します（外部アンテナでは LED が点灯し、セラミックアンテナでは消灯します）。

- 起動時のデフォルトアンテナは prj.conf で設定できます。

```cpp
/*
 * Copyright (c) 2024 Seeed Technology Co.,Ltd
 *
 * SPDX-License-Identifier: Apache-2.0
 */

#include <zephyr/kernel.h>
#include <zephyr/device.h>
#include <zephyr/drivers/gpio.h>
#include <zephyr/logging/log.h>
#include <zephyr/devicetree.h>

LOG_MODULE_REGISTER(app, CONFIG_LOG_DEFAULT_LEVEL);

/* Devicetree node identifiers */
#define RFSW_REGULATOR_NODE DT_NODELABEL(rfsw_ctl)
#define SW0_NODE            DT_ALIAS(sw0)
#define LED0_NODE           DT_ALIAS(led0)

/* State variables */
static uint8_t onoff_flag = 0;
#ifdef CONFIG_DEFAULT_ANTENNA_EXTERNAL
static bool is_external_antenna = true;
#else
static bool is_external_antenna = false;
#endif

/* GPIO device specs */
/* Manually build gpio_dt_spec for rfsw_ctl */
static const struct gpio_dt_spec rfsw_gpio = {
	.port = DEVICE_DT_GET(DT_GPIO_CTLR(RFSW_REGULATOR_NODE, enable_gpios)),
	.pin = DT_GPIO_PIN(RFSW_REGULATOR_NODE, enable_gpios),
	.dt_flags = DT_GPIO_FLAGS(RFSW_REGULATOR_NODE, enable_gpios),
};
static const struct gpio_dt_spec button = GPIO_DT_SPEC_GET(SW0_NODE, gpios);
static const struct gpio_dt_spec led = GPIO_DT_SPEC_GET(LED0_NODE, gpios);

/* Button callback data */
static struct gpio_callback button_cb_data;

/* Forward declarations */
void button_pressed(const struct device *dev, struct gpio_callback *cb, uint32_t pins);
void update_antenna_switch(void);

/* Function to update antenna switch and LED */
void update_antenna_switch(void)
{
    int ret;
    is_external_antenna = !is_external_antenna;

    if (is_external_antenna) {
        /* Switch to external antenna */
        LOG_INF("Switching to External Antenna");

        // To get a physical high level (Inactive state), we need to set the logic to '0'
        ret = gpio_pin_set_dt(&rfsw_gpio, 0); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }

        // Turn on the LED (set 0 for on)
        ret = gpio_pin_set_dt(&led, 0); 
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }

    } else {
        /* Switch back to ceramic antenna */
        LOG_INF("Switching to Ceramic Antenna");

        // To get a physical low level (Active state), we need to set the logic to '1'
        ret = gpio_pin_set_dt(&rfsw_gpio, 1); 
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }

        // Turn off the LED (set 1 for off)
        ret = gpio_pin_set_dt(&led, 1);
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }
}

/* Button pressed callback function */
void button_pressed(const struct device *dev, struct gpio_callback *cb,
                    uint32_t pins)
{
    update_antenna_switch();
}

int main(void)
{
    int ret;

    /* Check if GPIO devices are ready */
    if (!gpio_is_ready_dt(&rfsw_gpio)) {
        LOG_ERR("RF switch control GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&button)) {
        LOG_ERR("Button GPIO not ready\n");
        return -1;
    }
    if (!gpio_is_ready_dt(&led)) {
        LOG_ERR("LED GPIO not ready\n");
        return -1;
    }

    /* Configure GPIO pins */
    ret = gpio_pin_configure_dt(&rfsw_gpio, GPIO_OUTPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring rfsw-ctl: %d\n", ret);
        return ret;
    }

    /* Configure LED as output, default off */
    ret = gpio_pin_configure_dt(&led, GPIO_OUTPUT_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring LED: %d\n", ret);
        return ret;
    }

    /* Set initial LED state based on antenna selection */
    if (is_external_antenna) {
        // External antenna
        LOG_INF("Initial state: External Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 0);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical HIGH: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 0);  // Turn on LED
        if (ret < 0) {
            LOG_ERR("Error turning on LED: %d\n", ret);
        }
    } else {
        // Ceramic antenna
        LOG_INF("Initial state: Ceramic Antenna");
        ret = gpio_pin_set_dt(&rfsw_gpio, 1);
        if (ret < 0) {
            LOG_ERR("Error setting rfsw-ctl to physical LOW: %d\n", ret);
        }
        ret = gpio_pin_set_dt(&led, 1);  // Turn off LED
        if (ret < 0) {
            LOG_ERR("Error turning off LED: %d\n", ret);
        }
    }

    /* Configure button as input */
    ret = gpio_pin_configure_dt(&button, GPIO_INPUT);
    if (ret < 0) {
        LOG_ERR("Error configuring button: %d\n", ret);
        return ret;
    }

    /* Configure button interrupt */
    ret = gpio_pin_interrupt_configure_dt(&button, GPIO_INT_EDGE_TO_ACTIVE);
    if (ret < 0) {
        LOG_ERR("Error configuring button interrupt: %d\n", ret);
        return ret;
    }

    /* Initialize button callback */
    gpio_init_callback(&button_cb_data, button_pressed, BIT(button.pin));
    gpio_add_callback(button.port, &button_cb_data);

    LOG_INF("Antenna switch example started. Press SW0 to switch.\n");
    return 0;
}
```

:::tip
外部アンテナと内部アンテナを切り替えるには、zephyr/prj.conf ファイルを変更する必要があります。
外部アンテナを有効にするには、# CONFIG_DEFAULT_ANTENNA_EXTERNAL=y のコメントを解除します。内部アンテナを使用する場合は、この行をコメントアウトします。
:::

```cpp
CONFIG_GPIO=y
CONFIG_SERIAL=y
CONFIG_LOG=y
CONFIG_CONSOLE=y
CONFIG_UART_CONSOLE=y
CONFIG_SHELL_BACKEND_SERIAL=y
CONFIG_SHELL_BACKEND_DUMMY=n
CONFIG_PM_DEVICE=y
CONFIG_NRFX_POWER=y
CONFIG_POWEROFF=y

CONFIG_BT=y
CONFIG_BT_PERIPHERAL=y
CONFIG_BT_DEVICE_NAME="zephyr-ble"

# Enable this option to default to external antenna
# CONFIG_DEFAULT_ANTENNA_EXTERNAL=y
```



## プログラムを書き込むための J-Link ピンへのアクセス

プログラムの書き込みに JLink を使用する場合は、以下の手順に従ってください。ただし、Seeed Studio XIAO nRF54L15 ボードに内蔵されたシリアルポートを使用する方がはるかに便利なため、そちらをお勧めします。

**必要なハードウェア**

- [Seeed Studio XIAO nRF54L15](https://www.seeedstudio.com/Seeed-XIAO-BLE-Sense-nRF52840-p-5253.html)
- [Jlink](https://www.segger.com/downloads/jlink/)

:::tip
nRF54L15 モデルのボードをサポートするには、最新版の J-Link をダウンロードする必要があります。
:::

**必要なソフトウェア**

ウェブサイトから [Segger](https://www.segger.com/downloads/jlink/) ソフトウェアをダウンロードする必要があります。

- **ステップ 1.** Jlink を使用して、以下のピンを接続します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link.png" alt="pir" width={250} height="auto" /></p>

- **ステップ 2.** J-Flash を起動し、nRF54L15_M33 を検索して、新しいプロジェクトを作成します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link4.jpg" alt="pir" width={700} height="auto" /></p>

- **ステップ 3.** "Target" をクリックし、"Connect" を選択します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link3.jpg" alt="pir" width={700} height="auto" /></p>

- **ステップ 4.** bin ファイルまたは [hex ファイル](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/zephyr.hex)をソフトウェアにドラッグします。次に F4、F5 の順に押すと、再書き込みが完了します。

<p style={{textAlign: 'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/j_link2.jpg" alt="pir" width={700} height="auto" /></p>

## バッテリー駆動ボード

XIAO nRF54L15 には電源管理チップが内蔵されており、バッテリーを使用して XIAO nRF54L15 を単独で駆動したり、XIAO nRF54L15 の USB ポートを通じてバッテリーを充電したりできます。

XIAO にバッテリーを接続する場合は、適切な品質の充電式 3.7V リチウムバッテリーの購入をお勧めします。バッテリーをはんだ付けする際は、プラス端子とマイナス端子を間違えないように注意してください。

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_connect.jpg" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:500, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>バッテリー接続回路図</em></p>
</div>

**バッテリー使用上の注意：**

1. 仕様を満たす適切なバッテリーを使用してください。
2. バッテリー使用中も、XIAO をデータケーブルでコンピューターに接続できます。XIAO には回路保護チップが内蔵されているため、安全に使用できます。
3. XIAO nRF54L15 はバッテリー駆動時、特定のプログラムを書き込まない限り LED が点灯しません。LED の状態で動作を判断せず、プログラムに基づいて適切に判断してください。

また、バッテリー充電用の赤いインジケーターを設けており、その表示によって現在の充電状態を確認できます。

<!-- 1. XIAO nRF54L15 にバッテリーが接続されていない場合、Type-C ケーブルを接続すると赤いランプが点灯し、30 秒後に消灯します。
2. バッテリーを接続し、充電用の Type-C ケーブルを接続すると、赤いランプが点滅します。
3. Type-C を接続してバッテリーが満充電になると、赤いランプが消灯します。 -->

:::caution
はんだ付けの際は、プラス端子とマイナス端子をショートさせ、バッテリーや機器を焼損しないよう十分に注意してください。
:::

### 電源供給ガイド

以下の表は、旧ハードウェアリビジョンと V1.2 において、どの電源入力でオンボードの SAMD11 デバッグ／UART コプロセッサーが動作するかをまとめたものです。

| 電源 | 旧リビジョンの SAMD11 | V1.2 の SAMD11 | ガイド |
| --- | --- | --- | --- |
| USB-C 5 V | 給電される | 給電される | プログラムの書き込み、USB シリアル通信、接続されたバッテリーの充電に使用します。 |
| 側面の <code>5V</code> / <code>VBUS</code> ピン | 通常の給電はされない | 給電される | 安定化された 5 V 入力に対応します。V1.2 ではこの経路から充電回路にも給電されるため、接続されたバッテリーを充電できます。 |
| 背面の <code>BAT</code> パッド | 通常の給電はされない | 通常の給電はされない | 極性を正しく合わせて、充電可能な単セル 3.7 V Li-ion/LiPo バッテリーを接続します。単独でのバッテリー駆動や低消費電力の測定には、この入力を使用します。 |

- V1.2 では、BAT パッドのみからボードに給電している場合、側面の <code>5V</code> / <code>VBUS</code> ピンから使用可能な 5 V は出力されません。
- 旧ハードウェアリビジョンでは、バッテリーのみでボードに給電している場合、側面の 5 V ピンでバッテリー電圧に近い値が測定されることがありますが、安定した 5 V 出力ではありません。
- V1.2 の低消費電力を測定する場合は、背面の BAT パッドから公称 3.7 V の電源でボードに給電し、USB-C、側面の 5V/VBUS ピン、およびバッテリー充電経路上のその他すべての外部接続を取り外してください。

V1.2 の回路図上の充電電流設定は 200 mA です。実際の充電電流は充電状態によって異なります。

### バッテリー電圧の検出
:::tip

V1.2 では、オンボードの UM3204H が nRF54L15 と SAMD11 間の信号を絶縁し、以下の回避策が対象とする UART 経由の逆給電経路を解消しています。バッテリーで運用する V1.2 のファームウェアでは、この旧来のコールドスタート問題だけを理由に UART を無効にする必要はありません。BAT のみからボードに給電している場合、オンボードの SAMD11 には通常の給電がされません。ログが必要な場合は、RTT 対応の外部 SWD デバッガーを使用してください。

:::

<strong>旧ハードウェアリビジョン — 旧来の UART 回避策</strong>

旧リビジョンのボードが USB-C からは起動するものの、電源を完全に取り外した後にバッテリーだけを再接続すると起動しない場合は、ファームウェアでオンボードの USB-シリアル変換用 UART が有効になっているか確認してください。旧ハードウェアでは、nRF54L15 と SAMD11 の UART 信号が直接接続されています。BAT のみで給電すると、電源が供給されていない SAMD11 にこれらの信号を通じて逆給電され、コールドスタートが妨げられることがあります。影響を受けるのはオンボードの USB-シリアル変換／デバッグ用 UART のみで、側面のユーザー用 UART ピン <code>D6/TX</code> と <code>D7/RX</code> には影響しません。

USB を使ったベンチデバッグ中にログを保持しつつ、旧ハードウェア向けのバッテリー用ビルドも作成するには、2 つのビルド構成を管理します。

<strong>シナリオ A：USB を使ったベンチデバッグ（旧ハードウェアリビジョン）</strong>

プロジェクトディレクトリに <code>prj_uart.conf</code> という名前のファイルを作成し、デバッグ用に UART を一時的に有効にします。

```ini
# Enable UART for USB debugging (earlier hardware revision)
CONFIG_SERIAL=y
CONFIG_UART_CONSOLE=y
```

オーバーレイを指定してビルドします。

```bash
west build -p always -d build_uart -b xiao_nrf54l15/nrf54l15/cpuapp . -DOVERLAY_CONFIG="prj_uart.conf"
```

<strong>シナリオ B：バッテリーでの運用（旧ハードウェアリビジョン）</strong>

メインの <code>prj.conf</code> を変更し、バッテリー用ビルドでは UART を無効にします。

```ini
CONFIG_SERIAL=n
CONFIG_UART_CONSOLE=n

# Optional: view logs through an SWD debugger with RTT support
CONFIG_USE_SEGGER_RTT=y
CONFIG_RTT_CONSOLE=y
CONFIG_LOG=y
CONFIG_LOG_BACKEND_RTT=y
```

オーバーレイを指定せずに通常どおりビルドします。

```bash
west build -p always -d build_batt -b xiao_nrf54l15/nrf54l15/cpuapp .
```

:::caution
<code>CONFIG_SERIAL=n</code> は、アプリケーションが使用する他の UART ペリフェラルも無効にします。この設定は、旧ハードウェアリビジョンのバッテリー運用向けビルドにのみ適用してください。V1.2 では、旧来の SAMD11 への逆給電問題に対処するためだけにこの設定を適用する必要はありません。
:::

XIAO nRF54L15 には、TPS22916CYFPR ロードスイッチを使用してバッテリー電力の測定を効率的に管理する、バッテリー電圧検出機能が搭載されています。このガイドでは、バッテリー検出のソフトウェア実装、**特に main.c のコード**の分析に焦点を当て、Zephyr NCS SDK の複雑さを避けながら、PlatformIO 環境でこの機能を簡単に導入して使用する方法を説明します。

<div style={{textAlign:'center'}}>
    <img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/battery_A.png" alt="XIAO nRF54L15 BLE Advertising Power Consumption" style={{width:600, height:'auto', border:'1px solid #ccc', borderRadius:5, boxShadow:'2px 2px 8px rgba(0,0,0,0.2)'}}/>
    <p style={{fontSize:'0.9em', color:'#555', marginTop:10}}><em>バッテリー検出回路図</em></p>
</div>

TPS22916CYFPR チップの役割：

- 必要に応じてバッテリー電圧のオン・オフを制御するインテリジェントな電源スイッチです。バッテリー電圧を測定する必要があるときはオンになり、バッテリーを分圧回路に接続します。測定する必要がないときはオフになり、接続を切断します。

- この機能は何に役立ちますか？
この必要に応じた切り替え機構により、チップは不要な電流消費を大幅に削減し、バッテリー寿命を効果的に延ばします。後段の分圧回路と nRF54L15 の ADC（アナログ・デジタル変換器）を組み合わせることで、XIAO nRF54L15 はバッテリー残量を正確に監視でき、IoT デバイスなどのバッテリー駆動の低消費電力アプリケーションにおいて、稼働時間の最適化に役立ちます。

:::note
以下のサンプルコードは PlatformIO 向けに設計されていますが、nRF Connect SDK とも互換性があります。

PlatformIO で XIAO nRF54L15 を使用する
PlatformIO で XIAO nRF54L15 を使用する場合は、こちらのチュートリアルを参照して設定してください：[XIAO nRF54L15 の PlatformIO 設定](https://wiki.seeedstudio.com/ja/xiao_nrf54l15_with_platform_io/)。

:::
<div class="github_container" style={{textAlign: 'center'}}>
    <a class="github_item" href="https://github.com/Seeed-Studio/platform-seeedboards/tree/main/examples/seeed-xiao-nrf54l15/zephyr-battery" target="_blank" rel="noopener noreferrer">
    <strong><font color={'FFFFFF'} size={"4"}> ライブラリをダウンロード</font></strong> <svg aria-hidden="true" focusable="false" role="img" className="mr-2" viewBox="-3 10 9 1" width={16} height={16} fill="currentColor" style={{textAlign: 'center', display: 'inline-block', userSelect: 'none', verticalAlign: 'text-bottom', overflow: 'visible'}}><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
    </a>
</div><br />

### オーバーレイの追加と conf ファイルの変更

nRF Connect SDK でこのバッテリー用ルーチンを使用するには、app.overlay を追加し、prj.conf ファイルを変更する必要があります。

- プロジェクトディレクトリ内に `app.overlay` という名前の新しいファイルを作成します。次に、以下のコードを貼り付け、最後に Ctrl + S を押して保存します。

  - オーバーレイファイルはハードウェア記述レイヤーを拡張し、デバイスツリーを通じて物理的なハードウェア接続をカスタマイズします。コードのロジックは変更せず、実際のハードウェアの詳細を宣言することで、ドライバーが物理デバイスを正しく初期化できるようにします。
<br />
  <details>

  <summary>app.overlay のコード</summary>

  ```cpp
  / {
  /*
    * @brief Device Tree Overlay for XIAO nRF54L15
    *
    * This file customizes the base board device tree to configure
    * peripherals for a specific application, including:
    * - User-defined ADC channels
    * - PWM-controlled LED
    * - Buttons and a relay
    * - E-paper display (UC8179) via SPI
    * - OLED display (SSD1306) via I2C
    *
    * To switch between the two displays, simply uncomment one and comment
    * out the other in the "chosen" node below.
    */

  /************************************************************
    * Aliases for easy access to devices in application code
    ************************************************************/
  aliases {
    pwm-led = &pwm0_led0;
    sw1 = &xiao_button0;
    relay0 = &xiao_relay0;
  };

  /************************************************************
    * Display selection (choose one if multiple)
    ************************************************************/
  chosen {
    zephyr,display = &uc8179_7inch5_epaper_gdew075t7;
    zephyr,display = &ssd1306_128x64;
  };

  /************************************************************
    * PWM LED, Button, and Relay configuration
    ************************************************************/
  pwm_leds {
    compatible = "pwm-leds";
    pwm0_led0: my_pwm_led {
      // PWM channel 0 on PWM instance 20
      // PWM_MSEC(20) sets a period of 20ms
      pwms = <&pwm20 0 PWM_MSEC(20) PWM_POLARITY_NORMAL>;
      status = "okay";
    };
  };

  buttons {
    compatible = "gpio-keys";
    xiao_button0: button_0 {
      // Connect to the XIAO nRF54L15 pin D1
      // GPIO_PULL_UP ensures the pin is high when the button is not pressed
      // GPIO_ACTIVE_LOW means the button press drives the pin low
      gpios = <&xiao_d 1 (GPIO_PULL_UP | GPIO_ACTIVE_LOW)>;
      zephyr,code = <INPUT_KEY_0>;
    };
  };

  relay {
    compatible = "gpio-leds";
    xiao_relay0: relay_0 {
      // Connect to the XIAO nRF54L15 pin D0
      gpios = <&xiao_d 0 GPIO_ACTIVE_HIGH>;
    };
  };

  /************************************************************
    * Local nodes that don't modify existing ones
    ************************************************************/
  zephyr,user {
    io-channels = <&adc 0>, <&adc 1>, <&adc 2>, <&adc 3>,
            <&adc 4>, <&adc 5>, <&adc 6>, <&adc 7>;
  };

  // MIPI-DBI SPI interface for the E-paper display
  mipi_dbi_xiao_epaper {
    compatible = "zephyr,mipi-dbi-spi";
    spi-dev = <&xiao_spi>;
    // D3 pin for Data/Command control
    dc-gpios = <&xiao_d 3 GPIO_ACTIVE_HIGH>;
    // D0 pin for Reset
    reset-gpios = <&xiao_d 0 GPIO_ACTIVE_LOW>;
    write-only;
    #address-cells = <1>;
    #size-cells = <0>;

    uc8179_7inch5_epaper_gdew075t7: uc8179@0 {
      compatible = "gooddisplay,gdew075t7", "ultrachip,uc8179";
      // Max SPI frequency for the display
      mipi-max-frequency = <4000000>;
      reg = <0>;
      width = <800>;
      height = <480>;
      // D2 pin for Busy signal from the display
      busy-gpios = <&xiao_d 2 GPIO_ACTIVE_LOW>;
      softstart = [17 17 17 17];
      full {
        pwr = [07 07 3f 3f];
        cdi = <07>;
        tcon = <0x22>;
      };
    };
  };
  };

  /************************************************************
  * Device fragments (modifying nodes from the base board DTS)
  ************************************************************/
  // PWM instance 20
  &pwm20 {
  status = "okay";
  pinctrl-0 = <&pwm20_default>;
  pinctrl-1 = <&pwm20_sleep>;
  pinctrl-names = "default", "sleep";
  };

  // GPIO pin control
  &pinctrl {
  pwm20_default: pwm20_default {
    group1 {
      // Configure PWM channel 0 on P1.04 pin (Pin D0)
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
    };
  };

  pwm20_sleep: pwm20_sleep {
    group1 {
      psels = <NRF_PSEL(PWM_OUT0, 1, 4)>;
      low-power-enable;
    };
  };
  };

  // PDM instance 20 for DMIC
  dmic_dev: &pdm20 {
  status = "okay";
  };

  // Power configuration
  &pdm_imu_pwr {
  /delete-property/ regulator-boot-on;
  };

  // UART instance 20
  &uart20 {
  current-speed = <921600>;
  };

  // SPI peripheral
  &xiao_spi {
  status = "okay";
  // D1 pin for Chip Select
  cs-gpios = <&xiao_d 1 GPIO_ACTIVE_LOW>;
  };

  // I2C peripheral
  &xiao_i2c {
  status = "okay";
  zephyr,concat-buf-size = <2048>;

  ssd1306_128x64: ssd1306@3c {
    compatible = "solomon,ssd1306fb";
    reg = <0x3c>;
    width = <128>;
    height = <64>;
    segment-offset = <0>;
    page-offset = <0>;
    display-offset = <0>;
    multiplex-ratio = <63>;
    segment-remap;
    com-invdir;
    prechargep = <0x22>;
  };
  };
  ```

  </details>

<div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_overlay1.png" style={{width:800, height:'auto'}}/></div>

- prj.conf ファイルに以下の内容を追加します

  - prj.conf は Zephyr プロジェクトの中核となる設定ファイルです。Kconfig システムによって管理され、コンパイル時にソフトウェア機能を選択します。ファームウェアに含めるドライバー（ADC、ディスプレイ、Bluetooth など）、ミドルウェア（LVGL など）、システムサービス（ログ記録、メモリ管理など）を決定し、それらの動作パラメーター（ログレベル、ヒープサイズなど）を設定します。最後に Ctrl + S を押して保存します。
<br />
  <details>

  <summary>prj.conf のコード</summary>

    ```python
    # =========================================================
    # Basic system configuration
    # =========================================================
    CONFIG_GPIO=y
    CONFIG_I2C=y
    CONFIG_ADC=y
    CONFIG_ADC_ASYNC=y
    CONFIG_PWM=y
    CONFIG_SENSOR=y
    CONFIG_INPUT=y

    # =========================================================
    # Power management
    # =========================================================
    CONFIG_PM_DEVICE=y
    CONFIG_NRFX_POWER=y
    CONFIG_POWEROFF=y
    CONFIG_HWINFO=y
    CONFIG_CRC=y

    # =========================================================
    # Serial port and console configuration
    # =========================================================
    CONFIG_SERIAL=y
    CONFIG_CONSOLE=y
    CONFIG_STDOUT_CONSOLE=y
    CONFIG_UART_CONSOLE=y
    CONFIG_UART_ASYNC_API=y
    CONFIG_UART_INTERRUPT_DRIVEN=y
    CONFIG_UART_NRFX_UARTE_ENHANCED_RX=y
    CONFIG_CBPRINTF_FP_SUPPORT=y

    # =========================================================
    # Log and Debugging
    # =========================================================
    CONFIG_LOG=y
    CONFIG_LOG_PRINTK=y
    CONFIG_LOG_MODE_IMMEDIATE=y
    CONFIG_LOG_DEFAULT_LEVEL=3
    CONFIG_PWM_LOG_LEVEL_DBG=y
    CONFIG_PRINTK=y

    # =========================================================
    #  Memory and Stack
    # =========================================================
    CONFIG_MAIN_STACK_SIZE=4096
    CONFIG_HEAP_MEM_POOL_SIZE=16384
    CONFIG_NEWLIB_LIBC=y
    CONFIG_NEWLIB_LIBC_FLOAT_PRINTF=y

    # =========================================================
    # Bluetooth configuration
    # =========================================================
    CONFIG_BT=y
    CONFIG_BT_PERIPHERAL=y
    CONFIG_BT_DEVICE_NAME="zephyr-ble"

    # =========================================================
    # Audio configuration
    # =========================================================
    CONFIG_AUDIO=y
    CONFIG_AUDIO_DMIC=y

    # =========================================================
    # Display and Graphics
    # =========================================================
    CONFIG_DISPLAY=y
    CONFIG_MIPI_DBI_SPI=y
    CONFIG_SSD1306=y
    CONFIG_CHARACTER_FRAMEBUFFER=y

    # LVGL Graphics Library
    CONFIG_LVGL=y
    CONFIG_LV_Z_MEM_POOL_SIZE=49152
    CONFIG_LV_Z_SHELL=y
    CONFIG_LV_USE_MONKEY=y
    CONFIG_LV_USE_LABEL=y
    CONFIG_LV_COLOR_DEPTH_1=y
    CONFIG_LV_FONT_MONTSERRAT_12=y
    CONFIG_LV_FONT_MONTSERRAT_14=y
    CONFIG_LV_FONT_MONTSERRAT_16=y
    CONFIG_LV_FONT_MONTSERRAT_18=y
    CONFIG_LV_FONT_MONTSERRAT_24=y
    CONFIG_LV_USE_FONT_COMPRESSED=y

    # =========================================================
    # Shell configuration
    # =========================================================
    CONFIG_SHELL=y
    CONFIG_SHELL_BACKEND_DUMMY=y
    ```

  </details>

  <div style={{textAlign:'center'}}><img src="https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/add_prj1.png" style={{width:800, height:'auto'}}/></div>

### 中核となるコード

```cpp
#include <inttypes.h>
#include <stddef.h>
#include <stdint.h>
#include <zephyr/device.h>
#include <zephyr/devicetree.h>
#include <zephyr/drivers/regulator.h>
#include <zephyr/drivers/adc.h>
#include <zephyr/kernel.h>


#if !DT_NODE_EXISTS(DT_PATH(zephyr_user)) || \
 !DT_NODE_HAS_PROP(DT_PATH(zephyr_user), io_channels)
#error "No suitable devicetree overlay specified"
#endif

#define DT_SPEC_AND_COMMA(node_id, prop, idx) \
 ADC_DT_SPEC_GET_BY_IDX(node_id, idx),

/* Data of ADC io-channels specified in devicetree. */
static const struct adc_dt_spec adc_channels[] = {
 DT_FOREACH_PROP_ELEM(DT_PATH(zephyr_user), io_channels,
       DT_SPEC_AND_COMMA)};

static const struct device *const vbat_reg = DEVICE_DT_GET(DT_NODELABEL(vbat_pwr));

int main(void)
{
 int err;
 uint16_t buf;
 int32_t val_mv;
 struct adc_sequence sequence = {
  .buffer = &buf,
  /* buffer size in bytes, not number of samples */
  .buffer_size = sizeof(buf),
 };

 regulator_enable(vbat_reg);
 k_sleep(K_MSEC(100));

 /* Configure channels individually prior to sampling. */
 if (!adc_is_ready_dt(&adc_channels[7]))
 {
  printf("ADC controller device %s not ready\n", adc_channels[7].dev->name);
  return 0;
 }

 err = adc_channel_setup_dt(&adc_channels[7]);
 if (err < 0)
 {
  printf("Could not setup channel #7 (%d)\n", err);
  return 0;
 }

 (void)adc_sequence_init_dt(&adc_channels[7], &sequence);

 err = adc_read_dt(&adc_channels[7], &sequence);
 if (err < 0)
 {
  printf("Could not read (%d)\n", err);
  return 0;
 }

 /*
  * If using differential mode, the 16 bit value
  * in the ADC sample buffer should be a signed 2's
  * complement value.
  */
 if (adc_channels[7].channel_cfg.differential)
 {
  val_mv = (int32_t)((int16_t)buf);
 }
 else
 {
  val_mv = (int32_t)buf;
 }
 err = adc_raw_to_millivolts_dt(&adc_channels[7],
           &val_mv);
 /* conversion to mV may not be supported, skip if not */
 if (err < 0)
 {
  printf(" value in mV not available\n");
 }
 else
 {
  printf("bat vol = %" PRId32 " mV\n", val_mv * 2);
 }

 regulator_disable(vbat_reg);
 return 0;
}
```

## ハードウェアリビジョンに関するよくある質問

<p><strong>Q1: V1.2 はどのように見分けますか？</strong></p>
<p>PCB 裏面に印刷された <code>v1.2</code> のシルク印刷を確認してください。購入日からバージョンを判断しないでください。</p>



<p><strong>Q2: V1.2 では何が変更されましたか？</strong></p>
<p>V1.2 では、nRF54L15 ↔ SAMD11 間の UART 信号にアイソレーションが追加され、USB/VBUS/BAT の電源切り替えが再設計されました。また、NFC 整合用コンデンサー C21/C26 が追加され、充電表示回路とバッテリー電圧測定回路が調整され、裏面の <code>3V3</code>、<code>RST2</code>、<code>SWCLK2</code>、<code>SWDIO2</code> パッドが移動されました。</p>



<p><strong>Q3: 以前のボードでは、UART が有効な場合にバッテリーからのコールドスタートに失敗することがあるのはなぜですか？</strong></p>
<p>以前のハードウェアでは、オンボードの USB-シリアル変換用 UART 信号が直接接続されており、BAT のみでのコールドスタート時に、電源が供給されていない SAMD11 にこれらの信号を通じて逆給電されることがあります。上記の以前のハードウェアリビジョン向けの回避策を参照してください。この問題はオンボードの USB-シリアル変換／デバッグ用 UART のみに影響し、側面のユーザー用 UART ピン <code>D6/TX</code> および <code>D7/RX</code> には影響しません。</p>



<p><strong>Q4: 低消費電力の測定時には、V1.2 にどのように給電すればよいですか？</strong></p>
<p>裏面の BAT パッドから公称 3.7 V の電源でボードに給電し、USB-C と側面の 5V/VBUS ピンを切り離してください。Sense モデルでは、IMU とマイクが有効かどうかを記録してください。</p>



<p><strong>Q5: 以前のピン配置やアプリケーションを再利用できますか？</strong></p>
<p>側面ヘッダーの信号定義は変更されていないため、以前の側面ヘッダー用アプリケーションは通常そのまま使用できます。裏面のプローブ、治具、デバッグパッド、電源経路については、該当するリビジョンの図面と照合する必要があります。</p>



<p><strong>Q6: 側面の 5V/VBUS ピンから V1.2 ボードへの給電と充電はできますか？</strong></p>
<p>はい。このピンには安定化された 5 V を入力できます。V1.2 では充電回路にも VBUS から電力が供給されるため、接続されたバッテリーを充電できます。バッテリーのみで動作している場合、このピンは 5 V 出力にはなりません。</p>

## リソース

### Seeed Studio XIAO nRF54L15

**ハードウェア設計**
- **📄[データシート]** [Nordic nRF54L15 データシート](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[回路図]** [XIAO nRF54L15 回路図（V1.2）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_260605.pdf.pdf )
- 📄 [回路図] [XIAO nRF54L15 回路図（V0.9、旧版）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Schematic.pdf)
- **🗃️[PCB 設計ファイル]** [XIAO nRF54L15 KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004629_XIAO_nRF54L15_V1.2_SCH_&PCB_260605.zip )
- **🗃️[PCB 設計ライブラリ]** 
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **📄[ピン配置図]** [XIAO nRF54L15 ピン配置シート](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**機械設計**
- **🗃️[2D 寸法図]** [XIAO nRF54L15 DXF 寸法図](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )

### Seeed Studio XIAO nRF54L15 Sense

**ハードウェア設計**
- **📄[データシート]** [Nordic nRF54L15 データシート](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/Nordic_nRF54L15_Datasheet_v1.0.pdf )
- **📄[回路図]** [XIAO nRF54L15 Sense 回路図（V1.2）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO_nRF54L15_Sense_V1.2_SCH_260605.pdf.pdf )
- 📄 [回路図] [XIAO nRF54L15 Sense 回路図（V0.9、旧版）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15_Sense_Schematic.pdf)
- **🗃️[PCB 設計ファイル]** 
  - [XIAO nRF54L15 Sense KiCad プロジェクト](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/res/202004618_XIAO%20nRF54L15_Sense_V1.2_SCH_&_PCB_260605.zip )
  - [XIAO nRF54L15 Sense Flux.ai プロジェクト](https://www.flux.ai/seeedstudio/seeed-studio-xiao-nrf54l15-sense )
- **🗃️[PCB 設計ライブラリ]** 
  - [XIAO シリーズ KiCad フットプリント](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip )
  - [XIAO シリーズ KiCad 回路図シンボル](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/XIAO_Series_SCH_Symbols.zip )
- **🗃️[ピン配置図]** [XIAO nRF54L15 Sense ピン配置シート](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/XIAO_nRF54L15datasheet.xlsx )

**機械設計**
- **📄[2D 寸法]** [XIAO nRF54L15 Sense 寸法図（DXF）](https://files.seeedstudio.com/wiki/XIAO_nRF54L15/Getting_Start/nRF54L15(Sense)_DXF.zip )
- **🗃️[3D 寸法]** [XIAO nRF54L15 Sense 3D 寸法](https://grabcad.com/library/seeed-studio-xiao-nrf54l15-sense-1 )

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/Seeed_Studio_XIAO.jpg"
  imageAlt="Request Quote for XIAO"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
