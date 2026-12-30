---
draft: true
description: reComputer Mini J401 v2 Jetson のハードウェア概要では、コンパクトな NVIDIA Jetson AI アプリケーションをデプロイするためのインターフェース、コネクタ、電源、ポートを説明します。
title: reComputer Mini J401 v2 のハードウェアとインターフェースの使用方法
keywords:
  - reComputer Mini
  - J401
  - v2
  - ハードウェア
  - インターフェース
  - I/O
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_hardware_and_interface_usage
aliases:
  - /recomputer_jetson_mini_v2_hardware_and_interface_usage
sku: TBD
last_update:
  date: 12/07/2026
  author: TBD
createdAt: '2026-12-07'
updatedAt: '2026-12-07'
url: https://wiki.seeedstudio.com/ja/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer Mini J401 v2 のハードウェアとインターフェースの使用方法

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<p>この Wiki では、reComputer Mini J401 v2 の各種ハードウェアインターフェースとコネクタを紹介し、プロジェクトの拡張に使用する方法を説明します。キャリアボードは、63 x 95 x 56 mm のコンパクトな筐体に、MIPI-CSI カメラ入力、CAN バス、UART、I2C、GPIO、I2S、HDMI 2.1、USB 3.2、ギガビット Ethernet を備えています。</p>

## ハードウェアの概要

<!-- TODO: ハードウェア概要の画像を追加 -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>未定</figcaption>
  </figure>
</div>

## キャリアボードの仕様

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>カテゴリ</th>
      <th>仕様</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={12}>I/O</td>
      <td>Ethernet</td>
      <td>RJ45 ギガビット Ethernet x 1</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>USB 3.2 Type-A（10 Gbps）x 2 + USB 3.0 Type-C（リカバリー / デバイス）x 1</td>
    </tr>
    <tr>
      <td>カメラ</td>
      <td>MIPI-CSI（4 レーン、22 ピン）x 2</td>
    </tr>
    <tr>
      <td>ディスプレイ</td>
      <td>HDMI 2.1 x 1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td>CAN（4 ピン）x 1</td>
    </tr>
    <tr>
      <td>デバッグ</td>
      <td>デバッグ（4 ピン）x 1</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td>I2C（4 ピン）x 1</td>
    </tr>
    <tr>
      <td>UART</td>
      <td>UART（4 ピン）x 1</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td>GPIO（5 ピン）x 1</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td>I2S（6 ピン）x 1</td>
    </tr>
    <tr>
      <td>ファン</td>
      <td>ファンコネクタ（12V PWM 4 ピン）x 1 + ファンコネクタ（5V PWM 4 ピン）x 1</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td>RTC（2 ピン）x 1</td>
    </tr>
    <tr>
      <td rowSpan={2}>拡張</td>
      <td>M.2 Key M</td>
      <td>NVMe SSD 用 M.2 Key M（2280）x 1 - 128 GB 付属</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>Wi-Fi / Bluetooth モジュール用 M.2 Key E x 1（付属）</td>
    </tr>
    <tr>
      <td rowSpan={2}>ボタン</td>
      <td>リセット</td>
      <td>リセットボタン x 1</td>
    </tr>
    <tr>
      <td>リカバリー</td>
      <td>リカバリーボタン x 1</td>
    </tr>
    <tr>
      <td rowSpan={2}>電源</td>
      <td>入力</td>
      <td>XT30 コネクタ経由で 9～20 V DC</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>LED x 3（ACT / USR / PWR）</td>
    </tr>
    <tr>
      <td>寸法（幅 x 奥行き x 高さ）</td>
      <td colSpan={2}>63 mm x 95 mm x 56 mm</td>
    </tr>
    <tr>
      <td>重量</td>
      <td colSpan={2}>380 g</td>
    </tr>
    <tr>
      <td>設置方法</td>
      <td colSpan={2}>卓上、DIN レール</td>
    </tr>
  </tbody>
</table>
</div>

## Ethernet {#ethernet}

<!-- TODO: Ethernet インターフェースの詳細とピン配置を追加 -->

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>Ethernet ケーブルを接続する</h3>
    <p className="jetson-product-step-label">ステップ 1 - RJ45 ケーブルを差し込む</p>
    <!-- TODO: 接続手順を追加 -->
  </div>
</section>
</div>

## USB {#usb}

<!-- TODO: USB インターフェースの詳細を追加 -->

<p>reComputer Mini J401 v2 には 3 つの USB ポートがあります。</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ポート</th><th>種類</th><th>速度</th><th>機能</th></tr>
  </thead>
  <tbody>
    <tr><td>USB 1</td><td>USB 3.2 Type-A</td><td>10 Gbps</td><td>データ</td></tr>
    <tr><td>USB 2</td><td>USB 3.2 Type-A</td><td>10 Gbps</td><td>データ</td></tr>
    <tr><td>USB 3</td><td>USB 3.0 Type-C</td><td>5 Gbps</td><td>リカバリー / デバイスモード</td></tr>
  </tbody>
</table>
</div>

## MIPI-CSI カメラ {#camera}

<!-- TODO: MIPI-CSI カメラインターフェースの詳細とピン配置を追加 -->

<p>キャリアボードには、カメラ入力用の MIPI-CSI コネクタ（4 レーン、22 ピン）が 2 つあります。</p>

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="MIPI-CSI pinout" />
    <figcaption>MIPI-CSI ピン配置 - 未定</figcaption>
  </figure>
</div>

## HDMI 2.1 {#hdmi}

<!-- TODO: HDMI インターフェースの詳細を追加 -->

<p>外部ディスプレイ接続用の HDMI 2.1 出力 x 1。</p>

## CAN バス {#can}

<!-- TODO: CAN バスインターフェースの詳細とピン配置を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ピン</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>未定</td></tr>
    <tr><td>2</td><td>未定</td></tr>
    <tr><td>3</td><td>未定</td></tr>
    <tr><td>4</td><td>未定</td></tr>
  </tbody>
</table>
</div>

## UART {#uart}

<!-- TODO: UART インターフェースの詳細とピン配置を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ピン</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>未定</td></tr>
    <tr><td>2</td><td>未定</td></tr>
    <tr><td>3</td><td>未定</td></tr>
    <tr><td>4</td><td>未定</td></tr>
  </tbody>
</table>
</div>

## I2C {#i2c}

<!-- TODO: I2C インターフェースの詳細とピン配置を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ピン</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>未定</td></tr>
    <tr><td>2</td><td>未定</td></tr>
    <tr><td>3</td><td>未定</td></tr>
    <tr><td>4</td><td>未定</td></tr>
  </tbody>
</table>
</div>

## GPIO {#gpio}

<!-- TODO: GPIO インターフェースの詳細とピン配置を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ピン</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>未定</td></tr>
    <tr><td>2</td><td>未定</td></tr>
    <tr><td>3</td><td>未定</td></tr>
    <tr><td>4</td><td>未定</td></tr>
    <tr><td>5</td><td>未定</td></tr>
  </tbody>
</table>
</div>

## I2S {#i2s}

<!-- TODO: I2S インターフェースの詳細とピン配置を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ピン</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>未定</td></tr>
    <tr><td>2</td><td>未定</td></tr>
    <tr><td>3</td><td>未定</td></tr>
    <tr><td>4</td><td>未定</td></tr>
    <tr><td>5</td><td>未定</td></tr>
    <tr><td>6</td><td>未定</td></tr>
  </tbody>
</table>
</div>

## デバッグポート {#debug}

<!-- TODO: デバッグポートの詳細とピン配置を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>ピン</th><th>信号</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>未定</td></tr>
    <tr><td>2</td><td>未定</td></tr>
    <tr><td>3</td><td>未定</td></tr>
    <tr><td>4</td><td>未定</td></tr>
  </tbody>
</table>
</div>

## M.2 拡張 {#m2-expansion}

<!-- TODO: M.2 拡張の詳細を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>スロット</th><th>キー</th><th>サイズ</th><th>用途</th></tr>
  </thead>
  <tbody>
    <tr><td>スロット 1</td><td>Key M</td><td>2280</td><td>NVMe SSD（128 GB 付属）</td></tr>
    <tr><td>スロット 2</td><td>Key E</td><td>2230</td><td>Wi-Fi / Bluetooth（付属）</td></tr>
  </tbody>
</table>
</div>

## RTC {#rtc}

<!-- TODO: RTC の詳細を追加 -->

<p>リアルタイムクロックのバッテリー用 RTC コネクタ（2 ピン）x 1。</p>

## ファンコネクタ {#fan}

<!-- TODO: ファンコネクタの詳細を追加 -->

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>コネクタ</th><th>電圧</th><th>種類</th></tr>
  </thead>
  <tbody>
    <tr><td>ファン 1</td><td>12V</td><td>PWM 4 ピン</td></tr>
    <tr><td>ファン 2</td><td>5V</td><td>PWM 4 ピン</td></tr>
  </tbody>
</table>
</div>

## 電源 {#power}

<!-- TODO: 電源の詳細を追加 -->

<p>reComputer Mini J401 v2 は、XT30 コネクタ経由で 9～20 V DC の入力に対応しています。</p>

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr><th>パラメータ</th><th>値</th></tr>
  </thead>
  <tbody>
    <tr><td>入力電圧</td><td>9～20 V DC</td></tr>
    <tr><td>コネクタ</td><td>XT30</td></tr>
    <tr><td>標準消費電力</td><td>10～40 W（モジュールにより異なる）</td></tr>
  </tbody>
</table>
</div>

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただき、ありがとうございます。製品をできる限り快適にご利用いただけるよう、さまざまなサポートを提供しています。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
