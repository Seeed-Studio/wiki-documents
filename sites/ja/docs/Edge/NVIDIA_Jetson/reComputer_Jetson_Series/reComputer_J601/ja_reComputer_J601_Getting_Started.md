---
description: 'reComputer J601 完成システムの入門ガイド：Jetson AGX Thor の構成、ハードウェアの概要、JetPack 7.2 の書き込み。'
title: reComputer J601 入門ガイド
keywords:
  - reComputer J601
  - AGX Thor
  - Jetson
  - エッジ AI コンピューター
  - ロボティクス
image: https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png
slug: /jetson/recomputer_j601/getting_started
last_update:
  date: 12/03/2026
  author: Dayu
createdAt: '2026-12-02'
updatedAt: '2026-12-03'
url: https://wiki.seeedstudio.com/ja/jetson/recomputer_j601/getting_started/
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import JetsonProductDocNav from '@site/src/components/jetson/JetsonProductDocNav';
import {recomputerJ601DocNav} from '@site/src/data/jetson/productDocNavigation';

# reComputer J601 入門ガイド

<JetsonProductDocNav {...recomputerJ601DocNav} />

<div className="jetson-product-page">

<section className="jetson-product-hero">
  <div>
    <span className="jetson-product-eyebrow">ロボティクス &amp; フィジカル AI · NVIDIA Jetson AGX Thor</span>
    <h2>Jetson AGX Thor をロボティクスシステムに導入</h2>
    <p>reComputer J601 は、J601 キャリアボードと NVIDIA Jetson AGX Thor を搭載した筐体付きエッジ AI コンピューターです。T5000 および T4000 構成は、マルチカメラ接続、高速 Ethernet、絶縁型ロボティクス I/O を組み合わせ、認識、センサーフュージョン、身体性 AI の開発に対応します。</p>
    <div className="jetson-product-actions">
      {/* TODO: Replace the store search with the complete-system product URL when available. */}
      <a className="jetson-product-button" href="https://www.seeedstudio.com/catalogsearch/result/?q=reComputer%20J6015" target="_blank" rel="noopener noreferrer">購入する · reComputer J6015 ↗</a>
      <a className="jetson-product-button jetson-product-button--secondary" href="#flash-jetpack">JetPack から始める ↓</a>
    </div>
  </div>
  <div className="jetson-product-hero-media">
    <img src="https://files.seeedstudio.com/wiki/other/recomputer-j6015-cover.png" alt="reComputer J6015 complete system with NVIDIA Jetson AGX Thor" />
  </div>
</section>

<div className="jetson-product-fact-grid">
  <div className="jetson-product-fact"><strong>最大 2070 TFLOPS</strong><span>Jetson AGX Thor T5000 モジュール搭載時の AI 性能</span></div>
  <div className="jetson-product-fact"><strong>最大 4× 10GbE</strong><span>T5000 では RJ45 ポートを 4 基、T4000 では 3 基搭載</span></div>
  <div className="jetson-product-fact"><strong>最大 8× GMSL2</strong><span>2 枚の GMSL 拡張ボードによるマルチカメラ入力</span></div>
  <div className="jetson-product-fact"><strong>19～48 V DC</strong><span>XT30 電源コネクターによる広範囲の入力電圧に対応</span></div>
</div>

## Jetson の構成を選択する

必要な演算性能と接続性に合った構成を選択してください。**J6015 は Jetson AGX Thor T5000 を使用**し、**J6014 は Jetson AGX Thor T4000 を使用**します。再書き込み時には、システムに搭載されているモジュールに合った BSP パッケージを選択してください。

<div className="jetson-product-variant-grid">
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">T5000 構成</span>
    <h3>reComputer J6015</h3>
    <p>有効な 10GbE ポート 4 基と絶縁型 CAN インターフェース 4 基を備えた構成には、T5000 BSP を使用してください。</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T5000</span><span>4× 10GbE</span><span>4× CAN FD</span></div>
  </article>
  <article className="jetson-product-variant-card">
    <span className="jetson-product-variant-badge">T4000 構成</span>
    <h3>reComputer J6014</h3>
    <p>有効な 10GbE ポート 3 基と絶縁型 CAN インターフェース 2 基を備えた構成には、T4000 BSP を使用してください。</p>
    <div className="jetson-product-variant-metrics"><span>AGX Thor T4000</span><span>3× 10GbE</span><span>2× CAN FD</span></div>
  </article>
</div>

モジュールの参照先：[NVIDIA Jetson AGX Thor T5000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T5000-Module-p-6938.html) および [NVIDIA Jetson AGX Thor T4000](https://www.seeedstudio.com/NVIDIA-Jetson-AGX-Thor-T4000-Module-p-6939.html)。

## reComputer J601 の特長

<div className="jetson-product-feature-grid">
  <div className="jetson-product-feature"><strong>マルチカメラ認識</strong><span>GMSL 拡張ボードは最大 8 台の GMSL2 カメラに対応し、周囲の認識とセンサーフュージョンを実現します。</span></div>
  <div className="jetson-product-feature"><strong>高速ネットワーク</strong><span>最大 4 基の 10GbE RJ45 接続により、センサー、演算ノード、開発システム間でデータを転送します。</span></div>
  <div className="jetson-product-feature"><strong>ロボティクス I/O</strong><span>絶縁型 CAN FD、RS-232/422/485、I2C、I2S、デジタル I/O により、コントローラー、センサー、アクチュエーターを接続します。</span></div>
  <div className="jetson-product-feature"><strong>モジュール式拡張</strong><span>M.2 Key M は NVMe 2280 SSD に対応し、Key E と Key B はそれぞれ対応する Wi-Fi/Bluetooth モジュールと 4G/5G モジュールに対応します。</span></div>
  <div className="jetson-product-feature"><strong>開発用接続</strong><span>4 基の USB 3.2 Type-A ポートと HDMI 2.1 で周辺機器やディスプレイを接続でき、デバッグ用とリカバリー用の USB-C ポートも別途備えています。</span></div>
  <div className="jetson-product-feature"><strong>フィジカル AI のワークフロー</strong><span>各フレームワークのプラットフォーム要件に従い、NVIDIA Isaac、ROS、PyTorch、Hugging Face などのフレームワークを使用して Jetson 上で開発できます。</span></div>
</div>

## 仕様

J601 プラットフォームは以下のインターフェースを備えています。Wi-Fi/Bluetooth およびセルラー接続には対応する拡張モジュールが必要です。GMSL カメラとブレークアウトケーブルは、取り付けられた GMSL 拡張ハードウェアに適合している必要があります。

<div className="jetson-product-table-wrap">
<table>
  <thead><tr><th scope="col">インターフェース / 項目</th><th scope="col">reComputer J601</th></tr></thead>
  <tbody>
    <tr>
      <td>Jetson 構成</td>
      <td>J6015: NVIDIA Jetson AGX Thor T5000<br />J6014: NVIDIA Jetson AGX Thor T4000</td>
    </tr>
    <tr>
      <td>ディスプレイ</td>
      <td>1 基の HDMI 2.1</td>
    </tr>
    <tr>
      <td>USB</td>
      <td>4 基の USB 3.2 Type-A（10Gbps、ホスト）、1 基の USB 2.0 Type-C（デバッグ）、1 基の USB 3.0 Type-C（リカバリー）</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td>T5000 では 4 基の RJ45 10GbE、T4000 では 3 基の RJ45 10GbE</td>
    </tr>
    <tr>
      <td>M.2 Key M</td>
      <td>PCIe Gen 4 NVMe 2280 SSD 用 M.2 Key M × 1</td>
    </tr>
    <tr>
      <td>M.2 Key E</td>
      <td>M.2 2230 Wi-Fi モジュール用 M.2 Key E × 1</td>
    </tr>
    <tr>
      <td>M.2 Key B</td>
      <td>4G/5G モジュール用 M.2 Key B × 1</td>
    </tr>
    <tr>
      <td>シリアル</td>
      <td>RS-232/422/485 × 1（DB9 コネクター）</td>
    </tr>
    <tr>
      <td>JST ポート</td>
      <td>T5000 では CAN × 4、T4000 では CAN × 2、RS-485 × 1、I2S × 1、I2C × 1、GPI × 4、GPO × 4</td>
    </tr>
    <tr>
      <td>オーディオ</td>
      <td>マイク入力 × 1、オーディオ出力 × 1</td>
    </tr>
    <tr>
      <td>内部ファン接続</td>
      <td>4 ピンファンコネクター × 1（12V PWM）</td>
    </tr>
    <tr>
      <td>内部 RTC 接続</td>
      <td>RTC 2 ピンヘッダー × 1</td>
    </tr>
    <tr>
      <td>LED</td>
      <td>電源、ストレージ動作、ユーザー制御可能な RGB インジケーター</td>
    </tr>
    <tr>
      <td>ボタン</td>
      <td>リカバリーボタン × 1、リセットボタン × 1</td>
    </tr>
    <tr>
      <td>GMSL</td>
      <td>最大 8 台の GMSL2 カメラに対応する Mini-Fakra コネクター × 2</td>
    </tr>
    <tr>
      <td>電源</td>
      <td>XT30、19V～48V DC</td>
    </tr>
    <tr>
      <td>JetPack</td>
      <td>このガイドで JetPack 7.2（L4T 39.2.0）BSP を提供</td>
    </tr>
  </tbody>
</table>
</div>

## ハードウェアの概要

<div className="jetson-product-hardware-gallery">
  <figure>
    {/* TODO: Add the J601 complete-system front-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>正面図</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system rear-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>背面図</figcaption>
  </figure>
  <figure>
    {/* TODO: Add the J601 complete-system side-view image when uploaded. */}
    <div style={{aspectRatio: '16 / 9'}} aria-hidden="true" />
    <figcaption>側面図</figcaption>
  </figure>
</div>

| インジケーター | 色 | 役割 |
| --- | --- | --- |
| PWR | 緑 | 電源インジケーター |
| ACT / SSD | 緑 | ストレージ動作インジケーター |
| USR | RGB | ユーザーが制御可能なステータス LED |

コネクターのピン配置、配線、インターフェースのテスト、RGB LED の制御については、[ハードウェアと I/O](/ja/jetson/recomputer_j601/hardware_and_interface_usage/)を参照してください。

## JetPack の書き込み

この手順では、reComputer J601 システムの NVMe SSD に **JetPack 7.2（L4T 39.2.0）**を書き込みます。このシステムは、J601 キャリアボードと同じモジュール別の BSP を使用します。搭載されているモジュールに合った BSP を選択してください：**T5000 には J6015**、**T4000 には J6014**。どちらの構成も [JetPack 書き込みガイド](/ja/flash/jetpack_to_selected_product/)で提供されています。

:::caution
書き込みを行うと、対象の NVMe SSD 上のデータが消去されます。開始前に重要なデータをバックアップし、書き込みが完了するまで電源と USB の接続を維持してください。
:::

<div className="jetson-product-step-flow">

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">1</span>
  <div className="jetson-product-step-content">
    <h3>機器を準備する</h3>
    <p className="jetson-product-step-label">ステップ 1 · Ubuntu ホストと対象ハードウェアを準備する</p>

以下の機器を準備してください：

- Jetson AGX Thor T5000 または T4000 モジュールを搭載した reComputer J601 システム
- システムに取り付けられた NVMe M.2 2280 SSD
- XT30 経由で接続する 19～48 V DC 電源
- **220 GB 以上**の空きストレージを備えた物理的な Ubuntu **22.04 または 24.04** ホスト PC
- USB Type-C **データ**ケーブル
- 初回起動用の HDMI ディスプレイ、キーボード、マウス

:::tip
ネイティブの Ubuntu ホストを使用すると、最も安定して書き込みを行えます。Seeed Jetson DevelopTool は WSL2 を介した Windows にも対応しています。ホストのセットアップについては、[インストールガイド](/ja/jetson_developtool_installation/)に従ってください。
:::

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">2</span>
  <div className="jetson-product-step-content">
    <h3>強制リカバリーモードに入る</h3>
    <p className="jetson-product-step-label">ステップ 2 · リカバリー用 USB-C ポートを接続し、モジュールを確認する</p>

1. システムの電源を切った状態で、ホスト PC を筐体の **USB Type-C Device（リカバリー／書き込み）ポート**に接続します。**Debug** USB Type-C ポートは別のコネクタです。これらは内部キャリアボード上の J4 と J3 にそれぞれ対応します。

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-flash-port.png" alt="reComputer J601 front panel with the Device USB-C port highlighted for flashing" loading="lazy" />

2. SIM 取り出しツールなどの細いピンを **REC** と表示されたピンホールに差し込み、内部のくぼんだ **RECOVERY** ボタンを押し続けます。

   <img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/other/J601-recovery-button.png" alt="reComputer J601 rear panel with the REC pinhole highlighted; use a thin pin to press and hold the recovery button inside" loading="lazy" />

3. **RECOVERY** を押したまま、XT30 を介して 19～48 V DC 電源を接続します。
4. 電源を接続してから 2 秒待ち、**RECOVERY** を離してピンを抜きます。
5. Ubuntu ホストで次のコマンドを実行します：

```bash
lsusb
```

| 構成 | モジュール | 想定されるリカバリー USB ID |
| --- | --- | --- |
| J6015 | AGX Thor T5000 | `0955:7026 NVIDIA Corp.` |
| J6014 | AGX Thor T4000 | `0955:7226 NVIDIA Corp.` |

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_02.jpg" alt="Ubuntu host lsusb output while a J601 is in Force Recovery Mode" loading="lazy" />

想定される ID が表示されない場合は、データケーブルとリカバリーポートを確認し、リカバリー手順を繰り返してから続行してください。

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">3</span>
  <div className="jetson-product-step-content">
    <h3>対応する BSP を準備する</h3>
    <p className="jetson-product-step-label">ステップ 3 · ソフトウェアまたはコマンドラインによる書き込みを選択する</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="ソフトウェアによる書き込み" default>

[Seeed Jetson DevelopTool](/ja/jetson_developtool_installation/) をインストールして起動し、ファームウェアを準備します：

1. **Flash Center** を開き、**reComputer J601** と **JetPack 7.2 (L4T 39.2.0)** を選択します。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_07.jpg" alt="Jetson DevelopTool Flash Center with reComputer J601 selected" loading="lazy" />

2. ステップ 2 で行った**システム全体**のリカバリー接続と電源接続を確認します。ツールに表示されるキャリアボードの配線図は電気的な接続の参考です。システム上の Device ポートと RECOVERY ボタンを使用してください。

3. **Detect Device** をクリックし、搭載されているモジュールを確認して、**Next** をクリックします。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_09.jpg" alt="Jetson DevelopTool detecting the AGX Thor module" loading="lazy" />

4. **Download / Prepare BSP** をクリックします。ツールがファームウェアをダウンロードし、SHA-256 チェックサムを検証して、パッケージを展開します。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer_Robotics_J601/Getting_Start/robotics_j601_carrier_board_getting_started_10.jpg" alt="Jetson DevelopTool downloading and preparing the J601 BSP" loading="lazy" />

<details>
<summary>Jetson DevelopTool の書き込みチュートリアルを見る</summary>

<div className="video-container" style={{paddingBottom: '56.25%'}}>
  <iframe src="https://www.youtube.com/embed/O2rlSOdYujE" title="Flash JetPack on reComputer J601 with Seeed Jetson DevelopTool" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
</div>

</details>

</TabItem>
<TabItem value="command-line" label="コマンドラインによる書き込み">

以下から**モジュールに対応する** BSP パッケージをダウンロードします。アーカイブのサイズが大きいため、ダウンロードには約 60 分かかる場合があります。ダウンロードが完了してから展開してください。

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>JetPack バージョン</th>
      <th>Jetson モジュール</th>
      <th>製品</th>
      <th>ダウンロードリンク</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T5000</td>
      <td>reComputer J6015</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQDYMOUFinK_QZYbge1V0xF-AZG0-7Ny1mrfgxAEqBWVhsc?e=upvrXo" target="_blank" rel="noopener noreferrer">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c8a5832dcaf9e12220c3ffd6767142f6240a6f5427f46b1157470cd4f5d0fc1</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

<div className="jetson-product-table-wrap">
<table style={{textAlign: 'center', tableLayout: 'fixed', width: '100%'}}>
  <colgroup>
    <col style={{width: '18%'}} />
    <col style={{width: '22%'}} />
    <col style={{width: '20%'}} />
    <col style={{width: '14%'}} />
    <col style={{width: '26%'}} />
  </colgroup>
  <thead>
    <tr>
      <th>JetPack バージョン</th>
      <th>Jetson モジュール</th>
      <th>製品</th>
      <th>ダウンロードリンク</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>7.2 (L4T 39.2.0)</td>
      <td>AGX Thor T4000</td>
      <td>reComputer J6014</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQBcPWA50D5YQIFRs0pqO3TfARqWLTP8vojwRHqRRQ3mRFM?e=6giDHc" target="_blank" rel="noopener noreferrer">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>c26f82d07c5e21f9907c48aebdd217fbbcfdf45f0c9902f4b648721ec39d8c38</td>
    </tr>
  </tbody>
</table>
</div>

</TabItem>
</Tabs>

Ubuntu ホストでダウンロードしたアーカイブを検証し、結果全体を使用するモジュールのチェックサムと比較します：

```bash
sha256sum <downloaded-archive.tar.gz>
```

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">4</span>
  <div className="jetson-product-step-content">
    <h3>NVMe SSD に書き込む</h3>
    <p className="jetson-product-step-label">ステップ 4 · 同じ書き込み方法とモジュールを選択する</p>

<Tabs groupId="j601-flashing-method">
<TabItem value="software" label="ソフトウェアによる書き込み" default>

Jetson DevelopTool で **Start Flash** をクリックし、画面に成功が表示されるまで待ちます。処理中は電源と USB データケーブルを接続したままにしてください。

</TabItem>
<TabItem value="command-line" label="コマンドラインによる書き込み">

Ubuntu ホストでアーカイブを展開し、搭載されているモジュールに対応するコマンドを実行します。

<Tabs groupId="j601-thor-module">
<TabItem value="t5000" label="AGX Thor T5000 (J6015)" default>

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6015-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6015
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6015 external
```

</TabItem>
<TabItem value="t4000" label="AGX Thor T4000 (J6014)">

```bash
cd <path-to-image>
sudo tar xpf mfi_recomputer-thor-carrier-j6014-7.2.0-39.2.0-2026-11-20.tar.gz
cd mfi_recomputer-thor-carrier-j6014
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --network usb0 recomputer-thor-carrier-j6014 external
```

</TabItem>
</Tabs>

書き込みコマンドの実行には通常 2～10 分かかります。ターミナルに書き込みの成功が表示されるまで待ちます。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="Example terminal output after successful Jetson flashing" loading="lazy" />

</TabItem>
</Tabs>

  </div>
</section>

<section className="jetson-product-step-item">
  <span className="jetson-product-step-number">5</span>
  <div className="jetson-product-step-content">
    <h3>初回起動を完了する</h3>
    <p className="jetson-product-step-label">ステップ 5 · Ubuntu を設定し、インターフェースを確認する</p>

HDMI ディスプレイ、キーボード、マウスを接続し、Ubuntu の初期システム設定を完了します。書き込み後にセットアップ画面が表示されない場合は、書き込みツールに成功が表示された後、システムの電源を入れ直してください。

<img className="jetson-product-step-image" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="Example Jetson Ubuntu first-boot configuration screen" loading="lazy" />

[ハードウェアと I/O](/ja/jetson/recomputer_j601/hardware_and_interface_usage/) に進んで周辺機器を確認するか、[アプリケーションのプレビュー](#アプリケーション)を開いてください。Seeed のキャリアボード用デバイスツリーと BSP のソースは [Linux_for_Tegra](https://github.com/Seeed-Studio/Linux_for_Tegra) で公開されています。

  </div>
</section>

</div>

## アプリケーション

<div className="jetson-product-application-grid">
  <article className="jetson-product-application-card">
    <a className="jetson-product-application-cover" href="/ja/jetson/recomputer_j601/application/" aria-label="Open the reComputer J601 application preview">
      <img src="https://files.seeedstudio.com/wiki/other/J601-demo-cover.png" alt="reComputer J601 robotics application preview" loading="lazy" />
    </a>
    <div className="jetson-product-application-body">
      <div className="jetson-product-application-labels" aria-label="Application capabilities"><span>ロボティクス</span><span>フィジカル AI</span></div>
      <h3><a href="/ja/jetson/recomputer_j601/application/">reComputer J601 アプリケーション</a></h3>
      <p>J601 のアプリケーションページをプレビューできます。導入ガイドは近日公開予定です。</p>
    </div>
  </article>
</div>

## リソース

内部の J601 キャリアボードと BSP の開発には、これらのリソースをご利用ください。キャリアボードの機械設計ファイルは、システム全体の筐体ではなく、ボードについて記述しています。

<div className="jetson-product-resource-grid">
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601_datasheet.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>キャリアボードのデータシート</strong><small>コネクタのピン配置、電気的制限値、ボードの仕様</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20J601%20Carrier%20Board_V1.0_SCH_260612.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">回路図</span>
    <span className="jetson-product-resource-copy"><strong>キャリアボードの回路図</strong><small>J601 V1.0 の回路と信号配線</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_J601.stp" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">3D</span>
    <span className="jetson-product-resource-copy"><strong>キャリアボードの 3D モデル</strong><small>組み込み時の参考となる内部ボードの STEP モデル</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://github.com/Seeed-Studio/Linux_for_Tegra" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">Git</span>
    <span className="jetson-product-resource-copy"><strong>Linux_for_Tegra ソース</strong><small>Seeed Jetson BSP とデバイスツリーのソース</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-NVIDIA_Jetson_Catalog_V1.4.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Jetson 製品カタログ</strong><small>Seeed NVIDIA Jetson 製品を見る</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">事例</span>
    <span className="jetson-product-resource-copy"><strong>Jetson の成功事例</strong><small>さまざまなエッジ AI アプリケーションでの導入事例</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
  <a className="jetson-product-resource-card" href="https://files.seeedstudio.com/wiki/reComputer-Jetson/seeed_jetson_agx_new_series.pdf" target="_blank" rel="noopener noreferrer">
    <span className="jetson-product-resource-icon" aria-hidden="true">PDF</span>
    <span className="jetson-product-resource-copy"><strong>Jetson AGX の概要資料</strong><small>Seeed Jetson AGX プラットフォームの概要</small></span>
    <span className="jetson-product-resource-arrow" aria-hidden="true">↗</span>
  </a>
</div>

## 技術サポートと製品に関するディスカッション


弊社製品をお選びいただき、ありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。

<div className="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" className="button_forum" aria-label="Seeed community forum"></a>
<a href="https://www.seeedstudio.com/contacts" className="button_email" aria-label="Contact Seeed support"></a>
</div>

<div className="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" className="button_discord" aria-label="Seeed Discord community"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" className="button_discussion" aria-label="Wiki product discussion"></a>
</div>

</div>
