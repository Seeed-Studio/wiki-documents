---
description: reComputer Super Jetson エッジ AI コンピュータは Jetson Orin Nano または NX モジュールを採用し、最大 157 TOPS を提供して LLM、ロボティクス、Jetpack 6.2 に対応します。
title: reComputer Super 入門ガイド
keywords:
  - reComputer Super
  - reComputer Super 入門ガイド
  - Super
image: https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/super2.webp
slug: /recomputer_jetson_super_getting_started
sku: E2025032601,114110314,114110312,114110313,114110311
last_update:
  date: 11/27/2026
  author: Yaohui
createdAt: '2025-03-26'
updatedAt: '2026-11-27'
url: https://wiki.seeedstudio.com/ja/recomputer_jetson_super_getting_started/
---

import JetsonLeadQuote from '@site/src/components/JetsonLeadQuote';

# reComputer Super 入門ガイド

<div align="center">
  <img width ="900" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/super/1.png" alt="reComputer Super 製品概要"/>
</div>

reComputer Super シリーズは、reComputer Classic を大幅に強化し、AI 性能を最大 1.7 倍の 157 TOPS に引き上げます。Jetson Orin Nano（11410311、11410312）および Jetson Orin NX（11410313、11410314）を搭載したモデルがあります。
開発と量産の両方に対応するよう設計されており、M.2 Key E/M、デュアル RJ45 Ethernet、Mini-PCIe、4xUSB 3.2、HDMI 2.1、4xCSI、CAN など、豊富なインターフェースを備えています。Jetpack 6.2 と Linux OS BSP がプリインストールされているため、すぐに市場投入できます。
また、NVIDIA、Hugging Face、ONNX、PyTorch、ROS2/1 など、幅広い LLM およびフィジカル AI フレームワークをエッジでシームレスにサポートします。これらのマルチモーダル機能をロボットアプリケーションと組み合わせることで、フィジカル AI の開発をさらに充実させることもできます。

:::note
カスタマイズ可能なオプション：ロゴブランディング、パッケージング、ファームウェア書き込み。
:::

<div class="get_one_now_container" style={{textAlign: 'center'}}>
<a class="get_one_now_item" href="https://www.seeedstudio.com/reComputer-Super-Bundle.html" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}> 今すぐ入手 🖱️</font></span></strong></a>
<a class="get_one_now_item" href="https://www.seeedstudio.com/fusion_branding_firmware.html?utm_source=wiki&utm_medium=button" target="_blank"><strong><span><font color={'FFFFFF'} size={"4"}>今すぐカスタマイズ ➜</font></span></strong></a>
</div>

## 主な特長  

### 🚀 ​**性能向上**  

- reComputer Classic と比較して ​**AI 性能が 1.7 倍**に向上し、​**157 TOPS** を実現  
- ​**Jetson Orin Nano**（モデル：11410311、11410312）および ​**Jetson Orin NX**（モデル：11410313、11410314）を搭載  

### 🔌 ​**豊富な接続機能とインターフェース**  

- 拡張用の ​**M.2 Key E/M** と ​**Mini-PCIe**  
- 高速ネットワーク接続用の ​**デュアル RJ45 Ethernet** ポート  
- ​**4x USB 3.2**、​**HDMI 2.1**、​**4x CSI**（カメラシリアルインターフェース）  
- 産業・ロボットアプリケーション向けの ​**CAN バス**に対応  

### 🛠️ ​**開発と量産に対応**  

- ​**Jetpack 6.2** と ​**Linux OS BSP** がプリインストールされ、すぐに導入可能  
- 以下のフレームワークによるシームレスなエッジ AI 統合：  
  - ​**NVIDIA**、​**Hugging Face**、​**ONNX**、​**PyTorch**  
  - ロボットアプリケーション向けの ​**ROS2/1**  
- ​**マルチモーダル AI** と ​**フィジカル AI** の開発に対応  

### 🤖 ​**エッジ AI とロボット向けに最適化**  

- エッジで ​**LLM（大規模言語モデル）**の機能と ​**フィジカル AI** を融合  
- ロボット、産業オートメーション、リアルタイム AI 推論に最適  
- 設定済みのソフトウェアスタックにより​**市場投入**を加速  

:::tip

### ⚠️ 電源とアクセサリに関するガイドライン  

#### 1. ​**電源アダプター**  

- ​**Jetson Orin Nano**：12V 5A（5525 バレルジャック）  
- ​**Jetson Orin NX**：19V 4.74A（5525 バレルジャック）  
- 必ず​**純正アダプター**を使用し、電源要件を満たしてください。  

#### 2. ​**AC 電源コード**  

- ​**地域に適した**クローバーリーフ型コードを使用してください。  

#### 3. ​**アクセサリ**  

- 最適な性能と互換性を得るため、​**公式に推奨される**アクセサリ（カメラ、無線モジュールなど）のみを使用してください。

:::

## 仕様

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
      <th colSpan={5} style={{ fontSize: '24px', fontWeight: 'bold' }}>Jetson Orin Super システムオンモジュール</th>
    </tr>
    <tr>
      <th>仕様</th>
      <th>reComputer Super J3010</th>
      <th>reComputer Super J3011</th>
      <th>reComputer Super J4011</th>
      <th>reComputer Super J4012</th>
    </tr>
    <tr>
      <td>モジュール</td>
      <td>NVIDIA Jetson Orin™ Nano 4GB</td>
      <td>NVIDIA Jetson Orin™ Nano 8GB</td>
      <td>NVIDIA Jetson Orin™ NX 8GB</td>
      <td>NVIDIA Jetson Orin™ NX 16GB</td>
    </tr>
    <tr>
      <td>AI 性能</td>
      <td>34 TOPS</td>
      <td>67 TOPS</td>
      <td>117 TOPS</td>
      <td>157 TOPS</td>
    </tr>
    <tr>
      <td>GPU</td>
      <td>16 個の Tensor コアを備えた 512 コア NVIDIA Ampere アーキテクチャ GPU</td>
      <td colSpan={3}>32 個の Tensor コアを備えた 1024 コア NVIDIA Ampere アーキテクチャ GPU</td>
    </tr>
    <tr>
      <td>CPU</td>
      <td colSpan={2}>6 コア Arm® Cortex®-A78AE v8.2 64 ビット CPU<br />1.5MB L2 + 4MB L3</td>
      <td>6 コア Arm® Cortex®-A78AE v8.2 64 ビット CPU 1.5MB L2 + 4MB L3</td>
      <td>8 コア Arm® Cortex®-A78AE v8.2 64 ビット CPU 2MB L2 + 4MB L3</td>
    </tr>
    <tr>
      <td>CPU 最大周波数</td>
      <td colSpan={2}>1.7 GHz (MAXN_SUPER)</td>
      <td colSpan={2}>2 GHz</td>
    </tr>
    <tr>
      <td>メモリ</td>
      <td>4GB 64 ビット LPDDR5<br />34 GB/s</td>
      <td>8GB 128 ビット LPDDR5<br />68 GB/s</td>
      <td>8GB 128 ビット LPDDR5 102.4GB/s</td>
      <td>16GB 128 ビット LPDDR5 102.4GB/s</td>
    </tr>
    <tr>
      <td>DL アクセラレータ</td>
      <td colSpan={2}>/</td>
      <td>1x NVDLA v2</td>
      <td>2x NVDLA v2</td>
    </tr>
    <tr>
      <td>ビデオエンコーダ</td>
      <td colSpan={2}>1～2 個の CPU コアで 1080p30 に対応</td>
      <td colSpan={2}>1x 4K60 (H.265) | 3x 4K30 (H.265)<br />6x 1080p60 (H.265) | 12x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>ビデオデコーダ</td>
      <td colSpan={2}>1x 4K60 (H.265)<br />2x 4K30 (H.265)<br />5x 1080p60 (H.265)<br />11x 1080p30 (H.265)</td>
      <td colSpan={2}>1x 8K30 (H.265)<br />2x 4K60 (H.265)<br />4x 4K30 (H.265)<br />9x 1080p60 (H.265)<br />18x 1080p30 (H.265)</td>
    </tr>
    <tr>
      <td>CSI</td>
      <td colSpan={5}>最大 4 台のカメラ<br />（仮想チャネル経由で 8 台）<br />8 レーン MIPI CSI-2<br />D-PHY 2.1（最大 20Gbps）</td>
    </tr>
    <tr>
      <td>機械仕様</td>
      <td colSpan={5}>69.6mm x 45mm<br />260 ピン SO-DIMM コネクタ</td>
    </tr>
    <tr>
      <th colSpan={5} style={{ fontSize: '24px', fontWeight: 'bold' }}>キャリアボード</th>
    </tr>
    <tr>
      <td>ストレージ</td>
      <td colSpan={4}>1x M.2 KEY M PCIe（M.2 NVMe 2280 SSD 128G 付属）</td>
    </tr>
    <tr>
      <td rowSpan={3}>ネットワーク</td>
      <td>M.2 KEY E</td>
      <td colSpan={3}>WiFi/Bluetooth モジュール用 M.2 Key E x 1</td>
    </tr>
    <tr>
      <td>Mini PCIe</td>
      <td colSpan={3}>LTE 4G モジュール用 mini-PCIe x 1</td>
    </tr>
    <tr>
      <td>Ethernet</td>
      <td colSpan={3}>RJ45 ギガビット Ethernet x 2</td>
    </tr>
    <tr>
      <td rowSpan={11}>I/O</td>
      <td >USB</td>
      <td colSpan={3}>USB 3.2 Type-A（5Gbps）x 4； <br />USB 2.0 Type-C（デバイスモード／デバッグ）x 1；</td>
    </tr>
    <tr>
      <td>カメラ</td>
      <td colSpan={3}>mipi CSI（2 レーン 15 ピン）x 4</td>
    </tr>
    <tr>
      <td>CAN</td>
      <td colSpan={3}>CAN（4 ピンヘッダー）x 1</td>
    </tr>
    <tr>
      <td>ディスプレイ</td>
      <td colSpan={3}>1x HDMI 2.1</td>
    </tr>
    <tr>
      <td>ファン</td>
      <td colSpan={3}>4 ピンファンコネクタ（5V PWM）x 1； <br />4 ピンファンコネクタ（12V PWM）x 1；</td>
    </tr>
    <tr>
      <td>拡張ポート</td>
      <td colSpan={3}>40 ピン拡張ヘッダー x 1；<br />12 ピン制御・UART ヘッダー x 1；</td>
    </tr>
    <tr>
      <td>RTC</td>
      <td colSpan={3}>RTC 2 ピン x 1；<br />RTC ソケット x 1</td>
    </tr>
    <tr>
      <td>LED</td>
      <td colSpan={3}>LED x 2（PWR および ACT）</td>
    </tr>
    <tr>
      <td>ピンホールボタン</td>
      <td colSpan={3}>PWR x 1；<br />RESET x 1；</td>
    </tr>
    <tr>
      <td>DIP スイッチ</td>
      <td colSpan={3}>1x REC</td>
    </tr>
    <tr>
      <td>アンテナ穴</td>
      <td colSpan={3}>アンテナ穴 x 4</td>
    </tr>
    <tr>
      <td>電源</td>
      <td colSpan={4}>12-19V 5525 バレル型 DC ジャック </td>
    </tr>
    <tr>
      <td>Jetpack バージョン</td>
      <td colSpan={4}>Jetpack 6.2 </td>
    </tr>
    <tr>
      <td>外形寸法</td>
      <td colSpan={4}>130mm x 120mm x 66mm</td>
    </tr>
    <tr>
      <td>設置方法</td>
      <td colSpan={4}>卓上、壁面取り付け</td>
    </tr>
    <tr>
      <td>動作温度</td>
      <td colSpan={4}>-10℃~60℃</td>
    </tr>
    <tr>
      <td>保証</td>
      <td colSpan={4}>2 年</td>
    </tr>
    <tr>
      <td>認証</td>
      <td colSpan={4}>CE、FCC、RoHS、REACH、Telec、KC、振動試験（GB/T 2423）</td>
    </tr>
  </tbody>
</table>
</div>

## インタラクティブ 3D エクスプローラー

インタラクティブな 3D ビューアーで reComputer Super シリーズをご覧ください。デバイスを回転させ、ハードウェアインターフェースや分解図を確認し、対応モジュールの詳細を調べることができます。

<div
  style={{
    width: '100%',
    height: 'clamp(620px, 70vw, 760px)',
    overflow: 'hidden',
    border: '1px solid #4a525b',
    borderRadius: '12px',
    margin: '24px 0',
    background: '#0b1015'
  }}
>
  <iframe
    src="https://youjiang.cloud/?embed=1#viewer"
    title="reComputer Super Series Interactive 3D Explorer"
    loading="lazy"
    allow="fullscreen"
    allowFullScreen
    scrolling="no"
    style={{
      width: '100%',
      height: '100%',
      border: 0,
      display: 'block'
    }}
  />
</div>

<div align="center">
  <a
    href="https://youjiang.cloud/#viewer"
    target="_blank"
    rel="noopener noreferrer"
  >
    3D エクスプローラーを新しいウィンドウで開く ↗
  </a>
</div>

## ハードウェアインターフェースの使用方法

:::info
各ハードウェアインターフェースの詳細な仕様と使用方法については、[ハードウェアインターフェース使用ガイド](https://wiki.seeedstudio.com/ja/recomputer_jetson_super_hardware_interfaces_usage/)を参照してください。
:::

## JetPack OS の書き込み

### 対応モジュール

- [NVIDIA® Jetson Orin™ Nano モジュール 4GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-4GB-Module-p-5553.html)
- [NVIDIA® Jetson Orin™ Nano モジュール 8GB](https://www.seeedstudio.com/NVIDIA-JETSON-ORIN-NANO-8GB-Module-p-5551.html?___store=retailer)
- [NVIDIA® Jetson Orin™ NX モジュール 8GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-8GB-p-5522.html)
- [NVIDIA® Jetson Orin™ NX モジュール 16GB](https://www.seeedstudio.com/NVIDIA-Jetson-Orin-NX-Module-16GB-p-5523.html)

### 前提条件

- Ubuntu ホスト PC
- reComputer Super
- USB Type-C データ転送ケーブル

:::info

仮想マシンではなく、物理的な Ubuntu ホストデバイスを使用することをお勧めします。
以下の表を参照してホストマシンを準備してください。

<table style={{textAlign: 'center'}}>
  <tbody>
    <tr>
        <td  rowspan="2"> JetPack バージョン </td>
        <td class="dbon" colspan="4"> Ubuntu バージョン（ホストコンピューター） </td>
    </tr>
    <tr>
        <td > 18.04 </td>
        <td > 20.04 </td>
        <td > 22.04 </td>
        <td > 24.04 </td>
    </tr>
    <tr>
        <td >JetPack 6.x</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > </td>
    </tr>
    <tr>
        <td >JetPack 7.2</td>
        <td > </td>
        <td > ✅ </td>
        <td > ✅ </td>
        <td > ✅ </td>
    </tr>
  </tbody>
</table>

<p><strong>注：</strong> JetPack 7.2 では、Ubuntu 24.04 は書き込みとターゲット側コンポーネントのインストールにのみ対応しています。ホスト開発コンポーネントが必要な場合は、Ubuntu 20.04 または 22.04 を使用してください。</p>

:::

### Jetpack イメージの準備

ここでは、使用する Jetson モジュールに対応するシステムイメージを Ubuntu PC にダウンロードします：

<div class="table-center">
<table style={{textAlign: 'center'}}>
  <thead>
    <tr>
      <th>Jetpack バージョン</th>
      <th>Jetson モジュール</th>
      <th>ダウンロードリンク1</th>
      <th>SHA256</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowSpan={4}>7.2</td>
      <td>Orin Nano 4GB (J3010)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAJ2OWc4JSuQZqSDwD2wpS3AfJ6gxAYvPIZebMV_qwSMRE">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>7ca15e6d7a5d56edaf14ba6c89653da8ab5c9609cbc8b0e7122bad32a4906a9d</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB (J3011)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCgyfuv-RpyRK3mKZFIPHL7AcKf11k-PWbWEbgSXoOpdpw">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>f52939a539a01ca33cd930760d3cec405950df8c70959da3d3623a9a56f1ae77</td>
    </tr>
    <tr>
      <td>Orin NX 8GB (J4011)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQCZU-s3PwuVRa0LXRyQJA16ASqYNUzgf4k7BwvsISfgcUk">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>4c89e708fd7432916b3dc305bb164ba3a35b6d685235aa2e75860b2ce0fa081d</td>
    </tr>
    <tr>
      <td>Orin NX 16GB (J4012)</td>
      <td>
        <a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/dayu_li_seeedstudio88_onmicrosoft_com/IQAsDMK2qkVTSL_4ASUPHHVOAbVsMniSE0fEKJMvMDVT7aw">ダウンロード</a>
      </td>
      <td style={{overflowWrap: 'anywhere'}}>b8f2b2d096bf96c11f31d0db110a854330db58f0959948b302cc3081a0144c55</td>
    </tr>
    <tr>
      <td rowSpan={4}>6.2</td>
      <td> Orin Nano 4GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQC_1-Pv5_FDR4n5j9gQV5KQAZ_mvUQAiacz_5QTE0xdeQ8?e=LkQBPH">ダウンロード</a></td>
      <td>7a1f2085f50d77e5d86d3f01ccdc1255<br />c90a7c7d22a6ab7e4c4e3263e3148670</td>
    </tr>
    <tr>
      <td>Orin Nano 8GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQCkqeSMa1GUQ57Y0K-pz0GtAYgobLanXDHP_d-rJIAzkcY?e=VqEnca">ダウンロード</a></td>
      <td>d26cbf4e16b9d5879e4b737754f65bb0<br />ea485b98760a1aa0657e07054efd8877</td>
    </tr>
    <tr>
      <td>Orin NX 8GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAuSOue4x97QKJGLUkBabdzAamlCy6twJd68P69GlaTzws?e=hw82Sw">ダウンロード</a></td>
      <td>55a559dc6736650d45c2d787265c7e2c<br />36cd2d7f233ae58b00364aec7d82455c</td>
    </tr>
    <tr>
      <td>Orin NX 16GB</td>
      <td><a href="https://seeedstudio88-my.sharepoint.com/:u:/g/personal/youjiang_yu_seeedstudio88_onmicrosoft_com/IQAdI1ka4kNkRb8wipNloxXOAUAyCwTYci47z_eLpjvh1iQ?e=9YQ5nm">ダウンロード</a></td>
      <td>51f816d57dedd6e2305acd0ae8e0ffdc<br />19aec7319e351b7a70489f7eab8d69c6</td>
    </tr>
  </tbody>
</table>
</div>

:::danger
JetPack イメージファイルはサイズが大きく、ダウンロードに約60分かかる場合があります。ダウンロードが完了するまでお待ちください。
:::

:::info
ダウンロードしたファームウェアの整合性を確認するには、SHA256 ハッシュ値を比較できます。

Ubuntu ホストマシンでターミナルを開き、コマンド `sha256sum <File>` を実行して、ダウンロードしたファイルの SHA256 ハッシュ値を取得します。得られたハッシュ値が Wiki に記載されている SHA256 ハッシュ値と一致すれば、ダウンロードしたファームウェアが完全で破損していないことを確認できます。
:::

### 強制リカバリーモードに入る

:::info
インストール手順に進む前に、ボードが強制リカバリーモードになっていることを確認する必要があります。
:::

<details>

<summary> 手順 </summary>

**ステップ 1.** スイッチを RESET モードに切り替えます。

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/reComputer-super/flash.jpg" alt="強制リカバリーモードのフラッシュ手順"/>
</div>

**ステップ 2.** 電源ケーブルを接続して reComputer Super の電源を入れます。

**ステップ 3.** USB Type-C データ転送ケーブルを使用して、Super を Ubuntu ホスト PC に接続します。

**ステップ 4.** Linux ホスト PC でターミナルウィンドウを開き、コマンド `lsusb` を入力します。使用している Jetson SoM に応じて、返された内容に以下のいずれかの出力が含まれていれば、ボードは強制リカバリーモードになっています。

- Orin NX 16GB の場合：**0955:7323 NVidia Corp**
- Orin NX 8GB の場合：**0955:7423 NVidia Corp**
- Orin Nano 8GB の場合：**0955:7523 NVidia Corp**
- Orin Nano 4GB の場合：**0955:7623 NVidia Corp**

以下の画像は Orin Nano 8GB の例です

<div align="center">
  <img width ="1000" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/robotics_j401/lsusb_f.png" alt="NVIDIA リカバリーデバイスを示す lsusb のターミナル出力"/>
</div>

</details>

### Jetson への書き込み

**ステップ 1：** ダウンロードしたイメージファイルを展開します：

```bash
cd <path-to-image>
sudo tar xpf mfi_xxxx.tar.gz
# For JetPack 6.2 example: sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-6.2-36.4.3-2026-02-05.tar.gz
# For JetPack 7.2 example: sudo tar xpf mfi_recomputer-super-orin-nx-16g-j401-7.2.0-39.2.0-2026-11-19.tar.gz
```

**ステップ 2：** 以下のコマンドを実行して、Jetpack システムを NVMe SSD に書き込みます：

```bash
cd mfi_xxxx
# For example: cd mfi_recomputer-orin-super-j401
sudo ./tools/kernel_flash/l4t_initrd_flash.sh --flash-only --massflash 1 --network usb0  --showlogs
```

書き込みが成功すると、以下の出力が表示されます

<div align="center"><img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-J4012/4.png" alt="ターミナルコマンド cd mfi_recomputer-orin-super-j401"/></div>

:::note
書き込みコマンドの実行には2～10分かかる場合があります。
:::

**ステップ 3：** HDMI ケーブルを使用してモニターを接続し、reComputer Super システムの初期設定を完了します：

<div align="center">
  <img width ="800" src="https://files.seeedstudio.com/wiki/reComputer-Jetson/J401/jetpack6_configuration.png" alt="reComputer Orin Super J401 用の JetPack 6 設定"/>
</div>

:::info
必要に応じて**システム設定**を完了してください。
:::

## ハードウェアインターフェースの使用方法

:::info
ハードウェアインターフェースの詳細な仕様と使用方法については、[こちらの Wiki](https://wiki.seeedstudio.com/ja/recomputer_jetson_super_hardware_interfaces_usage/) を参照してください。
:::

## リソース

- [reComputer Super データシート](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer_super_user_manual.pdf)
- [回路図](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401_v1.0_SCH_PDF_250401.pdf)
- [3D ファイル](https://files.seeedstudio.com/products/NVIDIA-Jetson/reComputer%20Super%20J401.stp)
- [機械図面-reComputer Super](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super.dxf)
- [機械図面-reComputer Super PCBA](https://files.seeedstudio.com/products/NVIDIA-Jetson/Mechanical_reComputer_Super_PCBA.dxf)
- [Seeed Nvidia Jetson 導入事例](https://www.seeedstudio.com/blog/wp-content/uploads/2023/07/Seeed_NVIDIA_Jetson_Success_Cases_and_Examples.pdf)
- [Seeed Jetson 製品概要](https://files.seeedstudio.com/wiki/Seeed_Jetson/Seeed-Jetson-one-pager.pdf)

<JetsonLeadQuote
  buttonText="Request Quote of Customization"
  imageSrc="https://files.seeedstudio.com/wiki/JetsonLeadQuote-Component/NVIDIA_Jetson.jpg"
  imageAlt="Request Quote for Jetson"
  triggerValue={typeof window !== 'undefined' ? window.location.href : ''}
/>

## 技術サポートと製品に関するディスカッション

弊社製品をお選びいただきありがとうございます。製品を快適にご利用いただけるよう、さまざまなサポートを提供しています。お客様のご希望やニーズに合わせて、複数のお問い合わせ窓口をご用意しています。

<div class="button_tech_support_container">
<a href="https://forum.seeedstudio.com/" class="button_forum"></a>
<a href="https://www.seeedstudio.com/contacts" class="button_email"></a>
</div>

<div class="button_tech_support_container">
<a href="https://discord.gg/eWkprNDMU7" class="button_discord"></a>
<a href="https://github.com/Seeed-Studio/wiki-documents/discussions/69" class="button_discussion"></a>
</div>
