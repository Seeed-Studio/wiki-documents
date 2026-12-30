---
draft: true
description: reComputer Mini J401 v2 は共有 I/O を備えたコンパクトな Jetson キャリアボードで、AI ワークロード、メモリ、電力予算に応じて J401 または J4012 モジュールを選択できます。
title: reComputer Mini J401 v2 入門ガイド
keywords:
  - reComputer Mini
  - J401
  - v2
  - Jetson
  - 入門ガイド
image: https://media-cdn.seeedstudio.com/media/catalog/product/cache/bb49d3ec4ee05b6f018e93f896b8a25d/placeholder.jpg
slug: /jetson/recomputer_j401_mini_v2_getting_started
aliases:
  - /recomputer_jetson_mini_v2_getting_started
sku: TBD
last_update:
  date: 12/06/2026
  author: TBD
createdAt: '2026-12-03'
updatedAt: '2026-12-06'
url: https://wiki.seeedstudio.com/ja/jetson/recomputer_j401_mini_v2_getting_started/
---

import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {miniJ40V2DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer Mini J401 v2 入門ガイド

<JetsonProductDocNav {...miniJ40V2DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">コンパクトなエッジ AI · NVIDIA Jetson</span>
    <h2>限られたスペースでのエッジ AI に、コンパクトな Jetson Orin の性能を</h2>
    <p>reComputer Mini J401 v2 は、NVIDIA Jetson Orin NX/Nano の演算能力を 63 mm x 95 mm x 56 mm のコンパクトな筐体に搭載し、最大 157 TOPS の AI 性能を提供します。筐体はデスク上または DIN レールに設置できます。MIPI-CSI カメラ、CAN、UART、GPIO、HDMI 2.1 などの豊富な I/O を備え、スペースが限られた場所でのエッジ AI の導入に適しています。</p>
    <div className="jetson-product-actions">
      <a className="jetson-product-button" href="TBD" target="_blank" rel="noopener noreferrer">reComputer Mini V2 を入手</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flash-jetpack">JetPack を使い始める</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="TBD" alt="reComputer Mini J401 v2" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>最大 157 TOPS</strong><span>Jetson Orin NX 16GB スーパーモード</span></div>
  <div className="jetson-product-fact"><strong>63 x 95 x 56 mm</strong><span>コンパクトな筐体、380 g</span></div>
  <div className="jetson-product-fact"><strong>豊富な I/O</strong><span>MIPI-CSI、CAN、UART、GPIO、HDMI 2.1</span></div>
  <div className="jetson-product-fact"><strong>-20～+55 ℃</strong><span>ファンレスまたはアクティブ冷却で動作</span></div>
</div>

## Jetson の構成を選択

どちらの構成も、同じコンパクトなキャリアボードと I/O を備えています。AI ワークロード、メモリ要件、電力予算に応じて Jetson モジュールを選択してください。

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">高性能構成</span>
    <h3>reComputer Mini J4012 v2</h3>
    <p>複数カメラによる画像処理、大規模な AI モデル、より高い GPU 性能とメモリ帯域幅を必要とするワークロードに適しています。</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin NX</span>
      <span>16GB LPDDR5</span>
      <span>157 TOPS</span>
    </div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">高効率構成</span>
    <h3>reComputer Mini J3011 v2</h3>
    <p>低消費電力で効率的な認識、監視、産業制御のワークロードに適しています。</p>
    <div className="jetson-product-variant-metrics">
      <span>Jetson Orin Nano</span>
      <span>8GB LPDDR5</span>
      <span>67 TOPS</span>
    </div>
  </article>
</div>

## 仕様

<div className="jetson-product-table-wrap">
<table>
  <thead>
    <tr>
      <th colSpan={2}>製品名</th>
      <th>reComputer Mini J4012 v2</th>
      <th>reComputer Mini J3011 v2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colSpan={2}>NVIDIA Jetson モジュール</td>
      <td>Orin NX 16GB</td>
      <td>Orin Nano 8GB</td>
    </tr>
    <tr>
      <td rowSpan={5}>プロセッサシステム</td>
      <td>AI 性能</td>
      <td>157 TOPS（スーパーモード）</td>
      <td>67 TOPS（スーパーモード）</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>1024 CUDA コア、32 Tensor コア、1173 MHz</td>
      <td>1024 CUDA コア、32 Tensor コア、1020 MHz</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td>8 コア Arm Cortex-A78 2.0 GHz</td>
      <td>6 コア Arm Cortex-A78 1.7 GHz</td>
    </tr>
    <tr>
      <td>メモリ</td>
      <td>16GB 128 ビット LPDDR5 @ 102.4 GB/s</td>
      <td>8GB 128 ビット LPDDR5 @ 102 GB/s</td>
    </tr>
    <tr>
      <td>モジュール電力</td>
      <td>10 W / 15 W / 25 W / 40 W</td>
      <td>10 W / 15 W / 25 W</td>
    </tr>
    <tr>
      <td rowSpan={2}>映像</td>
      <td>エンコーダ</td>
      <td>1x 4K60 (H.265), 3x 4K30, 6x 1080p60, 12x 1080p30</td>
      <td>1080p30（CPU 1～2 コア）</td>
    </tr>
    <tr>
      <td>デコーダ</td>
      <td>1x 8K30 (H.265), 2x 4K60, 4x 4K30, 9x 1080p60, 18x 1080p30</td>
      <td>1x 4K60 (H.265), 2x 4K30, 5x 1080p60, 11x 1080p30</td>
    </tr>
    <tr>
      <td colSpan={2}>JetPack</td>
      <td colSpan={2}>JetPack 7.2</td>
    </tr>
    <tr>
      <td rowSpan={2}>ストレージ</td>
      <td>eMMC</td>
      <td colSpan={2}>-</td>
    </tr>
    <tr>
      <td>拡張</td>
      <td colSpan={2}>M.2 Key M (2280) NVMe SSD x 1 - 128 GB 付属</td>
    </tr>
    <tr>
      <td rowSpan={12}>I/O</td>
      <td>イーサネット</td>
      <td colSpan={2}>RJ45 ギガビットイーサネット x 1</td>
    </tr>
    <tr>
      <td>USB</td>
      <td colSpan={2}>USB 3.2 Type-A (10 Gbps) x 2 + USB 3.0 Type-C x 1（リカバリ / デバイス）</td>
    </tr>
    <tr>
      <td>カメラ</td>
      <td colSpan={2}>MIPI-CSI x 2（4 レーン、22 ピン）</td>
    </tr>
    <tr>
      <td>ディスプレイ</td>
      <td colSpan={2}>HDMI 2.1 x 1</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={2}>CAN x 1（4 ピン）</td>
    </tr>
    <tr>
      <td>デバッグ</td>
      <td colSpan={2}>デバッグ x 1（4 ピン）</td>
    </tr>
    <tr>
      <td>I2C</td>
      <td colSpan={2}>I2C x 1（4 ピン）</td>
    </tr>
    <tr>
      <td>UART</td>
      <td colSpan={2}>UART x 1（4 ピン）</td>
    </tr>
    <tr>
      <td>GPIO</td>
      <td colSpan={2}>GPIO x 1（5 ピン）</td>
    </tr>
    <tr>
      <td>I2S</td>
      <td colSpan={2}>I2S x 1（6 ピン）</td>
    </tr>
    <tr>
      <td>ファン</td>
      <td colSpan={2}>ファンコネクタ x 1（12V PWM 4 ピン）+ ファンコネクタ x 1（5V PWM 4 ピン）</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={2}>RTC x 1（2 ピン）</td>
    </tr>
    <tr>
      <td rowSpan={2}>拡張</td>
      <td>M.2 Key E</td>
      <td colSpan={2}>Wi-Fi / Bluetooth モジュール（付属）</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={2}>LED x 3（ACT / USR / PWR）</td>
    </tr>
    <tr>
      <td rowSpan={2}>ボタン</td>
      <td>リセット</td>
      <td colSpan={2}>リセットボタン x 1</td>
    </tr>
    <tr>
      <td>リカバリ</td>
      <td colSpan={2}>リカバリボタン x 1</td>
    </tr>
    <tr>
      <td rowSpan={2}>電源</td>
      <td>入力</td>
      <td colSpan={2}>XT30 コネクタ経由で 9～20 V DC</td>
    </tr>
    <tr>
      <td>消費電力</td>
      <td>標準 10～40 W（モジュールに依存）</td>
      <td>標準 10～25 W</td>
    </tr>
    <tr>
      <td rowSpan={4}>環境</td>
      <td>動作温度</td>
      <td>-20～+55 ℃（25W モード）/ -20～+50 ℃（MAXN モード）</td>
      <td>-20～+55 ℃（25W モード）/ -20～+50 ℃（MAXN モード）</td>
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
      <td colSpan={2}>デスク、DIN レール</td>
    </tr>
    <tr>
      <td colSpan={2}>認証</td>
      <td colSpan={2}>RoHS, CE, FCC</td>
    </tr>
    <tr>
      <td colSpan={2}>保証</td>
      <td colSpan={2}>2 年</td>
    </tr>
  </tbody>
</table>
</div>

## ハードウェア概要

<!-- TODO: Add hardware overview images -->

<div className="jetson-product-hardware-gallery">
  <figure>
    <img src="TBD" alt="TBD" />
    <figcaption>未定</figcaption>
  </figure>
</div>

### LED インジケータ

| LED | 色 | 状態 | 説明 |
| --- | --- | --- | --- |
| PWR | 緑 | 点灯 | デバイスに電源が供給されている |
| PWR | 緑 | 消灯 | デバイスに電源が供給されていない |
| ACT | 緑 | 点滅 | SSD へのアクセス中 |
| USR | - | - | ユーザー定義 |

コネクタのピン配置、インターフェースの設定、拡張手順については、[ハードウェアと I/O のガイド](/ja/jetson/recomputer_j401_mini_v2_hardware_and_interface_usage/)を参照してください。

## クイックスタート {#flash-jetpack}

<!-- TODO: Add Quick Start content -->

### 前提条件

開始する前に、以下のものを用意してください：

- reComputer Mini J401 v2
- 電源アダプタ（9～20 V DC、XT30）
- Ubuntu ホスト PC（JetPack 7.2 対応）
- 書き込み用 USB Type-C データケーブル
- 外部モニターと HDMI ケーブル
- キーボードとマウス

### JetPack の書き込み

<div className="jetson-product-step-flow">
<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>BSP をダウンロード</h3>
    <p className="jetson-product-step-label">ステップ 1 - Jetson の構成に正確に対応するイメージを選択</p>

    <!-- TODO: Add BSP download links and table -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>機器を準備</h3>
    <p className="jetson-product-step-label">ステップ 2 - Ubuntu ホストとケーブルを準備</p>

    <!-- TODO: Add equipment preparation details -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>強制リカバリモードに入る</h3>
    <p className="jetson-product-step-label">ステップ 3 - DEVICE ポートを接続し、USB ID を確認</p>

    <!-- TODO: Add recovery mode instructions -->

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>イメージを展開して書き込む</h3>
    <p className="jetson-product-step-label">ステップ 4 - Ubuntu ホストから一括書き込みパッケージを実行</p>

    <!-- TODO: Add flashing commands -->

  </div>
</section>
</div>

## アプリケーション {#applications}

reComputer Mini J401 v2 のハードウェアと、導入可能なエッジ AI ワークフローを組み合わせたアプリケーション例をご覧ください。新しい例は、利用可能になり次第このコレクションに追加されます。

<div className="jetson-product-application-grid">
  <!-- TODO: Add application cards -->
</div>

## リソース

<!-- TODO: Add resource links -->

<div className="jetson-product-resource-grid">
  <!-- TODO: Add resource cards -->
</div>

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品をできるだけ快適にご利用いただけるよう、さまざまなサポートを提供しています。

<div className="button_tech_support_container">
  <a href="https://forum.seeedstudio.com/" className="button_forum"></a>
  <a href="https://www.seeedstudio.com/contacts" className="button_email"></a>
</div>

<div className="button_tech_support_container">
  <a href="https://discord.gg/eWkprNDMU7" className="button_discord"></a>
  <a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion"></a>
</div>

</div>
